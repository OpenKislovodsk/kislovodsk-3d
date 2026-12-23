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
 q.cyl(0,2.48,0,.115,4.96,iron)
 for(const [h,w,l] of [[.4,.34,.8],[.95,.24,.33],[4.4,.24,.15],[5,.2,.18]])q.cyl(0,h,0,w,l,iron)
 for(const side of [-1,1]){
  q.rod(0,4,0,side*.81,4.65,0,.088,iron)
  q.rod(0,4.65,0,side*.81,4.65,0,.083,iron)
  q.part('orb',side*.81,4.96,0,.51,.58,.51,light,0,0,2)
  q.cyl(side*.81,5.25,0,.37,.09,iron)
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
 // The tower stands beside the ticket hall (OSM 2289), not on the historic west façade.
 const tower=at(87,-146,-.30)
 tower.box(0,6.93,0,5.43,15.3,5.43,cream)
 for(const [y,w,h,c] of [[.58,5.9,1.5,dado],[9.52,5.88,.32,trim],[13.16,6.21,.48,trim],[13.56,6.75,.21,green],[16.1,6.03,5,cream],[18.55,6.57,.45,trim],[18.91,7.11,.31,green]])tower.box(0,y,0,w,h,w,c)
 tower.part('pyr',0,20.46,0,7.44,3.11,7.44,green)
 tower.cyl(0,22.49,0,.11,1.74,gold)
 tower.part('orb',0,22.49,0,.49,.49,.49,gold)
 for(let i=0;i<4;i++){
  const q=tower.frame(0,0,0,PI*i/2)
  for(let a of [-1,1]){
   q.box(2.42*a,7.1,2.74,.41,11.6,.28,trim)
   q.box(2.62*a,16.1,3,.42,4.47,.36,trim)
  }
  for(const y of [4.4,7.84,11.44]){
   q.box(0,y,2.76,1.17,2.3,.12,glass)
   q.box(0,y,2.87,.1,2.32,.1,trim)
  }
  q.part('cyl',0,16.08,3.08,4,.22,4,green,0,0,0,PI/2)
  q.part('cyl',0,16.08,3.22,3.59,.09,3.59,light,0,0,1,PI/2)
  for(let k=0;k<12;k++)q.box(1.5*sin(k*PI/6),16.08+1.5*cos(k*PI/6),3.29,.095,.32,.06,iron,0,-k*PI/6)
  q.rod(0,16.08,3.34,1.14,16.77,3.34,.098,iron)
  q.rod(0,16.08,3.35,-.84,16.56,3.35,.135,iron)
  q.part('orb',0,16.08,3.4,.26,.26,.13,red)
 }
 const turn=at(73,-158,-.30)
 turn.box(0,2.23,0,17.83,4.94,5.2,cream)
 doors(turn.frame(0,.31,2.61),7,2.22)
 turn.box(0,4.52,1.39,18.3,.35,8.3,green)
 turn.box(0,5.59,2.56,17,1.94,.42,trim)
 nameplate(turn.frame(0,4.65,2.78))
 const control=at(74,-131,-.30)
 control.box(0,1.15,0,12.44,6.18,11.33,cream)
 doors(control.frame(0,.92,5.66),5,2.2)
 control.box(0,4.28,0,13.12,.43,12.43,green)
 control.box(0,5.47,5.59,16.65,2.01,.41,trim)
 nameplate(control.frame(0,4.52,5.8))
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
 // Paving follows the slope towards Vokzalnaya. Tile courses form steps
 // along the steeper part, rather than a floating horizontal slab.
 art.level('land',1350)
 for(let i=0;i<40;i++){
  const z=-151+i
  const left=16+.91*i,right=92+.25*i
  const n=Math.ceil((right-left)/3),w=(right-left)/n
  for(let j=0;j<n;j++){
   const x=left+(j+.5)*w,y=height(x,z)
   const p=art.place(x,y,z)
   p.box(0,-.28,0,w+.018,1.16,1.018,i%7===0||j===0||j===n-1?'#9d8e7e':(i+j)%2?'#d8c6b0':'#d1c0ad')
  }
 }
 art.level('public',750)
 for(const [x,z] of [[27,-147],[39,-150],[57,-147],[67,-146],[84,-138],[92,-132],[95,-113],[53,-113]]){
  const p=at(x,z).frame(0,.3,0)
  lantern(p)
  p.cyl(0,.19,0,2.52,.37,dado)
  p.cyl(0,.39,0,2.34,.11,'#4d7838')
  for(let i=0;i<10;i++)p.part('hedge',.84*cos(i*.628),.53,.84*sin(i*.628),.4,.35,.4,i%2?'#f3bc6e':'#d54461')
 }
 for(const [x,z,n] of [[58,-113,5],[82,-113,6],[40,-149,5],[78,-141,4]])fence(at(x,z).frame(0,.3,0),n)
 for(const [x,z] of [[51,-146],[63,-147],[87,-116],[94,-116]]){
  const b=at(x,z)
  for(const a of [-1,1])b.box(.95*a,.52,0,.14,.5,.68,iron)
  for(let i=0;i<4;i++)b.box(0,.76,i*.159-.23,2.68,.07,.13,'#975e35')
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
 catenary(art,railRoute(lines,suburban,railY),6660,height,-1)
 catenary(art,railRoute(lines,intercity,railY),276,height,1)
 const at=(x,z,a=0)=>art.place(x,height(x,z),z,a)
 art.identify('Минутка')
 art.level('public',1600)
 const pavilion=at(352,-2555,-1.342)
 pavilion.box(0,2.95,0,20.66,7.5,8.14,'#e7c1a8')
 for(const [y,w,c] of [[.8,.9,dado],[5.94,.28,trim],[6.5,.5,trim]])pavilion.box(0,y,0,21.14,w,8.68,c)
 pavilion.part('mansard',0,7.5,0,21.96,1.66,9.08,'#60736a')
 for(let side of [-1,1]){
  const q=pavilion.frame(0,0,4.06*side,side===1?0:PI)
  for(let i=-3;i<=3;i++){
   const f=q.frame(2.84*i,0,0)
   f.box(0,2.6,0,1.96,3.86,.42,trim)
   f.part('cyl',0,4.4,0,1.96,.42,1.96,trim,0,0,0,PI/2)
   f.box(0,2.69,.21,1.64,3.57,.13,glass)
   f.part('cyl',0,4.39,.21,1.64,.18,1.64,glass,0,0,0,PI/2)
   f.box(0,3.05,.34,.081,4.1,.067,trim)
   f.box(0,4.25,.34,1.64,.089,.067,trim)
  }
  for(const x of [-4,4]){
   q.cyl(x,3.24,1.45,.57,6.44,trim)
   q.cyl(x,.8,1.45,.87,1.09,dado)
   q.cyl(x,5.99,1.45,.87,.64,trim)
  }
  q.box(0,6.37,.91,9.68,.48,3.17,trim)
  q.sign(0,5.73,2.54,7.68,.94,'МИНУТКА',trim,'#264460')
 }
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
    q.frame(side*1.28,3.53,0,-side*PI/2).sign(0,0,.11,4.2,.82,'М И Н У Т К А',trim,'#263e57')
   }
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
export function railwayTraffic(T,scene,lines,railY){
 const track=railRoute(lines,suburban,railY)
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
  const {offset,outbound}=trip(time-origin)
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
