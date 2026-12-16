import test from 'node:test'
import {strict as assert} from 'node:assert'
import {summary,clamp,supplyPlan,money,escape,shiftEstimate,listPrices} from '../public/shop.mjs'
const sample={small_sen:1600,large_sen:2500,shipping_sen:650,taking_orders:true,available_g:400}
test('Shared grams and integer sen for two sizes',()=>{
 assert.deepEqual(summary({150:1,250:1},sample),{count:2,grams:400,subtotal:4100,total:4750,open:true})
 assert.equal(money(4750),'RM 47.50')
})
test('Guard stock, empty bags, previews and missing price',()=>{
 for(const [bag,params] of [[{250:2},{}],[{},{}],[{150:1},{taking_orders:false}],[{250:1},{large_sen:null}]])
  assert.equal(summary(bag,{...sample,...params}).open,false)
})
test('Untrusted cart values',()=>{
 for(const n of [-1,'2',null,1.3])assert.equal(clamp(n),0)
 assert.equal(clamp(21),20)
 assert.equal(escape('<i>"'),"&#60;i&#62;&#34;")
})
test('Service planner covers the order and minimises unused beans',()=>{
 assert.deepEqual(supplyPlan(20,'espresso'),{small:1,large:1,grams:360,spare:40})
 assert.deepEqual(supplyPlan(50,'filter'),{small:0,large:3,grams:750,spare:0})
})

test('Launch prices and 25 latte example',()=>{
 assert.equal(summary({150:1,250:1},listPrices).subtotal,13500)
 const result=shiftEstimate({drinks:25,tests:2,method:'espresso',selling:1400,extras:200,overhead:8000})
 assert.deepEqual(result.plan,{small:0,large:2,grams:486,spare:14})
 assert.equal(result.profit,6000)
 assert.equal(shiftEstimate({drinks:25,tests:2,method:'espresso',selling:1000,extras:200,overhead:8000}).profit,-4000)
})
test('Minimise checkout cost for a shift including testing',()=>{
 for(const method of ['espresso','filter'])for(let n=1;n<=250;n++){
  const {large,small,grams,spare}=supplyPlan(n,method,listPrices,2)
  assert.ok(spare>=0 && small<=20 && large<=20)
  for(let a=0;a<=20;a++)for(let b=0;b<=20;b++){
    if(a*150+b*250>=grams)assert.ok(55*small+80*large<=55*a+80*b)
  }
 }
})
import {lessons} from '../public/lessons.mjs'
test('Four step-by-step recipes',()=>{
 assert.deepEqual(lessons.map(l=>l.name),['French press','Pour-over','Espresso','Cold brew'])
 for(const lesson of lessons)assert.equal(lesson.steps.length,6)
})
