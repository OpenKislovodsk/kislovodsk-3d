import {terrainSurface} from './clearance.js?v=2125'

const half=Math.PI/2, ivory='#f4efe1', glass='#394752', iron='#485055', gold='#cb9e5d'
function window(p,x){
 p.box(x,2.07,.02,2.35,3.01,.14,'#7c7062')
 p.box(x,2.07,.10,2.04,2.78,.05,glass,0,0,1)
 for(const dx of [-.97,0,.97])p.box(x+dx,2.07,.14,.085,2.8,.06,ivory)
 p.box(x,2.71,.14,2,.09,.06,ivory)
 p.box(x,.54,.16,2.52,.18,.36,ivory)
 for(let i=-5;i<=5;i++)p.box(x+i*.224,3.77,.1,.21,.37,.22,i?'#b96b51':ivory,0,-i*.025)
}
function porch(p){
 p.box(0,2.06,.04,6.5,3.63,.14,'#f5eadb')
 for(const x of [-1.03,1.03]){
  p.box(x,2.07,.16,1.91,2.93,.12,glass,0,0,2)
  for(const dx of [-.94,0,.94])p.box(x+dx,2.07,.25,.085,2.94,.07,ivory)
  p.box(x,2.81,.25,1.91,.095,.07,ivory)
 }
 p.box(0,3.75,.92,6.97,.32,2.14,ivory)
 for(let i=0;i<6;i++)p.box(0,.05+i*.102,1.92-i*.32,6.45,.21,.38,'#b5a58e')
 for(const x of [-2.88,2.88]){
  p.cyl(x,2.05,1.39,.32,3.15,ivory)
  for(const y of [.72,3.49])p.box(x,y,1.39,.51,.22,.51,ivory)
  p.rod(x,.83,2.09,x,1.35,.53,.066,iron)
  for(let i=0;i<6;i++)p.rod(x,.16+i*.1,1.98-i*.29,x,.87+i*.1,1.98-i*.29,.038,iron)
 }
}
function stoneHouse(art,height){
 const base=terrainSurface(height,-304,-450)
 const p=art.place(-304,base,-444.5,-half)
 p.box(0,1.25,-9.5,65,6.38,19,'#cfc2ad')
 p.box(12,1.25,4,13,6.38,8,'#e8d9c1')

 for(let row=0;row<15;row++){
  const y=.31+row*.274
  for(const [x,w] of [[-13.5,38],[25.5,14]])p.box(x,y,.033,w,.25,.075,row%3?'#c9bda8':'#d5c9b6')
 }
 for(const x of [-29,-25,-21,-17,-13,-9,-5,1,21,25,29])window(p,x)
 for(const x of [-21,-13,25]){
  p.box(x,3.83,.82,6,.1,1.74,'#9f3b31',0,0,0,.28)
  p.box(x,3.57,1.65,6,.24,.09,'#a84338')
  for(const dx of [-2.85,2.85]){
   p.box(x+dx,1.59,1.57,.15,3.96,.17,'#664734')
   p.rod(x+dx,2.79,1.57,x+dx,3.67,.56,.13,'#664734')
  }
 }
 porch(p.frame(12,0,8))
 for(const x of [7.35,16.65])window(p.frame(x,0,8),0)
 for(const [x,z,w,d] of [[0,-9.5,65,19],[12,4,13,8]]){
  p.box(x,4.38,z,w+.34,.24,d+.34,ivory)
  p.part('mansard',x,5.61,z,w+.51,2.3,d+.51,'#484744')
 }
 for(const x of [-26,-14,-2,23]){
  p.box(x,5.1,-2.15,1.52,1.2,1.22,iron)
  p.part('cyl',x,5.59,-1.55,1.52,1.34,1.52,iron,0,0,0,half)
  p.part('cyl',x,5.59,-.9,1.19,.08,1.19,glass,0,0,0,half)
  p.box(x,5.44,-.84,.07,.87,.06,ivory)
 }
}
// Верхние номера мансарды над тремя этажами.
function roofWindows(p,width,depth){
 const rear=p.frame(0,0,-depth,Math.PI)
 for(const side of [-1,1]){
  const x=side*width/4
  for(const row of [p,rear]){
   const bay=row.frame(x,0,-.8)
   bay.box(0,11.57,-1.09,2.28,1.88,2.24,ivory)
   bay.box(0,11.57,.05,1.73,1.53,.12,glass,0,0,1)
   bay.box(0,11.57,.15,.076,1.53,.09,ivory)
   bay.box(0,11.92,.15,1.73,.076,.09,ivory)
   bay.box(0,10.82,.14,2.4,.16,.35,ivory)
   bay.part('pyr',0,12.85,-1.08,2.62,.89,2.46,gold)
  }
 }
}
const pane='#55707f'
function hotelFront(p,width,arched,peak){
 const step=width/5
 p.box(0,2.13,.12,width,4.29,.32,'#776252')
 for(let i=0;i<12;i++){
  const x=(i-5.5)*width/12
  p.box(x,2.1,.34,width/12-.16,3.74,.12,pane,0,0,2)
  p.box(x,2.83,.43,width/12-.16,.08,.07,ivory)
  p.box(x,2.11,.43,.09,3.73,.08,ivory)
 }
 p.box(0,4.32,.48,width,.31,.9,ivory)
 for(let i=-2;i<=2;i++){
  const q=p.frame(i*step,0,0)
  if(i%2){
   q.box(0,7.4,.08,step-.23,5.82,.2,ivory)
   q.box(0,7.36,.21,step-.55,5.58,.1,pane,0,0,1)
  }else{
   q.box(0,7.75,.35,step-.18,6.64,.8,'#e9c997')
   q.box(0,10.96,.38,step,.26,1.1,ivory)
   if(i)q.part('pyr',0,11.85,-.96,step+.21,1.58,4.04,gold)
   arched(q.frame(0,0,.74),0,4.63,i?1.32:1.75,i?4.13:3.94)
   for(const x of [-step*.43,step*.43]){
    q.box(x,7.61,.85,.32,6.2,.26,ivory)
    for(let j=0;j<12;j++)q.box(x,10.46-j*.26,.99,.38,.17,.07,'#d1bfaa')
   }
  }
  const z=i%2 ? .29 : 1
  for(const y of [5.42,6.25,7.1,7.95,8.8,9.64])q.box(0,y,z,i%2 ? step-.52 : i ? 2.66 : 3.5,.08,.075,ivory)
  q.box(0,7.42,z,.08,5.58,.09,ivory)
 }
 // White archivolt on paired columns frames the central window.
 const mid=p.frame(0,0,1.02)
 for(let i=0;i<14;i++){
  const a=i*Math.PI/14,b=(i+1)*Math.PI/14
  for(const [r,w,c] of [[2.32,.3,'#fffaf0'],[2.68,.2,'#d9c6a6']])
   mid.rod(r*Math.cos(a),8.57+r*Math.sin(a),.05,r*Math.cos(b),8.57+r*Math.sin(b),.05,w,c)
 }
 for(const s of [-1,1]){
  for(const x of [2.2,2.72])mid.cyl(s*x,6.55,.1,.3,3.7,'#fffaf0')
  mid.box(s*2.46,8.42,.1,1.06,.26,.5,'#fffaf0')
  mid.box(s*2.46,4.66,.1,1.06,.3,.5,'#fffaf0')
  // Glazed attic between the gable and the corner towers.
  const attic=p.frame(s*step,0,0)
  attic.box(0,11.55,-.9,step-.5,1.05,1.5,'#7893a2',0,0,1)
  attic.box(0,12.12,-.9,step-.3,.12,1.8,ivory)
  for(let i=-2;i<=2;i++)attic.box(i*(step-.6)/4,11.55,-.12,.09,1.05,.1,ivory)
 }
 // Awnings and lit signs over the shop windows.
 for(let i=0;i<6;i++){
  const x=(i-2.5)*width/6
  if(Math.abs(x)<step*.62)continue
  for(let j=0;j<6;j++)p.box(x+(j-2.5)*width/40,3.62,1.32,width/40,.1,1.7,j%2?'#fffaf0':['#a63f3a','#3f6f56','#b98035'][i%3],0,0,0,.2)
 }
 p.box(0,10.94,.37,step-.2,1.4,.82,'#e9c997')
 p.box(0,11.6,.45,step-.2,.22,.86,ivory)
 p.part('pyr',0,12.1,-.75,step+.21,1,3.4,gold)
 peak(p.frame(0,0,.71),0,10.92,'#e9c997')
 p.part('cyl',0,10.96,1.11,1.48,.17,1.48,iron,0,0,0,half)
 p.part('cyl',0,10.96,1.21,1.34,.06,1.34,ivory,0,0,0,half)
 for(let i=0;i<12;i++){
  const a=i*Math.PI/6
  p.rod(.48*Math.cos(a),10.96+.48*Math.sin(a),1.25,.61*Math.cos(a),10.96+.61*Math.sin(a),1.25,.056,iron)
 }
 p.rod(0,10.96,1.27,-.32,11.22,1.27,.08,iron)
 p.rod(0,10.96,1.27,.26,11.42,1.27,.06,iron)
}
export function kurortWest(art,height,{mass,side,arched,peak}){
 art.identify('Курортный бульвар, 2')
 stoneHouse(art,height)
 art.identify('ПанИнтер · Курортный бульвар, 2В')
 const base=art.place(-274.55,terrainSurface(height,-275,-497),-497,-half-.051)
 const north=base.frame(15,0,0)
 mass(north,34,19,10.65,'#e9c997',gold)
 hotelFront(north,34,arched,peak)
 roofWindows(north,34,19)
 side(north.frame(17,0,-9.5,-half),5,3.52)
 const west=base.frame(11,0,-18.97)
 mass(west,23,14,9.11,'#d7a188')
 side(west.frame(0,0,-14,Math.PI),6,3.6)
 side(west.frame(-11.5,0,-7,half),4,3)
 side(west.frame(11.5,0,-7,-half),4,3)
 mass(base.frame(27,0,-18),12,7.4,9.6,'#d8a686')
 mass(base.frame(-10.71,0,-17.97),22.03,3.31,9.2,'#d8a686')
 // Recess between the two buildings, above the passage.
 base.box(-5,8.27,-9,6.04,2.57,17.5,'#c0a282')
 base.box(-5,9.64,-9,6.08,.26,17.84,'#95654f')
 for(const x of [-7.65,-2.35])base.box(x,3,-.76,.54,8,.69,ivory)
 const south=base.frame(-20,0,0)
 mass(south,24,18,10.65,'#e9c997',gold)
 hotelFront(south,24,arched,peak)
 roofWindows(south,24,18)
 for(let i=0;i<16;i++){
  const a=i*Math.PI/16,b=(i+1)*Math.PI/16
  south.rod(1.85*Math.cos(a),4.2+1.85*Math.sin(a),1.08,1.85*Math.cos(b),4.2+1.85*Math.sin(b),1.08,.29,ivory)
 }
 south.box(0,3.78,1.02,5.2,.82,.24,ivory)
 south.sign(0,3.79,1.15,5.17,.79,'PANinter','#214b39',ivory,true)
 south.box(0,3.28,1.56,5.6,.24,2.7,ivory)
 for(const x of [-2.5,2.5])south.cyl(x,1.53,2.54,.19,3.37,ivory)
 side(south.frame(-12,0,-9,half),5,3.4)
 side(south.frame(-7,0,-18,Math.PI),2,3.85)
 side(south.frame(12,0,-9,-half),5,3.4)
 side(north.frame(-17,0,-9.5,half),5,3.4)
}
