import {terrainSurface} from './clearance.js?v=2125'

// OSM way 33993565, including the two bends beneath the upper flight.
// “400 ступеней” is the traditional name. The mapped count is 436.
const axis=[[67,841],[80,842],[80,816],[98,819],[106,817],[115,815],[129,813],[157,796],[167,800],[255,770]]
const count=436,half=1.72,teaAngle=-Math.PI/4
const bridgeStart=10,bridgeLength=7,bridgeEnd=bridgeStart+bridgeLength
const {sin,cos,hypot,atan2,PI,abs,min,max,round,ceil}=Math
const rail='#a3a6a1',stone='#d5c2a0',wood='#634333'
const clamp=t=>max(0,min(1,t))
const teaXZ=(x,z)=>[(x-399)*cos(teaAngle)+(z-665)*sin(teaAngle),(z-665)*cos(teaAngle)-(x-399)*sin(teaAngle)]
const smooth=t=>clamp(t)**2*(3-2*clamp(t))

// The park gives the overlook as 930 m above sea level. The DEM smooths
// the steep end of the ridge into the valley. Blend a local summit into
// the height field before the terrain, stairs and clearance grid are built.
// https://kispark.ru/places/smotrovaya-ploshchadka-na-gore-sosnovaya/
export function pineGrade(x,z,original){
 if(x<=130||x>=440||z<=680||z>=1040)return original
 const influence=smooth((x-130)/140)*smooth((440-x)/120)*smooth((z-680)/140)*smooth((1040-z)/160)
 const dx=max(0,abs(x-291)-18),dz=max(0,abs(z-857)-18)
 // The near mesh is 5 cm above the DEM, the viewing deck another 20 cm.
 const crest=49.75-.00025*dx*dx-.00028*dz*dz
 return original+max(0,crest-original)*influence
}

const segments=axis.slice(1).map(([X,Z],i)=>{
 const [x,z]=axis[i],length=hypot(X-x,Z-z)
 return {x,z,length,dx:(X-x)/length,dz:(Z-z)/length}
})

// The old straight chord through the tea garden crosses the little pond.
// Preserve both junctions while connecting the footbridge to the lower path.
export function prepareMiddlePark(map){
 const path=map.p[14][2]
 if(path.slice(-4).join(',')==='378,691,417,675')path.splice(-2,0,405,684)
 const memorial=map.p[1677][2]
 if(memorial.join(',')==='681,248,682,242')memorial.splice(2,2,681.6,244.4)
}
function project(x,z){
 if(x<64||x>258||z<767||z>845)return
 let best=Infinity,match
 for(const s of segments){
  const u=x-s.x,v=z-s.z,t=max(0,min(s.length,u*s.dx+v*s.dz))
  const distance=hypot(u-s.dx*t,v-s.dz*t)
  if(distance<best){match={s,t,distance};best=distance}
 }
 return match
}

// Keep the park canopy out of the approach, rocky faces, pavilion and bridge.
export function middleParkClear(x,z){
 if(hypot(x-291,z-857)<12||hypot(x-714,z-275)<10||hypot(x-683,z-241)<9)return true
 if(x>375&&x<427&&z>640&&z<690){
  const [u,v]=teaXZ(x,z)
  if(abs(u)<15&&v>-10&&v<25)return true
 }
 if(x>668&&x<689&&z>241&&z<282&&abs(x-681+.26*(z-248))<6.1)return true
 return (project(x,z)?.distance??Infinity)<half+.75
}

