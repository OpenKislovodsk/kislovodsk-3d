import {parkBuildings,parkRoads,riverAxis,spans,trail} from './narzan-valley-data.js?v=1'

export const valleyName='Экопарк «Долина нарзанов»'
export const castleName='Старый замок · Долина нарзанов'
export const springName='Нарзанные источники · Хасаут'
export const trailName='Экотропа · Долина нарзанов'
export const valleyStops=[
 [1274,valleyName,420,.62,'Ekopark Dolina Narzanov Эко парк Лахран Хасаут',[-3255,22799],-.85],
 [1275,castleName,81,.4,'Замок Воробьёва турбаза',[-3440,22653],2.36],
 [1276,springName,51,.41,'Главный Нижний серебряный источник нарзанные ванны',[-3223.72,22815.5],-.86],
 [1277,trailName,178,.56,'Семь мостов Хасаут тропа',trail[0],-.99],
 [1278,'Мосты через Хасаут',92,.46,'Горная слеза Афипс',[-2267,23296],-2.16],
 [1279,'Конец экотропы · Хасаут',250,.59,'Седьмой мост',trail.at(-1),1.95]
]
export const valleyWater=['Хасаут',8,riverAxis.flat()]
export const valleySounds=[[-3372,22709],[-3224,22816],[-3177,22826],[-3060,22907],[-2742,23109],
 [-2675,23233],[-2578,23294],[-2267,23296],[-2217,23364],[-1984,23507],[-1687,23653]]
 .map(([x,z])=>[x,z,64,.27,3,false,'honey-water.mp3'])

const {sin,cos,atan2,hypot,ceil,PI}=Math
const stone='#c4a779',trim='#dcc8a5',wood='#724b33',iron='#3b3731',glazing='#384147'
function castle(art,ground){
 art.identify(castleName)
 const f=art.place(-3440.4,ground(-3440.4,22652),22652,-.74)
 // A rounded two-storey hall with two different towers and the open entrance loggia.
 function tower(u,v,r,h){
  const t=f.frame(u,0,v)
  t.cyl(0,h/2-2,0,r*2,h+4,stone)
  t.cyl(0,.5,0,r*2+.3,1.3,'#98866d')
  t.cyl(0,h-.45,0,r*2+.46,.74,trim)
  t.cyl(0,h,0,r*2-.15,.24,'#858586')
  const count=ceil(r*6.7)
  for(let i=0;i<count;i++){
   const a=i*2*PI/count
   const edge=t.frame(r*sin(a),0,r*cos(a),-a)
   edge.box(0,h+.34,0,.49,.68,.42,trim)
   edge.box(0,h-1.14,.1,.27,.51,.24,stone)
  }
  for(let i=0;i<ceil(r*1.5);i++){
   const a=i*2*PI/ceil(r*1.5)
   const w=t.frame(r*sin(a),0,r*cos(a),-a)
   for(let y=2.3;y<h-1.5;y+=3.65){
    const width=r>3?1.02:.68
    w.box(0,y,.03,width,1.73,.1,glazing)
    w.cyl(0,y+.83,.04,width,.14,glazing)
    w.box(0,y-.95,.15,width+.28,.14,.33,trim)
    w.box(0,y,.12,.06,1.7,.06,trim)
    w.box(0,y+.2,.12,width,.06,.06,trim)
    if(r>3&&i%3===0){
     w.box(0,y-1,.58,1.9,.18,1.12,trim)
     for(let j=-3;j<=3;j++)w.box(j*.28,y-.53,1.1,.037,.8,.039,iron)
     w.box(0,y-.15,1.1,1.85,.05,.05,iron)
    }
   }
  }
 }
 tower(0,0,5.7,10.4)
 tower(6.15,-2.3,2.1,14.5)
 tower(-6.2,2.6,2.05,8.1)
 const porch=f.frame(-2,0,5.7)
 for(const side of [-1,1]){
  porch.box(2.3*side,3.3,1.4,.6,6.6,.65,stone)
  porch.box(2.3*side,1.9,.2,.46,4.2,2.6,stone)
 }
 for(const y of [3.6,6.8]){
  porch.box(0,y,1,5.1,.36,2.6,trim)
  porch.box(0,y+.9,2.3,5.1,.14,.19,stone)
  for(let i=-5;i<=5;i++)porch.box(i*.45,y+.45,2.3,.14,.84,.17,trim)
 }
 for(let i=0;i<15;i++)porch.box(-1.25,.12+i*.23,6-i*.28,2.2,.28,.35,stone)
 art.identify(null)
}

