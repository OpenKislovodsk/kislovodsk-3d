import * as T from './three.module.min.js'
import {raised} from './raised-letters.js?v=1'

// Local terminal axes follow the apron. The landside façade is the folded
// glass wall of the new domestic terminal, with the old hall to its west.
export function terminalFacade(art,hall){
 const glass='#254955',steel='#516972',silver='#d6e0df',dark='#1a313d'
 const glassFaces=new T.BufferGeometry()
 glassFaces.setAttribute('position',new T.Float32BufferAttribute([
  -.5,0,0, .5,0,0, .5,1,1, -.5,0,0, .5,1,1, -.5,1,0
 ],3))
 glassFaces.computeVertexNormals()
 art.geometry('terminalGlass',glassFaces)
 hall.box(-25,6.6,18,119,13.2,76,dark)
 hall.box(-25,13.52,18,121,.56,80,steel)
 hall.box(-25,14,15,111,.46,68,'#9ba7a7')
 for(const u of [-60,-37,-14,9]){
  hall.box(u,14.6,8,12,1.1,20,'#becbca')
  for(let i=0;i<5;i++)hall.box(u,15.16,i*3.4,11.8,.14,.28,steel)
 }
 const front=hall.frame(-25,0,58,0)
 for(let i=0;i<34;i++){
  const x=(i-16.5)*3.5
  const door=i===7||i===8||i===20||i===21||i===29||i===30
  front.box(x,7.2,0,3.48,11.9,.18,glass,0,0,1)
  front.box(x,1.85,.6,3.4,3.55,.21,door?'#20373a':'#224047')
  front.box(x,6.68,.56,.11,13.34,.24,steel)
  for(const y of [3.63,6.9,10.14,13.3])front.box(x,y,.55,3.5,.09,.16,steel)
  front.part('terminalGlass',x,3.56,.22,3.48,9.69,1.46,i%2?'#5d8aa3':'#6d9db4')
  front.part('terminalGlass',x,3.56,.22,-3.48,9.69,1.46,'#2b4f63')
  front.box(x,3.65,.68,3.5,.18,1.65,steel)
  if(door){
   front.box(x,1.63,1.4,3.24,3.2,.1,'#375d66')
   front.box(x,1.65,1.5,.09,3.32,.12,silver)
   front.box(x,3.37,2.45,3.54,.26,3.2,dark)
   front.box(x,3.37,4.05,3.5,.19,.06,silver)
  }
  front.box(x,0,6.4,3.5,.22,11.2,'#b7b6ad')
  front.cyl(x,.54,7.51,.24,1.08,'#babab1')
  front.cyl(x,.82,7.51,.25,.17,'#b22e2d')
 }
 for(const x of [-85,35]){
  for(let i=0;i<21;i++){
   const z=-18+i*3.65
   hall.box(x,6.6,z,.22,13.12,3.69,i%2?'#375e69':'#2f525d')
   hall.box(x,6.66,z,.25,13.2,.12,steel)
  }
 }
 for(const x of [-61,-19,19]){
  hall.box(x,7.1,-24,8,3.4,10,steel)
  hall.box(x,7.2,-24,7.9,2.6,10.1,glass)
  for(const side of [-1,1])hall.cyl(x+side*2.9,3,-26,.48,6,steel)
 }
 for(const [x,title] of [[-56,'MINERALNYE VODY'],[6,'МИНЕРАЛЬНЫЕ ВОДЫ']]){
  // Отдельно стоящие серебристые буквы на раме у края крыши.
  raised(front,title,x+25,15,1.1,2.9,.34,'#f2f6f6',{gap:.42,lit:1})
  for(const y of [14.7,17.2])front.box(x+25,y,.8,46,.09,.09,steel)
  for(let i=-7;i<=7;i++)front.rod(x+25+i*3.2,17.2,.8,x+25+i*3.2,13.8,-1.6,.09,steel)
 }
 front.sign(-3,4.33,1.78,12,.86,'ВЫЛЕТ · DEPARTURES','#f7f9f9','#224456')
 autograph(front.frame(-41,5.6,2.1))
 const tower=hall.frame(-79,0,-9,0)
 tower.box(0,11,0,12.4,22,14,glass)
 tower.box(0,22.4,0,18.5,1,19,steel)
 // Диспетчерская расширяется кверху, стекло наклонено наружу.
 for(let i=0;i<8;i++)tower.box(0,23.15+i*.5,0,15.6+i*.42,.52,16.6+i*.42,i%7?'#2b4c58':steel)
 tower.box(0,27.14,0,19.3,.68,20.3,dark)
 for(const i of [-1,1])for(let k=-4;k<=4;k++){
  tower.box(i*6.3,11,k*1.4,.15,22,.1,steel)
  tower.box(i*8.73,24.7,k*1.95,.12,4.1,.1,steel)
 }
 // The apron wing continues beyond the folded landside glass.
 const wing=hall.frame(71,0,-11)
 wing.box(0,5.1,0,73,10.2,18,steel)
 wing.box(0,10.38,0,74,.42,19,silver)
 wing.box(0,5.2,9.1,72,8.8,.22,glass)
 for(let i=-12;i<=12;i++)wing.box(i*2.98,5.1,9.25,.14,9.6,.22,silver)
 for(const x of [-17,22]){
  wing.box(x,5,-13,9,4,9,glass)
  wing.box(x,7.2,-13,9.4,.4,9.3,steel)
 }
 // Roof ridges follow the repeated folds in the front glazing.
 for(let i=0;i<17;i++){
  const x=-81+i*7
  front.rod(x-3.5,13.8,0,x,15.2,0,.28,silver)
  front.rod(x,15.2,0,x+3.5,13.8,0,.28,silver)
  front.box(x,4.04,3.9,6.98,.21,7.6,'#c6d2d4')
 }
 const chapel=hall.frame(-117,0,39,0)
 const stone='#efe2c4',gold='#d3a13c',roof='#8b8f8c',blue='#d8a53e'
 chapel.box(0,3.55,0,8.5,7.1,9.2,stone)
 chapel.part('pyr',0,8,0,9.1,2.3,10,roof)
 chapel.cyl(0,10.6,0,4.16,4.45,stone)
 chapel.part('orb',0,13.25,0,4.65,4.1,4.65,blue)
 chapel.part('spire',0,15.03,0,2.5,2.7,2.5,blue)
 for(let i=0;i<8;i++){
  const f=chapel.frame(0,0,0,i*Math.PI/4)
  f.box(0,10.6,2.07,.52,2.91,.14,glass)
  f.box(0,10.6,2.15,.06,2.91,.07,stone)
 }
 chapel.cyl(0,17.19,0,.09,1.95,gold)
 chapel.box(0,17.5,0,1.15,.09,.09,gold)
 chapel.box(0,2.05,4.65,2.57,4,.33,'#704433')
 chapel.part('orb',0,5.8,4.72,1.85,1.85,.21,'#765b45')
 for(const side of [-1,1]){
  chapel.box(side*3.66,3.55,4.62,.47,7.2,.52,'#f0e4c8')
  chapel.part('orb',side*4.25,6.54,0,2.3,1.8,5.4,roof)
  chapel.box(side*4.29,3.89,0,.18,4.4,1.36,glass)
  chapel.part('orb',side*4.29,6.08,0,.18,1.36,1.36,glass)
 }
}

