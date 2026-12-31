import {crossing} from './liebknecht.js?v=21320'

// The surveyed zebra connects both carriageways (map.p[791]).
// Local u follows the outbound lanes, w points to the eastern pavement.
const angle=Math.atan2(-10,2),half=Math.PI/2
const white='#f6f5ed',steel='#929b9d',blue='#164e98',red='#b82f2a'

export function paintGate161(c,asphalt='#66686b'){
 c.save()
 c.translate(716,-4529)
 c.rotate(angle)
 c.fillStyle='#aea69a'
 c.fillRect(-10,-36,24,28)
 c.fillStyle=asphalt
 c.fillRect(-2.32,-8.05,4.64,16.1)
 c.fillStyle=white
 for(let i=-8;i<8;i++)c.fillRect(-1.85,i+.23,3.7,.54)
 for(let i=0;i<5;i++){
  c.fillRect(-24-i*.75,.53,.24,6.4)
  c.fillRect(28+i*.75,-7.6,.24,7)
 }
 for(let i=-9;i<=12;i++){
  c.fillStyle=i%2?'#363938':white
  c.fillRect(i,-9.1,1,.23)
 }
 c.restore()
}

function post(p){
 const navy='#163765',glass='#445867',stone='#a28d7a'
 p.box(0,-.48,0,13,1.75,13.5,stone)
 p.box(0,.42,0,13.3,.24,13.8,'#d9c8af')
 p.box(0,2.47,0,11.8,3.98,11.9,'#edece5')
 p.box(0,1.57,0,11.9,.71,12,navy)
 p.box(0,4.54,0,12.4,.22,12.5,steel)
 for(let j=0;j<4;j++){
  const q=p.frame(0,0,0,j*half)
  for(let i=-3;i<=3;i++){
   q.box(i*1.56,3.24,5.96,1.53,1.38,.15,white)
   q.box(i*1.56,3.24,6.05,1.39,1.23,.06,glass)
   q.box(i*1.56,3.56,6.09,1.39,.055,.04,steel)
   q.box(i*1.56,3.24,6.1,.053,1.25,.04,white)
  }
  if(j)q.sign(0,1.57,6.04,4.1,.61,'ПОЛИЦИЯ',white,navy)
 }
 for(let i=0;i<3;i++)p.box(0,.09+i*.18,7.4-i*.3,3.3,.18,.38,stone)
 p.box(0,1.78,6.14,2,2.56,.12,navy)
 for(const x of [-.45,.45])p.box(x,1.78,6.22,.84,2.34,.08,glass)
 p.sign(0,4.16,6.12,4,.48,'ПОЛИЦИЯ',white,navy)
 // Raised white inspection canopy on the avenue side of the booth.
 for(const x of [-6,6])for(const z of [6.45,15.2]){
  p.cyl(x,2.29,z,.34,6.28,white)
  p.cyl(x,.47,z,.52,1.36,stone)
 }
 p.box(0,5.49,8.28,16.2,.55,16.6,white)
 p.box(0,5.59,8.28,16.28,.24,16.68,navy)
 for(const x of [-5,0,5])p.box(x,5.17,11,2,.09,.45,white,0,0,1)
 p.cyl(-3,10,1,.091,9,steel)
 for(let i=0;i<3;i++)p.box(-1.97,13.97-i*.4,1,2,.4,.065,[white,blue,red][i])
 p.cyl(4,11,-2,.074,14,steel)
 for(let i=0;i<4;i++)p.box(4,15+i*.67,-2,1-i*.15,.049,.045,steel)
}

function gantry(p){
 for(const w of [-9,0,9]){
  p.cyl(0,3.1,w,.39,7.7,'#cccac2')
  p.cyl(0,.25,w,.57,1.2,'#898985')
 }
 const front=p.frame(0,0,0,-half),back=p.frame(0,0,0,half)
 front.box(0,7.96,0,19.3,2.25,.32,steel)
 front.box(0,7.96,.17,19.16,2.14,.06,red)
 front.sign(0,8.12,.22,10.6,1.41,'80 ЛЕТ ПОБЕДЫ',white,red,true)
 for(const s of [-1,1]){
  front.sign(s*7.25,8.1,.22,3.3,1,' '+(s<0?'1945':'2025')+' ',red,white,true)
  front.box(s*7.33,7.19,.22,4.3,.09,.06,'#f9cd6b')
  const q=s<0?back:front
  q.box(4.38,6.12,0,6.03,1.49,.2,steel)
  if(s<0)q.sign(4.38,6.12,.12,5.93,1.4,'СЧАСТЛИВОГО ПУТИ!',blue,'#f7d63c',true)
  else{
   q.sign(4.38,6.5,.12,5.94,.61,'Город-курорт',blue,white,true)
   q.sign(4.38,5.8,.12,5.94,.8,'КИСЛОВОДСК',red,white,true)
  }
  for(const x of [.79,8.05]){
   const f=q.frame(x,5.92-2.84,.16)
   // Invert the sign support so it attaches to the crossbeam above.
   crossing({...f,cyl:()=>f.cyl(0,3.57,0,.08,.6,steel)})
  }
 }
 for(const y of [6.86,9.03])back.box(0,y,.52,19.5,.13,.17,steel)
 for(let i=-9;i<10;i++){
  back.box(i,7.96,.52,.075,2.17,.085,steel)
  if(i<9)back.rod(i,7.01,.52,i+1,8.93,.52,.061,steel)
  if(i%4===0){
   front.rod(i,9,0,i,9.41,.83,.08,steel)
   front.box(i,9.41,.83,.55,.15,.33,'#4a4741')
  }
 }
}

export function gate161(art,height){
 art.level('public',940)
 const axis=art.place(716,0,-4529,angle)
 function at(u,w,turn=0){
  const [x,,z]=axis.world(u,0,w)
  return art.place(x,height(x,z),z,angle+turn)
 }
 post(at(1,-27))
 gantry(at(0,0))
 art.level('public',480)
 for(const s of [-1,1]){
  for(let i=3;i<19;i+=2){
   const p=at(s*i,0)
   p.box(0,.32,0,.12,1.18,.16,steel)
   for(const y of [.42,.67])p.box(0,y,0,2.04,.21,.28,'#b7bdbb')
  }
  const f=at(s*18,0,-s*half)
  f.cyl(0,1.2,0,.084,2.8,steel)
  f.box(0,1,.07,.62,1.52,.08,white)
  for(let i=0;i<4;i++)f.rod(-.28,.58+i*.35,.134,.28,.32+i*.35,.134,.127,red)
  f.part('cyl',0,2.19,.08,.81,.09,.81,blue,0,0,0,half)
  f.rod(-.19,2.38,.15,.17,2.02,.15,.087,white)
  f.box(.18,2.13,.15,.08,.28,.05,white)
  f.box(.075,2.02,.15,.29,.08,.05,white)
 }
 const q=at(-32,-8.56,-half)
 q.cyl(0,1.67,0,.078,4.15,steel)
 for(const [y,col] of [[3.42,white],[2.52,blue]]){
  q.part('cyl',0,y,.07,.8,.08,.8,red,0,0,0,half)
  q.part('cyl',0,y,.13,.65,.08,.65,col,0,0,0,half)
 }
 q.sign(0,3.42,.18,.47,.35,'40','#232323',white,true)
 for(const s of [-1,1])q.rod(-.24,2.52+s*.24,.19,.24,2.52-s*.24,.19,.065,red)
 q.sign(0,1.86,.12,.8,.32,'100 м','#222',white,true)
}
