import * as T from './three.module.min.js'

// Retain the opaque city and its depth at native resolution while the view
// stands still. Traffic, moving water, clocks and the sky stay live.
export function panorama(renderer,scene,camera,objects){
 const fixed=new Set(objects.filter(o=>!o.children.length&&!o.material.transparent))
 const context=renderer.getContext()
 const samples=context.getParameter(context.SAMPLES)
 const size=new T.Vector2()
 let target,disabled=false,valid=false,still=0
 const uniforms={colour:{value:null},depth:{value:null}}
 const quad=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
  uniforms,
  vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:`uniform sampler2D colour,depth;
   void main(){
    ivec2 pixel=ivec2(gl_FragCoord.xy);
    gl_FragDepth=texelFetch(depth,pixel,0).r;
    gl_FragColor=texelFetch(colour,pixel,0);
   }`
 }))
 quad.frustumCulled=false
 quad.renderOrder=-10000
 quad.visible=false
 scene.add(quad)
 function allocate(w,h){
  target?.dispose()
  target=new T.WebGLRenderTarget(w,h,{
   depthTexture:new T.DepthTexture(w,h,T.UnsignedIntType),
   minFilter:T.NearestFilter,magFilter:T.NearestFilter,samples
  })
  // Match the display shader path, including output-space fog.
  target.texture.internalFormat="RGBA8"
  target.isXRRenderTarget=true
  target.texture.colorSpace=renderer.outputColorSpace
  uniforms.colour.value=target.texture
  uniforms.depth.value=target.depthTexture
 }
 function draw(enabled){
  renderer.getDrawingBufferSize(size)
  if(disabled||!enabled||renderer.shadowMap.needsUpdate||size.x*size.y>3000000){
   valid=false;still=0
   if(target&&(!enabled||disabled||size.x*size.y>3000000)){
    target.dispose();target=null
    uniforms.colour.value=uniforms.depth.value=null
   }
   renderer.render(scene,camera)
   return
  }
  if(++still<3){renderer.render(scene,camera);return}
  if(!target||target.width!==size.x||target.height!==size.y){
   allocate(size.x,size.y)
   valid=false
  }
  if(!valid){
   const hide=[]
   scene.traverseVisible(o=>{
    if((o.isMesh||o.isLine||o.isPoints||o.isSprite)&&!fixed.has(o))hide.push(o)
   })
   for(const o of hide)o.visible=false
   try{
    renderer.setRenderTarget(target)
    if(context.checkFramebufferStatus(context.FRAMEBUFFER)===context.FRAMEBUFFER_COMPLETE){
     renderer.render(scene,camera)
     valid=true
    }else disabled=true
   }finally{
    renderer.setRenderTarget(null)
    for(const o of hide)o.visible=true
   }
  }
  if(disabled){renderer.render(scene,camera);return}
  const visible=[...fixed].filter(o=>o.visible)
  for(const o of visible)o.visible=false
  quad.visible=true
  try{renderer.render(scene,camera)}
  finally{
   quad.visible=false
   for(const o of visible)o.visible=true
  }
 }

 return {draw,get active(){return valid},reset(){valid=false;still=0}}
}
