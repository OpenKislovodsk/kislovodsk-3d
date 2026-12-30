// Пять комплексов. Участки и корпуса привязаны к контурам city.b.
// https://sanzarya.ru/about/gallery/ — корпуса, подъезд и фонтан «Зари».
// https://www.medmvd1.ru/index.php/feed/atom/novosti/sanatorii-mvd/component/content/nerealizovannye-putevki/nerealizovannye-putevki/elbrus.html
// https://kislovodsk.su/sanatoriy-sosnovaya-roscha/ — историческая фотография «Сосновой рощи».
// https://sanatoriikislovodsk.ru/sanatorii/pansionat-oktyabr/foto — пансионат на Герцена.
// https://semicvetik-sanat.ru/ — адрес и сведения о санатории.
import {terrainSurface} from './clearance.js?v=2125'

const {sin,cos,PI,abs,max,min,atan2,hypot,round}=Math
const ivory='#f8f2df',gold='#ecd39d',stone='#b8a787',metal='#454c47',glass='#435a68'
const slate='#767b77',red='#9f4337',pine='#446432',light='#e8e7d9'
const sites=[
 ['r46',1652,1818,242,-1.67,.49,25],
 ['r48',603,948,192,-.12,.47,15],
 ['r61',630,-88,103,-2.77,.41,14],
 ['r64',498,315,141,1.66,.43,12]
]
const blocks={
 2687:[7,23.5],2688:[3,12.9],8837:[3,11.7],8838:[2,7.6],8839:[2,7.6],
 15189:[2,7.6],15190:[2,7.6],16756:[2,7.6],1699:[2,7.65],
 17622:[3,11.4],1813:[2,7.8]
}
export const hillsideBuildings=new Set(Object.keys(blocks).map(Number))

export function prepareHillsideSanatoria(city,atlas,places){
 for(const [code,x,z,r,a,p,top] of sites){
  const rec=atlas.keys.get(code)
  Object.assign(rec,{x,z,r,a,p,top})
  places[rec.i].splice(1,2,x,z)
 }
 // Каталог разрезает контур «Зари» на три части при регистрации карты.
 for(const [id,entry] of atlas.facades)if(entry.rec.code==='r46')hillsideBuildings.add(id)
 for(const id of hillsideBuildings){
  const [floor,h]=blocks[id]||[3,11.3]
  city.b[id].splice(0,4,'spa',h,floor,'model')
 }
}

export function hillsideSanatoriaGrade(x,z,original){
 if(x<180||x>1780||z< -150||z>1980)return original
 const plate=(cx,cz,w,d,y,angle=0)=>{
  const u=(x-cx)*cos(angle)+(z-cz)*sin(angle),v=(z-cz)*cos(angle)-(x-cx)*sin(angle)
  const t=min(1,max(0,max(abs(u)-w,abs(v)-d)/23))
  original+=(y-original)*(1-t*t*(3-2*t))
 }
 if(z>1600){
  plate(1672,1831,30,65,100.4,-.17)
  plate(1655,1742,57,39,101.1,-.58)
  plate(1613,1870,22,22,99.8)
 }else if(z>780){
  plate(602,943,88,39,19.7,.19)
  plate(620,899,18,22,20.2,.19)
  plate(473,1045,16,17,-7.4)
 }else if(z>200){
  plate(497,323,52,13,7.45,-1.39)
  plate(479,280,18,8,10.15,-1.08)
 }else if(z> -150){
  plate(632,-60,10,11,-4.6,.29)
 }
 return original
}

function window(f,w,h,lit=0,wood=ivory){
 f.box(0,0,.067,w+.14,h+.16,.14,wood)
 f.box(0,0,.154,w,h,.055,glass,0,0,lit)
 f.box(0,0,.191,.055,h,.05,wood)
 f.box(0,h*.3,.191,w,.05,.05,wood)
 f.box(0,-h*.52,.134,w+.2,.12,.34,wood)
}
function arch(f,r,col){
 for(let j=0;j<12;j++){
  const a=j*PI/12,b=a+PI/12
  f.rod(r*cos(a),r*sin(a),0,r*cos(b),r*sin(b),0,.17,col)
 }
}
function railing(f,w,h=1){
 f.box(0,h,0,w,.065,.11,metal)
 f.box(0,.15,0,w,.054,.07,metal)
 for(let i=0;i<=round(w/.19);i++)f.box(w*(i/round(w/.19)-.5),h*.5,0,.041,h,.045,metal)
}

