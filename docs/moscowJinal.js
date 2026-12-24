// Moscow and Jinal, Pyatigorskaya Street. The Moscow wings use map
// footprints. Jinal's main building was absent from the source dataset.
// Reconstruction from the aerial outline and the sanatoria's galleries:
// https://sanatorium-moskva-kislovodsk.ru/photo
// https://www.djinal.ru/about/gallery/11/
// https://kislovodsk-dzhinal.ru/foto
import {terrainSurface} from './clearance.js?v=116'

const {PI,cos,sin,atan2,hypot,abs,min,max,round}=Math
const cream='#f0dac1',ivory='#f6f0dd',stone='#c4b597',brick='#bd6043'
const gold='#dfad72',iron='#544636',glass='#567581',paving='#bcb4a9'
const angle=.46,frontX=1428,frontZ=-918
const mAngle=atan2(48,110)
const baseM={x:1217,z:-1052},baseJ={x:frontX,z:frontZ}
const ground=(height,x,z)=>terrainSurface(height,x,z)+.05
const jinalXZ=(u,v)=>[frontX+u*cos(angle)-v*sin(angle),frontZ+u*sin(angle)+v*cos(angle)]
const clamp=t=>min(1,max(0,t))

// Keep the terraces level and retain the slope at the street edge.
export function moscowJinalClear(x,z){
 if(x<1090||x>1570||z< -1180||z> -810)return false
 const u=(x-frontX)*cos(angle)+(z-frontZ)*sin(angle)
 const v=(z-frontZ)*cos(angle)-(x-frontX)*sin(angle)
 if((u> -41&&u<41&&v> -56&&v<45)||(u>=41&&u<87&&v> -18&&v<32))return true
 const a=(x-baseM.x)*cos(mAngle)+(z-baseM.z)*sin(mAngle)
 const b=(z-baseM.z)*cos(mAngle)-(x-baseM.x)*sin(mAngle)
 return abs(a)<61&&abs(b)<25
}

export function moscowJinalGrade(x,z,raw){
 if(x<1090||x>1570||z< -1180||z> -810)return raw
 const dx=x-frontX,dz=z-frontZ,u=dx*cos(angle)+dz*sin(angle),v=dz*cos(angle)-dx*sin(angle)
 const distance=max(abs(u)-40,-v-54,v-44)
 if(distance<37){
  const t=clamp(1-distance/37)
  const plaza=11.2-.145*min(33,max(0,v))-.044*min(21,max(0,v-12))
  const approach=clamp((41-abs(u))/16)
  const surface=11.2+(plaza-11.2)*approach
  return raw+(surface-raw)*t*t*(3-2*t)
 }
 const a=(x-baseM.x)*cos(mAngle)+(z-baseM.z)*sin(mAngle)
 const b=(z-baseM.z)*cos(mAngle)-(x-baseM.x)*sin(mAngle)
 const influence=clamp(1-max(abs(a)-52,abs(b)-17)/35)
 return raw+(-5.4-raw)*influence*influence*(3-2*influence)
}

// The four wings surround an open courtyard. Coordinates are measured
// from the central entrance, on the axis of the main staircase.
const wings=[
 ['entrance',-20,-14,20,0,7],
 ['west',-35,-50,-20,4,7],
 ['east',20,-50,35,3,7],
 ['court',-20,-50,20,-38,3],
 ['wing',35,-13,83,3,7],
 ['annex',60,3,83,28,2]
]
const blocks=[
 [4601,4,15.2,'dba46a','a9543b'],[2625,6,20.1,'e7c989','ae5b3a'],
 [2555,4,14.2,'e4bd85','b5573b'],[2650,4,14.2,'e3b47b','b76648'],
 [4599,3,10.8,'ce9e66','b2603f'],[4600,3,10.8,'e5b57c','929c99'],
 [4602,2,7.8,'d4ab77','899798'],[11226,2,7.3,'dab789','687b8b'],
 [11748,2,7.8,'d5ae78','85928f'],[3813,2,7.7,'d7b17a','af5d40'],
 [11227,1,3.7,'c9ba9b','657c82'],[4052,1,3.9,'c9b58b','888e7c'],
 [4100,2,7.1,'d7be97','8d8b77'],[4101,2,7.1,'d7be97','929786'],
 [4102,2,7.3,'d1b592','9a9885'],[4103,1,3.7,'c9ba9b','847c68']
]

