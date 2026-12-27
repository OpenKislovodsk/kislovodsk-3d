import {lakeBench,lakesideLight} from './old-lake-equipment.js?v=1'
import {upperLakeEntry,lakeRopePark,lakeCulvertIn,lakeCulvertOut,lakeWaterIntake,onLakeEastRun} from './old-lake-rim.js?v=1'

const {sin,cos,hypot,PI}=Math
const ivory='#f2ede1',purple='#74477e',metal='#414950'
const timber='#a47851',trim='#735339',rope='#8f785f',yellow='#ddb62d',blue='#397ca7'

export const upperApproach=[-2071,-1429,-2056,-1433,-2041,-1433,-2029,-1428,
 ...upperLakeEntry,-2012,-1410,-2009,-1403]
const entryAngle=-1.30
export function paintLakeEntry(add){
 add(upperApproach,'#9b948b',14.05)
 add(upperApproach,'#c7c3ba',13.35)
 const [x,z]=upperLakeEntry
 const a=entryAngle,c=cos(a),s=sin(a)
 const p=(u,v)=>[x+u*c-v*s,z+u*s+v*c]
 add([...p(-8,-14),...p(7,-14),...p(8,13),...p(-7,13)],'#c7c3ba')
 for(let u=-7;u<=7;u+=1.75)add([...p(u,-13.3),...p(u,13.3)],'#a5a29b',.14)
 for(let v=-12;v<=12;v+=2)add([...p(-7,v),...p(7,v)],'#aba8a0',.14)
}

export function upperLakeTreeClear(x,z){
 if(x< -2081||x> -1998||z< -1447||z> -1390)return false
 const dx=x-upperLakeEntry[0],dz=z-upperLakeEntry[1]
 const u=dx*cos(entryAngle)+dz*sin(entryAngle),v=-dx*sin(entryAngle)+dz*cos(entryAngle)
 if(Math.abs(u)<9&&Math.abs(v)<15.8)return true
 for(let i=2;i<upperApproach.length;i+=2){
  const a=upperApproach[i-2],b=upperApproach[i-1],px=upperApproach[i]-a,pz=upperApproach[i+1]-b
  const t=Math.max(0,Math.min(1,((x-a)*px+(z-b)*pz)/(px*px+pz*pz)))
  if(hypot(x-a-px*t,z-b-pz*t)<7.25)return true
 }
 return false
}

function arch(art,ground){
 const [x,z]=upperLakeEntry
 const at=(u,v,a=entryAngle)=>art.place(u,ground(u,v)-.045,v,a)
 const axis=at(x,z),front=axis.frame(0,0,0,PI/2)
 for(const side of [-1,1]){
  for(const [w,top] of [[11.7,4.76],[15.2,3.58]]){
   const u=w*side,z=w>13?.65:0,[a,,b]=front.world(u,0,z)
   const base=ground(a,b)-ground(x,z),h=top-.49-base
   front.box(u,base+.186,z,1.43,.44,1.41,ivory)
   front.cyl(u,base+.45,z,1.17,.18,ivory)
   front.cyl(u,base+.51+h/2,z,.86,h,ivory)
   for(let j=0;j<14;j++){
    const a=2*PI*j/14
    front.cyl(u+.42*cos(a),base+.54+h/2,z+.42*sin(a),.056,h-.18,'#dfdad1')
   }
   front.cyl(u,top+.018,z,1.19,.25,ivory)
   front.box(u,top+.21,z,1.39,.152,1.34,ivory)
  }
 }
 front.box(0,5.09,0,24.80,.34,.63,ivory)
 front.box(0,5.30,0,25.24,.15,.86,ivory)
 for(const side of [-1,1]){
  const sign=front.frame(0,0,side*.43,side<0?PI:0)
  sign.box(0,4.96,0,9.95,.94,.096,purple)
  sign.sign(0,4.96,.059,9.75,.71,'старое озеро',ivory,purple,true)
 }
 for(const [u,v] of [[-13,6.65],[-13,-6.65],[13,6.75],[13,-6.75]]){
  const [a,,b]=axis.world(u,0,v)
  const f=at(a,b,v>0?.46+PI:.46)
  lakeBench(f)
  const pot=f.frame(-2.01,0,0)
  pot.part('cup',0,.33,0,.73,.62,.73,'#978b7b')
  pot.part('hedge',0,.81,0,.88,.71,.88,'#657b4a')
 }
 for(const [u,v] of [[19,6.85],[-18,6.85]]){
  const [a,,b]=axis.world(u,0,v)
  lakesideLight(at(a,b,-1.13),art,4.15)
 }
 art.level('trees',1080)
 for(const side of [-1,1])for(let i=0;i<5;i++){
  const u=-2067+i*6.4,v=-1432+side*(7.8+.28*(i%2))
  if(onLakeEastRun(u,v,3.8))continue
  const f=at(u,v,i*.7),h=2.7+.23*(i%3)
  f.cyl(0,.30,0,.13,.69,trim)
  for(let j=0;j<5;j++){
   const w=1.19-j*.18
   f.part('spire',0,.95+j*.38,0,w,h*.48,w,j%2?'#527448':'#426440',j*.38)
  }
 }
 art.level('land',1000)
}

