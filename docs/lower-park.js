// Lower Park from the Colonnade to the Mirror Pond. Ground observations:
// https://yandex.com/maps/11062/kislovodsk/?ll=42.71940%2C43.89566&z=17&l=sat
// Positions of the surfaced walks use the existing map centrelines.
import {bench,lamp} from './kurortNorth.js?v=5'
import {mirrorPondOutline} from './glass-stream.js?v=6'

const {hypot,min,max,cos,sin}=Math
const terrenkur='#ac8268',gravel='#b89b7e',stone='#c6bbae'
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
const glades=[
 [-156,356,9,12],[-154,487,14,8],[-74,591,13,11],
 [6,646,8,13],[11,712,11,12],[20,731,14,9],
 [31,776,9,11],[48,817,11,10],[-118,351,17,15],[-187,131,16,19]
]
const ellipse=(x,z,[u,v,a,b])=>((x-u)/a)**2+((z-v)/b)**2<1
// Canopy masses read from the satellite image. Ground photos show mostly
// tall broadleaves along the valley, with evergreens around the pond and
// a separate planted alley. Individual trees in the woodland are estimated.
const groves=[
 // Смыкающиеся группы у Читальни и по обеим сторонам Ольховки.
 [-194,286,32,40],[-178,321,35,38],[-162,398,32,46],
 [-121,425,28,51],[-106,469,32,34],[-90,509,30,39],
 [-133,385,17,20],[-204,347,26,47],
 [-233,242,13,29],[-207,312,17,44],[-188,401,19,46],
 [-157,430,18,44],[-123,506,17,32],[-156,523,17,39],
 [-81,591,22,33],[-44,643,20,33],[-26,708,17,36],
 [80,694,20,48],[91,755,25,38],[85,810,21,42],[108,856,28,32]
]
// Open forecourt and the paving along the western bank visible from above.
// The pond mesh and its coping cover the interior of this paving.
const pondTerrace=[
 -8,768,-6,758,0,748,8,741,17,733,23,724,30,718,30,710,
 36,708,39,719,45,729,46,735,42,742,36,748,32,754,23,760,
 15,765,7,772,-1,774
]

// Smooth the surveyed river centerline before offsetting the two banks.
// The exposed bed is wider on one side of the channel near the bridge.
const riverSamples=[]
let start=river.slice(0,2)
for(let i=2;i<river.length-2;i+=2){
 const x=river[i],z=river[i+1]
 const end=[(x+river[i+2])/2,(z+river[i+3])/2]
 const steps=Math.ceil((hypot(x-start[0],z-start[1])+hypot(x-end[0],z-end[1]))/2)
 for(let j=0;j<steps;j++){
  const t=j/steps,u=1-t
  riverSamples.push([u*u*start[0]+2*t*u*x+t*t*end[0],u*u*start[1]+2*t*u*z+t*t*end[1]])
 }
 start=end
}
riverSamples.push(start,river.slice(-2))

function banks(width,amount){
 const pair=side=>riverSamples.map(([x,z],i)=>{
  const [a,b]=riverSamples[max(0,i-1)],[u,v]=riverSamples[min(riverSamples.length-1,i+1)]
  const dx=u-a,dz=v-b,scale=hypot(dx,dz)||1
  const ledge=max(0,1-Math.abs(z-821)/22)
  const w=width+amount*(.28*cos(z*.68+side)+.16*sin(z*1.49)+.46*cos(z*.137+side))
   +ledge*(side>0?1.6:.54)*amount
  const bank=x+side*dz*w/scale
  return [width<2&&Math.abs(z-822)<4?min(60.7,bank):bank,z-side*dx*w/scale]
 })
 return pair(1).concat(pair(-1).reverse()).flat()
}
const bed=banks(3.42,1.26),shallows=banks(2.64,.76),wetChannel=banks(1.84,.63)

export function lowerParkClearing(x,z){
 if(x< -9||x>47||z<707||z>775)return false
 let inside=false
 for(let i=0,j=pondTerrace.length-2;i<pondTerrace.length;j=i,i+=2){
  const u=pondTerrace[i],v=pondTerrace[i+1],a=pondTerrace[j],b=pondTerrace[j+1]
  if((v>z)!==(b>z)&&x<(a-u)*(z-v)/(b-v)+u)inside=!inside
 }
 return inside
}

function nearest(x,z,line){
 let best=Infinity
 for(let i=2;i<line.length;i+=2){
  const u=x-line[i-2],v=z-line[i-1],dx=line[i]-line[i-2],dz=line[i+1]-line[i-1]
  const t=max(0,min(1,(u*dx+v*dz)/(dx*dx+dz*dz||1)))
  best=min(best,hypot(u-dx*t,v-dz*t))
 }
 return best
}

// Coarse elevation samples on the two sides of the pond disagree by
// several metres. The surrounding paved terrace and its coping are level.
export function mirrorPondGrade(x,z,raw){
 const edge=max(-8-x,x-46,718-z,z-773,0)
 if(edge>=22)return raw
 const t=edge/22,blend=1-t*t*(3-2*t)
 return raw+(-37.65-raw)*blend
}

export function lowerParkCanopy(x,z,seed){
 if(!groves.some(g=>ellipse(x,z,g)))return null
 const a=seed%20,byWater=x>47&&z>650
 const kind=a<3?'birch':a<(byWater?8:5)?'spruce':a<11?'ash':'beech'
 return {kind,height:(kind==='spruce'?10:12)+(seed%27)*.32}
}