export function prepareMoscowJinal(city,atlas){
 for(const [id,floors,h,wall,roof] of blocks){
  const b=city.b[id],entry=atlas.facades.get(id)
  b[1]=h;b[2]=floors;b[3]='model'
  Object.assign(entry,{level:undefined,wall,roof,main:id===4601})
  if(id===4601||id===11748||id===4602)entry.campus=baseM
 }
 const source=atlas.facades.get(11227)
 for(const [name,x,z,X,Z,floors] of wings){
  const polygon=[[x,z],[X,z],[X,Z],[x,Z],[x,z]].flatMap(([u,v])=>jinalXZ(u,v))
  const h=floors===7?23.7:floors===3?10.9:7.6
  const id=city.b.length
  city.b.push(['spa',h,floors,'model','Санаторий «Джинал»',polygon])
  atlas.facades.set(id,{...source,main:name==='entrance',wing:name,campus:baseJ,
   wall:'d5c4a3',roof:name==='court'?'bdbfba':'8b918f'})
 }

}

function pane(f,x,y,w,h,z=.11){
 f.box(x,y,z,w+.1,h+.12,.15,iron)
 f.box(x,y,z+.08,w,h,.06,glass,0,0,1)
 f.box(x,y,z+.13,.06,h,.06,ivory)
 f.box(x,y+h*.24,z+.13,w,.05,.06,ivory)
}

function edgeFrames(art,poly,base,draw){
 let area=0
 for(let j=2;j<poly.length;j+=2)area+=poly[j-2]*poly[j+1]-poly[j-1]*poly[j]
 for(let j=2;j<poly.length;j+=2){
  const x=poly[j-2],z=poly[j-1],X=poly[j],Z=poly[j+1]
  const length=hypot(X-x,Z-z)
  if(length<2.4)continue
  const a=atan2(Z-z,X-x)+(area>0?PI:0)
  draw(art.place((x+X)/2,base,(z+Z)/2,a),length,j/2-1)
 }
}

function ordinary(art,b,base,h,balcony=false){
 const step=h/b[2]
 edgeFrames(art,b[5],base,(f,length)=>{
  const n=max(1,round(length/3.3)),gap=length/n
  f.box(0,h-.06,0,length+.25,.27,.33,cream)
  for(let j=0;j<n;j++){
   const x=(j+.5-n/2)*gap
   for(let i=0;i<b[2];i++){
    pane(f,x,(i+.52)*step,min(1.9,gap*.61),step*.56)
    if(balcony&&i>0&&length>17){
     f.box(x,i*step+.12,.56,gap-.15,.25,1.2,cream)
     f.box(x,i*step+.67,1.11,gap-.21,.92,.09,'#9eada9')
     for(const s of [-1,1])f.box(x+s*(gap/2-.1),i*step+.75,1.15,.08,1,.1,iron)
     f.box(x,i*step+1.18,1.17,gap-.21,.065,.09,iron)
    }
   }
  }
 })
}

// A hipped ridge with a distinct shadow line at each eave.
function roof(f,w,d,h,clr=brick){
 const rise=min(3.1,d*.17)
 const slope=atan2(rise,d/2)
 for(const s of [-1,1]){
  f.box(0,h+rise*.5,s*d/4,w+.65,.21,hypot(d/2,rise)+.18,clr,0,0,0,s*slope)
  f.box(0,h-.13,s*d/2,w+.73,.27,.5,iron)
 }
 f.box(0,h+rise+.06,0,w+.68,.15,.25,'#a04934')
}

