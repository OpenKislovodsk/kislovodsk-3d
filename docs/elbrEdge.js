// Elbrusskaya. Offsets and heights estimated from street views.
// Distances below start at a vertex along the street towards Teberdinskaya.
export function elbrEdge(art,height,r,p,b){
 const a=r[614][2],{atan2,hypot,ceil}=Math
 const stone='#9d9487',cream='#e2c695',rust='#92523c',chalk='#e4ded2',iron='#373132'
 art.level('land',560)
 function strip(i,from,to,d,type,color,post=color){
  const j=2*i,dx=a[j+2]-a[j],dz=a[j+3]-a[j+1],L=hypot(dx,dz),rot=atan2(dz,dx)
  const n=type==='gate'?1:ceil((to-from)/2.65),w=(to-from)/n
  function point(t){return [a[j]+(dx*t-dz*d)/L,a[j+1]+(dz*t+dx*d)/L]}
  for(let k=0;k<n;k++){
   const s=from+w*k,[x,z]=point(s+w/2),y=height(x,z),f=art.place(x,y,z,rot)
   const first=height(...point(s))-y,last=height(...point(s+w))-y
   if(type==='pipe'){
    f.rod(-w/2,first+2.42,0,w/2,last+2.42,0,.135,color)
    if(k%2===0)f.cyl(-w/2,first+1.12,0,.113,2.65,color)
    if(k===n-1)f.cyl(w/2,last+1.12,0,.14,2.65,color)
   }else if(type==='gate'){
    for(const side of [-1,1]){
     f.box(side*w/4,1,0,w/2-.04,2.13,.13,color)
     f.box(side*w/2,1,0,.24,2.62,.32,post)
     f.box(side*w/2,2.34,0,.3,.09,.38,iron)
     for(let t=0;t<8;t++)f.box(side*(t+.5)*w/16,1,0,.041,2.09,.16,iron)
     for(const h of [.19,1.81])f.box(side*w/4,h,0,w/2-.04,.066,.18,iron)
     f.box(side*.13,.95,0,.092,.24,.226,'#a08d6a')
    }
   }else if(type==='bed'){
    f.box(0,.09,0,w+.01,.64,.86,color)
    f.box(0,.43,0,w-.09,.05,.72,'#49392d')
    for(let t=-1;t<=1;t++)f.part('hedge',t*w*.3,.57,0,w*.41,.47,.62,'#57703a')
   }else{
    f.box(0,.01,0,w+.02,1.07,.42,'#857b70')
    f.box(0,1.17,0,w+.01,1.7,.28,color)
    f.box(0,2.06,0,w+.02,.094,.35,iron)
    f.box(-w/2,1,0,.27,2.39,.39,post)
    if(color===stone||color===rust){
     for(let row=0;row<5;row++){
      const h=.64+.3*row
      f.box(0,h,0,w,.015,.293,'#806759')
      for(let t=0;t<3;t++)f.box((t-1+(row%2?.23:-.23))*w/3,h+.15,0,.017,.29,.294,'#806759')
     }
    }
   }
  }
 }
 // Leave gaps at the side lanes and at Kavkazskaya, Kurgannaya and Kavaleriyskaya.
 strip(2,5,16,-3.57,'wall',stone)
 strip(3,0,19,-3.57,'wall',stone)
 strip(2,9,13.5,3.63,'gate','#338c8e',stone)
 strip(3,3,18,3.75,'wall','#978572')
 strip(6,6,14.7,3.85,'pipe','#e0ae36')
 strip(7,0,17,3.85,'pipe','#e0ae36')
 strip(6,1,9,-3.7,'wall',stone)
 strip(8,0,10,4.04,'wall',cream,'#815443')
 strip(9,0,9,4.04,'wall',cream,'#815443')
 strip(9,9,13.6,4.04,'gate','#2e292a',rust)
 strip(9,13.6,23,4.04,'wall',cream,'#815443')
 strip(10,23,39,-4.48,'wall',chalk)
 strip(10,39,43.4,-4.48,'gate','#9b9b93',chalk)
 strip(10,43.4,54,-4.48,'wall',chalk)
 strip(11,9,29,-3.6,'wall',rust)
 strip(11,5,9.8,4.38,'gate','#442e2a',rust)
 strip(11,10,21,4.38,'bed',chalk)
 strip(15,1,6,3.65,'gate','#754335',stone)
 strip(16,29,47,-3.91,'wall',stone)
 // Facing houses 15 and 30 at the bend.
 function frontage(id,i,j){
  const a=b[id][5],dx=a[j]-a[i],dz=a[j+1]-a[i+1]
  const x=a[i]+dx/2,z=a[i+1]+dz/2
  return art.place(x,height(x,z),z,atan2(dz,dx))
 }
 function arched(f,x,y,z,w,h){
  const white='#e7e1d4',glass='#536675'
  f.box(x,y,z,w,h,.13,white)
  f.box(x,y,z+.07,w-.14,h-.15,.09,glass)
  f.box(x,y,z+.14,.066,h,.06,white)
  f.box(x,y-h/2,z+.1,w+.21,.1,.36,white)
  for(let j=0;j<12;j++){
   const t=j*Math.PI/12,u=(j+1)*Math.PI/12
   const X=t=>x+w*.48*Math.cos(t),Y=t=>y+h/2+w*.38*Math.sin(t)
   f.rod(x,y+h*.48,z+.026,X(t),Y(t),z+.026,.19,glass)
   f.rod(X(t),Y(t),z+.14,X(u),Y(u),z+.14,.093,white)
  }
  f.box(x,y+h/2,z+.15,w,.08,.06,white)
 }
 const west=frontage(7379,4,2),peach='#d8aa90'
 west.box(0,3.15,.05,10.5,7.14,.3,peach)
 west.box(0,6.82,.12,10.74,.22,.53,'#765343')
 for(const x of [-4,-1.8,.4]){
  arched(west,x,1.64,.23,1.2,1.49)
  arched(west,x,4.96,.23,1.26,1.67)
 }
 const tower=west.frame(3.24,0,.44,.47)
 tower.box(0,5.46,-.82,3.44,5.18,3.42,peach)
 tower.box(0,7.99,-.82,3.67,.29,3.63,chalk)
 tower.box(0,8.57,-.82,3.12,1.13,3.14,'#bc8972')
 for(const x of [-.79,0,.79])tower.box(x,8.59,.79,.34,.47,.12,iron)
 tower.part('pyr',0,9.93,-.82,3.86,1.77,3.86,'#74463b')
 arched(tower,0,5.35,.93,1.35,1.95)
 arched(tower.frame(-1.72,0,-.82,Math.PI/2),0,5.35,.05,1.28,1.9)
 const east=frontage(7383,2,0)
 east.box(0,1.5,.1,14,4.32,.23,'#bf8d7d')
 for(const x of [-5.2,-2.17,4.13])arched(east,x,1.94,.23,1.91,1.45)
 east.box(1,1.67,.27,1.16,2.37,.25,'#60473b')
 east.box(2.61,3.42,1.14,8.4,.13,2.39,'#9c482c',0,0,0,.09)
 for(const x of [-1.24,1.11,3.71,6.37])east.rod(x,2.53,.21,x,3.31,2.14,.066,iron)
 east.box(1,.24,1.01,3.2,.51,1.8,stone)
 for(let i=0;i<5;i++)east.box(1,.38-i*.154,2.04+.32*i,1.82,.22,.33,stone)
 art.level('land')
}
