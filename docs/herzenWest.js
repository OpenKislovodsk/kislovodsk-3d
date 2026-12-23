// Herzen, Shalyapina to Dzerzhinskogo. Estimated ornaments and planting.
// The two street fronts follow the existing footprints 1707 and 17345.
const {PI,sin,cos,atan2,ceil}=Math
const iron='#234442',sand='#bb9568',cap='#dbc199',cream='#fff1d8',wood='#765037',glass='#415565'
function arc(p,u,y,z,r,w,color,n=10){
 const pt=i=>[u+r*cos(i*PI/n),y+r*sin(i*PI/n),z]
 for(let i=0;i<n;i++)p.rod(...pt(i),...pt(i+1),w,color)
}
function front(p,dining){
 const n=dining?5:6,w=n*3.35,h=dining?10.2:7.1,clay=dining?'#e6a275':'#da9475'
 p.box(0,h/2-.64,0,w,h+1.28,1.13,clay)
 p.box(0,.16,.57,w,.67,.21,'#926d51')
 for(let y of [3.3,h-.28,h])p.box(0,y,.51,w+.3,.2,.68,cream)
 for(const s of [-1,1]){
  p.box(s*(w/2-.3),h/2,.6,.6,h,.26,cream)
  for(let j=0;j<8;j++)p.box(s*(w/2-.3),.38+j*.4,.75,.61,.05,.07,clay)
 }
 for(let i=0;i<n;i++){
  const x=(i-(n-1)/2)*3.35
  p.box(x,1.45,.61,2.36,2.89,.21,wood)
  p.box(x,1.48,.73,2.16,2.63,.05,glass)
  p.box(x,1.45,.8,.09,2.77,.07,wood)
  p.box(x,2.42,.8,2.23,.1,.1,wood)
  p.box(x,2.89,1.29,2.69,.1,1.39,'#bf8754',0,0,0,.21)
  for(let j=1;j<=(dining?2:1);j++){
   const y=j*3.13+1.85
   p.box(x,y,.64,2.31,2.36,.24,cream)
   p.box(x,y,.78,1.97,2.09,.08,glass,0,0,1)
   p.box(x,y,.87,.085,2.15,.08,cream)
   p.box(x,y+.56,.87,2.03,.09,.08,cream)
   p.box(x,y-1.21,.83,2.54,.17,.36,cream)
   if(j===2||!dining)arc(p,x,y+.53,.77,1.09,.19,cream)
  }
 }
 if(dining){
  p.box(0,10.12,.7,5.29,1.65,.4,clay)
  arc(p,0,9.11,.55,2.69,.37,cream,18)
  arc(p,0,9.11,.55,2.95,.13,wood,18)
  p.part('orb',0,10.38,.93,.76,.76,.21,cream)
  for(const s of [-1,1])arc(p,s*1.12,10.22,.94,.52,.14,cream)
  p.sign(0,3.31,.98,7,.76,'КУРОРТНАЯ СТОЛОВАЯ','#8f352b',cream)
 }else p.sign(0,3.32,.98,5.34,.69,'ГОСТЕВОЙ ДОМ',cream,wood)
}
function lamp(p){
 p.cyl(0,1.76,0,.126,3.74,iron)
 p.part('cup',0,.33,0,.25,.86,.25,iron,0,0,0,PI)
 for(const s of [-1,0,1]){
  const h=s?3.35:3.78
  if(s){
   p.rod(0,2.84,0,s*.69,h,0,.073,iron)
   arc(p.frame(.34*s,3.03,0,PI),0,0,0,.33,.048,iron,6)
  }
  p.part('cup',s*.69,h+.22,0,.42,.48,.42,'#fff4d1',0,0,1)
  p.part('spire',s*.69,h+.56,0,.56,.21,.56,iron)
  p.cyl(s*.69,h+.69,0,.07,.13,iron)
 }
}
function pergola(p){
 for(const z of [-.47,.47]){
  for(const s of [-1,1])p.box(s*1.66,1.18,z,.089,2.49,.089,iron)
  arc(p,0,2.39,z,1.66,.074,iron,14)
 }
 for(let i=0;i<=10;i++){
  const t=i*PI/10
  p.box(1.66*cos(t),2.39+1.66*sin(t),0,.055,.062,1,iron)
 }
}
export function herzenWest(art,height,roads){
 const a=roads[3][2],at=(x,z,b)=>art.place(x,height(x,z),z,b)
 function place(x,d){
  let j=0
  while(j<a.length-4&&a[j+2]>x)j+=2
  const b=atan2(a[j+1]-a[j+3],a[j]-a[j+2])
  const z=a[j+1]+(x-a[j])*Math.tan(b)
  return at(x-d*sin(b),z+d*cos(b),b)
 }
 art.level('public',730)
 art.identify('Курортная столовая')
 front(at(538.5,-152.74,atan2(4,17)),true)
 art.identify(null)
 front(at(522,-149.26,atan2(-11,16)),false)
 art.level('land',640)
 function strip(x,X,d,step,build){
  const n=ceil((X-x)/step)
  for(let i=0;i<n;i++){
   const u=x+(X-x)*(i+.5)/n
   const p=place(u,d),[px]=p.world(0,0,0)
   const [x1]=p.world(1,0,0)
   const w=(X-x)/n/Math.abs(x1-px)
   build(p,w,u,i)
  }
 }
 strip(409,478,-10.2,4,(p,w,u,i)=>{
  p.box(0,.57,0,w+.15,2.59,.47,sand)
  p.box(0,1.91,0,w+.13,.14,.6,cap)
  p.box(-w/2,.93,.19,.4,2.02,.42,cap)
  if(i%4===2){
   for(const s of [-1,1])p.box(s*.72,.21,.98,.12,.58,.51,iron)
   for(let j=0;j<4;j++)p.box(0,.49,.76+j*.12,2,.074,.106,wood)
   p.box(0,.82,.72,2,.43,.1,wood)
  }
 })
 strip(478,510,-10.8,3.3,(p,w,u,i)=>{
  for(let j=0;j<3;j++)p.part('stone',.42*sin(u+j),.31+1.14*j,0,w*1.71,2.23,2.17,[sand,'#ab865b','#83664a'][(i+j)%3],i*.24)
  p.part('hedge',0,3.61,0,5.32,2.46,3.9,'#4c6b35')
 })
 for(const x of [426,458])pergola(place(x,-7.21).frame(0,0,0,PI/2))
 function rail(p,w){
  p.box(0,.22,0,w+.1,1.71,.46,sand)
  p.box(0,1.09,0,w+.13,.13,.59,cap)
  p.box(0,1.79,0,w+.13,.052,.068,iron)
  for(let i=-2;i<=2;i++)p.cyl(i*w/4,1.46,0,.054,.7,iron)
  for(const s of [-1,1])arc(p,s*w/4,1.18,0,w*.19,.04,iron,7)
 }
 strip(415,494,6.84,2.85,rail)
 strip(500,515,6.84,2.85,rail)
 const stair=place(497,6.18)
 for(let i=0;i<13;i++)stair.box(0,.16*i-.37,i*.37,6,.84,.392,'#ceb18a')
 for(const s of [-1,1])stair.rod(s*2.94,.91,0,s*2.94,3,4.61,.077,iron)
 for(const [x,X] of [[521,528],[528,538],[538,549],[549,574]]){
  strip(x,X,5.5,2.28,rail)
  strip(x,X,9.16,3.3,(p,w,u)=>{
   const h=2.6+.7*sin(u*.18)
   p.box(0,h/2-.64,0,w+.24,h+1.34,.56,sand)
   p.box(0,h,0,w+.26,.15,.73,cap)
  })
 }
 for(const side of [-1,1]){
  strip(side<0?408:416,side<0?510:517,side<0?-4.69:3.62,2.31,(p,w,u)=>{
   if(side>0&&u>493&&u<501)return
   p.cyl(-w/2,.31,0,.114,.79,iron)
   p.cyl(-w/2,.12,0,.21,.31,iron)
   p.part('orb',-w/2,.73,0,.147,.14,.147,iron)
   if(side>0&&u>490&&u<493)return
   for(let j=-2;j<2;j++)p.rod(j*w/4,.31+.079*j*j,0,(j+1)*w/4,.31+.079*(j+1)**2,0,.032,iron)
  })
  for(const x of [419,440,462,482,506])lamp(place(x,side<0?-5.09:4.09))
 }
 for(const x of [532,552,571])lamp(place(x,5))
 art.level('trees',830)
 for(const side of [-1,1])for(let i=0;i<14;i++){
  const x=414+i*7.34+side*1.54
  if(side===1&&(i===0||Math.abs(x-497)<4)||side<0&&x>509)continue
  const p=place(x,side<0?-5.94:4.57),h=7.9+sin(x)
  p.cyl(0,2.94,0,.47,6.32,'#524134')
  for(let j=0;j<4;j++){
   const u=2*cos(i+j*1.57),v=2*sin(i+j*1.57)
   p.rod(0,3+j*.49,0,u,h,v,.21,'#564135')
   p.part('hedge',u,h+j*.69,v,7.16,7.12,7.4,['#4e6b33','#607f39','#537338','#739146'][j])
  }
 }
 for(const x of [527,534,544,562,571]){
  const p=place(x,11.64)
  p.cyl(0,3.19,0,.47,7.1,wood)
  for(let i=0;i<7;i++)p.part('spire',0,5.1+i*1.47,0,7.9-i,6.6-i*.51,7.9-i,i%2?'#254b3a':'#355845')
 }
 art.level('land')
}
