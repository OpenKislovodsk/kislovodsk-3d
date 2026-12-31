import * as T from './three.module.min.js'

// One outstanding patch per scale. The displayed texture and its origin
// are exchanged together. A long jump always uses the synchronous painter.
export function roadStream(source){
 if(typeof Worker==='undefined'||typeof OffscreenCanvas==='undefined')return null
 let worker,ready=false,failed=false
 const pending=new Map()
 const queue=[]
 function stop(){
  ready=false;failed=true
  worker?.terminate()
  for(const entry of pending.values())entry.result?.bitmap?.close()
  pending.clear();queue.length=0
 }
 try{
  worker=new Worker(new URL('./road-worker.js?v=21323',import.meta.url),{type:'module'})
  worker.onerror=e=>{console.warn('Фоновая отрисовка дорог недоступна',e.message);stop()}
  worker.onmessage=({data})=>{
   if(data.ready){ready=true;for(const req of queue)worker.postMessage(req);queue.length=0;return}
   const item=pending.get(data.span)
   if(item)item.result=data
  }
  const {city,d,honeyData,roadTags,zebraSites,survey}=source
  const init={city:{lines:city.lines,woods:city.woods},d:{r:d.r,p:d.p,t:d.t,w:d.w,g:d.g,lake:d.lake,zhPaths:d.zhPaths},honeyData,roadTags,zebraSites}
  if(survey)createImageBitmap(survey).then(bitmap=>{
   if(failed){bitmap.close();return}
   init.survey=bitmap
   worker.postMessage({init},[bitmap])
  }).catch(stop)
  else worker.postMessage({init})
 }catch{stop()}
 function update(level,size,x,z,real,step,near){
  if(!ready)return false
  const {span,map,center}=level
  const item=pending.get(span)
  if(item?.result){
   const patch=item.result
   pending.delete(span)
   if(patch.real===real&&patch.size===size&&Math.max(Math.abs(x-patch.x),Math.abs(z-patch.z))<=step){
    if(!map.value?.isDataTexture){
     map.value?.dispose()
     const tex=new T.DataTexture(patch.levels[0].data,size,size)
     tex.colorSpace=T.SRGBColorSpace
     tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter
     tex.anisotropy=4;tex.generateMipmaps=false;tex.flipY=true
     map.value=tex
    }
    map.value.image.data=patch.levels[0].data
    map.value.mipmaps=patch.levels
    map.value.needsUpdate=true
    center.value.set(patch.x,patch.z)
    level.real=real
    if(x===patch.x&&z===patch.z)return true
   }
  }
  if(!near)return false
  if(!pending.has(span)){
   pending.set(span,{})
   worker.postMessage({size,x,z,span,real})
  }
  return true
 }
 // Keep rendering the old grid while the next 3.2 km canvas is painted.
 // A turn or a change of layers can invalidate the pending replacement.
 update.surface=(target,x,z,size,real)=>{
  if(!ready)return false
  const span=3200,item=pending.get(span)
  if(item?.result){
   const patch=item.result
   pending.delete(span)
   try{
    if(patch.x===x&&patch.z===z&&patch.size===size&&patch.real===real){
     if(target.image.width!==size)target.image.width=target.image.height=size
     const c=target.image.getContext('2d')
     c.save();c.resetTransform();c.drawImage(patch.bitmap,0,0);c.restore()
     target.needsUpdate=true
     return true
    }
   }finally{patch.bitmap.close()}
  }
  if(!pending.has(span)){
   pending.set(span,{})
   worker.postMessage({x,z,size,span,real})
  }
  return null
 }
 update.prepare=(size,x,z,span,real)=>{
  if(failed)return
  const req={size,x,z,span,real}
  pending.set(span,{})
  if(ready)worker.postMessage(req)
  else queue.push(req)
 }
 return update
}
