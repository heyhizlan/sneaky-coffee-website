import {readFileSync,writeFileSync} from 'node:fs'
const pages={}
for(const page of ['index','supply','our-story','shop','brew-guide','faq','admin']){
 pages[page]=readFileSync('public/'+page+'.html','utf8').replace('<script defer src="vendor/supabase.js"></script>','').replace('loading="lazy"','')
}
writeFileSync('public/layout-7ca2.mjs','const pages='+JSON.stringify(pages)+';\\n'+readFileSync('audit.js','utf8'))
writeFileSync('public/layout-7ca2.html','<!doctype html><meta charset=utf-8><meta name=robots content=noindex,nofollow><title>Layout tests</title><body style="font:14px sans-serif"><main></main><script type=module src="layout-7ca2.mjs"></script>')
