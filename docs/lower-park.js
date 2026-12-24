// Lower Park from the Colonnade to the Mirror Pond. Ground observations:
// https://yandex.com/maps/11062/kislovodsk/?ll=42.71940%2C43.89566&z=17&l=sat
// Positions of the surfaced walks use the existing map centrelines.
import {bench,lamp} from './kurortNorth.js?v=2'
import {mirrorPondOutline} from './glass-stream.js?v=3'

const {hypot,atan2,min,max,cos,sin}=Math
const red='#b38b68',gravel='#bb9873',stone='#ccc0aa'
const entrance=[-248,67,-254,88,-255,91,-235,140,-218,176,-205,235,-197,262]
const valley=[-197,262,-164,369,-114,485,-62,540]
const high=[-208,265,-177,375,-123,504,-97,540,-81,551,-63,555]
const cross=[-274,192,-248,196,-224,214,-208,265]
const paved=[-96,567,-32,638,7,683,9,659,18,623]
const northFork=[-63,555,-63,563,-35,584,12,625,18,623]
const pondWalk=[-1,753,10,739,23,724,34,730,45,745,28,766,36,776,41,791,49,817,52,822]
const upperEntrance=[-209,129,-200,134,-190,150,-186,166,-185,170,-174,209]
const border=[-274,192,-226,249,-216,281,-161,444,-141,496,-122,544,-106,560,-96,567]
const calendar=[-164,369,-143,362,-121,355,-116,353]
const river=[129,857,110,854,87,855,68,853,60,838,59,819,58,802,72,762,60,667,21,618,-64,549,-117,502,-173,372,-196,288,-217,209,-228,180,-241,167]
const walks=[[entrance,4.2],[valley,4.35],[high,3.55],[cross,2.5],[paved,3.65],
 [northFork,3.35],[pondWalk,2.75],[upperEntrance,2.7],[border,3.3],[calendar,2.72]]
const walls=[
 [-225,156,-218,173,.36],[-205,214,-198,240,.37],
 [-178,312,-169,346,.42],[-136,431,-123,465,.68],
 [-53,571,-40,584,.44],[-21,613,-11,626,.42],
 [5,653,3,673,.39]
]
const glades=[
 [-156,356,9,12],[-154,487,14,8],[-74,591,13,11],
 [6,646,8,13],[11,712,11,12],[20,731,14,9],
 [31,775,9,11],[41,807,7,9]
]
const ellipse=(x,z,[u,v,a,b])=>((x-u)/a)**2+((z-v)/b)**2<1
const shadePolygons=[
 [-213,267,-201,273,-180,351,-183,388,-202,364,-222,302],
 [-160,385,-146,411,-112,472,-110,492,-132,491,-165,434],
 [-89,510,-69,531,-56,550,-48,568,-79,563,-92,541],
 [-49,606,-34,611,-3,646,1,665,-23,651,-54,632],
 [65,656,81,682,86,735,84,771,72,769,62,735,60,693],
 [67,775,81,798,84,819,81,844,68,839,61,806]
]

function nearest(x,z,line){
 let best=Infinity
 for(let i=2;i<line.length;i+=2){
  const u=x-line[i-2],v=z-line[i-1],dx=line[i]-line[i-2],dz=line[i+1]-line[i-1]
  const t=max(0,min(1,(u*dx+v*dz)/(dx*dx+dz*dz)))
  best=min(best,hypot(u-dx*t,v-dz*t))
 }
 return best
}

// Coarse elevation samples on the two sides of the pond disagree by
// several metres. The surrounding paved terrace and its coping are level.
export function mirrorPondGrade(x,z,raw){
 const edge=max(-4-x,x-44,718-z,z-778,0)
 if(edge>=22)return raw
 const t=edge/22,blend=1-t*t*(3-2*t)
 return raw+(-37.65-raw)*blend
}

export function prepareLowerPark(city,map){
 // Fill gaps in wooded slopes, keeping the riverside and the surveyed glades open.
 // The picked transects are on slopes, above the valley walking loop.
 const groves=[[-201,315,11,37],[-163,434,14,33],[-129,507,14,23],
  [-78,603,19,23],[-40,650,15,25],[-23,712,13,18],
  [76,702,13,40],[74,788,14,26],[93,820,14,29]]
 const links=[]
 for(const [w,,a] of [...map.p,...map.r]){
  if(a.some((q,i)=>i%2===0&&q>-299&&q<190&&a[i+1]>105&&a[i+1]<895))
   links.push([a,max(2.5,w/2+1.55)])
 }
 for(const [,a,w=1] of map.w){
  if(a.some((q,i)=>i%2===0&&q>-299&&q<190&&a[i+1]>105&&a[i+1]<895))
   links.push([a,4.2*w+3])
 }
 for(const a of map.lake){
  if(a.some((q,i)=>i%2===0&&q>-299&&q<190&&a[i+1]>105&&a[i+1]<895))
   links.push([a,6.4])
 }
 const occupied=[]
 for(let i=0;i<city.trees.length;i+=2){
  const x=city.trees[i],z=city.trees[i+1]
  if(x>-285&&x<175&&z>180&&z<915)occupied.push([x,z])
 }
 const newTrees=new Set()
 for(const [u,v,a,b] of groves)for(let i=0;i<17;i++){
  const angle=i*2.3999632+.024*v,d=Math.sqrt((i+.6)/17)
  const x=Math.round(u+a*d*cos(angle)),z=Math.round(v+b*d*sin(angle))
  if(glades.some(g=>ellipse(x,z,g))||links.some(([line,width])=>nearest(x,z,line)<width)||
     occupied.some(([u,v])=>hypot(x-u,z-v)<5.6))continue
  occupied.push([x,z]);city.trees.push(x,z);newTrees.add(x+','+z)
 }
 return newTrees
}