// Автограф Лермонтова: профиль и росчерк из изогнутых светлых трубок.
function autograph(f){
 const strokes=[
  [[0,1.2],[.5,4.6],[1.5,1.4],[2.7,4.8],[3.2,1.2],[4,1.6]],
  [[5,1.1],[5.1,1.3]],
  [[5.6,1.1],[6.6,2.2],[7.6,5],[8,4.6],[7.8,1.2],[8.8,1.8]],
  [[9,2],[9.8,2.6],[9.5,3.1],[8.9,2.4],[9.2,1.2],[10.2,1.6]],
  [[10.4,.1],[10.8,2.9],[11.6,2.8],[11.4,1.4],[10.7,1.4]],
  [[12,1.2],[12.2,2.8],[12.7,1.7],[13.3,2.8],[13.5,1.2],[14.1,1.7]],
  [[14.7,1.3],[14.3,2.2],[14.9,2.8],[15.5,2],[14.9,1.2],[14.7,1.3]],
  [[16,2.7],[16.1,1.2],[16,2],[17,2],[17.1,2.8],[17.1,1.2]],
  [[17.8,1.2],[18,2.8],[18.6,2.7],[18.7,1.2],[19,2.8],[19.7,2.7],[19.8,1.2]],
  [[20.5,1.3],[20.2,2.2],[20.8,2.8],[21.3,2],[20.7,1.2],[20.5,1.3]],
  [[21.9,1.2],[22,4.6],[22.8,3.6],[22,2.7],[22.9,2],[21.9,1.2]],
  [[22.4,.6],[14,-.3],[4,-.5],[-1.4,.3],[2,.9],[9,.5],[18,-.7],[25,.4]],
  [[-.6,5],[-1.7,7.4],[.2,9.2],[2.3,8.6],[2.5,7.4],[3.1,6.5],[2.4,6.3],[2.4,5.5],[1.3,5.2],[1.2,4.5]],
  [[-1.2,8.2],[.4,7.6],[1.4,8.2],[2.3,7.9]],
 ]
 for(const line of strokes){
  const points=line.length<3?line.map(p=>[...p,0]):new T.CatmullRomCurve3(line.map(([x,y])=>new T.Vector3(x,y,0))).getPoints(line.length*4).map(p=>[p.x,p.y,0])
  for(let i=1;i<points.length;i++)f.rod(...points[i-1],...points[i],.17,'#f4f8f8',1)
 }
}

