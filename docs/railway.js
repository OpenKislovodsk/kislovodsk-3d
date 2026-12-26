import {railSouth,railStops} from './rail-data.js?v=5'
import {podkumok} from './rail-corridor.js?v=4'
import {minutkaCenter,minutkaPavilion,minutkaName} from './minutka.js?v=1'
// Kislovodsk terminus, Minutka and the neighbouring carriage sidings.
// Coordinates use the same metre grid and graded rail head as scene.js.
const {cos,sin,atan2,hypot,min,max,PI}=Math
const cream='#f0dfbf',trim='#fff7df',dado='#ae8972',green='#3e6865',iron='#35444a',glass='#324a5d',gold='#c99851'
const red='#c62833',light='#f7ecd0',anthracite='#273038',silver='#c7d0d5'
const glyphs={
 К:['0006','0360','0366'],И:['0006','6066','0660'],С:['6000','0006','0666'],
 Л:['0616','1620','2060','6066'],О:['6000','0006','0666','6066'],
 В:['0006','0050','5061','6162','6253','5303','5364','6465','6556','5606'],
 Д:['0607','6667','0666','1620','2050','5056']
}
function nameplate(p){
 for(const [i,char] of [...'КИСЛОВОДСК'].entries()){
  const left=(i-4.5)*1.47-.53
  for(const stroke of glyphs[char]){
   const [x,y,u,v]=[...stroke].map(Number)
   p.rod(left+x*.177,1.62-y*.228,.18,left+u*.177,1.62-v*.228,.18,.18,'#c31b26',1)
  }
 }
}
function lantern(q){
 const enamel='#244544'
 q.cyl(0,2.31,0,.14,4.62,enamel)
 for(const [h,w,l] of [[.27,.49,.55],[.68,.36,.32],[.95,.26,.27],[3.73,.23,.26],[4.58,.25,.18]])q.cyl(0,h,0,w,l,enamel)
 for(let j=0;j<5;j++){
  const f=q.frame(0,0,0,j*PI/2)
  const u=j===4?0:.78,y=j===4?4.83:4.42
  if(u){
   f.rod(0,3.63,0,.43,3.84,0,.084,enamel)
   f.rod(.43,3.84,0,u,y,0,.079,enamel)
   f.rod(.18,3.79,0,.64,3.81,0,.055,enamel)
  }
  f.cyl(u,y,0,.29,.19,enamel)
  f.part('cup',u,y+.34,0,.54,.64,.54,light,0,0,2)
  f.part('pyr',u,y+.77,0,.68,.28,.68,enamel,PI/4)
  f.part('orb',u,y+.94,0,.13,.2,.13,enamel)
 }
}
function fence(p,n){
 for(let i=0;i<=n;i++){
  const q=p.frame(i*2,0,0)
  q.box(0,.59,0,.092,1.18,.092,iron)
  q.part('orb',0,1.21,0,.14,.14,.14,gold)
  if(i===n)break
  for(const y of [.17,.82,1.05])q.box(1,y,0,2,.048,.055,iron)
  for(let k=1;k<7;k++)q.box(k/3,.53,0,.032,.71,.03,iron)
  for(const a of [-1,1])q.rod(1,.21,0,1+.75*a,.8,0,.04,iron)
  if(i%2===0){
   q.box(1,1.05,0,1.52,.29,.45,'#805747')
   for(let k=0;k<6;k++)q.part('hedge',.34+k*.255,1.27,0,.34,.24+.06*(k%2),.43,k%3?'#ca3c66':'#ed9dbc')
  }
 }
}
function doors(p,n,spacing){
 for(let k=0;k<n;k++){
  const x=(k-(n-1)/2)*spacing
  p.box(x,1.74,.03,spacing-.13,3.4,.13,glass)
  p.box(x,2.58,.121,spacing-.15,.082,.066,trim)
  p.box(x,1.3,.12,.076,2.6,.07,trim)
  for(const a of [-1,1])p.box(x+a*.12,1.3,.18,.039,.68,.064,gold)
 }
}
export function stationPlaza(art,height){
 const at=(x,z,a=0)=>art.place(x,height(x,z),z,a)
 art.level('public',1900)
 // Eastern wing at footprint 1636 and the suburban ticket pavilion.
 const wing=at(66,-218,1.269)
 wing.box(0,3.94,0,104,10.2,7.2,cream)
 wing.box(0,9,0,105,.4,7.95,trim)
 wing.part('mansard',0,10,0,104.6,1.9,7.83,green)
 for(const side of [-1,1]){
  const face=wing.frame(0,0,side*3.64,side<0?PI:0)
  for(const y of [1.12,4.8,8.44])face.box(0,y,0,104,.34,.29,y<2?dado:trim)
  for(let j=-12;j<=12;j++){
   const q=face.frame(j*4,0,0)
   q.box(1.98,4.8,0,.44,7.65,.36,trim)
   for(const y of [3.13,6.82]){
    q.box(0,y,.055,2.31,2.79,.18,trim)
    q.box(0,y,.178,1.97,2.43,.09,glass,0,0,1)
    q.box(0,y,.235,.098,2.43,.086,trim)
    q.box(0,y+.39,.24,2,.094,.088,trim)
   }
  }
 }
 // Башня и одна надпись на прилегающем к ней фасаде.
 // https://special.kommersant.ru/rzhd-architecture/img/article-4/article-4-8.jpg
 // https://avatars.mds.yandex.net/get-altay/14393272/2a00000191ffdb1f34128539e7c64f20705c/L_height
 const tower=at(87,-146,1.269)
 const wall='#e9e4d8',base='#a28c75',cap='#514c4a'
 tower.box(0,6.38,0,4.24,13.54,4.24,wall)
 tower.box(0,.36,0,4.55,.83,4.55,base)
 tower.part('mansard',0,13.55,0,5.81,1.64,5.81,wall,0,0,0,PI)
 tower.box(0,16.32,0,5.77,4.42,5.77,wall)
 tower.box(0,18.56,0,6.1,.21,6.1,cap)
 tower.part('mansard',0,19.11,0,6.21,.95,6.21,cap)
 tower.part('mansard',0,20.23,0,2.61,1.67,2.61,cap)
 tower.cyl(0,22.47,0,.085,3.3,iron)
 tower.part('orb',0,24.1,0,.21,.21,.21,gold)
 for(let i=0;i<4;i++){
  const q=tower.frame(0,0,0,PI*i/2)
  q.box(0,11.32,2.15,1.11,2.66,.15,glass)
  q.box(0,10.12,2.39,1.73,.22,.76,base)
  q.box(0,11,2.72,1.72,.053,.061,iron)
  for(let k=-3;k<=3;k++)q.box(k*.26,10.57,2.72,.039,.86,.052,iron)
  for(const side of [-1,1])q.box(side*.83,10.58,2.45,.05,.85,.59,iron)
  q.box(0,16.41,2.96,3.27,3.12,.29,cap)
  q.box(0,16.41,3.14,2.75,2.62,.12,'#aaada8')
  q.box(0,16.41,3.22,1.95,1.92,.09,'#f8f4e7')
  for(let k=0;k<12;k++)q.box(.78*sin(k*PI/6),16.41+.78*cos(k*PI/6),3.29,.056,.19,.06,iron,0,-k*PI/6)
  q.rod(0,16.41,3.34,.64,16.77,3.34,.08,iron)
  q.rod(0,16.41,3.35,-.38,16.7,3.35,.086,iron)
  q.part('orb',0,16.41,3.4,.14,.14,.09,iron)
 }
 const annex=tower.frame(11.4,0,0)
 annex.box(0,2.08,0,18.6,5.54,4.33,wall)
 annex.box(0,.33,0,18.66,.68,4.45,base)
 annex.box(0,4.91,0,18.8,.29,5.21,trim)
 annex.box(0,5.18,0,18.78,.15,5.18,cap)
 annex.box(.78,6.21,1.67,17.19,2.09,.61,wall)
 nameplate(annex.frame(.78,5.27,2.02))
 for(let i=0;i<7;i++){
  const x=-6.4+i*2.38
  annex.box(x,2.42,2.35,.31,4.8,.52,trim)
  if(i===6)continue
  annex.box(x+1.18,2.61,2.22,1.21,2.11,.19,glass)
  annex.box(x+1.18,1.52,2.24,1.42,.12,.38,trim)
  for(const dx of [-.43,-.21,0,.21,.43])annex.box(x+1.18+dx,2.61,2.35,.039,2.14,.045,iron)
 }
 annex.box(-8,3.49,2.35,1.02,.54,.48,'#babdb9')
 annex.part('cyl',-8,3.49,2.6,.39,.07,.39,iron,0,0,0,PI/2)
 // Стеклянный вестибюль турникетов на северной стороне площади.
 const turn=at(73,-158,-.30)
 turn.box(0,.21,0,12.57,.45,5.2,base)
 turn.box(0,2.33,0,12.46,4.03,5.04,'#56615c')
 for(const side of [-1,1]){
  const face=turn.frame(0,.41,side*2.53,side<0?PI:0)
  doors(face,5,2.32)
  face.box(0,3.63,.14,12.42,.52,.16,cap)
  for(const x of [-5.92,-3.48,-1.16,1.16,3.48,5.92])face.box(x,1.81,.21,.14,3.64,.2,iron)
 }
 turn.box(0,4.59,0,13.28,.72,5.91,'#625d54')
 turn.box(0,4.97,0,13.36,.09,6.02,cap)
 // Two-storey station wing facing the descent to the boulevard.
 const hall=at(46,-125,.79)
 hall.box(0,3,0,23.8,11,9.12,'#e1bcae')
 for(const y of [.36,4.26,8.41])hall.box(0,y,0,24.3,.35,9.62,trim)
 hall.part('mansard',0,9.43,0,24.55,1.86,9.94,'#56636d')
 for(const side of [-1,1])for(const end of [true,false]){
  const face=end?hall.frame(side*11.9,0,0,-side*PI/2):hall.frame(0,0,side*4.56,side<0?PI:0)
  const count=end?1:3
  for(let i=-count;i<=count;i++){
   for(const y of [2.27,6.31]){
    face.box(3*i,y,0,1.87,2.93,.27,trim)
    face.box(3*i,y,.14,1.47,2.59,.11,end&&y<4?'#dbb6a2':glass)
    face.box(3*i,y,.21,.08,2.6,.08,trim)
    face.box(3*i,y+.64,.21,1.52,.09,.08,trim)
   }
  }
 }
 hall.part('spire',-8,11,0,1.37,3.15,1.37,'#536372')
 hall.cyl(-8,12.8,0,.075,1.9,gold)
 art.level('public',750)
 for(const [x,z] of [[33,-148],[47,-149],[65,-148],[58,-116],[91,-115]])lantern(at(x,z))
 for(const [x,z,n] of [[58,-113,5],[82,-113,6]])fence(at(x,z),n)
 // Ступени вдоль каменной подпорной стенки. Пролёт открыт в обе стороны.
 const stair=at(58,-130,.79+PI)
 const run=5.2,steps=11,rise=1.83
 stair.box(0,rise/2,-run-1.12,5.6,rise+.16,2.27,'#cbbdac')
 for(let i=0;i<steps;i++){
  const y=(i+1)*rise/steps
  stair.box(0,y/2,-i*run/steps,5.6,y+.1,run/steps+.025,'#b2a595')
  stair.box(0,y+.045,-i*run/steps,5.64,.09,run/steps+.036,'#d4c9b9')
 }
 for(const side of [-1,1]){
  const x=side*2.83
  stair.box(x,.14,-run/2,.37,1.02,run+.38,base)
  for(let j=0;j<steps;j++){
   const h=(j+1)*rise/steps
   stair.box(x,h/2+.26,-j*run/steps,.38,h+.52,run/steps+.018,base)
  }
  stair.rod(x,.45,.16,x,rise+.45,-run,.29,'#d6cabc')
  stair.rod(x,.91,.16,x,rise+.91,-run,.075,iron)
  for(let j=0;j<=4;j++)stair.cyl(x,.7+rise*j/4,-run*j/4,.057,.49,iron)
 }
 for(const [x,z] of [[54,-118],[86,-115]]){
  const b=at(x,z)
  for(const a of [-1,1])b.box(.95*a,.32,0,.12,.61,.65,iron)
  for(let i=0;i<4;i++)b.box(0,.61,i*.159-.23,2.68,.07,.13,'#975e35')
  for(let i=0;i<4;i++)b.box(0,.77+i*.1,-.28,2.61,.08,.086,'#a37454')
  b.seat(0,.65,0)
 }
}

