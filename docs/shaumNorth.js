// Улица Шаумяна от Авиации до Яновского. Детали по панорамам 2025 г.,
// привязка к граням домов city.b и оси дороги, размеры ориентировочные.
const cream='#f5ebd7',stone='#b9a080',metal='#413b37',wood='#60392a',glass='#485964',green='#366455'
export function shaumNorth(art,height,roads){
 const at=(x,z,a=0)=>art.place(x,height(x,z),z,a)
 const edge=(x,z,u,v)=>at((x+u)/2,(z+v)/2,Math.atan2(v-z,u-x))
 art.level('land',580)
 function front(x,z,u,v,col,n,floors,step=3.15){
  const p=edge(x,z,u,v),w=Math.hypot(x-u,z-v),top=floors*step
  p.box(0,top/2-.36,.04,w,top+.78,.17,col)
  p.box(0,.14,.13,w,.91,.17,stone)
  p.box(0,top,.16,w+.25,.16,.36,cream)
  for(const s of [-1,1])p.cyl(s*(w/2-.23),top/2,.23,.11,top,'#817568')
  for(let i=0;i<n;i++){
   const a=w*((i+.5)/n-.5)
   for(let j=0;j<floors;j++){
    const b=step*(j+.56)
    p.box(a,b,.16,1.56,1.84,.12,cream)
    p.box(a,b,.23,1.37,1.68,.08,glass)
    p.box(a,b-.17,.3,.06,1.32,.08,cream)
    p.box(a,b+.45,.3,1.44,.07,.08,cream)
    p.box(a,b-.94,.24,1.69,.12,.39,cream)
    if(step>3.6){
     p.box(a,b+1.11,.23,1.97,.39,.18,cream)
     p.box(a,b+1.07,.36,.35,.55,.14,cream)
     p.box(a-1.29,b-.29,.2,.33,3.98,.18,cream)
    }
   }
  }
  return p
 }
 front(-619,-51,-609,-46,'#e4d292',3,2)
 const bakery=front(-613,-28,-628,-36,'#d1bd9b',5,2)
 bakery.box(0,1.26,.39,1.72,2.61,.18,wood)
 bakery.box(0,2.75,.91,4.7,.12,1.77,'#adada3',0,0,0,.17)
 bakery.sign(0,2.49,1.8,3,.46,'ПЕКАРНЯ',cream,wood)
 for(const s of [-1,1])bakery.rod(s*1.86,2,.29,s*1.86,2.59,1.65,.075,wood)
 const kiosk=front(-589,-24,-578,-18,'#844c3b',3,1)
 kiosk.box(0,3.04,.61,12.44,.19,1.38,'#ede4cd')
 kiosk.box(0,1.28,.38,1.56,2.5,.17,wood)
 kiosk.box(0,1.57,.49,1.27,1.46,.1,glass)
 kiosk.sign(0,2.87,1.34,3.35,.61,'БУФЕТ',wood,cream)
 const mail=at(-639,-53.3,.464)
 for(const s of [-1,1])mail.cyl(s*.92,.56,0,.08,1.26,metal)
 for(let i=-3;i<=3;i++){
  mail.box(i*.4,1.22,0,.38,.47,.32,wood)
  mail.box(i*.4,1.33,.17,.27,.051,.04,metal)
 }
 front(-571,2,-568,18,'#dab39b',5,1,4.1)
 front(-560,75,-558,84,'#f1ede5',3,1)
 front(-555,92,-561,105,'#e1d2bd',4,2)
 const veranda=edge(-555,92,-561,105)
 veranda.box(0,4.68,.76,4.89,2.9,1.53,wood)
 veranda.part('mansard',0,6.46,.84,5.25,.83,1.92,'#49302b')
 for(const s of [-1,1])veranda.cyl(2.24*s,1.44,1.35,.12,3.77,wood)
 for(let i=-5;i<=5;i++){
  const u=i*.43
  veranda.box(u,5.03,1.56,.36,1.46,.08,glass)
  veranda.box(u,5.54,1.62,.4,.052,.07,wood)
  for(const s of [-1,1])veranda.rod(u-.18,3.79+s*.3,1.56,u+.18,3.79-s*.3,1.56,.052,'#b9875b')
 }
 const [,,axis]=roads[2964]
 const xAt=z=>axis[10]+(z-axis[11])*(axis[12]-axis[10])/(axis[13]-axis[11])
 const angle=Math.atan2(69,15)
 const bay=at(xAt(26)+5.85,26,angle)
 bay.box(0,2,-1.73,12,5.1,3.49,'#e8e4d8')
 bay.box(0,4.69,-1.17,12.32,.22,4.39,'#918e86')
 for(let i=-6;i<=6;i++)bay.box(.86*i,3.23,.1,.76,1.91,.14,glass)
 function wall(x,z,u,v,H){
  const n=Math.ceil(Math.hypot(x-u,z-v)/2)
  for(let i=0;i<n;i++){
   const dx=(u-x)/n,dz=(v-z)/n,p=edge(x+i*dx,z+i*dz,x+(i+1)*dx,z+(i+1)*dz)
   p.box(0,H/2-.31,0,Math.hypot(dx,dz)+.02,H+.62,.36,i%2?stone:'#c0aa88')
   p.box(0,H,0,Math.hypot(dx,dz)+.045,.14,.47,'#d3c2a4')
  }
 }
 wall(-649,-58,-623,-51,1.59)
 wall(xAt(4)-5.51,4,xAt(32)-5.51,32,2)
 wall(xAt(36)-5.51,36,xAt(64)-5.51,64,1.87)
 wall(-570,69,-566,86,1.85)
 function gate(p,color,arched){
  for(const s of [-1,1])p.box(2.03*s,1.12,0,.46,2.86,.61,stone)
  for(let i=-10;i<=10;i++){
   const x=.17*i,y=1.87+(arched?.49*(1-x*x/3):0)
   p.box(x,y/2,0,.169,y,.12,color)
   p.box(x,y/2,.085,.035,y+.11,.04,metal)
   if(arched)p.box(x,y+.27,0,.18,.07,.12,metal)
  }
 }
 gate(at(-622,-50,.46),green,false)
 gate(at(xAt(34)-5.51,34,angle),green,false)
 gate(at(-570.6,66.5,angle),metal,true)
 const court=at(-542,81,.11)
 court.box(0,.8,0,10,2.12,.51,'#b98b61')
 for(const s of [-1,1]){
  court.box(4.86*s,1.19,0,.68,3,.7,stone)
  court.part('orb',4.86*s,2.95,0,.5,.5,.5,'#fff2ce',0,0,2)
 }
 for(let i=-15;i<=15;i++){
  court.cyl(i*.3,2.18,0,.11,.7,cream)
  court.part('orb',i*.3,2.1,0,.2,.32,.2,cream)
 }
 court.box(0,2.54,0,9.7,.14,.34,cream)
 let prev
 for(const [x,z] of [[-641,-55],[-611,-41],[-588,-20],[-583,7],[-577,32],[-573,56],[-567.4,77],[-549,83]]){
  const p=at(x,z)
  p.cyl(0,3.75,0,.17,8,metal)
  const next=p.world(0,7.5,0)
  if(prev)for(const d of [-.16,.16])p.rod(d,7.5,0,prev[0]-x+d,prev[1]-height(x,z),prev[2]-z,.028,metal)
  prev=next
 }
 art.level('trees',650)
 for(const [x,z] of [[-642,-54],[-640,-42],[-629,-49],[-610,-37],[-587,9],[-584,19],[-582,28],[-579,38],[-576,52],[-575,61],[-571,78],[-571,84],[-535,80]]){
  const p=at(x,z),poplar=z>=78
  p.cyl(0,2.87,0,.46,6.4,'#6a5544')
  for(const i of [-1,0,1]){
   p.rod(0,3.7,0,i*1.44,6.52,i,.26,'#624e3a')
   p.part('hedge',i*1.34,7.32+i,1.1*i,poplar?2.3:4.9,poplar?9:5.2,poplar?2:5,i?'#4b692f':'#66873e')
  }
 }
 for(let z=39;z<=63;z+=1.2)at(xAt(z)-5.68,z).part('hedge',0,1.98,0,1.7,1.12,2.33,'#507033')
 art.level('land')
}
