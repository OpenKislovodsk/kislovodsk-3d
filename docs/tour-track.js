import {inMap} from './jily.js?v=35'

const maxXML=4*1024*1024
const maxPoints=50000
const maxLength=3500
const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_'

// Use the same local projection as the diagnostic GPS readout.
function coordinate(point,attr){
 const raw=point.getAttribute(attr)?.trim()
 if(!raw||!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw))throw Error('invalid')
 return Number(raw)
}

export function parseTrack(xml){
 if(typeof xml!=='string')throw Error('invalid')
 if(xml.length>maxXML||new TextEncoder().encode(xml).length>maxXML)throw Error('tooLarge')
 if(/<!DOCTYPE|<!ENTITY|<\?xml-stylesheet/i.test(xml))throw Error('invalid')
 const doc=new DOMParser().parseFromString(xml,'application/xml')
 const root=doc.documentElement
 if(root?.localName!=='gpx'||doc.getElementsByTagNameNS('*','parsererror').length)throw Error('invalid')
 const children=(p,name)=>Array.from(p.children).filter(el=>el.localName===name&&el.namespaceURI===root.namespaceURI)
 const tracks=children(root,'trk'),routes=children(root,'rte')
 if(tracks.length+routes.length>1)throw Error('multiple')
 if(!tracks.length&&!routes.length)throw Error('invalid')
 const segments=tracks.length?children(tracks[0],'trkseg'):routes
 if(segments.length>1)throw Error('multiple')
 if(!segments.length)throw Error('invalid')
 const nodes=children(segments[0],tracks.length?'trkpt':'rtept')
 if(nodes.length>maxPoints)throw Error('tooLarge')
 const points=nodes.map(node=>{
  const lat=coordinate(node,'lat'),lon=coordinate(node,'lon')
  return [(lon-42.72)*80340,(43.9-lat)*111120]
 })
 return fit(points).points
}

// Two signed metre deltas per point, encoded in five-bit groups. The
// remaining bit marks continuation; the alphabet excludes the tour separators.
function writeDelta(delta){
 let value=delta<0?-2*delta-1:2*delta
 let encoded=''
 while(value>=32){
  encoded+=alphabet[32+value%32]
  value=Math.floor(value/32)
 }
 return encoded+alphabet[value]
}

function pack(points){
 let data='',x=0,z=0
 for(const [u,v] of points){
  data+=writeDelta(u-x)+writeDelta(v-z)
  if(data.length>maxLength)return null
  x=u;z=v
 }
 return data
}

function simplify(points,tolerance){
 const last=points.length-1
 const keep=new Set([0,last]),stack=[[0,last]]
 // Bound the work on noisy or deliberately adversarial sequences.
 let budget=points.length*64
 while(stack.length){
  const [a,b]=stack.pop()
  const [x,z]=points[a],dx=points[b][0]-x,dz=points[b][1]-z
  const span=dx*dx+dz*dz
  let furthest=tolerance*tolerance,split=-1
  budget-=b-a
  if(budget<0)throw Error('tooComplex')
  for(let i=a+1;i<b;i++){
   const px=points[i][0]-x,pz=points[i][1]-z
   const t=span?Math.max(0,Math.min(1,(px*dx+pz*dz)/span)):0
   const distance=(px-t*dx)**2+(pz-t*dz)**2
   if(distance>furthest){furthest=distance;split=i}
  }
  if(split<0)continue
  keep.add(split)
  if(keep.size>maxLength/2)return null
  stack.push([a,split],[split,b])
 }
 return points.filter((_,i)=>keep.has(i))
}

// A sparsely sampled track can have valid endpoints on opposite sides of
// an uncovered valley. Bound traversal even for a hostile, looping input.
function coveredLength(points){
 let total=0
 for(let i=1;i<points.length;i++){
  const [x,z]=points[i-1],dx=points[i][0]-x,dz=points[i][1]-z
  const span=Math.hypot(dx,dz)
  total+=span
  if(total>10000000)throw Error('tooComplex')
  const steps=Math.ceil(span/100)
  for(let j=1;j<steps;j++){
   if(!inMap(x+dx*j/steps,z+dz*j/steps))return 0
  }
 }
 return total
}

function fit(input){
 if(!Array.isArray(input)||input.length<2)throw Error('invalid')
 if(input.length>maxPoints)throw Error('tooLarge')
 const points=[]
 for(const point of input){
  if(!Array.isArray(point)||!Number.isFinite(point[0])||!Number.isFinite(point[1]))throw Error('invalid')
  const x=Math.round(point[0]),z=Math.round(point[1])
  if(!inMap(x,z))throw Error('outside')
  const last=points.at(-1)
  if(!last||last[0]!==x||last[1]!==z)points.push([x,z])
 }
 if(points.length<2)throw Error('invalid')
 const original=coveredLength(points)
 if(!original)throw Error('outside')
 const direct=pack(points)
 if(direct)return {points,data:direct}
 // Preserve the original if it fits. Otherwise bound both the lateral
 // deviation and the loss of distance on tight switchbacks and loops.
 for(const tolerance of [1,2,4,8,12]){
  const reduced=simplify(points,tolerance)
  if(!reduced)continue
  const data=pack(reduced)
  if(data&&coveredLength(reduced)>=original*.98)return {points:reduced,data}
 }
 throw Error('tooComplex')
}

export function encodeTrack(points){
 return fit(points).data
}

export function decodeTrack(data){
 if(typeof data!=='string'||data.length<4||data.length>maxLength||!/^[A-Za-z0-9_-]+$/.test(data))return null
 let offset=0,x=0,z=0
 const points=[]
 function readDelta(){
  let value=0
  for(let shift=0;shift<=15;shift+=5){
   const digit=alphabet.indexOf(data[offset++])
   if(digit<0)return NaN
   value+=(digit%32)*2**shift
   if(digit<32){
    if(!digit&&shift)return NaN
    return value%2?-(value+1)/2:value/2
   }
  }
  return NaN
 }
 while(offset<data.length){
  const u=x+readDelta(),v=z+readDelta()
  if(!inMap(u,v)||points.length&&u===x&&v===z)return null
  points.push([u,v])
  x=u;z=v
 }
 if(points.length<2)return null
 try{return coveredLength(points)?points:null}
 catch{return null}
}