function lodge(art,ground,[id,x,z,w,d,a]){
 const f=art.place(x,ground(x,z),z,a)
 const h=w>18?4.3:3.15
 const roof=x< -3600?'#8b4939':'#3d4d48'
 const wall=x< -3600?'#d4ba8c':'#916547'
 f.box(0,h/2-2,0,w,h+4,d,wall)
 for(const side of [-1,1]){
  f.box(0,h+d*.1,side*d*.25,w+.4,.18,d*.55+.35,roof,0,0,0,side*.38)
  for(let j=0;j<Math.floor(w/3.2);j++){
   const u=(j+.5)*w/Math.floor(w/3.2)-w/2
   f.box(u,1.85,side*(d/2+.04),1.42,1.53,.15,trim)
   f.box(u,1.85,side*(d/2+.14),1.23,1.33,.06,glazing)
  }
 }
 f.box(0,h+d*.2,0,w+.45,.14,.19,roof)
 if(id===1230876519)f.sign(0,3.4,d/2+.23,6.4,.82,'НАРТСАНЭ',trim,wood,true)
}
function spring(art,ground,x,z,label,r){
 const f=art.place(x,ground(x,z),z,.81)
 art.identify(label)
 f.cyl(0,.04,0,r*2.35,.28,'#9b5437')
 f.cyl(0,.18,0,r*2,.26,'#bc6d37')
 f.cyl(0,.33,0,r*1.73,.085,'#639596')
 for(let i=0;i<18;i++){
  const a=i*PI/9
  f.part('stone',r*sin(a),.28,r*cos(a),.54,.54,.5,i%2?'#d19858':'#905637',a)
 }
 for(let i=0;i<28;i++){
  const a=i*2.4,t=r*.73*Math.sqrt(i/28)
  f.part('orb',t*sin(a),.4+.15*cos(i),t*cos(a),.116,.116,.116,'#d4e8e3')
 }
 for(const side of [-1,1])f.box(side*1.16,1.07,-r,.09,2.19,.11,iron)
 f.box(0,1.83,-r,2.45,.65,.12,wood)
 f.sign(0,1.83,-r+.065,2.38,.59,label,'#fff3d4',wood,true)
 art.identify(null)
}

function crossing(art,a,b,i){
 const [x,z,h]=a,[u,v,y]=b,length=hypot(x-u,z-v)
 const f=art.place((x+u)/2,(h+y)/2-880,(z+v)/2,atan2(v-z,u-x))
 const slope=atan2(y-h,length)
 art.identify('Мост через Хасаут № '+(i+1))
 f.box(0,-.18,0,length,.28,2.35,wood,0,slope)
 const count=ceil(length/.33)
 for(let j=0;j<count;j++){
  const t=(j+.5)/count-.5
  f.box(length*t,(y-h)*t,0,length/count+.01,.12,2.24,j%3?'#af8655':'#bc9668',0,slope)
 }
 for(const side of [-1,1]){
  for(const level of [.52,1.04])f.box(0,level,side*1.02,length,.11,.11,wood,0,slope)
  for(let j=0;j<=8;j++){
   const t=j/8-.5
   f.box(length*t,(y-h)*t+.56,side*1.02,.12,1.13,.12,wood)
  }
 }
 f.sign(0,1.13,1.11,.48,.38,String(i+1),'#f4ead5',wood,true)
 art.identify(null)
}

