export const lessons=[
 {name:'French press',id:'french-press',spec:'15g coffee · 240ml water',steps:[
 ['press','Get set','Set out a French press, a scale, a spoon and a mug. Boil water and let it sit for about 30 seconds.','4 min steep'],
 ['grounds','Grind coarse','Weigh 15g of beans. Grind them to the texture of coarse sea salt and tip them into the empty press.','15g coffee'],
 ['pour','Cover the grounds','Pour in 240ml of hot water. Stir gently so every bit of coffee gets wet.','240ml water'],
 ['wait','Let it steep','Rest the lid on top with the plunger up. Leave the coffee alone for four minutes.','4 minutes'],
 ['plunge','Press slowly','Keep the pot steady and push the plunger down gently. If it sticks, ease it back up a little before trying again.','Gentle pressure'],
 ['serve','Pour it all out','Pour straight into your mug so the coffee stops brewing. If it tastes too bitter, try a slightly coarser grind next time.','Ready to drink']
 ]},
 {name:'Pour-over',id:'pour-over',spec:'15g coffee · 250ml water',steps:[
 ['filter','Rinse the paper','Put a paper filter in the dripper over your mug. Rinse with hot water to warm the mug, then discard the rinse water.','Dripper + filter'],
 ['grounds','Level the bed','Grind 15g of coffee medium-fine, like table salt. Pour it into the filter, shake gently to level it and zero your scale.','15g coffee'],
 ['bloom','Let it bloom','Wet all the grounds with 45g of hot water. Wait 30 seconds while the coffee bubbles and releases gas.','45g · 30 seconds'],
 ['bloom','Pour in circles','Pour slowly from the centre outwards. Pause at 150g on the scale, then continue to 250g total. Keep the stream off the paper.','250g total'],
 ['filter','Let it drain','Aim for about three minutes from the first pour until the last drips. Lift off the dripper and swirl your mug.','3 min total'],
 ['serve','Taste and adjust','If the coffee tastes thin and drains quickly, grind finer next time. If it tastes dry and drains slowly, grind coarser.','Ready to drink']
 ]},
 {name:'Espresso',id:'espresso',spec:'18g coffee · 36g espresso',steps:[
 ['machine','Warm up','Heat your espresso machine with the portafilter fitted. Set out a scale, a double basket that holds 18g, a tamper and a cup.','Double basket'],
 ['grounds','Grind fine','Dry the basket. Grind 18g of coffee to a fine, even texture and distribute it across the basket.','18g coffee'],
 ['tamp','Tamp level','Set the basket on a stable surface. Press the grounds straight down until firm, then brush loose coffee off the rim.','Flat surface'],
 ['machine','Pull the shot','Lock in the portafilter. Zero your scale with the cup under the spouts. Start brewing and watch the weight.','Start the pump'],
 ['shot','Stop at 36g','Stop the pump when the scale reaches 36g. Aim for about 28 seconds from starting the pump. Stir and taste.','36g · 28 seconds'],
 ['serve','Dial it in','If the shot ran too fast, try a finer grind. If it ran too slowly, go coarser. Keep the dose and target weight the same.','Ready to drink']
 ]},
 {name:'Cold brew',id:'cold-brew',spec:'60g coffee · 600ml water',steps:[
 ['jar','Get set','Grab a clean one-litre jar with a lid, a spoon, a scale, a paper filter and a second container.','1 litre jar'],
 ['grounds','Grind coarse','Weigh 60g of beans. Grind them coarsely, like rough sea salt, and add them to the jar.','60g coffee'],
 ['pour','Mix with water','Pour in 600ml of cool drinking water. Stir until there are no dry pockets floating on top.','600ml water'],
 ['wait','Chill overnight','Seal the jar and put it in the fridge for 12 hours. Start at 8pm for an 8am brew.','12 hours'],
 ['filter','Strain slowly','Pour through a rinsed paper filter into the second container. Let it drain without squeezing the grounds.','Filter once'],
 ['ice','Serve over ice','Pour over ice. Taste first, then add a splash of milk or water if you prefer it lighter. Keep the rest chilled.','Ready to drink']
 ]}
]

