import * as T from './three.module.min.js'
import {isChineseCar,yardAssets} from './yard-assets.js?v=3'

export const busTerminal='Автовокзал Кисловодск'
export const fleetYard='Автоколонна № 1721 · Осмотр автопарка'
export const yardView=[657.23,-5132.75,163,.325,.83]
export const showcaseRadius=240
const yardCenter=[655,-5132],columns=13
const showcaseRange=(showcaseRadius+66)**2
export const terminalView=[902,-5256,96,.66,.46]
const angle=.325
const {sin,cos}=Math
const yard=(u,v)=>[yardCenter[0]+cos(angle)*u+sin(angle)*v,yardCenter[1]-sin(angle)*u+cos(angle)*v]
const terminal=(u,v)=>[895+.791*u+.612*v,-5266-.612*u+.791*v]
const local=(x,z)=>[(x-yardCenter[0])*cos(angle)-(z-yardCenter[1])*sin(angle),
 (x-yardCenter[0])*sin(angle)+(z-yardCenter[1])*cos(angle)]

export function showcaseNearby(x,z){
 return (x-yardCenter[0])**2+(z-yardCenter[1])**2<showcaseRange
}

export function insideFleetYard(x,z){
 const [u,v]=local(x,z)
 return Math.abs(u)<32&&Math.abs(v)<57
}

const displayRow=[18,9.45,.9,-7.65,-16.2,-24.75,-33.3,-41.85,-50.4]
const heavyRow=[50,42,34,26]
const displayPriority=id=>isChineseCar(id)?2:yardAssets[id]?1:0
const bayWidth=4.7,heavyBayLength=20.1
const stripeHalfWidth=.055,displayBayHalfLength=3.3,heavyBayHalfWidth=2.1

export function fleetYardMarkings(){
 const markings=[]
 for(const v of displayRow)for(let i=0;i<=columns;i++){
  const u=(i-columns/2)*bayWidth
  markings.push([u-stripeHalfWidth,u+stripeHalfWidth,v-displayBayHalfLength,v+displayBayHalfLength])
 }
 for(const v of heavyRow){
  for(const side of [-1,1]){
   const z=v+side*heavyBayHalfWidth
   markings.push([-1.5*heavyBayLength,1.5*heavyBayLength,z-stripeHalfWidth,z+stripeHalfWidth])
  }
  for(let i=0;i<=3;i++){
   const u=(i-1.5)*heavyBayLength
   markings.push([u-stripeHalfWidth,u+stripeHalfWidth,v-heavyBayHalfWidth,v+heavyBayHalfWidth])
  }
 }
 return markings
}

export function inspectionBays(models){
 const long=[],regular=[]
 for(const model of models)(model[1]>7?long:regular).push(model)
 regular.sort(([a],[b])=>displayPriority(b)-displayPriority(a)||a.localeCompare(b))
 long.sort(([a],[b])=>a.localeCompare(b))
 return [
  ...long.map((model,i)=>{
   const [x,z]=yard((i%3-1)*heavyBayLength,heavyRow[Math.floor(i/3)])
   return {x,z,model,showcase:true,inspection:true,parked:true,yaw:angle+Math.PI/2}
  }),
  ...regular.map((model,i)=>{
   const row=Math.floor(i/columns)
   const [x,z]=yard((i%columns-(columns-1)/2)*bayWidth,displayRow[row])
   return {x,z,model,showcase:true,inspection:true,parked:true,yaw:angle+(row%2)*Math.PI}
  })
 ]
}

export function terminalBays(model){
 return [-64,-55,-46].map(u=>{
  const [x,z]=terminal(u,21)
  return {x,z,model,yaw:-.91,parked:true,inspection:true}
 })
}

export function terminalWalks(map,ground){
 const routes=[
  [[-31,5.6],[30,5.6]], [[-30,9.6],[29,9.6]],
  [[-30,7.6],[-39,11],[-44,14],[-64,14]],
  [[-38,10],[-51,12],[-66,12]], [[-38,15],[-55,16],[-67,15]]
 ]
 return {...map,p:[...map.p,...routes.map(points=>[3.4,'',points.flatMap(([u,v])=>terminal(u,v)),{terminal:true,spacing:5.7,ground}])]}
}

