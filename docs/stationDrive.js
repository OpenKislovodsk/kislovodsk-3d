// Привокзальная стоянка. Южная кромка следует изгибу проезда.
const {PI,hypot,atan2,cos,sin}=Math
const blue='#30576a',dark='#27373b',sand='#b69670',light='#dac8a9'
export function stationBays(){
 return [[85,-87.8],[88,-86.4],[91,-85.4],[94,-84.2],[97,-83.4],[100,-83.1],[106,-83.8],[109,-84.7],[112,-85.7],[115,-86.7]].map(([x,z],i)=>[x,z,i%3?0:PI,1])
}
function sections(roads,draw){
 const a=roads[2720][2]
 for(let j=2;j<a.length&&a[j]<=146;j+=2){
  const x=a[j-2],z=a[j-1],u=a[j]-x,v=a[j+1]-z
  draw(x,z,hypot(u,v),atan2(v,u))
 }
}
// Стыки двух участков у башни, под навесом и перед лестницей.
const apron=[
  0,-244,17,-251,56,-260,81,-170,89,-156,95,-137,98,-121,
  61,-112,46,-115,35,-128,27,-137,18,-150,12,-162,5,-180,1,-201
]
const warm=[1,-211,19,-210,42,-174,53,-151,62,-136,68,-123,61,-112,
 46,-115,35,-128,27,-137,18,-150,12,-162,5,-180,1,-201]

export function addStationPaving(add){
 add(apron,'#aaa8a3')
 add(warm,'#cfab87')
}

export function paintStationPaving(c,fine){
 if(!fine)return
 // Фактура в координатах города без разрыва при смене масштаба.
 // Швы идут вдоль фасада, а не по строкам растра.
 c.save()
 c.beginPath()
 for(let i=0;i<apron.length;i+=2)c.lineTo(apron[i],apron[i+1])
 c.closePath()
 c.clip()
 c.translate(64,-139)
 c.rotate(-.302)
 const tile=document.createElement('canvas')
 tile.width=tile.height=128
 const g=tile.getContext('2d')
 g.fillStyle='#6353423d'
 g.fillRect(0,0,128,3)
 g.fillRect(0,64,128,3)
 g.fillRect(0,0,3,64)
 g.fillRect(64,64,3,64)
 c.fillStyle=c.createPattern(tile,'repeat')
 c.scale(.86/128,.86/128)
 c.fillRect(-17000,-23000,28000,37000)
 c.restore()
}