function arcade(f,x,y,r,z,thickness,clr){
 const n=12
 for(let i=0;i<n;i++){
  const a=i*PI/n,b=(i+1)*PI/n
  f.rod(x+r*cos(a),y+r*sin(a),z,x+r*cos(b),y+r*sin(b),z,thickness,clr)
 }
}

function moscowOne(art,b,base,h){
 ordinary(art,b,base,h)
 const f=art.place(1216,base,-1052,mAngle)
 const front=f.frame(0,0,0)
 roof(f,119,15.5,h)
 for(const s of [-1,1]){
  const p=f.frame(s*31,h+1.4,0)
  p.box(0,.68,0,1.7,2.23,1.2,'#ae815f')
  p.box(0,1.85,0,1.91,.22,1.48,cream)
 }
 // The entrance front has a double loggia and a smaller upper arcade.
 for(let i=-15;i<=15;i++){
  const x=i*3.45
  const bay=front.frame(x,0,0)
  for(const y of [4.18,8.03,11.85]){
   const small=y>10,r=small?1.1:1.39
   bay.box(0,y+1.45,.18,3.52,3.65,.32,gold)
   bay.box(0,y+1.29,.37,r*2,2.36,.09,'#886242')
   bay.part('orb',0,y+2.4,.39,r*2,r*2,.16,'#886242')
   pane(bay,0,y+1.29,r*1.58,1.96,.43)
   arcade(bay,0,y+2.3,r,.68,.2,cream)
   for(const s of [-1,1]){
    bay.box(s*r,y+1.18,.68,.21,2.46,.29,cream)
    bay.box(s*r,y+2.28,.69,.34,.19,.37,ivory)
   }
   bay.box(0,y+.28,.7,3.52,.38,.44,cream)
   if(!small)for(let j=-4;j<=4;j++)bay.box(j*.29,y+.82,.9,.071,.79,.08,iron)
  }
 }
 const tower=f.frame(0,h,0)
 tower.box(0,1.9,0,6.4,4.7,6.2,gold)
 tower.box(0,4.27,0,7.25,.25,6.8,cream)
 for(let i=0;i<4;i++){
  const q=tower.frame(0,0,0,PI*i/2)
  // The clock is vertical on the tower, not a horizontal cylinder.
  q.part('orb',0,2.4,3.21,2.18,2.18,.12,'#f3ead6')
  q.rod(0,2.4,3.32,-.43,2.84,3.32,.085,iron)
  q.rod(0,2.4,3.32,.31,3.18,3.32,.061,iron)
  for(let j=-1;j<=1;j++){
   q.box(j*1.45,5.35,2.2,1.04,1.74,.34,'#724832')
   arcade(q,j*1.45,6.18,.52,2.4,.16,cream)
  }
 }
 tower.box(0,5.51,0,4.76,2.59,4.62,gold)
 tower.part('pyr',0,7.15,0,5.18,1.08,5.04,brick)
 tower.cyl(0,7.82,0,.14,.77,iron)
 // Stone entrance steps and three open doors.
 f.box(0,.1,1.86,11.3,.31,3.7,cream)
 for(let j=0;j<3;j++){
  const q=f.frame((j-1)*3.17,0,.12)
  q.box(0,1.66,0,3.18,3.1,.31,ivory)
  pane(q,0,1.56,1.91,2.71,.24)
  q.box(-1.34,1.76,1.05,.36,3.64,1.91,cream)
 }
 f.box(0,3.65,1.25,11.5,.44,2.74,cream)
 f.sign(0,3.69,2.68,8.9,.69,'МОСКВА',iron,cream)
 for(let i=0;i<10;i++){
  const y=.27-(i+1)*.145
  f.box(0,y-.38,3.85+i*.34,10.8,.76,.35,paving)
  for(const s of [-1,1])f.box(s*5.6,y+.14,3.85+i*.34,.45,.59,.36,cream)
 }
}

