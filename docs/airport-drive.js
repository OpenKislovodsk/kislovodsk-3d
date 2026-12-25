import {cars} from './garage.js?v=379'
import {airportYaw,rentalPlaces,returnPlaces,returnWalk,returnYaw,airportGuide} from './airport.js?v=1'
import {guidedBus} from './walk.js?v=381'
import {distance,t,language} from './language.js?v=2'

const labels=new Map([
 ['Сесть за руль',['Drive','上车驾驶','Direksiyona geç']],
 ['До автовокзала',['Bus station','距汽车站','Otogara kalan']],
 ['Ехать по маршруту',['Follow route','沿路线行驶','Rotayı izle']],
 ['Пауза',['Pause','暂停','Duraklat']],
 ['Выйти из машины',['Get out','下车','Araçtan in']],
 ['Автовокзал · Кисловодск',['Kislovodsk bus station','基斯洛沃茨克汽车站','Kislovodsk otogarı']]
])
function caption(text){
 return labels.get(text)?.[{en:0,zh:1,tr:2}[language]]??text
}

export function airportDrive(garage,parking,nearCars,view,travel,stop){
 const panel=document.querySelector('#airportDrive')
 const title=panel.querySelector('strong'),action=panel.querySelector('button'),exit=panel.lastElementChild
 const slots=rentalPlaces.map(([x,z],i)=>{
  const car=cars[i]
  return {x,z,car,slot:i,yaw:airportYaw,model:[car.file,...car.spec.slice(1)],inspection:true,parked:true}
 })
 parking.fillInspection(slots.map(car=>({...car,rental:car})))
 const returned=new Set()
 let trip,selected,loading=false
 const nearby=(car,{X,Z})=>Math.hypot(X-car.x,Z-car.z)<6.2
 async function pick(car){
  if(!car||car.taken||loading||!nearby(car,view()))return
  loading=true
  try{
   if(!await garage.select(car.car))return
   if(view().mode!=='walk'||!nearby(car,view()))return
   const bay=returnPlaces.findIndex((_,i)=>freeBay(i,view()))
   if(bay<0)return
   const guide=airportGuide(car.slot,bay)
   trip={car,guide,starting:true}
   car.taken=true
   await travel('niva')
   if(view().mode!=='niva')cancel()
  }finally{loading=false}
 }
 function cancel(){
  if(trip)trip.car.taken=false
  trip=selected=null
  panel.hidden=true
 }
 function freeBay(i,v){
  const [x,z]=returnPlaces[i]
  return !returned.has(i)&&!parking.topAt(x,z,v.ground(x,z),v.terrain,()=>false,nearCars.parkedFootprint)
 }
 function start(){
  if(!trip?.starting)return
  trip.starting=false
  const {guide,car}=trip
  const pose=guidedBus(guide,0,car.car.length)
  return {...pose,guide}
 }
 function park(){
  if(!trip)return
  const {car,guide}=trip
  if(!guide.finished)return
  const [x,z]=returnPlaces[guide.bay]
  returned.add(guide.bay)
  parking.fillInspection([{x,z,yaw:returnYaw,model:car.model,parked:true,inspection:true}])
  trip=selected=null
  const [X,Z]=returnWalk(guide.bay)
  travel('walk',{X,Z,yaw:returnYaw})
 }
 function update(dt){
  const v=view()
  if(v.mode!=='walk'&&!trip&&panel.hidden)return
  let text='',button='',canExit=false
  if(v.mode==='walk'){
   if(!selected||selected.taken||!nearby(selected,v)){
    selected=slots.filter(c=>!c.taken&&nearby(c,v)).sort((a,b)=>Math.hypot(v.X-a.x,v.Z-a.z)-Math.hypot(v.X-b.x,v.Z-b.z))[0]
   }
   if(selected){
    text=t(selected.car.label)
    button=caption('Сесть за руль')
   }
  }else if(trip&&v.mode==='niva'){
   const guide=trip.guide
   if(guide.manual&&guide.finished&&Math.hypot(v.X-returnPlaces[guide.bay][0],v.Z-returnPlaces[guide.bay][1])>=1.35)guide.finished=false
   if(guide.finished){
    text=caption('Автовокзал · Кисловодск')
    canExit=true
   }else if(!guide.manual){
    const remaining=guide.route.len-guide.along
    text=caption('До автовокзала')+' · '+distance(remaining<1000?Math.round(remaining):Math.round(remaining/100)/10,remaining<1000?'м':'км')
    button=caption(guide.auto?'Пауза':'Ехать по маршруту')
    if(guide.auto&&dt>0&&!document.hidden)v.drive(dt)
   }else if(v.speed<2){
    const bay=returnPlaces.findIndex(([x,z],i)=>Math.hypot(v.X-x,v.Z-z)<1.35&&freeBay(i,v))
    if(bay>=0){
     guide.bay=bay
     guide.finished=true
     text=caption('Автовокзал · Кисловодск')
     canExit=true
    }
   }
  }
  panel.hidden=!text
  if(!text)return
  if(title.textContent!==text)title.textContent=text
  action.hidden=!button
  if(action.textContent!==button)action.textContent=button
  exit.hidden=!canExit
 }
 action.onclick=()=>{
  if(!trip){pick(selected);return}
  stop()
  trip.guide.auto=!trip.guide.auto
 }
 exit.textContent=caption('Выйти из машины')
 exit.onclick=park
 return {update,start,cancel,pick,stop(){if(trip)trip.guide.auto=false},get trip(){return trip}}
}
