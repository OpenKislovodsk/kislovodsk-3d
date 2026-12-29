import * as T from './three.module.min.js'

// A depth pass hides the edges on the far side of walls and terrain.
export function wireframe(){
 const dark=new T.Color(0x06121e)
 const depth=new T.MeshBasicMaterial({side:T.DoubleSide,colorWrite:false,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:2})
 const lines=new T.MeshBasicMaterial({side:T.DoubleSide,wireframe:true,fog:false,depthWrite:false})
 lines.onBeforeCompile=s=>{
  s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>',`
   #ifdef USE_INSTANCING_COLOR
    diffuseColor.rgb=vec3(.23,.89,.73);
   #else
    diffuseColor.rgb=mix(vec3(.48,.85,1.),vec3(.055,.20,.32),smoothstep(80.,6000.,gl_FragCoord.z/gl_FragCoord.w));
   #endif
  `)
 }
 return (gl,scene,cam)=>{
  const {background,overrideMaterial}=scene,clear=gl.autoClear,hidden=[]
  scene.traverseVisible(o=>{
   if(o.isSprite||o.isPoints||o.isLine||o.isMesh&&o.material.depthWrite===false&&
      (o.material.blending===T.AdditiveBlending||o.material.side===T.BackSide||!o.material.depthTest))hidden.push(o)
  })
  for(const o of hidden)o.visible=false
  try{
   scene.background=dark
   scene.overrideMaterial=depth
   gl.render(scene,cam)
   scene.background=null
   gl.autoClear=false
   scene.overrideMaterial=lines
   gl.render(scene,cam)
  }finally{
   gl.autoClear=clear
   scene.background=background
   scene.overrideMaterial=overrideMaterial
   for(const o of hidden)o.visible=true
  }
 }
}
