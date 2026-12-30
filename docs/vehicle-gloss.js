import * as T from './three.module.min.js'

// Kinds of surface stored per vertex by tools/car-kit.mjs. The converted
// source cars only mark their lamps; their materials are told by exact colour.
export const surface={matt:0,head:1,tail:2,glass:3,paint:4,chrome:5}
// Values are the linear bytes stored in the files.
const palettes={
 'GAZ-24':{glass:[0x081118],paint:[0x010202],chrome:[0x979aa3,0x7f8789,0x8f9294,0x99a1a6]},
 BMW_X5_2020_e0cb9b7d5f:{glass:[0x040b10],paint:[0x03133f],chrome:[0xc5c5c5,0x32383d]},
 Dodge_CHALLENGER_2018_25a0a63d9c:{glass:[0x04090d],paint:[0x1c2b13],chrome:[0x54585d,0x2e3134]},
 Lamborghini_HURACAN_2021_196187b593:{glass:[0x060d13,0x03090f],paint:[0x031746,0xcb3403],chrome:[0x2d3339,0x3d4142]}
}
export function markSurfaces(geometry,key){
 const palette=palettes[key],{lampPart,color}=geometry.attributes
 if(!palette||!lampPart)return
 const kinds=new Map(Object.entries(palette).flatMap(([name,list])=>list.map(rgb=>[rgb,surface[name]])))
 const c=color.array,a=lampPart.array
 for(let i=0;i<a.length;i++)if(!a[i])a[i]=kinds.get(c[i*4]<<16|c[i*4+1]<<8|c[i*4+2])??0
}

// Clear coat without an environment map: the reflected ray picks the sky, the
// horizon or the ground, with the light of the current hour and season.
export function gloss(material){
 const compile=material.onBeforeCompile,key=material.customProgramCacheKey()
 material.onBeforeCompile=shader=>{
  compile.call(material,shader)
  shader.vertexShader='varying float surfaceKind;\n'+shader.vertexShader
   .replace('#include <begin_vertex>','#include <begin_vertex>\nsurfaceKind=lampPart;')
  if(!/attribute float lampPart/.test(shader.vertexShader))shader.vertexShader='attribute float lampPart;\n'+shader.vertexShader
  shader.fragmentShader='varying float surfaceKind;\n'+shader.fragmentShader
   .replace('#include <opaque_fragment>',`
    if(surfaceKind>3.5||surfaceKind>.5&&surfaceKind<1.5){
     float coat=surfaceKind<1.5?.55:step(4.5,surfaceKind);
     vec3 eye=normalize(vViewPosition),mirror=reflect(-eye,normal);
     float rise=dot(mirror,normalize(vec3(viewMatrix[1].xyz)));
     float edge=pow(1.-clamp(dot(eye,normal),0.,1.),4.);
     vec3 skyLight=vec3(.6),glint=vec3(0.);
     #if NUM_HEMI_LIGHTS > 0
      skyLight=hemisphereLights[0].skyColor*.4;
     #endif
     #if NUM_DIR_LIGHTS > 0
      glint=directionalLights[0].color*pow(max(0.,dot(mirror,directionalLights[0].direction)),mix(160.,60.,coat))*mix(.32,.2,coat);
     #endif
     vec3 scenery=skyLight*mix(vec3(.13,.13,.12),mix(vec3(.95),vec3(.56,.68,.84),smoothstep(.12,.8,rise)),smoothstep(-.05,.09,rise));
     vec3 polish=mix(vec3(.05)+.42*edge,diffuseColor.rgb*.85+.1*edge,coat);
     outgoingLight=outgoingLight*mix(1.,.42,coat)+scenery*polish+glint;
    }
    #include <opaque_fragment>`)
 }
 material.customProgramCacheKey=()=>key+'-gloss'
}

// Whole panes, tinted by the sky they mirror at a shallow angle.
export function cabinGlass(){
 const material=new T.MeshPhongMaterial({color:0x1c2b31,transparent:true,opacity:.3,side:T.DoubleSide,depthWrite:false,shininess:120,specular:0x8899a0})
 material.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 eye=normalize(vViewPosition),mirror=reflect(-eye,normal);
   float edge=pow(1.-clamp(abs(dot(eye,normal)),0.,1.),3.);
   float rise=dot(mirror,normalize(vec3(viewMatrix[1].xyz)));
   vec3 skyLight=vec3(.6);
   #if NUM_HEMI_LIGHTS > 0
    skyLight=hemisphereLights[0].skyColor*.4;
   #endif
   float seen=smoothstep(-.05,.35,rise)*(.09+.75*edge);
   outgoingLight+=skyLight*vec3(.72,.84,.95)*seen;
   diffuseColor.a=clamp(diffuseColor.a+seen*.8,0.,.9);
   #include <opaque_fragment>`)
 }
 material.customProgramCacheKey=()=>'cabin-glass'
 return material
}
