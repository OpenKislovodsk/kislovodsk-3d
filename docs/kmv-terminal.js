import * as T from './three.module.min.js'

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
  front.part('terminalGlass',x,3.56,.22,3.48,9.69,1.46,i%2?'#6a909a':'#75a1aa')
  front.part('terminalGlass',x,3.56,.22,-3.48,9.69,1.46,'#36636a')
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
  front.sign(x+25,15.32,1.1,44,2.64,title,'#eff5f3','#304854')
  for(const dx of [-20,-10,0,10,20])front.box(x+25+dx,14.18,.66,.08,1.42,.18,steel)
 }
 front.sign(-3,4.33,1.78,12,.86,'ВЫЛЕТ · DEPARTURES','#f7f9f9','#224456')
 const tower=hall.frame(-79,0,-9,0)
 tower.box(0,11,0,12.4,22,14,glass)
 tower.box(0,22.4,0,18.5,1,19,steel)
 tower.box(0,24.85,0,17.3,4,18.4,'#305461')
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
 const stone='#f1eee0',gold='#c99d43',roof='#8eb9a4',blue='#225d9b'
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