export function paintLowerPark(c,real,fine){
 function trace(a,close=false){
  c.beginPath();c.moveTo(a[0],a[1])
  for(let i=2;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  if(close)c.closePath()
 }
 function line(a,w,color){
  trace(a);c.strokeStyle=color;c.lineWidth=w;c.stroke()
 }
 c.save()
 c.setLineDash([]);c.lineJoin='round';c.lineCap='round'
 function channel(){
  c.beginPath();c.moveTo(river[0],river[1])
  for(let i=2;i<river.length-2;i+=2)
   c.quadraticCurveTo(river[i],river[i+1],(river[i]+river[i+2])/2,(river[i+1]+river[i+3])/2)
  c.lineTo(river.at(-2),river.at(-1))
 }
 // River colours follow shaded water and exposed banks under the trees.
 channel()
 for(const [width,color] of [[8.47,'#8d8970'],[7.2,'#7a7c66'],[5.9,real?'#58706a':'#648681'],[3.6,real?'#465e59':'#537773']]){
  c.strokeStyle=color;c.lineWidth=width;c.stroke()
 }
 if(fine){c.setLineDash([1.4,2.25]);c.strokeStyle='#a8b2a250';c.lineWidth=.16;c.stroke();c.setLineDash([])}
 for(const a of shadePolygons){
  trace(a,true)
  c.fillStyle=real?'#56482c24':'#6370442b';c.fill()
 }
 for(const [a,w] of walks.slice(0,4).concat(walks.slice(5,6),walks.slice(7,9))){
  line(a,w+.14,real?'#887b60':'#a2987b')
  line(a,w-.31,real?red:gravel)
  line(a,w*.64,real?gravel:'#c3a57e')
 }
 for(const a of [paved,pondWalk,calendar]){
  const asphalt=a===paved,w=asphalt?4.1:a===calendar?2.7:3.09
  line(a,w+.31,stone)
  line(a,w-.13,asphalt?(real?'#7e7d7d':'#8f9393'):(real?'#aa9d8c':'#bdad9a'))
  if(fine&&!asphalt){
   c.setLineDash([.025,.34]);line(a,w-.18,'#4e474230');c.setLineDash([])
  }
 }
 // Rectangular pavers follow the pond's stone edge rather than leaving
 // a strip of lawn between the waterside walk and coping.
 trace(mirrorPondOutline.flat(),true)
 c.lineWidth=3.6;c.strokeStyle=real?'#aa9f8d':'#bdad9a';c.stroke()
 c.fillStyle='#596b61';c.fill()
 if(fine){
  c.setLineDash([.032,.34])
  c.strokeStyle='#736a5944';c.lineWidth=3.2;c.stroke()
  c.setLineDash([])
  c.fill()
 }
 // The asphalt markings follow the fork, which remains pedestrian-only.
 if(fine){
  c.setLineDash([.56,.45])
  line([-11,658,-2,668,2,674,7,683,9,659,18,623],.085,'#e1ded4')
  c.setLineDash([])
 }
 c.restore()
}

export function lowerParkDetails(art,height){
 const at=(x,z,a=0)=>art.place(x,height(x,z),z,a)
 art.level('land',510)
 for(const [x,z,a] of [[-230,143,1.15],[-209,223,1.27],[-193,294,1.19],
  [-157,390,1.2],[-131,460,1.1],[-101,505,.77],[-62,558,.47],[-33,624,.81],
  [5,662,1.75],[30,719,.34],[42,750,.92],[44,801,1.83]])bench(at(x,z,a),true)
 for(const [x,z] of [[-226,149],[-206,232],[-195,291],[-155,397],
  [-126,465],[-81,526],[-58,567],[-22,634],[28,721],[43,755]])lamp(at(x,z,.3))
 for(const [x,z,u,v,h] of walls){
  const dx=u-x,dz=v-z,d=hypot(dx,dz),n=Math.ceil(d/1.66)
  for(let j=0;j<n;j++){
   const a=x+dx*(j+.5)/n,b=z+dz*(j+.5)/n
   const f=at(a,b,atan2(dz,dx))
   f.box(0,h*.5-.22,0,d/n+.026,h+.44,.44,j%3?'#a5957e':'#b3a188')
   f.box(0,h+.043,0,d/n+.034,.14,.52,'#b8ac96')
  }
 }
 const colors=['#536540','#677449','#5b7047','#74794c']
 for(const [x,z,n,a] of [[-235,181,6,1.2],[-169,312,7,1.24],[-155,393,6,1.1],[-114,457,6,1.15],
  [-47,575,7,.57],[-26,607,5,.82],[-9,647,6,1.03],[36,694,7,1.4],[47,780,6,2.02]]){
  for(let i=0;i<n;i++){
   const q=i*1.65,u=x+q*cos(a),v=z+q*sin(a),p=at(u,v,a)
   if(walks.some(([line,w])=>nearest(u,v,line)<w/2+1.2))continue
   p.part('hedge',0,.31,0,1.62,.81+.24*sin(i+x),1.34,colors[i%4],sin(i))
   if(i%3===1)for(const s of [-1,1])p.part('orb',s*.36,.57,.37,.21,.18,.19,i%2?'#e5d7b6':'#c8897a')
  }
 }
 art.level('land')
}
