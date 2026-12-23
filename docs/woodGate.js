// The gate is set back from the bend. Keep both access lanes open.
export function woodBays(r){
 return [710,713.6,717.2].map(x=>[x,1445,Math.PI,0,'hillside'])
}
export function paintWoodGate(c,r,real,fine){
 c.save()
 c.beginPath()
 for(const [x,z] of [[700,1424],[710,1414],[716,1422],[725,1433],[736,1443],[731,1450.7],[706,1449.7],[699,1449],[693,1445],[692,1426],[695,1420],[700,1424]])c.lineTo(x,z)
 c.fillStyle=real?'#99948d':'#a49f96'
 c.fill()
 c.restore()
}
export function woodGate(art,height,r,p,b){
 const cream='#dfcda3',stone='#aa9e86',green='#254533',white='#f5eee1',glass='#405664'
 const {atan2,hypot,ceil}=Math
 function pier(x,z,gate=false){
  const {box,part}=art.place(x,height(x,z),z)
  const w=gate?.62:.36,h=gate?2.72:2.24
  box(0,h/2-.15,0,w,h+.3,w,cream)
  box(0,.06,0,w+.09,.48,w+.09,stone)
  box(0,h,0,w+.14,.15,w+.14,white)
  part('pyr',0,h+.15,0,w+.1,.18,w+.1,stone)
 }
 function run(x,z,u,v){
  const dx=u-x,dz=v-z,len=hypot(dx,dz),n=ceil(len/4.1),w=len/n,a=atan2(dz,dx)
  for(let i=0;i<n;i++){
   const X=x+i*dx/n,Z=z+i*dz/n,Y=height(X,Z)
   art.level('land',500)
   if(i||x!==706.6)pier(X,Z)
   const {rod,box}=art.place(X,Y,Z,a)
   const rise=height(X+dx/n,Z+dz/n)-Y
   for(const h of [.23,1.7,1.95])rod(0,h,0,w,h+rise,0,.068,green)
   art.level('land',215)
   const bars=ceil(w/.23)
   for(let j=1;j<bars;j++)box(w*j/bars,1.09+rise*j/bars,0,.04,1.92,.04,green)
  }
 }
 // Surveyed road vertices are offset to the uphill verge.
 const path=r[483][2],points=[[706.6,1449.974],[731,1451],[747,1453]]
 for(const x of [756,912,943,983,999]){
  let i=2
  while(path[i]<x)i+=2
  const m=(path[i+1]-path[i-1])/(path[i]-path[i-2])
  points.push([x,path[i+1]+(x-path[i])*m+5.9*hypot(1,m)])
 }
 for(let i=1;i<points.length;i++)run(...points[i-1],...points[i])
 art.level('land',500)
 pier(...points.at(-1))
 // Open white leaves run alongside the driveway.
 for(const x of [697.7,706.6]){
  const z=1449.1+(x-702)*.19
  pier(x,z,true)
  const {box,rod}=art.place(x,height(x,z),z,.1)
  for(const y of [.42,2.13])rod(0,y,0,0,y+.48,3.96,.115,white)
  for(let i=1;i<=20;i++)box(0,1.28+i*.024,i*.198,.05,1.93,.05,white)
  rod(0,.42,0,0,2.61,3.96,.07,white)
 }
 const {box,part}=art.place(694.9,height(694.9,1448.2),1448.2,.17)
 box(0,1.23,0,3.4,3.36,3,cream)
 box(0,.03,0,3.51,.92,3.12,stone)
 box(0,2.92,0,3.98,.16,3.58,white)
 part('pyr',0,3.36,0,4,.8,3.6,green)
 for(const u of [-1,0,1])box(u,1.78,-1.52,.9,1.21,.08,glass)
 box(1.72,1.78,-.6,.08,1.21,1.16,glass)
 box(1.73,1.2,.72,.08,2.35,1,green)
 box(1.78,1.78,.72,.05,.94,.78,glass)
 box(1.95,.06,.72,.66,.29,1.24,stone)
}
