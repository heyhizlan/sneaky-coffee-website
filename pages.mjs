import { readFileSync, writeFileSync } from 'node:fs'
const home=readFileSync('public/index.html','utf8')
const head=home.split('<main>')[0]
const foot=home.slice(home.indexOf('<footer'))
const icon='<svg><use href="#mark"/></svg>'
function page(path,title,description,body){
 const header=head.replace(/<title>.*?<\/title>/,'<title>'+title+' • Sneaky Beans</title>')
   .replace(/<meta name="description".*/, '<meta name="description" content="'+description+'">')
   .replace('href="/'+path+'"','aria-current="page" href="/'+path+'"')
   .replace('<body id="top">','<body id="top" class="sub '+path+'">')
   .replace('<link rel="preload" href="pouch.webp" as="image">','')
   .replace('</head>',path==='admin'?'<meta name="robots" content="noindex,nofollow"></head>':'</head>')
 const content=body.replace('<h2>','<h1>').replace('</h2>','</h1>')
 writeFileSync('public/'+path+'.html',header+'<main>'+content+'</main>'+foot)
}

const shop=home.slice(home.indexOf('<section id="shop"'),home.indexOf('<section class="split trade'))
const guide=`<section id="lessons" class="reveal grain">
<div class="lesson-head"><div><small>${icon} Barista lessons · Free</small><h2>Let’s <em>brew.</em></h2></div><a href="#sop" class="under">Free café SOP <svg class="diag" aria-hidden="true"><use href="#arrow"/></svg></a></div>
<div id="pick" role="group" aria-label="Brewing method"></div>
<div id="deck" aria-label="Brewing instructions"></div>
<noscript>Please enable JavaScript for the interactive lessons. The iced latte recipe is below.</noscript>
</section>`
const faq=`<section id="faq" class="reveal"><h2>Curious<em>?</em></h2>
<div>
<details><summary>Why call it Sneaky Beans?</summary><p>One sip and you wonder what we sneaked in to make you want another. Just coffee beans. We add nothing during roasting. <a href="/our-story">Meet the Malaysian team behind the name.</a></p></details>
<details><summary>Where do you ship from?</summary><p>We ship from Malaysia. Orders haven’t opened yet. We’ll confirm delivery areas and rates at launch.</p></details>
<details><summary>What’s the difference between the two bags?</summary><p>Just the weight. You get the same coffee in both. The 150g bag is a good first taste, and the 250g bag gives you more mornings between refills.</p></details>
<details><summary>Is the brewing guide free?</summary><p>Yes. The recipe is printed on the bag, and you can use our <a href="/brew-guide">interactive lessons and printable café prep sheet</a> without an account.</p></details>
<details><summary>Can I use this coffee for my stall or café?</summary><p>Yes. Start with one bag to test your menu. Use the <a href="/supply">café supply planner</a> to work out how much coffee to order for service.</p></details>
<details><summary>How should I store my coffee?</summary><p>Reseal the pouch after each brew and keep it somewhere cool, dry and away from direct sunlight.</p></details>
<details><summary>Which brewing method should I start with?</summary><p>Try a French press for an easy first brew. Use a coarse grind and follow our <a href="/brew-guide">step-by-step guide</a>.</p></details>
<details><summary>How do I track my order?</summary><p>Open <button class="under" data-act="account">your account</button> to see your order status and tracking number once your parcel ships.</p></details>
</div></section>`

page('shop','Shop coffee beans','Shop 150g and 250g bags of whole coffee beans, shipped from Malaysia with a barista’s recipe on the pack.',shop+`
<section class="strip reveal"><h2>Serving a crowd?</h2><a class="pill" href="/supply">Plan your supply <svg class="diag" aria-hidden="true"><use href="#arrow"/></svg></a></section>`)

