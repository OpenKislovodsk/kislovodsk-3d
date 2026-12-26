// Участок между Вокзальной и сквером медиков. Главные фасады выходят на запад.
import {terrainSurface} from './clearance.js?v=116'
const {PI,sin,cos}=Math
const ivory='#fbf4e4',rose='#eac5ad',stone='#e2d4c1',dark='#434043',glass='#566c74'
function pane(p,x,y,w,h,arch=false){
 p.box(x,y,.07,w+.28,h+.29,.18,ivory)
 p.box(x,y,.17,w,h,.062,glass,0,0,1)
 p.box(x,y,.21,.055,h,.045,ivory)
 p.box(x,y+.27*h,.21,w,.062,.045,ivory)
 p.box(x,y-h/2-.085,.19,w+.41,.12,.36,stone)
 if(!arch)return
 for(let j=0;j<12;j++){
  const a=(j+.5)*PI/12
  p.box(x+w*.5*cos(a),y+h/2+w*.5*sin(a),.10,w*.14,.24,.19,ivory,0,a+PI/2)
  p.box(x+w*.25*cos(a),y+h/2+w*.25*sin(a),.15,w*.27,.22,.098,glass)
 }
 p.box(x,y+h/2+w*.25,.21,.045,w*.5,.025,ivory)
}
function oldHouse(art,height){
 const p=art.place(-229,terrainSurface(height,-229,-394),-394,PI/2)
 art.identify('Курортный бульвар, 9')
 // Объём с двумя выступами и балконом над дверью.
 p.box(0,4.77,-4.6,34,10.2,9.2,rose)
 p.box(0,1.92,.02,34,3.78,.12,stone)
 p.box(0,4.85,-12,5.4,10,6,rose)
 p.box(0,9.86,-4.54,34.4,.33,9.97,ivory)
 p.box(0,10.08,-4.54,34.5,.14,9.99,'#7e8377')
 for(const side of [-1,1]){
  p.box(side*8,4.91,-10.56,6.12,10,3.11,rose)
  p.box(side*8,10.09,-10.56,6.21,.26,3.11,ivory)
  p.box(side*8,10.28,-10.56,6.34,.13,3.25,'#7e8377')
 }
 p.box(0,10.06,-12,5.62,.22,6.19,'#7e8377')
 for(const s of [-1,1]){
  const q=p.frame(s*8,0,2.8)
  q.box(0,4.96,-1.4,6.15,10.56,2.8,rose)
  q.box(0,1.95,.03,6.15,3.68,.15,stone)
  q.box(0,10.25,-1.38,6.55,.39,3.24,ivory)
  q.box(0,10.55,-1.33,6.36,.25,3.18,rose)
  q.box(0,10.74,-1.33,6.7,.17,3.25,ivory)
  for(const y of [3.7,6.99,9.83])q.box(0,y,.12,6.58,.28,.51,ivory)
  for(const side of [-1,1]){
   q.box(side*2.83,5.13,.14,.5,10.19,.42,ivory)
   for(const y of [2,5.11,8.45])pane(q,side*1.11,y,1.48,2.13,y===5.11)
  }
  for(const v of [-1,1])pane(p,s*14.12,5.24+3.14*v,1.55,2.36,v===1)
  pane(p,s*14.12,5.08,1.5,2.05,true)
  for(const k of [1,2,3])pane(p,s*3.37,1.93+(k-1)*3.18,1.72,2.07,k>1)
  for(const edge of [11.57,16.67])p.box(s*edge,5,.055,.42,9.88,.21,ivory)
  for(let i=0;i<12;i++)p.box(s*14.12,.67+i*.49,.09,4.8,.073,.111,ivory)
  const side=p.frame(s*17,0,-4.6,-s*PI/2)
  const rear=p.frame(s*8,0,-12.12,PI)
  for(const y of [2.02,5.3,8.39]){
   for(const u of [-2.9,0,2.9])pane(side,u,y,1.66,2.23,y!==2.02)
   for(const u of [-1.43,1.43])pane(rear,u,y,1.51,2.23,y!==2.02)
  }
 }
 pane(p,0,5.21,1.72,2.67,true)
 pane(p,0,8.29,1.72,2.07,true)
 for(const y of [3.7,6.99,9.83])p.box(0,y,.13,34.26,.24,.4,ivory)
 // Широкий балкон соединяет два выступа Офицерского дома.
 for(const side of [-1,1]){
  for(let i=0;i<8;i++)p.box(side*(.57+.56*i),4.22,2.17,.052,.78,.057,dark)
  for(let i=0;i<4;i++){
   const x=side*(.6+1.11*i)
   p.rod(x-.47,4.01,2.18,x+.47,4.52,2.18,.039,dark)
   p.rod(x-.47,4.52,2.18,x+.47,4.01,2.18,.039,dark)
  }
 }
 p.box(0,3.88,2.17,9.66,.076,.095,dark)
 p.box(0,4.58,2.17,9.66,.076,.095,dark)
 p.box(0,.24,0,34.1,.6,.21,'#6d493b')
 p.box(0,1.58,.17,2.31,3.18,.33,dark)
 p.box(0,1.85,.35,1.76,2.45,.054,'#624739')
 p.box(0,1.65,.38,.061,2.83,.08,stone)
 p.box(0,3.66,1.1,9.75,.26,2.22,'#3e3837')
 for(const s of [-1,1]){
  p.rod(4.22*s,2.93,.05,4.22*s,3.55,2.16,.12,dark)
  p.box(2.15*s,1.82,.23,.55,.73,.1,'#234c73')
 }
 for(let i=0;i<3;i++)p.box(0,.09-i*.06,.5+i*.38,3.8,.54-i*.12,.41,stone)
 for(const x of [-13,-9,-6,6,9,13]){
  const [u,,v]=p.world(x,0,4.1)
  art.place(u,terrainSurface(height,u,v),v).part('hedge',0,.69,0,2.4,1.65,2.06,'#526b30')
 }
 art.level('trees',660)
 for(const v of [-415,-374]){
  const tree=art.place(-234,terrainSurface(height,-234,v),v)
  tree.cyl(0,2.1,0,.38,4.25,'#674e34')
  for(let k=0;k<11;k++)tree.part('spire',0,4+k*.81,0,7.1-k*.57,5.1-k*.28,7.1-k*.57,k%2?'#35594c':'#34544b')
 }
 art.level('public',1300)
}
export function paintKurortEast(c){
 c.save()
 c.fillStyle='#cbaf91'
 c.fillRect(-242,-413,14,38)
 c.fillRect(-242,-357,13,14)
 c.fillRect(-238,-414,7,59)
 c.fillStyle='#84964b'
 for(const z of [-411,-391])c.fillRect(-235,z,5,15)
 c.fillStyle='#e1c29a'
 c.fillRect(-242,-399,13,10)
 c.fillRect(-235,-375,8,20)
 c.fillRect(-188,-380,31,24)
 c.fillStyle='#d9c3a6'
 c.beginPath()
 c.arc(-169,-367,16,0,2*PI)
 c.fill()
 c.restore()
}
export function kurortEast(art,height){
 art.level('public',1300)
 oldHouse(art,height)
 art.identify(null)
 art.level('land')
}