const towers=[
 [-21,16,2.1,5.0],[-13,3,2.2,5.5],[1,-.5,2.0,5.3],[13,1,2.3,5.7],
 [20,11,2.6,6.3],[26,22,2.65,6.35],[13,29,2.9,6.2],
 [4,19,2.35,5.4],[-13,23,2.4,5.8],[-1,33,2.8,6.2],
 [13,42,3.1,6.95],[26,40,2.9,6.3],[-13,36,2.55,6.1]
]
// Interlinked wooden stations on the photographed steel support system.
const routes=[
 [[0,1],[1,2],[2,3],[3,4],[4,7],[7,8],[8,0]],
 [[8,9],[9,10],[10,11],[11,5],[5,6],[6,9]],
 [[1,8],[8,12],[12,9],[9,7],[7,2]],
 [[2,3],[3,5],[5,11],[11,10],[10,6],[6,7]],
 [[0,12],[12,10],[10,7],[7,4],[4,2],[2,0]]
]
function ropePark(art,ground){
 const nodes=towers.map(([u,v,floor,upper],i)=>{
  const x=lakeRopePark[0]+u,z=lakeRopePark[1]+v-14,y=ground(x,z)-.06
  const t=art.place(x,y,z),h=upper+1.68,r=i%3===0?1.67:1.26
  t.cyl(0,.15,0,.91,.35,'#9c9890')
  t.cyl(0,h/2,0,.46,h,metal)
  for(const level of [floor,upper]){
   t.cyl(0,level-.12,0,2*r,.20,trim)
   t.cyl(0,level,0,2*r-.06,.085,timber)
   for(let k=0;k<8;k++){
    const a=k*PI/4
    t.rod(0,level-.57,0,r*.91*cos(a),level-.09,r*.91*sin(a),.072,metal)
   }
  }
  return {x,z,y,floor,upper,r}
 })
 for(const [j,route] of routes.entries()){
  for(const [k,[i,l]] of route.entries()){
   const a=nodes[i],b=nodes[l],high=j>=2
   const d=hypot(b.x-a.x,b.z-a.z),ux=(b.x-a.x)/d,uz=(b.z-a.z)/d
   const start=a.y+(high?a.upper:a.floor),end=b.y+(high?b.upper:b.floor)
   const f=art.place(a.x,a.y,a.z,Math.atan2(uz,ux)),step=Math.ceil(d/.92),startX=a.r*.82,endX=d-b.r*.82
   const color=(k+j)%3===0?blue:yellow,web=(k+j)%3===1
   const height=(t)=>start+(end-start)*t-a.y-.31*sin(PI*t)
   for(let n=0;n<=step;n++){
    const t=n/step,x=startX+(endX-startX)*t,y=height(t)
    if(n%2!==0&&(k+j)%4===0){
     f.box(x,y-.07,0,.20,.14,.56,trim)
    }else f.box(x,y-.06,0,web?.50:.33,.11,web?1.04:.75,n%3?timber:'#b48557',0,-.04*cos(n))
    for(const s of [-1,1]){
     const w=s*(web?.54:.4)
     if(n<step){
      const t2=(n+1)/step,x2=startX+(endX-startX)*t2,v=height(t2)
      f.rod(x,y,w,x2,v,w,.029,rope)
      f.rod(x,y+1.13,w,x2,v+1.13,w,.033,color)
      if(web)f.rod(x,y,w,x2,v+1.13,w,.03,yellow)
     }
     if(n%2===0||web)f.rod(x,y,w,x,y+1.13,w,.035,color)
    }
   }
   f.rod(0,start-a.y+1.47,0,d,end-a.y+1.47,0,.028,metal)
  }
 }
 for(const i of [0,5,1]){
  const {x,z,y,floor}=nodes[i],f=art.place(x,y,z,i===0?2.45:.62)
  const steps=Math.ceil(floor/.19),run=steps*.265
  for(let j=0;j<steps;j++)f.box(1.05+(.5+j)*.265,floor*(1-j/steps),0,.278,.13,1.08,timber)
  for(const s of [-1,1]){
   f.rod(1.05,floor+.93,s*.58,1.05+run,.93,s*.58,.07,metal)
   f.rod(1.05,floor-.13,s*.55,1.05+run,-.13,s*.55,.11,metal)
   for(let j=0;j<steps;j+=4){
    const h=floor*(1-j/steps)
    f.rod(1.05+j*.265,h,s*.58,1.05+j*.265,h+.94,s*.58,.049,metal)
   }
  }
 }
 const [x,z]=lakeRopePark, sign=art.place(x-7,ground(x-7,z-2),z-2,-.26)
 for(const u of [-1.23,1.23])sign.box(u,1.01,0,.115,2.16,.115,metal)
 sign.box(0,1.95,0,2.84,.53,.115,trim)
 sign.sign(0,1.95,.064,2.72,.44,'Верёвочный парк',ivory,trim,true)
 for(const [start,end] of [[-1412,-1404],[-1399,-1360]]){
  const n=Math.ceil((end-start)/2.25),x=-2029
  for(let i=0;i<n;i++){
   const a=start+i*(end-start)/n,b=start+(i+1)*(end-start)/n
   const base=ground(x,a),f=art.place(x,base,a)
   f.cyl(0,.66,0,.074,1.34,metal)
   for(const h of [.21,1.12])f.rod(0,h,0,0,ground(x,b)-base+h,b-a,.055,metal)
   for(let j=1;j<=9;j++){
    const z=(b-a)*j/10,y=ground(x,a+z)-base
    f.rod(0,y+.15,z,0,y+1.24,z,.028,metal)
   }
  }
 }
}