function facilities(art,ground){
 castle(art,ground)
 for(const b of parkBuildings)lodge(art,ground,b)
 for(const [x,z,name,r] of [[-3371.84,22708.69,'Железный источник',1.18],
  [-3223.72,22815.5,'Главный источник',1.72],[-3177.33,22826.19,'Нижний источник',1.42],
  [-2250.15,23275.11,'Горная слеза',.77],[-2246.4,23386.04,'Афипс',.71]])spring(art,ground,x,z,name,r)
 const tower=art.place(-3080,ground(-3080,22925),22925,.32)
 art.identify('Страж долины')
 tower.box(0,5,0,4.4,13,4.4,stone)
 tower.box(0,11.48,0,4.85,.57,4.85,trim)
 for(let j=0;j<4;j++){
  const face=tower.frame(0,0,0,j*PI/2)
  for(let k=-2;k<=2;k++)face.box(k*.94,12,2.12,.47,.87,.57,stone)
  for(const y of [4.8,8.1])for(const x of [-.8,.8])face.box(x,y,2.22,.37,1.31,.06,glazing)
 }
 art.identify('Нарзанные ванны')
 for(const [x,z] of [[-3164,22846],[-3159,22849]]){
  const f=art.place(x,ground(x,z),z,.35)
  f.cyl(0,.19,0,5.1,.82,wood)
  f.cyl(0,.62,0,4.6,.1,'#629497')
  for(let k=0;k<4;k++)f.box(0,.11+k*.14,3.3-k*.23,1.22,.24,.28,trim)
 }
 // The entry court, parking bays and open shelters beside the river.
 for(const [x,z] of [[-3273,22797],[-3256,22806],[-3240,22818],[-3112,22912],[-3084,22906]]){
  const f=art.place(x,ground(x,z),z,.56)
  for(const a of [-2.2,2.2])for(const b of [-1.6,1.6])f.box(a,1.2,b,.15,2.8,.15,wood)
  f.part('pyr',0,3.19,0,5.8,1.4,4.6,'#624734')
  f.box(0,.79,0,2.8,.12,.84,wood)
  for(const side of [-1,1])f.box(0,.48,side*.89,2.83,.12,.34,wood)
 }
 const parking=art.place(-3000,ground(-3000,22918),22918,-.35)
 for(let i=-4;i<=4;i++){
  const [x,,z]=parking.world(i*3,0,0)
  const bay=art.place(x,ground(x,z),z,-.35)
  bay.box(0,-.13,0,3,.49,5.5,'#8f8c84')
  bay.box(1.46,.125,0,.09,.025,5.5,'#e4dec2')
 }
 art.identify(trailName)
 const gate=art.place(trail[0][0],ground(...trail[0]),trail[0][1],1.8)
 for(const side of [-1,1])gate.box(side*2.1,1.48,0,.22,3.4,.23,wood)
 gate.box(0,3.09,0,4.85,.25,.6,wood)
 gate.sign(0,2.67,.12,4.09,.6,'Долина нарзанов',trim,wood,true)
 art.identify(null)
}

export function valleyForest(city,roadAt){
 // Dense groves surround the old castle and continue up the shaded southern bank.
 for(const [cx,cz,rx,rz] of [[-3550,22643,100,61],[-3445,22645,66,48],[-3346,22714,103,65],
  [-3138,22906,117,58],[-2910,22942,94,55],[-2820,23032,108,72],[-2610,23108,98,114],
  [-2563,23355,98,78],[-2310,23380,91,82],[-2076,23463,79,61],[-1725,23688,93,90]]){
  for(let x=-rx;x<rx;x+=8)for(let z=-rz;z<rz;z+=8){
   if((x/rx)**2+(z/rz)**2>1)continue
   const u=Math.round(cx+x+2.3*sin(z+x)),v=Math.round(cz+z+2.8*cos(x-z))
   if(roadAt(u,v,6,true)||hypot(u+3440,v-22653)<22||hypot(u+3200,v-22823)<38)continue
   if(parkBuildings.some(([,a,b,w])=>hypot(u-a,v-b)<w*.68+3))continue
   if(riverAxis.some(([a,b])=>hypot(u-a,v-b)<13))continue
   city.trees.push(u,v)
  }
 }
}

