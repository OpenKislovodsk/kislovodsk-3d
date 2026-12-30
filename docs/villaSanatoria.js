// Фасады трёх санаториев. Опорные контуры и ссылки на объекты сохраняются.
// Вилла Арнест: https://www.villa-arnest.ru/gallery/ и https://www.villa-arnest.ru/reconstruction-alert
// Вернисаж: https://vernissage26.ru/kontakty/ и https://zhk-krasno-solnyshko-stavropol-i.cian.ru/
// Центросоюз: https://centrosouz.com/about/3d-tour и https://centrosouz.com/
import {terrainSurface} from './clearance.js?v=2125'

const {PI,cos,sin,abs,hypot,min,max,round,atan2}=Math
const white='#f9f5eb',glass='#456070',iron='#4a5555',green='#417063',sand='#ddc39b'
const rose='#e5cbc1',cream='#f1e2c1',stone='#a69586',brown='#765443',red='#aa5042'
const profiles={
 3128:[4,14.4,'efd8ca','40705f'],13740:[2,7.6,'f5eee1','417163'],2716:[2,8.62,'efdfcd','426f5f'],
 15:[8,25.8,'e2be85','9c876b'],
 2888:[7,23.1,'f3ece3','998b78'],1815:[4,13.6,'f1e8d7','878c87'],1641:[5,17.1,'e4cdc6','918a7f']
}
const cameras=[
 ['r1',1961,1923,125,.4,.49,20],['r12',-426,-749,196,1.4,.37,35],
 ['r66',354,322,205,-1.24,.41,24]
]
export function prepareVillaSanatoria(city,atlas,places){
 for(const [code,x,z,r,a,p,top] of cameras){
  const rec=atlas.keys.get(code)
  Object.assign(rec,{x,z,r,a,p,top})
  places[rec.i].splice(1,2,x,z)
 }
 for(const [key,[floors,height,wall,roof]] of Object.entries(profiles)){
  const id=Number(key),b=city.b[id]
  b.splice(0,4,'spa',height,floors,'model')
  const entry=atlas.facades.get(id)
  Object.assign(entry,{wall,roof})
 }
 // Один комплекс с квартирами и санаторием. Горького, 1 / Чкалова, 75.
 atlas.keys.get('r12').alias='Вернисаж-лайн ЖК улица Горького 1 улица Чкалова 75'
 atlas.facades.get(15).campus={x:-427,z:-751}
 atlas.keys.get('r1').alias='Прудная 107А Вилла Арнест'
 atlas.keys.get('r66').alias='Володарского 12 Центросоюз Кисловодск'
}

export function villaSanatoriumGrade(x,z,original){
 if(x< -492||x> -369||z< -855||z> -658)return original
 const u=x+430+(z+751)*.08
 const edge=max(abs(u)-25,abs(z+751)-71)
 const t=min(1,max(0,edge/22))
 return original+(-52.8-original)*(1-t*t*(3-2*t))
}

export function villaSanatoriumClear(x,z){
 // Кроны не должны закрывать воду, входы и переходы между корпусами.
 if(x>1930&&x<2004&&z>1889&&z<1980){
  return abs(x-1978)<15&&abs(z-1966)<11||abs(x-1956)<23&&abs(z-1924)<22||
   abs(x-1981)<7&&abs(z-1946)<11
 }
 if(x>300&&x<410&&z>254&&z<417){
  return abs(x-367)<15&&abs(z-390)<12||abs(x-374)<6&&abs(z-358)<6||
   abs(x-356)<5&&abs(z-304)<11||abs(x-365)<8&&abs(z-348)<9
 }
 return x> -458&&x< -437&&z> -735&&z< -709
}

function pane(f,x,y,w,h,lit=0,frame=white){
 f.box(x,y,.048,w+.18,h+.16,.17,frame)
 f.box(x,y,.149,w,h,.054,glass,0,0,lit)
 f.box(x,y,.186,.059,h,.051,frame)
 f.box(x,y+h*.27,.185,w,.066,.061,frame)
 f.box(x,y-h*.5-.08,.13,w+.22,.125,.28,frame)
}

