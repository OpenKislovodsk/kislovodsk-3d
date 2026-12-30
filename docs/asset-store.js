// Store only immutable, versioned assets within this copy of the map.
// The live journal and the editable JSON datasets always use ordinary fetch.
const base=new URL('.',import.meta.url)
const maxBytes=64*1024*1024, maxEntry=8*1024*1024
const maxAge=30*24*60*60*1000
const binarySizes={'airport-relief.bin':5966204,'gum-relief.bin':5843768,'mara-relief.bin':5032256,'resort-relief.bin':7006012,'honey-access.bin':131242,'jily-relief.bin':6539980,'elevation.bin':1283202,'ridges.bin':553190,'honey-elevation.bin':110142}
const supported=/^(?:(?:cars\/(?:yard\/)?|monuments\/)[\w-]+\.glb|(?:cars\/fleet-far|elevation|ridges|honey-elevation|honey-access|jily-relief|gum-relief|mara-relief|resort-relief|airport-relief|walk)\.bin|(?:aerial_grass_rock|rocky_terrain_02|kislovodsk-august|sentinel|world|caucasus)\.jpg)$/
let database

function openStore(){
 if(database)return database
 database=new Promise(resolve=>{
  if(!globalThis.indexedDB||!/^https?:$/.test(base.protocol))return resolve(null)
  const request=indexedDB.open('kislovodsk-assets:'+base.pathname,1)
  request.onupgradeneeded=()=>{
   const store=request.result.createObjectStore('assets')
   // Use a key-only cursor for eviction, without loading the binary payloads.
   store.createIndex('age',['saved','size'])
  }
  request.onblocked=request.onerror=()=>resolve(null)
  request.onsuccess=()=>{
   const db=request.result
   db.onversionchange=db.onclose=()=>{db.close();database=null}
   resolve(db)
  }
 }).catch(()=>null)
 return database
}

function usable(path,bytes){
 if(!(bytes instanceof ArrayBuffer)||bytes.byteLength<12||bytes.byteLength>maxEntry)return false
 if(binarySizes[path])return bytes.byteLength===binarySizes[path]
 if(path==='cars/fleet-far.bin')return bytes.byteLength>5e5
 const view=new DataView(bytes)
 if(path.endsWith('.glb'))return view.getUint32(0,true)===0x46546c67&&view.getUint32(4,true)===2&&view.getUint32(8,true)===bytes.byteLength
 if(path==='walk.bin')return view.getUint16(0,true)===0x574b&&view.getUint16(2,true)===1
 return view.getUint16(0)===0xffd8&&view.getUint16(bytes.byteLength-2)===0xffd9
}

function lookup(db,path,version){
 return new Promise(resolve=>{
  const request=db.transaction('assets').objectStore('assets').get(path)
  request.onerror=()=>resolve(null)
  request.onsuccess=()=>{
   const entry=request.result
   resolve(entry?.version===version&&Date.now()-entry.saved<maxAge&&usable(path,entry.bytes)?entry.bytes:null)
  }
 })
}

function save(db,path,version,bytes){
 // Eviction and replacement share one transaction across tabs. The caller
 // can modify the terrain buffer before the asynchronous cursor finishes.
 const saved=Date.now(),size=bytes.byteLength
 const entry={saved,size,version,bytes:bytes.slice(0)}
 const store=db.transaction('assets','readwrite').objectStore('assets')
 const cursor=store.index('age').openKeyCursor()
 let total=size
 const oldest=[]
 cursor.onsuccess=()=>{
  const item=cursor.result
  if(item){
   const [time,length]=item.key
   if(item.primaryKey!==path){
    if(saved-time>=maxAge)store.delete(item.primaryKey)
    else{
     total+=length
     oldest.push([item.primaryKey,length])
    }
   }
   item.continue()
   return
  }
  for(const [key,length] of oldest){
   if(total<=maxBytes)break
   store.delete(key)
   total-=length
  }
  store.put(entry,path)
 }
}

export async function readAsset(input,options={}){
 const url=new URL(input,base)
 const path=url.pathname.slice(base.pathname.length)
 const eligible=url.origin===base.origin&&url.pathname.startsWith(base.pathname)&&
  !url.username&&!url.password&&!url.hash&&/^\?v=\d+$/.test(url.search)&&supported.test(path)
 let db
 if(eligible){
  // A stalled database should not prevent the initial terrain download.
  let timer
  try{
   const hit=await Promise.race([
    openStore().then(store=>{
     db=store
     return db&&lookup(db,path,url.search)
    }),
    new Promise(resolve=>{timer=setTimeout(()=>resolve(null),500)})
   ])
   if(hit){
    options.signal?.throwIfAborted()
    return hit
   }
  }catch{db=null}
  finally{clearTimeout(timer)}
 }
 const response=await fetch(url,options)
 if(!response.ok)throw Error(response.status)
 const bytes=await response.arrayBuffer()
 if(db&&response.status===200&&!response.redirected&&!/no-store/i.test(response.headers.get('cache-control')||'')&&usable(path,bytes)){
  try{save(db,path,url.search,bytes)}catch{}
 }
 return bytes
}

export async function readImage(url){
 const image=new Image()
 let objectURL
 try{
  const bytes=await readAsset(url)
  objectURL=URL.createObjectURL(new Blob([bytes],{type:'image/jpeg'}))
  image.src=objectURL
  await image.decode()
 }catch{
  image.src=url
  await image.decode()
 }finally{
  if(objectURL)URL.revokeObjectURL(objectURL)
 }
 return image
}
