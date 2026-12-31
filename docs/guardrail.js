// Steel crash barrier: posts, a two-wave beam, reflectors and lowered ends.
// The caller supplies the edge of the carriageway as [x,y,z] points in map
// metres. `side` is the direction from the beam to the traffic, left (1) or
// right (-1) of the direction of travel.
const {hypot,atan2,ceil}=Math
const steel='#b9bec1',groove='#8b9397',post='#747d82',red='#d0402f',white='#f4f1e6'

export function guardrail(art,points,side=1,{ends=true,spacing=2}={}){
 let index=0
 for(let i=1;i<points.length;i++){
  const [x,y,z]=points[i-1],[u,v,w]=points[i]
  const length=hypot(u-x,w-z)
  if(length<.05)continue
  const f=art.place(x,y,z,atan2(w-z,u-x)),rise=v-y
  const face=side*.1
  // The dark valley between the two waves reads as a folded profile.
  f.rod(0,.77,face,length,.77+rise,face,.115,steel)
  f.rod(0,.56,face,length,.56+rise,face,.115,steel)
  f.rod(0,.665,face*.72,length,.665+rise,face*.72,.13,groove)
  const count=ceil(length/spacing)
  for(let k=0;k<count;k++){
   const s=length*k/count,h=rise*k/count
   f.box(s,.34+h,0,.11,.98,.14,post)
   if(index++%3===0)f.box(s,.9+h,face,.05,.1,.12,index%2?red:white,0,0,.35)
  }
  if(!ends)continue
  // The beam dips into the ground before the first post and after the last.
  if(i===1)for(const h of [.56,.77])f.rod(-2.2,.06,0,0,h,face,.11,steel)
  if(i===points.length-1)for(const h of [.56,.77])f.rod(length,h+rise,face,length+2.2,.06+rise,0,.11,steel)
 }
}
