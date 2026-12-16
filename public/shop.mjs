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
export const cups=(size,dose)=>Math.floor(size/dose)
export function escape(str){
  return String(str??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
}