function windows(f,w,h,n,classic){
 const cols=max(1,round(w/3.16)),pitch=w/cols
 for(let j=0;j<cols;j++){
  const x=(j+.5)*pitch-w*.5
  for(let i=0;i<n;i++){
   const y=(i+.53)*h/n
   const q=f.frame(x,y,0)
   window(q,pitch*.64,h/n*.58,(i+j)%6===1?1:0)
   if(classic&&i===n-1&&h>8){
    q.box(0,h/n*.32,.13,pitch*.79,.18,.28,ivory)
    for(const side of [-1,1])q.box(side*pitch*.34,0,.128,.136,h/n*.66,.17,ivory)
   }
  }
 }
}

function villa(p,w,d,h,n,cap=1.48,color=gold,roof=slate){
 p.box(0,h/2-2.6,0,w,h+5.2,d,color)
 p.box(0,h,.02,w+.55,.33,d+.5,ivory)
 p.part('mansard',0,h+.15+cap/2,0,w+.45,cap,d+.43,roof)
 for(const side of [-1,1]){
  const f=p.frame(0,0,d*.5*side,side===1?0:PI)
  const end=p.frame(w*.5*side,0,0,-side*PI/2)
  windows(f,w,h,n,true)
  windows(end,d,h,n,true)
  for(let j=1;j<n;j++)f.box(0,j*h/n,.08,w,.17,.16,ivory)
  f.box(0,.49,.12,w,1.04,.29,stone)
 }
}

function entry(p,height,width,name,tint=metal,depth=3.23){
 const [x,y,z]=p.world(0,0,depth)
 const floor=terrainSurface(height,x,z)-y+.43
 const q=p.frame(0,floor,0)
 q.box(0,1.66,.18,width,3.34,.38,tint)
 for(let i=-2;i<=2;i++)window(q.frame(width*i/5,1.6,.34),width/5-.14,2.91,1)
 q.box(0,3.52,depth/2,width+.42,.32,depth+.3,tint)
 q.box(0,3.74,depth/2,width+.53,.11,depth+.43,ivory)
 q.sign(0,3.52,depth+.17,width,.55,name,ivory,tint,true)
 q.box(0,-.28,depth/2,width+.42,.62,depth,stone)
 for(let j=0;j<3;j++){
  const h=.44-j*.144
  q.box(0,-.43+h/2,depth+.22+j*.36,width+.35,h,.37,stone)
 }
 for(const side of [-1,1]){
  q.cyl(side*width*.46,1.61,depth-.12,.24,3.27,ivory)
  q.rod(side*width*.46,.96,depth,side*width*.46,.55,depth+1.21,.068,metal)
  q.cyl(side*width*.46,.047,depth+1.17,.081,1.1,metal)
 }
}

function garden(art,height,x,z,r,color){
 const q=art.place(x,terrainSurface(height,x,z)+.07,z)
 q.part('hedge',0,.18,0,r*2,.54,r*2,'#4f713e')
 for(let i=0;i<12;i++)q.part('orb',r*.66*cos(i*PI/6),.39,r*.66*sin(i*PI/6),.41,.35,.43,color)
 q.part('hedge',0,.39,0,r*1.26,.68,r*1.41,'#789650')
}

function shrubs(art,height,x,z,h){
 const q=art.place(x,terrainSurface(height,x,z),z)
 q.cyl(0,h*.3,0,.23,h*.62,'#67523a')
 q.part('spire',0,h*.52,0,h*.33,h*.83,h*.33,pine)
 q.part('spire',0,h*.76,0,h*.3,h*.65,h*.3,'#546a3c')
}

function walk(art,height,x,z,u,v,w){
 const n=Math.ceil(hypot(u-x,v-z)/1.16),length=hypot(u-x,v-z)/n
 const angle=atan2(v-z,u-x)
 for(let i=0;i<n;i++){
  const t=(i+.5)/n,px=x+(u-x)*t,pz=z+(v-z)*t
  const q=art.place(px,terrainSurface(height,px,pz)+.08,pz,angle)
  q.box(0,0,0,length+.05,.15,w,i%2?'#cfc3a8':'#d8cbb2')
  for(const side of [-1,1])q.box(0,.1,w*.5*side,length+.05,.07,.18,ivory)
 }
}

