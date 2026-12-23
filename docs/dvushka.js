// Lower fitness trail. Its two branches meet just south of the pink walls.
// The outer park access is a short parking apron ending at the barrier.
import {parallel} from './parkLane.js?v=2'
const ids=[1075,3130,2723,80]
export const fitnessLane=id=>ids.includes(id)
export function prepareFitness({r},b){
 for(const i of ids)r[i][0]=4.2
 const cafe=b[15490]
 if(cafe[5][0]===569&&cafe[5][1]===235)cafe[5]=[567.7,236.5,563.7,243.5,574.7,251.5,578.7,245.5,567.7,236.5]
}
function branches(r){
 const north=r[1075][2].slice(0,-4)
 north.push(572.5,235.65)
 // Reverse coordinate pairs as a unit.
 function reversePath(a){
  const out=[]
  for(let i=a.length-4;i>=0;i-=2)out.push(a[i],a[i+1])
  return out
 }
 return [north,[...r[80][2],...reversePath(r[2723][2]),...r[3130][2].slice(2)]]
}
export function fitnessWalks(map){
 const r=map.r.slice(),p=map.p.slice()
 for(const i of ids)r[i]=[0,'',r[i][2]]
 for(const a of branches(r))p.push([2.65,'',parallel(a,.68)])
 return {...map,r,p}
}
export function gateBays(){
 const bays=[]
 for(const side of [-1,1])for(let j=0;j<3;j++){
  const s=side<0?10.4:6.7,z=s+3.1*j
  bays.push([563+z*.206+side*6.05,212+z*.979-side*1.27,1.778,2,'hillside'])
 }
 return bays
}
export function addFitness(add,r){
 const asphalt='#68686a'
 add([548,212,563,208,577,210,578,221,577,232,574,237,570,240,563,234,552,232],asphalt)
 add([568,235,581,246,594,252],'#b29a81',5.6)
 // Worn pine-needle floor and the gap between the two entrance boards.
 add([583,386,606,371,628,377,624,386,607,397,594,412,578,402],'#846246')
 add([610,401,602,393,593,387,583,395,583,404],'#ad8259',2.9)
 add([607,397,615,384,623,378],'#ae815c',1.9)
 const lines=branches(r)
 for(const [w,c] of [[4.88,'#8d775e'],[4.52,'#b8aa92'],[4.2,asphalt]])for(const a of lines)add(a,c,w)
 for(const a of lines)add(parallel(a,-.83),'#f3eedd',.112)
 // Yellow cross-hatching just outside the barrier.
 const corners=[[567,231],[572.5,235.65],[575.45,232.14],[569.95,227.49]]
 const at=(u,v)=>[567+u*5.5+v*2.95,231+u*4.65-v*3.51]
 function mark(a,b){add([...a,...b],'#e0b249',.108)}
 for(let i=0;i<4;i++)mark(corners[i],corners[(i+1)%4])
 for(let i=-3;i<=3;i++){
  const s=i/4,l=Math.max(0,-s),h=Math.min(1,1-s)
  mark(at(l,l+s),at(h,h+s))
  mark(at(l,1-l-s),at(h,1-h-s))
 }
}
// Keep the grassy clearing on the uphill side and the forecourt open.
export function meadow(x,z){
 // Keep unrelated crowns out of the overhead ropes.
 if(x>579&&x<627&&z>372&&z<412&&x+z<1009)return true
 if(x>548&&x<580&&z>209&&z<237)return true
 if(x>640&&x<827&&z>462&&z<Math.min(549,1239-x*.96))return true
 return x>1056&&x<1110&&z>412&&z<Math.min(486,1530-x)
}
export function trailFurniture(art,height,r){
 art.level('lamps',455)
 const a=branches(r)[1]
 let distance=14
 for(let i=0;i+3<a.length;i+=2){
  const dx=a[i+2]-a[i],dz=a[i+3]-a[i+1],len=Math.hypot(dx,dz)
  for(;distance<len;distance+=32){
   const x=a[i]+(distance*dx+dz*2.73)/len,z=a[i+1]+(distance*dz-dx*2.73)/len
   if(x<640&&z<438||Math.hypot(x-656,z-563)<5||Math.hypot(x-588,z-529)<5||Math.hypot(x-898,z-422)<5)continue
   const o=art.place(x,height(x,z),z)
   o.cyl(0,.28,0,.2,.85,'#424642')
   o.cyl(0,1.97,0,.105,3.65,'#4c514f')
   o.part('cup',0,3.76,0,.36,.21,.36,'#303535')
   o.part('orb',0,4.02,0,.43,.46,.43,'#fff1d2',0,0,2)
  }
  distance-=len
 }
 art.level('land')
}