function moscowWing(art,b,id,base,h){
 ordinary(art,b,base,h,id===2625||id===2555||id===2650)
 const rect=b[5]
 if([2625,2555,2650].includes(id)){
  const x=(rect[0]+rect[4])/2,z=(rect[1]+rect[5])/2
  const frame=art.place(x,base,z,atan2(rect[5]-rect[3],rect[4]-rect[2]))
  roof(frame,hypot(rect[4]-rect[2],rect[5]-rect[3]),hypot(rect[2]-rect[0],rect[3]-rect[1]),h)
  if(id===2625){
   const lobby=frame.frame(-31,0,6.9)
   lobby.box(0,3.2,2.2,12.7,.9,5.9,'#b68b54')
   for(let i=-4;i<=4;i++){
    lobby.box(i*1.19,1.51,.33,1.07,2.84,.15,glass)
    lobby.box(i*1.19+.57,1.55,.45,.095,2.91,.09,ivory)
   }
   lobby.box(0,2.62,.49,10.6,.11,.13,ivory)
   lobby.box(0,.04,2.1,6.4,.13,4.5,'#ba694c')
   for(const s of [-1,1])lobby.cyl(s*6,1.53,4.86,.17,3,gold)
  }
 }else if(id===4600){
  const f=art.place(1281,base,-1013,mAngle)
  for(let j=-3;j<=3;j++){
   f.box(j*3.2,h+.27,0,3.2,.32,42.2,j%2?'#b9c0b9':'#e2e7d9')
   f.box(j*3.2,h+.49,0,.19,.24,42.5,'#8a958f')
  }
 }else if(id===4599){
  const f=art.place(1307,base,-997,mAngle)
  roof(f,10.7,62,h)
  roof(f.frame(-21.1,0,27.6),32,9.8,h)
 }
}

function jinalBuilding(art,b,wing,base,h){
 const [name,x,z,X,Z]=wings.find(w=>w[0]===wing)
 const f=art.place(frontX,base,frontZ,angle)
 const w=X-x,d=Z-z
 const wall=(u,v,a,length,inside=false)=>{
  const p=f.frame(u,0,v,a)
  p.box(0,h-.07,0,length+.02,.31,.31,stone)
  const columns=max(2,round(length/2.15)),gap=length/columns
  const floor=h/b[2]
  for(let i=0;i<b[2];i++){
   const y=(i+.54)*floor
   p.box(0,y,.12,length-.35,1.36,.18,'#796750')
   for(let j=0;j<columns;j++){
    const u=(j+.5-columns/2)*gap
    p.box(u,y,.24,gap-.19,1.17,.11,j%4===2?'#8199a2':glass,0,0,(i+j)%3===0?1:0)
    p.box(u-.26*gap,y,.32,.051,1.21,.08,ivory)
   }
   p.box(0,y-1.06,.26,length+.03,.68,.39,stone)
   if(inside&&i>0){
    p.box(0,i*floor+.14,.74,length-.13,.29,1.67,stone)
    for(let j=0;j<columns;j++){
     const u=(j+.5-columns/2)*gap
     p.box(u,i*floor+.67,1.49,gap-.15,.73,.14,'#879c9f')
     p.box(u-gap/2,i*floor+.67,1.53,.13,.91,.13,cream)
    }
    p.box(0,i*floor+1.12,1.51,length-.1,.09,.12,iron)
   }
  }
  for(let j=0;j<columns;j++)p.box((j-columns/2)*gap,h*.5,.043,.028,h,.025,'#b3a680')
 }
 if(wing==='entrance'){
  wall(0,0,0,40)
  const p=f.frame(0,0,.52)
  for(const y of [5.1,11.5,17.9]){
   p.box(0,y+2.6,0,24.6,5.4,.23,glass)
   for(let i=-6;i<=6;i++)p.box(i*2.05,y+2.59,.24,.4,5.55,.56,stone)
   for(let i=0;i<4;i++)p.box(0,y+1.13*i+.31,.14,24.6,.09,.11,ivory)
   p.box(0,y+5.64,.13,24.94,.54,.66,stone)
  }
  p.box(0,2.31,0,26,4.6,.21,'#b6a17f')
  for(let i=-1;i<=1;i++){
   const q=p.frame(i*4.8,0,0)
   q.box(0,2.32,.14,3.88,4.51,.2,glass)
   for(let j=-2;j<=2;j++)q.box(j*.94,2.31,.29,.11,4.48,.21,ivory)
   q.box(0,2.5,.27,3.94,.14,.16,ivory)
  }
  p.box(0,4.33,2.1,29.6,1.22,4.62,stone)
  for(let j=-12;j<=12;j++)p.box(j*1.13,3.73,2.5,.11,.19,4.12,'#a9906c')
  p.sign(0,3.22,.37,4.48,.53,'БЮРО РАЗМЕЩЕНИЯ',ivory,'#354b6b')
  for(const s of [-1,1])p.cyl(s*11.3,1.94,3.84,.39,3.87,cream)
 }else if(wing==='wing'){
  wall((x+X)/2,Z,0,w,true)
  wall((x+X)/2,z,PI,w)
  wall(X,(Z+z)/2,-PI/2,d)
 }else if(wing==='west'||wing==='east'){
  const side=wing==='west'?-1:1
  wall(side*35,(z+Z)/2,-side*PI/2,d)
  wall(side*20,(z+Z)/2,side*PI/2,d,side<0)
  wall((x+X)/2,Z,0,w)
  wall((x+X)/2,z,PI,w)
  if(side<0){
   const q=f.frame(-35,h,-12,PI/2)
   q.box(0,.3,0,15.3,.14,.21,iron)
   for(let i=0;i<6;i++){
    const u=(i-2.5)*2.13
    q.box(u,.54,0,.074,1.01,.074,iron)
    q.sign(u,1.37,.14,1.91,1.73,'ДЖИНАЛ'[i],'#d78626','#6e6759',true)
   }
  }
 }else{
  wall((x+X)/2,Z,0,w)
  wall((x+X)/2,z,PI,w)
  if(name==='annex')wall(X,(Z+z)/2,-PI/2,d)
 }
}