function balcony(f,x,y,w,d,curve,tint=white){
 const q=f.frame(x,y,0)
 q.box(0,.1,d*.51,w,.2,d+.21,tint)
 q.box(0,.48,d,w,.46,.13,tint)
 q.box(0,1.04,d,w,.093,.112,iron)
 for(let k=0;k<11;k++)q.box(w*((k+.5)/11-.5),.76,d,.04,.56,.041,iron)
 for(const k of [-1,1])q.box(k*(w/2-.05),.69,d*.51,.1,1.04,d,iron)
 if(curve){
  q.part('cyl',0,.11,d*.84,w,.22,d*1.23,tint)
  for(let j=0;j<12;j++){
   const phi=(j+.5)*PI/12
   const u=w*.5*cos(phi),v=d*(.84+.59*sin(phi))
   q.box(u,.5,v,w*.134,.52,.14,tint,phi+PI/2)
   q.cyl(u,.87,v,.065,.54,iron)
   q.box(u,1.14,v,w*.14,.097,.091,iron,phi+PI/2)
  }
 }
}

function entrance(f,height,title,color,w,d=3.7){
 const [x,y,z]=f.world(0,0,d)
 const floor=terrainSurface(height,x,z)-y+.48
 const b=f.frame(0,floor,0)
 b.box(0,1.46,.18,w,3.21,.39,brown)
 for(let j=-2;j<=2;j++)pane(b,j*w/5,1.52,w/5-.14,2.77,1)
 for(let j=-1;j<=1;j++)b.box(j*w/5,1.38,.254,.067,2.78,.06,iron)
 b.box(0,3.28,d*.5,w+.63,.32,d+.28,color)
 b.box(0,3.49,d*.5,w+.78,.14,d+.5,white)
 b.sign(0,3.33,d+.19,w*.87,.82,title,white,color,true)
 b.box(0,-.28,d*.5,w,.65,d+.33,stone)
 for(let j=0;j<3;j++)b.box(0,-.26-.08*j,d+.35+j*.35,w-.34,.49-.16*j,.41,sand)
 for(const side of [-1,1]){
  b.cyl(side*(w*.5-.22),1.5,d-.24,.34,3.3,white)
  b.rod(side*(w*.5-.28),.89,d-.3,side*(w*.5-.28),.39,d+1.19,.057,iron)
 }
}

function walk(art,height,x,z,a,w,d){
 art.level('land',740)
 const p=art.place(x,0,z,a)
 for(let j=0;j<d;j+=1.2){
  const [u,,v]=p.world(0,0,j-d/2)
  const tile=art.place(u,terrainSurface(height,u,v)+.025,v,a)
  tile.box(0,0,0,w,.19,1.28,j%2?'#c5b197':'#ddc2a3')
  for(const side of [-1,1])tile.box(side*(w*.5-.25),.12,0,.18,.051,1.22,'#a57760')
 }
}

function shrubs(art,height,sites){
 art.level('trees',740)
 for(const [x,z,r] of sites){
  const f=art.place(x,terrainSurface(height,x,z),z)
  f.part('hedge',0,.23,0,r*2,.58,r*2,'#4e703e')
  f.part('orb',0,.79,0,r*1.24,1.28,r*1.31,'#577a45')
  for(let j=0;j<12;j++)f.part('orb',r*.81*cos(j*PI/6),.48,r*.81*sin(j*PI/6),.35,.3,.36,j%2?'#ce5c5f':'#f0b950')
 }
}

