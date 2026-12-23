// Southern stretch of Pobedy. Chainage follows the existing road, with
// negative offsets towards the retaining wall and positive towards the river.
export function pobedyStreet(art,height,road){
 const [,name,a]=road
 if(name!=='проспект Победы'||a[0]!==-327||a[1]!==-770)return
 function roadside(z,offset){
  let i=2
  while(a[i+1]>z)i+=2
  const dx=a[i]-a[i-2],dz=a[i+1]-a[i-1],angle=Math.atan2(dz,dx)
  const x=a[i]+(z-a[i+1])*dx/dz-offset*Math.sin(angle)
  z+=offset*Math.cos(angle)
  return art.place(x,height(x,z),z,angle)
 }
 art.level('public',520)
 const blocks=['#a6927a','#978672','#b4a48e','#968472','#ab9d88']
 for(let i=0;i<20;i++){
  const p=roadside(-785-2*i,-13.6),rows=Math.min(9,5+i,23-i)
  p.box(0,rows*.21-.45,0,2.12,rows*.42+.9,.7,'#766e62')
  for(let j=0;j<rows;j++){
   const widths=j%2?[.52,1.04,.52]:[1.04,1.04]
   let u=-1.04
   for(const w of widths){
    p.box(u+w/2,j*.42+.21,.36,w-.028,.396,.09,blocks[(3*i+j*7+Math.round(u*2)+5)%5])
    u+=w
   }
  }
  p.box(0,rows*.42+.08,0,2.1,.16,.93,'#c1b59e')
  if(i%4!==1) p.part('hedge',0,rows*.42,.45,2.45,.7+i%4*.5,.74,i%2?'#486631':'#587744')
 }
 for(const [z,h] of [[-799,14],[-809,17],[-819,15],[-831,16],[-840,12],[-791,15]]){
  const p=roadside(z,-8.9)
  p.cyl(0,h*.42-.3,0,.42,h*.84+.6,'#655041')
  for(let i=0;i<7;i++){
   const y=3.4+(h-3.4)*i/7,r=2.65-.29*i
   p.part('spire',0,y+Math.min(1,(h-y)/2),0,r*2,Math.min(4,h-y),r*2,i%2?'#315842':'#254d3b')
   for(let k=0;k<6;k++){
    const b=k*Math.PI/3+i*1.7
    p.part('hedge',r*.64*Math.cos(b),y,-r*.64*Math.sin(b),r,.85,r*.53,
     k%2?'#38624a':'#2d523e',-b,-.31)
   }
  }
 }
 for(const z of [-828,-840,-853]){
  const p=roadside(z,15.6)
  p.rod(0,-.5,0,.65,4,.5,.62,'#645746')
  for(let i=0;i<9;i++){
   const b=i*2.4,u=3*Math.cos(b),w=3*Math.sin(b),v=6+i%3
   p.rod(.65,3,.5,u,v,w,.25,'#675846')
   p.part('hedge',u,v,w,5,4.5,5,i%2?'#78934a':'#698943')
   for(let k=-1;k<=1;k++){
    const len=3+(i+k+2)%4*.62
    p.part('hedge',4.4*Math.cos(b+k*.23),v-len*.36,4.4*Math.sin(b+k*.23),
     1.5,len,1.45,k?'#84a351':'#739445')
   }
  }
 }
 const sign=roadside(-848,-8.4).frame(0,0,0,-Math.PI/2)
 for(const x of [-.8,.8])sign.cyl(x,1.65,-.1,.09,3.9,'#909595')
 sign.box(0,2.9,0,2.76,1.59,.1,'#333838')
 const labels=['↑  Жемчужина Кавказа','←  Целебный Нарзан','←  им. Г. К. Орджоникидзе']
 labels.forEach((text,i)=>sign.sign(0,3.42-i*.52,.055,2.7,.49,text,'#181a1d','#fafaf6'))
}
