import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname, resolve, sep } from 'node:path'
const types={'.html':'text/html; charset=UTF-8','.css':'text/css','.js':'application/javascript','.mjs':'application/javascript','.woff2':'font/woff2','.webp':'image/webp','.svg':'image/svg+xml'}
createServer(async(req,res)=>{
  const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html'
  try{
    const file=resolve('public',extname(name)?name:name+'.html')
    if(!file.startsWith(resolve('public')+sep))throw Error()
    const data=await readFile(file)
    res.writeHead(200,{'content-type':types[extname(file)]||'application/octet-stream'}).end(data)
  }catch{res.writeHead(404).end()}
}).listen(4141,'127.0.0.1')
