// Терренкур 2Б. Состав посадок по видам с дорожки, размеры крон,
// расстояния и границы групп на склоне приблизительные.
const {hypot,cos,sin,PI}=Math
export function parkBend(art,height,r,p,b,trees=[]){
 const axis=r[266][2],paths=[r[266],p[18],p[62],p[227]],occupied=[]
 for(let i=0;i<trees.length;i+=2){
  const x=trees[i],z=trees[i+1]
  if(x>1360&&x<1560&&z>1030&&z<1300)occupied.push([x,z,1.18])
 }
 let seed=266
 function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 function reserve(x,z,radius,spacing){
  if(z<1040||z>1295)return false
  for(const [w,,a] of paths){
   for(let j=2;j<a.length;j+=2){
    const u=x-a[j-2],v=z-a[j-1],dx=a[j]-a[j-2],dz=a[j+1]-a[j-1]
    const t=Math.max(0,Math.min(1,(u*dx+v*dz)/(dx*dx+dz*dz||1)))
    if(hypot(u-dx*t,v-dz*t)<Math.max(w,1.9)/2+radius)return false
   }
  }
  if(occupied.some(([a,b,d])=>hypot(a-x,b-z)<spacing+d))return false
  occupied.push([x,z,spacing])
  return true
 }
 function floweringShrub(x,z){
  if(!reserve(x,z,1.81,1.15))return
  const f=art.place(x,height(x,z),z),s=.88+.19*random()
  art.level('trees',550)
  f.part('hedge',0,.32,0,2.16*s,1.34*s,2.06*s,'#36602e')
  f.part('stone',0,.63*s,0,2.12*s,1.31*s,2.04*s,random()<.5?'#466f35':'#507837')
  // Flower clusters sit on the sunlit half of the clipped crown.
  art.level('trees',180)
  for(let j=0;j<15;j++){
   const a=j*2.4+random()*.23,t=.06+j*.062,d=Math.sqrt(1-t*t)*.99*s
   const w=.076+random()*.066
   f.part('hedge',cos(a)*d,(.64+.61*t)*s,sin(a)*d,w,w*.84,w,j%3?'#fff5d4':'#eae6c1')
  }
 }
 function tree(x,z,type){
  if(!reserve(x,z,type==='pine'?1.7:4.15,1.82))return
  const f=art.place(x,height(x,z),z,random()*PI*2)
  art.level('trees',860)
  if(type==='spruce'){
   const h=11+random()*5
   f.cyl(0,.39*h-.27,0,.37,.78*h+.9,'#674a3a')
   for(let j=0;j<7;j++){
    const d=(.41-j*.047)*h
    f.part('spire',0,(.25+j*.107)*h,0,d,h*.315,d,j%2?'#294e39':'#386043',j*.44)
   }
   art.level('trees',280)
   for(let j=0;j<10;j++){
    const a=2.4*j,y=(.19+j*.051)*h,d=(.154-.009*j)*h
    f.part('hedge',cos(a)*d,y,sin(a)*d,2.48,1.08,1.94,j%2?'#30523b':'#3b623e',a,.23)
   }
   return
  }
  const pine=type==='pine',h=pine?13.6+6.2*random():6.4+3.3*random()
  const bark=pine?'#924f36':'#63503d'
  f.cyl(0,h*.39-.41,0,pine?.38:.29,h*.78+1,bark)
  if(pine)f.cyl(0,h*.128,0,.42,h*.256+.34,'#694331')
  const leaves=pine?['#355736','#44663f']:['#52783a','#668448']
  for(let j=0;j<4;j++){
   const a=j*2.4,d=1.95-j*.22,u=d*cos(a),v=d*sin(a)
   const y=h*(pine?.69+j*.071:.53+j*.112)
   f.rod(0,y-h*.16,0,u,y,v,.117,bark)
   f.part('stone',u,y+.67,v,3.92,pine?2.94:4.25,3.75,leaves[j%2],a)
  }
  f.part('hedge',0,h,0,4,3.47,3.84,leaves[1])
 }
 // Measure spacing along the curved axis rather than in the z direction.
 function row(first,interval,visit){
  let s=first
  for(let i=2;i<axis.length;i+=2){
   const x=axis[i-2],z=axis[i-1],u=axis[i]-x,v=axis[i+1]-z,l=hypot(u,v)
   for(;s<l;s+=interval*(.86+.28*random())){
    const a=x+u*s/l,c=z+v*s/l
    if(c<1040||c>1295)continue
    visit((offset)=>[a-v*offset/l,c+u*offset/l],c)
   }
   s-=l
  }
 }
 row(1,3.61,(site,z)=>{
  if(z<1221)floweringShrub(...site(5.47+.37*random()))
 })
 for(const side of [1,-1])for(const d of [0,6.4,12.8]){
  row(4*random(),5.85,(site,z)=>{
   const type=side>0?(z>1220?'spruce':'leaf'):(z<1070||z>1218?'pine':'leaf')
   if(side<0&&type==='leaf'&&random()<.32)return
   const gap=side>0?(type==='spruce'?7.5:10):type==='pine'?8.5:13.5
   tree(...site(side*(gap+d+random()*3.6)),type)
  })
 }
 art.level('land')
}
