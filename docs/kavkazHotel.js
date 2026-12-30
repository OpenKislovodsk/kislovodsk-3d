// Бывшая гостиница «Кавказ», проспект Дзержинского, 24.
// Контур 2819. Фасад со стороны перекрёстка, панорама 2025 г.
// https://yandex.com/maps/11062/kislovodsk/?l=stv%2Csta&panorama%5Bpoint%5D=42.729053%2C43.905760&panorama%5Bdirection%5D=127%2C27&panorama%5Bfull%5D=true&z=18
// https://kislovodsk-kurort.org/uploads/images/docum/ekonomika/3_2021/--11.08.2021-..pdf#page=11
import {terrainSurface} from './clearance.js?v=2125'

const {PI,abs,cos,sin,max,min}=Math
const name='Гостиница «Кавказ»',angle=-.92
const plaster='#e1ded3',concrete='#b4b1a4',frame='#f0eee6',glass='#41505a',rail='#685c51'
const brick='#a96e60',stone='#9e9484',roof='#777c7a'

export function prepareKavkazHotel(city,atlas,places){
 const b=city.b[2819]
 const title=b[4]
 b.splice(0,5,'hotel',47.8,15,'model',name)
 const i=places.findIndex(([n])=>n===title)
 const rec={i:i<0?places.length:i,code:'kavkazHotel',n:name,x:786,z:-597,k:'hotel',
  r:147,a:-2.24,p:.41,top:48,alias:'Отель Кавказ проспект Дзержинского 24 бывшая гостиница'}
 places[rec.i]=[name,rec.x,rec.z,rec.k]
 atlas.index.set(rec.i,rec)
 atlas.keys.set(rec.code,rec)
 atlas.records.push(rec)
}

// Модель рельефа захватывает кровлю башни. Плавно сводим отметки
// основания к подъезду, сохраняя профиль проспекта.
export function kavkazGrade(x,z,original){
 if(x<710||x>875||z< -705||z> -505)return original
 const dx=x-790,dz=z+608
 const u=dx*cos(angle)+dz*sin(angle),v=-dx*sin(angle)+dz*cos(angle)
 const edge=max(abs(u+5)-44,abs(v-6)-32)
 const t=min(1,max(0,(edge-5)/36))
 return original+(2.5-original)*(1-t*t*(3-2*t))
}

function glazing(f,x,y,z,w,h,partitions=2){
 f.box(x,y,z,w+.09,h+.07,.13,frame)
 f.box(x,y,z+.079,w,h,.04,glass)
 for(let j=1;j<partitions;j++)f.box(x+w*(j/partitions-.5),y,z+.11,.055,h,.048,frame)
 f.box(x,y+h*.24,z+.11,w,.065,.054,frame)
}

function balcony(f,x,y,w,depth,index){
 const q=f.frame(x,y,0)
 q.box(0,.09,depth/2,w,.18,depth+.12,concrete)
 q.box(0,.27,depth,w,.19,.15,plaster)
 for(const side of [-1,1]){
  q.box(side*(w/2-.07),1.63,depth*.5,.14,3.15,depth,frame)
  q.box(side*(w/2-.36),.73,depth,.05,.89,.06,rail)
 }
 q.box(0,1.11,depth,w,.067,.09,rail)
 q.box(0,.62,depth,w-.23,.57,.064,index%5===1?'#b2ada3':'#d5d3c9')
 for(let i=-2;i<=2;i++)q.box(i*w/6,.74,depth,.05,.88,.051,rail)
 // Верхние номера здания пустуют, часть оконных блоков утрачена.
 if(index%6===2)q.box(0,1.48,.075,w-.42,2.54,.14,'#303331')
 else glazing(q,0,1.58,0,w-.32,2.57,3)
}

