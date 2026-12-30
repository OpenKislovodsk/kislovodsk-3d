import {kmvBounds} from './kmv.js?v=4'
import {elbrusBounds} from './elbrus-places.js?v=4'
import {reliefNoise} from './relief-noise.js?v=206'
import * as T from './three.module.min.js'
// Add a row or column at each survey boundary. A cell can then end
// exactly on that boundary instead of straddling it by up to 620 m.
function axisSamples(axis,edges,divisions){
 // Only refine the coarse outer DEM. Preserve every measured sample.
 for(let i=1;i<axis.length;i++){
  const span=axis[i]-axis[i-1]
  if(span>=500)for(let k=1;k<divisions;k++)edges.push(axis[i-1]+span*k/divisions)
 }
 const samples=Array.from(new Set([...axis,...edges.filter(x=>x>axis[0]&&x<axis.at(-1))])).sort((a,b)=>a-b)
 let i=0
 return samples.map(value=>{
  while(i<axis.length-2&&axis[i+1]<value)i++
  return {value,i,f:(value-axis[i])/(axis[i+1]-axis[i])}
 })
}

// Extend the local height field with a sampled DEM in the same east/south axes.
export function ranges(scene,data,height,highlands=false,gum=false,airport=false,resorts=false,elbrus=false){
 const [nx,nz]=new Int32Array(data,0,2),x=new Int32Array(data,8,nx),z=new Int32Array(data,8+4*nx,nz),h=new Int16Array(data,8+4*(nx+nz))
 const {west,east,south}=elbrusBounds
 const surveys=[
  [-8000,-9000,8000,7000],[-12000,-6400,-8000,3600],
  ...(airport?[[kmvBounds.x0,kmvBounds.z0,kmvBounds.right,-9000],[8000,-9000,kmvBounds.right,kmvBounds.bottom]]:[]),
  ...(gum?[[-46800,-9000,-12000,18000],[-70000,7000,-46800,18000]]:[]),
  ...(highlands?[[-32120,7000,0,54000]]:[]),
  ...(resorts?[[-136000,-5200,-56000,75600]]:[]),
  ...(elbrus?[[west,54000,east,south]]:[])
 ]
 const xs=axisSamples(x,surveys.flatMap(([l,,r])=>[l,r]),2)
 const zs=axisSamples(z,surveys.flatMap(([,t,,b])=>[t,b]),4)
 const size=xs.length
 const low=new T.Color('#aaba88'),slope=new T.Color('#7f935f'),rock=new T.Color('#716d64'),snowfield=new T.Color('#fbfdff')
 const geom=new T.BufferGeometry(),pts=[],idx=[],shade=[],ref=new T.Color()
 for(let j=0;j<zs.length;j++)for(let i=0;i<size;i++){
  const k=j*size+i,u=xs[i].value,v=zs[j].value,r=Math.hypot(u,v)
  const at=zs[j].i*nx+xs[i].i
  const a=T.MathUtils.lerp(h[at],h[at+1],xs[i].f)
  const b=T.MathUtils.lerp(h[at+nx],h[at+nx+1],xs[i].f)
  const edge=Math.max(Math.abs(u)-8000,Math.abs(v+1000)-8000)
  // The outer grid was sampled with a curvature correction. Keep it
  // except at survey edges where the detailed DEM sets the shared height.
  let y=T.MathUtils.lerp(a,b,zs[j].f)-880-Math.max(0,r-9000)**2/14000000
  const gap=surveys.reduce((d,[l,t,r,b])=>Math.min(d,Math.max(l-u,t-v,u-r,v-b)),Infinity)
  if(gap===0)y=height(u,v)
  // Sub-grid relief follows the local height range and tapers at survey seams.
  const fx=xs[i].f,fz=zs[j].f
  if(gap>0&&y>430&&(fx>0&&fx<1||fz>0&&fz<1)){
   const ridge=1-Math.abs(Math.sin(u*.0071+v*.0032+1.6*Math.sin(v*.005-u*.002)))
   const fold=Math.sin(v*.014-u*.006+ridge*2)
   const span=Math.max(h[at],h[at+1],h[at+nx],h[at+nx+1])-Math.min(h[at],h[at+1],h[at+nx],h[at+nx+1])
   const weight=Math.max(4*fx*(1-fx),4*fz*(1-fz))*T.MathUtils.smoothstep(gap,0,2400)
   y+=weight*Math.min(54,span*.16)*(.96*(ridge-.35)+.46*fold)*T.MathUtils.smoothstep(y,430,1150)
  }
  pts.push(u,y,v)
  const rough=Math.sin(i*12.23+j*39.13)*.5+.5, snow=y+rough*185
  ref.copy(low).lerp(slope,T.MathUtils.smoothstep(edge,170,4900)).lerp(rock,T.MathUtils.clamp((y-840)/1080,0,1))
  ref.lerp(snowfield,T.MathUtils.clamp((snow-2320)/680,0,1)).multiplyScalar(.92+.12*rough)
  shade.push(ref.r,ref.g,ref.b)
  if(i&&j&&(v!==-6400&&zs[j-1].value!==3600||xs[i-1].value< -12000||u> -8000)&&!surveys.some(([l,t,r,b])=>xs[i-1].value>=l&&zs[j-1].value>=t&&u<=r&&v<=b)){
   idx.push(k-size-1,k-1,k,k-size-1,k,k-size)
  }
 }
 for(const [edgeZ,step] of [[-6400,40],[3600,20]]){
  const row=zs.findIndex(p=>p.value===edgeZ)
  if(row<0)continue
  for(let i=1;i<size;i++){
   const left=xs[i-1].value,right=xs[i].value
   if(left< -12000||right> -8000)continue
   const k=row*size+i
   // Some ridge vertices fall halfway between access grid samples.
   const elevation=u=>{
    const a=Math.floor(u/step)*step
    return u===a?height(a,edgeZ):(height(a,edgeZ)+height(a+step,edgeZ))*.5
   }
   pts[(k-1)*3+1]=elevation(left)
   pts[k*3+1]=elevation(right)
   const top=edgeZ<0,k0=top?k-size-1:k+size
   // Split the single face touching the opening into a fan.
   let start=k-1
   for(let u=(Math.floor(left/step)+1)*step;u<right;u+=step){
    const next=pts.length/3
    pts.push(u,elevation(u),edgeZ)
    shade.push(shade[3*k],shade[3*k+1],shade[3*k+2])
    if(top)idx.push(k0,start,next)
    else idx.push(k0,next,start)
    start=next
   }
   if(top)idx.push(k0,start,k)
   else idx.push(k0,k,start)
  }
 }
 geom.setAttribute('position',new T.Float32BufferAttribute(pts,3))
 geom.setAttribute('color',new T.Float32BufferAttribute(shade,3))
 geom.setIndex(idx);geom.computeVertexNormals()
 const m=new T.Mesh(geom,relief(scene));scene.add(m)
 // Sample the exact triangles on the far side of a survey seam.
 function cell(axis,value){
  let l=0,r=axis.length-1
  while(r-l>1){
   const i=(l+r)>>1
   if(axis[i].value<=value)l=i
   else r=i
  }
  return l
 }
 m.userData.surface=(u,v)=>{
  if(u<x[0]||u>x.at(-1)||v<z[0]||v>z.at(-1))return
  const i=cell(xs,u),j=cell(zs,v),k=j*size+i
  const a=(u-xs[i].value)/(xs[i+1].value-xs[i].value)
  const b=(v-zs[j].value)/(zs[j+1].value-zs[j].value)
  const p=geom.attributes.position
  return a>=b?p.getY(k)*(1-a)+p.getY(k+1)*(a-b)+p.getY(k+size+1)*b:
   p.getY(k)*(1-b)+p.getY(k+size)*(b-a)+p.getY(k+size+1)*a
 }
 return m
}

