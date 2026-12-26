import * as T from './three.module.min.js'
import {lakeLeisure} from './lake-leisure.js?v=1'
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
 const mat=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{edgeMap:{value:edgeMap},origin:{value:bounds.min},extent:{value:size},snow:{value:0},clock:{value:0},night:{value:0}},vertexShader:`
 varying vec3 point;
 void main(){point=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
 `,fragmentShader:`
 varying vec3 point;
 uniform float clock,night,snow;
 uniform vec2 origin,extent;
 uniform sampler2D edgeMap;
 void main(){
  vec2 p=point.xz;
  float t=clock*.65;
  float waves=sin(p.x*.62+cos(p.y*1.16+t)*1.3+t)+sin(p.y*1.84+sin(p.x*.42-t)*2.8+t*1.31);
  float rims=pow(max(0.,waves*.5),14.)*.28;
  float d=distance(cameraPosition,point);
  float sky=pow(1.-abs(normalize(cameraPosition-point).y),2.);
  float band=.16*sin(p.x*.06+p.y*.014)+.14*sin(p.y*.077);
  vec3 day=mix(vec3(.028,.225,.218),vec3(.18,.48,.48),.54+band+sky*.36);
  float shore=12.*texture2D(edgeMap,(p-origin)/extent).r;
  float small=1.-smoothstep(220.,1050.,d);
  float foam=abs(shore-1.1-.29*waves-.19*sin(t*2.));
  day=mix(day,vec3(.26,.49,.38),.64*(1.-smoothstep(0.,11.,shore)));
  day+=vec3(.22,.25,.22)*(1.-smoothstep(.04,.44,foam))*small;
  day+=vec3(.06,.1,.11)*sky+vec3(rims*.45+.009*waves)*(1.-smoothstep(150.,1350.,d));
  gl_FragColor=vec4(mix(day,day*vec3(.042,.065,.148)+.002*waves,night),1.);
  gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.52,.688,.74)*(.88+band*.32)*(1.-night*.8),snow);
  #include <colorspace_fragment>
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
 walkway([[-2300,-1724],[-2273,-1729],[-2256,-1730],[-2224,-1713],[-2187,-1691],[-2159,-1676],[-2127,-1656],[-2100,-1638],[-2078,-1620],[-2048,-1586],[-2018,-1542]],3.8)
 walkway([[-2018,-1542],[-2048,-1517],[-2087,-1487],[-2102,-1471]])
 studio.level('trees',2100)
 for(let i=0;i<36;i++){
  let t=p.frame(-2338+5*sin(i*3),0,-1667+10*i)
  t.cyl(0,2.19,0,.51,4.89,'#8e7456')
  t.part('hedge',0,6.4,0,6.25,8+2*sin(22*i),6.21,i%2?'#709545':'#93ad56')
  t.part('hedge',4,1.36,0,3.61,2.33,4.57,'#748e47')
 }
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
  mat.uniforms.clock.value=time
  mat.uniforms.night.value=night
  if(camera)leisure(time,season,hour,camera,people)
 }}
}
const white='#fffaf1'