export function moscowJinalFacade(art,entry,b,id,base,top,height){
 if(!['r42','r44'].includes(entry.rec.code))return false
 art.level('spa',2300)
 const h=top-base
 if(entry.wing)jinalBuilding(art,b,entry.wing,base,h)
 else if(id===4601)moscowOne(art,b,base,h)
 else if(entry.rec.code==='r42')moscowWing(art,b,id,base,h)
 else ordinary(art,b,base,h)
 return true
}


function bench(f){
 for(const s of [-1,1]){
  f.box(s*.88,.24,0,.09,.47,.47,iron)
  f.box(s*.88,.72,-.24,.06,.68,.07,iron)
  f.rod(s*.87,.6,.23,s*.87,.78,-.24,.061,iron)
 }
 for(let i=0;i<4;i++){
  f.box(0,.49,i*.137-.19,2.14,.07,.119,'#87563c')
  f.box(0,.65+i*.12,-.24,2.14,.084,.067,'#986344')
 }
 f.seat(0,.53,0)
}

function tree(p,h){
 p.cyl(0,1.6,0,.36,3.3,'#624b39')
 for(let i=0;i<5;i++){
  const w=h*(.36-.046*i)
  p.part('spire',0,h*(.28+i*.14),0,w,h*.46,w,i%2?'#315647':'#466358')
 }
}

function planter(p,r){
 p.cyl(0,.28,0,r*1.8,.64,'#9e714f')
 p.cyl(0,.58,0,r*2,.14,cream)
 p.part('hedge',0,.88,0,r*1.65,.74,r*1.65,'#556942')
 for(let i=0;i<10;i++){
  const t=i*PI/5
  p.part('orb',r*.64*sin(t),1,r*.64*cos(t),.29,.2,.27,i%2?'#c83332':'#ead980')
 }
}