export function prepareLowerPark(city,map){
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
 // Берега у Читальни граничат с павильонами. Не заполняем их кронами.
 for(const [,,,,,a] of city.b){
  if(a.some((x,i)=>i%2===0&&x> -269&&x<0&&a[i+1]>220&&a[i+1]<610))links.push([a,4.2])
 }
 const occupied=[]
 for(let i=0;i<city.trees.length;i+=2){
  const x=city.trees[i],z=city.trees[i+1]
  if(x>-285&&x<175&&z>180&&z<915)occupied.push([x,z])
 }
 for(const [u,v,a,b] of groves){
  const samples=Math.ceil(a*b*.098)
  for(let i=0;i<samples;i++){
   const angle=i*2.3999632+.024*v,d=Math.sqrt((i+.6)/samples)
   const x=Math.round(u+a*d*cos(angle)),z=Math.round(v+b*d*sin(angle))
   if(!ellipse(x,z,[u,v,a,b])||lowerParkClearing(x,z)||glades.some(g=>ellipse(x,z,g))||
      hypot(x+116,z-353)<24||hypot(x+101,z-441)<14||hypot(x+66,z-499)<14||
      links.some(([line,width])=>nearest(x,z,line)<width)||
      occupied.some(([u,v])=>hypot(x-u,z-v)<4.8))continue
   occupied.push([x,z]);city.trees.push(x,z)
  }
 }
}

export function paintLowerPark(c,real,fine,tileX,tileZ,half){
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
 // Tree cover is continuous on the slopes, with lighter, leaf-strewn
 // openings on the valley floor. Keep the actual paths legible above it.
 for(const [x,z,a,b] of groves){
  c.save();c.translate(x,z);c.scale(a,b)
  const g=c.createRadialGradient(0,0,.18,0,0,1)
  g.addColorStop(0,real?'#66543662':'#64694260')
  g.addColorStop(.58,real?'#6d5a3854':'#6372474a')
  g.addColorStop(1,'#66543600')
  c.fillStyle=g;c.fillRect(-1,-1,2,2)
  c.restore()
 }
 // The bed and darker current follow separate irregular edges. Light
 // patches at the bridge mark flat exposed rock rather than a solid curb.
 for(const [a,color] of [[bed,'#827d68'],[shallows,real?'#706e5c':'#7e806b'],
  [wetChannel,real?'#516a62':'#688781']]){
  trace(a,true);c.fillStyle=color;c.fill()
 }
 if(fine&&tileX+half>49&&tileX-half<65&&tileZ+half>791&&tileZ-half<850){
  for(let i=0;i<35;i++){
   const z=793+i*1.53,x=riverSamples.find(([,v])=>v<=z)?.[0]??59
   const t=sin(i*7.9),w=.28+.47*(.5+.5*cos(i*3.7))
   for(const side of [-1,1]){
    const u=x+side*(2.55+.48*t)-.31
    trace([u-w,z-.35,u+.42*w,z-.49,u+w,z+.02,u+.24*w,z+.38,u-.47*w,z+.33],true)
    c.fillStyle=['#a39980','#898472','#b0a58d','#96927d'][i%4];c.fill()
   }
  }
 }
 for(const [a,w] of walks.slice(0,4).concat(walks.slice(5,6),walks.slice(7,9))){
  line(a,w+.14,real?'#887b60':'#a2987b')
  line(a,w-.18,real?terrenkur:gravel)
 }
 for(const a of [paved,pondWalk,calendar]){
  const asphalt=a===paved,w=asphalt?4.1:a===calendar?2.7:3.09
  line(a,w+.31,stone)
  line(a,w-.13,asphalt?(real?'#7e7d7d':'#8f9393'):(real?'#aa9d8c':'#bdad9a'))
  if(fine&&!asphalt){
   c.setLineDash([.025,.34]);line(a,w-.18,'#4e474230');c.setLineDash([])
  }
 }
 trace(pondTerrace,true)
 c.fillStyle=real?'#ac8b7a':'#baa292';c.fill()
 if(fine&&tileX+half>-9&&tileX-half<47&&tileZ+half>709&&tileZ-half<775){
  c.save();c.clip();c.beginPath()
  const left=max(-9,tileX-half),right=min(47,tileX+half)
  const first=max(0,Math.floor((tileZ-half-709)/.28))
  const last=min(236,Math.ceil((tileZ+half-709)/.28))
  for(let row=first;row<last;row++){
   const z=709+row*.28,offset=row%2*.245-9
   c.moveTo(left,z);c.lineTo(right,z)
   for(let x=offset+Math.ceil((left-offset)/.49)*.49;x<right;x+=.49){
    c.moveTo(x,z);c.lineTo(x,z+.28)
   }
  }
  c.lineWidth=.023;c.strokeStyle='#6f635549';c.stroke()
  c.restore()
 }
 trace(mirrorPondOutline.flat(),true)
 c.lineWidth=2.8;c.strokeStyle=real?'#a78c7c':'#bba395';c.stroke()
 c.fillStyle='#596b61';c.fill()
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
 const colors=['#4b6039','#637346','#586947','#526344']
 for(const [x,z,n,a] of [[-226,194,9,1.1],[-170,319,10,1.24],[-135,450,8,1.1],
  [-47,585,7,.76],[-24,616,7,1.02],[40,697,8,1.22],[45,782,7,1.85]]){
  for(let i=0;i<n;i++){
   const q=i*1.63,u=x+q*cos(a)+.66*sin(i*2.1),v=z+q*sin(a)+.5*cos(i*3.1)
   if(walks.some(([line,w])=>nearest(u,v,line)<w/2+2.1))continue
   const f=at(u,v,a),h=.34+.49*(.5+.5*sin(i*2.3+x))
   f.part('parkShrub',0,h*.4,0,1.25+.55*cos(i*1.7),h,1.1,colors[i%4],sin(i))
  }
 }
 art.level('land')
}
