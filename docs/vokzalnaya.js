// Local metres, aligned to the OSM branches in map.json. The street
// furniture is an original approximation, not surveyed street assets.
const {sin,cos,PI,hypot,atan2}=Math
const blue='#24576a',iron='#26373c',rim='#dad5c3',white='#fff9ed'
export function stationStreet(art,height){
 const at=(x,z,a=0)=>art.place(x,height(x,z),z,a)
 art.level('public',460)
 // Short panels follow the terrain independently. Leave the breaks at
 // both crossings and the entrance to the parking area open.
 function railing(x,z,u,v,n,flowers=false){
  const a=atan2(v-z,u-x),w=hypot(u-x,v-z)/n
  for(let i=0;i<n;i++){
   const t=(i+.5)/n,p=at(x+(u-x)*t,z+(v-z)*t,a)
   for(const y of [.25,.91])p.box(0,y,0,w,.055,.05,blue)
   for(let j=0;j<=+(i===n-1);j++){
    const r=(j-.5)*w
    p.cyl(r,.44,0,.09,1.22,iron)
    p.part('orb',r,1.09,0,.145,.15,.145,iron)
   }
   for(let k=-3;k<=3;k++){
    const r=w*k/8
    p.cyl(r,.58,0,.025,.66,blue)
    p.part('orb',r,.63,0,.065,.105,.065,blue)
   }
   for(const s of [-1,1])for(const h of [-1,1])
    p.rod(s*w*.27,.58,0,s*w*.42,.58+h*.32,0,.032,blue)
   if(flowers&&i%2===0){
    p.box(0,.99,0,1.38,.22,.34,'#dfcfa7')
    for(let j=-4;j<=4;j++){
     p.part('hedge',j*.145,1.15,.045*cos(j),.27,.23,.29,'#587333')
     p.part('orb',j*.146,1.27+.05*sin(j*7),.08*sin(j),.16,.15,.16,j%3?'#ffbd27':'#fff4bf')
    }
   }
  }
 }
 railing(69,-104.3,126,-102.65,22,true)
 railing(81,-108.06,111,-107.45,12)
 railing(111,-111.6,130,-107.9,8)
 railing(132,-107.75,145,-105.1,5)
 railing(157,-94.6,166,-91.5,4)
 // Cast iron three-arm lanterns on the station promenade.
 for(const [x,z] of [[112,-114],[124,-112],[137,-109.7],[153,-105.3]]){
  const p=at(x,z,.16)
  p.cyl(0,.25,0,.43,.72,iron)
  p.cyl(0,1.98,0,.14,3.3,blue)
  for(const s of [-1,0,1]){
   const y=s?3.62:4.04
   p.rod(0,2.91,0,s*.64,y-.22,0,.085,blue)
   p.cyl(s*.64,y-.21,0,.32,.1,iron)
   p.part('cup',s*.64,y+.03,0,.42,.41,.42,'#ffecca',0,0,1)
   p.part('pyr',s*.64,y+.34,0,.61,.24,.61,blue)
   p.part('orb',s*.64,y+.5,0,.094,.14,.094,'#be9857')
  }
 }
 const shelter=at(171,-89.1,.297)
 for(const x of [-2.4,2.4]){
  for(const z of [-.8,.8])shelter.cyl(x,1.09,z,.096,2.52,iron)
  shelter.box(x,1.14,0,.05,1.86,1.48,'#71878a')
 }
 for(let k=-5;k<=5;k++){
  const a=k*.118
  shelter.box(0,1.06+1.83*cos(a),1.83*sin(a),5.34,.09,.225,'#354c43',0,0,0,a)
 }
 for(let i=-2;i<=2;i++)shelter.box(i*.96,1.14,.83,.9,1.93,.05,'#5b7275')
 for(const x of [-1.78,0,1.78])shelter.box(x,.22,.39,.11,.58,.55,iron)
 for(let i=0;i<4;i++)shelter.box(0,.54,.18+.13*i,4.32,.08,.115,'#a86a3c')
 shelter.box(0,.93,.69,4.32,.36,.09,'#935835')
 shelter.frame(0,0,0,PI).sign(0,2.26,.94,4.99,.32,'ЖЕЛЕЗНОДОРОЖНЫЙ ВОКЗАЛ',white,iron)
 const stop=at(165,-92.4,.29)
 stop.cyl(0,1.41,0,.075,3.14,iron)
 stop.box(0,2.58,0,.66,.93,.087,'#1d5a9a')
 stop.box(0,2.64,-.05,.55,.52,.04,white)
 stop.box(0,2.64,-.08,.41,.24,.04,iron)
 stop.box(0,2.69,-.11,.33,.086,.025,white)
 for(const s of [-1,1])stop.cyl(.135*s,2.51,-.08,.073,.105,iron)
 const island=at(153,-97.86,.24)
 island.box(0,-.06,0,5.6,.41,1.23,rim)
 island.box(0,.15,0,5.39,.055,1.04,'#c28f6b')
 const sign=island.frame(1.58,0,0,-PI/2)
 sign.cyl(0,1.31,0,.076,2.35,iron)
 sign.box(0,1.03,0,.44,1.45,.088,white)
 for(let i=0;i<4;i++)sign.box(0,.56+.31*i,.052,.474,.15,.026,'#bb3731',0,.54)
 for(const s of [-1,1]){
  sign.part('cyl',.41*s,2.26,0,.83,.087,.83,white,0,0,0,PI/2)
  sign.part('cyl',.41*s,2.26,.05,.765,.036,.765,s===-1?'#bc2924':'#1658ad',0,0,0,PI/2)
 }
 sign.box(-.41,2.26,.081,.58,.132,.022,white)
 sign.rod(.22,2.45,.082,.58,2.09,.082,.077,white)
 sign.box(.49,2.09,.082,.25,.078,.077,white)
 sign.box(.58,2.18,.082,.078,.25,.077,white)
}

