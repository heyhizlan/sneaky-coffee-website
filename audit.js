for(const page of Object.keys(pages)){
 const row=document.createElement('div');row.style="height:350px;display:flex;gap:20px";document.querySelector('main').append(row)
 for(const [w,h] of [[390,844],[768,1024],[1440,900]]){
 let box=document.createElement('article');box.style="overflow:hidden;flex:none";box.style.width=w*.3+'px';let label=document.createElement('strong');box.append(label);row.append(box)
 let f=document.createElement('iframe');f.style="display:block;border:0;transform-origin:0 0;transform:scale(.3)";f.width=w;f.height=h;f.srcdoc=pages[page];box.append(f)
 f.onload=async()=>{let d=f.contentDocument;await d.fonts.ready;label.style="display:block;font-size:12px";
 const check=()=>{let sections=[...d.querySelectorAll('main>*,footer')],issues=[]
 if(!d.querySelector('main'))return; if(d.documentElement.scrollWidth>d.documentElement.clientWidth)issues.push('overflow')
 for(let [i,s] of sections.entries())if(i&&Math.abs(s.getBoundingClientRect().top-sections[i-1].getBoundingClientRect().bottom)>.5)issues.push('gap')
 for(let img of d.querySelectorAll('.photo,.product'))if(Math.abs(img.offsetWidth-d.documentElement.clientWidth*(w>850?.5:1))>1)issues.push('width')
 for(let el of d.querySelectorAll('h1,h2,h3,.tools,.logo,.panel,.copy,.lesson-copy,.payments'))if(el.scrollWidth>el.clientWidth+1)issues.push(el.className||el.tagName)
 label.textContent=page+' '+w+' '+(issues.join(',')||'OK')}
 check();new ResizeObserver(check).observe(d.body)
 }
 }
}
