import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import '../pages.mjs'
for(const path of ['index','our-story','shop','brew-guide','supply','faq','admin']){
 test(path+' has reachable links and no public admin shortcut',()=>{
   const html=readFileSync('public/'+path+'.html','utf8')
   assert.doesNotMatch(html,/[\u2190-\u21ff\uFE0F]/u)
   assert.equal(html.match(/<h1>/g)?.length,1)
   assert.doesNotMatch(html,/Coffee per cup|id="dose"|id="yield"|type="password"/i)
   if(path!=='admin')assert.doesNotMatch(html,/admin/i)
   else assert.match(html,/noindex,nofollow/)
   for(const [,url,hash] of html.matchAll(/<a [^>]*href="([^"#]*)(?:#([^"]+))?"/g)){
     const other=url?readFileSync('public/'+(url==='/'?'index':url.slice(1))+'.html','utf8'):html
     if(hash)assert.ok(other.includes('id="'+hash+'"'))
   }
 })
}
