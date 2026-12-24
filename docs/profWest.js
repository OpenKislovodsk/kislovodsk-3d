// Western Profinterna by the Kavkaz grounds. Construction stage and spacings estimated.
export function profWest(art,height,r,p,b,lamps=[]){
 const {atan2,sin,cos,hypot,ceil}=Math
 const road=r[390][2],iron='#393438',slab='#ab9f90',clay='#ac6148'
 function at(x,d){
  let i=0
  while(road[i+2]>x)i+=2
  const t=atan2(road[i+1]-road[i+3],road[i]-road[i+2])
  const u=x-d*sin(t),v=road[i+1]+(x-road[i])*Math.tan(t)+d*cos(t)
  return art.place(u,height(u,v),v,t)
 }
 // The surveyed brick shell follows the two south-facing edges of footprint 1728.
 art.level('land',515)
 const a=b[1728][5]
 let base=0
 for(let i=0;i<a.length-2;i+=2)base+=height(a[i],a[i+1])/(a.length/2-1)
 for(const [i,j,n,depth] of [[14,12,6,11],[10,8,15,14]]){
  const dx=a[j]-a[i],dz=a[j+1]-a[i+1],w=hypot(dx,dz),step=w/n
  const f=art.place(a[i],base,a[i+1],atan2(dz,dx))
  f.box(w/2,5.48,.05,w,15.22,.34,clay)
  for(let k=0;k<=4;k++){
   const y=k*3.26
   f.box(w/2,y,.17,w,.26,.38,slab)
   if(k>=3)f.box(w/2,y,-depth/2,w,.27,depth,slab)
   for(let q=0;q<n;q++){
    const x=(q+.5)*step
    f.box(x-step/2,y+1.57,.16,.3,3.29,.47,slab)
    if(k===4){
     f.box(x-step/2,y+1.57,-depth+.24,.32,3.29,.37,slab)
     if(q%3!==1)f.box(x,y+.5,.09,step-.3,.8,.28,clay)
     continue
    }
    f.box(x,y+1.78,.23,2.53,2.03,.08,'#362c27')
    f.box(x,y+.73,.37,2.57,.11,.49,'#915342')
    for(const s of [-1,1])f.box(x+s*1.32,y+1.79,.31,.16,2.09,.32,'#934d37')
    if(!k){
     for(const s of [-1,1])f.rod(x-s*1.21,y+.84,.36,x+s*1.21,y+2.71,.36,.057,slab)
     f.box(x,y+1.78,.36,.059,2.02,.07,slab)
    }
   }
  }
  f.box(w,14.65,.12,.32,3.24,.42,slab)
  f.box(w/2,16.27,-depth/2,w+.3,.28,depth+.46,slab)
 }
 // Profiled sheets and wrought iron follow the street grade section by section.
 art.level('land',260)
 for(const [x0,x1,d,kind] of [[-132,-20,-3.82,0],[18,50,-4.56,1],[-19,8.9,-4.12,2],[-132,-82,10.2,3],[-77,34,10.2,3]]){
  const n=ceil((x1-x0)/2.67),w=(x1-x0)/n,side=d<0?1:-1
  const col=['#663f35','#357445',iron,iron][kind]
  for(let j=0;j<n;j++){
   const f=at(x0+w*(j+.5),d),h=[0,.84,.68,.18][kind]
   if(h)f.box(0,h/2-.23,0,w*1.02,h+.46,.36,kind===2?'#c4ae8f':'#9c9685')
   f.box(-w/2,h+.67,0,.118,2.46,.133,col)
   if(kind<2){
    f.box(0,h+.84,0,w*1.04,kind===1?1.53:2.06,.092,col)
    for(let k=-5;k<=5;k++)f.box(k*w/11,h+.84,.06,.038,kind===1?1.53:2.06,.042,kind?'#478552':'#7a5043')
   }else{
    for(const y of [.18,1.49])f.box(0,h+y,0,w*1.02,.058,.081,col)
    for(let k=-4;k<=4;k++)f.box(k*w/9,h+.88,0,.041,1.73,.051,col)
    for(const s of [-1,1]){
     f.rod(s*.5,h+.84,.045*side,0,h+1.37,.045*side,.049,col)
     f.rod(s*.5,h+.84,.045*side,0,h+.31,.045*side,.049,col)
    }
   }
  }
 }
 art.level('land',420)
 for(const x of [-132,-125,-118,-111,-104,-97,-90,-84,-78,-69,-61,-53,-44,-36,-28,-21,-14,-8,0,7,15,24,31,40,47,56,62]){
  const f=at(x,x<-9?6.13:8.79),[u,,v]=f.world(0,0,0)
  if(lamps.some(([a,c])=>hypot(a-u,c-v)<1.32))continue
  const h=9.8+sin(x)*1.79
  f.cyl(0,2.61,0,.47,5.95,'#584b39')
  for(let k=-1;k<=1;k++){
   const d=-1+sin(x+k)*1.79
   f.rod(0,2.55,0,k*2,h*.8,d,.21,'#554537')
   f.part('stone',k*2,h-k*k,d,6.82,7.82,7.13,k?'#4c702f':'#638344',x+k)
  }
 }
 art.level('land')
}