export function busDistrict(scene,art,height){
 const ground=(x,z)=>{
  const u=Math.floor(x/20)*20,v=Math.floor(z/20)*20,a=(x-u)/20,b=(z-v)/20
  const p=height(u+20,v),q=height(u,v+20)
  return .05+(a+b<=1?height(u,v)*(1-a-b)+p*a+q*b:height(u+20,v+20)*(a+b-1)+p*(1-b)+q*(1-a))
 }
 function paving(name,point,rectangles,color,lift=.075){
  const positions=[],indices=[]
  for(const [u0,u1,v0,v1] of rectangles){
   const start=positions.length/3,n=Math.ceil((u1-u0)/2),m=Math.ceil((v1-v0)/2)
   for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
    const [x,z]=point(u0+(u1-u0)*i/n,v0+(v1-v0)*j/m)
    positions.push(x,ground(x,z)+lift,z)
    if(i<n&&j<m){
     const k=start+j*(n+1)+i
     indices.push(k,k+n+1,k+1,k+1,k+n+1,k+n+2)
    }
   }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  geo.setIndex(indices);geo.computeVertexNormals()
  const mesh=new T.Mesh(geo,new T.MeshLambertMaterial({color,polygonOffset:true,polygonOffsetFactor:-1}))
  mesh.name=name;mesh.receiveShadow=true;scene.add(mesh)
 }
 paving('Автоколонна · асфальт',yard,[[-31.8,31.8,-56.8,56.8]],0x70716c)
 paving('Разметка парковки',yard,fleetYardMarkings(),0xe4dfc8,.094)
 paving('Автовокзал · посадочная площадка',terminal,[[-69,-28,1.7,28]],0x83817b)
 paving('Автовокзал · входная площадка',terminal,[[-32,31,1.6,10.2]],0xb49980,.115)
 paving('Автовокзал · подъезд и двор',terminal,[[-30,29,10.15,20],[-52,-28,27.85,58]],0x777670)
 paving('Автоколонна · подъезд между корпусами',yard,[[-51,-31.75,19,34],[-47,43,56.75,64]],0x77756d)
 paving('Автовокзал · край перрона',terminal,[[-68,-34,12.2,12.38]],0xe5dcb8,.11)
 const altitude=(x,z)=>height(x,z)
 const [tx,tz]=terminal(0,0)
 const front=art.place(tx,altitude(tx,tz),tz,-.658)
 art.level('public',700)
 art.identify(busTerminal)
 const metal='#a8aba7',plinth='#3b3d3a',concrete='#b6ac95',glass='#475b58',frame='#805d42'
 front.box(0,.46,.3,77,1.12,.55,plinth)
 front.box(0,3.12,.31,77,4.24,.52,concrete)
 front.box(0,7.5,.34,77,4.54,.52,metal)
 front.box(0,9.83,.32,77.45,.23,.82,'#666965')
 for(let i=-75;i<=75;i++)front.box(i*.508,7.55,.607,.035,4.34,.07,'#92958e')
 for(const [left,right,y,h,spacing] of [[-35,-13,5.35,1.03,2.01],[0,26,5.92,1.72,2.2],[29,36,5.35,1.0,1.7],
  [0,26,2.7,3.8,1.84],[-35,-15,2.3,.64,2.01]]){
  front.box((left+right)/2,y,.63,right-left,h+.16,.13,y<4?frame:'#d0cec0')
  for(let u=left+.13;u<right-.2;u+=spacing){
   const w=Math.min(right-u-.09,spacing-.13)
   front.box(u+w/2,y,.72,w,h-.09,.073,glass,0,0,2)
  }
  if(h>2)front.box((left+right)/2,y+.38,.78,right-left,.12,.09,frame)
 }
 for(const u of [-9.4,-7.8])front.box(u,1.65,.62,1.4,2.46,.17,frame)
 for(let step=0;step<3;step++)front.box(-8.6,.07+.1*step,3.02-.46*step,5.4,.16+.18*step,.65,'#bbb4a2')
 front.box(-8.6,3.08,2.02,7.4,.24,3.38,'#e0dfd0')
 for(const u of [-12.03,-5.18])front.rod(u,.08,3.53,u,2.99,3.53,.095,'#b6b4a6')
 const [px,pz]=terminal(-31,5.3)
 const tower=art.place(px,altitude(px,pz),pz,-.658)
 tower.box(0,1.64,0,.66,3.4,.55,'#686c66')
 tower.box(0,6.27,0,1.32,6.46,.36,'#d1c9ab')
 for(const [i,letter] of [...'АВТОВОКЗАЛ'].entries())tower.sign(0,9.05-i*.603,.193,1.19,.62,letter,'#a52d27','#d1c9ab',true)
 const [sx,sz]=terminal(-53,8.5)
 const shelter=art.place(sx,altitude(sx,sz),sz,-.658)
 shelter.box(0,3.02,0,27.5,.29,4.7,'#a0a39d')
 for(const u of [-13,-6.5,0,6.5,13])shelter.box(u,1.44,-1.64,.17,2.87,.2,'#4d5350')
 for(const u of [-11,-4.5,2,8.5]){
  shelter.box(u,.44,-1.15,2.9,.14,.39,'#82634e')
  shelter.box(u,.71,-1.38,2.9,.43,.09,'#82634e')
 }
 for(const [i,u] of [-11,-4.5,2,8.5].entries())shelter.sign(u,2.67,2.44,1.5,.32,String(i+1),'#faf7e7','#395563')
 art.identify(null)
 art.level('land',700)
 for(const u of [-27,-24,18,21,25]){
  const [bx,bz]=terminal(u,3.05),seat=art.place(bx,ground(bx,bz)+.115,bz,-.658)
  seat.box(0,.46,0,2.35,.11,.46,'#85674f')
  seat.seat(0,.515,.025)
  seat.box(0,.73,-.21,2.35,.38,.09,'#85674f')
  for(const x of [-.87,.87])seat.box(x,.21,0,.12,.43,.33,'#555b57')
 }
 const [ox,oz]=yard(-40,50)
 const office=art.place(ox,altitude(ox,oz),oz,Math.PI/2-angle)
 office.box(0,1.9,0,5.2,.25,1.65,'#365575')
 office.box(0,.97,-.72,1.9,1.91,.12,'#425656')
 office.box(0,.15,.25,5.16,.34,2.01,'#9f9b8a')
 const [ax,az]=yard(-20,56.4),entry=art.place(ax,altitude(ax,az),az,-angle)
 entry.box(0,2.32,0,7.2,.74,.15,'#354b54')
 entry.sign(0,2.32,.082,7.02,.65,'АВТОКОЛОННА № 1721','#fff9e6','#354b54')
 for(const x of [-3.34,3.34])entry.box(x,1.05,0,.11,2.1,.15,'#5d6767')
 art.level('land')
}

export function prepareBusDistrict(city){
 // The surveyed tile has a blue pitched roof at the office and a low hall behind it.
 for(const [id,h,levels] of [[1782,6.7,2],[2569,7.4,1],[2783,9.75,1]]){
  city.b[id][1]=h
  city.b[id][2]=levels
 }
}
