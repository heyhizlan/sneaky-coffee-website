import { readFileSync, writeFileSync } from 'node:fs'
const home=readFileSync('public/index.html','utf8')
const head=home.split('<main>')[0]
const foot=home.slice(home.indexOf('<footer'))
const icon='<svg><use href="#mark"/></svg>'
function page(path,title,description,body){
 const header=head.replace(/<title>.*?<\/title>/,'<title>'+title+' • Sneaky Brew</title>')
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
<div class="lesson-head"><div><small>${icon} Brew guide</small><h2>Let’s <em>brew.</em></h2></div><a href="#sop" class="under">Free café SOP <svg class="diag" aria-hidden="true"><use href="#arrow"/></svg></a></div>
<div id="pick" role="group" aria-label="Brewing method"></div>
<div id="deck" aria-label="Brewing instructions"></div>
<noscript>Please enable JavaScript for the interactive lessons. The iced latte recipe is below.</noscript>
</section>`
const faq=`<section id="faq" class="reveal"><h2>Curious<em>?</em></h2>
<div>
<details><summary>What’s the difference between the two bags?</summary><p>Just the weight. You get the same coffee in both. The 150g bag is a good first taste, and the 250g bag gives you more mornings between refills.</p></details>
<details><summary>Is the brewing guide free?</summary><p>Yes. The recipe is printed on the bag, and you can use our <a href="/brew-guide">interactive lessons and printable café prep sheet</a> without an account.</p></details>
<details><summary>Can I use this coffee for my stall or café?</summary><p>Yes. Start with one bag to test your menu. Use the <a href="/supply">café supply planner</a> to work out how much coffee to order for service.</p></details>
<details><summary>How should I store my coffee?</summary><p>Reseal the pouch after each brew and keep it somewhere cool, dry and away from direct sunlight.</p></details>
<details><summary>Which brewing method should I start with?</summary><p>Try a French press for an easy first brew. Use a coarse grind and follow our <a href="/brew-guide">step-by-step guide</a>.</p></details>
<details><summary>How do I track my order?</summary><p>Open <button class="under" data-act="account">your account</button> to see your order status and tracking number once your parcel ships.</p></details>
</div></section>`

page('shop','Shop coffee beans','Shop 150g and 250g bags of Sneaky Brew, with a recipe on the pack and a free café prep sheet.',shop+`
<section class="strip reveal"><h2>Serving a crowd?</h2><a class="pill" href="/supply">Plan your supply <svg class="diag" aria-hidden="true"><use href="#arrow"/></svg></a></section>`)

page('our-story','Our story','Why we put the recipe on the coffee bag, and where we want to take Sneaky Brew by 2030.',`
<section class="split reveal intro">
<div class="copy"><small>${icon} Our story</small><h2>We turned<br>the bag <em>over.</em></h2>
<p>The front told us where the coffee came from. We turned it over to find out how to make it. We were still guessing.</p>
<p>That’s where Sneaky Brew started. One coffee, two bag sizes and a recipe where you need it.</p>
<a class="under" href="/brew-guide">See how it works <svg class="diag" aria-hidden="true"><use href="#arrow"/></svg></a></div>
<div class="photo"><img src="workbench.webp" alt="Sketching brewing instructions for the back of the bag"></div></section>
<section class="belief mission reveal grain">
<div><small>${icon} Our mission</small><h2>Teach the<br>next brew.</h2></div>
<div><p>Help someone make a coffee they love, then show them how to make it again. The recipe goes on the bag. The lessons are free.</p>
<a href="/brew-guide" class="under">Start a lesson <svg class="diag" aria-hidden="true"><use href="#arrow"/></svg></a></div></section>
<section class="belief vision reveal grain">
<div><small>${icon} Our vision for 2030</small><h2>Home brewers.<br><em>Shop owners.</em></h2></div>
<div><p>By 2030, we want more Malaysian home brewers running their own carts and cafés, with a recipe they can pass on to their first hire.</p>
<a href="/supply" class="under">Plan a first shift <svg class="diag" aria-hidden="true"><use href="#arrow"/></svg></a></div></section>
<section class="crew reveal"><small>${icon} Co-founders</small><h2>Behind the <em>brew.</em></h2>
<div class="profiles">
<article><img src="designer.webp" width="1254" height="1254" alt="Placeholder portrait for Hizlan in a teal apron" loading="lazy"><h3>Hizlan</h3><b>Designer &amp; Strategist</b><p>Hizlan shapes the brand and turns brewing instructions into steps you can follow before your first coffee.</p></article>
<article><img src="consultant.webp" width="1254" height="1254" alt="Placeholder portrait for Syafiq in an orange apron" loading="lazy"><h3>Syafiq</h3><b>Specialty Coffee Consultant</b><p>Syafiq works out the grind, dose and timing, then helps cafés get the same result across shifts.</p></article>
</div><p class="fine">Illustrative portraits pending our team photos.</p></section>`)

page('brew-guide','Free brew guide','Step-by-step lessons for four brewing methods and a printable iced latte SOP for home or café use.',guide+`
<section id="sop" class="split reveal">
<div class="copy"><small>${icon} Sneaky Brew · Free café SOP</small>
<h2>Iced <em>latte.</em></h2>
<p>One 350ml drink · Espresso machine</p>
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

page('supply','Café supply','Cost your first shift, choose bags for your menu and train staff with a free iced latte SOP.',`
<section class="split intro reveal">
<div class="copy"><small>${icon} Coffee for business</small>
<h2>What’s left<br><em>after costs?</em></h2>
<p>Sell 25 iced lattes at RM14 and you’ll take in RM350. In our example, you keep <b>RM60</b> after beans, milk, cups and shift costs.</p>
<p>Try your own numbers before you book a stall. Then take our free iced latte SOP to your first shift.</p>
<a class="under" href="#plan">Work out my profit <svg class="diag" aria-hidden="true"><use href="#arrow"/></svg></a></div>
<div class="photo"><img src="supply.webp" alt="Café staff setting up a grinder before opening"></div></section>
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
<section class="training reveal grain"><small>${icon} Free café SOP</small><h2>One drink. <em>One routine.</em></h2>
<div class="routine"><div><b>01 / Set up</b><p>Before opening, pull an 18g test shot. Aim for 36g of espresso in about 28 seconds. Write down the grind setting.</p></div>
<div><b>02 / Practise</b><p>Make your first iced latte with 100g of ice and 150ml of milk. Taste it. Adjust one thing at a time.</p></div>
<div><b>03 / Hand over</b><p>Print the recipe and leave it beside the grinder. Have your next barista make the same drink, then compare the two.</p></div></div>
<a class="pill" href="/brew-guide#sop">Get the free prep sheet <svg class="diag" aria-hidden="true"><use href="#arrow"/></svg></a></section>`)

page('faq','Frequently asked questions','Quick answers about Sneaky Brew coffee, recipes, café supply and orders.',faq)
page('admin','Shop management','Restricted shop management.',`
<section id="admin-entry" class="copy"><small>${icon} Sneaky Brew</small><h2>Shop management</h2><p>For authorised store managers.</p><button class="pill" data-act="admin">Open dashboard</button></section>`)