function pool(art,height,x,z,a,w,d,rounded){
 art.level('land',780)
 const p=art.place(x,terrainSurface(height,x,z),z,a)
 p.box(0,-.43,0,w+4,1.11,d+5,'#d1b598')
 p.box(0,.19,0,w+.68,.23,d+.67,white)
 p.box(0,.323,0,w,.062,d,'#4ba6c3')
 if(rounded){
  p.cyl(w*.37,.27,0,d+.68,.19,'#f4eadf')
  p.cyl(w*.37,.38,0,d,.08,'#4caac7')
 }
 for(const side of [-1,1]){
  for(let j=-2;j<=2;j++){
   const f=p.frame(j*2.1,0,side*(d*.5+1.22))
   f.box(0,.51,0,.85,.1,1.88,white)
   f.box(0,.78,side*.69,.83,.1,.74,white,0,0,0,-side*.84)
   for(const k of [-1,1])f.box(0,.31,k*.6,.7,.39,.09,iron)
  }
  p.rod(side*.38,.34,-d*.5+.35,side*.38,1.16,-d*.5,.053,iron)
  p.rod(side*.38,1.16,-d*.5,side*.38,.32,-d*.5-.46,.053,iron)
 }
}

function facade(art,b,base,top,callback){
 const poly=b[5]
 let area=0
 for(let j=0;j<poly.length-2;j+=2)area+=poly[j]*poly[j+3]-poly[j+2]*poly[j+1]
 const k=area>0?1:-1
 for(let j=0;j<poly.length-2;j+=2){
  const [x,z,u,v]=poly.slice(j,j+4)
  const width=hypot(u-x,v-z)
  if(width<1.5)continue
  const f=art.place((x+u)/2,base,(z+v)/2,atan2(k*(z-v),k*(x-u)))
  callback(f,width,j/2,top-base)
 }
}

function villa(art,b,id,base,top,height){
 const main=id===3128
 facade(art,b,base,top,(f,w,i,h)=>{
  const n=b[2],step=h/n,count=max(1,round(w/3.64)),pitch=w/count
  const front=main?i===2:i===0
  f.box(0,.48,.12,w,.94,.26,stone)
  f.box(0,h-.24,.26,w+.19,.34,.54,cream)
  for(let k=0;k<n;k++){
   const y=k*step
   f.box(0,y+.18,.16,w,.18,.37,white)
   for(let j=0;j<count;j++){
    const x=(j+.5-count*.5)*pitch
    if(!k&&front&&abs(x)<3.8)continue
    if(w<2.8)continue
    pane(f,x,y+step*.55,pitch*.66,step*.66,(j+k)%4===1?1:0)
    if(k&&w>8&&(!main||i<3)){
     balcony(f,x,y,pitch-.16,1.17,false,white)
     if(k===n-1&&main)f.box(x,h-.39,.69,pitch-.06,.2,1.47,red,0,0,0,.11)
    }
   }
  }
  if(front)entrance(f,height,main?'ВИЛЛА АРНЕСТ':id===2716?'СОФИЯ':'АРНЕСТ',green,8.91,3.22)
 })
 const p=main?art.place(1958,top,1922,.806):id===2716?art.place(2016,top,1901,-.81):art.place(1945,top,1956,1.12)
 if(main){
  p.box(0,.04,0,47.41,.18,29.9,green)
  p.part('mansard',0,1.05,0,48.46,2.11,31.12,green)
  const t=p.frame(14.9,0,9.48)
  t.cyl(0,1.78,0,8.45,3.57,'#ede1d0')
  t.part('orb',0,3.51,0,9.3,5.91,9.3,green)
  t.cyl(0,6.2,0,.24,1.32,iron)
  t.sign(0,3.2,4.6,6.79,1.41,'АРНЕСТ','#244c8c',white)
  for(let k=0;k<12;k++){
   const f=t.frame(0,0,0,PI*k/6)
   f.box(0,1.68,4.22,1.37,2.66,.23,glass)
   f.box(0,1.72,4.38,.075,2.67,.09,white)
  }
  walk(art,height,1980,1945,-.74,9.3,14.2)
  pool(art,height,1978,1966,.35,17.2,7.4,true)
  shrubs(art,height,[[1962,1957,1.4],[1970,1954,1.21],[1988,1972,1.03],[1986,1960,1.1],[1992,1967,1.34],[1968,1975,1.27]])
 }else{
  const [w,d]=id===2716?[30.5,23.07]:[23.4,11.56]
  p.part('mansard',0,1.13,0,w,2.42,d,green)
  p.box(-w*.27,1.28,d*.3,1.48,3.62,1.55,cream)
 }
}