function stair(f){
 // Открытая пожарная лестница на торце, с чередующимися маршами.
 f.box(0,20.6,.14,4.35,41,.36,concrete)
 for(let i=0;i<13;i++){
  const y=i*3.16,side=i%2?1:-1
  f.box(side*1.9,y,.93,1.12,.23,1.77,concrete)
  f.rod(side*1.47,y,.95,-side*1.47,y+3.16,.95,.23,stone)
  f.rod(side*1.47,y+.98,1.79,-side*1.47,y+4.14,1.79,.067,rail)
  for(let j=0;j<11;j++){
   const x=side*(1.46-j*.29),h=y+j*.316
   f.box(x,h,.99,.32,.13,1.62,concrete)
   f.box(x,h+.52,1.79,.043,1.08,.043,rail)
  }
  f.box(side*1.9,y+1,1.78,1.12,.074,.084,rail)
  for(const dx of [-.47,.47])f.box(side*1.9+dx,y+.51,1.78,.05,1,.05,rail)
 }
}

function tower(p){
 const q=p.frame(-11,0,9.6)
 q.box(0,22.6,0,30.5,50.2,17.4,plaster)
 q.box(0,47.76,0,31.03,.33,17.98,concrete)
 q.box(0,48.01,0,30.72,.21,17.58,roof)
 q.box(-5.75,49.15,1.75,7.25,2.23,5.5,plaster)
 q.box(-5.75,50.36,1.75,7.41,.21,5.73,roof)
 for(const side of [-1,1]){
  const f=q.frame(0,0,side*8.7,side===1?0:PI)
  for(let i=0;i<15;i++){
   const y=i*3.16+.25
   if(i>=5||side===1){
    for(let k=0;k<8;k++){
     const x=-11.8+k*3.33
     balcony(f,x,y,3.29,1.44,i*2+k)
    }
    glazing(f,13.23,y+1.58,0,1.13,1.92,1)
   }
  }
  const end=q.frame(15.25*side,0,0,-side*PI/2)
  end.box(0,24,.03,17.4,47.7,.12,'#d9d6cc')
  for(let i=0;i<15;i++){
   const y=.25+i*3.16
   glazing(end,-3.13,y+1.59,0,1.03,1.78,1)
   if(i>=5)balcony(end,5.23,y,3.77,1.48,i)
  }
  if(side===-1)stair(end.frame(-5.6,5.91,0))
 }
}

function lowWing(f,w,levels){
 const h=3.46*levels+4.2
 f.box(0,h*.5-2,0,w,h+4,19.8,brick)
 f.box(0,h-.14,0,w+.46,.3,20.14,frame)
 f.box(0,h+.08,0,w+.3,.15,20.02,roof)
 for(const k of [-1,1]){
  const a=f.frame(0,0,k*9.9,k===1?0:PI)
  const n=Math.round(w/3.4),step=w/n
  a.box(0,(h+4.2)/2,.06,w,h-4.2,.14,plaster)
  for(let j=0;j<n;j++){
   const x=(j-(n-1)*.5)*step
   glazing(a,x,2.12,0,step-.31,3.78,2)
   for(let i=0;i<levels;i++){
    const y=4.12+3.46*i
    glazing(a,x,y+1.69,0,step-.61,2.66,3)
    a.box(x-step/2,y+1.65,.62,.15,3.23,1.45,frame)
    a.box(x,y+1.09,1.55,step,.102,.146,frame)
    for(let k=0;k<12;k++)a.box(x+(k-5.5)*step/12,y+.69,1.55,.045,.84,.061,'#d4d4cc')
   }
  }
  for(let i=0;i<levels;i++){
   const y=4.12+3.46*i
   a.box(0,y+.14,.78,w+.15,.29,1.62,frame)
   a.box(0,y+.33,1.55,w+.13,.12,.14,concrete)
   a.box(0,y+.85,1.54,w+.13,.046,.068,frame)
  }
  a.box(0,4.02,.66,w+.19,.3,1.72,frame)
 }
 for(const k of [-1,1]){
  const end=f.frame(k*w/2,0,0,-k*PI/2)
  end.box(0,(h+4.2)/2,.05,19.79,h-4.2,.12,plaster)
  for(let i=0;i<levels;i++)for(let j=-2;j<=2;j++)
   glazing(end,j*3.58,5.91+3.46*i,0,1.87,2.17)
 }
}

