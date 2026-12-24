import * as T from './three.module.min.js'
import {readImage} from './asset-store.js?v=1'

// Copernicus Sentinel-2 L2A, S2A_38TLP_20250823_0_L2A. Grid spans 32 by 40 km.
// Fine-scale albedo from Poly Haven, aerial_grass_rock and rocky_terrain_02.
export function landscape(ground,near,hills,refresh){
 const regionReady={value:0},detailReady={value:0}
 function load(name,repeat){
  const tx=new T.Texture()
  readImage(new URL(name+'.jpg?v=1',import.meta.url)).then(image=>{
   tx.image=image
   tx.needsUpdate=true
   if(repeat)detailReady.value+=.5
   else regionReady.value=1
   refresh()
  }).catch(error=>console.warn('Текстура рельефа',name,error))
  tx.colorSpace=T.SRGBColorSpace
  if(repeat)tx.wrapS=tx.wrapT=T.RepeatWrapping
  tx.anisotropy=4
  return {value:tx}
 }
 const shared={regionReady,regionMap:load('kislovodsk-august',false)}
 const fine={detailReady,turfMap:load('aerial_grass_rock',true),stoneMap:load('rocky_terrain_02',true)}
 for(const obj of [ground,near,hills]){
  const mat=obj.material,before=mat.onBeforeCompile
  const key=mat.customProgramCacheKey()
  mat.customProgramCacheKey=()=>key+'landscape46'
  mat.onBeforeCompile=(s,renderer)=>{
   before.call(mat,s,renderer)
   Object.assign(s.uniforms,shared,fine)
   s.fragmentShader='uniform sampler2D regionMap,turfMap,stoneMap; uniform float regionReady,detailReady;\n'+s.fragmentShader.replace('if(snow>0.){',`
    if(natural>.5){
     vec2 local=groundPos.xz/vec2(32000.,-40000.);
     float inSurvey=1.-smoothstep(.365,.495,max(abs(local.x),abs(local.y)));
     vec3 sat=texture2D(regionMap,local+.5).rgb;
     float rangeM=length(vViewPosition);
     float high=smoothstep(520.,1850.,cameraPosition.y-groundPos.y);
     float outer=smoothstep(4400.,6700.,length(groundPos.xz));
     vec3 grad=inverseTransformDirection(normal,viewMatrix);
     float slope=1.-abs(grad.y);
     float green=smoothstep(.002,.024,diffuseColor.g-max(diffuseColor.r,diffuseColor.b));
     float stream=smoothstep(.016,.052,diffuseColor.b-diffuseColor.r)*smoothstep(.01,.06,diffuseColor.g-diffuseColor.r);
     float weight=max(outer*high,high*.72);
     weight=max(weight,green*.36*smoothstep(100.,900.,rangeM));
     if(${obj===hills?'true':'false'})weight=.94;
     vec3 lit=outgoingLight/max(diffuseColor.rgb,vec3(.025));
     vec3 mapped=sat*clamp(lit,vec3(.04),vec3(2.2))*1.36;
     outgoingLight=mix(outgoingLight,mapped,regionReady*inSurvey*weight);
     if(rangeM<1450.&&detailReady>.99){
      vec2 uv=groundPos.xz+groundPos.y*vec2(.31,-.23);
      vec2 oblique=mat2(.8,.6,-.6,.8)*uv;
      vec3 grass=texture2D(turfMap,uv/9.).rgb;
      vec3 meadow=texture2D(turfMap,oblique/53.).rgb;
      vec3 stone=texture2D(stoneMap,oblique/12.).rgb;
      vec3 debris=texture2D(stoneMap,uv/76.).rgb;
      float fine=1.-smoothstep(80.,390.,rangeM);
      float medium=1.-smoothstep(410.,1450.,rangeM);
      float cliff=smoothstep(.048,.205,slope+.06*(debris.r-.22));
      float relief=mix(dot(meadow,vec3(.27,.58,.15)),dot(grass,vec3(.27,.58,.15)),fine*.62);
      float detail=clamp(.53+relief*3.4,.51,1.67);
      vec3 grit=mix(debris,stone,fine*.78);
      vec3 scrub=outgoingLight*detail;
      vec3 escarpment=mix(scrub,grit*lit*.78,cliff*.88);
      outgoingLight=mix(outgoingLight,escarpment,medium*green);
      float flow=sin(dot(uv,vec2(2.8,4.2))+11.*grit.r)*.07;
      outgoingLight*=1.+stream*medium*clamp(flow+grit.r-.16,-.25,.25);
     }
    }
    if(snow>0.){`)
  }
 }
 return shared
}