// A route stores cumulative distances once. Orient rigid cars along the
// chord between the bogie centres, not the tangent at a polyline vertex.
export function railRoute(lines,ids,railY){
 const points=[]
 for(const id of ids){
  const line=lines[id]
  for(let i=0;i<line.length;i+=2){
   const x=line[i],z=line[i+1],last=points.at(-1)
   const step=last?hypot(x-last.x,z-last.z):0
   if(!last||step)points.push({x,z,s:(last?.s||0)+step})
  }
 }
 const length=points.at(-1).s
 function point(s){
  s=max(0,min(s,length))
  let i=1,j=points.length-1
  while(i<j){
   const k=(i+j)>>1
   if(points[k].s<s)i=k+1
   else j=k
  }
  const a=points[i-1],b=points[i],t=(s-a.s)/(b.s-a.s)
  const x=a.x+(b.x-a.x)*t,z=a.z+(b.z-a.z)*t
  return {x,z,y:railY(x,z)}
 }
 function pose(s,base){
  const a=point(s-base/2),b=point(s+base/2)
  const dx=b.x-a.x,dz=b.z-a.z
  return {x:(b.x+a.x)/2,y:(a.y+b.y)/2,z:(b.z+a.z)/2,yaw:atan2(dx,dz),pitch:atan2(b.y-a.y,hypot(dx,dz))}
 }
 return {length,point,pose}
}
const terminusPlatforms=[[56,7,3.93],[58,8,3.86]]
export function terminusPlatformOffset(id,z){
 for(const [terminal,extension,offset] of terminusPlatforms){
  if(id===terminal||id===extension&&z> -292)return offset
 }
 return 0
}
export function stationPlatformWalks(lines,railY){
 return terminusPlatforms.map(([terminal,extension,offset])=>{
  const track=railRoute(lines,[terminal,extension],railY),points=[]
  for(let s=10;s<track.length;s+=2){
   const {x,z,yaw}=track.pose(s,2)
   if(z< -286)break
   points.push([x+offset*cos(yaw),z-offset*sin(yaw)])
  }
  // The same graded rail head as the slab, whose top is .61 m above it.
  return {points,y:(x,z)=>railY(x,z)+.61,width:2.15,spacing:19,platform:true}
 })
}
const suburban=[56,7,39,62,64,51,32,37,36,31,28,19,20,1,53,21]
const intercity=[55,9]
function catenary(art,route,limit,height,side){
 art.level('land',465)
 let last
 for(let i=0;i<=limit;i+=12){
  const p=route.pose(i+2,4)
  const q=art.place(p.x,p.y,p.z,-p.yaw)
  const stagger=.19*cos(i*PI/48)
  const contact=q.world(stagger,5.97,0)
  const support=q.world(stagger,6.65+.24*cos(i*PI/24),0)
  if(last){
   const wire=art.place(0,0,0)
   wire.rod(...last.contact,...contact,.036,'#594b43')
   wire.rod(...last.support,...support,.028,iron)
  }
  q.rod(stagger,5.97,0,stagger,6.65+.24*cos(i*PI/24),0,.024,iron)
  if(i%48===0){
   const dx=i<240?3.9*side:4.1*side
   const [x,,z]=q.world(dx,0,0)
   const y=height(x,z)-p.y
   if(y> -1.7&&y<1.1){
    q.cyl(dx,(y+7.96)/2,0,.218,8.31-y,'#87918c')
    q.cyl(dx,y+.43,0,.52,1.34,'#8e8e87')
    q.box(dx*.45,6.98,0,4.62,.094,.12,iron)
    q.rod(dx,7.82,0,dx*.125,7.04,0,.069,iron)
    q.rod(dx,5.31,0,dx*.32,6.98,0,.084,iron)
    q.rod(.35*dx,6.22,0,stagger,5.97,0,.054,iron)
    for(let n=0;n<4;n++)q.cyl(dx*.35,6.32+n*.115,0,.24,.072,'#70503e')
   }
  }
  last={contact,support}
 }
}
export function railwayScenery(art,lines,height,railY){
 const approach=railRoute(lines,suburban,railY)
 catenary(art,approach,approach.length,height,-1)
 catenary(art,railRoute(lines,intercity,railY),276,height,1)
 minutkaPavilion(art,height)
 art.identify(minutkaName)
 art.level('land',1450)
 // Outside platforms on the two main tracks, before the level crossing.
 for(const [id,start,side] of [[4,507,1],[28,511,-1]]){
  const track=railRoute(lines,[id],railY)
  for(let i=0;i<32;i++){
   const {x,y,z,yaw,pitch}=track.pose(start+5*i,5)
   const q=art.place(x,y,z,-yaw).frame(side*3.59,0,0)
   q.box(0,-.13,0,3.13,1.67,5.07,'#aaa598',0,0,0,-pitch)
   q.box(-side*1.07,.729,0,.16,.045,5.04,'#ffdc59',0,0,0,-pitch)
   if(i%5===2)lantern(q.frame(side*.97,.7,0))
   if(i%9===0){
    q.box(side*1.28,2.21,0,.088,3.1,.088,iron)
    q.frame(side*1.28,3.53,0,-side*PI/2).sign(0,0,.11,4.2,.82,'МИНУТКА',trim,'#263e57')
   }
  }
 }
 art.identify('Станция Подкумок')
 const branch=railRoute(lines,[21],railY)
 for(let i=0;i<32;i++){
  const {x,y,z,yaw,pitch}=branch.pose(branch.length-412+5*i,5)
  const q=art.place(x,y,z,-yaw).frame(3.7,0,0)
  q.box(0,-.1,0,3.2,1.42,5.06,'#aaa598',0,0,0,-pitch)
  q.box(-1.3,.63,0,.16,.045,5.04,'#ffdc59',0,0,0,-pitch)
  if(i%10===2){
   q.cyl(1.15,2,0,.11,3.2,iron)
   q.frame(1.15,3.26,0,-PI/2).sign(0,0,.11,4.2,.82,'ПОДКУМОК',trim,'#263e57')
  }
 }
 // Gantries span the fan of tracks. The portal supports stand outside
 // the two outer carriage roads, rather than on the through tracks.
 art.identify('Пути отстоя вагонов')
 art.level('land',1450)
 for(let i=0;i<=5;i++){
  const z=-2460-i*42
  const x=391+i*10.3
  const y=railY(x+16,z)
  const q=art.place(x,y,z)
  for(const u of [-5,39]){
   const h=height(x+u,z)-y
   q.box(u,h-.29,0,1.22,1.75,1.28,'#968e83')
   for(const v of [-.29,.29])q.box(u,3.41+h/2,v,.136,7.3-h,.14,iron)
   for(let n=0;n<7;n++)q.rod(u,n,-.28,u,n+.84,.28,.09,iron)
  }
  for(const yy of [6.72,7.46])q.box(17,yy,0,44.39,.117,.143,iron)
  for(let n=0;n<32;n++)q.rod(-5+n*1.375,n%2?6.72:7.46,0,-5+(n+1)*1.375,n%2?7.46:6.72,0,.074,iron)
  for(const u of [0,6,11.6,18,25,31.8]){
   q.cyl(u,6.37,0,.14,.71,glass)
   q.box(u,6,0,1.14,.088,.069,iron)
  }
  if(i===0||i===5)for(const u of [3.41,14.74,28.3]){
   q.cyl(u,1.17,0,.116,2.32,iron)
   q.box(u,2.45,0,.46,.97,.31,anthracite)
   q.part('orb',u,2.62,.16,.23,.23,.1,'#e5292a',0,0,1)
   q.part('orb',u,2.24,.16,.21,.21,.1,'#534952')
  }
 }
 art.identify(null)
}

