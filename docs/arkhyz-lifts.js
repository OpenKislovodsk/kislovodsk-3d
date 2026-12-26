import {resortLifts} from './resort-data.js?v=4'

// The two consecutive spans of Northern Lights share the intermediate
// station. Viewpoint elevations are read from the same terrain as the cabins.
const stations=[
 ['Млечный путь','milky-way',8,5,'#326aa3','Романтик','Южный склон'],
 ['Северное сияние','aurora',10,5,'#485d9a','Романтик','Северный склон'],
 ['Союз','soyuz',10,5,'#be472e','Северный склон','Пик Смирнова'],
 ['Орбита','orbit',8,5,'#397697','Южный склон','Верхняя станция'],
 ['Лунный экспресс','lunar',6,4.5,'#1b7894','Лунная поляна','Южный склон'],
 ['Зелёная планета','planet',4,4,'#3e7950','Лунная поляна','Южный склон']
]
export function arkhyzLines(height){
 const lines=stations.map(([title,id,capacity,speed,color,base,top],i)=>{
  const segments=resortLifts.filter(([name])=>name===title)
  const [x,z]=segments[0][2][0],[u,v]=segments.at(-1)[2].at(-1)
  const length=Math.hypot(u-x,v-z),angle=Math.atan2(v-z,u-x)
  const line={id:'arkhyz-'+id,region:'arkhyz',title,capacity,speed,color,i,kind:segments[0][1],
   x,z,length,angle,dx:Math.cos(angle),dz:Math.sin(angle)}
  line.ends=[0,1].map(end=>{
   const a=end?u:x,b=end?v:z
   return {x:a,z:b,level:Math.round(height(a,b)+880),line,end,
    direction:end?-1:1,angle:angle+end*Math.PI,name:end?top:base}
  })
  return line
 })
 for(const [a,b] of [[0,3],[1,2]]){
  lines[a].ends[1].next=lines[b].ends[0]
  lines[b].ends[0].next=lines[a].ends[1]
 }
 return lines
}

export function arkhyzStops(places,atlas,add){
 for(const [title,id,,,,base,top] of stations){
  const parts=resortLifts.filter(([name])=>name===title)
  const key='arkhyz-lift-'+id
  const alias='Архыз канатная дорога '+title+' '+base+' '+top
  const coords=[parts[0][2][0],parts.at(-1)[2].at(-1)]
  for(const [i,point] of coords.entries()){
   const code=key+(i?'-top':'')
   const name='Архыз · '+title+(i?' · Верхняя станция':'')
   add(code,name,point,160,alias,(i?top:base)+' · '+Math.round(point[2])+' м')
   const rec=atlas?.keys.get(code)
   if(rec){rec.p=.46;rec.a=-1.57}
  }
 }
}
