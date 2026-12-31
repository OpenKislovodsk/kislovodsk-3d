import * as T from './three.module.min.js'

// Масштаб портала Октябрьских ванн. По длине стрелок узнаём их среди деталей.
export const bathsScale=.82

const zone='Europe/Moscow'
const dateTime=new Intl.DateTimeFormat('ru-RU',{
 timeZone:zone,year:'numeric',month:'2-digit',day:'numeric',
 hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'
})
const monthName=new Intl.DateTimeFormat('ru-RU',{timeZone:zone,month:'long'})

export function moscowTime(now){
 const parts=Object.fromEntries(dateTime.formatToParts(now).map(p=>[p.type,p.value]))
 const minutes=Number(parts.minute)+Number(parts.second)/60
 return {
  day:parts.day,month:monthName.format(now).toUpperCase(),year:parts.year,
  hourAngle:(parts.hour%12+minutes/60)*Math.PI/6,
  minuteAngle:minutes*Math.PI/30
 }
}

// The GLB and the procedural station both use studio.rod for the eight hands.
// Keep their pivots, colours and batch visibility, rotating in each face's local plane.
export function stationHands(scene,name,bathsName){
 const hands=[],matrix=new T.Matrix4(),scale=new T.Vector3()
 for(const mesh of scene.children){
  const labels=mesh.userData.labels
  if(!labels||mesh.geometry?.type!=='BoxGeometry')continue
  labels.forEach((label,i)=>{
   // Every dial starts with both hands along its own local +X.
   if(bathsName&&label===bathsName){
    mesh.getMatrixAt(i,matrix)
    scale.setFromMatrixScale(matrix)
    const minute=Math.abs(scale.x-1.905*bathsScale)<.001
    if(!minute&&Math.abs(scale.x-1.395*bathsScale)>.001)return
    if(Math.abs(scale.y-(minute ? .105 : .17)*bathsScale)>.001)return
    const radius=(scale.x-.015*bathsScale)/2
    const pivot=new T.Vector3().setFromMatrixPosition(matrix)
    const right=new T.Vector3().setFromMatrixColumn(matrix,0).normalize(),up=new T.Vector3(0,1,0)
    pivot.addScaledVector(right,-radius)
    const normal=right.clone().cross(up)
    hands.push({mesh,i,radius,minute,scale:scale.clone(),face:new T.Matrix4().makeBasis(right,up,normal).setPosition(pivot)})
    return
   }
   if(label!==name)return
   mesh.getMatrixAt(i,matrix)
   const centre=new T.Vector3().setFromMatrixPosition(matrix)
   if(Math.abs(Math.hypot(centre.x-87,centre.z+146)-3.36)>.03)return
   scale.setFromMatrixScale(matrix)
   const minute=Math.abs(scale.y-.08)<.001
   if(!minute&&Math.abs(scale.y-.086)>.001)return
   const radius=(scale.x-.015)/2
   if(Math.abs(radius-(minute?Math.hypot(.64,.36):Math.hypot(.38,.29))/2)>.001)return
   const pivot=centre.addScaledVector(new T.Vector3().setFromMatrixColumn(matrix,0).normalize(),-radius)
   // An original rod pointing left has a reversed normal. Both hands
   // must use the same outward-facing basis, regardless of their old pose.
   const normal=new T.Vector3(pivot.x-87,0,pivot.z+146).normalize()
   const right=new T.Vector3(normal.z,0,-normal.x)
   hands.push({mesh,i,radius,minute,scale:scale.clone(),face:new T.Matrix4().makeBasis(right,new T.Vector3(0,1,0),normal).setPosition(pivot)})
  })
 }
 return hands
}

export function cityClocks(hands,calendar){
 const transform=new T.Matrix4(),shift=new T.Matrix4()
 const meshes=new Set(hands.map(h=>h.mesh))
 let second
 return (now=Date.now())=>{
  const tick=Math.floor(now/1000)
  if(tick===second)return
  second=tick
  const time=moscowTime(now)
  calendar(time)
  for(const mesh of meshes)mesh.instanceMatrix.clearUpdateRanges()
  for(const {mesh,i,radius,minute,scale,face} of hands){
   const angle=minute?time.minuteAngle:time.hourAngle
   transform.makeRotationZ(Math.PI/2-angle).multiply(shift.makeTranslation(radius,0,0)).scale(scale).premultiply(face)
   mesh.setMatrixAt(i,transform)
   mesh.instanceMatrix.addUpdateRange(i*16,16)
  }
  for(const mesh of meshes)mesh.instanceMatrix.needsUpdate=true
 }
}