// Clip only the shared parts of the detailed surveys. The outer grid
// already ends at the same boundaries and needs no clipping in the shader.
export function relief(scene,cutouts=[]){
 const mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,fog:true})
 const mask=cutouts.map(([l,t,r,b])=>`if(groundPos.x>=${l}.&&groundPos.x<=${r}.&&groundPos.z>=${t}.&&groundPos.z<=${b}.)discard;`).join('\n')
 mat.customProgramCacheKey=()=>mask
 mat.onBeforeCompile=s=>{
  s.uniforms.strata={value:reliefNoise()}
  s.uniforms.haze={value:scene.fog.color}
  s.fragmentShader=`uniform sampler2D strata; uniform vec3 haze;
   // Fade the distant tint and haze from the actual survey boundary.
   float surveyDistance(vec2 xz){
    vec2 city=abs(xz+vec2(0.,1000.))-8000.;
    vec2 west=abs(xz+vec2(10000.,1400.))-vec2(2000.,5000.);
    return min(max(city.x,city.y),max(west.x,west.y));
   }
  `+s.fragmentShader.replace('#include <opaque_fragment>',`
   #include <opaque_fragment>
   // Apply aerial perspective after satellite albedo and seasonal colouring.
   vec3 localSurface=gl_FragColor.rgb;
   float depth=length(vViewPosition);
   vec3 norm=inverseTransformDirection(normal,viewMatrix);
   float day=smoothstep(.018,.28,haze.g);
   ${mask}
   float highland=smoothstep(13500.,21000.,length(groundPos.xz));
   float rock=max(smoothstep(1300.,2600.,groundPos.y),.68*smoothstep(.08,.44,1.-norm.y)*highland);
   float cap=smoothstep(2080.,2850.,groundPos.y+350.*norm.y-320.*abs(norm.x));
   vec3 tint=mix(haze,haze*vec3(.48,.72,1.08),.76*day);
   float mist=.27*smoothstep(3000.,31000.,depth)+.16*smoothstep(20000.,68000.,depth);
   // Break up broad DEM slopes without moving surveyed ridgelines.
   vec2 slopeUV=groundPos.xz+groundPos.y*vec2(.51,-.39);
   float crag=texture2D(strata,slopeUV/7100.).r-.5;
   float bands=texture2D(strata,(slopeUV+vec2(0.,groundPos.y*2.7))/2450.).r-.5;
   cap=smoothstep(.06,.94,cap+.76*crag+.32*bands);
   float fine=texture2D(strata,slopeUV/780.).r-.5;
   float relief=clamp(1.+(.45+.55*day)*(.75*crag+.54*bands+.33*fine),.62,1.4);
   float face=clamp(.57+.65*norm.x+.27*norm.y-.17*norm.z,0.,1.);
   vec3 stone=vec3(.19,.235,.31)*(.43+.74*face);
   vec3 ice=mix(vec3(.31,.44,.63),vec3(1.,.992,.98),face);
   vec3 surface=mix(gl_FragColor.rgb,mix(stone,ice,cap),rock*day);
   // Distant hills and detailed surveys use one base palette at their
   // boundaries. The higher scree and permanent ice retain local detail.
   float baseWeight=highland*(1.-rock);
   vec3 meadow=vec3(.17,.22,.095)*(.76+.45*face);
   surface=mix(surface,meadow,.44*baseWeight*day);
   // Near the camera the large-scale haze must not flatten the rock beds.
   float closeSlope=1.-smoothstep(550.,2400.,depth);
   if(closeSlope>.01){
    float fracture=texture2D(strata,slopeUV/175.).r-.5;
    float chip=texture2D(strata,slopeUV/43.).r-.5;
    float beds=groundPos.y*.21+dot(groundPos.xz,vec2(.038,-.024))+fracture*1.7;
    float joints=1.-smoothstep(.03,.24,abs(fract(beds)-.5));
    float exposed=smoothstep(.055,.29,1.-abs(norm.y))*(1.-cap);
    float shading=.58*fracture+.41*chip-.24*exposed*joints*(1.-smoothstep(.15,.55,fwidth(beds)));
    surface*=1.+closeSlope*mix(.32,1.,day)*shading;
    surface=mix(surface,surface*vec3(1.12,1.03,.92),exposed*closeSlope*day);
    // Let high, steep faces show through the snow. The projected bands
    // follow the rock face on both sides of the ridge, even in a top view.
    float alpineFace=highland*smoothstep(1300.,1850.,groundPos.y);
    if(alpineFace>.01){
     vec2 plane=vec2(dot(groundPos.xz,vec2(.78,.63)),groundPos.y);
     float fold=texture2D(strata,plane/870.).r-.5;
     float seam=texture2D(strata,(plane+vec2(60.,33.)*fold)/156.).r-.5;
     float erosion=texture2D(strata,(slopeUV+plane.y*vec2(.37,-.18))/295.).r-.5;
     float exposedFace=smoothstep(.045,.28,1.-abs(norm.y)+.24*fold+.16*erosion);
     float ridge=smoothstep(.18,.47,abs(seam+.31*fold));
     float ledge=1.-smoothstep(.08,.36,abs(fract(plane.y/29.+fold*1.6+seam*.55)-.5));
     float contrast=.8+.68*fold+.45*erosion+.31*seam-.16*ridge-.12*ledge;
     vec3 bedrock=vec3(.30,.29,.28)*clamp(contrast,.45,1.34)*(.67+.52*face);
     float bare=exposedFace*(1.-.36*cap);
     surface=mix(surface,bedrock,alpineFace*closeSlope*day*bare*.83);
     surface*=1.+alpineFace*closeSlope*(.5*erosion+.22*seam)*(.35+.65*day);
     // Exposed strata continue between the protruding rock meshes. Use
     // a world-space projection so the joints cross tile borders intact.
     float nearFace=1.-smoothstep(220.,920.,depth);
     if(nearFace>.01){
      vec2 faceUV=vec2(dot(groundPos.xz,vec2(.63,-.78)),groundPos.y);
      float chips=texture2D(strata,faceUV/53.).r-.5;
      float drift=texture2D(strata,slopeUV/210.).r-.5;
      float stratum=groundPos.y*.17+dot(groundPos.xz,vec2(.026,-.018))+drift*1.5+chips*.32;
      float joint=1.-smoothstep(.02,.16,abs(fract(stratum)-.5));
      float detail=1.-smoothstep(.12,.52,fwidth(stratum));
      float slopeWeight=smoothstep(.12,.42,1.-abs(norm.y));
      float uncovered=smoothstep(-.1,.35,drift+.48*chips+.19*erosion+(.5-cap)*.18);
      float shade=clamp(.78+.58*chips+.45*drift-.24*joint*detail,.38,1.14);
      float weight=nearFace*alpineFace*slopeWeight;
      vec3 layer=vec3(.39,.38,.36)*shade*(.64+.5*face);
      surface=mix(surface,layer,weight*uncovered*day*.88);
      surface*=1.+weight*(.55*chips+.34*drift-.18*joint*detail)*(.35+.65*day);
     }
    }
   }
   float vista=smoothstep(5200.,16500.,depth)*day;
   if(vista>0.){
    vec2 cliff=groundPos.xz+groundPos.y*vec2(.32,-.75);
    float ribs=texture2D(strata,cliff/1420.+bands*.17).r-.5;
    float gullies=texture2D(strata,cliff/465.+ribs*.13).r-.5;
    float strataLight=clamp(1.+.68*norm.x+.29*norm.z+.56*ribs+.43*gullies,.49,1.49);
    float snowline=smoothstep(2230.,2650.,groundPos.y+335.*norm.y+510.*ribs+280.*gullies-460.*abs(norm.x));
    surface=mix(surface,mix(stone,ice,snowline),vista*.64*smoothstep(1650.,2370.,groundPos.y));
    surface*=mix(1.,strataLight,vista);
    mist*=1.-.49*vista;
   }
   mist=mix(mist*(1.-cap*.74),1.,smoothstep(78600.,92500.,depth));
   // Blend in linear colour, then taper the city fog in output colour space.
   float farBlend=smoothstep(0.,3000.,surveyDistance(groundPos.xz));
   gl_FragColor.rgb=mix(localSurface,mix(surface*relief,tint,mist),farBlend);`).replace('#include <fog_fragment>',`
   vec3 distantSurface=gl_FragColor.rgb;
   #include <fog_fragment>
   // Fade back to the common fog at the survey horizon so adjacent relief
   // meshes do not show their outlines against the sky.
   float skyline=1.-smoothstep(fogFar*.76,fogFar,depth);
   gl_FragColor.rgb=mix(gl_FragColor.rgb,distantSurface,farBlend*skyline);`)
 }
 return mat
}
export function lakeBed(lake,dem,city){
 const shore=lake.shore
 function sample(x,z){
  let inside=false,best=1e9
  for(let i=1;i<shore.length;i++){
   let [u,v]=shore[i-1],[a,b]=shore[i],dx=a-u,dz=b-v
   if((v>z)!==(b>z)&&x<u+dx*(z-v)/dz)inside=!inside
   let f=Math.max(0,Math.min(1,((x-u)*dx+(z-v)*dz)/(dx*dx+dz*dz||1)))
   best=Math.min(best,(x-u-f*dx)**2+(z-v-f*dz)**2)
  }
  return inside?-Math.sqrt(best):Math.sqrt(best)
 }
 for(let z=-1840;z<-1100;z+=20)for(let x=-2460;x<-1900;x+=20){
  let k=(z/20+450)*801+x/20+400,t=sample(x,z)
  const level=t<0?7992:8001+Math.min(10,t*.23)
  dem[k]=Math.round(T.MathUtils.lerp(level,dem[k],T.MathUtils.smoothstep(t,29,81)))
 }
 let tt=city.trees,res=[]
 for(let i=0;i<tt.length;i+=2){
  let x=tt[i],z=tt[i+1]
  if(x>-2380&&x<-1930&&z>-1800&&z<-1190&&sample(x,z)<16)continue
  if(Math.abs(x+2111)<43&&Math.abs(z+4613)<27||Math.abs(x+2111)<22&&z>-4613&&z<-4563)continue
  if(Math.abs(x-1450)<94&&Math.abs(z-459)<163||Math.abs(x-551)<26&&Math.abs(z-138)<55)continue
  res.push(x,z)
 }
 city.trees=res
}

