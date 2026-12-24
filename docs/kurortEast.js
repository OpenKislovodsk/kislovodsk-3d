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
 p.box(0,4.85,-12,10,10,6,rose)
 p.box(0,9.86,-4.54,34.4,.33,9.97,ivory)
 p.box(0,10.08,-4.54,34.5,.14,9.99,'#7e8377')
 for(const s of [-1,1]){
  const q=p.frame(s*8,0,2.8)
  q.box(0,4.96,-1.4,6.15,10.56,2.8,rose)
  q.box(0,1.95,.03,6.15,3.68,.15,stone)
  q.box(0,10.25,-1.38,6.55,.39,3.24,ivory)
  q.box(0,10.55,-1.33,6.36,.25,3.18,rose)
  q.box(0,10.74,-1.33,6.7,.17,3.25,ivory)
  for(const side of [-1,1]){
   q.box(side*2.83,5.13,.14,.5,10.19,.42,ivory)
   for(const y of [3.7,6.99,9.83])q.box(0,y,.12,6.58,.28,.51,ivory)
   for(const y of [2,5.11,8.45])pane(q,side*1.11,y,1.48,2.13,y===5.11)
  }
  for(const v of [-1,1])pane(p,s*14.12,5.24+3.14*v,1.55,2.36,v===1)
  pane(p,s*14.12,5.08,1.5,2.05,true)
  for(const k of [1,2,3])pane(p,s*3.37,1.93+(k-1)*3.18,1.72,2.07,k>1)
  for(const edge of [11.57,16.67])p.box(s*edge,5,.055,.42,9.88,.21,ivory)
  for(let i=0;i<12;i++)p.box(s*14.12,.67+i*.49,.09,4.8,.073,.111,ivory)
  for(const q of [p.frame(s*17,0,-4.6,-s*PI/2),p.frame(s*8,0,-9.2,PI)]){
   for(const u of [-2.9,0,2.9])for(const y of [2.02,5.3,8.39])pane(q,u,y,1.66,2.23,y!==2.02)
  }
 }
 for(const y of [5.11,8.29])pane(p,0,y,1.72,2.07,true)
 for(const y of [3.7,6.99,9.83])p.box(0,y,.13,34.26,.24,.4,ivory)
 p.box(0,.24,0,34.1,.6,.21,'#6d493b')
 p.box(0,1.58,.17,2.31,3.18,.33,dark)
 p.box(0,1.85,.35,1.76,2.45,.054,'#624739')
 p.box(0,1.65,.38,.061,2.83,.08,stone)
 p.box(0,3.66,1.1,9.75,.26,2.22,'#3e3837')
 for(let i=-18;i<=18;i++)p.box(i*.26,4.25,2.15,.047,1.03,.061,dark)
 p.box(0,4.76,2.15,9.6,.08,.09,dark)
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
function glassHouse(art,height){
 art.identify('Курортный бульвар, 9А')
 const p=art.place(-230,terrainSurface(height,-230,-350),-350,PI/2)
 p.box(0,4.94,-9,10,10.53,18,ivory)
 p.box(0,4.94,-1,10,10.56,2.16,'#e3dfd0')
 p.box(0,10.28,-9,10.17,.24,18.3,stone)
 const side=p.frame(5,0,-9,-PI/2)
 for(let j=0;j<8;j++){
  const x=(j-3.5)*2.05
  for(let row=0;row<3;row++)pane(side,x,1.7+row*3.3,1.09,2.28)
 }
 for(const y of [3.2,6.5])side.box(0,y,.1,18,.14,.23,stone)
 for(let j=0;j<6;j++){
  const x=(j-2.5)*1.73
  p.box(x,4.88,.25,1.7,9.53,.14,'#7a8b86')
  p.box(x+.85,4.87,.36,.1,9.63,.18,'#67523c')
  for(const y of [3.18,6.33])p.box(x,y,.36,1.73,.09,.14,'#67523c')
  const post=p.frame(x,0,2.36)
  post.cyl(0,5.63,0,.36,11.26,ivory)
  post.cyl(0,.32,0,.52,.64,stone)
  post.part('cup',0,11.27,0,.76,.48,.76,ivory)
  post.box(0,11.58,0,.82,.2,.82,ivory)
  post.rod(0,10.86,0,0,9.36,2.19,.048,dark)
 }
 p.box(0,9.41,2.1,10.75,.19,4.4,'#a28b70')
 p.box(0,9.38,4.33,10.75,.25,.13,'#655440')
 p.box(0,.55,1.37,10.42,1.27,3.1,'#b2a594')
 p.box(0,1.82,.54,2.68,2.6,.14,'#403b32')
 p.sign(0,3.33,.54,3.65,.48,'Л’ЭТУАЛЬ',ivory,'#3c424a',true)
 for(let i=0;i<5;i++)p.box(0,.89-i*.14,3.21+i*.29,4.34,.6,.31,stone)
 for(const x of [-5,-4,4,5]){
  p.part('cup',x,2.4,3.6,1.2,3.1,1.2,'#3f6043',0,0,0,PI)
  p.part('spire',x,4.2,3.6,1.58,4.4,1.58,'#3f6043')
 }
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
 glassHouse(art,height)
 art.identify(null)
 art.level('land')
}