function groundsMoscow(art,height){
 const f=art.place(1216,ground(height,1216,-1052),-1052,mAngle)
 const place=(x,z,rot=0)=>{
  const [a,,b]=f.world(x,0,z)
  return art.place(a,ground(height,a,b),b,mAngle+rot)
 }
 art.identify('Москва')
 art.level('spa',730)
 const lawn=place(-8,15)
 lawn.cyl(0,.06,0,11.5,.19,'#776b53')
 lawn.cyl(0,.17,0,10.88,.12,'#657d39')
 for(let i=0;i<64;i++){
  const t=i*PI/32
  for(const [radius,color] of [[4.67,'#e1e6d3'],[3.75,'#bf3544'],[2.97,'#e2d597']]){
   lawn.part('hedge',radius*cos(t),.4,radius*sin(t),.76,.38,.74,color)
  }
 }
 for(let i=0;i<12;i++){
  const t=i*PI/6
  lawn.part('spire',sin(t),.81,cos(t),.58,1.53,.6,'#708b71',t,.48)
 }
 for(const s of [-1,1]){
  bench(place(s*8,9,s*PI/2))
  planter(place(s*6.7,6.2),.62)
  const p=place(s*13,9)
  p.box(0,.53,0,.43,1.09,.46,stone)
  p.cyl(0,2.26,0,.13,2.76,iron)
  p.part('orb',0,3.68,0,.42,.46,.42,ivory,0,0,2)
 }
 // The stone retaining arcade and balustrade follow the lower terrace.
 const terrace=place(32,25)
 for(let j=-4;j<=4;j++){
  const q=terrace.frame(j*3.21,0,0)
  q.box(0,1.25,0,3.23,3.25,.68,'#c9b590')
  q.box(0,1.38,.37,2.36,2.26,.12,'#806f55')
  q.part('orb',0,2.18,.41,2.36,2.41,.14,'#806f55')
  arcade(q,0,2.18,1.18,.51,.18,cream)
  q.box(0,2.82,.47,3.23,.22,.52,stone)
  q.box(0,3.48,.47,3.23,.19,.32,ivory)
  for(let i=-3;i<=3;i++)q.part('cup',i*.43,3.18,.47,.18,.54,.18,cream)
  if(j%2===0)for(let i=0;i<8;i++){
   const u=(i-3.5)*.4
   q.part('hedge',u,2.29-.22*i,.74,.78,1.28,.84,i%2?'#4d713d':'#637e42')
  }
 }
 for(let i=0;i<18;i++){
  const y=.18*i
  terrace.box(17.6,y-.31,6.6-.37*i,4.42,.62,.39,paving)
 }
 art.level('trees',900)
 for(const x of [-43,-34,-21,-10,10,19,28,47])tree(place(x,x< -40?4.8:6.2),13.7+sin(x)*2.5)
 art.identify(null)
}

