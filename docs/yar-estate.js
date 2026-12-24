// План в местных координатах: контуры OSM из city.json, аллеи 1337–1342 из map.json.
// Белая вилла и флигели: городской путеводитель, фотогалерея 407.
// https://kislovodsk-kurort.org/o-gorode-kurorte/putevoditel/dostoprimechatelnosti1547716151/muzei-usadba-hudozhnika-na-iaroshenko
// https://museumyaroshenko.ru/history
// https://commons.wikimedia.org/wiki/File:Дача_Дондукова-Корсакова.JPG
export const yarEstateBuildings=new Set([1717,1730,1732,1733,1745,4647])
const {PI,atan2,hypot,round}=Math
const white='#f3f1e9',stone='#b8a995',glass='#3e5055',roof='#587376',wood='#69442c'
function pane(p,x,y,z,w,h,trim=white,shutters=false){
 p.box(x,y,z,w+.23,h+.19,.17,trim)
 p.box(x,y,z+.12,w,h,.11,glass)
 p.box(x,y+h*.24,z+.2,w,.084,.07,trim)
 for(const k of [-1,1]){
  p.box(x+k*w*.18,y,z+.19,.08,h,.07,trim)
  if(shutters){
   p.box(x+k*(w*.5+.27),y,z+.1,.48,h,.17,trim)
   for(let i=0;i<6;i++)p.box(x+k*(w*.5+.27),y+(i-2.5)*h*.14,z+.2,.44,.04,.04,stone)
  }
 }
 p.box(x,y-h*.5-.12,z+.15,w+.43,.15,.37,trim)
 p.box(x,y+h*.5+.13,z+.16,w+.35,.14,.31,trim)
}
function rail(p,a,b,y,z){
 p.box((a+b)/2,y+.82,z,b-a,.12,.22,white)
 p.box((a+b)/2,y+.06,z,b-a,.12,.2,white)
 const count=round((b-a)/.27)
 for(let i=0;i<=count;i++){
  const x=a+i*(b-a)/count
  p.cyl(x,y+.4,z,.09,.73,white)
  p.part('orb',x,y+.34,z,.18,.35,.18,white)
 }
}
function stairs(p,x,z,w,level){
 const n=Math.ceil(level/.16)
 for(let i=0;i<n;i++){
  const h=level*(1-i/n)
  p.box(x,h/2-.41,z+i*.31,w,h+.82,.33,stone)
 }
}
function villa(p){
 p.box(0,.16,0,13.8,2.16,14.34,stone)
 p.box(0,3.13,-1.18,13.61,3.82,11.54,white)
 p.box(3.48,3.13,5.82,6.65,3.82,2.42,white)
 p.box(-3.34,3.13,4.64,6.86,3.82,.24,wood)
 p.box(-3.24,1.28,6.17,7.25,.19,3.02,white)
 p.box(-.8,2.67,4.87,1.49,2.62,.15,white)
 for(let i=0;i<4;i++){
  const x=-6.57+i*2.19
  p.box(x,3.15,7.51,.25,3.62,.26,white)
  for(const y of [1.48,4.67])p.box(x,y,7.51,.43,.28,.43,white)
 }
 p.box(0,4.97,0,14.45,.35,15.72,white)
 p.part('mansard',0,5.94,0,14.68,1.68,15.88,roof)
 pane(p,3.77,3.06,7,2.64,2.16)
 for(const x of [2.2,5.31])p.box(x,3.1,7.13,.19,2.64,.24,white)
 for(const a of [PI/2,PI,-PI/2]){
  const f=p.frame(0,0,0,a)
  for(const x of [-4.57,0,4.57])if(a!==PI/2||x<4)pane(f,x,3.1,a===PI?7:6.82,1.55,2.16)
 }
 // Два боковых марша перед верандой.
 const porch=p.frame(-2.94,0,7.5)
 porch.box(0,.19,.84,3.05,2.31,1.71,stone)
 rail(p,-6.53,-4.44,1.4,7.54)
 rail(p,-1.45,.22,1.4,7.54)
 rail(porch,-1.44,1.44,1.4,1.71)
 for(const s of [-1,1]){
  const q=porch.frame(s*1.51,0,.87,-s*PI/2)
  stairs(q,0,.12,1.65,1.4)
  q.rod(.8,2.26,0,.8,.88,2.88,.12,white)
  for(let i=0;i<10;i++)q.cyl(.81,1.79-i*.14,i*.31,.1,.81,white)
 }
}
function wing(p,number){
 const blue=number===1?'#bfd7da':'#ccdfe4'
 p.box(0,.09,0,12.13,1.44,20.1,stone)
 p.box(0,2.58,0,12,3.65,20,blue)
 p.box(0,4.49,0,13.35,.33,21.17,white)
 p.part('mansard',0,5.42,0,13.39,1.63,21.25,roof)
 for(const s of [-1,1]){
  const f=p.frame(6*s,0,0,-s*PI/2)
  for(let i=0;i<7;i++)pane(f,(i-3)*2.56,2.65,.06,1.21,1.86,white,true)
  for(const z of [-4.9,4.9]){
   f.box(z,5.59,-2.19,1.61,1.1,1.72,blue)
   pane(f,z,5.6,-1.29,.8,.66)
   f.part('pyr',z,6.29,-2.19,1.93,.67,2.08,roof)
  }
 }
 for(const s of [-1,1]){
  const q=p.frame(0,0,s*10,s<0?PI:0)
  q.box(0,.19,.85,12,1.22,1.84,stone)
  q.box(0,4.56,.92,12.57,.27,2.4,white)
  q.box(0,4.72,.92,12.52,.15,2.34,roof)
  for(let i=0;i<4;i++){
   const x=(i-1.5)*3.65
   q.box(x,2.54,1.65,.2,3.7,.2,white)
   for(const k of [-1,1])q.rod(x,3.62,1.65,x+k*.69,4.32,1.65,.09,white)
  }
  for(const x of [-3.66,3.66])pane(q,x,2.57,.08,1.42,1.96)
  q.box(0,2.2,.12,1.56,2.73,.15,white)
  stairs(q,0,1.93,2.54,.78)
  for(const k of [-1,1])rail(q,k*3.31-1.92,k*3.31+1.92,.79,1.69)
  for(let j=-17;j<=17;j++)q.box(j*.34,4.25,1.79,.22,.22,.07,white,0,PI/4)
 }
}
function dacha(p){
 const ochre='#e9cc98'
 p.box(0,2.47,0,21.5,8.3,12.7,ochre)
 p.box(-9.4,2,4.28,8.6,6.2,6.4,ochre)
 p.box(0,6.47,0,22.2,.55,13.32,white)
 p.part('mansard',0,7.43,0,22.58,1.59,13.72,'#68737a')
 p.cyl(-1.7,7.41,0,7.8,3.84,ochre)
 p.cyl(-1.7,9.36,0,8.2,.46,white)
 p.part('orb',-1.7,9.45,0,8.23,2.96,8.23,'#68737a')
 for(let i=0;i<10;i++)pane(p.frame(-1.7,0,0,i*PI/5),0,8.16,3.88,1.33,1.77)
 for(const s of [-1,1]){
  const f=p.frame(0,0,0,s*PI/2)
  for(const x of [-4.3,4.3])pane(f,x,3.12,10.8,1.91,3.1)
 }
 for(const x of [-8.3,-5.3,5.3,8.3])pane(p,x,3.39,6.4,1.72,3.36)
 p.box(0,1.1,7.52,7.82,2.39,3.08,stone)
 p.box(0,4.02,6.42,2.38,3.44,.16,wood)
 for(const x of [-3.34,-2.56,2.56,3.34]){
  p.cyl(x,4.17,8.5,.47,4.1,white)
  for(const y of [2.24,6.14])p.box(x,y,8.5,.74,.31,.68,white)
 }
 p.box(0,6.48,7.52,8.31,.54,3.52,white)
 p.part('pyr',0,7.34,7.51,8.32,1.29,3.61,'#67747b')
 stairs(p,0,9.13,4.35,2.14)
}
// Контуры 3 и 5 сложные. Геометрия секций следует граням плана, без вымышленных вывесок.
function block(art,height,row){
 const [,,floors,,name,ring]=row
 art.identify(name)
 let area=0
 for(let i=0;i<ring.length-2;i+=2)area+=ring[i]*ring[i+3]-ring[i+1]*ring[i+2]
 for(let i=0;i<ring.length-2;i+=2){
  const [x,z,u,v]=ring.slice(i,i+4),len=hypot(u-x,v-z)
  const a=atan2(v-z,u-x)+(area>0?PI:0)
  const p=art.place((x+u)/2,height((x+u)/2,(z+v)/2),(z+v)/2,a)
  p.box(0,4.28,.08,len+.04,10.1,.22,'#d5c49e')
  p.box(0,.27,.12,len,.59,.22,stone)
  p.box(0,9.44,.16,len+.15,.38,.53,white)
  if(len<3)continue
  const count=round(len/3.2)
  for(let j=0;j<count;j++){
   const x=(j+.5)*len/count-len/2
   for(let k=0;k<floors;k++)pane(p,x,1.77+k*3.05,.23,1.49,1.83)
  }
 }
}
export function renderYarEstate(art,height,buildings,atlas){
 art.level('public',1350)
 for(const [id,x,z,a,build] of [
  [1730,-116,794.5,-.05,villa],
  [1733,-88,813,0,p=>wing(p,2)],
  [1745,-88,836,0,p=>wing(p,1)],
  [1717,-151,795,PI,dacha],
  [1732,-119.5,825.5,.04,p=>{
   p.box(0,1.51,0,6.1,4.13,15.1,'#eee5d5')
   p.part('mansard',0,4.18,0,6.62,1.39,15.8,roof)
   for(const s of [-1,1])for(const x of [-4.62,0,4.62])pane(p.frame(0,0,0,s*PI/2),x,1.95,3.09,1.15,1.54)
  }],
  [4647,-67.5,779.5,0,p=>{
   p.box(0,1.41,0,5,3.76,6.4,'#e4decf')
   p.part('pyr',0,4.1,0,5.51,1.61,6.87,roof)
   pane(p,0,1.75,3.21,1.48,1.89)
  }]
 ]){
  art.identify(atlas.facades.get(id)?.rec.n??buildings[id][4])
  build(art.place(x,height(x,z),z,a))
 }
 // Объёмы 3 и 5 создаёт основной рендерер, а здесь добавляются только фасады.
 for(const id of [1713,1715])block(art,height,buildings[id])
 art.identify(null)
 art.level('land',575)
 const border=[[-113,808],[-110,811],[-106,811],[-102,811],[-101,816],[-101,822],[-104,826]]
 for(const [i,[x,z]] of border.entries()){
  const p=art.place(x,height(x,z),z)
  p.part('hedge',0,.55,0,1.55,1.46,1.59,'#405e32')
  for(let j=0;j<8;j++)p.part('orb',Math.cos(j)*.6,.87+j%3*.19,Math.sin(j)*.52,.23,.21,.26,i%2?'#bd485b':'#f7cea6')
 }
}
