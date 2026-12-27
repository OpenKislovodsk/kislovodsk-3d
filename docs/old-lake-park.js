import {lakeScience,lakeWorkout,lakeCourts,solarCourt} from './old-lake-plan.js?v=3'
import {lakeBench,lakesideLight,lakePlayFort,ringClimber,swing,battleshipPanel,
 noughtsPanel,scienceInstruments,scienceTower,solarPlay,workoutRig,tennisTable,beachNet,goal} from './old-lake-equipment.js?v=1'

const {sin,cos,hypot,PI}=Math
const wood='#a9784c',dark='#4d5550',cream='#efebe2',slate='#6d6879'

export function oldLakePark(art,ground){
 art.level('land',1000)
 const at=(x,z,a=0)=>art.place(x,ground(x,z)-.025,z,a)
 lakePlayFort(at(-2346,-1660,.32))
 lakePlayFort(at(-2347,-1578,.43),true)
 ringClimber(at(-2345,-1553,-.56))
 solarPlay(at,...solarCourt)
 swing(at(-2354,-1443,.34),3)

 const [sx,sz]=lakeScience
 battleshipPanel(at(sx-4.1,sz,-.18))
 noughtsPanel(at(sx+1,sz-3,-.17))
 scienceInstruments(at(sx,sz+4))
 scienceTower(at(sx-3,sz-6,-1.39))
 scienceTerrace(at(sx+7.7,sz-.1,PI/2))
 // Ground trampoline and timber stepping trail beside the family cove.
 for(const [x,z,r] of [[-2349,-1440,1.3],[-2355,-1437,1.08]]){
  const f=at(x,z)
  f.cyl(0,.085,0,2*r,.15,'#bb794d')
  f.cyl(0,.167,0,2*r-.24,.024,'#3b4546')
 }
 for(let i=0;i<8;i++){
  const f=at(-2355+i*.86,-1488+.98*sin(i*.61))
  f.cyl(0,.15+i%3*.065,0,.49,.33+i%3*.13,wood)
 }
 workoutRig(at(lakeWorkout[0],lakeWorkout[1]-.4,.13))
 tennisTable(at(-2352,-1389,.13))
 tennisTable(at(-2351,-1385,.13))
 for(const [x,z] of [[-2361,-1579],[-2359,-1534],[-2360,-1504],[-2360,-1431],[-2361,-1419],
  [-2362,-1388],[-2367,-1341],[-2367,-1297],[-2358,-1250]]){
  lakeBench(at(x,z,.58*PI))
 }
 for(const [x,z] of [[-2336,-1690],[-2362,-1621],[-2335,-1603],[-2338,-1560],[-2341,-1513],
  [-2340,-1471],[-2343,-1437],[-2345,-1407],[-2344,-1371],[-2340,-1320],[-2346,-1276]]){
  lakesideLight(at(x,z,PI),art)
 }

 // White low colonnade around the heart mosaic, leaving the central axis open.
 for(const side of [-1,1]){
  for(const x of [-2389,-2385,-2377,-2373]){
   const z=-1461+side*(8.4-Math.abs(x+2381)*.32),f=at(x,z)
   f.cyl(0,.13,0,.57,.27,cream)
   f.cyl(0,.92,0,.34,1.57,cream)
   f.cyl(0,1.7,0,.46,.14,cream)
  }
  lakeBench(at(-2381,-1461+side*7.9,side<0?PI:0))
 }
 const threshold=at(-2418,-1462,PI/2)
 const parkingSign=at(-2472,-1470,-1.34)
 parkingSign.cyl(0,1.22,0,.072,2.52,dark)
 parkingSign.box(0,2.19,0,.64,.64,.073,'#315990')
 parkingSign.sign(0,2.19,.039,.56,.54,'P',cream,'#315990',true)
 for(const x of [-4.6,4.6]){
  threshold.cyl(x,.18,0,.85,.39,cream)
  threshold.cyl(x,1.64,0,.55,2.87,cream)
  threshold.cyl(x,3.04,0,.83,.21,cream)
 }
 threshold.box(0,3.19,0,9.82,.26,.56,cream)
 threshold.box(0,3.57,0,5.64,.52,.13,slate)
 for(const s of [-1,1]){
  const f=threshold.frame(0,0,s*.075,s>0?0:PI)
  f.sign(0,3.57,0,5.45,.42,'Старое озеро',cream,slate,true)
 }
 // Circular colonnade shown at the northern cross-path.
 const circle=[]
 for(let i=0;i<16;i++){
  const a=i*PI/8,x=-2372+7.7*cos(a),z=-1614+7.7*sin(a),f=at(x,z)
  circle.push([x,ground(x,z)+3.17,z])
  if(i%4===0)continue
  f.cyl(0,.17,0,.54,.35,cream)
  f.cyl(0,1.64,0,.335,3.01,cream)
  f.cyl(0,3.05,0,.49,.21,cream)
 }
 for(let i=0;i<circle.length;i++){
  const [x,y,z]=circle[i],[u,v,w]=circle[(i+1)%circle.length]
  at(x,z).rod(0,y-ground(x,z),0,u-x,v-ground(x,z),w-z,.235,cream)
 }

 for(const [x,z,w,h,kind] of lakeCourts){
  if(kind==='sand'){
   beachNet(at(x,z-.6))
  }else{
   for(const s of [-1,1]){
    const end=z+s*(h/2-2.25)
    if(kind==='small')goal(at(x,end,s<0?PI:0))
    else basket(at(x,end,s<0?PI:0))
   }
  }
  fenceCourt(at,ground,x,z,w,h,kind==='sand'?1.16:2.9)
 }
 kiosk(at(-2334,-1621,.04),'Парус',4.4,'#744a43')
 kiosk(at(-2336,-1477,.04),'Дай Дог',3.3,'#9b6152')
 kiosk(at(-2336,-1377,.04),'Хычыны',3.2,'#825844')
 art.level('land')
}

