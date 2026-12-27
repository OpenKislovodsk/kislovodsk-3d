// Pedestrian descent below the Philharmonic and the chapel garden.
import {lamp} from './kurortNorth.js?v=5'
const {cos,sin,hypot,PI}=Math
const cream='#f1dbb5',stone='#b19571',iron='#343b3e'
export function paintMarks(c,roads){
 c.save()
 // Мощение огибает угловой вход, террасу и ступени со стороны галереи.
 c.fillStyle='#c8ab90'
 c.beginPath()
 c.moveTo(-204,-83)
 for(const [x,z] of [[-206,-77],[-202,-62],[-201,-54],[-204,-45],[-193,-44],[-188,-64],[-195,-76],[-198,-82]])c.lineTo(x,z)
 c.closePath()
 c.fill()
 // Lay the diamonds in one world coordinate system through all bends.
 c.beginPath()
 const path=roads[2961][2].slice(0,2).concat(roads[159][2])
 for(let i=2;i<path.length-2;i+=2){
  const x=path[i-2],z=path[i-1],u=path[i],v=path[i+1]
  const a=Math.atan2(v-z,u-x),w=i===2?4:6.1
  c.save()
  c.translate(x,z);c.rotate(a)
  c.rect(i===2?2:-1.8,-w,hypot(u-x,v-z)+(i===2?0:2),w*2)
  c.restore()
 }
 c.clip()
 c.fillStyle='#ddcdb0'
 c.fillRect(-225,-143,248,80)
 c.translate(-105,-93);c.rotate(PI/4)
 for(let i=-32;i<=32;i++)for(let j=-32;j<=32;j++){
  const x=i*3.8,y=j*3.8
  if(Math.abs((x+y)*.707-7+Math.max(0,x-y)*.22)>21)continue
  c.fillStyle=(i+j)%2?'#ad8980':'#b8afa2'
  c.fillRect(x,y,3.42,3.42)
  if((i+j)%2){c.fillStyle='#b4aba0';c.fillRect(x+.76,y+.76,1.9,1.9)}
 }
 c.restore()
 c.beginPath()
}
export function marksWalk(art,height){
 const at=(x,z,a=0)=>art.place(x,height(x,z),z,a)
 art.level('land',920)
 art.identify('Улица Карла Маркса')
 const line=[[-112,-92],[-56,-100],[-33,-108],[5,-128]]
 for(let i=1;i<line.length;i++){
  const [x,z]=line[i-1],[u,v]=line[i],a=Math.atan2(v-z,u-x)
  const n=Math.ceil(hypot(u-x,v-z)/3),w=hypot(u-x,v-z)/n
  for(let k=0;k<n;k++){
   const t=(k+.5)/n,p=at(x+(u-x)*t,z+(v-z)*t,a)
   p.box(0,.88,-.51,w+.14,5.26,1,stone)
   for(let j=0;j<6;j++)p.box(0,.31+j*.56,.005,w-.016,.535,.12,(j+k)%3?'#c4ab89':'#cfb899')
   p.box(0,3.52,-.47,w+.16,.22,1.39,cream)
   if(k%4===0)p.box(-w/2,1.59,0,.49,4,.49,cream)
   if(k%6===2){
    p.box(0,1.86,.24,2.4,1.94,.18,iron)
    p.sign(0,1.86,.35,2.23,1.71,'КУРЗАЛ','#ffd899','#374655')
    for(let j=-2;j<=2;j++)p.part('orb',j*.43,2.91,.23,.26,.29,.09,iron)
    p.cyl(.2,.51,.94,.37,.83,iron)
    p.part('spire',.2,1.05,.94,.58,.28,.58,iron)
   }
   if(i===3){
    p.cyl(-w/2,4.06,-.46,.085,.98,iron)
    for(const h of [3.83,4.45])p.box(0,h,-.46,w+.08,.066,.073,iron)
   }
  }
 }
 const gate=at(5,-123,-.48)
 for(let j=0;j<5;j++)gate.box(j*.31,-.45+j*.069,2.6,.34,1.1+j*.136,3.55,'#9f9485')
 gate.box(.62,.03,.81,2,.92,.13,'#baae9a')
 for(let j=0;j<9;j++)gate.part('hedge',j*.42-2,.49,4.65,.6,.7,.71,j%2?'#c83862':'#dd617d')
 const pole=at(-1,-124,1.06)
 pole.cyl(0,1.33,0,.063,2.74,iron)
 for(let j=0;j<2;j++)pole.part('cyl',0,2.6,j*.035,.74-j*.12,.055,.74-j*.12,j?'#f9f5ed':'#b3362d',0,0,0,PI/2)
 for(const s of [-1,1]){
  pole.part('cyl',s*.136,2.56,.077,.19,.021,.19,iron,0,0,0,PI/2)
  pole.part('cyl',s*.136,2.56,.09,.14,.012,.14,'#f9f5ed',0,0,0,PI/2)
  pole.rod(s*.136,2.56,.1,-.05,2.68,.1,.021,iron)
 }
 pole.rod(.13,2.56,.1,.08,2.74,.1,.023,iron)
 art.level('public',1450)
 art.identify('Алексеевская часовня')
 const o=at(-191.5,-22,PI/2)
 o.cyl(0,1.64,0,11.65,7.68,'#e5c699')
 for(const h of [.41,4.31,5.34])o.cyl(0,h,0,12.05,.31,cream)
 o.part('orb',0,5.31,0,11.63,6.91,11.63,'#bc7554')
 for(let i=0;i<24;i++){
  const q=o.frame(0,0,0,i*PI/12)
  for(let j=0;j<6;j++){
   const r=t=>5.82*cos(t*PI/12),y=t=>5.31+3.47*sin(t*PI/12)
   q.rod(0,y(j),r(j),0,y(j+1),r(j+1),.043,'#965238')
  }
  if(i%4)continue
  q.box(0,2.11,5.79,1.84,2.94,.22,i?'#846049':'#533d2a')
  q.part('cyl',0,3.42,5.79,1.87,.27,1.87,'#554539',0,0,0,PI/2)
  for(let k=0;k<10;k++){
   const a=k*PI/10,b=a+PI/10
   q.rod(cos(a),3.42+sin(a),5.96,cos(b),3.42+sin(b),5.96,.14,cream)
  }
 }
 for(const x of [-2.49,-.98,.98,2.49]){
  o.cyl(x,2.59,7.24,.4,4.39,cream)
  for(const h of [.51,4.67])o.cyl(x,h,7.24,.59,.26,cream)
 }
 for(let i=0;i<4;i++)o.box(0,-.47+i*.079,7,5.89,1.17+i*.16,5.2-i*.62,cream)
 o.box(0,4.93,6.49,6.24,.37,2.95,cream)
 o.sign(0,4.91,8,5.62,.34,'АЛЕКСЕЕВСКАЯ ЧАСОВНЯ','#664029',cream)
 for(const s of [-1,1])o.box(s*1.55,5.53,6.43,3.43,.17,3.4,'#a35e43',0,-s*.31)
 o.cyl(0,9.45,0,.11,1.74,'#d7a34d')
 o.box(0,9.8,0,.94,.13,.13,'#d7a34d')
 for(const side of [-1,1])for(let i=0;i<5;i++){
  const p=at(-196+i*2.4,-22+side*7)
  for(let j=0;j<3;j++)p.part('hedge',0,.57+j*.75,0,1.48-.34*j,1.72,1.42-.33*j,'#43632a')
 }
 art.identify(null)
 art.level('trees',940)
 function tree(x,z,i){
  const p=at(x,z),h=6.61+sin(i)*1.52
  p.cyl(0,h/2,0,.41,h,'#695340')
  for(let j=0;j<5;j++){
   const u=cos(j*2.51)*1.79,w=sin(j*2.51)*1.79,v=h+j*.86
   p.rod(0,h*.54,0,u,v,w,.19,'#695340')
   p.part('hedge',u,v,w,5.46,4.82,4.98,['#49692f','#537435','#637e38'][(i+j)%3])
  }
 }
 for(let i=0;i<7;i++)tree(-107+i*9,-100-i*1.38,i)
 for(let i=0;i<7;i++)tree(-218,-35+i*8,i)
 for(const [x,z] of [[-185,-35],[-201,-8],[-180,-13],[-196,6],[-166,42],[-177,63],[-158,83]])tree(x,z,3)
 for(const side of [-1,1])for(let i=0;i<6;i++){
  const z=155+i*7.1,x=-79+(z-158)*.9
  if(side===1&&(i===2||i>=4)||side===-1&&i===0)continue
  tree(x+side*3.27,z-side*2.94,i)
 }
 art.level('land',680)
 for(let j=0;j<3;j++)lamp(at(-201,-38+19*j))
 art.identify(null)
}