function october(art,height){
 // Главный верхний корпус и его мансарду рисует herzenMiddle.
 const p=art.place(632,height(632,-60),-60,.298)
 villa(p,16.39,20.36,7.65,2,1.68,'#f0d599','#a86150')
 const front=p.frame(0,0,-10.18,PI)
 front.box(0,2.21,.29,3.84,4.34,.46,ivory)
 front.box(0,1.97,.56,3.13,3.93,.13,'#745239')
 for(const x of [-1.2,0,1.2])front.box(x,1.92,.65,.085,3.49,.14,ivory)
 front.box(0,4.43,.35,3.46,.24,.36,ivory)
 arch(front.frame(0,4.58,.27),1.66,ivory)
 for(let i=-6;i<=6;i++){
  const q=front.frame(i*.31,4.72+.35*cos(i*.23),1.22)
  q.box(0,0,0,.37,.09,2.12,'#586268',0,-i*.045)
 }
 for(const side of [-1,1]){
  front.cyl(side*2.28,2.27,1.71,.26,4.54,ivory)
  front.cyl(side*2.28,4.46,1.71,.47,.14,ivory)
 }
 const [x,,z]=front.world(0,0,2.1)
 const q=art.place(x,terrainSurface(height,x,z),z,.298+PI)
 q.box(0,.34,0,4.7,.7,2.1,stone)
 for(let j=0;j<4;j++)q.box(0,.59-j*.16,1.26+j*.31,4.89,.17,.34,j%2?'#c5b598':'#d7c8ad')
}

function sosnovaya(art,height){
 const p=art.place(496,height(496,324),324,-1.389)
 villa(p,105.17,13.22,11.12,3,2.09,'#eed483','#647e6a')
 villa(p.frame(-8.67,0,15.97,.48),11.09,20.43,9.63,2,1.78,'#eed483','#647e6a')
 const q=p.frame(-6.63,0,6.56)
 q.box(0,5.36,.15,13.45,11.04,.61,'#efd481')
 q.box(0,5.14,1.64,12.43,.27,3.26,ivory)
 for(const side of [-1,1]){
  q.cyl(6.08*side,2.56,3.04,.44,5.12,ivory)
  q.box(side*5.56,8.15,.32,.31,5.5,.34,ivory)
  q.box(side*1.63,1.97,.41,.34,4.16,.26,ivory)
  q.box(side*1.49,3.53,1.75,.09,.09,3.14,metal)
 }
 railing(q.frame(0,5.26,3.15),12.2)
 for(let i=-1;i<=1;i++){
  const f=q.frame(i*3.61,5.25,.52)
  window(f.frame(0,1.55,0),2.22,3.1,1)
  arch(f.frame(0,3.13,.102),1.09,ivory)
  f.box(0,3.56,.04,1.68,.91,.13,glass)
  if(i!==0)window(q.frame(i*3.61,2.64,.48),2.05,3.43,0)
 }
 q.box(0,1.82,.36,2.96,3.68,.26,'#855838')
 for(const side of [-1,1])q.box(side*.61,2.27,.56,.97,2.06,.11,glass)
 q.box(0,1.83,.65,.11,3.47,.07,ivory)
 q.sign(0,12.41,.49,13.41,1.36,'СОСНОВАЯ РОЩА',red,ivory)
 p.box(-6.63,11.5,6.56,13.64,.61,.9,ivory)
 for(const side of [-1,1])q.box(side*5.41,11.73,.61,.15,1.27,.15,metal)
 villa(art.place(478,height(478,280),280,-1.085),35.36,12.41,7.8,2,1.68,'#e9cc89','#627461')
 art.level('land',850)
 const [x,,z]=q.world(0,0,3.4)
 walk(art,height,x,z,x+11.7,z+2.17,3.52)
 for(const sign of [-1,1])for(let j=0;j<4;j++){
  const [x,,z]=q.world(sign*(3.04+1.78*j),0,5.96)
  garden(art,height,x,z,.95,j%2?red:'#f6b331')
 }
}

