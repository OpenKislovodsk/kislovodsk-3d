// Serves the map to phones in the same home network and prints their journal
// as it happens: node tools/live-journal.mjs [port] [file]
import http from 'node:http'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import {fileURLToPath} from 'node:url'

const docs=fileURLToPath(new URL('../docs/',import.meta.url))
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2','.mp3':'audio/mpeg','.wasm':'application/wasm'}

export function journalServer(write){
 return http.createServer((req,res)=>{
  const {pathname}=new URL(req.url,'http://map')
  if(req.method==='POST'&&pathname==='/journal'){
   let body=''
   req.on('data',part=>{body+=part;if(body.length>4096)req.destroy()})
   req.on('end',()=>{
    try{
     const {id,at,text,beat}=JSON.parse(body)
     // Text from the network goes to a terminal. Keep it on one plain line.
     const clean=value=>String(value).replace(/[\u0000-\u001f\u007f-\u009f]/g,' ').slice(0,400)
     write(`${new Date(Number(at)).toISOString().slice(11,23)} ${clean(id).slice(-4)} ${beat?'·':'»'} ${clean(text)}`)
     res.writeHead(204).end()
    }catch{res.writeHead(400).end()}
   })
   return
  }
  let file
  try{file=path.join(docs,decodeURIComponent(pathname))}catch{}
  if(req.method!=='GET'||!file||!file.startsWith(docs)){res.writeHead(404).end();return}
  if(file.endsWith(path.sep))file=path.join(file,'index.html')
  fs.stat(file,(error,stat)=>{
   if(error||!stat.isFile()){res.writeHead(404).end();return}
   res.writeHead(200,{'Content-Type':types[path.extname(file)]??'application/octet-stream','Content-Length':stat.size,'Cache-Control':'no-cache'})
   fs.createReadStream(file).pipe(res)
  })
 })
}

if(process.argv[1]===fileURLToPath(import.meta.url)){
 const port=Number(process.argv[2])||8150,log=process.argv[3]
 const server=journalServer(line=>{console.log(line);if(log)fs.appendFileSync(log,line+'\n')})
 server.listen(port,()=>{
  for(const {address,family,internal} of Object.values(os.networkInterfaces()).flat())
   if(family==='IPv4'&&!internal)console.log(`http://${address}:${port}/?live=1`)
 })
}