// «Вернисаж»: общая нижняя часть, повышенная средняя секция и
// два торца с закруглёнными лоджиями, выходящими на улицу и во двор.
function vernissage(art,b,base,top,height){
 const pitch=(top-base)/8
 facade(art,b,base,top,(f,w,i,h)=>{
  const count=max(1,round(w/3.57)),span=w/count
  const corner=i>=4&&i<=10||i>=13&&i<=22||i>=25&&i<=36
  f.box(0,1.73,.1,w,3.42,.23,'#705143')
  for(let k=0;k<8;k++){
   const y=k*pitch
   f.box(0,y+.12,.15,w,.17,.38,k?white:stone)
   if(k)f.box(0,y+.41,.14,w,.08,.33,'#be996c')
   for(let j=0;j<count;j++){
    const x=(j+.5-count*.5)*span
    if(w<2.2)continue
    if(!k){
     if(i===12&&abs(x)<4.7||i===41&&abs(x)<4.8)continue
     pane(f,x,1.75,span*.9,2.71,j%2,brown)
    }else{
     pane(f,x,y+pitch*.54,span*.71,2.18,(j+2*k)%5===3?1:0)
     if(corner||j%3===1)balcony(f,x,y,span-.08,1.08,corner,white)
     else if(w>6)f.box(x,y+1.61,.28,.17,3.22,.5,cream)
    }
   }
  }
  f.box(0,h-.11,.18,w+.07,.29,.54,white)
  f.box(0,h+.17,.07,w+.15,.32,.2,sand)
  if(corner&&w>2.5)for(const side of [-1,1])f.cyl(side*(w*.5-.12),h*.52,1.39,.22,h*.95,white)
  if(i===12)entrance(f,height,'ВЕРНИСАЖ',brown,8.81,3.7)
  if(i===41)entrance(f,height,'ВЕРНИСАЖ',brown,9.1,3.53)
  if(i===23){
   f.sign(0,3.05,.33,6.13,.69,'ВЕРНИСАЖ','#55341f',white)
   f.box(0,3.69,.5,w,.21,1.5,cream)
  }
 })
 const mid=art.place(-418,top,-749,1.37)
 mid.box(0,pitch*1.5,0,25.8,3*pitch,16.45,'#e5c597')
 mid.box(0,3*pitch+.16,0,26.1,.31,16.8,stone)
 for(const side of [-1,1]){
  const f=mid.frame(0,0,side*8.23,side===1?0:PI)
  for(let i=0;i<3;i++){
   f.box(0,i*pitch+.19,.08,25.9,.24,.27,white)
   for(let j=-3;j<=3;j++){
    pane(f,j*3.6,i*pitch+1.78,2.57,2.14,(i+j+4)%3===2?1:0)
    if(j%2===0)balcony(f,j*3.6,i*pitch,3.46,1.01,false)
   }
  }
  const end=mid.frame(side*12.92,0,0,-side*PI/2)
  for(let k=0;k<3;k++)for(let j=-2;j<=2;j++)pane(end,j*3.07,k*pitch+1.81,2.16,2.24,k%2)
 }
 walk(art,height,-446,-721,1.73,11.1,11.6)
 shrubs(art,height,[[-453,-706,1.17],[-445,-713,1.13],[-450,-738,1.5],[-453,-748,1.39]])
}

function connector(art,height,x,z,u,v){
 const len=hypot(u-x,v-z)
 const h=terrainSurface(height,(x+u)*.5,(z+v)*.5)
 const p=art.place((x+u)*.5,h,(z+v)*.5,atan2(v-z,u-x))
 p.box(0,3.98,0,len,.37,4.28,stone)
 p.box(0,7.56,0,len+.18,.34,4.52,white)
 for(const side of [-1,1]){
  p.box(0,5.71,side*2.11,len,3.11,.13,glass)
  const n=round(len/1.6)
  for(let j=0;j<n;j++)p.box((j+.5-n/2)*len/n,5.73,side*2.18,.087,3.18,.17,white)
  for(let j=-1;j<=1;j++)p.cyl(j*.34*len,1.94,side*1.73,.71,4.27,white)
 }
}

