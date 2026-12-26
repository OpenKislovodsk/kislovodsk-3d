import {reliefNoise} from './relief-noise.js?v=206'
import * as T from './three.module.min.js'
// Extend the local height field with a sampled DEM in the same east/south axes.
export function ranges(scene,data,height,highlands=false,gum=false,airport=false,resorts=false){
 const [nx,nz]=new Int32Array(data,0,2),x=new Int32Array(data,8,nx),z=new Int32Array(data,8+4*nx,nz),h=new Int16Array(data,8+4*(nx+nz))
 const geom=new T.BufferGeometry(),pts=[],idx=[],shade=[],ref=new T.Color()
 for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){
  const k=j*nx+i,u=x[i],v=z[j],r=Math.hypot(u,v)
  const edge=Math.max(Math.abs(u)-8000,Math.abs(v+1000)-8000)
  const q=Math.min(1,Math.max(0,edge/900)),y=height(u,v)*(1-q)+(h[k]-880)*q
  // Small curvature correction for the far skyline.
  pts.push(u,y-Math.max(0,r-9000)**2/14000000-(edge<=0?6:0),v)
  const rough=Math.sin(i*12.23+j*39.13)*.5+.5, snow=y+rough*185
  ref.set('#aaba88').lerp(new T.Color('#7f935f'),T.MathUtils.smoothstep(edge,170,4900)).lerp(new T.Color('#716d64'),T.MathUtils.clamp((y-840)/1080,0,1))
  ref.lerp(new T.Color('#fbfdff'),T.MathUtils.clamp((snow-2320)/680,0,1)).multiplyScalar(.92+.12*rough)
  shade.push(ref.r,ref.g,ref.b)
  // The two western surveys fill this rectangle. Stitch the neighbouring
  // triangles to their 20 m and 40 m edges instead of clipping in the shader.
  if(i&&j&&x[i-1]>=-12000&&u<=-8000&&z[j-1]>=-6400&&v<=3600)continue
  if(airport&&i&&j&&x[i-1]>=-1200&&u<=36480&&z[j-1]>=-40000&&v<=-9000)continue
  if(gum&&i&&j&&x[i-1]>=-46800&&u<=-12000&&z[j-1]>=-9000&&v<=18000)continue
  if(highlands&&i&&j&&x[i-1]>=-32120&&u<=0&&z[j-1]>=7000&&v<=54000)continue
  if(i&&j&&(u<=-7800||x[i-1]>=7800||v<=-8820||z[j-1]>=6820)){
   const west=x[i-1]>=-12000&&u<=-8000
   if(!west||v!==-6400)idx.push(k-nx-1,k-1,k)
   if(!west||z[j-1]!==3600)idx.push(k-nx-1,k,k-nx)
  }
 }
 for(const [edgeZ,step] of [[-6400,40],[3600,20]]){
  const row=z.indexOf(edgeZ)
  if(row<0)continue
  for(let i=1;i<nx;i++){
   const left=x[i-1],right=x[i]
   if(left< -12000||right> -8000)continue
   const k=row*nx+i
   // Some ridge vertices fall halfway between access grid samples.
   const elevation=u=>{
    const a=Math.floor(u/step)*step
    return u===a?height(a,edgeZ):(height(a,edgeZ)+height(a+step,edgeZ))*.5
   }
   pts[(k-1)*3+1]=elevation(left)
   pts[k*3+1]=elevation(right)
   const top=edgeZ<0,k0=top?k-nx-1:k+nx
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
 let mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,fog:true})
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
   ${airport?'if(groundPos.x >= -1200. && groundPos.x <= 36480. && groundPos.z >= -40000. && groundPos.z < -8000.) discard;':''}
   ${gum?'if(groundPos.x >= -70000. && groundPos.x < -46800. && groundPos.z >= 7000. && groundPos.z <= 18000.) discard;':''}
   ${resorts?'if(groundPos.x >= -136000. && groundPos.x <= -56000. && groundPos.z >= -5200. && groundPos.z <= 75600. && (groundPos.x < -70000. || groundPos.z < 7000. || groundPos.z > 18000.))discard;':''}
   float rock=smoothstep(1300.,2600.,groundPos.y);
   float cap=smoothstep(2080.,2850.,groundPos.y+350.*norm.y-320.*abs(norm.x));
   vec3 tint=mix(haze,haze*vec3(.48,.72,1.08),.76*day);
   float mist=.27*smoothstep(3000.,31000.,depth)+.16*smoothstep(20000.,68000.,depth);
   // Break up broad DEM slopes without moving surveyed ridgelines.
   vec2 slopeUV=groundPos.xz+groundPos.y*vec2(.51,-.39);
   float crag=texture2D(strata,slopeUV/7100.).r-.5;
   float bands=texture2D(strata,(slopeUV+vec2(0.,groundPos.y*2.7))/2450.).r-.5;
   cap=smoothstep(.06,.94,cap+.76*crag+.32*bands);
   float relief=clamp(1.+day*(.97*crag+.65*bands),.62,1.4);
   float face=clamp(.57+.65*norm.x+.27*norm.y-.17*norm.z,0.,1.);
   vec3 stone=vec3(.19,.235,.31)*(.43+.74*face);
   vec3 ice=mix(vec3(.31,.44,.63),vec3(1.,.992,.98),face);
   vec3 surface=mix(gl_FragColor.rgb,mix(stone,ice,cap),rock*day);
   mist=mix(mist*(1.-cap*.74),1.,smoothstep(78600.,92500.,depth));
   // Blend in linear colour, then taper the city fog in output colour space.
   float farBlend=smoothstep(0.,3000.,surveyDistance(groundPos.xz));
   gl_FragColor.rgb=mix(localSurface,mix(surface*relief,tint,mist),farBlend);`).replace('#include <fog_fragment>',`
   vec3 distantSurface=gl_FragColor.rgb;
   #include <fog_fragment>
   gl_FragColor.rgb=mix(gl_FragColor.rgb,distantSurface,farBlend);`)
 }
 const m=new T.Mesh(geom,mat);scene.add(m)
 return m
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
 for(const [x,z,H,tube] of [[-2369,-6108,82,true],[-2244,-5995,72],[-2177,-6001,72],[-2112,-5966,43]]){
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
  const hut=frame(8,0,-6)
  hut.box(0,.35,0,7,5.1,4.6,'#d7cdb5')
  hut.box(0,3,0,7.6,.32,5.1,'#697886')
  hut.box(-1.6,1.15,2.34,1.36,2.35,.1,steel)
  for(let j=0;j<6;j++)hut.box(1.7,1.3+j*.12,2.34,1.4,.07,.08,steel)
 }
 art.finish()
}
