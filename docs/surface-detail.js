import * as T from './three.module.min.js'

// Periodic, mipmapped material tile. R/G encode the slope of the aggregate,
// B the mineral colour, and A the slower variation in binder and roughness.
let tile,sky
export function aggregate(){
 if(tile)return tile
 const n=512,mask=n-1,pixels=new Uint8Array(n*n*4),height=new Float32Array(n*n)
 let seed=81441
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function field(size){
  const grid=Float32Array.from({length:size*size},rand)
  const at=(x,y)=>grid[(x%size)+(y%size)*size]
  return (x,y)=>{
   const u=x*size/n,v=y*size/n,a=Math.floor(u),b=Math.floor(v)
   const f=u-a,g=v-b
   return (1-g)*((1-f)*at(a,b)+f*at(a+1,b))+g*((1-f)*at(a,b+1)+f*at(a+1,b+1))
  }
 }
 const chips=field(164),fines=field(335),wash=field(19),patch=field(7),sand=field(63)
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  const i=x+y*n,stone=chips(x,y),grain=rand()
  height[i]=.46*stone+.31*fines(x,y)+.23*grain
  pixels[i*4+2]=Math.min(255,255*(height[i]*.78+grain*.19+(stone>.76?.17:0)))
  pixels[i*4+3]=255*(.31*patch(x,y)+.29*wash(x,y)+.4*sand(x,y))
 }
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  const i=x+y*n
  pixels[i*4]=128+125*(height[y*n+((x-1)&mask)]-height[y*n+((x+1)&mask)])
  pixels[i*4+1]=128+125*(height[((y-1)&mask)*n+x]-height[((y+1)&mask)*n+x])
 }
 tile=new T.DataTexture(pixels,n,n)
 tile.wrapS=tile.wrapT=T.RepeatWrapping
 tile.generateMipmaps=true;tile.magFilter=T.LinearFilter
 tile.minFilter=T.LinearMipmapLinearFilter;tile.anisotropy=8;tile.needsUpdate=true
 return tile
}

// An HDR environment for the selected model only. The renderer prefilters
// the panorama per roughness level. No extra six-pass render of the city.
function skyline(){
 if(sky)return sky
 const w=1024,h=w/2,data=new Uint16Array(w*h*4)
 const {sin,cos,exp,max}=Math
 const half=T.DataUtils.toHalfFloat,one=half(1)
 for(let i=0;i<w;i++){
  const a=i/w*Math.PI*2
  const ridge=.085+.042*sin(5*a)+.016*cos(13*a)+.008*sin(37*a)
  const glass=Math.floor(i/37)%3===1
  const line=glass?.125+.093*sin(Math.floor(i/37)*7)**2:ridge+.017*sin(150*a)
  for(let j=0;j<h;j++){
   const k=(i+j*w)*4,t=sin((j/h-.5)*Math.PI)
   let r,g,b
   if(t>line){
    const clouds=.42*max(0,sin(a*6+t*12)+.29*cos(22*a-t*32))**3
    const light=5*exp(-85*((t-.36)**2+2*(1-cos(a-1.6))))
    r=.94-.72*t+clouds+light;g=1.09-.59*t+clouds+light;b=1.29-.36*t+clouds+light
   }else if(t>-.06){
    const wall=glass&&t>ridge
    const l=wall?(j%7<2||i%6<1?.75:.22):.08+.04*cos(i*.77+j*.91)
    r=l;g=l*(wall?1.12:1.55);b=l*(wall?1.29:.92)
   }else{
    r=.097+.097*(-t);g=r*1.04;b=r*1.09
   }
   data[k]=half(r);data[k+1]=half(g);data[k+2]=half(b);data[k+3]=one
  }
 }
 sky=new T.DataTexture(data,w,h,T.RGBAFormat,T.HalfFloatType)
 sky.mapping=T.EquirectangularReflectionMapping
 sky.needsUpdate=true
 return sky
}

