export function clamp(value,min=0,max=20){
  return Number.isInteger(value)?Math.max(min,Math.min(max,value)):min
}
export function summary(bag,settings){
  const small=clamp(bag[150]),large=clamp(bag[250])
  const count=small+large,grams=small*150+large*250
  const priced=settings.small_sen!=null && settings.large_sen!=null
  const subtotal=priced?small*settings.small_sen+large*settings.large_sen:null
  return {count,grams,subtotal,total:priced?subtotal+settings.shipping_sen:null,
    open:Boolean(count && priced && settings.taking_orders && settings.available_g>=grams)}
}
export const money=sen=>'RM '+(sen/100).toFixed(2)

export function escape(str){
  return String(str??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
}


export const listPrices={small_sen:5500,large_sen:8000,shipping_sen:0}
export const priceLabel=sen=>'RM'+(sen/100).toFixed(sen%100?2:0)

// Choose the cheapest combination of full bags. Break ties on leftover grams.
export function supplyPlan(drinks,method,prices=listPrices,tests=0){
 const grams=(drinks+tests)*(method==='espresso'?18:15)
 let best,lowest=Infinity
 for(let large=0;large<=Math.min(20,Math.ceil(grams/250));large++){
  const small=Math.max(0,Math.ceil((grams-250*large)/150))
  if(small>20)continue
  const spare=large*250+small*150-grams
  const cost=small*prices.small_sen+large*prices.large_sen
  if(cost<lowest||(cost===lowest && spare<best.spare)){
    best={small,large,grams,spare}
    lowest=cost
  }
 }
 return best
}

export function shiftEstimate({drinks,method,tests,selling,extras,overhead},prices=listPrices){
 const plan=supplyPlan(drinks,method,prices,tests)
 const beans=plan.small*prices.small_sen+plan.large*prices.large_sen
 const revenue=drinks*selling
 const supplies=drinks*extras
 const cost=beans+supplies+overhead
 return {plan,beans,revenue,supplies,cost,profit:revenue-cost}
}