page('our-story','Our story','Meet Hizlan and Syafiq, the Malaysian duo behind Sneaky Beans, and find out how one more cup gave us our name.',`
<section class="split reveal intro">
<div class="copy"><small>${icon} Our story</small><h2>Why <em>Sneaky?</em></h2>
<p>“Eh, what did you put in this? I just finished one and I already want another.” That’s the joke behind Sneaky Beans.</p>
<p>The honest answer? Just coffee. We add nothing during roasting. We’re a Malaysian team putting our whole heart and a professional barista’s know-how into every bag.</p>
<a class="under" href="/brew-guide">Brew it yourself <svg class="diag" aria-hidden="true"><use href="#arrow"/></svg></a></div>
<div class="photo"><img src="workbench.webp" alt="Sketching brewing instructions for the back of the bag"></div></section>
<section class="belief mission reveal grain">
<div><small>${icon} Our mission</small><h2>Share the<br>recipe.</h2></div>
<div><p>We want your second brew to taste as good as your first. So we print the grind, dose and timing on the pack and teach you the rest for free.</p>
<a href="/brew-guide" class="under">Start a lesson <svg class="diag" aria-hidden="true"><use href="#arrow"/></svg></a></div></section>
<section class="belief vision reveal grain">
<div><small>${icon} Our vision for 2030</small><h2>Home brewers.<br><em>Shop owners.</em></h2></div>
<div><p>By 2030, we want to see home brewers across Malaysia turn a kitchen recipe into a weekend stall, then teach their first hire how to make it.</p>
<a href="/supply" class="under">Plan a first shift <svg class="diag" aria-hidden="true"><use href="#arrow"/></svg></a></div></section>
<section class="crew reveal"><small>${icon} Co-founders</small><h2>Behind the <em>beans.</em></h2>
<div class="profiles">
<article><img src="designer.webp" width="1254" height="1254" alt="Placeholder portrait for Hizlan in a teal apron" loading="lazy"><h3>Hizlan</h3><b>Designer &amp; Strategist</b><p>Hizlan designs the pack and makes sure the recipe makes sense even before your morning kopi.</p></article>
<article><img src="consultant.webp" width="1254" height="1254" alt="Placeholder portrait for Syafiq in an orange apron" loading="lazy"><h3>Syafiq</h3><b>Specialty Coffee Consultant</b><p>Syafiq brings the barista expertise. He tests the grind, dose and timing so you can repeat the recipe at home or behind the bar.</p></article>
</div><p class="fine">Illustrative portraits pending our team photos.</p></section>`)

page('brew-guide','Free brew guide','Step-by-step lessons for four brewing methods and a printable iced latte SOP for home or café use.',guide+`
<section id="sop" class="split reveal">
<div class="copy"><small>${icon} Sneaky Beans · Free café SOP</small>
<h2>Iced <em>latte.</em></h2>
<p>Our go-to for a hot Malaysian afternoon. Makes one 350ml iced latte with an espresso machine.</p>
<ol>
<li><b>Dial in.</b> Grind 18g of beans fine. Level and tamp. Aim for 36g of espresso in about 28 seconds.</li>
<li><b>Build.</b> Add 100g of ice and 150ml of cold milk to the cup. Pour the espresso over the milk and stir.</li>
<li><b>Check.</b> Taste a test drink before service. If the shot runs fast, grind finer. If it runs slow, grind coarser.</li>
<li><b>Repeat.</b> Record the grind setting and shot time. Keep this sheet beside the grinder for the next shift.</li>
</ol>
<p class="write-line">Date __________ Grind __________ Time __________</p>
<button class="pill" data-act="print">Print / Save PDF <svg class="diag" aria-hidden="true"><use href="#arrow"/></svg></button></div>
<div class="photo"><img src="barista.webp" alt="Espresso going into an iced latte"></div>
</section>`)

