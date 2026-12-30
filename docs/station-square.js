// The clock, inspection pavilion and the entrance to the pedestrian
// underpass are on different levels. All dimensions below are local metres.
import {apronCoordinates,landing,stepsAngle,stepsCount,stepsRise,stepsRun} from './vokzalnaya.js?v=21130'
const {cos,sin,abs,PI,floor,min,max}=Math
const limestone='#d7c8b2',edging='#ebe0c9',ash='#a39381',iron='#4d504d',steel='#999d97',ochre='#f6cc4b'
const underpassAngle=-.62
const subwayTop=landing(-144)-stepsRise+.20
const stairTop=landing(-137)+.06
const downCount=17,downRun=.36,downRise=.162
function subway(x,z){
 const dx=x-34,dz=z+144,a=cos(underpassAngle),b=sin(underpassAngle)
 return [dx*a+dz*b,dz*a-dx*b]
}
// Cut only the opening under the steps in the high-resolution terrain.
// The wide stone rim covers the transition to the metre grid.
export function stationPaving(x,z,height){
 const y=height(x,z)+.05
 if(x>24&&x<44&&z> -154&&z< -134){
  const [u,v]=subway(x,z)
  if(abs(u)<5.4&&abs(v)<3.65)return min(y,subwayTop-.46-min(downCount,max(0,4.4-u)/downRun)*downRise)
  if(abs(u)<6.5&&abs(v)<4.9)return min(y,subwayTop-.055)
 }
 if(x>46&&x<66&&z> -147&&z< -127){
  const [u,v]=apronCoordinates(x,z)
  if(abs(v)<6.6&&abs(u)<2.45)return min(y,stairTop-stepsRise-.12)
 }
 return y
}
export function squareFloor(x,z){
 if(x>24&&x<44&&z> -154&&z< -134){
  const [u,v]=subway(x,z)
  if(abs(u)<=6.4&&abs(v)<=4.8){
   if(abs(u)>4.4||abs(v)>2.7)return subwayTop
   return subwayTop-min(downCount,max(0,1+floor((4.4-u)/downRun)))*downRise
  }
 }
 if(x>46&&x<66&&z> -147&&z< -127){
  const [u,v]=apronCoordinates(x,z)
  if(abs(v)<7.75&&abs(u)<3.5){
   const n=max(0,min(stepsCount,1+floor((u/stepsRun+.5)*stepsCount)))
   return stairTop-stepsRise+n*stepsRise/stepsCount
  }
 }
}
// Carved stone pylons with three fluted light fittings at the stair head.
function pylon(p){
 const metal='#8b744f'
 p.box(0,3.54,0,.59,7.1,.59,'#bdab89')
 for(const [h,w,d] of [[.42,1.08,.88],[.94,.97,.18],[1.13,.77,.23],[6.71,.73,.19],[6.92,.88,.25],[7.13,1.01,.18]]){
  p.box(0,h,0,w,d,w,limestone)
 }
 for(const s of [-1,1])for(const x of [-.22,.22])p.box(x,3.96,s*.302,.043,5.3,.026,edging)
 for(const i of [-1,0,1]){
  const h=i?8.65:9.33,x=i*.88
  if(i){
   p.rod(0,7.28,0,x,8,0,.103,metal)
   p.rod(0,7.84,0,x,8.31,0,.064,metal)
  }
  p.cyl(x,i?8.31:8.09,0,.069,i?.84:2.1,metal)
  p.cyl(x,h-.41,0,.26,.18,metal)
  p.part('cup',x,h,0,.31,.74,.31,'#fff0c8',0,0,2)
  p.cyl(x,h+.41,0,.39,.082,metal)
  p.part('orb',x,h+.55,0,.117,.23,.117,metal)
  for(const s of [-1,1])p.rod(x+s*.11,h-.38,0,x+s*.16,h+.38,0,.028,metal)
 }
}
function barrier(p,length){
 const n=Math.ceil(length/2.5),w=length/n
 for(let j=0;j<=n;j++){
  const x=j*w
  p.box(x,1,0,.065,2.1,.065,steel)
  p.box(x,.082,0,.34,.16,.51,'#8e8d86')
  if(j===n)break
  for(const y of [.23,.83,1.41,1.93])p.box(x+w/2,y,0,w,.027,.039,steel)
  for(let k=1;k<11;k++)p.box(x+w*k/11,1.06,0,.018,1.7,.018,steel)
 }
}
function descent(art){
 const p=art.place(34,subwayTop,-144,underpassAngle)
 // Paved surround, granite coping and a recessed, shaded bottom landing.
 for(const s of [-1,1]){
  p.box(0,-.42,s*3.75,12.8,.84,2.1,limestone)
  p.box(5.4*s,-.42,0,2,.84,5.4,limestone)
  p.box(0,-1.23,s*2.83,9.12,4,.28,'#b3ada3')
  p.box(0,.81,s*2.83,9.31,.1,.38,ash)
  p.box(0,.874,s*2.83,9.34,.039,.41,edging)
  for(let j=-4;j<=4;j++)p.box(j,.38,s*2.981,.015,.76,.019,ash)
  p.rod(4.36,.71,s*2.52,-1.75,-2.05,s*2.52,.053,iron)
  p.rod(-1.75,-2.05,s*2.52,-4.23,-2.05,s*2.52,.053,iron)
  for(let j=0;j<5;j++)p.rod(4.28-1.42*j,.67-.64*j,s*2.52,4.28-1.42*j,.55-.64*j,s*2.73,.049,iron)
  p.cyl(4.38,1.12,2.82*s,.1,1.86,iron)
  p.part('cup',4.38,2.15,2.82*s,.32,.56,.32,'#fff8dd',0,0,2)
  p.cyl(4.38,2.47,2.82*s,.31,.06,iron)
 }
 p.box(-4.53,-1.23,0,.26,4,5.68,'#b3ada3')
 p.box(-4.53,.81,0,.39,.1,5.98,ash)
 p.box(-4.53,.874,0,.41,.039,6,edging)
 p.box(-4.37,-1.55,0,.084,2.45,5.34,'#343332')
 p.box(-3.04,-downCount*downRise-.071,0,2.79,.141,5.41,'#76726e')
 for(let j=0;j<downCount;j++){
  const x=4.4-(j+.5)*downRun,h=-(j+1)*downRise
  p.box(x,h-.12,0,downRun+.005,.24,5.41,'#b4a893')
  p.box(x-downRun/2+.033,h+.006,0,.065,.016,5.4,j===0||j===16?ochre:edging)
 }
 for(const v of [-2.21,-1.58])p.rod(4.42,.022,v,-1.7,-2.73,v,.12,steel)
}
export function stationSquare(art,height){
 art.level('public',980)
 const p=art.place(56,stairTop,-137,stepsAngle)
 const w=stepsRun/stepsCount
 for(let i=0;i<stepsCount;i++){
  const u=(i+.5)*w-stepsRun/2,h=(i+1-stepsCount)*stepsRise/stepsCount
  p.box(u,h-.69,0,w+.006,1.38,15.54,ash)
  p.box(u,h-.032,0,w+.01,.064,15.58,limestone)
  p.box(u-w/2+.04,h+.007,0,.085,.014,15.53,i===0||i===stepsCount-1?ochre:edging)
  for(let k=-6;k<=6;k++)p.box(u,h+.005,k*1.14,w,.009,.014,ash)
 }
 for(const side of [-1,1]){
  const h=side<0?-stepsRise:0
  p.box(side*(stepsRun/2+.91),h-.29,0,1.83,.58,15.55,limestone)
  p.box(0,-.34,side*7.82,5.1,2.2,.54,ash)
  p.box(0,.78,side*7.82,5.22,.135,.65,edging)
  pylon(p.frame(1.46,0,side*7.82))
 }
 for(const z of [-3.66,-3.04])p.rod(-1.73,-1.08,z,1.75,.093,z,.156,steel)
 descent(art)
 const at=(x,z,a=0)=>art.place(x,height(x,z)+.07,z,a)
 const edge=art.place(58,landing(-156.25),-156.25,-.29146)
 barrier(edge.frame(-13.65,.054,2.07),9.25)
 barrier(edge.frame(.83,.02,2.07),8.53)
 const board=at(30.7,-155.3,-.28)
 for(const s of [-1,1])board.box(s*2.08,2.33,0,.086,4.67,.086,iron)
 board.box(0,3.59,0,4.67,2.18,.18,'#782933')
 board.box(0,3.6,.105,4.51,2.01,.044,'#222d33')
 board.sign(0,4.31,.134,4.37,.35,'ПРИБЫТИЕ    ·    ОТПРАВЛЕНИЕ','#ffdeac','#293338')
 for(let i=0;i<6;i++)for(const [x,w] of [[-1.82,.5],[-.47,1.57],[.94,.52],[1.8,.43]])
  board.box(x,3.96-i*.232,.134,w,.044,.023,i%2?'#e1c287':'#e6e3d3')
 for(const [x,z] of [[27,-146],[27,-151],[29.9,-149.5]]){
  const f=at(x,z,-.29)
  f.cyl(0,.25,0,1.63,.56,limestone)
  f.cyl(0,.56,0,1.82,.14,edging)
  f.part('hedge',0,.77,0,1.67,.43,1.67,'#4e7339')
  for(let i=0;i<11;i++)f.part('orb',.65*cos(i*.571),.92,.65*sin(i*.571),.31,.23,.31,i%3?'#af3754':'#f9df92')
 }
}
