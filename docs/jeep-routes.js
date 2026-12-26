import {mountainRoutes} from './jily.js?v=35'
import {lookout} from './gum-road.js?v=2'
import {decodeTrack,encodeTrack} from './tour-track.js?v=1'

const roads=new Map(mountainRoutes.map(r=>[r.prefix.slice(0,-1),r]))
const throughMara=[['gum',0,lookout,[0,1208,2301,6524]],['mara',0,4599,[1428,3444,4253,4599]]]
const choices={
 bermamyt:[['bermamyt',0,2132,[0,144,1114,1402,1999,2132]]],
 jily:[['jily',0,4774,[0,246,978,1274,2844,4088,4431,4774]]],
 honey:[['honey',0,2325,[0,598,1411,1980,2325]]],
 gum:[['gum',0,7137,[0,1208,2301,3900,5057,6524,7137]]],
 mara:[['gum',0,lookout,[0,1208,2301,5057,6524]],['mara',0,1428,[408,1428]]],
 teberda:[...throughMara,['dombay',0,4274,[1230,3094,4274]]],
 dombay:[...throughMara,
  ['dombay',0,6447,[1230,3094,4274,4372,5264,5755,6447]]],
 arkhyz:[['mara',4595,4599,[4599]],['arkhyz',0,10074,[3063,4074,6391,8809,9358,10074]]],
 khasaut:[['khasaut',0,2242,[0,590,1607,2169,2242]]],
 lab:[['lab',0,2734,[0,1111,1555,2399,2734]]]
}
export const presets=Object.keys(choices)
export function itinerary(id,custom){
 const points=[],stops=[],lengths=[]
 if(id==='gpx'){
  if(!custom)return null
  points.push(...custom)
 }else{
  if(!Object.hasOwn(choices,id))return null
  for(const [road,start,finish,indices] of choices[id]){
   const segment=roads.get(road),base=points.length
   const backwards=road==='mara'&&start===4595
   const axis=segment.points.slice(start,finish+1)
   points.push(...(backwards?axis.reverse():axis))
   for(const index of indices){
    const record=segment.stops.find(s=>s[0]===index)
    if(record)stops.push({index:base+(backwards?finish-index:index-start),name:record[1],code:segment.prefix+index})
   }
  }
 }
 let length=0
 for(let i=0;i<points.length;i++){
  if(i)length+=Math.hypot(points[i][0]-points[i-1][0],points[i][1]-points[i-1][1])
  lengths.push(length)
 }
 if(!length)return null
 if(id==='gpx'){
  const count=Math.min(points.length-1,Math.max(1,Math.ceil(length/5000)),15)
  let index=0
  for(let i=0;i<=count;i++){
   while(index<points.length-1&&lengths[index]<length*i/count)index++
   if(index!==stops.at(-1)?.index)stops.push({index})
  }
 }
 for(const stop of stops)stop.distance=lengths[stop.index]
 return {id,points,stops,lengths,length}
}

export function selection(route,indices){
 if(!route||indices.length<2||indices.length>32)return null
 if(indices.some((x,i)=>!Number.isInteger(x)||x<0||x>=route.stops.length||i>0&&x<=indices[i-1]))return null
 const stops=indices.map(i=>route.stops[i])
 const start=stops[0].distance,end=stops.at(-1).distance
 if(start>=end)return null
 return {route,stops,indices,start,end}
}

export function tourLink(tour){
 const {route,indices}=tour
 const data=route.id==='gpx'?encodeTrack(route.points):''
 return [route.id,indices.join('-'),data].join('.')
}

export function readTour(value){
 if(typeof value!=='string'||value.length>3800)return null
 const [id,list,data,extra]=value.split('.')
 if(extra!=null||!/^\d{1,2}(?:-\d{1,2}){1,31}$/.test(list))return null
 if((id==='gpx')!==!!data)return null
 const custom=id==='gpx'?decodeTrack(data):null
 if(id==='gpx'&&!custom)return null
 return selection(itinerary(id,custom),list.split('-').map(Number))
}

export function position(route,distance){
 const {lengths,points}=route
 let lo=0,hi=lengths.length-1
 const target=Math.max(0,Math.min(route.length,distance))
 while(hi-lo>1){
  const mid=(hi+lo)>>1
  if(lengths[mid]<target)lo=mid
  else hi=mid
 }
 const a=points[lo],b=points[hi]
 const f=(target-lengths[lo])/(lengths[hi]-lengths[lo]||1)
 return [a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f]
}