// Прежний аэровокзал: длинный корпус с синими лентами окон, павильон с козырьком и зал прилёта.
export function oldTerminal(art,at){
 const white='#eef0ee',blue='#234a86',deep='#1c3757',steel='#8d9aa3',concrete='#dcd9cf'
 const main=at(-233,-84)
 const strip=(f,x,z,w,d,y0,n,step)=>{
  for(let i=0;i<n;i++){
   const y=y0+i*step
   for(const s of [-1,1])f.box(x,y,z+s*d/2,w,step*.5,.16,i%2?blue:deep,0,0,1)
   for(let k=0;k<w/3;k++)for(const s of [-1,1])f.box(x-w/2+1.5+k*3,y,z+s*(d/2+.05),.1,step*.5,.14,'#b9c6d2')
  }
 }
 main.box(0,6,0,122,12,36,white)
 for(const s of [-1,1]){
  strip(main,0,0,119,36.1,2.3,3,3.75)
  main.box(0,12.25,s*18,122.6,.7,.9,white)
  for(let i=0;i<3;i++)main.box(s*61.03,2.3+i*3.75,0,.16,1.9,33,blue,0,0,1)
 }
 main.box(0,12.1,0,121,.3,35,'#7f878b')
 // Надстройки со скруглёнными торцами и средний объём кровли.
 for(const u of [-42,43]){
  for(const [y,h,c,e] of [[13,1.6,white,0],[14.2,.9,blue,.12],[15,.8,white,0],[15.8,.9,blue,.12],[16.6,.8,white,.1]]){
   main.box(u,y,4,24,h,13+e,c)
   for(const s of [-1,1])main.cyl(u+s*12,y,4,13+e,h,c)
  }
 }
 main.box(4,14,-3,46,3.6,18,steel)
 main.box(4,15.95,-3,47.5,.4,19.5,'#6d777d')
 raised(main,'АЭРОПОРТ',6,12.9,18,2.5,.42,'#2451a0',{gap:.62,lit:1})
 for(let i=-6;i<=6;i++)main.rod(6+i*2.1,12.5,17.6,6+i*2.1,15,17.6,.08,steel)
 main.sign(-46,11.1,18.35,22,1.05,'ПРИЛЁТ  ·  ARRIVALS','#fff','#354867')
 main.sign(44,11.1,18.35,20,1.05,'ТАМОЖНЯ  ·  CUSTOMS','#fff','#354867')
 // Павильон: тёмное стекло под широким козырьком на расходящихся пилонах.
 const hall=at(-227,-58)
 hall.box(0,3.5,0,45,7,16,'#24425d')
 for(let i=-15;i<=15;i++)hall.box(i*1.5,3.5,8.06,.09,7,.12,'#5d7d97')
 for(const y of [.12,2.9,5])hall.box(0,y,8.06,45,.1,.12,'#5d7d97')
 for(const s of [-1,1])for(let i=-5;i<=5;i++)hall.box(s*22.55,3.5,i*1.5,.12,7,.09,'#5d7d97')
 for(let i=0;i<7;i++)hall.box(0,7.1+i*.24,1.2,46+i*1.7,.25,18+i*1.5,i>4?'#f0ece0':concrete)
 hall.box(0,8.85,1.2,57,.24,27.8,'#a4a6a2')
 for(let i=0;i<7;i++){
  const u=(i-3)*7.2
  for(let k=0;k<7;k++)hall.box(u,.5+k,9.1+k*k*.055,.5,1.02,.9+k*k*.085,'#ebe7db')
 }
 for(const u of [-7.2,7.2]){
  hall.box(u,1.5,8.5,5.4,3,1,'#101d2b')
  for(const s of [-1,1])hall.box(u+s*1.3,1.4,9.04,2.3,2.7,.06,'#4c7391',0,0,1)
 }
 hall.box(0,.1,12,52,.24,10,'#c9c2b4')
 // Зал прилёта у перрона: белый фриз и наклонные бетонные пилоны.
 const arrivals=at(-130,-51)
 arrivals.box(0,3.2,0,66,6.4,36,'#3a4a57')
 arrivals.box(0,7.2,0,70,1.7,40,white)
 arrivals.box(0,8.15,0,68,.3,38,'#8f9698')
 for(const s of [-1,1])for(let i=0;i<16;i++){
  const u=(i-7.5)*4.4
  arrivals.rod(u,0,s*18.3,u,6.5,s*19.6,.8,concrete)
  arrivals.box(u+2.2,3.1,s*18.05,3.3,5,.12,'#4f6d80',0,0,1)
 }
 arrivals.sign(0,7.2,20.08,34,1.1,'МИНЕРАЛЬНЫЕ ВОДЫ','#2a4a78',white)
}
