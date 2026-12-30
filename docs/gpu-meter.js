// Safari does not tell a page how much memory it uses. The map can at least
// count what it has given to the graphics card: buffers, textures, targets.
const small={0x8229:1,0x822B:2,0x8D62:2,0x81A5:2,0x8056:2,0x8057:2,0x822D:2,
 0x881A:8,0x881B:8,0x822F:4,0x822E:4,0x8814:16,0x8230:8,0x8CAD:8,0x1903:1,0x1909:1,0x1906:1}
const bytesOf=format=>small[format]??4
const chain=levels=>levels>1?4/3:1

export function gpuMeter(gl){
 const total={buffers:0,textures:0,targets:0,peak:0},sizes={buffers:new Map(),textures:new Map(),targets:new Map()}
 const names={textures:new Map()}
 function set(kind,object,bytes){
  if(!object)return
  total[kind]+=bytes-(sizes[kind].get(object)??0)
  if(bytes)sizes[kind].set(object,bytes)
  else sizes[kind].delete(object)
  total.peak=Math.max(total.peak,total.buffers+total.textures+total.targets)
 }
 // The original call always runs with its own arguments and result.
 function after(name,count){
  const original=gl[name]
  if(typeof original!=='function')return
  gl[name]=function(...args){
   const result=original.apply(this,args)
   try{count(...args)}catch{}
   return result
  }
 }
 const texture=target=>gl.getParameter(target===0x0DE1?0x8069:target===0x806F?0x806A:target===0x8C1A?0x8C1D:0x8514)
 const cube=target=>target===0x8513||target>=0x8515&&target<=0x851A
 function image(target,level,format,width,height,depth=1){
  if(level)return
  const object=texture(target)
  names.textures.set(object,width+'×'+height)
  set('textures',object,width*height*depth*bytesOf(format)*(target===0x8513||cube(target)?6:1))
 }
 after('bufferData',(target,data)=>set('buffers',gl.getParameter(target===0x8893?0x8895:0x8894),typeof data==='number'?data:data?.byteLength??0))
 after('deleteBuffer',object=>set('buffers',object,0))
 after('texStorage2D',(target,levels,format,width,height)=>{
  const object=texture(target)
  names.textures.set(object,width+'×'+height)
  set('textures',object,width*height*bytesOf(format)*chain(levels)*(cube(target)?6:1))
 })
 after('texStorage3D',(target,levels,format,width,height,depth)=>set('textures',texture(target),width*height*depth*bytesOf(format)*chain(levels)))
 after('texImage2D',(target,level,format,...rest)=>{
  if(rest.length>3)image(target,level,format,rest[0],rest[1])
  else{const source=rest.at(-1);image(target,level,format,source?.width??0,source?.height??0)}
 })
 after('deleteTexture',object=>{set('textures',object,0);names.textures.delete(object)})
 const target=()=>gl.getParameter(0x8CA7)
 after('renderbufferStorage',(_,format,width,height)=>set('targets',target(),width*height*bytesOf(format)))
 after('renderbufferStorageMultisample',(_,samples,format,width,height)=>set('targets',target(),width*height*bytesOf(format)*Math.max(1,samples)))
 after('deleteRenderbuffer',object=>set('targets',object,0))
 return {
  total,
  get megabytes(){
   // Two colour buffers and a depth buffer, multiplied by the smoothing samples.
   const screen=gl.drawingBufferWidth*gl.drawingBufferHeight*4*(2+2*Math.max(1,gl.getContextAttributes?.()?.antialias?4:1))
   return Object.fromEntries(Object.entries({...total,screen}).map(([key,value])=>[key,Math.round(value/1048576)]))
  },
  largest(count=5){
   return [...sizes.textures].sort((a,b)=>b[1]-a[1]).slice(0,count).map(([object,bytes])=>(names.textures.get(object)??'?')+' '+Math.round(bytes/1048576)+' МБ')
  }
 }
}

export function gpuDetails(gl){
 const info=gl.getExtension('WEBGL_debug_renderer_info')
 const name=gl.getParameter(info?info.UNMASKED_RENDERER_WEBGL:gl.RENDERER)
 return name+' · текстуры до '+gl.getParameter(gl.MAX_TEXTURE_SIZE)
}
