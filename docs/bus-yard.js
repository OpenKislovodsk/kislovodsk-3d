import {yardPaving} from './yard-paving.js?v=1'
import {isChineseCar,yardAssets} from './yard-assets.js?v=3'

export {busTerminal,terminalBays,terminalView,terminalWalks} from './bus-terminal.js?v=2125'
export const fleetYard='Автоколонна № 1721 · Осмотр автопарка'
export const yardView=[657.23,-5132.75,163,.325,.83]
export const showcaseRadius=240
const yardCenter=[655,-5132],columns=13
const showcaseRange=(showcaseRadius+66)**2
const angle=.325
const {sin,cos}=Math
const yard=(u,v)=>[yardCenter[0]+cos(angle)*u+sin(angle)*v,yardCenter[1]-sin(angle)*u+cos(angle)*v]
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
const entranceOrder=['GAZ-66','niva','GAZ-24','Ikarus-280']
function displayPriority(id){
 const index=entranceOrder.indexOf(id)
 if(index>=0)return entranceOrder.length+2-index
 return isChineseCar(id)?2:yardAssets[id]?1:0
}
const displayOrder=([a],[b])=>displayPriority(b)-displayPriority(a)||a.localeCompare(b)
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
 regular.sort(displayOrder)
 long.sort(displayOrder)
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

export function busDistrict(scene,art,height){
 const paving=yardPaving(scene,height)
 paving('Автоколонна · асфальт',yard,[[-31.8,31.8,-56.8,56.8]],0x70716c)
 paving('Разметка парковки',yard,fleetYardMarkings(),0xe4dfc8,.094)
 paving('Автоколонна · подъезд между корпусами',yard,[[-51,-31.75,19,34],[-47,43,56.75,64]],0x77756d)
 art.level('land',700)
 const [ox,oz]=yard(-40,50)
 const office=art.place(ox,height(ox,oz),oz,Math.PI/2-angle)
 office.box(0,1.9,0,5.2,.25,1.65,'#365575')
 office.box(0,.97,-.72,1.9,1.91,.12,'#425656')
 office.box(0,.15,.25,5.16,.34,2.01,'#9f9b8a')
 const [ax,az]=yard(-20,56.4),entry=art.place(ax,height(ax,az),az,-angle)
 entry.box(0,2.32,0,7.2,.74,.15,'#354b54')
 entry.sign(0,2.32,.082,7.02,.65,'АВТОКОЛОННА № 1721','#fff9e6','#354b54')
 for(const x of [-3.34,3.34])entry.box(x,1.05,0,.11,2.1,.15,'#5d6767')
 art.level('land')
}

export function prepareBusDistrict(city){
 // The surveyed tile has a blue pitched roof at the office and a low hall behind it.
 for(const [id,h,levels] of [[1782,6.7,2],[2569,7.4,1]]){
  city.b[id][1]=h
  city.b[id][2]=levels
 }
}