function elbrus(art,height){
 const base=height(603,948)
 const axis=[[509,960],[555,971],[571,953],[590,944],[610,946],[630,954],[645,972],[651,993],[698,1003]]
 // Центральная часть и радиальные галереи. Никаких сплошных стен
 // поперёк открытого двора или колоннады.
 for(let i=1;i<axis.length;i++){
  const [x,z]=axis[i-1],[u,v]=axis[i]
  const a=atan2(v-z,u-x),width=hypot(x-u,z-v)
  const p=art.place((x+u)*.5,base,(z+v)*.5,a)
  p.box(0,3.04,-7.01,width+1.41,13.73,14.13,gold)
  p.box(0,10.08,-7.01,width+1.26,.42,14.79,ivory)
  p.part('mansard',0,11.22,-7.04,width+1.54,1.91,14.8,slate)
  windows(p,width,10,3,true)
  windows(p.frame(0,0,-14.11,PI),width,10,3,true)
  p.box(0,7.5,1.97,width+.68,.31,3.98,ivory)
  p.box(0,7.76,2.07,width+.84,.24,4.24,ivory)
  railing(p.frame(0,7.86,3.72),width)
  const count=Math.round(width/3.76)
  for(let j=0;j<count;j++){
   const x=(j+.5)*width/count-width/2
   const q=p.frame(x,0,3.62)
   q.cyl(0,3.6,0,.57,7.31,ivory)
   q.cyl(0,.22,0,.83,.48,stone)
   q.cyl(0,7.06,0,.86,.31,ivory)
   if(j<count-1)arch(q.frame(width/2/count,5.38,0),width/2/count,ivory)
  }
 }
 const gate=art.place(600,base,945,.1)
 gate.box(0,6.38,-2.01,20.16,12.75,8.78,gold)
 gate.box(0,12.88,-1.86,20.42,.42,9.03,ivory)
 gate.part('mansard',0,14,-1.98,21,2.14,9.22,slate)
 for(const side of [-1,1]){
  const q=gate.frame(side*6.42,0,2.51)
  q.cyl(0,4.77,2.63,.77,9.65,ivory)
  q.cyl(0,9.52,2.64,1.15,.44,ivory)
  q.box(0,1.44,.19,2.18,2.95,.18,glass)
  window(q.frame(0,5.34,0),2.61,4.72,1)
  arch(q.frame(0,7.77,.23),1.42,ivory)
  window(q.frame(0,11.31,0),2.61,1.91)
 }
 for(let j=-1;j<=1;j++){
  const q=gate.frame(j*3.26,0,2.51)
  q.box(0,2.15,.29,2.73,4.32,.53,glass)
  q.box(0,2.12,.57,.07,4.19,.055,ivory)
  arch(q.frame(0,4.31,.27),1.45,ivory)
  window(q.frame(0,8.1,.11),2.32,2.8,1)
  window(q.frame(0,11.31,.09),2.39,1.91,1)
 }
 gate.box(0,9.69,3.74,15.6,.54,4.34,ivory)
 gate.box(0,13.61,2.92,11.74,1.61,.36,ivory)
 gate.sign(0,13.63,3.119,11.41,1.45,'ЭЛЬБРУС',red,ivory)
 for(let i=0;i<6;i++)gate.box(0,.57-.083*i,3.62+i*.37,11.7,.19,.4,stone)
 villa(art.place(620,height(620,899),899,-1.37),37.48,12.96,11.02,3)
 villa(art.place(471,height(471,1045),1045,0),27.62,29.94,11.33,3)
 for(const [x,z,w,d,a] of [[388,998,15.2,11.9,.48],[444,1064,17.1,11.5,-1.16],[360,1044,26.92,6.74,.32],[387,1051,27.2,9.5,.37],[377,1024,31.9,8.32,.45]])
  villa(art.place(x,height(x,z),z,a),w,d,7.3,2,1.47,'#ebdbbf')
 art.level('land',950)
 walk(art,height,599,951,593,981,8.18)
 for(const s of [-1,1])for(let j=0;j<5;j++){
  garden(art,height,600+s*(7.09+j*.29),957+j*4,1.7,j%2?'#d34a40':'#efaf48')
  if(j%2===0)shrubs(art,height,600+s*(10.17+j*.24),958+j*4,6.76)
 }
}

