import * as T from './three.module.min.js'

// Share a single pair of textures across the forest and individually
// placed branches. Procedural grain remains visible during loading.
const ready={value:0},maps={}
export function prepareBark(refresh,compact){
 const loader=new T.TextureLoader()
 for(const [key,kind] of [['barkColour','diff'],['barkNormal','nor_gl']]){
  const texture=loader.load('bark_brown_02_'+kind+'_1k.jpg',()=>{
   if(compact){
    const canvas=document.createElement('canvas')
    canvas.width=canvas.height=512
    const ctx=canvas.getContext('2d')
    if(ctx){
     ctx.drawImage(texture.image,0,0,512,512)
     texture.image=canvas
    }
   }
   ready.value+=.5
   refresh()
  })
  texture.wrapS=texture.wrapT=T.RepeatWrapping
  texture.anisotropy=compact?2:4
  if(kind==='diff')texture.colorSpace=T.SRGBColorSpace
  maps[key]={value:texture}
 }
}

export function applyBark(shader,canopy=false){
 Object.assign(shader.uniforms,maps,{barkReady:ready})
 shader.vertexShader='varying vec3 woodPos,woodNormal; varying float woodSeed;\n'+
  shader.vertexShader.replace('#include <project_vertex>',`
   #include <project_vertex>
   vec3 size=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
   woodPos=transformed*size;
   woodNormal=normalize(normal/max(size,vec3(.001)));
   woodSeed=fract(dot(instanceMatrix[3].xz,vec2(.127,.283)));
  `)
 shader.fragmentShader=`
  uniform sampler2D barkColour,barkNormal;
  uniform float barkReady;
  varying vec3 woodPos,woodNormal;
  varying float woodSeed;
 `+shader.fragmentShader.replace('#include <normal_fragment_begin>',`
  #include <normal_fragment_begin>
  if(barkReady>=1. && ${canopy?'!crown':'true'}){
   float closeWood=1.-smoothstep(9.,45.,length(vViewPosition));
   if(closeWood>.001){
    // Blend projections around the trunk and across horizontal branches.
    vec3 weights=pow(abs(normalize(woodNormal)),vec3(4.));
    weights/=max(.001,weights.x+weights.y+weights.z);
    vec3 woodPoint=woodPos*vec3(1.14,.74,1.14)+woodSeed*vec3(.71,.53,.91);
    vec2 sideA=woodPoint.zy,sideB=woodPoint.xy,top=woodPoint.xz;
    vec3 albedo=texture2D(barkColour,sideA).rgb*weights.x+
     texture2D(barkColour,sideB).rgb*weights.z+texture2D(barkColour,top).rgb*weights.y;
    vec3 relief=texture2D(barkNormal,sideA).rgb*weights.x+
     texture2D(barkNormal,sideB).rgb*weights.z+texture2D(barkNormal,top).rgb*weights.y;
    float groove=dot(albedo,vec3(.24,.67,.09));
    float birch=${canopy?'vLeafUV.x< -1.5?1.:0.':'smoothstep(.26,.6,diffuseColor.g)'};
    float scale=clamp(.42+4.8*groove,.42,1.6);
    vec3 timber=mix(diffuseColor.rgb*scale,albedo*1.15,.52);
    // Birch has pale peeling bark with narrow transverse lenticels.
    vec2 paper=vec2((woodPoint.x+.72*woodPoint.z)*.78,woodPoint.y*3.2);
    float stripe=texture2D(barkColour,paper.yx).r;
    float scar=1.-smoothstep(.025,.09,stripe);
    vec3 whiteBark=diffuseColor.rgb*(.78+.42*scale)*(1.-.62*scar);
    diffuseColor.rgb=mix(diffuseColor.rgb,mix(timber,whiteBark,birch),closeWood);
    vec3 upright=mat3(viewMatrix)*vec3(0.,1.,0.);
    vec3 across=cross(upright,normal);
    vec3 along=cross(normal,across);
    vec2 tilt=(relief.xy*2.-1.)*mix(.72,.28,birch);
    normal=normalize(normal+closeWood*(across*tilt.x+along*tilt.y));
   }
  }
 `)
}