// Baked meshes are reused for every coach. The profile is swept through
// cross-sections to form rounded roofs, tapered noses and sloping screens.
function geometry(T,type){
 const xyz=[],rgb=[]
 function quad(a,b,c,d,col){
  const color=new T.Color(col)
  xyz.push(...a,...b,...c,...a,...c,...d)
  for(let i=0;i<6;i++)rgb.push(color.r,color.g,color.b)
 }
 function block(x,y,z,w,h,l,c,tilt=0){
  const vertices=[]
  for(const u of [-w/2,w/2])for(const v of [-h/2,h/2])for(const t of [-l/2,l/2]){
   vertices.push([x+u,y+v*cos(tilt)+t*sin(tilt),z+t*cos(tilt)-v*sin(tilt)])
  }
  for(const [a,b,d,e] of [[0,1,3,2],[4,6,7,5],[0,4,5,1],[2,3,7,6],[0,2,6,4],[1,5,7,3]])quad(vertices[a],vertices[b],vertices[d],vertices[e],c)
 }
 function section(z,w,roof){
  return [[-w*.86,.81],[-w,1.34],[-w,3.55],[-w*.94,roof-.28],[-w*.75,roof-.09],[-w*.49,roof],[w*.49,roof],[w*.75,roof-.09],[w*.94,roof-.28],[w,3.55],[w,1.34],[w*.86,.81]].map(([x,y])=>[x,y,z])
 }
 function loft(a,b,color){
  for(let i=0;i<a.length;i++){
   const j=(i+1)%a.length
   quad(a[i],a[j],b[j],b[i],i>2&&i<8?'#959da4':color)
  }
 }
 function wheel(side,z,r){
  function p(a,x){return [x,r+r*cos(a),z+r*sin(a)]}
  for(let i=0;i<12;i++){
   const a=i*PI/6,b=(i+1)*PI/6,outer=side*.855
   quad(p(a,outer),p(b,outer),p(b,outer-side*.16),p(a,outer-side*.16),'#6d787c')
   quad(p(a,outer),p(b,outer),[outer,r,z],[outer,r,z],iron)
  }
 }
 const cab=type==='cab',electric=type==='emu'||type==='trailer'||cab,loco=type==='ep1',train=electric||loco
 const len=cab?26.031:electric?24.8:loco?22.53:24.54
 const end=len/2-.29,half=electric?1.735:1.55,base=electric?19:loco?15.6:17
 const roof=electric?4.22:4.36
 const a=section(-end,half,roof),b=section(end-(cab?3.05:loco?1.8:0),half,roof)
 loft(a,b,loco?red:silver)
 for(const f of [a,b])for(let i=0;i<5;i++)quad(f[i],f[i+1],f[10-i],f[11-i],silver)
 block(0,.79,0,2.32,.33,len-.71,anthracite)
 for(const side of [-1,1]){
  const x=side*(half+.02)
  block(x,1.44,cab?-1.45:0,.06,.42,len-(cab?3.7:.69),loco?silver:red)
  block(x,3.54,cab?-1.45:0,.052,.118,len-(cab?3.7:.69),loco?cream:red)
  block(x,.99,cab?-1.45:0,.045,.23,len-(cab?3.7:.69),'#56626c')
  if(loco){
   for(let k=0;k<13;k++)block(x,2.9,k*1.15-7,.067,.67,.85,iron)
   for(let k=0;k<5;k++)block(x,1.96+k*.1,0,.079,.048,16.5,'#a8232a')
   for(const s of [-1,1])block(x,2.94,s*9.53,.085,1.01,1.65,glass)
  }else{
   const windows=electric?[-9.95,-6,-4.25,-2.5,-.75,1,2.75,4.5,6.25,10]:Array.from({length:10},(_,i)=>i*1.88-8.46)
   for(const [i,z] of windows.entries()){
    if(cab&&z>9)continue
    const w=electric?1.68:1.47
    block(x,2.77,z,.068,1.28,w,'#1b2b39')
    block(x+side*.043,2.77,z,.035,1.13,w-.14,i%4?'#385267':'#536774')
    block(x+side*.068,3.16,z,.04,.075,w-.14,'#7c8e98')
    if(!electric)block(x+side*.074,2.68,z,.034,.98,.044,iron)
   }
   for(const dir of [-1,1]){
    const z=dir*(electric?8.1:end-1.24),w=electric?1.83:1.31
    block(x,2.36,z,.14,2.53,w,red)
    for(const k of [-1,1]){
     block(x+side*.082,2.84,z+k*w*.214,.056,1.04,w*.36,glass)
     block(x+side*.097,1.68,z+k*(w*.5+.09),.082,1.07,.037,trim)
    }
    block(x+side*.081,2.38,z,.042,2.46,.032,iron)
    block(side*1.5,.85,z,.5,.115,w,'#69737a')
   }
  }
  for(const u of [-1,1]){
   const pivot=u*base/2
   block(side*1.12,.58,pivot,.36,.45,3.6,iron)
   for(const k of [-1,1]){
    const z=pivot+k*1.19
    wheel(side,z,loco?.56:.46)
    block(side*1.23,.47,z,.27,.47,.47,'#67727a')
   }
   if(!train)block(side*.78,2.45,u*end,.18,2.95,.28,iron)
  }
 }
 for(let i=-2;i<=2;i++)block(0,.59,i*2.33,2.6,.69,2.04,i%2?iron:anthracite)
 for(const dir of [-1,1]){
  block(0,1.02,dir*end,.57,.3,.63,anthracite)
  if(!(cab&&dir===1)&&!loco)block(0,2.47,dir*end,1.55,2.82,.55,anthracite)
  block(0,roof+.14,dir*6.24,1.87,.32,3.51,'#76838d')
  for(let k=0;k<7;k++)block(0,roof+.31,dir*6.24+k*.34-1.04,1.69,.056,.17,iron)
 }
 if(cab||loco){
  // The tapered cab is oriented towards +Z. Reverse the southern one
  // with the entire carriage so the swept skirting sits on the outside.
  const z=end-(cab?3.05:1.8),front=end-.01
  for(const side of [-1,1]){
   const x=half*side,u=side*(half-.36)
   quad([x,1,z],[u,1,front],[u,2.28,front],[x,3.54,z],red)
   quad([x,3.54,z],[u,2.28,front],[u,3.84,z+.95],[x*.88,roof-.13,z],red)
   quad([x*1.008,2.42,z+.07],[x*.92,2.42,z+1.29],[x*.92,3.45,z+.85],[x*1.008,3.45,z+.07],glass)
   block(side*.84,1.83,front,.47,.31,.19,light)
   block(side*.84,1.55,front,.28,.111,.17,'#9a2222')
  }
  const width=half-.36
  // Recessed destination blind, windscreen seals, contrasting nose chevrons.
  for(const side of [-1,1]){
   const x=side*(half+.062)
   if(cab){
    quad([x,1.63,end-6.06],[x,1.63,z+.03],[x,3.57,z+.03],[x,3.57,z-.42],red)
    quad([x,1.08,end-6.34],[x,1.08,z+.02],[x,1.58,z+.02],[x,1.58,end-5.74],red)
    block(side*1.43,2.17,front-.3,.21,.2,.58,red)
   }
   block(side*(width-.29),1.39,front+.029,.29,.097,.093,'#d7dce3')
  }
  block(0,3.72,z+.93,1.94,.29,.39,anthracite)
  for(let k=-4;k<=4;k++)block(k*.145,3.725,z+1.14,.095,.104,.085,'#ffbd51')
  block(0,1.54,front-.25,width*2,.99,.54,red)
  quad([-width,2.02,front],[width,2.02,front],[width,3.84,z+.95],[-width,3.84,z+.95],anthracite)
  quad([-width,3.84,z+.95],[width,3.84,z+.95],[half*.88,roof-.13,z],[-half*.88,roof-.13,z],red)
  const slope=atan2(1.82,front-z-.95),span=hypot(1.82,front-z-.95)
  block(0,2.93,(front+z+.95)/2+.04,.081,.072,span,'#7f939a',-slope)
  block(0,1.03,front-.03,2.63,.36,.36,iron)
 }
 if(type==='emu'||loco){
  for(const side of [-1,1]){
   block(side*.49,4.83,-1,.093,.102,2.1,red,.38)
   block(side*.49,5.54,-1,.093,.102,2.1,red,-.38)
  }
  block(0,5.93,-2,2.01,.094,.16,iron)
 }
 const mesh=new T.BufferGeometry()
 mesh.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 mesh.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 mesh.computeVertexNormals()
 return {mesh,len,base}
}