function zarya(art,height){
 const base=height(1672,1831)
 function wall(x,z,u,v,d,n,front){
  const w=hypot(u-x,v-z),h=n*3.26
  const p=art.place((x+u)/2,base,(z+v)/2,atan2(v-z,u-x)+PI)
  p.box(0,h/2-3.4,-d/2,w+.5,h+6.8,d,'#d3c6a9')
  p.box(0,h,-d/2,w+.67,.48,d+.64,ivory)
  p.box(0,h+.34,-d/2,w+.61,.18,d+.57,slate)
  for(const s of [-1,1]){
   const q=p.frame(0,0,s>0?0:-d,s>0?0:PI)
   const count=max(2,round(w/3.58)),pitch=w/count
   for(let i=0;i<n;i++){
    for(let j=0;j<count;j++){
     const u=(j+.5-count*.5)*pitch
     const pane=q.frame(u,i*3.26,0)
     pane.box(0,1.61,.078,pitch-.27,2.71,.16,j%4===2?'#315e64':'#578282',0,0,(i+j)%5===0?1:0)
     pane.box(0,1.61,.17,.068,2.73,.052,light)
     pane.box(0,2.28,.19,pitch-.3,.06,.05,light)
     pane.box(0,.134,.14,pitch,.3,.3,'#c6b692')
     if(front&&i){
      pane.box(0,.19,.93,pitch+.07,.26,1.86,light)
      pane.box(0,.74,1.78,pitch,.83,.16,'#69938d')
      pane.box(0,1.19,1.81,pitch,.12,.15,ivory)
      pane.box(-pitch*.5,1.38,.96,.17,2.76,1.71,light)
     }
    }
   }
  }
 }
 wall(1697,1830,1690,1870,46,7,true)
 wall(1690,1870,1682,1887,39.5,7,true)
 wall(1682,1887,1662,1915,31.72,7,true)
 wall(1662,1915,1626,1947,21.56,7,true)
 wall(1694,1788,1697,1830,54.39,7,true)
 wall(1701,1758,1694,1788,37.5,3,false)
 wall(1717,1742,1701,1758,29.2,3,false)
 wall(1738,1729,1717,1742,32.19,3,false)
 wall(1630,1816,1608,1813,45.31,3,false)
 wall(1608,1813,1600,1801,30.12,3,false)
 wall(1600,1801,1600,1788,31.24,3,false)
 wall(1600,1788,1625,1768,27.72,3,false)
 wall(1625,1768,1624,1748,43.1,3,false)
 wall(1624,1748,1634,1729,33.75,3,false)
 wall(1634,1729,1655,1734,31.18,3,false)
 wall(1655,1734,1686,1697,29.68,3,false)
 wall(1686,1697,1712,1682,39.67,3,false)
 const front=art.place(1622,base,1814,.117)
 entry(front,height,12.61,'САНАТОРИЙ    Заря','#446762',5.27)
 for(let j=-6;j<=6;j++){
  front.box(j*1.06,4.15,2.57,.065,.14,5.31,metal)
  front.box(j*1.06,4.28,2.6,1.08,.105,5.23,'#7dabb1')
 }
 for(const s of [-1,1])front.rod(s*5.99,3.34,4.89,s*6.08,4.19,1.24,.147,metal)
 art.level('land',930)
 const f=art.place(1612,terrainSurface(height,1612,1872),1872)
 // Круговая площадка с радиальными дорожками вокруг чаши.
 for(let i=0;i<8;i++){
  const q=f.frame(0,0,0,i*PI/4)
  q.box(0,.14,13.5,1.45,.25,8.4,'#e0d7c8')
  q.box(0,.28,17.6,2.6,.16,.38,'#b2a796')
 }
 f.cyl(0,.17,0,14.85,.58,stone)
 f.cyl(0,.53,0,14.32,.095,'#5b9ca7')
 f.cyl(0,.81,0,1.56,.7,ivory)
 for(let i=0;i<16;i++){
  const q=f.frame(0,.6,0,i*PI/8)
  for(let j=0;j<7;j++)q.rod(0,1.91*sin(j*PI/7),j*.63,0,1.91*sin((j+1)*PI/7),(j+1)*.63,.058,'#d0eff1')
  const [x,,z]=q.world(0,0,8.73)
  garden(art,height,x,z,1.02,i%3===1?'#fbbe42':'#da4334')
 }
 for(const [x,z] of [[1602,1842],[1621,1844],[1598,1831],[1617,1828],[1638,1834],[1640,1827]])shrubs(art,height,x,z,6.46)
}

export function hillsideSanatoria(art,height,city){
 for(const [i,build] of [zarya,elbrus,october,sosnovaya].entries()){
  art.level('spa',1850)
  art.identify(city.b[[2687,2688,1699,17622][i]][4])
  build(art,height)
 }
 art.identify(null)
 art.level('land')
}
