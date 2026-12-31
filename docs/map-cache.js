// A second visit can recover the map even when the network drops. Only
// resources from this map's own directory are eligible for offline use.
const scope=new URL(self.registration.scope)
const prefix='kislovodsk-map:'+scope.pathname+':'
const version=prefix+'21401'
const extensions=/\.(?:js|css|woff2|webp|png|jpg|svg|ico|json|bin|bin\.gz|glb|glb\.gz|mp3)$/
const feeds=/^(?:survey-|district-review)/
function eligible(url){
 if(url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return false
 const path=url.pathname.slice(scope.pathname.length)
 return !feeds.test(path)&&(!url.search||/^\?v=\d+$/.test(url.search))&&
  (path===''||path==='index.html'||path==='flat.html'||extensions.test(path))
}
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()))
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  for(const name of await caches.keys())if(name.startsWith(prefix)&&name!==version)await caches.delete(name)
  await self.clients.claim()
 })())
})
function storable(response){
 return response.status===200&&!response.redirected&&!/no-store/i.test(response.headers.get('cache-control')||'')
}
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url)
 if(req.method!=='GET'||req.cache==='no-store'||req.headers.has('Range')||!eligible(url))return
 let writing
 const response=(async()=>{
  const cache=await caches.open(version).catch(()=>null)
  // Versioned modules have immutable URLs. Avoid hundreds of simultaneous
  // revalidations and cache writes on a mobile reload.
  if(cache&&url.search&&/\.(?:js|css)$/.test(url.pathname)){
   const cached=await cache.match(req).catch(()=>null)
   if(cached)return cached
  }
  try{
   const result=await fetch(req)
   if(cache&&storable(result)){
    writing=cache.put(req,result.clone()).catch(()=>{})
   }
   return result
  }catch(error){
   const hit=await cache?.match(req)
   if(hit)return hit
   if(req.mode==='navigate'){
    const home=await cache?.match(scope.href)
    if(home)return home
   }
   throw error
  }
 })()
 event.respondWith(response)
 event.waitUntil(response.then(()=>writing,()=>{}))
})
// On a first visit the module graph may have loaded before registration.
// Use the HTTP cache and a single outstanding request to fill those gaps.
self.addEventListener('message',event=>{
 if(event.data?.type!=='warm'||!Array.isArray(event.data.urls))return
 event.waitUntil((async()=>{
  const cache=await caches.open(version)
  for(const url of new Set([scope.href,...event.data.urls.slice(0,1500)])){
   if(typeof url!=='string'||!eligible(new URL(url,scope))||await cache.match(url))continue
   try{
    const response=await fetch(url,{cache:'force-cache'})
    // A discarded multi-megabyte terrain body can block the next vehicle request.
    if(storable(response))await cache.put(url,response)
    else await response.body?.cancel()
   }catch{}
  }
 })())
})
