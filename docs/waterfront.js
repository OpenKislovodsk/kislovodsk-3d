import * as T from './three.module.min.js'
import {waterCode,waterUniforms} from './water-surface.js?v=21323'
import {lakeLeisure} from './lake-leisure.js?v=21323'
const {sin,cos,hypot,PI,ceil,min,max}=Math
export function waterfront(scene,studio,lake){
 const level=-79.55,wood='#d0a47b',rail='#f2d8af',trim='#5c4836'
 const basin=lake.shore.slice(0,-1).map(([x,z])=>new T.Vector2(x,z))
 const tri=T.ShapeUtils.triangulateShape(basin,[]).flat()
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(basin.flatMap(p=>[p.x,level,p.y]),3));g.setIndex(tri)
 // Narrow distance band along the surveyed shore. Compute once, no loop over edges on the GPU.
 const bounds=new T.Box2().setFromPoints(basin).expandByScalar(2)
 const size=bounds.getSize(new T.Vector2()),N=512,field=new Uint8Array(N*N).fill(255)
 const dx=size.x/N,dz=size.y/N
 for(let i=0;i<basin.length;i++){
  const a=basin[i],b=basin[(i+1)%basin.length],u=b.x-a.x,v=b.y-a.y,len=u*u+v*v
  if(!len)continue
  const left=max(0,Math.floor((min(a.x,b.x)-bounds.min.x-12)/dx)),right=min(N,ceil((max(a.x,b.x)-bounds.min.x+12)/dx))
  const top=max(0,Math.floor((min(a.y,b.y)-bounds.min.y-12)/dz)),end=min(N,ceil((max(a.y,b.y)-bounds.min.y+12)/dz))
  for(let j=top;j<end;j++)for(let k=left;k<right;k++){
   const x=bounds.min.x+(k+.5)*dx-a.x,z=bounds.min.y+(j+.5)*dz-a.y,t=max(0,min(1,(x*u+z*v)/len))
   field[j*N+k]=min(field[j*N+k],hypot(x-u*t,z-v*t)*255/12)
  }
 }
 const edgeMap=new T.DataTexture(field,N,N,T.RedFormat)
 edgeMap.minFilter=edgeMap.magFilter=T.LinearFilter;edgeMap.needsUpdate=true
 const mat=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{...waterUniforms(),edgeMap:{value:edgeMap},origin:{value:bounds.min},extent:{value:size},snow:{value:0},night:{value:0}},vertexShader:`
 varying vec3 point;
 void main(){point=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
 `,fragmentShader:waterCode+`
 varying vec3 point;
 uniform float night,snow;
 uniform vec2 origin,extent;
 uniform sampler2D edgeMap;
 void main(){
  vec2 p=point.xz;
  float d=distance(cameraPosition,point);
  vec3 view=normalize(cameraPosition-point);
  float shore=12.*texture2D(edgeMap,(p-origin)/extent).r;
  // Sheltered margins are calmer than the open water; gusts darken patches.
  float gust=texture2D(waveMap,p/170.+waterClock*vec2(.0021,.0014)).z;
  vec3 ripple=waterWaves(p,vec2(.17,.11));
  float rough=mix(.1,.3,smoothstep(.38,.64,gust))*mix(.45,1.,smoothstep(0.,9.,shore));
  vec3 deep=mix(vec3(.03,.155,.165),vec3(.055,.235,.225),smoothstep(.3,.7,gust));
  vec3 shallow=vec3(.17,.31,.23)*(.86+.28*texture2D(waveMap,p/3.1).z);
  vec3 body=mix(shallow,deep,smoothstep(.2,7.5,shore+ripple.z));
  body*=(.88+.24*ripple.z)*mix(1.,.11,night);
  vec3 colour=waterLight(body,ripple.xy*rough,view);
  // Thin wash that breathes along the shoreline.
  float swash=abs(shore-.75-.55*ripple.z-.22*sin(waterClock*1.1+gust*21.));
  float foam=(1.-smoothstep(.03,.34,swash))*smoothstep(.42,.6,ripple.z)*(1.-smoothstep(160.,800.,d));
  colour=mix(colour,vec3(.74,.82,.82)*mix(1.,.16,night),foam*.6);
  // Winter ice with drifts and long pressure cracks.
  float vein=abs(texture2D(waveMap,p/64.).z-.5),drift=texture2D(waveMap,p/41.+.37).z;
  vec3 ice=mix(vec3(.42,.58,.66),vec3(.8,.87,.92),smoothstep(.36,.66,drift));
  ice=mix(vec3(.3,.46,.55),ice,smoothstep(.0,.018,vein))*mix(1.,.2,night);
  gl_FragColor=vec4(mix(colour,ice,snow),1.);
  #include <colorspace_fragment>
  gl_FragColor.rgb=mix(gl_FragColor.rgb,sRGBTransferOETF(vec4(waterSky,1.)).rgb,smoothstep(waterVeil.x,waterVeil.y,d));
 }`})
 let water=new T.Mesh(g,mat);scene.add(water)
 const p=studio.place(0,level,0);studio.level('water',3200)
 function walkway(points,width=3.35){
  for(let i=1;i<points.length;i++){
   let [x,z]=points[i-1],[u,v]=points[i],L=hypot(u-x,v-z)
   if(!L)continue
   let f=p.frame((x+u)/2,0,(z+v)/2,Math.atan2(v-z,u-x))
   studio.level('water',3100);f.box(0,1.32,0,L+1.05,.39,width,wood)
   let n=ceil(L/2.75)
   for(let side of [-1,1]){
    let z=side*(width/2-.14)
    f.box(0,2.52,z,L+.28,.16,.17,rail)
    f.box(0,1.08,z,L+.28,.28,.18,trim)
    studio.level('water',1250)
    for(let j=0;j<n;j++){
     let u=-L/2+j*L/n
     f.box(u,1.21,z,.18,2.95,.18,rail)
     f.rod(u,1.52,z,u+L/n,2.46,z,.101,rail);f.rod(u,2.46,z,u+L/n,1.52,z,.101,rail)
     if(j%3===0){studio.level('lamps',1360);f.box(u,2.74,z,.24,.14,.24,'#fdebc5',0,0,2);studio.level('water',1250)}
    }
   }
  }
 }
 for(let a of lake.paths)walkway(a)
 const along=lake.shore.slice(32).filter(([x,z])=>z<-1242&&x>-2227)
 walkway([[-2102,-1471],[-2114,-1452],[-2125,-1416],...along,[-2224,-1247],[-2306,-1241]])
 // Beach along the long western bank, shade structures, loungers, rescue tower.
 let beach=p.frame(-2313,0,-1495,.037)
 studio.level('land',3000)
 beach.box(0,.71,0,32,.59,369,'#f2dfb6')
 beach.box(-16,1.07,0,4,.28,372,'#b99978')
 for(let j=0;j<13;j++){
  const z=-154+j*25,q=beach.frame(-7,1.03,z)
  studio.level('land',1800)
  for(let dx of [-3,3])for(let dz of [-5,0,5])q.box(dx,1.66,dz,.16,3.3,.16,trim)
  for(let i=0;i<14;i++)q.box(0,3.35,i*.8-5.2,6.65,.21,.56,'#b78052')
  for(let i=0;i<5;i++){
   let w=i*2.15-4.3
   q.box(.41,.37,w,2.27,.19,.82,'#fff8e4')
   q.box(-.98,.65,w,1.02,.16,.82,'#fff8e4',0,-.52)
  }
  if(j%2===0){
   q.cyl(8,1.34,0,.1,2.68,white)
   q.part('spire',8,2.53,0,3.88,.94,3.88,'#f4fafb')
  }
 }
 const stage=p.frame(-2105,0,-1433,-1.15)
 studio.level('land',2500)
 for(let j=0;j<10;j++)stage.box(0,1.36+j*.44,4+j*1.19,49.5,.75,1.45,'#e7d4be')
 stage.box(0,1.26,-15,29,1.36,12,wood)
 for(let x of [-14,14])stage.box(x,4.62,-15,.52,6.64,.52,trim)
 stage.box(0,7.88,-15,29,.48,.56,trim)
 // Screen frame, canopy and two columns of speakers on the lakeside stage.
 stage.box(0,5.1,-19.95,10.9,6.22,.38,'#2a323a')
 stage.box(0,8.23,-15,29.6,.34,11.8,'#475866')
 for(const x of [-13.8,13.8])stage.box(x,4.7,-20,.4,6.7,.4,trim)
 for(const x of [-9,9])for(let i=0;i<5;i++){
  stage.box(x,2.6+i*.49,-16.9,1,.45,.82,'#1c2431')
  stage.box(x,2.6+i*.49,-16.45,.83,.32,.09,'#3c4650')
 }
 for(let i=0;i<4;i++){let x=i%2*4-2,z=(i<2?-1:1)*2;beach.box(x,3.4,z,.22,4.9,.22,white)}
 beach.box(0,5.55,0,4.6,.19,4.6,white);beach.box(0,7.65,0,5,.24,5,'#b34c37')
 for(let j=0;j<38;j++)p.part('orb',-2294+.86*sin(j*.7),.12,-1612+j*6,.62,.56,.62,j%2?'#ee663e':'#fdfaf2')
 // Two railed arcs form the viewing platform on the shoreline.
 let points=[]
 for(let j=0;j<=42;j++){
  let t=j*2*PI/42
  points.push([-2282+16*sin(t)**3,-1661+13*cos(t)-5*cos(2*t)-2*cos(3*t)-cos(4*t)])
 }
 walkway(points,2.35)
 const leisure=lakeLeisure(scene,level)
 return {update(time,night,winter,season=winter?'winter':'summer',hour=13,camera,people=true){
  mat.uniforms.snow.value=+winter
  mat.uniforms.night.value=night
  if(camera)leisure(time,season,hour,camera,people)
 }}
}
const white='#fffaf1'