function scienceTerrace(f){
 const rail='#b6b9b6'
 f.box(0,-.061,-1.35,9.1,1.3,2.7,'#866347')
 f.box(0,.598,-1.35,9.1,.07,2.7,'#789590')
 for(let i=0;i<60;i++){
  const x=(i-29.5)*.15
  f.box(x,.271,.012,.102,.63,.057,i%3===0?'#ab794d':wood)
 }
 for(let i=0;i<=6;i++)f.cyl((i-3)*1.5,1.095,0,.048,1.03,rail)
 for(const y of [.82,1.07,1.32,1.6])f.rod(-4.52,y,0,4.52,y,0,y===1.6?.052:.025,rail)
}

function basket(f){
 f.rod(0,0,.39,0,2.55,.39,.135,dark)
 f.rod(0,2.55,.39,0,3.26,-.77,.109,dark)
 f.box(0,3.32,-.8,1.72,.97,.072,cream)
 f.box(0,3.18,-.846,.57,.35,.019,'#a97751')
 f.box(0,3.18,-.861,.51,.29,.02,cream)
 for(let i=0;i<16;i++){
  const a=i*PI/8,b=(i+1)*PI/8
  f.rod(.225*cos(a),3.02,-1.1+.225*sin(a),.225*cos(b),3.02,-1.1+.225*sin(b),.025,'#ac5933')
  if(i%2===0)f.rod(.225*cos(a),3.01,-1.1+.225*sin(a),.137*cos(b),2.72,-1.1+.137*sin(b),.014,cream)
 }
}

function fenceCourt(at,ground,x,z,w,h,top){
 const west=x-w/2,east=x+w/2,north=z-h/2,south=z+h/2
 const sides=[[west,north,east,north],[east,north,east,south],[east,south,west,south],
  [west,south,west,z+1],[west,z-1,west,north]]
 for(const [ax,az,bx,bz] of sides){
  const len=hypot(bx-ax,bz-az),n=Math.ceil(len/2.5),f=at(ax,az),base=ground(ax,az)-.025
  let previous
  for(let j=0;j<=n;j++){
   const t=j/n,a=(bx-ax)*t,b=(bz-az)*t
   const y=ground(ax+a,az+b)-base
   f.cyl(a,y+top/2,b,.062,top+.15,dark)
   if(previous)for(const level of [.24,top*.55,top]){
    f.rod(previous[0],previous[1]+level,previous[2],a,y+level,b,.036,dark)
   }
   previous=[a,y,b]
  }
 }
}

function kiosk(f,name,w,color){
 const trim='#dcc9ad'
 f.box(0,1.32,0,w,2.68,2.72,color)
 f.box(0,2.73,0,w+.34,.23,3.01,'#534947')
 f.box(0,1.59,1.372,w*.64,.87,.031,'#393c3b')
 f.box(0,1.17,1.56,w*.71,.091,.47,trim)
 for(let x=-w/2+.24;x<w/2-.06;x+=.29){
  f.box(x,.65,1.378,.12,1.13,.061,trim)
 }
 f.sign(0,2.23,1.377,w*.82,.42,name,cream,color,true)
}