const drawings={
 press:'<path fill="#fde8dc" d="M70 72H180V207H70Z"/><path d="M68 89H54L70 113M180 95H206Q226 95 226 115V160Q226 173 212 173H180M60 68H190M125 68V32M109 31H141M81 90H169M70 192H180M66 209H187"/>',
 grounds:'<path fill="#fde8dc" d="M46 144Q127 18 214 144Z"/><path d="M82 117l12 4m25-32 6 7m19 28 10-4m8-16 6 4m-54 18 5-3"/><path fill="#004a3b" d="M35 144H225L187 199H73Z"/><path stroke="#fde8dc" d="M100 171h60"/>',
 pour:'<path fill="#fde8dc" d="M97 106H202V214H97Z"/><path fill="#004a3b" d="M98 163Q122 149 150 165T201 163V213H98Z"/><path d="M40 48L88 75 133 38M133 38L145 64V142M111 121V142"/><path fill="#fde8dc" d="M28 40L76 23 99 70 51 90Z"/>',
 wait:'<circle cx="130" cy="134" r="86" fill="#fde8dc"/><path d="M130 48V24M111 24h38M204 41l14 15M130 72v62l43 26M130 193v5M65 134h5M190 134h5"/><circle cx="130" cy="134" r="5" fill="#004a3b"/>',
 plunge:'<path fill="#fde8dc" d="M68 86H178V215H68Z"/><path fill="#004a3b" d="M69 145H177V214H69Z"/><path d="M61 79h124M123 80V51M102 51h42M123 80v60M76 135h94M180 98h26q19 0 19 19v46q0 17-19 17h-26M46 24v42M30 49l16 17 16-17"/>',
 filter:'<path fill="#fde8dc" d="M78 138H181V214H78Z"/><path d="M181 154h18q16 0 16 17t-16 17h-18M67 135H196"/><path fill="#fde8dc" d="M43 43H217L157 130H103Z"/><path d="M76 61l33 49m1-49 13 48m60-48-33 49m-1-49-13 48"/>',
 bloom:'<path fill="#fde8dc" d="M44 91H216L157 185H103Z"/><path d="M72 189h116M74 106h110M130 20v52M110 52v12M150 38v21M130 204v12"/><circle cx="180" cy="69" r="7"/><circle cx="76" cy="60" r="10"/>',
 machine:'<rect x="42" y="30" width="176" height="186" rx="12" fill="#fde8dc"/><path d="M43 89H217M89 90v18h82V90M128 109v20m44-30h59M44 195H216M64 60h15m17 0h15"/><circle cx="177" cy="60" r="14"/><path fill="#004a3b" d="M95 143h69l-8 48h-53Z"/><path d="M165 151q28-6 21 14-3 9-24 10"/>',
 tamp:'<path fill="#fde8dc" d="M37 151h122l-11 46H48Z"/><path d="M159 161h74M73 198v13m46-13v13"/><path fill="#004a3b" d="M51 130h94v-19h-31q-6-21 3-42 16-42-19-42T79 69q9 20 3 42H51Z"/><path d="M182 45v62m-17-18 17 18 17-18"/>',
 shot:'<path fill="#fde8dc" d="M57 113h130l-18 96H75Z"/><path d="M186 126h17q23 0 18 24t-43 24M122 34v62M98 63v18M146 54v25"/><path fill="#004a3b" d="M66 157h112l-9 52H75Z"/>',
 jar:'<path fill="#fde8dc" d="M77 63V39H183V63Q203 74 203 89v100q0 23-25 23H82q-25 0-25-23V89q0-15 20-26Z"/><path d="M73 37H187V23H73ZM77 62h106M77 101h18m-18 32h18m-18 32h18"/>',
 ice:'<path fill="#fde8dc" d="M59 65H201L181 218H79Z"/><path d="M78 102h109M158 94l21-69h39M86 128l31-11 11 31-31 11ZM135 145l33 7-7 32-33-7Z"/>',
 serve:'<path fill="#fde8dc" d="M40 94H186V145Q186 203 113 203T40 145Z"/><path d="M186 112H200Q228 112 221 139T185 163M35 207h166M96 70 84 52l13-20M138 70l-12-18 13-20M86 149q26 28 53 0M89 125v3M135 125v3"/>'
}
function sketch(kind){
 return '<svg viewBox="0 0 260 245" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="7" stroke-linejoin="round" stroke-linecap="round">'+drawings[kind]+'</svg>'
}
const arrow='<svg aria-hidden="true"><use href="#arrow"/></svg>'
export function mount(root){
 const pick=root.querySelector('#pick'),deck=root.querySelector('#deck')
 let current=lessons.find(x=>location.hash==='#'+x.id)||lessons[0],step=0
 function draw(focus=false){
  const [art,heading,body,measure]=current.steps[step]
  const end=step===current.steps.length-1
  pick.innerHTML=lessons.map(l=>'<button data-brew="'+l.id+'" aria-pressed="'+(current===l)+'">'+l.name+'</button>').join('')
  deck.innerHTML=`<div class="lesson-art">${sketch(art)}<b>${measure}</b></div>
  <article class="lesson-copy">
  <div class="track" aria-hidden="true">${current.steps.map((_,i)=>'<i class="'+(i<=step?'done':'')+'"></i>').join('')}</div>
  <small>${current.name} · Step ${step+1} of ${current.steps.length}</small>
  <h3 tabindex="-1">${heading}</h3><p>${body}</p>
  <div class="lesson-actions"><button class="under" data-nav="-1" ${step===0?'disabled':''}>Back</button>
  <button class="pill" data-nav="${end?'restart':1}">${end?'Start again':'Next step'} ${arrow}</button></div>
  </article>`
  if(focus){
    deck.querySelector('h3').focus({preventScroll:true})
    if(deck.getBoundingClientRect().bottom>innerHeight || deck.getBoundingClientRect().top<80)
      deck.scrollIntoView({block:'start'})
  }
 }
 pick.onclick=e=>{
  const b=e.target.closest('[data-brew]')
  if(!b)return
  current=lessons.find(x=>x.id===b.dataset.brew)
  step=0
  history.replaceState(null,'','#'+current.id)
  draw()
  pick.querySelector('[aria-pressed=true]').focus({preventScroll:true})
 }
 deck.onclick=e=>{
  const b=e.target.closest('[data-nav]')
  if(!b)return
  step=b.dataset.nav==='restart'?0:step+Number(b.dataset.nav)
  draw(true)
 }
 draw()
}
