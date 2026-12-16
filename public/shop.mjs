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

export function supplyPlan(drinks,method){
 const grams=drinks*(method==='espresso'?18:15)
 // Only two pack sizes. Minimise leftover coffee, then the number of bags.
 let best
 for(let large=0;large<=Math.ceil(grams/250);large++){
  const small=Math.max(0,Math.ceil((grams-250*large)/150))
  const spare=large*250+small*150-grams
  if(!best||spare<best.spare||(spare===best.spare && small+large<best.large+best.small))
    best={small,large,grams,spare}
 }
 return best
}
