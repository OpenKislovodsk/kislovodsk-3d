// South Chkalova. Facade endpoints follow city.b, with local +Z facing the street.
export function chkalovSouth(art,height,roads){
 art.level('land',560)
 const at=(x,z,a=0)=>art.place(x,height(x,z),z,a)
 const face=(x,z,u,v)=>at((x+u)/2,(z+v)/2,Math.atan2(v-z,u-x))
 const trim=0xfff4de, glass=0x526979, wood=0x68412e
 function pane(p,x,y,z,w=1.4,c=trim){
  p.box(x,y,z,w+.23,1.94,.18,c)
  p.box(x,y,z+.11,w,1.7,.08,glass)
  p.box(x,y,z+.16,.07,1.7,.06,c)
  p.box(x,y+.42,z+.16,w,.06,.06,c)
  p.box(x,y-.94,z+.07,w+.4,.12,.36,c)
 }
 function house(x,z,u,v,floors,color,base){
  const p=face(x,z,u,v),w=Math.hypot(u-x,v-z),n=Math.floor(w/2.8)
  for(let i=0;i<floors;i++){
   const y=1.65+3.16*i
   p.box(0,y,.1,w,3.18,.32,i?color:base)
   p.box(0,y+1.52,.25,w+.2,.19,.46,trim)
   for(let j=0;j<n;j++)pane(p,w*((j+.5)/n-.5),y,.32)
   for(const side of [-1,1])for(let j=-3;j<=3;j++)p.box(side*(w/2-.36),y+j*.42,.3,j%2?.74:.55,.38,.22,trim)
  }
  p.box(0,.05,.15,w,.84,.44,0x837466)
  return p
 }
 for(const [x,z,u,v,n] of [[-710,196,-701,160,6],[-701,160,-697,142,3]]){
  const p=face(x,z,u,v)
  for(let j=0;j<n;j++){
   const a=(j-(n-1)/2)*6
   for(let i=1;i<=4;i++){
    const y=i*3.1+1.62
    pane(p,a-1.8,y,.27)
    for(const side of [-1,1]){
     const q=p.frame(a+.9+side*.86,y,.73,-side*.38)
     q.box(0,-.94,0,1.89,1.12,.22,0xd8c2a2)
     q.box(0,.42,0,1.88,1.72,.15,(i+j)%3?0x698496:0x42505c)
     for(const s of [-.89,0,.89])q.box(s,.42,.1,.07,1.76,.09,trim)
     q.box(0,1.39,0,1.94,.19,.48,trim)
    }
    if((j*3+i)%5===0){
     p.rod(a-1,y-.63,.25,a-1,y-.22,1,.06,wood)
     p.part('orb',a-1,y-.18,1,.85,.81,.18,0xe6e4db,.44,0,0,-.36)
    }
   }
  }
  if(n===6){
   p.box(0,1.6,.45,12,3.2,1.2,0xa53229)
   for(let j=-2;j<=2;j++)pane(p,j*2.28,1.36,1.1,1.94)
   p.sign(0,2.85,1.26,6,.82,'ПРОДУКТЫ','#fff8ee','#b52c20')
  }
 }
 const center=house(-682,246,-683,234,2,0x84ab8a,0x73977a)
 center.sign(0,3.84,.54,3.1,.75,'КЦСОН','#fff','#255384')
 house(-659,256,-655,276,3,0xf6f3e7,0xe5bb65)
 house(-649,280,-645,289,1,0xcc9558,0xc28b50)
 house(-665,212,-667,223,2,0xe9ca86,0xd8b578)
 const veranda=face(-677,271,-678,261)
 veranda.box(0,.44,.75,9,1.2,1.6,wood)
 veranda.box(0,3.2,.75,9.4,.25,2,0x645550)
 for(let i=-2;i<=2;i++)pane(veranda,i*1.78,2,1.53,1.48,wood)
 house(-600,375,-616,373,2,0xe6d6b8,0xd0bd98)
 const villa=house(-566,402,-576,400,3,0xf0e3c6,0xe5cfaf)
 villa.part('mansard',0,11,-13,10.7,3.2,27,0x504e51)
 for(const x of [-3,0,3]){
  villa.box(x,10.6,-.6,1.8,2.12,2.5,trim)
  villa.part('pyr',x,12,-.6,2.2,.9,2.85,0x504e51)
  pane(villa,x,10.63,.64,1.1)
 }
 for(const y of [3.28,6.45]){
  villa.box(0,y,.93,6,.2,1.52,trim)
  villa.box(0,y+1,1.6,6,.14,.18,trim)
  for(let j=-10;j<=10;j++)villa.cyl(j*.28,y+.5,1.6,.12,.91,trim)
 }
 // Keep landscaping outside the carriageways, including the short access spurs.
 const segments=[]
 for(const [w,,a] of roads)for(let i=0;i+3<a.length;i+=2){
  const x=a[i],z=a[i+1],u=a[i+2],v=a[i+3]
  if(Math.max(x,u)>-730&&Math.min(x,u)<-545&&Math.max(z,v)>85&&Math.min(z,v)<420)segments.push([x,z,u-x,v-z,w/2])
 }
 const clear=(x,z,r)=>segments.every(([a,b,u,v,w])=>{
  const t=Math.max(0,Math.min(1,((x-a)*u+(z-b)*v)/(u*u+v*v||1)))
  return Math.hypot(x-a-t*u,z-b-t*v)>w+r
 })
 function wall(x,z,u,v,h,c){
  const n=Math.ceil(Math.hypot(u-x,v-z)/2),d=Math.hypot(u-x,v-z)/n
  for(let i=0;i<n;i++){
   const a=x+(u-x)*(i+.5)/n,b=z+(v-z)*(i+.5)/n
   if(!clear(a,b,d/2+.2))continue
   const p=at(a,b,Math.atan2(v-z,u-x))
   p.box(0,h/2-.4,0,d+.02,h+.8,.27,c)
   p.box(0,h,0,d+.03,.1,.38,0xb2a797)
   p.box(-d/2,h/2-.2,0,.28,h+.7,.4,0x857a6c)
   if(h>1.6)for(let j=-3;j<=3;j++)p.box(j*d/7,h/2,0,.04,h,.33,c)
  }
 }
 wall(-676,122,-679,139,1.85,wood)
 wall(-680,147,-681,160,1.85,wood)
 wall(-680,229,-677,247,1.3,0xb09a83)
 wall(-673,206,-671,216,1.83,0x747778)
 wall(-658,298,-635,336,1.4,0x968778)
 wall(-631,322,-617,346,.82,0xb9ae9c)
 wall(-605,357,-581,378,.83,0xb9ae9c)
 wall(-587,388,-575,394,1.95,0x91352a)
 for(const [x,z] of [[-674,128],[-677,150],[-689,190],[-686,197],[-673,196],[-660,264],[-653,307],[-647,318],[-640,330],[-634,340],[-625,323],[-619,336],[-616,343],[-621,361],[-605,370],[-597,376],[-602,358],[-594,365],[-586,373]]){
  if(!clear(x,z,.65))continue
  const p=at(x,z),h=6+Math.abs(x%4)
  p.cyl(0,h*.36,0,.45,h*.76,0x665342)
  for(let j=0;j<5;j++){
   const a=Math.sin(j*2.4)*2,b=Math.cos(j*2.4)*2
   p.rod(0,3,0,a,h-1,b,.21,0x665342)
   p.part('stone',a,h-j%3,b,4.4,5.4,4.7,[0x487342,0x618644,0x537935][j%3])
   if(clear(x+a,z+b,1))p.part('hedge',a,.63,b,2,1.68,2,0x667e3a)
  }
 }
 art.level('land')
}