// Follow the triangular terrain mesh. Reserve broad landings on shallow
// sections and apportion treads by the local rise, including the last run.
function flights(ground){
 const runs=[]
 let sum=0,minimum=0,previous=0
 for(const s of segments){
  const parts=ceil(s.length/4)
  const sample=t=>ground(s.x+s.dx*t,s.z+s.dz*t)
  for(let i=0;i<parts;i++){
   const start=i*s.length/parts,end=(i+1)*s.length/parts
   const bottom=sample(start),top=sample(end)
   const rise=max(0,top-bottom)
   const steps=ceil(rise/.195)
   minimum+=steps
   sum+=rise
   runs.push({s,start,end,bottom,top,sum,steps})
  }
 }
 for(const r of runs){
  // The steeper local terrain needs at least this many treads. Spread
  // the remainder by rise rather than placing extra steps on landings.
  const next=sum?round(max(0,count-minimum)*r.sum/sum):0
  r.steps+=next-previous;previous=next
 }
 return runs
}
const tread=(r,t)=>r.bottom+(r.top-r.bottom)*(r.steps?ceil(t*r.steps)/r.steps:t)
function ascent(s,ground){
 s.level('land',740)
 for(const r of flights(ground)){
  const {s:line,start,end,bottom,top,steps}=r
  const {x,z,dx,dz}=line,w=end-start
  const f=s.place(x+dx*start,bottom,z+dz*start,atan2(dz,dx))
  const n=max(1,steps),d=w/n
  for(let j=0;j<n;j++){
   const y=(top-bottom)*(j+1)/n,b=y-abs(top-bottom)/n-.32
   f.box((j+.5)*d,(y+b)/2,0,d+.006,y-b,half*2,j%4?'#d7cbb4':'#d3c5ac')
   if(steps)f.box(j*d+.025,y-.023,0,.056,.046,half*2,'#e1d6bf')
  }
  for(const h of [.51,.96])f.rod(0,h,half-.14,w,h+top-bottom,half-.14,.047,rail)
  const posts=ceil(w/1.65)
  for(let j=0;j<posts;j++)f.cyl(w*j/posts,.44+(top-bottom)*j/posts,half-.14,.05,1.1,rail)
  if(start===0&&line!==segments[0])f.cyl(0,-.14,0,half*2,.27,'#d5cbb6')
 }
 const landing=s.place(255,ground(255,770),770,-.33)
 landing.part('orb',0,-.16,0,11,.33,9,'#bc8061')
 const bench=landing.frame(-2.5,0,2.8,PI)
 for(const side of [-1,1]){
  bench.rod(side*.82,-.4,.23,side*.82,.44,.23,.11,'#424142')
  bench.rod(side*.82,-.4,-.2,side*.82,.95,-.2,.11,'#424142')
 }
 for(let j=0;j<5;j++){
  bench.box(0,.43,j*.102-.2,2.06,.04,.096,wood)
  bench.box(0,.53+j*.105,-.22,2.06,.09,.04,wood)
 }
 bench.seat(-.49,.47,0);bench.seat(.49,.47,0)
 const lamp=landing.frame(-4.2,0,1.2)
 lamp.cyl(0,1.48,0,.125,3.8,'#343739')
 lamp.part('cup',0,3.61,0,.46,.59,.46,'#fbf7dc',0,0,1)
 lamp.part('spire',0,3.96,0,.55,.22,.55,'#363738')
}

// The wall follows the edge of the bluff. The open side faces the city.
function overlook(s,ground){
 s.level('land',1120)
 const f=s.place(291,ground(291,857)+.2,857,PI*.54)
 f.cyl(0,-1.1,0,12,2.2,'#a38e75')
 f.cyl(0,-.08,0,12.22,.19,'#cec5b4')
 const radius=5.87
 for(let i=0;i<40;i++){
  if(i>=8&&i<=11)continue
  const a=i*PI/20,t=f.frame(radius*sin(a),0,radius*cos(a),a)
  if(i>=12&&i<=28){
   t.box(0,1.56,0,.94,3.2,.36,i%3?'#d3b992':'#dec39f')
   if(i%4===0)t.box(0,1.7,.19,.2,.25,.025,'#52473e')
  }else{
   t.box(0,.22,0,.95,.44,.29,'#dfc6a1')
   t.cyl(0,.58,0,.052,.85,'#373539')
   t.box(0,.98,0,.95,.061,.066,'#373539')
  }
 }
 for(const a of [-1.56,-.62,.62,1.83])f.cyl(5.3*sin(a),1.64,5.3*cos(a),.18,3.3,'#eee8d5')
 f.cyl(0,3.34,0,12.7,.18,'#7e7972')
 f.cyl(0,3.46,0,12.88,.09,'#dad9d4')
 f.cyl(0,3.23,0,12.56,.065,'#956744')
}