// Local profile in metres, relative to the city datum. The survey is on
// a 20 m grid and includes the station roofs and the east hillside.
// Keep the platform copings 61 cm above the rails and the forecourt flush
// with them (+5 cm is added by the road mesh).
const smooth=(a,b,x)=>{
 const t=Math.max(0,Math.min(1,(x-a)/(b-a)))
 return t*t*(3-2*t)
}
export const stationBed=z=>-45.15+.009*(z+210)-.000018*Math.max(0,-z-300)**2
export const stepsAngle=-.49
export const stepsRun=3.36,stepsRise=1.12,stepsCount=7
export const landing=z=>stationBed(z)+1.07
export function apronCoordinates(x,z){
 const dx=x-56,dz=z+137,c=cos(stepsAngle),s=sin(stepsAngle)
 return [dx*c+dz*s,dz*c-dx*s]
}
// The two levels and stairs follow the view from the lower bend on
// Vokzalnaya (Yandex Panoramas, 2025, 43.901229 N 42.720275 E).
export function forecourtHeight(x,z,original){
 if(z<=-740||z>=-49||x<=-138||x>=190)return original
 const bed=stationBed(z)
 if(z< -150){
  const axis=34+(z+210)*.31+47*smooth(500,735,-z)
  const half=42-24*smooth(308,511,-z)
  const mix=(1-smooth(half,half+26,Math.abs(x-axis)))*smooth(-740,-635,z)*(1-smooth(-167,-150,z))
  original+=(bed-original)*mix
 }
 if(z<=-308||x<=-61)return original
 // The old booking hall and the east wing sit on opposite sides of the
 // fan. Keep the hillside back from both the running line and the eaves.
 const west=Math.max(-6,9+(z+145)*.43)
 const east=87+(z+160)*.315
 const apron=smooth(west-27,west-4,x)*(1-smooth(east+3,east+39,x))*smooth(-308,-263,z)
 let y=bed
 if(z> -185){
  const [u,v]=apronCoordinates(x,z)
  const terrace=smooth(-stepsRun/2,stepsRun/2,u)
  const nose=z+157+.30*(x-47)
  const buffer=smooth(2,5.6,nose)*smooth(30,44,x)
  const blend=smooth(-156,-147,z)
  const upper=(1-blend)*buffer+blend*terrace
  y+=1.02*upper-.10*(1-upper)*smooth(-18,-8,v)
  // Narrow cross-fall along the kerb, then the gentle climb east of
  // the car park. No second, higher plane crossing the station doors.
  const street=-43.13-.008*(x-75)+.019*(z+105)+.089*Math.max(0,x-111)+.035*Math.max(0,x-128)
  y+=(street-y)*smooth(-127,-105,z)
  // The secondary building at the clock end is above the outer track.
  y+=(bed+1.02-y)*smooth(78,88,x)*(1-smooth(-141,-120,z))*smooth(-185,-168,z)
 }
 const south=-121+19*smooth(20,50,x)+28*smooth(46,83,x)-9*smooth(107,157,x)
 const corner=smooth(-36,9,x)*smooth(-179,-143,z)*(1-smooth(132,190,x))
 const fade=1-smooth(south,south+18,z)
 const mix=Math.max(apron*(1-smooth(-141,-92,z)),corner)*fade
 y=original+(y-original)*mix
 // Keep the pedestrian approach from Karl Marx Street on a continuous
 // grade from its first bend to the junction with Vokzalnaya.
 if(x<20&&z> -149&&z< -78){
  const axis=-121+(4-x)*.53+Math.min(0,x+32)*.19
  const w=(1-smooth(5,15,Math.abs(z-axis)))*smooth(-61,-47,x)*(1-smooth(4,20,x))
  const path=-44.09+.091*Math.max(0,4-x)
  y+=(path-y)*w
 }
 return y
}