function entrance(p,height){
 const f=p.frame(-11,0,-19,PI)
 f.box(0,3.78,.44,14.2,.73,1.86,stone)
 f.box(0,4.23,.5,14.4,.16,1.92,frame)
 f.sign(0,3.76,1.39,12.4,.68,'ГОСТИНИЦА    КАВКАЗ','#cfc2a8','#635649',true)
 for(const side of [-1,1]){
  f.box(side*6.57,1.87,1.1,.36,3.74,.42,concrete)
  f.box(side*2.38,1.48,.25,.26,2.96,.37,stone)
  f.box(side*.99,1.42,.35,1.77,2.81,.19,'#38444b')
  f.box(side*.22,1.32,.48,.08,.47,.08,concrete)
 }
 // Staircase in the older wing at the left of the entrance.
 for(let i=0;i<4;i++){
  const x=14.66+i*3.37
  f.box(x,1.73,.1,3.4,3.73,.26,brick)
  f.box(x,1.01,.26,2.68,2.02,.11,glass)
  f.part('cyl',x,2.12,.24,2.68,.12,2.68,glass,0,0,0,PI/2)
  for(let k=0;k<14;k++){
   const a=(k+.5)*PI/14
   f.box(x+1.4*cos(a),2.12+1.4*sin(a),.36,.34,.24,.28,frame,0,a+PI/2)
  }
  for(const k of [-1,1])f.box(x+k*1.36,1.03,.37,.14,2.14,.29,frame)
 }
 const [x,,z]=f.world(0,0,1.4)
 const ground=terrainSurface(height,x,z)-p.world(0,0,0)[1]
 f.box(0,ground-.04,1.08,7.12,.15,2.36,stone)
}

export function kavkazHotel(art,height){
 art.identify(name)
 art.level('hotel',2100)
 const p=art.place(790,height(790,-608),-608,angle)
 lowWing(p.frame(-23.2,0,-9.15),46.4,3)
 lowWing(p.frame(18.2,0,10.1),36.4,3)
 tower(p)
 entrance(p,height)
 // Низкий корпус и переход на заднем дворе по контуру комплекса.
 const wing=p.frame(-31.1,0,10.58)
 wing.box(0,2,0,30.45,9.56,19.7,brick)
 wing.box(0,6.79,0,30.7,.29,20.1,roof)
 for(let i=0;i<9;i++){
  const x=(i-4)*3.33
  for(let j=0;j<2;j++)glazing(wing,x,1.88+3.25*j,9.89,2.51,2.5)
 }
 p.box(-23.6,1.36,28,15.5,8.3,15.8,brick)
 p.box(-23.6,5.56,28,15.91,.35,16.08,roof)
 for(let j=0;j<4;j++)glazing(p,-28.7+j*3.45,2.28,36,2.11,2.23)
 art.identify(null)
 art.level('land',550)
 const walk=[[767,-612],[760,-616],[751,-614],[743,-610],[735,-607]]
 for(let i=1;i<walk.length;i++){
  const [x,z]=walk[i-1],[u,v]=walk[i]
  const a=terrainSurface(height,x,z),b=terrainSurface(height,u,v)
  const f=art.place((x+u)/2,(a+b)/2,(z+v)/2,Math.atan2(v-z,u-x))
  const len=Math.hypot(u-x,v-z),slope=Math.atan2(b-a,len)
  f.box(0,.06,0,len+.06,.17,2.37,'#b8b1a7',0,slope)
  f.box(0,.45,1.25,len+.09,.94,.28,'#b67869',0,slope)
  f.box(0,.96,1.25,len+.16,.13,.42,'#d9b5a5',0,slope)
 }
 art.level('land')
}