// The local five-car ES1 is 126.462 m over couplers. A separate long
// distance consist stays beside the historic building while it runs.
const local=['cab','emu','trailer','emu','cab']
export function trip(seconds){
 const dwell=31,run=334,ramp=30,distance=6480
 const sec=seconds%(2*(run+dwell)),outbound=sec<run+dwell
 const t=max(0,(outbound?sec:sec-run-dwell)-dwell)
 const speed=distance/(run-ramp)
 const travel=t<ramp?speed*t*t/(2*ramp):t>run-ramp?distance-speed*(run-t)**2/(2*ramp):speed*(t-ramp/2)
 return {offset:6+(outbound?travel:distance-travel),outbound,stopped:t===0}
}
// Measure each leg on the running track, including the original station throat.
export function commuterService(lines,railY){
 const end=railSouth.flatMap(([x,z])=>[x,z])
 const track=railRoute([...lines,end],[...suburban,lines.length],railY)
 const distances=[0]
 for(let i=1;i<railSouth.length;i++){
  const [x,z]=railSouth[i],[u,v]=railSouth[i-1]
  distances.push(distances[i-1]+hypot(x-u,z-v))
 }
 const start=track.length-distances.at(-1)
 function stationOffset([x,z]){
  let best=Infinity,offset=0
  for(let s=0;s<start;s+=2){
   const p=track.point(s)
   const distance=hypot(x-p.x,z-p.z)
   if(distance<best){best=distance;offset=s}
  }
  return offset-63.23
 }
 const positions=[6,stationOffset(minutkaCenter),stationOffset(podkumok),...railStops.map(([, , ,i])=>start+distances[i]-63.23)]
 positions[positions.length-1]=track.length-130.5
 const legs=[]
 const speed=22,ramp=22
 let duration=0
 for(const outbound of [true,false]){
  const route=outbound?positions:positions.slice().reverse()
  for(let i=1;i<route.length;i++){
   const from=route[i-1],to=route[i]
   const run=Math.abs(to-from)/speed+ramp
   const start=duration+(i===1?31:18)
   duration=start+run
   legs.push({from,to,run,start,outbound})
  }
 }
 function journey(seconds){
  const time=seconds%duration
  const {from,to,run,start,outbound}=legs.find(l=>time<l.start+l.run)??legs.at(-1)
  const t=max(0,time-start)
  const travel=t<ramp?speed*t*t/(2*ramp):t>run-ramp?Math.abs(to-from)-speed*(run-t)**2/(2*ramp):speed*(t-ramp/2)
  return {offset:from+(outbound?travel:-travel),outbound,stopped:t===0}
 }
 return {track,journey,positions,duration:duration/2}
}
export function railwayTraffic(T,scene,lines,railY,extended=false){
 const {track,journey}=extended?commuterService(lines,railY):{track:railRoute(lines,suburban,railY),journey:trip}
 const shell=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 const types=new Map()
 for(const key of ['cab','emu','trailer','ep1','coach'])types.set(key,geometry(T,key))
 const tmp=new T.Object3D(),center=new T.Vector3()
 const lamps=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial(),120)
 lamps.frustumCulled=false
 scene.add(lamps)
 const parked=[]
 function consist(route,models,start){
  let s=start
  for(const model of models){
   const car=types.get(model)
   parked.push({car,pose:route.pose(s+car.len/2,car.base)})
   s+=car.len
  }
 }
 consist(railRoute(lines,intercity,railY),[...Array(10).fill('coach'),'ep1'],6)
 // Avoid fouling the turnouts and the Dvodnenko street crossing.
 for(const [line,count,start] of [[14,7,101],[13,8,245],[30,6,292]]){
  consist(railRoute(lines,[line],railY),Array(count).fill('coach'),start)
 }
 for(const [key,car] of types){
  const n=parked.filter(p=>p.car===car).length+local.filter(m=>m===key).length
  car.obj=new T.InstancedMesh(car.mesh,shell,n)
  car.obj.name=key==='ep1'?'ЭП1М':key==='coach'?'Пассажирский вагон':'Ласточка ЭС1'
  car.obj.frustumCulled=false
  car.obj.receiveShadow=true
  scene.add(car.obj)
 }
 let origin
 return (time,x,z,dist,night)=>{
  origin??=time
  const {offset,outbound}=journey(time-origin)
  const range=min(3200,625+dist*1.7)
  lamps.count=0
  for(const {obj} of types.values())obj.count=0
  function display(car,pose,sign=1,cab=false){
   if(hypot(x-pose.x,z-pose.z)>range)return
   const {obj}=car
   tmp.position.set(pose.x,pose.y,pose.z)
   tmp.rotation.set(-sign*pose.pitch,pose.yaw+(sign<0?PI:0),0,'YXZ')
   tmp.updateMatrix()
   obj.setMatrixAt(obj.count++,tmp.matrix)
   function lamp(u,h,v,width,height,length,col){
    center.set(u,h,v).applyMatrix4(tmp.matrix)
    const mat=new T.Matrix4().compose(center,tmp.quaternion,new T.Vector3(width,height,length))
    lamps.setColorAt(lamps.count,new T.Color(col))
    lamps.setMatrixAt(lamps.count++,mat)
   }
   if(cab)for(const side of [-1,1]){
    lamp(.84*side,1.83,car.len/2-.177,.38,.22,.06,outbound===(sign>0)?'#fff4bc':'#fa261a')
   }
   if(night>.33&&obj.name==='Пассажирский вагон'&&hypot(x-pose.x,z-pose.z)<380){
    for(let j=-3;j<=3;j+=2)for(const side of [-1,1]){
     if(lamps.count>=112)return
     lamp(side*1.65,2.76,j*1.88+.94, .035,.91,1.25,'#ffdfa7')
    }
   }
  }
  let s=offset
  for(const [i,key] of local.entries()){
   const car=types.get(key)
   display(car,track.pose(s+car.len/2,car.base),i===0?-1:1,key==='cab')
   s+=car.len
  }
  for(const {car,pose} of parked)display(car,pose)
  for(const obj of [lamps,...Array.from(types.values(),car=>car.obj)]){
   obj.visible=dist<5400&&obj.count>0
   if(!obj.visible)continue
   obj.instanceMatrix.needsUpdate=true
   if(obj.instanceColor)obj.instanceColor.needsUpdate=true
  }
 }
}
