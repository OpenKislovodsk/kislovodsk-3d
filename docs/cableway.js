import * as T from './three.module.min.js'

// https://kispark.ru/about/news/23789/ — two cabins, about eight minutes.
// Both the carriers and the suspension lines use the same sagging spans.
const stations=[[1379,228,7],[1719,216,34],[2250,198,48],[2744,182,32],[3084,178,6]]
const ride=480,stop=40
export function cableway(scene,studio,height){
 const spans=[]
 let distance=0
 for(const [i,[x,z,h]] of stations.entries()){
  const y=height(x,z)
  if(i>0&&i<stations.length-1){
   const tower=studio.place(x,y,z)
   for(const side of [-1,1]){
    for(const u of [-3,3])tower.rod(u,0,side*3,0,h,side,.44,'#56605e')
    for(let j=0;j<h-4;j+=4){
     const u=j%8?2:-2
     tower.rod(u,j,side*2,-u,j+4,side*2,.21,'#56605e')
    }
   }
   tower.box(0,h,0,1,.76,9,'#56605e')
  }
  if(!i)continue
  const [a,b,k]=stations[i-1],start=height(a,b)+k
  const span={a,b,start,dx:x-a,dz:z-b,dy:y+h-start,length:Math.hypot(x-a,z-b,y+h-start),offset:distance}
  spans.push(span)
  distance+=span.length
 }
 function point({a,b,start,dx,dz,dy},u,side){
  return [a+dx*u,start+dy*u-Math.sin(u*Math.PI)*7,b+dz*u+3*side]
 }
 studio.level('public',2700)
 const cables=studio.place(0,0,0)
 for(const span of spans)for(const side of [-1,1]){
  for(let j=0;j<24;j++)cables.rod(...point(span,j/24,side),...point(span,(j+1)/24,side),.14,'#32383a')
 }
 const block=new T.BoxGeometry(1,1,1),materials=new Map()
 function cabin(color){
  const group=new T.Group()
  group.name='Канатная дорога'
  function box(x,y,z,w,h,d,tint){
   if(!materials.has(tint))materials.set(tint,new T.MeshLambertMaterial({color:tint}))
   const part=new T.Mesh(block,materials.get(tint))
   part.position.set(x,y,z);part.scale.set(w,h,d)
   group.add(part)
  }
  box(0,-.1,0,2.8,.22,.36,'#343838')
  box(0,-1,0,.22,2,.19,'#343838')
  box(0,-3.32,0,5.66,2.85,2.72,color)
  box(0,-3,0,5.75,1.42,2.8,'#263d49')
  box(0,-1.88,0,5.82,.23,2.87,'#d9d8cd')
  box(0,-4.73,0,5.64,.2,2.72,'#343838')
  for(let i=-2;i<=2;i++)box(i*1.04,-3,0,.1,1.46,2.84,color)
  for(const x of [-2.86,2.86])box(x,-3,0,.07,1.45,.12,color)
  scene.add(group)
  return group
 }
 const cars=[cabin('#ebad22'),cabin('#c73527')]
 return (seconds,visible=true)=>{
  const phase=(seconds+ride*.26)%(2*(ride+stop))
  const progress=Math.min(1,Math.max(0,Math.min(phase,2*ride+stop-phase)/ride))
  for(let i=0;i<2;i++){
   const car=cars[i]
   car.visible=visible
   if(!visible)continue
   const s=distance*(i?1-progress:progress)
   const span=spans.find(g=>g.offset+g.length>=s)??spans.at(-1)
   car.position.set(...point(span,(s-span.offset)/span.length,i?-1:1))
   car.rotation.y=-Math.atan2(span.dz,span.dx)
  }
 }
}