function centro(art,b,id,base,top,height){
 const main=id===1641,medical=id===1815
 facade(art,b,base,top,(f,w,i,h)=>{
  const front=main&&i===1||medical&&i===2||id===2888&&i===2
  const long=w>14
  const count=max(1,round(w/3.47)),span=w/count,step=h/b[2]
  f.box(0,.48,.04,w,.96,.16,stone)
  f.box(0,h-.16,.14,w+.18,.31,.45,white)
  for(let k=0;k<b[2];k++){
   const y=k*step
   if(k)f.box(0,y+.16,.12,w,.22,.32,white)
   for(let j=0;j<count;j++){
    const x=(j+.5-count*.5)*span
    if(front&&k===0&&abs(x)<4.5)continue
    if(w<2.64)continue
    pane(f,x,y+step*.54,span*(medical?.79:.69),step*.69,(j+2*k)%6===2?1:0)
    if(k&&long&&!medical)balcony(f,x,y,span-.12,1.16,main&&j%4===1,white)
    if(medical&&long)f.box(x+span*.5,y+step*.52,.22,.11,step,.34,cream)
   }
  }
  if(front)entrance(f,height,main?'ЦЕНТРОСОЮЗ · КИСЛОВОДСК':medical?'ЛЕЧЕБНЫЙ КОРПУС':'ЦЕНТРОСОЮЗ',iron,9.06,3.78)
 })
 if(main){
  const bay=art.place(340,base,371,-.98)
  bay.cyl(0,8.47,0,7.58,17.01,rose)
  for(let k=0;k<5;k++){
   bay.cyl(0,3.33*k+.19,0,7.98,.29,white)
   for(let i=-3;i<=3;i++){
    const f=bay.frame(0,0,0,PI*i/9)
    pane(f.frame(0,0,3.77),0,1.85+k*3.33,1.11,2.64,i%2)
   }
  }
  bay.cyl(0,17.18,0,7.97,.4,white)
  bay.cyl(0,17.48,0,7.71,.24,stone)
  connector(art,height,354,296,356,322)
  connector(art,height,363,264,395,293)
  walk(art,height,365,347,-.98,6.8,18)
  pool(art,height,367,390,.61,20.5,9.2,false)
  art.level('land',740)
  const f=art.place(374,terrainSurface(height,374,358),358,.61)
  f.cyl(0,-.17,0,7.44,1.04,'#cab49d')
  f.cyl(0,.37,0,7.07,.06,'#69acba')
  f.cyl(0,.9,0,.89,1.78,white)
  f.part('cup',0,1.73,0,2.88,.47,1.38,white)
  f.cyl(0,1.97,0,2.71,.1,'#81bbc8')
  for(let i=0;i<12;i++){
   const q=f.frame(0,0,0,i*PI/6)
   for(let j=0;j<5;j++)q.rod(0,2-.054*j*j,1.2+.35*j,0,2-.054*(j+1)**2,1.55+.35*j,.054,'#e3efec')
  }
  shrubs(art,height,[[369,346,1.1],[379,352,1.2],[375,366,1.1],[367,365,1.35],[373,377,1.15],[357,385,1.32]])
 }
}

export function villaSanatoriumFacade(art,entry,b,id,base,top,height){
 if(!profiles[id])return false
 art.level('spa',1800)
 art.identify(entry.rec.n)
 if(entry.rec.code==='r1')villa(art,b,id,base,top,height)
 if(entry.rec.code==='r12')vernissage(art,b,base,top,height)
 if(entry.rec.code==='r66')centro(art,b,id,base,top,height)
 art.identify(null)
 art.level('land')
 return true
}