// The two neighbouring outcrops have distinct profiles. Low, rounded
// sandstone beds at the memorial and a taller, cleft face beneath the eagle.
const red=['#874333','#a95036','#b86643','#a6523b','#bf7955','#99503a']
function rock(f,u,v,w,l,h,d,j){
 const q=f.frame(u,v,w,.13*sin(j*5))
 q.part('stone',0,0,0,l,h,d,red[j%6],.22*j,.12*sin(2*j))
 q.part('stone',-.06*l,.36*h,.07*d,.97*l,.53*h,.94*d,red[(j+2)%6],.32+j,.05*cos(j))
 q.part('stone',.12*l,-.24*h,.15*d,.76*l,.56*h,.79*d,'#b17a53',.44*j,.3*sin(j))
}
function eagle(f){
 const body='#3a362f',wing='#4e4434',beak='#b28a4a'
 f.part('orb',0,.56,0,.49,1.01,.59,body,0,0,0,.27)
 f.part('orb',0,.96,.25,.29,.31,.38,wing)
 f.rod(0,.98,.36,0,.9,.52,.111,beak)
 f.rod(0,.92,.51,0,.84,.51,.065,beak)
 for(const side of [-1,1]){
  f.part('orb',.106*side,1,.369,.045,.045,.032,'#211b15')
  f.rod(.09*side,.39,.14,.15*side,.08,.27,.092,beak)
  for(let j=-1;j<=1;j++)f.rod(.15*side,.08,.27,.15*side+j*.078,.035,.41,.035,beak)
  // Primary feathers fan upward from the shoulders, with a shorter row
  // covering their roots. The wingtips sweep back rather than straight out.
  for(let i=0;i<12;i++){
   const u=.31+.06*i,v=.82+i*.046,w=.13-i*.055
   const a=.83+i*.018
   f.part('orb',side*u,v,w,.56+i*.105,.092,.15,wing,-side*.13,side*a)
   f.part('orb',side*(u-.11),v-.11,w+.09,.47+i*.046,.105,.141,body,-side*.17,side*a)
  }
 }
 f.part('orb',0,.33,-.36,.45,.24,.83,body,0,0,0,-.5)
 f.part('orb',0,.074,.32,.78,.19,.54,'#68553d')
}
function relief(f){
 const bronze='#554436',light='#aa8964'
 // The former carved star still frames a round metal portrait.
 // The star is carved into the sandstone. Fill its five arms behind
 // the portrait, leaving a narrow raised lip along each edge.
 for(let i=0;i<5;i++){
  const a=i*2*PI/5,arm=f.frame(0,0,0)
  for(let j=0;j<12;j++){
   const t=(j+.5)/12,r=.63+2.03*t
   arm.box(r*sin(a),r*cos(a),.09,1.57*(1-t),.18,.12,'#b66247',0,-a)
  }
 }
 for(let i=0;i<10;i++){
  const a=i*PI/5,b=(i+1)*PI/5,r=i%2?1.25:2.66,R=i%2?2.66:1.25
  f.rod(r*sin(a),r*cos(a),.09,R*sin(b),R*cos(b),.09,.17,'#cf9b83')
 }
 f.part('cyl',0,0,.16,1.82,.22,1.82,'#d9ad72',0,0,0,PI/2)
 f.part('cyl',0,0,.3,1.58,.12,1.58,bronze,0,0,0,PI/2)
 f.part('orb',-.035,.15,.385,.76,.91,.24,light,0,-.15)
 f.part('orb',-.19,-.06,.446,.53,.5,.15,'#a48665')
 f.part('orb',-.37,.115,.454,.24,.14,.111,light,0,-.65)
 f.part('orb',-.24,.25,.475,.26,.09,.095,'#644e39')
 f.part('orb',-.33,-.083,.475,.22,.076,.087,bronze)
 f.part('orb',-.13,-.27,.458,.34,.35,.094,bronze,0,-.41)
 f.part('orb',.14,.096,.503,.11,.143,.057,'#bf9873')
 f.part('orb',.19,-.457,.39,.86,.34,.092,'#856343',0,.22)
 f.rod(.157,-.29,.45,-.09,-.58,.45,.063,stone)
 f.rod(-.34,.23,.53,-.48,.015,.53,.087,light)
 f.part('orb',-.32,.157,.544,.152,.053,.09,'#3f3229')
 f.part('orb',-.31,.211,.546,.23,.055,.088,'#b58c61',0,-.21)
 f.part('orb',.14,.09,.538,.068,.102,.029,bronze)
 f.part('orb',.22,.21,.44,.22,.44,.16,'#755336',0,-.38)
 f.part('orb',-.26,-.234,.498,.16,.35,.101,'#69503b',0,-.25)
}
function redStones(s,ground){
 s.level('land',1540)
 const p=s.place(714,ground(714,275),275,.57)
 for(const [x,z,l,h,d,j] of [[-5,-2,7,5,6,0],[-4,2,5,5.7,4,4],[-1,-3,8,6.4,6,3],[4,-2,6,6.1,6,1],[5,1,5,5,4.6,5],[7,-2,4,4,3,3],[0,1,6,7.5,6.3,2]]){
  rock(p,x,h*.4,z,l,h,d,j)
 }
 p.part('orb',0,6.51,1,4.94,2.17,4.55,'#8a4635')
 p.part('stone',-.34,7.43,1.13,2.11,.88,1.81,'#a1583b',.31)
 s.redPerch=p.world(-.34,7.86,1.13)
 s.level('redEagle',1540)
 eagle(p.frame(-.34,7.76,1.13))
 s.level('land',1540)
 for(let j=0;j<15;j++){
  const a=2.4*j,t=6.5+.77*cos(j),x=714+t*cos(a),z=275+t*sin(a)
  if(x<708&&z<272)continue
  s.place(x,ground(x,z),z).part('stone',0,.1,0,1.04+.31*(j%3),.7+j%4*.21,.9,red[j%6],a)
 }
 const f=s.place(683,ground(683,241),241,.25)
 for(const [u,h,w,j] of [[-6,3.2,-1,0],[-4.5,4.8,-1,4],[0,5.5,-1,3],[3.8,5.2,-2,1],[6.4,4.4,-2,3],[9.5,3.3,-2.6,2]]){
  rock(f,u,h*.37,w,5.6,h,6.6,j)
 }
 f.part('orb',0,3.82,-.13,9.1,5.63,5.8,'#9d5139')
 f.part('orb',0,3.36,2.16,7.01,5.2,2.1,'#af6245')
 relief(f.frame(0,3.54,3.28))
 // The twin stairways run along the sides of an elongated flower bed.
 const wall=f.frame(0,ground(681,248)-ground(683,241),7)
 wall.box(0,-.23,-2.91,10.8,.7,5.96,'#ccb293')
 wall.box(0,1,-2.89,5.4,2,.48,'#ddcbb2')
 wall.sign(0,1.62,-2.64,2.44,.41,'1870 — 1924','#9e815d','#ddcbb2')
 wall.box(0,.94,-2.59,1.98,.67,.12,'#e8e3d7')
 for(let j=0;j<5;j++)wall.box(0,1.14-.1*j,-2.52,1.59-.07*j,.031,.02,'#8e7e69')
 for(const k of [-1,1]){
  wall.box(k*3.54,.6,-2.89,1.77,1.21,.48,'#d9c4a7')
  wall.box(k*4.9,.7,-2.69,1.03,1.55,3.51,'#d1b799')
  wall.box(k*2.12,1.26,-2.6,.36,.31,.18,'#aa7855')
  for(let row=0;row<4;row++){
   for(let j=0;j<2;j++){
    wall.box(k*(4.65+j*.49),row*.29+.16,-.91,.46,.269,.22,row%2?'#b69577':'#d3b392')
   }
  }
  wall.box(k*4.9,1.49,-2.69,1.2,.155,3.61,'#e5d7b9')
  wall.box(k*5.06,.94,-.92,.63,.44,.035,'#615951')
  for(let i=0;i<5;i++)wall.box(k*3.36,.04-.12*i,i*.36,2.36,.34,.37,stone)
  const start=wall.world(k*3.36,0,1.8)
  const a=s.place(...start,.25)
  for(let i=0;i<41;i++){
   const z=i*.4,[x,,Z]=a.world(0,0,z),h=ground(x,Z)-start[1]
   a.box(0,h+.017,z,2.08,.14,.42,i%2?'#d9cebb':'#d5c9b8')
   for(const edge of [-1,1])a.box(edge*1.08,h+.05,z,.1,.18,.42,'#ab9e89')
   if(i%8===0)a.part('orb',k*1.64,h+.335,z,.8,.8,.79,'#385027')
  }
  for(let j=0;j<22;j++){
   const z=1.83+j*.63,[x,,Z]=wall.world(1.02*k,0,z)
   const bed=s.place(x,ground(x,Z),Z,.25)
   bed.box(0,.01,0,.81,.11,.67,'#78543e')
   for(const u of [-.23,0,.23])bed.part('orb',u,.1,0,.2,.23,.42,'#665729')
  }
 }

}