page('supply','Café supply','Plan a Malaysian coffee stall or café shift in RM, choose your beans and train your team with a free iced latte SOP.',`
<section class="split intro reveal">
<div class="copy"><small>${icon} Malaysian café supply</small>
<h2>What’s left<br><em>after costs?</em></h2>
<p>Sell 25 iced lattes at RM14 and you’ll take in RM350. In our example, you keep <b>RM60</b> after beans, milk, cups and shift costs.</p>
<p>Our beans ship from Malaysia. Use our free barista recipe to test a batch, then run your own numbers before booking a stall.</p>
<a class="under" href="#plan">Work out my profit <svg class="diag" aria-hidden="true"><use href="#arrow"/></svg></a></div>
<div class="photo earnings"><img src="till.webp" srcset="till-sm.webp 800w, till.webp 1254w" sizes="(max-width:850px) 100vw, 50vw" width="1254" height="1254" alt="Sneaky Beans receipt for RM14 beside an iced latte"></div></section>
<section class="reveal" id="plan">
<small>${icon} Café calculator</small><h2>Price your <em>shift.</em></h2>
<p>Change the sample figures to see how your shift could turn out.</p>
<div class="calc"><form class="panel" id="estimate">
<label>Drinks sold<input type="number" id="drinks" min="1" max="250" step="1" value="25" required></label>
<label>Menu<select id="drink"><option value="espresso">Espresso drinks</option><option value="filter">Filter coffee</option></select></label>
<label>Selling price (RM)<input type="number" id="selling" min="0" max="999" step=".01" value="14" required></label>
<label>Test brews<input type="number" id="tests" min="0" max="20" step="1" value="2" required></label>
<label class="both">Milk, ice, cup &amp; other costs per sale (RM)<input type="number" id="extras" min="0" max="999" step=".01" value="2.00" required></label>
<label class="both">Labour, rent &amp; other shift costs (RM)<input type="number" id="overhead" min="0" max="99999" step=".01" value="80" required></label>
</form>
<div class="bill grain"><div id="figures" aria-live="polite"><small id="outcome">Estimated shift profit</small><strong id="profit"></strong>
<dl><div><dt>Sales</dt><dd id="revenue"></dd></div><div><dt>Full bags of beans</dt><dd id="stock"></dd></div><div><dt>Drink supplies</dt><dd id="other"></dd></div><div><dt>Shift costs</dt><dd id="fixed"></dd></div></dl>
<span id="planDose"></span></div>
<p id="planText" aria-live="polite"></p><button class="pill" data-act="plan">Add bags</button></div>
</div><p class="fine">Illustration only. The estimate charges the full bag cost, including leftover beans. It excludes taxes and any costs you haven’t entered.</p>
</section>
<section class="split reveal"><div class="photo earnings"><img loading="lazy" src="tickets.webp" srcset="tickets-sm.webp 800w, tickets.webp 1254w" sizes="(max-width:850px) 100vw, 50vw" width="1254" height="1254" alt="Orange Sneaky Beans takeaway cup and order slips"></div>
<div class="copy"><small>${icon} Weekend market</small><h2>Worth the <em>shift?</em></h2><p>That RM60 is an example. Sell the same 25 drinks for RM10 instead of RM14 and you’d lose RM40 with the same costs.</p><p>Try a quieter day in the planner too. Include your stall fee, transport and your own time.</p><a class="under" href="#plan">Test another price <svg class="diag" aria-hidden="true"><use href="#arrow"/></svg></a></div></section>
<section class="training reveal grain"><small>${icon} Free café SOP</small><h2>One drink. <em>One routine.</em></h2>
<div class="routine"><div><b>01 / Set up</b><p>Before opening, pull an 18g test shot. Aim for 36g of espresso in about 28 seconds. Write down the grind setting.</p></div>
<div><b>02 / Practise</b><p>Make your first iced latte with 100g of ice and 150ml of milk. Taste it. Adjust one thing at a time.</p></div>
<div><b>03 / Hand over</b><p>Print the recipe and leave it beside the grinder. Have your next barista make the same drink, then compare the two.</p></div></div>
<a class="pill" href="/brew-guide#sop">Get the free prep sheet <svg class="diag" aria-hidden="true"><use href="#arrow"/></svg></a></section>`)

page('faq','Frequently asked questions','Why Sneaky Beans? Find out what goes into our coffee, how to brew it and where we ship from.',faq)
page('admin','Shop management','Restricted shop management.',`
<section id="admin-entry" class="copy"><small>${icon} Sneaky Beans</small><h2>Shop management</h2><p>For authorised store managers.</p><button class="pill" data-act="admin">Open dashboard</button></section>`)
