import {mkdirSync, copyFileSync,writeFileSync} from 'node:fs'
import * as icons from 'simple-icons'
const dest = 'public/vendor/'
mkdirSync(dest,{recursive:true})
for (const [from,to] of [
  ['@supabase/supabase-js/dist/umd/supabase.js','supabase.js'],
  ['@fontsource/archivo-black/files/archivo-black-latin-400-normal.woff2','display.woff2'],
  ['@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2','body.woff2']
]) copyFileSync('node_modules/'+from,dest+to)
for(const name of ['Shopee','Tiktok','Facebook','Instagram','Threads']){
  writeFileSync(dest+name+'.svg',icons['si'+name].svg)
}

await import('./pages.mjs')
await import('./audit-build.mjs')
