// Желябова, восточная часть. Габариты по панорамам приблизительные.
// Keep the fences behind the pavement and leave gaps at the mapped entries.
export function zhEast(art,height,r,p,b){
 const {atan2,ceil,hypot,sin,PI}=Math
 const axis=r[7][2],iron='#343a38',sand='#c59d71',cream='#e1c7a1',green='#25604d'
 function at(x,d){
  let j=0
  while(axis[j+2]<x)j+=2
  const slope=(axis[j+3]-axis[j+1])/(axis[j+2]-axis[j])
  const z=axis[j+1]+(x-axis[j])*slope+d*hypot(1,slope)
  return art.place(x,height(x,z),z,Math.atan(slope))
 }
 art.level('land',480)
 function fence(start,end,d,color,h,rail,pilaster){
  const n=ceil((end-start)/3.2),w=(end-start)/n,l=w*1.026
  for(let i=0;i<n;i++){
   const f=at(start+(i+.5)*w,d)
   f.box(0,h/2-.32,0,l,h+.64,.39,color)
   f.box(0,h+.04,0,l,.1,.46,pilaster||'#9b7856')
   if(rail){
    for(const y of [.25,1.3])f.box(0,h+y,0,l,.06,.068,iron)
    for(let k=-5;k<=5;k++)f.box(k*l/11,h+.81,0,.034,1.54,.038,iron)
   }
   if(i%2&&!rail)continue
   const top=h+(rail?1.67:.17),width=pilaster?.56:.1
   const q=at(start+i*w,d)
   q.box(0,top/2-.12,0,width,top+.24,width,pilaster||iron)
   if(pilaster)q.box(0,top+.05,0,.68,.13,.68,cream)
  }
 }
 fence(246,284,-12.7,sand,.56,true,sand)
 fence(294,346,-12.7,sand,.56,true,sand)
 fence(465,478,-16.5,'#665752',.28,true)
 fence(482,495,-16.5,'#665752',.28,true)
 fence(520,555,-16.15,'#955a48',1.38,false,'#9f6a51')
 fence(246,255,11.87,'#a36554',2.03,false,'#ab7962')
 fence(264,332,11.87,'#a36554',2.03,false,'#ab7962')
 fence(519,609,17.3,'#c39750',.79,true)
 fence(620,653,18.8,'#c39750',.79,true)
 for(const x of [526,548,570,592,604,627,648]){
  const f=at(x,x>620?18.17:16.53)
  f.cyl(0,1.8,0,.114,4.1,iron)
  f.cyl(0,.4,0,.26,1,iron)
  for(const i of [-1,0,1]){
   f.rod(0,3.11,0,.51*i,3.72,0,.064,iron)
   f.part('orb',.51*i,i?3.87:4.14,0,.42,.42,.42,'#fff8df',0,0,2)
  }
 }
 // Scalloped metal panels on stone, with a taller pair of gate leaves.
 for(let j=0;j<6;j++){
  const f=at(637.5+3.28*j,-16.8),door=j===2||j===3
  f.box(-1.63,.98,0,.52,3.36,.54,cream)
  f.box(-1.63,2.73,0,.7,.15,.68,green)
  if(!door)f.box(0,.42,0,3.39,2.1,.38,sand)
  for(let k=-6;k<=6;k++){
   const h=(door?2.68:2.41)+.4*sin(PI*(k+6)/12),y=door?0:1.47
   f.box(k*.22,(y+h)*.5,0,.222,h-y,.12,green)
   f.box(k*.22,(y+h)*.5,.068,.024,h-y,.027,'#376f59')
  }
 }
 // Glazed ground floor and entrance terrace follow the mapped facade.
 art.level('spa',490)
 function gallery(id,i,n){
  const a=b[id][5],x=a[i],z=a[i+1],dx=a[i+2]-x,dz=a[i+3]-z
  const w=hypot(dx,dz)/n,angle=atan2(dz,dx)
  for(let j=0;j<n;j++){
   const X=x+dx*(j+.5)/n,Z=z+dz*(j+.5)/n
   const f=art.place(X,height(X,Z),Z,angle)
   f.box(0,1.83,-.22,w,4.56,.65,'#80554b')
   f.box(0,2.32,-.59,w-.24,2.45,.11,'#415866')
   f.box(0,2.32,-.68,.09,2.48,.09,cream)
   f.box(0,3,-.68,w-.23,.085,.09,cream)
   f.box(0,3.85,-.57,w,.21,1.24,'#c4bcb2')
  }
 }
 gallery(2802,0,11)
 gallery(2807,2,12)
 const entrance=art.place(441,height(441,-607),-604.42,atan2(8,38))
 for(let k=0;k<7;k++)entrance.box(0,.08*k-.26,-4.63+.64*k,14.5,1.04+.16*k,.67,'#b4b2ab')
 for(const side of [-1,1]){
  const f=entrance.frame(side*7.73,0,-2.13)
  f.box(0,.35,0,.95,1.99,5.07,'#985f4c')
  f.box(0,1.38,0,1.03,.12,5.17,'#dabda0')
  for(let j=-2;j<=2;j++){
   f.part('cup',0,1.63,j,.69,.43,.69,'#995b42')
   f.part('hedge',0,1.89,j,.73,.5,.71,'#577333')
  }
 }
 art.level('land')
}