// OSM contributors: mast 2296144851 and towers 2296144848, 4835577535, 2879698949.
// Two 72 m structures have surveyed heights. Other heights and equipment are illustrative.
export function borgustan(art,height){
 const red='#b43328',white='#f6f2e7',steel='#656c72'
 art.level('public',3600)
 for(const [x,z,H,tube] of [[-2369,-6108,82,true],[-2248,-5995,72],[-2181,-6001,72],[-2112,-5966,43]]){
  const {box,rod,cyl,part,frame}=art.place(x,height(x,z),z,.25)
  const span=y=>tube ? .65 : .55+Math.max(0,1-y/(H*.75))*H*.047
  const bands=tube?10:H===72?16:10
  const step=(H-5)/bands
  for(let i=0;i<bands;i++){
   const y=i*step,a=span(y),b=span(y+step),c=Math.floor(i/2)%2?white:red
   if(tube)cyl(0,y+step/2,0,1.3,step,c)
   else for(let j=0;j<4;j++){
    const side=frame(0,0,0,j*Math.PI/2)
    side.rod(a,y,a,b,y+step,b,.21,c)
    side.rod(-a,y,a,a,y,a,.125,c)
    side.rod(-a,y,a,b,y+step,b,.095,c)
    side.rod(a,y,a,-b,y+step,b,.095,c)
    if(!i)side.box(a,-.42,a,1.3,1.85,1.3,'#b3afa2')
   }
  }
  for(const y of [H*.51,H*.76,H-5]){
   const r=span(y)+.55
   cyl(0,y,0,r*2.65,.21,steel)
   for(let j=0;j<4;j++){
    const p=frame(0,y,0,j*Math.PI/2)
    p.box(0,1,r,r*2,.065,.065,steel)
    for(const sign of [-1,1])p.box(sign*r,.5,r,.065,1,.065,steel)
    if(y===H-5)p.box(0,1.42,r+.15,.52,2.38,.26,white)
    else if(j%2===0)p.part('orb',0,1.08,r+.23,1.52,1.52,.62,white)
   }
  }
  cyl(0,H-2.5,0,.26,5,red)
  cyl(0,H,0,.38,.42,'#e63121',1)
  if(tube)for(let j=0;j<3;j++){
   const p=frame(0,0,0,j*Math.PI*2/3)
   for(const y of [32,65])p.rod(0,y,0,29,-4,0,.055,steel)
  }
  for(const side of [-1,1]){
   const base=frame(0,0,0,side*Math.PI/2)
   base.box(0,.12,0,span(0)*2+.85,.48,span(0)*2+.85,'#98968c')
   for(const u of [-1,1])base.box(u*span(0),.47,span(0),.64,1.14,.64,'#a2a3a2')
   for(let i=1;i<5;i++)base.rod(1.7,3.1*i,0,1.7,3.1*(i+1),0,.08,steel)
  }
  const hut=frame(8,0,-6)
  hut.box(0,.35,0,7,5.1,4.6,'#d7cdb5')
  hut.box(0,3,0,7.6,.32,5.1,'#697886')
  hut.box(-1.6,1.15,2.34,1.36,2.35,.1,steel)
  for(let j=0;j<6;j++)hut.box(1.7,1.3+j*.12,2.34,1.4,.07,.08,steel)
 }
 art.finish()
}