function lakeWaterworks(art,ground){
 const masonry='#a6a199',inside='#323d3e',dark='#4c5756'
 for(const [[x,z],a] of [[lakeCulvertIn,1.30],[lakeCulvertOut,-2.36]]){
  const f=art.place(x,ground(x,z),z,a)
  f.box(0,.38,-.55,4.12,1.15,.88,masonry)
  f.box(0,.47,-.085,2.73,.80,.045,inside)
  f.box(0,.96,0,4.2,.26,1.18,'#b3aea2')
  for(const side of [-1,1])f.rod(side*1.68,.46,0,side*2.35,.17,2.02,.37,masonry)
 }
 const [x,z]=lakeWaterIntake,f=art.place(x,ground(x,z)-.26,z,.22)
 f.box(0,.31,0,6,.68,1.67,masonry)
 f.box(0,.7,0,5.85,.15,1.85,'#bdb5a8')
 for(const s of [-1,1])f.box(s*2.45,.42,-.8,.42,1.36,.74,'#9a968d')
 f.box(0,.34,-.863,2.25,.39,.038,inside)
 for(let i=-5;i<=5;i++)f.box(i*.19,.35,-.89,.027,.41,.035,dark)
 for(const u of [-2.64,0,2.64])f.cyl(u,1.09,.66,.055,.86,dark)
 f.rod(-2.64,1.51,.66,2.64,1.51,.66,.053,dark)
}

export function oldLakeEast(art,ground){
 art.level('land',1000)
 arch(art,ground)
 ropePark(art,ground)
 lakeWaterworks(art,ground)
 art.level('land')
}
