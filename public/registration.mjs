export const countries=[
 ['MY','Malaysia','+60',/^1(?:1\d{8}|[02-9]\d{7})$/],
 ['SG','Singapore','+65',/^[89]\d{7}$/],
 ['ID','Indonesia','+62',/^8[1-9]\d{7,10}$/]
]
export const sources=['Instagram','TikTok','Facebook','Threads','Shopee','Google Search','Friends or family','Café or barista','Market or pop-up','Other']

export function registration({country,mobile,source}){
 const match=countries.find(([id])=>id===country)
 if(!match||!sources.includes(source))throw Error('Choose a country and how you heard about us.')
 const [,name,code,pattern]=match
 let number=String(mobile).replace(/[\s().-]/g,'')
 if(number.startsWith(code))number=number.slice(code.length)
 if(country!=='SG')number=number.replace(/^0/,'')
 if(!pattern.test(number))throw Error('Enter a valid mobile number for '+name+' ('+code+').')
 return {phone_country:country,phone_code:code,phone_e164:code+number,heard_about_us:source}
}
export const fields=`
<div class="phone-row">
<label>Country code<select name="country" required>${countries.map(([id,name,code])=>'<option value="'+id+'">'+name+' ('+code+')</option>').join('')}</select></label>
<label>Mobile number<input name="mobile" type="tel" autocomplete="tel-national" inputmode="tel" maxlength="24" required></label>
</div>
<label>How did you hear about us?<select name="source" required><option value="">Choose one</option>${sources.map(s=>'<option>'+s+'</option>').join('')}</select></label>`
