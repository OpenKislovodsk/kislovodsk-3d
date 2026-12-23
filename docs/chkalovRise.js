// Northbound on Chkalova, southbound on Kuibysheva. Keep traffic splines
// and the crossing at the school fixed when widening the shoulders.
const {PI,hypot,atan2}=Math
function point(r,id,n,d=0){
 const a=r[id][2],s=id===2275?1:-1
 let i=0
 while(i+4<a.length&&-a[i+3]*s<n*s)i+=2
 const dx=a[i+2]-a[i],dz=a[i+3]-a[i+1],l=hypot(dx,dz)
 return [a[i]+(-n-a[i+1])*dx/dz-d*dz/l,-n+d*dx/l,atan2(dz,dx)]
}
function trace(r,id,start,end,d){
 const a=[]
 for(let n=start;n<=end;n++)a.push(...point(r,id,n,d).slice(0,2))
 return a
}
export function riseBays(r){
 const out=[]
 for(const n of [469,476,483,490,497,516,523,547,554,561,568]){
  const [x,z,t]=point(r,2275,n,4.51)
  out.push([x,z,PI/2-t,0,'hillside'])
 }
 for(const n of [791,798,805,812]){
  const [x,z,t]=point(r,1485,n,-4.64)
  out.push([x,z,-PI/2-t,0,'hillside'])
 }
 return out
}
export function risePaths({r,p}){
 // Apply before the scene filters out the closed footpath by the station.
 const east=p[688][2],west=p[796][2]
 east.splice(0,10,-358,-735,-361.8,-747,-371.5,-773,-381.7,-798,-393.1,-821)
 west.splice(west.indexOf(-365),10,...trace(r,1485,711,793,5.85))
 const right=p[961][2]
 right.splice(right.indexOf(-483),right.lastIndexOf(-447)-right.indexOf(-483),
  ...trace(r,2275,449,456,4.45),...trace(r,2275,463,586,6.72))
}
export function riseWalks(map){
 const r=map.r.slice(),p=map.p.slice()
 // Replace the automatic street-edge walks that cross the parked cars.
 for(const id of [2275,1485])r[id]=[r[id][0],'',r[id][2]]
 p.push([1.8,'',trace(r,2275,345,507,-4.45)],[1.8,'',trace(r,2275,612,811,-4.45)])
 // Retain the original footways south of this survey.
 for(const d of [-4.29,4.29])p.push([1.6,'',trace(r,2275,193,345,d)])
 return {...map,r,p}
}
export function riseSurface(c,r,real){
 const road=real?'#606267':'#878b90',tile=real?'#b6a28f':'#dfc6ae'
 c.save();c.lineCap='round';c.lineJoin='round'
 function line(a,w,col){
  c.beginPath()
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.setLineDash([]);c.lineWidth=w;c.strokeStyle=col;c.stroke()
 }
 for(const [id,start,end,w] of [[2275,345,817,6.6],[1485,711,818,9.4]]){
  const a=trace(r,id,start,end,0)
  c.lineCap='butt'
  for(const [extra,col] of [[4.04,tile],[.63,'#7a766b'],[.41,'#ccc8ba']])line(a,w+extra,col)
  c.lineCap='round'
  line(a,w,road)
 }
 line(trace(r,2275,433,452,-6.79),6.45,real?'#a79c86':'#c9b99f')
 line(trace(r,2275,579,600,5.38),3.72,tile)
 // Move the curb outside the parking bay, with a gap at the crossing.
 const a=[...trace(r,2275,453,456,4.45),...trace(r,2275,462,588,6.72),...trace(r,2275,594,598,4.45)]
 line(a,1.99,tile)
 for(const [id,lo,hi,d] of [[2275,462,573,4.36],[1485,786,816,-4.6]]){
  const strip=trace(r,id,lo,hi,d)
  line(strip,2.89,'#c8c2b2')
  line(strip,2.52,road)
 }
 c.restore()
}
export function riseSigns(art,h,r){
 const white='#faf9ec',red='#c5322c',blue='#215798',iron='#495153'
 const at=(x,z,t)=>art.place(x,h(x,z),z,t)
 function post([x,z,t],reverse=false){
  const p=at(x,z,t+(reverse?-PI/2:PI/2))
  p.cyl(0,1.51,0,.078,3.16,iron)
  return p
 }
 function circle(p,y,fill){
  for(const [size,color,z] of [[.79,red,.07],[.65,fill,.106]])p.part('cyl',0,y,z,size,.051,size,color,0,0,0,PI/2)
 }
 function restriction(p){
  circle(p,2.8,blue)
  for(const s of [-1,1])p.rod(-.24,2.8-.24*s,.16,.24,2.8+.24*s,.16,.075,red)
 }
 art.level('land',460)
 const speed=post(point(r,2275,392,3.83))
 circle(speed,2.62,white)
 speed.sign(0,2.62,.147,.44,.33,'40','#222222',white,true)
 const kids=post(point(r,2275,441,3.88))
 kids.box(0,2.68,.07,1.13,1.13,.08,'#d1e536')
 for(let i=0;i<18;i++){
  const w=.055*(18-i),y=2.23+i*.05
  kids.box(0,y,.14,w,.055,.04,red)
  if(i>1&&i<14)kids.box(0,y,.175,w-.185,.055,.04,white)
 }
 for(const x of [-.11,.1]){
  const o=kids.frame(x,2.5,.21)
  o.part('orb',.04,.18,0,.09,.09,.054,iron)
  o.rod(0,0,0,.03,.13,0,.066,iron)
  for(const s of [-1,1]){
   o.rod(0,.01,0,s*.095,-.12,0,.038,iron)
   o.rod(.02,.09,0,s*.087,.07+.04*s,0,.032,iron)
  }
 }
 for(const n of [632,696])restriction(post(point(r,2275,n,3.78)))
 const priority=post(point(r,1485,806,-6.1),true)
 for(const [size,col,z] of [[.72,white,.047],[.56,'#f0b12e',.09]])priority.box(0,2.68,z,size,size,.05,col,0,PI/4)
 const yieldPost=post([-344.9,-709,-PI/2])
 for(let i=0;i<16;i++){
  const y=2.28+i*.05,w=(i+1)*.055
  yieldPost.box(0,y,.051,w,.055,.04,red)
  if(i>3&&i<14)yieldPost.box(0,y,.089,w-.2,.055,.04,white)
 }
}
