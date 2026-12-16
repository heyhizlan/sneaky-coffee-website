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

const shop=`<section id="shop" class="split reveal">
<div class="product grain"><div id="pattern"></div><img src="pouch.webp" alt="Sneaky Brew coffee pouch" loading="lazy"><b id="grams">150g</b></div>
<div class="copy"><small><svg><use href="#mark"/></svg>The shop</small><h2>Sneaky<br> <em>coffee beans.</em></h2>
<p id="description">Same coffee, two sizes. Every bag comes with a beginner-friendly recipe and our free café prep sheet.</p>
<div class="sizes"><button data-size="150" aria-pressed="true">150g<span id="p150">The curious one</span></button><button data-size="250" aria-pressed="false">250g<span id="p250">The regular</span></button></div>
<div class="buy"><div class="step"><button aria-label="Decrease quantity" data-act="less">−</button><b id="qty">1</b><button aria-label="Increase quantity" data-act="more">+</button></div><button class="pill" id="add" data-act="add">Add to bag <svg><use href="#bag"/></svg></button></div>
<p class="fine" id="launch"></p><a class="under" href="/brew-guide">See the free guide ↗</a></div></section>`
const guide=`<section id="guide" class="reveal grain"><div class="guidewrap">
<div><small><svg><use href="#mark"/></svg>Brew guide</small><h2>Pick your<br><em>method.</em></h2>
<div id="methods"></div></div>
<div class="recipe"><div id="recipe" aria-live="polite"></div><button id="timer" class="pill" data-act="timer"></button><button class="under" data-act="reset">Reset</button></div>
</div></section>`
const faq=`<section id="faq" class="reveal"><h2>Curious<em>?</em></h2>
<div>
<details><summary>What’s the difference between the two bags?</summary><p>Just the weight. You get the same coffee in both. The 150g bag is a good first taste, and the 250g bag gives you more mornings between refills.</p></details>
<details><summary>Is the brewing guide free?</summary><p>Yes. The recipe is printed on the bag, and you can use our <a href="/brew-guide">timers and printable café prep sheet</a> without an account.</p></details>
<details><summary>Can I use this coffee for my stall or café?</summary><p>Yes. Start with one bag to test your menu. Use the <a href="/supply">café supply planner</a> to work out how much coffee to order for service.</p></details>
<details><summary>How should I store my coffee?</summary><p>Reseal the pouch after each brew and keep it somewhere cool, dry and away from direct sunlight.</p></details>
<details><summary>Which brewing method should I start with?</summary><p>Try a French press for an easy first brew. Use a coarse grind and follow our <a href="/brew-guide">step-by-step guide</a>.</p></details>
<details><summary>How do I track my order?</summary><p>Open <button class="under" data-act="account">your account</button> to see your order status and tracking number once your parcel ships.</p></details>
</div></section>`

page('shop','Shop coffee beans','Shop 150g and 250g bags of Sneaky Brew, with a recipe on the pack and a free café prep sheet.',shop+`
<section class="strip reveal"><h2>Serving a crowd?</h2><a class="pill" href="/supply">Plan your supply ↗</a></section>`)

page('our-story','Our story','Why we put the recipe on the coffee bag, and where we want to take Sneaky Brew by 2030.',`
<section class="split reveal intro">
<div class="copy"><small>${icon} Our story</small><h2>We turned<br>the bag <em>over.</em></h2>
<p>The front told us where the coffee came from. We turned it over to find out how to make it. We were still guessing.</p>
<p>That’s where Sneaky Brew started. One coffee, two bag sizes and a recipe where you need it.</p>
<a class="under" href="/brew-guide">See how it works ↗</a></div>
<div class="photo"><img src="break.webp" alt="Two friends sharing coffee"></div></section>
<section class="split reveal future"><div class="photo"><img src="barista.webp" alt="Making an iced latte at a coffee stall"></div>
<div class="copy"><small>${icon} Our mission</small><h2>Teach the<br><em>next brew.</em></h2>
<p>Give a first-time brewer enough guidance to make a drink they love, then make it again for someone else.</p>
<small>${icon} Our vision for 2030</small>
<p>We want to see more Malaysian home brewers open their first coffee carts, and more independent cafés train a new teammate with a recipe we give away for free.</p>
<a href="/supply" class="under">From home to a coffee cart ↗</a></div></section>`)

page('brew-guide','Free brew guide','Step-by-step brewing instructions, timers and a printable iced latte SOP for home or café use.',guide+`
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
<button class="pill" data-act="print">Print / Save PDF ↗</button></div>
<div class="photo"><img src="barista.webp" alt="Espresso going into an iced latte"></div>
</section>`)

page('supply','Café supply','Plan a first pop-up, estimate bag quantities for a café shift and get the free iced latte SOP.',`
<section class="split intro reveal">
<div class="copy"><small>${icon} Coffee for business</small>
<h2>From cart<br><em>to café.</em></h2>
<p><b>Just starting?</b> Try one drink at your first pop-up. The recipe on the bag gets you brewing, and our free prep sheet gives you a routine for service.</p>
<p><b>Already running a café?</b> Use the same recipe across shifts and plan your stock around the drinks you sell.</p>
<a class="under" href="/brew-guide#sop">Get the free café SOP ↗</a></div>
<div class="photo"><img src="barista.webp" alt="A coffee cart barista in Kuala Lumpur"></div></section>
<section class="plan reveal" id="plan"><div><small>${icon} Supply planner</small><h2>Ready for<br><em>the rush?</em></h2></div>
<div class="panel"><label>Drinks per shift<input type="number" id="drinks" min="1" max="250" step="1" value="20"></label>
<label>Menu<select id="drink"><option value="espresso">Espresso drinks</option><option value="filter">Filter coffee</option></select></label>
<p id="planText" aria-live="polite"></p><button class="pill" data-act="plan">Add these bags ↗</button>
<p class="fine">Estimate only. Allow extra beans for test shots and waste.</p></div></section>`)

page('faq','Frequently asked questions','Quick answers about Sneaky Brew coffee, recipes, café supply and orders.',faq)
page('admin','Shop management','Restricted shop management.',`
<section id="admin-entry" class="copy"><small>${icon} Sneaky Brew</small><h2>Shop management</h2><p>For authorised store managers.</p><button class="pill" data-act="admin">Open dashboard</button></section>`)