export function paintStationDrive(c,roads){
 c.save()
 sections(roads,(x,z,l,a)=>{
  c.save();c.translate(x,z);c.rotate(a)
  c.fillStyle='#cbb89d';c.fillRect(-.4,1.95,l+.8,4.5)
  c.fillStyle='#a1a49b';c.fillRect(-.16,1.86,l+.32,.21)
  c.restore()
 })
 c.translate(89,-110);c.rotate(.03)
 c.strokeStyle='#e8bd52';c.lineWidth=.18
 c.beginPath();c.moveTo(-10,0)
 for(let i=1;i<=14;i++)c.lineTo(-10+i*1.4,i%2?1.93:0)
 c.stroke();c.restore()
}
function rail(p,w,flowers){
 p.cyl(-w/2,.52,0,.136,1.17,dark)
 p.part('orb',-w/2,1.12,0,.18,.18,.18,dark)
 for(const h of [.19,.95])p.box(0,h,0,w+.09,.064,.06,blue)
 const n=Math.ceil(w/.5)
 for(let j=0;j<n;j++){
  const x=(j+.5)*w/n-w/(2)
  p.cyl(x,.53,0,.036,.65,blue)
  for(const d of [-1,1])p.rod(x,.81,0,x+d*w/(2*n),.94,0,.038,blue)
 }
 if(flowers){
  p.box(0,1.02,0,w*.69,.23,.33,light)
  for(let i=-3;i<=3;i++)p.part('hedge',i*w*.09,1.21,0,.38,.34,.36,flowers)
 }
}
function niche(p,w){
 p.box(0,1.13,.45,w+.18,5.4,.87,sand)
 p.box(0,3.84,.4,w+.22,.21,1.12,light)
 const r=Math.min(2.04,w*.34)
 p.box(0,.53,-.02,2*r,1.48,.09,'#8a7359')
 for(let j=0;j<12;j++){
  const a=PI*j/12,b=PI*(j+1)/12
  p.rod(r*cos(a),1.26+r*sin(a),-.14,r*cos(b),1.26+r*sin(b),-.14,.24,light)
  const h=r*sin((a+b)/2)
  p.box(r*(cos(a)+cos(b))/2,1.26+h/2,-.02,r*(cos(a)-cos(b))+.013,h,.094,'#8a7359')
 }
 for(const d of [-1,1]){
  p.box(d*r,.63,-.11,.26,1.34,.24,light)
  p.box(d*.82,.28,-.53,.16,.56,.5,dark)
 }
 for(let i=-1;i<=1;i++){
  p.box(0,.55,-.55+i*.17,2.25,.08,.14,'#774c36')
  p.box(0,.93+i*.135,-.28,2.25,.11,.08,'#774c36')
 }
 p.box(0,3.48,-.21,.22,.34,.31,'#fff4d2',0,0,1)
 p.part('pyr',0,3.71,-.21,.41,.18,.45,dark)
 for(let i=-3;i<=3;i++)p.part('hedge',i*w/7,3.97,.19,w*.23,1.04+.46*cos(i),1.44,i%2?'#486739':'#516f3b')
}
export function stationDrive(art,height,roads){
 const at=(x,z,a=0)=>art.place(x,height(x,z),z,a)
 art.identify('Привокзальная площадь')
 art.level('land',770)
 sections(roads,(x,z,len,a)=>{
  const point=(s,t)=>at(x+s*cos(a)-t*sin(a),z+s*sin(a)+t*cos(a),a)
  const n=Math.ceil(len/3.25),w=len/n
  for(let i=0;i<n;i++){
   const s=(i+.5)*w
   const p=point(s,2.83)
   p.box(0,-.45,1.23,w+.72,1.32,3.84,'#c8b195')
   rail(p.frame(0,.21,-.53),w)
   if(i%3===1){
    p.part('orb',0,.61,.16,.68,.87,.68,light)
    p.cyl(0,.96,.16,.6,.1,light)
    for(let j=-2;j<=2;j++)p.part('spire',j*.1,1.25,.16,.21,.87,.23,'#54763a',0,-j*.23)
   }
   if(x+s*cos(a)>66&&x+s*cos(a)<136)rail(point(s,-2.18),w,i%2?'#f5bb30':'#fff9ed')
  }
  const count=Math.round(len/6)||1
  for(let j=0;j<count;j++){
   const s=(j+.5)*len/count
   niche(point(s,5.73),len/count)
   if(j%2===0&&x<124){
    const p=point(s,7.39)
    p.cyl(0,4,0,.51,8,'#65503e')
    for(let k=-1;k<=1;k++)p.part('hedge',k*1.7,8.74+cos(k*2),0,5.71,6.28,5.09,k?'#436538':'#58783b')
   }
  }
 })
 const sign=at(54,-110.3,-1.82)
 sign.cyl(0,1.53,0,.081,3.16,dark)
 sign.part('cyl',0,2.17,0,.74,.07,.74,'#285397',0,0,0,PI/2)
 sign.rod(0,1.94,.053,0,2.39,.053,.046,'#ffffff')
 for(const s of [-1,1]){
  sign.rod(0,2.39,.053,.12*s,2.25,.053,.049,'#ffffff')
  sign.rod(0,2.64,0,.44*s,3.38,0,.1,'#ae2827')
 }
 sign.box(0,3.38,0,.92,.1,.1,'#ae2827')
 for(let j=0;j<12;j++)sign.box(0,2.75+j*.052,0,.045+j*.059,.056,.05,'#ffffff')
 const gate=at(65,-104.2)
 gate.box(0,.56,0,.42,1.14,.37,'#a3422e')
 gate.box(0,2.85,0,.1,3.95,.12,'#f3f0df')
 for(let j=0;j<6;j++)gate.box(0,1.4+.53*j,0,.112,.24,.132,'#b53829')
 const stop=at(73,-114,.028)
 for(const x of [-2.6,0,2.6])stop.cyl(x,1.65,0,.084,2.94,dark)
 stop.box(0,1.56,0,5.22,2.33,.063,'#698289')
 stop.box(0,.83,.55,4.65,.14,.51,'#79543f')
 stop.box(0,3.05,.8,5.86,.22,2.59,blue)
 stop.sign(0,2.78,2.09,4.31,.39,'ЖЕЛЕЗНОДОРОЖНЫЙ ВОКЗАЛ','#ffffff',blue)
 art.identify(null)
}
