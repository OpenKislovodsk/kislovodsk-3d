import * as T from './three.module.min.js'
import {lifts} from './elbrus-sites.js?v=2'

const steel='#45545d',glass='#2e4654',red='#b73628',roof='#e6e5df'
const stations={
 'Эльбрус-1':['АЗАУ · 2350 М','КРУГОЗОР · 3000 М'],
 'Эльбрус-2':['КРУГОЗОР · 3000 М','МИР · 3500 М'],
 'Эльбрус-3':['МИР · 3500 М','ГАРАБАШИ · 3847 М']
}

function terminal(art,ground,[x,z],angle,title,kind){
 const chair=kind==='chair_lift',tram=kind==='cable_car'
 const width=chair?11:tram?26:22,depth=chair?9:16
 const y=ground(x,z)+.28
 const f=art.place(x,y,z,angle)
 const under=Math.min(...[-width/2,width/2].flatMap(a=>[-depth/2,depth/2].map(b=>{
  const [u,,v]=f.world(a,0,b)
  return ground(u,v)
 })))
 f.box(0,(under-y-.6)/2,0,width,y-under+.6,depth,'#999892')
 f.box(0,6.8,0,width+.75,.42,depth+.85,roof)
 f.box(0,6.28,0,width+.58,.69,depth+.6,tram?'#668095':red)
 for(const side of [-1,1]){
  f.box(0,5.85,side*depth*.5,width,.13,.14,'#fff0bf',0,0,2)
  for(let i=0;i<=5;i++){
   const u=width*(i/5-.5)
   f.box(u,3,side*depth*.46,.31,6,.31,steel)
   if(!chair&&i<5)f.box(u+width*.1,3.4,side*depth*.46,width*.2-.32,3.4,.16,glass,0,0,2)
  }
  f.box(0,1,side*depth*.46,width,2,.36,roof)
  f.box(0,.02,side*3.6,width,.04,.16,'#e7b342')
  if(title&&!tram)f.frame(0,6.32,side*(depth/2+.32),side===1?0:Math.PI)
   .sign(0,0,0,width*.72,.82,title,'#fff',red,true)
 }
 f.box(0,5.62,0,width*.8,.55,5.6,steel)
 f.box(0,1.5,0,width*.67,3,1.3,'#adb0ae')
 for(const side of [-1,1]){
  f.box(side*width*.49,5.66,0,.32,.44,depth,steel)
  for(const u of [-1,1])f.box(side*width*.48,3,u*depth*.4,.42,6,.42,steel)
 }
}

// The survey includes short points inside the stations. Retain the two
// outer terminals, but leave those interior points out of the tower line.
export function liftSpans(points,ground,kind){
 const start=points[0],end=points.at(-1)
 const span=Math.hypot(end[0]-start[0],end[1]-start[1])
 const angle=Math.atan2(end[1]-start[1],end[0]-start[0])
 const c=Math.cos(angle),s=Math.sin(angle)
 const poles=[{s:0,y:ground(...start)+5.65}]
 for(const [x,z] of points.slice(1,-1)){
  const distance=(x-start[0])*c+(z-start[1])*s
  if(distance-poles.at(-1).s<18||span-distance<18)continue
  poles.push({s:distance,y:ground(start[0]+distance*c,start[1]+distance*s)+12})
 }
 poles.push({s:span,y:ground(...end)+5.65})
 const side=kind==='chair_lift'?1.85:kind==='cable_car'?3.5:2.65
 function at(distance,dir=0){
  const v=dir*side
  return [start[0]+distance*c-v*s,start[1]+distance*s+v*c]
 }
 // Interpolate missing intermediate supports on steep terrain. A long
 // unsampled span would otherwise lift both towers far above a ridge.
 for(let i=poles.length-1;i>0;i--){
  const a=poles[i-1],b=poles[i]
  const n=Math.ceil((b.s-a.s)/90)
  for(let j=n-1;j>0;j--){
   const d=a.s+(b.s-a.s)*j/n
   poles.splice(i,0,{s:d,y:ground(...at(d))+12})
  }
 }
 const sag=(a,b,t)=>4*t*(1-t)*Math.min(kind==='cable_car'?17:4,(b.s-a.s)*.013)
 for(let i=1;i<poles.length;i++){
  const a=poles[i-1],b=poles[i]
  const n=Math.ceil((b.s-a.s)/5)
  let raise=0
  for(let j=1;j<n;j++){
   const f=j/n,d=a.s+(b.s-a.s)*f
   const clearance=5+Math.min(1,Math.min(d,span-d)/24)*(kind==='cable_car'?5:3)
   const y=Math.max(ground(...at(d,-1)),ground(...at(d,1)))
   const gap=y+clearance+sag(a,b,f)-a.y*(1-f)-b.y*f
   const weight=i===1?f:i===poles.length-1?1-f:1
   raise=Math.max(raise,gap/weight)
  }
  if(i>1)a.y+=raise
  if(i<poles.length-1)b.y+=raise
 }
 function cable(distance){
  let i=1
  while(i<poles.length-1&&poles[i].s<distance)i++
  const a=poles[i-1],b=poles[i],f=(distance-a.s)/(b.s-a.s)
  return a.y+(b.y-a.y)*f-sag(a,b,f)
 }
 return {poles,at,cable,span,angle,side}
}