// The tea pavilion has an open gable above a separate, low veranda roof.
function basinHeight(ground){
 let high=ground(411,677)
 for(let i=0;i<24;i++){
  const a=PI*i/12,x=5.39*cos(a),z=bridgeStart+bridgeLength/2+3.31*sin(a)
  high=max(high,ground(399+x*cos(teaAngle)-z*sin(teaAngle),665+z*cos(teaAngle)+x*sin(teaAngle)))
 }
 return high+.04
}
function teaHouse(s,ground){
 const base=ground(399,665)+.85,front=basinHeight(ground)
 s.level('land',1150)
 const p=s.place(399,base,665,teaAngle)
 const tile='#96603f',wall='#ac825a',roof='#604236',dark='#302a24',glass='#2d3b3d'
 p.box(0,-1.24,0,25.4,2.48,16,wall)
 p.box(0,.03,0,25.7,.14,16.25,'#be946d')
 p.box(0,1.58,-1.85,22.5,3.04,10.95,wall)
 p.box(0,3.2,-1.85,23.2,.28,11.4,dark)
 for(const k of [-1,1]){
  p.box(k*5.7,1.5,3.68,4.61,2.82,.18,glass)
  for(let j=-2;j<=2;j++)p.box(k*5.7+j*1.05,1.47,3.79,.084,2.93,.06,dark)
  for(let j=0;j<4;j++)p.box(k*5.7,.37+.68*j,3.79,4.68,.068,.06,dark)
  p.box(k*11.25,1.58,-1.68,.19,2.56,9.32,glass)
  for(let i=0;i<7;i++)p.box(k*11.36,1.58,-6.24+i*1.51,.11,2.81,.078,dark)
  for(let j=0;j<3;j++){
   const v=2.57+j*4.64
   p.box(v*k,1.55,7.69,.19,3.2,.21,dark)
   p.box(v*k,.59,7.69,.31,1.19,.35,tile)
   p.rod(v*k,2.07,7.69,(v-.78)*k,3.01,7.69,.073,dark)
  }
  p.box(k*7.55,.91,7.67,9.62,.082,.068,dark)
  for(let i=0;i<34;i++)p.box(k*(2.7+i*.29),.45,7.66,.04,.89,.046,dark)
  // Narrow metal roof ribs on the upper pitch and the veranda.
  p.box(k*5.75,6.27,-.88,12.49,.24,13.25,roof,0,-k*.4)
  for(let i=0;i<20;i++)p.box(k*(.29+.58*i),8.75-i*.245,-.88,.08,.08,13.32,'#513429')
  for(const z of [-7.52,5.73]){
   p.rod(0,8.66,z,k*11.4,3.92,z,.18,dark)
   p.rod(0,5.49,z,k*7.73,5.49,z,.094,dark)
   p.rod(0,5.49,z,k*2.26,3.41,z,.11,dark)
   p.rod(k*9.6,3.3,z,k*9.6,4.66,z,.13,dark)
  }
  for(let j=0;j<3;j++){
   const x=k*(4.26+j*3.25)
   p.cyl(x,.78,5.53,1.6,.094,'#c19d6a')
   p.cyl(x,.42,5.53,.14,.72,dark)
   for(const side of [-1,1]){
    p.box(x+side*.92,.49,5.53,.48,.078,.54,wood)
    p.box(x+side*1.15,.71,5.53,.07,.67,.56,wood)
    for(const z of [5.3,5.74])p.box(x+side*.99,.245,z,.055,.52,.05,dark)
   }
  }
 }
 p.box(0,3.24,5.95,26.15,.21,5.05,roof,0,0,0,.075)
 for(let i=0;i<58;i++)p.box((i-28.5)*.447,3.35,5.95,.079,.08,5.12,'#764e40',0,0,0,.075)
 p.box(0,3.03,8.39,26.18,.29,.22,dark)
 p.box(0,1.45,3.7,3.23,2.88,.24,dark)
 for(const side of [-1,1]){
  p.box(side*.77,1.5,3.84,1.39,2.56,.04,glass)
  p.box(side*.18,1.25,3.91,.045,.36,.09,'#c5b992')
 }
 p.box(0,6.05,5.66,.13,5.61,.15,dark)
 p.box(0,8.76,-.88,.25,.23,13.1,'#4d3226')
 p.box(9.54,4.6,-3.5,.93,3.45,1.08,wall)
 p.box(9.54,6.3,-3.5,1.16,.18,1.25,roof)
 p.box(0,3,8.53,6.43,.88,.19,wood)
 p.sign(0,3,8.65,6.38,.79,'Чайный Домик','#efcb83',wood)
 for(let i=0;i<3;i++)p.cyl(0,-.12-i*.16,7.97,4.57+i*.69,.21,stone)
 // A low stone bowl and a curved footbridge connect the path to the door.
 const pond=s.place(399,front,665,teaAngle)
 const center=bridgeStart+bridgeLength/2
 pond.part('orb',0,.11,center,10.82,.15,6.75,'#447e8a')
 for(let j=0;j<6;j++){
  const a=1.7*j
  pond.part('orb',2.75+.5*cos(a),.21,center+.37*sin(a),.77,.034,.22,'#80bec6',a)
 }
 for(let i=0;i<48;i++){
  const a=PI*i/24,x=5.39*cos(a),z=center+3.31*sin(a),yaw=atan2(3.31*cos(a),-5.39*sin(a))
  if(abs(x)<1.33)continue
  pond.box(x,-.06,z,.73,.79,.44,wall,yaw)
  pond.box(x,.36,z,.74,.13,.54,stone,yaw)
 }
 for(let i=0;i<5;i++){
  const x=2.75+.18*cos(i*1.4),z=center+.15*sin(i*1.4)
  pond.part('orb',x,.34,z,.114,.75+.25*cos(i*2),.105,'#c1e1e3',0,0,0,.1*i)
 }
 const high=base-front
 for(let j=0;j<30;j++){
  const t=(j+.5)/30,z=bridgeStart+bridgeLength*t,y=bridgeY(t,high)
  pond.box(0,y-.05,z,2.36,.107,.234,j%3?'#a87957':'#966849')
 }
 for(const side of [-1,1]){
  const x=side*1.14
  for(let j=0;j<12;j++){
   const t=j/12,z=bridgeStart+bridgeLength*t,y=bridgeY(t,high)
   pond.rod(x,y+.94,z,x,bridgeY(t+1/12,high)+.94,z+7/12,.072,dark)
   pond.rod(x,y,z,x,bridgeY(t+1/12,high),z+7/12,.075,dark)
   pond.rod(x,y,z,x,bridgeY(t+1/12,high)+.93,z+7/12,.04,dark)
  }
  for(let j=0;j<=4;j++)pond.cyl(x,bridgeY(j/4,high)+.43,bridgeStart+bridgeLength*j/4,.085,.95,dark)
 }
 pond.box(0,high-.39,9.6,2.61,.38,.82,stone)
 for(let j=0;j<3;j++)pond.cyl(0,.095-j*.09,bridgeEnd,2.84+.62*j,.27,stone)
}
const bridgeY=(t,high)=>(high-.21)*(1-t)+.23*t+.88*sin(PI*t)