// A single uniform drives warm reflected light on the muzzle, the road
// and nearby buildings. No shadow passes or scene-wide shader variants.
const fireGlow={value:new T.Vector4(0,0,0,0)},muzzle=new T.Vector3()
export function shadeBreath(fire){
 const strength=fire?.userData.glow??0
 if(!strength){fireGlow.value.w=0;return}
 fire.localToWorld(muzzle.set(0,0,-1.24))
 fireGlow.value.set(muzzle.x,muzzle.y,muzzle.z,strength)
}
export function fireReflection(shader){
 shader.uniforms.fireGlow=fireGlow
 shader.fragmentShader='uniform vec4 fireGlow;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
  if(fireGlow.w>0.){
   vec3 toward=(viewMatrix*vec4(fireGlow.xyz,1.)).xyz+vViewPosition;
   float r2=max(.05,dot(toward,toward));
   if(r2<100.){
    float falloff=1.-r2*r2*.0001;
    float facing=max(0.,dot(normal,toward)*inversesqrt(r2));
    outgoingLight+=diffuseColor.rgb*vec3(1.,.165,.008)*(.3183*fireGlow.w*facing*falloff*falloff/(.42+pow(r2,.825)));
   }
  }
  #include <opaque_fragment>
 `)
}

export function finishRide(model,dragon){
 const paints=new Set()
 model.body.traverse(o=>{
  const m=o.material
  if(!m?.isMeshStandardMaterial||paints.has(m))return
  paints.add(m)
  const glass=m.transparent,coat=!dragon&&!glass&&m.roughness<.42
  if(coat&&!m.emissive.getHex())m.roughness=Math.min(m.roughness,m.metalness>.45?.16:.17)
  if(glass){m.opacity=Math.min(.44,m.opacity+.09);m.roughness=.105}
  m.envMap=skyline()
  m.userData.ambient=glass?1.48:dragon?.36:m.metalness>.45?1.26:coat?.73:.45
  m.envMapIntensity=m.userData.ambient
  const previous=m.onBeforeCompile,priorKey=m.customProgramCacheKey()
  m.customProgramCacheKey=()=>priorKey+'-finish-'+dragon+'-'+glass+'-'+coat+'-'+!!model.fire
  m.onBeforeCompile=function(shader,gl){
   previous.call(this,shader,gl)
   if(model.fire)fireReflection(shader)
   shader.uniforms.surfaceTile={value:aggregate()}
   shader.vertexShader='varying vec3 modelPoint;\n'+shader.vertexShader.replace('#include <begin_vertex>',
    '#include <begin_vertex>\nmodelPoint=position;')
   shader.fragmentShader='varying vec3 modelPoint; uniform sampler2D surfaceTile;\n'+shader.fragmentShader
   shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_maps>',`
    #include <normal_fragment_maps>
    vec3 st=modelPoint*${dragon?'0.72':'1.8'};
    vec4 micro=texture2D(surfaceTile,st.xy+st.z*vec2(.73,.41));
    vec4 patina=texture2D(surfaceTile,st.zy*.21+st.x*vec2(.14,-.24));
    float speck=micro.b-.5, weathering=patina.a-.5;
    float amount=${glass?'.012':coat?'.074':dragon?'.60':'.32'};
    roughnessFactor=clamp(roughnessFactor+(weathering+.5*speck)*amount,.08,1.);
    normal=normalize(normal+vec3(micro.rg-.5,0.)*amount);
    diffuseColor.rgb*=1.+amount*(speck*.51+weathering*.69);
    ${dragon?`diffuseColor.rgb*=vec3(1.13,1.08,1.04);
     diffuseColor.rgb+=vec3(.018,.012,.008)*smoothstep(.48,.82,patina.b);`:
    `diffuseColor.rgb*=.78+.19*smoothstep(.04,1.15,modelPoint.y);`}
   `).replace('#include <opaque_fragment>',`
    // Preserve paint hue as highlights roll off into the glass reflection.
    ${coat||glass?`
     float rim=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
     outgoingLight=mix(outgoingLight,vec3(.69,.81,.95),rim*.21);
     outgoingLight*=.79+.21*smoothstep(-.55,.65,inverseTransformDirection(normal,viewMatrix).y);`:''}
    vec3 hot=max(outgoingLight-vec3(.65),vec3(0.));
    outgoingLight=outgoingLight-hot+hot/(1.+hot*2.9);
    #include <opaque_fragment>
   `)
  }
 })
 model.illuminate=night=>{
  for(const mat of paints)mat.envMapIntensity=mat.userData.ambient*(1-.89*night)
 }
 return model
}

// Project a soft contact shadow straight onto the relief. The core weakens
// as the wheels lift and the sun casts a wider penumbra away from the chassis.
const footprint=new T.Vector4(),extent=new T.Vector3(),offset=new T.Vector2()
export function shadeRoad(pose,lift,sun){
 extent.z=0
 if(!pose)return
 footprint.set(pose.x,pose.z,pose.dx,pose.dz)
 extent.set(pose.w,pose.half,1/(1+lift*1.7))
 const dir=sun.position,base=sun.target.position
 const k=(.38*pose.w+lift)/Math.max(820,dir.y-base.y)
 offset.set((base.x-dir.x)*k,(base.z-dir.z)*k)
}
export function roadFinish(shader){
 fireReflection(shader)
 shader.uniforms.driverPose={value:footprint}
 shader.uniforms.driverExtent={value:extent}
 shader.uniforms.lightOffset={value:offset}
 shader.uniforms.aggregateTile={value:aggregate()}
 shader.fragmentShader='uniform sampler2D aggregateTile; uniform vec4 driverPose; uniform vec3 driverExtent; uniform vec2 lightOffset;\n'+shader.fragmentShader
   .replace('#include <color_fragment>',`
    #include <color_fragment>
    float neutral=max(diffuseColor.r,max(diffuseColor.b,diffuseColor.g))-min(diffuseColor.r,min(diffuseColor.b,diffuseColor.g));
    float pavement=(1.-smoothstep(.033,.07,neutral))*(1.-smoothstep(.28,.44,diffuseColor.r));
    pavement*=1.-smoothstep(.11,.47,length(fwidth(streetXZ)));
    vec4 grit=texture2D(aggregateTile,streetXZ/4.2);
    vec4 wear=texture2D(aggregateTile,mat2(.8,.6,-.6,.8)*streetXZ/15.7);
    vec4 patches=texture2D(aggregateTile,streetXZ/48.1);
    float flecks=(grit.b-.5)*1.32+(wear.b-.5)*.49+(patches.a-.5)*.29;
    float binder=wear.a-.5;
    diffuseColor.rgb*=1.+pavement*(flecks+.45*binder-.058);
    diffuseColor.rgb+=pavement*vec3(.012,.008,.003)*binder;
    vec2 p=streetXZ-driverPose.xy;
    if(driverExtent.z>0. && dot(p,p)<256.){
     mat2 localAxes=mat2(driverPose.w,driverPose.z,-driverPose.z,driverPose.w);
     vec2 local=abs(localAxes*p)-driverExtent.xy*.78;
     vec2 sunShape=abs(localAxes*(p-lightOffset))-driverExtent.xy*.86;
     float contact=1.-smoothstep(-.23,.54,length(max(local,vec2(0.)))+min(max(local.x,local.y),0.));
     float shade=1.-smoothstep(0.,.61,length(max(sunShape,vec2(0.))));
     diffuseColor.rgb*=1.-.49*contact*driverExtent.z-.27*shade*sqrt(driverExtent.z);
    }
   `).replace('#include <normal_fragment_maps>',`
    #include <normal_fragment_maps>
    vec2 chips=(grit.xy-.5)*1.38+(wear.xy-.5)*.54;
    normal=normalize(normal+mat3(viewMatrix)*vec3(chips.x,0.,chips.y)*pavement);
   `)
}