function carriages(group,line,kind){
 const {span,at,cable,angle}=line
 const tram=kind==='cable_car',chair=kind==='chair_lift'
 const n=tram?1:Math.ceil(span/(chair?62:102))
 const speed=tram?6:chair?1.8:5
 const parts=[]
 const add=(y,w,h,d,color,x=0)=>parts.push({x,y,w,h,d,color})
 add(-.52,.13,1.04,.13,steel)
 if(chair){
  add(-2.39,.62,.14,2.08,steel)
  add(-2.02,.13,.82,2.08,'#456782',-.28)
  add(-1.9,.13,.09,2.12,'#a9aaa4',.33)
 }else{
  const w=tram?4.3:2.1,d=tram?3.4:2.12
  add(-1.14,w,.24,d,tram?red:roof)
  add(-2.09,w-.18,1.66,d-.15,glass)
  add(-3.18,w,.62,d,red)
  add(-3.52,w-.1,.12,d-.1,steel)
  add(-1.66,.08,.82,d,roof,w*.33)
  add(-2.86,w+.02,.08,d+.02,roof)
 }
 const mesh=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshLambertMaterial(),2*n*parts.length)
 mesh.name=chair?'Кресла · Чегет':tram?'Маятниковая дорога · Эльбрус':'Гондолы · Эльбрус'
 mesh.frustumCulled=false
 mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
 const obj=new T.Object3D(),color=new T.Color()
 for(let i=0;i<mesh.count;i++)mesh.setColorAt(i,color.set(parts[i%parts.length].color))
 group.add(mesh)
 return time=>{
  let index=0
  for(const dir of [-1,1])for(let i=0;i<n;i++){
   const phase=(i/n+time*speed/span)%1
   const t=tram?1-Math.abs(1-phase*2):phase
   const distance=span*(dir===1?t:1-t)
   const [x,z]=at(distance,dir),y=cable(distance)
   obj.rotation.y=-angle+(dir===1?0:Math.PI)
   for(const part of parts){
    obj.position.set(x+Math.cos(angle)*part.x*dir,y+part.y,z+Math.sin(angle)*part.x*dir)
    obj.scale.set(part.w,part.h,part.d)
    obj.updateMatrix()
    mesh.setMatrixAt(index++,obj.matrix)
   }
  }
  mesh.instanceMatrix.needsUpdate=true
 }
}

export function cableways(group,art,ground){
 const animate=[]
 for(const [name,kind,points] of lifts){
  const line=liftSpans(points,ground,kind)
  const {angle,poles,cable,at,side}=line
  art.level('public',2900)
  art.identify(name||'Канатная дорога')
  terminal(art,ground,points[0],angle,stations[name]?.[0],kind)
  terminal(art,ground,points.at(-1),angle,stations[name]?.[1],kind)
  art.level('land',4500)
  const root=art.place(points[0][0],0,points[0][1],angle)
  for(const {s,y} of poles.slice(1,-1)){
   const base=ground(...at(s))
   root.cyl(s,(base+y)/2,0,.84,y-base,steel)
   root.cyl(s,base+.42,0,1.7,.85,'#9f9f9a')
   root.box(s,y-.38,0,.64,.49,side*2+.98,steel)
   for(const sign of [-1,1]){
    root.rod(s,y-2,0,s,y-.42,sign*side,.16,steel)
    root.box(s,y-.16,sign*side,3.33,.31,.38,'#202b33')
   }
  }
  for(let i=1;i<poles.length;i++){
   const a=poles[i-1],b=poles[i],n=Math.ceil((b.s-a.s)/24)
   let x=a.s,y=a.y
   for(let j=1;j<=n;j++){
    const u=a.s+(b.s-a.s)*j/n,v=cable(u)
    for(const s of [-side,side])root.rod(x,y,s,u,v,s,.085,'#252b2f')
    x=u;y=v
   }
  }
  animate.push(carriages(group,line,kind))
 }
 art.identify(null)
 return time=>animate.forEach(fn=>fn(time))
}