function groundsJinal(art,height){
 const f=art.place(frontX,height(frontX,frontZ),frontZ,angle)
 const place=(u,v,rot=0)=>{
  const [x,z]=jinalXZ(u,v)
  return art.place(x,ground(height,x,z),z,angle+rot)
 }
 art.identify('Джинал')
 art.level('spa',1050)
 const top=height(frontX,frontZ)
 // Match the whole width to one longitudinal profile. A single sample at
 // the centre would bury one side of the steps in the sloping terrain.
 const profile=v=>.12-.145*v-.044*max(0,v-12)+.052*max(0,v-14)
 // The upper flight has a side ramp and a pale stone landing.
 for(const [from,to,width] of [[4.2,9.6,15.6],[16.8,21.4,19.2]]){
  const steps=round((to-from)/.36)
  const y=profile(from)
  const rise=y-profile(to)
  for(let i=0;i<steps;i++){
   const v=from+(to-from)*(i+.5)/steps
   const base=ground(height,...jinalXZ(0,v))-top
   const level=y-rise*(i+.5)/steps
   const depth=max(1.25,level-base+.4)
   f.box(0,level-depth/2,v,width,depth,(to-from)/steps+.03,paving)
   f.box(0,level-.018,v-.14,width,.044,.09,ivory)
   for(const s of [-1,1])f.box(s*width*.5,level+.14,v,.42,.71,.39,stone)
   if(from===4.2)f.box(-5.46,level+.048,v,1.28,.16,.39,'#b57965')
  }
 }
 for(const [u,v,w,d] of [[0,2.1,21.4,4.3],[0,13.2,18.8,7.2],[0,24.3,21,5.9]]){
  const drop=profile(v-d/2)-profile(v+d/2)
  const slope=atan2(drop,d)
  const length=hypot(d,drop)
  const landing=f.frame(u,profile(v),v)
  landing.box(0,-.62,0,w,1.24,length,paving,0,0,0,slope)
  landing.box(0,.025,0,1.9,.05,length,'#595e61',0,0,0,slope)
  for(let j=-3;j<=3;j++)landing.box(j*2.7,.02,0,.14,.035,length,'#b7755b',0,0,0,slope)
  for(let k=0;k<=8;k++){
   const t=k/8-.5
   landing.box(0,.035-drop*t,t*d,w,.025,.031,'#ddcfb7',0,0,0,slope)
  }
 }
 for(const s of [-1,1]){
  planter(place(s*6.4,2.2),.63)
  bench(place(s*9.5,13.5,-s*PI/2))
  for(const v of [10.8,17.6,25.8]){
   const p=place(s*11.6,v)
   p.cyl(0,1.47,0,.15,2.92,iron)
   p.box(0,2.51,0,.86,.093,.12,iron)
   for(const k of [-1,1])p.part('cup',k*.4,2.73,0,.4,.47,.4,ivory,0,0,2)
  }
  for(const [u,v] of [[14.8,9],[13.4,12.4],[17.5,15.6]]){
   const p=place(s*u,v)
   p.part('hedge',0,.52,0,2.7,1.43,2.56,'#5d743b')
   for(let k=0;k<8;k++)p.part('orb',.92*cos(k),.79,.88*sin(k),.53,.36,.48,k%2?'#d7483c':'#ebb252')
  }
 }
 // A dry recessed circular pool and an apron on the lower terrace.
 const basin=place(0,35.1).frame(0,.94,0)
 basin.cyl(0,-.68,0,17.3,2.03,'#bfad93')
 basin.cyl(0,.35,0,13.7,.1,'#839795')
 basin.cyl(0,.42,0,5.57,.23,'#9f9690')
 for(let i=0;i<48;i++){
  const t=PI*i/24,p=basin.frame(6.85*cos(t),0,6.85*sin(t),t)
  p.box(0,.44,0,.27,.52,.94,'#cbb99f')
  p.box(0,.72,0,.43,.11,.99,ivory)
 }
 // Benches under the open steel canopy on the hillside.
 const shelter=place(-23,38.5)
 shelter.box(0,.18,0,8.4,.47,4.4,paving)
 for(let i=-3;i<=3;i++){
  const p=shelter.frame(1.25*i,.4,0)
  for(const s of [-1,1])p.box(0,1.43,s*1.89,.09,2.86,.11,iron)
  for(let k=-4;k<=4;k++){
   const z=k*.49,y=3.11-z*z*.109
   p.box(0,y,z,1.33,.086,.54,'#9b896b',0,0,0,-z*.19)
   p.box(0,y-.048,z,.074,.13,.56,iron,0,0,0,-z*.19)
  }
 }
 bench(shelter.frame(-1.34,.43,-1.2))
 bench(shelter.frame(1.34,.43,-1.2))
 art.level('trees',880)
 for(const [u,v,h] of [[-19,7,15.7],[18,8,15.4],[-17,18,12.6],[15,22,9.4],[23,36,10.9],[-12,36,11.8]]){
  tree(place(u,v),h)
 }
 art.identify(null)
}

export function moscowJinalGround(art,height){
 groundsMoscow(art,height)
 groundsJinal(art,height)
}
