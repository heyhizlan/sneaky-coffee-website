import test from 'node:test'
import {strict as assert} from 'node:assert'
import {summary,clamp,supplyPlan,money,escape} from '../public/shop.mjs'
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