export function middlePark(s,height,atlas){
 const ground=(x,z)=>terrainSurface(height,x,z)+.05
 for(const [code,build] of [['p9',redStones],['pineSteps',ascent],['pineView',overlook],['teaHouse',teaHouse]]){
  s.identify(atlas.keys.get(code)?.n)
  build(s,ground)
 }
 s.identify(null)
}

// Preserve the existing clearance grid for all other obstacles. Walk on
// the actual treads, the viewing deck and the bridge, not the roofs above.
export function pineWalks(obstacles){
 const {ground,blocked}=obstacles,stairs=flights(ground)
 const high=ground(399,665)+.85,front=basinHeight(ground)
 const platform=ground(291,857)+.2
 function surface(x,z){
  const p=project(x,z)
  if(p&&p.distance<half-.18){
   const r=stairs.find(row=>row.s===p.s&&row.end>=p.t)
   if(r)return tread(r,clamp((p.t-r.start)/(r.end-r.start)))
  }
  if(hypot(x-291,z-857)<5.46)return platform
  if(abs(x-292)<1.45&&z>=845&&z<=853)return max(ground(x,z),platform)
  if(hypot(x-255,z-770)<6.3&&z>=768)return ground(x,z)
  // The upper landing meets the path toward the tea house. On a slope
  // its edge shares clearance cells with the first metres of the path.
  if(x>=255&&x<=261&&z<770&&abs(26*(x-255)+17*(z-770))<42)return ground(x,z)
  if(x>670&&x<686&&z>=244&&z<=268){
   const u=(x-681)*cos(.25)+(z-248)*sin(.25),v=(z-248)*cos(.25)-(x-681)*sin(.25)
   if(abs(u)<1.33&&v>=-3.85&&v<-.55)return ground(681,248)+.12
   if(abs(u)<4.48&&v>=-.55&&v<=18.8&&(abs(u)>2.26||v<.93||v>16.8)){
    if(v<1.8)return ground(681,248)+.12-.12*max(0,Math.floor(v/.36))
    return ground(x,z)+.09
   }
  }
  if(x>380&&x<422&&z>650&&z<690){
   const [u,v]=teaXZ(x,z)
   if(abs(u)<1&&v>=bridgeStart&&v<=bridgeEnd)return front+bridgeY((v-bridgeStart)/bridgeLength,high-front)
   if(abs(u)<1.24&&v>7.95&&v<bridgeStart)return high-.21
   if(abs(u)<1.24&&v>bridgeEnd&&v<bridgeEnd+2)return max(ground(x,z),front+.23-.16*(v-bridgeEnd))
   if(v>17.1&&abs(u)<8)return ground(x,z)
  }
 }
 obstacles.ground=(x,z)=>surface(x,z)??ground(x,z)
 obstacles.blocked=(x,z,driving)=>surface(x,z)===undefined&&blocked(x,z,driving)
}