export function buildValley(road,art,terrain,roadMesh,indexRoad){
 const ground=(x,z)=>terrain.surface(x,z,true)
 const water=riverAxis.slice(20)
 const sections=[[-5,-.3],[-4,.15],[-3.1,.21],[0,.26],[3.1,.21],[4,.15],[5,-.3]]
 const shades=['#928977','#c0b9a0','#84a3a4','#54888b','#84a3a4','#c0b9a0','#928977']
 function sample(points,step){
  const result=[]
  for(let i=1;i<points.length;i++){
   const [x,z]=points[i-1],[u,v]=points[i],count=ceil(hypot(x-u,z-v)/step)
   for(let j=0;j<count;j++){
    const a=x+(u-x)*j/count,b=z+(v-z)*j/count
    result.push([a,b,ground(a,b)+880])
   }
  }
  result.push([...points.at(-1),ground(...points.at(-1))+880])
  return result
 }
 const channel=sample(water,1.7)
 const river=roadMesh(channel,sections,shades)
 river.name='Хасаут'
 road.add(river)
 const paths=[...parkRoads,[2.1,trailName,trail]]
 const tracks=[]
 for(const [width,name,points] of paths){
  const track=sample(points,1.45),w=width/2
  const color=width<3?'#b5a078':'#9f988a'
  if(name===trailName){
   let distance=0
   const lengths=track.map(([x,z],i)=>i?distance+=hypot(x-track[i-1][0],z-track[i-1][1]):0)
   for(const [i,[start,end]] of spans.entries()){
    const a=lengths.findIndex(n=>n>=start),b=lengths.findIndex(n=>n>=end)
    const y=Math.max(...track.slice(a,b+1).map(p=>p[2]))+.72
    // Extend a graded approach where the coarse height field makes the bank too steep.
    for(let j=0;j<track.length;j++){
     const d=Math.max(0,lengths[a]-lengths[j],lengths[j]-lengths[b])
     if(d<40)track[j][2]+=(y-track[j][2])*(1-d/40)
    }

   }
   for(const direction of [1,-1]){
    for(let i=direction>0?1:track.length-2;i>=0&&i<track.length;i+=direction){
     const prev=i-direction
     const fall=.32*Math.abs(lengths[i]-lengths[prev])
     track[i][2]=Math.max(track[i][2],track[prev][2]-fall)
    }
   }
   for(const [i,[start,end]] of spans.entries()){
    const a=lengths.findIndex(n=>n>=start),b=lengths.findIndex(n=>n>=end)
    crossing(art,track[a],track[b],i)
   }
   for(let i=0;i<track.length;i+=3){
    const [x,z,h]=track[i],base=ground(x,z)
    const lift=h-880-base
    if(lift>.6){
     const [a,b]=track[Math.min(track.length-1,i+1)]
     const f=art.place(x,base,z,atan2(b-z,a-x))
     f.box(0,lift*.5,0,.29,lift+.1,1.8,wood)
     f.box(0,lift-.1,0,4.6,.28,2.3,wood,0,atan2(track[Math.min(track.length-1,i+1)][2]-h,hypot(a-x,b-z)))
    }
   }
  }
  const path=roadMesh(track,[[-w-.48,-.24],[-w,.1],[0,.16],[w,.1],[w+.48,-.24]],
    ['#9c906c',color,color,color,'#9c906c'])
  path.name=name||'Дорога в Долине нарзанов'
  road.add(path)
  tracks.push([track,width<3])
 }
 for(const [points,foot] of tracks)indexRoad(points,foot)
 art.level('land',1750)
 for(let i=2;i<channel.length-1;i+=4){
  const [x,z]=channel[i],[u,v]=channel[i+1]
  const angle=atan2(v-z,u-x)
  for(const side of [-1,1]){
   const r=3.3+1.4*sin(i*.34+side)
   const a=x-r*sin(angle)*side,b=z+r*cos(angle)*side
   const f=art.place(a,ground(a,b),b,angle)
   f.part('stone',0,.15,0,1.25+.92*cos(i)**2,.84+.36*sin(i)**2,1.3,
    i%3?'#938c7d':'#b7afa0',.32*i)
  }
 }
 facilities(art,ground)
}
