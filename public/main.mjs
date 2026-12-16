import {clamp,summary,money,supplyPlan,escape as esc} from './shop.mjs'
const $=sel=>document.querySelector(sel), all=sel=>[...document.querySelectorAll(sel)]
const isAdminPage=location.pathname.replace(/\/$/,'')==='/admin' && !!$('#admin-entry')
const adminView=view=>view==='admin'||view==='inventory'
// Demo sessions never become Supabase users or receive database permissions.
const demoMode=true
const testCode='12345678'
let demoProfile=null
try{if(demoMode)demoProfile=JSON.parse(sessionStorage.getItem('brew-demo'))}catch{}
function setDemo(profile){
 demoProfile=profile
 try{
  if(profile)sessionStorage.setItem('brew-demo',JSON.stringify(profile))
  else sessionStorage.removeItem('brew-demo')
 }catch{}
}
function previewAccount(view){
 if(view==='checkout')return cart()
 const links=tabs([['account','Profile'],['orders','My orders']],view)
 panel('My account',links+'<p class="fine">Demo profile · Only saved in this tab</p>'+
  (view==='orders'?'<p>No orders yet.</p>'+btn('shop','Shop the brew'):
   '<p>'+esc(demoProfile.email)+'</p><form data-form="demo">'+addressFields(demoProfile)+'<button class="pill">Save profile</button></form>')+
   btn('logout','Sign out','under'),view)
}
let sentTo='',resendAt=0,resendTimer
const newSession=location.hash.includes('access_token=')
const db=window.supabase?.createClient('https://mosjgynkfcrnxbzgzswx.supabase.co','sb_publishable_mxpU-KHRN9xTChhnQqkvhg_vltBO8ld')
const dialog=$('dialog')
let settings={},bag={150:0,250:0},size=150,qty=1,active='',user=null,afterLogin='account'
try{
  const saved=JSON.parse(localStorage.getItem('sneaky-cart'))
  for(const g of [150,250])bag[g]=clamp(saved?.[g])
}catch{}
const btn=(act,label,cls='pill')=>'<button class="'+cls+'" type="button" data-act="'+act+'">'+label+'</button>'
const setMsg=s=>$('#message').textContent=s
function panel(title,html,view=''){
  active=view
  $('#title').textContent=title
  $('#content').innerHTML=html
  setMsg('')
  if(!dialog.open)dialog.showModal()
  dialog.scrollTop=0
}
function handle(err){setMsg(err.code==='email_address_not_authorized'?'Email sign-in is limited to the project team during setup.':err.message||'Something went wrong. Please retry.')}
async function result(query){
  const {data,error}=await query
  if(error)throw error
  return data
}
const mark='<svg><use href="#mark"/></svg>'
if($('#ticker'))$('#ticker').innerHTML=('<span>'+('Roasted coffee beans'+mark+'Sneaky Brew'+mark+'One roast, two sizes'+mark+'Free brew guide'+mark).repeat(2)+'</span>').repeat(2)
const socials={Shopee:'',Tiktok:'',Facebook:'',Instagram:'',Threads:''}
$('#socials').innerHTML=Object.entries(socials).map(([name,url])=>{
 const icon='<img src="vendor/'+name+'.svg" alt="'+(name==='Tiktok'?'TikTok':name)+'">'
 return url?'<a href="'+url+'">'+icon+'</a>':btn('social',icon,'')
}).join('')
const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(e.isIntersecting){e.target.classList.remove('waiting');reveal.unobserve(e.target)}
}),{rootMargin:'0px 0px 2% 0px'})
all('.reveal').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight)el.classList.add('waiting');reveal.observe(el)})
addEventListener('scroll',()=>$('header').classList.toggle('stuck',scrollY>80),{passive:true})
if($('.hero') && matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches){
 $('.hero').onpointermove=e=>{
   $('.art').style.setProperty('--mx',((e.clientX/innerWidth-.5)*32)+'px')
   $('.art').style.setProperty('--my',((e.clientY/innerHeight-.5)*24)+'px')
 }
}
const guide=[
 ['French press','15g coffee · 240ml water','Grind coarse. Pour just-boiled water over the coffee and stir gently. Steep for four minutes, then press slowly and pour straight away.',240],
 ['Pour-over','15g coffee · 250ml water','Rinse the filter and add medium-fine grounds. Wet with 45ml of water and wait 30 seconds. Pour the rest in slow circles, aiming for three minutes in total.',180],
 ['Espresso','18g coffee · 36g espresso','Grind fine, distribute evenly and tamp level. Start the timer with the pump. Aim for 36g in the cup in around 28 seconds. Adjust the grind to taste.',28],
 ['Cold brew','60g coffee · 600ml water','Mix coarse grounds and cool water in a covered jar. Steep in the fridge for 12 hours, strain and serve over ice.',43200]
]
let method=0,remaining,interval,until
function showTime(){
 const h=Math.floor(remaining/3600),m=Math.floor(remaining/60)%60,s=remaining%60
 $('#timer').textContent=remaining?(interval?'Pause ':'Start ')+(h?h+':':'')+[m,s].map(x=>String(x).padStart(2,'0')).join(':'):'Brew ready! ↻'
}
function recipe(i){
 method=i
 clearInterval(interval);interval=null
 const [name,ratio,body,duration]=guide[i]
 remaining=duration
 $('#methods').innerHTML=guide.map(([n],k)=>'<button data-method="'+k+'" aria-pressed="'+(k===i)+'">'+n+'</button>').join('')
 $('#recipe').innerHTML='<h3>'+name+'</h3><p><b>'+ratio+'</b></p><p>'+body+'</p>'
 showTime()
}
function timer(){
 if(interval){clearInterval(interval);interval=null}
 else{
  if(!remaining)remaining=guide[method][3]
  until=Date.now()+remaining*1000
  interval=setInterval(()=>{
   remaining=Math.max(0,Math.ceil((until-Date.now())/1000))
   if(!remaining){clearInterval(interval);interval=null}
   showTime()
  },300)
 }
 showTime()
}
if($('#recipe'))recipe(0)
function refresh(){
 try{localStorage.setItem('sneaky-cart',JSON.stringify(bag))}catch{}
 $('#count').textContent='('+summary(bag,settings).count+')'
 $('.cart').setAttribute('aria-label','Shopping bag ('+summary(bag,settings).count+')')
 if(!$('#qty'))return
 $('#qty').textContent=qty
 $('#grams').textContent=size+'g'
 $('.product').classList.toggle('large',size===250)
 all('[data-size]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.size)===size))
 if(settings.small_sen)$('#p150').textContent=money(settings.small_sen)
 if(settings.large_sen)$('#p250').textContent=money(settings.large_sen)
 $('#launch').textContent=settings.taking_orders?(settings.available_g<size?'This size is sold out.':''):'Coming soon. Save your favourites in your bag before launch.'
 $('#add').disabled=!!settings.taking_orders && settings.available_g<size
}

refresh()
async function catalog(){
 if(!db)return
 settings=await result(db.from('brew_settings').select('*').eq('id',1).single())
 refresh()
}
catalog().catch(()=>{if($('#launch'))$('#launch').textContent='The shop is temporarily offline. You can still save a bag.'})
function cart(){
 const info=summary(bag,settings)
 const items=[150,250].filter(g=>bag[g]).map(g=>{
   const p=g===150?settings.small_sen:settings.large_sen
   return '<div class="item"><img src="pouch.webp" alt=""><div><b>Sneaky Brew · '+g+'g</b><br>'+(p?money(p*bag[g]):'Coffee beans')+'<div class="step"><button data-g="'+g+'" data-step="-1" aria-label="Remove one '+g+'g bag">−</button><b>'+bag[g]+'</b><button data-g="'+g+'" data-step="1" aria-label="Add one '+g+'g bag">+</button></div></div></div>'
 }).join('')
 panel('Your bag',info.count?items+'<b>'+info.grams+'g in total'+(info.subtotal?' · '+money(info.subtotal):'')+'</b>'+
 (info.open?btn('checkout','Checkout'):(settings.taking_orders?'<p>There’s less coffee left than you’ve selected. Reduce the quantity to continue.</p>':'<p>Your bag is saved on this device. Orders open soon.</p>'+btn('preview','Preview checkout')))+btn('shop','Continue shopping','under'):'<p>Looks like you’re out of coffee.</p>'+btn('shop','Shop the brew ↗'),'bag')
}
function menu(open){
 $('#nav').classList.toggle('open',open)
 $('.hamb').setAttribute('aria-expanded',open)
}
function auth(){
 const manager=adminView(afterLogin)
 if(manager&&!isAdminPage)return
 panel(manager?'Admin login':'Your account',
  '<p>'+(manager?'Use your authorised shop email.':'Enter your email to sign in or create an account.')+'</p>'+
  (demoMode?'<p class="fine">Demo mode · No email will be sent.</p>':'')+
  '<form data-form="email"><label>Email address<input type="email" name="email" autocomplete="email" autocapitalize="none" required value="'+esc(sentTo)+'"></label>'+
  '<button class="pill">'+(demoMode?'Continue':'Send code')+'</button></form>','email')
}
async function sendCode(email){
 const manager=adminView(afterLogin)
 if(manager&&!isAdminPage)return
 if(email!==sentTo || Date.now()>=resendAt){
  if(!demoMode)await result(db.auth.signInWithOtp({email,options:{shouldCreateUser:!manager,emailRedirectTo:location.origin+'/'}}))
  sentTo=email
  resendAt=Date.now()+(demoMode?0:60000)
 }
 if(!dialog.open)return
 panel('Enter code','<p>'+esc(email)+'</p>'+(demoMode?
  '<p class="demo">'+(manager?'Staff access is restricted. Demo codes cannot open this dashboard.':'Use demo code <b>'+testCode+'</b>. No email was sent.')+'</p>':
  '<p>Enter the 8-digit code we sent to your inbox.</p>')+
  '<form data-form="verify"><label>One-time code<input type="text" autocomplete="one-time-code" inputmode="numeric" name="token" pattern="[0-9]{8}" maxlength="8" placeholder="00000000" required></label>'+
  '<button class="pill">Verify code</button></form>'+btn('resend','Resend code','under')+btn('login','Use another email','under'),'verify')
 const resend=$('[data-act="resend"]')
 clearInterval(resendTimer)
 function tick(){
  const wait=Math.ceil((resendAt-Date.now())/1000)
  resend.disabled=wait>0
  resend.textContent=wait>0?'Resend in '+wait+'s':'Resend code'
  if(wait<=0||!resend.isConnected)clearInterval(resendTimer)
 }
 resendTimer=setInterval(tick,1000);tick()
 $('input[name="token"]').focus()
}
function calculate(){
 const drinks=$('#drinks').valueAsNumber
 const valid=Number.isInteger(drinks)&&drinks>=1&&drinks<=250
 $('[data-act="plan"]').disabled=!valid
 if(!valid){$('#planText').textContent='Enter 1 to 250 drinks.';return}
 const plan=supplyPlan(drinks,$('#drink').value)
 const list=[plan.small?plan.small+' × 150g':'',plan.large?plan.large+' × 250g':''].filter(Boolean)
 $('#planText').textContent=plan.grams+'g needed. Pack '+list.join(' and ')+'.'
 const next=[150,250].map(g=>bag[g]+(g===150?plan.small:plan.large))
 if(next.some(n=>n>20)){
  $('#planText').textContent+=' The bag limit is 20 of each size. Reduce the quantity or empty your bag.'
  $('[data-act="plan"]').disabled=true
  return
 }
 return {small:next[0],large:next[1]}
}
if($('#drinks')){$('#drinks').oninput=calculate;$('#drink').onchange=calculate;calculate()}
const tabs=(items,selected)=>'<div class="tabs">'+items.map(([key,label])=>'<button data-act="'+key+'" aria-pressed="'+(selected===key)+'">'+label+'</button>').join('')+'</div>'
const addressFields=(p={},required=false)=>'<label>Full name<input autocomplete="name" maxlength="90" name="customer" required value="'+esc(p?.name)+'"></label><label>Delivery address<textarea name="destination" autocomplete="street-address" maxlength="450" placeholder="Street, city, postcode and state" '+(required?'required minlength="10"':'')+'>'+esc(p?.address)+'</textarea></label>'
const statuses=['Requested','Confirmed','Packed','Shipped','Delivered','Cancelled']
function orderRows(orders,admin){
 return orders.map(o=>'<details><summary>#'+esc(o.id.slice(0,8))+' · '+esc(o.status)+' · '+money(o.total_sen)+'</summary><p>'+new Date(o.created_at).toLocaleDateString('en-MY')+'<br>'+o.small_qty+' × 150g · '+o.large_qty+' × 250g<br>'+esc(o.recipient)+'<br>'+esc(o.address)+'<br>'+(admin?esc(o.email):'Tracking · '+esc(o.tracking||'Pending'))+'</p>'+
 (admin?(o.status!=='Cancelled'?'<form data-form="fulfil" data-id="'+esc(o.id)+'"><label>Status<select name="status">'+statuses.map(s=>'<option '+(s===o.status?'selected':'')+'>'+s+'</option>').join('')+'</select></label><label>Tracking number<input name="tracking" value="'+esc(o.tracking)+'"></label><button class="pill">Update order</button></form>':''):'<button class="under" data-reorder="'+o.small_qty+','+o.large_qty+'">Buy again</button>')+'</details>').join('')||'<p>No orders yet.</p>'
}
function numberField(label,name,v,grams=false){
 return '<label>'+label+'<input type="number" name="'+name+'" min="'+(grams||name==='shipping_sen'?0:1)+'" step="'+(grams?1:.01)+'" required value="'+(v==null?'':grams?v:(v/100).toFixed(2))+'"></label>'
}
async function dashboard(view){
 const admin=adminView(view)
 if(admin&&!isAdminPage)return
 afterLogin=view
 if(demoMode&&!admin&&!user&&demoProfile)return previewAccount(view)
 if(!db&&!demoMode)return panel('Account','Accounts are temporarily unavailable.')
 if(!user)return auth()
 if(admin && user.app_metadata?.brew_admin!==true)return panel('Admin','<p>This account does not have shop management access.</p>'+btn('account','My profile')+btn('logout','Sign out','under'))
 panel(admin?'Shop admin':view==='checkout'?'Checkout':'My account','Loading…',view)
 let html=tabs(admin?[['admin','Orders'],['inventory','Stock & pricing'],['account','Profile']]:[['account','Profile'],['orders','My orders']],view)
 if(view==='orders'||view==='admin'){
   let query=db.from('brew_orders').select('*').order('created_at',{ascending:false})
   if(!admin)query=query.eq('buyer',user.id)
   const orders=await result(query)
   if(admin)html+='<h3>'+orders.length+' orders</h3><p>Confirmed order value · '+money(orders.filter(o=>!['Requested','Cancelled'].includes(o.status)).reduce((a,o)=>a+o.total_sen,0))+'</p>'
   html+=orderRows(orders,admin)
 }else if(view==='inventory'){
   await catalog()
   html+='<form data-form="inventory">'+numberField('150g price (RM)','small_sen',settings.small_sen)+numberField('250g price (RM)','large_sen',settings.large_sen)+numberField('Shared coffee stock (g)','available_g',settings.available_g,true)+numberField('Flat shipping (RM)','shipping_sen',settings.shipping_sen)+'<label><span><input type="checkbox" name="taking_orders" '+(settings.taking_orders?'checked':'')+'> Accept manual order requests</span></label><p class="fine">No online payment will be collected.</p><button class="pill">Save shop settings</button></form>'
 }else{
   const p=await result(db.from('brew_profiles').select('*').eq('id',user.id).maybeSingle())
   if(view==='checkout'){
    const info=summary(bag,settings)
    if(!info.open)return cart()
    html='<p>'+info.count+' bags · '+money(info.subtotal)+'<br>Delivery · '+money(settings.shipping_sen)+'</p><h3>Total '+money(info.total)+'</h3><p>We’ll confirm your request by email. No payment is taken here.</p><form data-form="checkout" data-id="'+crypto.randomUUID()+'">'+addressFields(p,true)+'<button class="pill">Request order</button></form>'+btn('bag','Back to bag','under')
   }else html+='<p>'+esc(user.email)+'</p><form data-form="account">'+addressFields(p)+'<button class="pill">Save profile</button></form>'+(isAdminPage&&user.app_metadata?.brew_admin?btn('admin','Shop admin','under'):'')
 }
 if(active===view && dialog.open)panel($('#title').textContent,html+btn('logout','Sign out','under'),view)
}
db?.auth.onAuthStateChange((event,session)=>{
 user=session?.user||null
 if(event==='INITIAL_SESSION' && (isAdminPage || (newSession&&user)))setTimeout(()=>dashboard(isAdminPage?'admin':'account').catch(handle),0)
 if(event==='SIGNED_OUT'){sentTo='';resendAt=0;dialog.close()}
})
dialog.addEventListener('close',()=>{active='';$('#content').replaceChildren()})
document.addEventListener('click',async e=>{
 const b=e.target.closest('button,a')
 if(!b?.matches('.hamb'))menu(false)
 if(!b)return
 const d=b.dataset
 if(d.method)return recipe(Number(d.method))
 if(d.size){size=+d.size;qty=1;return refresh()}
 if(d.step){bag[d.g]=clamp(bag[d.g]+Number(d.step));refresh();return cart()}
 if(d.reorder){[bag[150],bag[250]]=d.reorder.split(',').map(x=>clamp(+x));refresh();return cart()}
 try{
 switch(d.act){
  case 'menu':menu(!$('#nav').classList.contains('open'));break
  case 'timer':timer();break
  case 'reset':recipe(method);break
  case 'more':case 'less':qty=clamp(qty+(d.act==='more'?1:-1),1);refresh();break
  case 'add':bag[size]=clamp(bag[size]+qty);qty=1;refresh();cart();break
  case 'bag':cart();break
  case 'close':dialog.close();break
  case 'shop':dialog.close();location.href='/shop';break
  case 'plan':{
   const plan=calculate()
   if(!plan)return
   bag={150:plan.small,250:plan.large}
   refresh();cart();break
  }
  case 'print':window.print();break
  case 'preview':panel('Checkout','<p>'+bag[150]+' × 150g · '+bag[250]+' × 250g</p><p>Prices and delivery will be announced at launch. No order or payment has been submitted.</p>'+btn('bag','Back to bag'));break
  case 'social':panel(b.querySelector('img').alt,'Our official page is coming soon.'+btn('close','Got it'));break
  case 'privacy':panel('Privacy','<p>Your bag stays on this browser. In demo mode, your email and sample profile stay in this tab until you sign out or close it. Use fictional details to try the forms.</p><p>This shop does not collect card details. Fonts may load from Adobe.</p>');break
  case 'account':case 'orders':case 'admin':case 'inventory':case 'checkout':await dashboard(d.act);break
  case 'login':auth();break
  case 'resend':b.disabled=true;try{await sendCode(sentTo);if(demoMode)setMsg('Demo code refreshed. No email was sent.')}finally{if(b.isConnected)b.disabled=false}break
  case 'logout':setDemo(null);sentTo='';resendAt=0;if(user)await result(db.auth.signOut({scope:'local'}));dialog.close();break
 }
 }catch(err){handle(err)}
})
dialog.addEventListener('submit',async e=>{
 e.preventDefault()
 const f=e.target,d=Object.fromEntries(new FormData(f)),{form,id}=f.dataset
 e.submitter.disabled=true
 setMsg('Please wait…')
 try{
 switch(form){
  case 'email':await sendCode(d.email.trim().toLowerCase());break
  case 'demo':setDemo({...demoProfile,name:d.customer.trim(),address:d.destination.trim()});setMsg('Saved in this tab.');break
  case 'verify':{
   if(demoMode){
    if(adminView(afterLogin))throw Error('Demo sign-in is disabled for staff.')
    if(d.token!==testCode)throw Error('Try the 8-digit demo code shown above.')
    setDemo({email:sentTo,name:'',address:''})
    sentTo='';resendAt=0
    previewAccount(afterLogin);break
   }
   const data=await result(db.auth.verifyOtp({email:sentTo,token:d.token.trim(),type:'email'}))
   if(!data.session)throw Error('Please request another code.')
   user=data.user;sentTo='';resendAt=0
   await dashboard(afterLogin)
   break
  }
  case 'account':await result(db.from('brew_profiles').upsert({id:user.id,name:d.customer.trim(),address:d.destination.trim()}));setMsg('Profile saved.');break
  case 'inventory':{
    const values={available_g:+d.available_g,taking_orders:!!d.taking_orders}
    for(const key of ['small_sen','large_sen','shipping_sen'])values[key]=Math.round(d[key]*100)
    const row=await result(db.from('brew_settings').update(values).eq('id',1).eq('available_g',settings.available_g).select().maybeSingle())
    if(!row)throw Error('Stock changed. Reopen Stock & pricing before saving.')
    settings=row;refresh();setMsg('Shop settings saved.');break
  }
  case 'checkout':{
    const order=await result(db.rpc('brew_request',{small_count:bag[150],large_count:bag[250],customer:d.customer.trim(),destination:d.destination.trim(),expected_sen:summary(bag,settings).total,request_id:id}))
    bag={150:0,250:0};refresh();catalog().catch(()=>{})
    panel('Request sent','<p>Order #'+esc(order.slice(0,8))+' is awaiting confirmation. No payment was taken.</p>'+btn('orders','View orders'));break
  }
  case 'fulfil':await result(db.rpc('brew_fulfil',{order_id:id,new_status:d.status,tracking_number:d.tracking}));await dashboard('admin');setMsg('Order updated.');break
 }
 }catch(err){handle(err)}finally{e.submitter.disabled=false}
})
