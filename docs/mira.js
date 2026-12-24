// Mira, from the Colonnade to Parkovy. Approximate kerbs traced against
// the existing road axes. Shoulders do not widen the traffic lanes.
const {PI,cos,sin}=Math
const white='#fff8e6',ink='#28323a',blue='#1c5192',red='#c83b2e',steel='#788185'
const stops=[
 [-399,488,1.45],[-407,551,-1.67],
 [-300,670,.82],[-301,701,-1.92]
]
export function miraBays(){
 const rows=[]
 for(let i=0;i<4;i++)rows.push([-312+i*-4.6,212+i*4.6,PI*.75,0])
 for(let i=0;i<5;i++)rows.push([-370-i*4.15,253+i*4.15,-.78,0])
 for(let i=0;i<7;i++)rows.push([-410.3+i*.36,502+i*2.96,1.69,2])
 for(let i=0;i<4;i++)rows.push([-137.5,750.5+i*3,PI/2,2])
 return rows
}
export function paintMira(c,r,real){
 const surface=real?'#606267':'#898d91'
 c.save()
 c.lineCap='butt';c.lineJoin='round'
 function line(a,w,col,dash=[]){
  c.beginPath()
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.strokeStyle=col;c.lineWidth=w;c.setLineDash(dash);c.stroke()
 }
 const a=r[117][2]
 line(a.slice(6,30),.2,white)
 line(a.slice(32,40),.19,white)
 line(a.slice(50,66),.18,white)
 line([-265,757.2,-207,761.8],.17,white)
 line([-313,191,-369,247],9.3,'#cdbfae')
 line([-321,206,-337,222],4.6,surface)
 line([-310,208,-330,228],4.3,surface)
 line([-368,251,-390,273],4.3,surface)
 line([-410.6,499,-407.8,524],9,surface)
 line([-402,478,-400,499],10,'#cfc4ad')
 line([-411,539,-408,565],11,'#cdc2ae')
 line([-284,707,-263,707],4.6,'#d5c7af')
 line([-357,666,-335,681],6.4,'#d5c7af')
 line([-143,730,-144,767],18,surface)
 c.lineCap='round'
 line([-143,766,-137,770,-133,778],9,surface)
 c.lineCap='butt'
 line([-142,767,-161,766],6.6,surface)
 for(const [x,z,a] of stops){
  const u=cos(a),v=sin(a)
  const pos=(t,d)=>[x+t*u-d*v,z+t*v+d*u]
  line([...pos(-7,0),...pos(7,0)],4.6,'#cfc6b6')
  line([...pos(-7,3.83),...pos(7,3.83)],4.8,surface)
  const zig=[]
  for(let i=0;i<9;i++)zig.push(...pos(i*1.57-6.28,1.7+i%2*1.93))
  line(zig,.18,'#f2c443')
 }
 c.restore()
}
function shelter(p){
 const bronze='#44362e'
 for(const x of [-2,0,2]){
  p.box(x,1.24,-.76,.085,2.6,.085,bronze)
  if(x)p.box(x,1.24,.76,.085,2.6,.085,bronze)
 }
 for(const y of [.18,1,2.31])p.box(0,y,-.76,4.08,.07,.07,bronze)
 for(const s of [-1,1]){
  p.box(s*2,1,-.04,.07,.07,1.52,bronze)
  p.box(s*1.48,.24,-.34,.09,.5,.35,ink)
 }
 for(let j=0;j<4;j++)p.box(0,.49,-.6+.12*j,3.56,.06,.1,'#976b46')
 for(let j=-5;j<5;j++){
  const t=(j+.5)*.131
  p.box(0,1.33+1.56*cos(t),1.56*sin(t),4.42,.09,.222,bronze,0,0,0,t)
 }
 p.box(-1,1.64,-.72,.61,.82,.04,white)
 for(let j=0;j<6;j++)p.box(-1,1.93-.1*j,-.69,.53,.038,.02,j?steel:blue)
}
function crossing(p){
 p.box(0,2.48,0,1,1,.07,'#e6ee46')
 p.box(0,2.48,.04,.81,.81,.032,blue)
 for(let i=1;i<=16;i++)p.box(0,2.84-i*.042,.067,i*.046,.043,.017,white)
 p.part('orb',.05,2.58,.09,.083,.083,.04,ink)
 for(const s of [-1,1]){
  p.rod(0,2.39,.085,s*.12,2.24,.085,.035,ink)
  p.rod(.02,2.51,.085,s*.12,2.43,.085,.03,ink)
 }
 p.rod(.025,2.54,.09,0,2.38,.09,.06,ink)
 for(let j=-2;j<=2;j++)p.box(j*.107,2.2,.092,.075,.024,.017,ink)
}
export function mira(art,height,zebras){
 const at=(x,z,a)=>art.place(x,height(x,z),z,a)
 const pole=(x,z,a)=>{
  const p=at(x,z,a)
  p.cyl(0,1.32,0,.073,2.85,steel)
  return p
 }
 for(const [x,z,w,a] of zebras){
  if(![[1527,1645],[2019,1601],[-1674,-507],[-1580,-643],[-545,-1567],[-598,-1295],[-425,-2012],[-457,-1885],[-464,-1861],[-1116,825.59],[-1708,-283],[-805,-1338],[-822,-1302],[-752,-1129],[-655,-1096],[-644,-1100],[-640,-1090],[-649,-1086],[-393,-1011],[-612,-1285],[-594,-1280],[-752,-749.7],[-913,-674],[-432,-841],[-763,-969],[-857,-997],[-587,-865],[-562,-834],[-413,-853],[-409,-820],[-407.66,478],[-441,492],[-685,418],[-492,599],[-710,540],[-702,550],[-696,189],[-756,394],[994,-211.91],[651,-510],[730,-645],[893,-916],[905,-942],[951,-1050],[1034,-1226],[31.29,-780],[74.61,-944],[343,-646],[346,-635],[418,-642],[667,-580],[198,-1148],[-401,533],[-334,656],[-204,762],[-189,763],[-198,772],[-285,677],[334,-818.24],[272.33,-913],[635,-902.67],[1282,-737.17],[318,-1120],[655,-1012],[884,-937],[913,-928]].some(([u,v])=>x===u&&z===v))continue
  for(const s of [-1,1]){
   if(x===-204&&s===1)continue
   const d=w/2+.83
   crossing(pole(x-s*(2.18*cos(a)+d*sin(a)),z+s*(d*cos(a)-2.18*sin(a)),a+s*PI/2))
  }
 }
 for(const [x,z,a] of stops){
  shelter(at(x,z,a))
  const p=pole(x-3.6*cos(a)-1.55*sin(a),z-3.6*sin(a)+1.55*cos(a),a+PI/2)
  p.box(0,2.56,0,.72,.94,.07,blue)
  p.box(0,2.64,.045,.63,.65,.04,white)
  p.box(0,2.64,.074,.54,.24,.02,ink)
  for(let i=-2;i<=2;i++)p.box(i*.1,2.68,.089,.072,.093,.02,white)
  for(const s of [-1,1])p.cyl(s*.17,2.51,.08,.088,.1,ink)
 }
 for(const [x,z,a] of [[-299,174,PI],[-342,226,-2.4],[-414,509,PI],[-394,575,.12],[-148,755,1.57]]){
  pole(x,z,a).sign(0,2.5,.06,.76,.86,'P',white,blue)
 }
 for(const [x,z,a] of [[-408,297,-2.55],[-337,660,2.1],[-300,695,2.85]]){
  const p=pole(x,z,a)
  for(const [d,h,col] of [[.73,.05,white],[.56,.09,'#ffcd41']])p.box(0,2.57,h,d,d,.04,col,0,PI/4)
 }
 // Give way and straight ahead only, eastbound approach to the double crossing.
 const p=pole(-206.5,765.94,PI/2)
 crossing(p.frame(0,-.83,0))
 p.cyl(0,3.05,0,.073,1,steel)
 for(const [w,col,d] of [[.48,red,.06],[.36,white,.085]]){
  p.box(0,3.5,d,2*w,.079,.03,col)
  for(const s of [-1,1])p.rod(s*w,3.5,d,0,3.5-w*1.73,d,.078,col)
 }
 p.part('cyl',0,2.53,.07,.73,.09,.73,blue,0,0,0,PI/2)
 p.box(0,2.53,.13,.074,.5,.026,white)
 for(const s of [-1,1])p.rod(0,2.78,.13,s*.14,2.6,.13,.068,white)
}
