// Исторические корпуса. У каждой здравницы — своя этажность и отделка.
// Кавказ: https://kislovodsk-kavkaz.ru/infrastructure/raspolozhenie/
// Родина: https://travelata.ru/russia/kislovodsk/hotels/rodina-rodina-pansionat-7b6affe.html
// Смена: https://www.kurort26.ru/sanatorium/kislovodsk/smena/gallery/
// Кисловодск: https://etoretro.ru/pic60040.htm
// Самара: https://kislovodsk.info/trip/sanatorij-samara-kislovodsk/
import {terrainSurface} from './clearance.js?v=116'

const {PI,cos,sin,abs,max,round,hypot,atan2}=Math
const ivory='#fcf3e2',cream='#ebd7ae',sand='#daba89',blue='#496977',wood='#834f3e',iron='#4c5554'
const specs={
 1722:[4,15.2,'e8c47b','95734e'],1729:[5,17.7,'e6d7bc','858c81'],
 1735:[3,11.7,'e8d6b1','8b8271'],1742:[2,7.45,'e7cfa6','a9875e'],
 2830:[1,4.6,'dfc8a6','786f68'],2836:[1,4.6,'dfc8a6','786f68'],
 12646:[4,15.3,'e9bf8b','8b7863'],3343:[3,11.7,'eee0b7','847e72'],2761:[3,11.3,'f0d19c','9c7758'],
 1637:[3,11.9,'e8d2af','8f7262'],1632:[3,11.25,'f1d196','9e7661'],3827:[2,7.9,'ebcca4','a4785e'],
 1623:[4,15.6,'ece8dd','a3a39b'],3562:[5,17.3,'ece6d8','7b817c'],
 3558:[2,7.75,'efdcb6','905a43'],3559:[2,7.75,'e9d1af','865d47'],
 3560:[2,7.6,'e5d7bd','917867'],3561:[2,7.6,'e9d4b3','867b6e']
}
const views=[
 ['r37',-103,1054,144,1.14,.39,18],['r55',575,-349,148,.52,.39,16],
 ['r58',860,-288,142,.14,.41,13],['r59',1029,-265,145,.11,.41,17],
 ['r51',-738,-112,107,1.06,.39,19]
]
export function prepareClassicSanatoria(city,atlas,places){
 for(const [code,x,z,r,a,p,top] of views){
  const rec=atlas.keys.get(code)
  Object.assign(rec,{x,z,r,a,p,top})
  places[rec.i].splice(1,2,x,z)
 }
 for(const [key,[n,h,wall,roof]] of Object.entries(specs)){
  const id=Number(key)
  city.b[id].splice(0,4,'spa',h,n,'model')
  Object.assign(atlas.facades.get(id),{wall,roof})
 }
}

function window(f,x,y,w,h,lit){
 f.box(x,y,.054,w+.23,h+.2,.17,ivory)
 f.box(x,y,.16,w,h,.066,blue,0,0,lit)
 f.box(x,y,.203,.058,h,.065,ivory)
 f.box(x,y+h*.28,.2,w,.05,.073,ivory)
 f.box(x,y-h/2-.08,.21,w+.38,.12,.38,cream)
}

function arched(f,x,y,w,h){
 const r=w*.5
 f.box(x,y-r/2,.18,w,h-r,.16,blue)
 f.part('cyl',x,y+h/2-r,.16,w,.15,w,blue,0,0,0,PI/2)
 for(const k of [-1,1])f.box(x+k*r,y-r/2,.26,.16,h-r,.24,ivory)
 for(let i=0;i<13;i++){
  const a=(i+.5)*PI/13
  f.box(x+r*cos(a),y+h/2-r+r*sin(a),.27,r*.26,.22,.28,ivory,0,a+PI/2)
 }
 f.box(x,y-r/2,.31,.059,h-r,.081,ivory)
 f.box(x,y+h/2-r,.31,w,.064,.092,ivory)
 f.box(x,y-h/2,.25,w+.37,.14,.4,cream)
}

function rail(f,x,y,w,rounded,light=false){
 const q=f.frame(x,y,0)
 const color=light?ivory:iron
 q.box(0,.09,.62,w,.18,1.34,ivory)
 if(rounded){
  q.part('cyl',0,.13,.81,w,.24,1.42,cream)
  q.part('cyl',0,.31,.81,w-.12,.15,1.33,ivory)
 }
 q.box(0,.94,1.35,w,.066,.12,color)
 for(let j=0;j<12;j++)q.box(w*((j+.5)/12-.5),.57,1.35,.048,.84,.049,color)
 for(const k of [-1,1]){
  q.box(k*w*.49,.91,.69,.081,.09,1.38,color)
  q.box(k*w*.49,.53,1.35,.081,.86,.09,color)
 }
}

function portico(f,height,w,title,columns,accent){
 const [x,y,z]=f.world(0,0,2.1)
 const ground=terrainSurface(height,x,z)-y
 const g=f.frame(0,ground+.77,0)
 const H=4.22
 g.box(0,1.54,.21,w*.65,3.08,.46,wood)
 for(const x of [-1.66,0,1.66]){
  g.box(x,1.46,.48,1.47,2.85,.13,blue)
  g.box(x,1.47,.55,.045,2.79,.045,ivory)
  g.box(x,2.2,.55,1.44,.064,.074,ivory)
 }
 g.box(0,-.36,1.44,w,.86,2.92,stoneColor)
 g.box(0,H,1.48,w+.63,.42,3.2,ivory)
 g.box(0,H+.37,1.47,w+.73,.29,3.28,accent)
 g.box(0,H+.56,1.47,w+.91,.17,3.34,ivory)
 for(let j=0;j<columns;j++){
  const x=(j/(columns-1)-.5)*(w-.66)
  g.cyl(x,H/2,2.6,.55,H,ivory)
  g.cyl(x,.21,2.6,.71,.4,cream)
  g.cyl(x,H-.34,2.6,.7,.27,cream)
  g.box(x,H-.14,2.6,.83,.19,.81,ivory)
 }
 g.sign(0,H+.26,3.18,w*.74,.84,title,'#9e3e32',ivory,true)
 for(let j=0;j<5;j++){
  const rise=(5-j)*.15
  g.box(0,rise/2-.76,3.1+j*.34,w-.22,rise+.14,.36,cream)
 }
 for(const side of [-1,1]){
  const x=side*(w*.5-.32)
  g.rod(x,.87,2.77,x,.17,4.68,.07,iron)
  for(const z of [2.8,3.6,4.6])g.cyl(x,.48-(z-2.8)*.37,z,.073,.96,iron)
 }
}
const stoneColor='#a58c76'

function fountain(art,height,x,z,r){
 const f=art.place(x,terrainSurface(height,x,z),z)
 art.level('land',690)
 f.cyl(0,-.09,0,r*2,.87,cream)
 f.cyl(0,.38,0,r*1.89,.08,'#78b3be')
 f.cyl(0,.83,0,.53,1.61,ivory)
 for(const [h,d] of [[1.59,2.4],[2.64,1.37]]){
  f.part('cup',0,h,0,d,.45,.57*d,ivory)
  f.cyl(0,h+.24,0,d*.93,.054,'#95c1c4')
  f.cyl(0,h+.65,0,.24,1.07,ivory)
 }
 for(let j=0;j<12;j++){
  const q=f.frame(0,0,0,j*PI/6)
  for(let n=0;n<4;n++)q.rod(0,1.78-.079*n*n,.91+.36*n,0,1.78-.079*(n+1)**2,1.27+.36*n,.058,'#daf3f0')
 }
 art.level('spa',1650)
}

function arcade(art,f,length,h,n,opts){
 const {archedRows,curve,balcony,entry,band,glassWall}=opts
 const step=h/n,columns=max(1,round(length/(glassWall?3.12:3.74))),pitch=length/columns
 f.box(0,.49,.035,length,.97,.16,stoneColor)
 f.box(0,h-.19,.2,length+.12,.34,.52,ivory)
 f.box(0,h+.08,.07,length+.13,.18,.29,band)
 if(length<2.65)return
 for(let j=0;j<columns;j++){
  const x=(j+.5-columns*.5)*pitch
  for(let i=0;i<n;i++){
   const y=(i+.54)*step
   if(entry&&i===0&&abs(x)<entry)continue
   if(archedRows?.includes(i))arched(f,x,y,pitch*.7,step*.74)
   else window(f,x,y,pitch*(glassWall?.82:.61),step*.62,(j+i*3)%7===0?1:0)
   if(i>0&&balcony&&length>9)rail(f,x,i*step+.16,pitch-.11,curve,opts.light)
  }
 }
 for(let i=1;i<n;i++)f.box(0,i*step+.07,.078,length,.21,.21,band)
}

function landscape(art,height,x,z,r){
 const f=art.place(x,terrainSurface(height,x,z),z)
 art.level('trees',690)
 f.part('hedge',0,.15,0,r*2,.5,r*2,'#65834b')
 for(let i=0;i<12;i++)f.part('orb',r*.8*cos(i*PI/6),.39,r*.8*sin(i*PI/6),.33,.28,.35,i%3?'#dc4848':'#f0b945')
 f.part('orb',0,.63,0,r*1.29,.84,r*1.42,'#4d783c')
}

function court(art,height,x,z,a,w,d){
 const f=art.place(x,0,z,a)
 art.level('land',730)
 for(let j=0;j<d;j+=1.6){
  const q=f.world(0,0,j-d*.5)
  const tile=art.place(q[0],terrainSurface(height,q[0],q[2]),q[2],a)
  tile.box(0,.04,0,w,.17,1.68,j%2?'#d3b098':'#e7ccae')
  for(const k of [-1,1])tile.box(k*(w*.5-.28),.11,0,.16,.04,1.69,'#ab7a63')
 }
}

function garden(art,height,x,z,a){
 const f=art.place(x,terrainSurface(height,x,z),z,a)
 art.level('trees',760)
 for(let i=-2;i<=2;i++){
  const q=f.frame(i*2.05,0,0)
  for(let k of [-1,1])q.cyl(0,1.53,k*1.19,.16,3.14,iron)
  for(let j=0;j<10;j++){
   const v=(j+.5)*PI/10
   q.box(0,3.09+1.21*sin(v),1.19*cos(v),.14,.44,.11,iron,0,0,v)
   q.part('hedge',0,3.23+1.18*sin(v),1.19*cos(v),2.26,.77,.77,j%2?'#416839':'#527742')
  }
 }
}

function draw(art,entry,b,id,base,top,height){
 const n=b[2],h=top-base,code=entry.rec.code
 const poly=b[5]
 for(let j=0;j<poly.length-2;j+=2){
  const [x,z,u,v]=poly.slice(j,j+4)
  const len=hypot(u-x,v-z),i=j/2
  if(len<1.6)continue
  const face=art.place((x+u)/2,base,(z+v)/2,atan2(z-v,x-u))
  const fixed=id===1623
  const main=id===1722&&i===3||id===12646&&i===8||id===1637&&i===8||id===3562&&i===1
  const balconies=fixed||id===1729||id===3562||id===1632||id===1637||id===12646
  const archedRows=id===1632?[1,2]:id===12646&&[8,18,23,29,34].includes(i)?[0]:[]
  arcade(art,face,len,h,n,{archedRows,curve:id===12646||id===3562,
   balcony:balconies&&len>12,entry:main?4.5:0,band:fixed?ivory:code==='r37'||code==='r55'||code==='r58'?sand:cream,
   glassWall:fixed,light:fixed||id===1632})
  if(main){
   const name=code==='r37'?'САНАТОРИЙ КАВКАЗ':code==='r55'?'РОДИНА · 1 КОРПУС':code==='r58'?'СМЕНА':'САМАРА'
   if(id===3562){
    const [x,,z]=face.world(0,0,1.3)
    const y=terrainSurface(height,x,z)-base
    face.box(0,y+1.52,.16,5.89,3.19,.31,wood)
    for(let j=-1;j<=1;j++)window(face,j*1.64,y+1.52,1.52,2.81,1)
    face.box(0,y+3.29,1.21,7.4,.27,2.91,ivory)
    face.box(0,y+3.51,1.21,7.63,.17,2.97,'#73796e')
    face.sign(0,y+3.29,2.71,4.57,.63,name,iron,ivory,true)
    for(const side of [-1,1])face.cyl(side*3.23,y+1.56,2.31,.25,3.18,ivory)
    face.box(0,y+.09,1.31,7.02,.24,2.82,stoneColor)
   }else portico(face,height,10.36,name,4,cream)
  }
  if(id===1722&&i===3){
   for(let k=-2;k<=2;k++){
    const x=k*3.1
    face.cyl(x,9.8,1.35,.71,9.6,ivory)
    for(const y of [5.23,14.42])face.cyl(x,y,1.35,.92,.24,ivory)
   }
   face.box(0,14.62,1.26,14.84,.4,2.96,ivory)
   face.box(0,14.89,1.26,15.21,.25,3.22,cream)
  }
  if(id===12646&&i===8){
   face.box(0,h+.38,.54,10.91,.88,1.36,ivory)
   for(let j=0;j<8;j++)face.box((j-3.5)*1.35,h+.24,1.2,.45,.49,.15,sand)
  }
  if(id===1637&&i===5){
   const corner=face.frame(4.87,0,.7)
   corner.cyl(0,h/2,0,3.58,h+.1,cream)
   corner.cyl(0,h+.1,0,3.95,.35,ivory)
   corner.part('spire',0,h+1.1,0,4.28,1.97,4.28,'#a06d4d')
   for(let i=0;i<3;i++)window(corner.frame(0,0,1.8),0,(i+.52)*h/3,1.03,2.13,i%2)
  }
  if(fixed&&i===20){
   for(let k=0;k<n;k++){
    face.box(0,(k+.5)*h/n,.38,11.38,3.19,.58,blue)
    for(let m=-4;m<=4;m++)face.box(m*1.29,(k+.5)*h/n,.75,.087,3.29,.095,ivory)
    face.box(0,(k+1)*h/n,.57,12.28,.24,1.21,ivory)
   }
   const [x,,z]=face.world(0,0,2.67)
   const y=terrainSurface(height,x,z)-base
   face.sign(0,y+3.08,1.08,9.68,1.23,'КИСЛОВОДСК',iron,ivory,true)
   face.box(0,y+3.74,1.6,14.04,.31,3.23,ivory)
   for(const side of [-1,1])face.cyl(side*5.88,y+1.78,2.83,.54,3.64,ivory)
   face.box(0,y+1.34,.08,10.03,3.02,.48,blue)
   for(let j=-3;j<=3;j++)face.box(j*1.47,y+1.42,.33,.087,3.03,.16,ivory)
   for(let j=0;j<7;j++)face.box(0,y+.64-j*.11,1.15+j*.37,11.45,.4,.42,cream)
  }
 }
}


export function classicSanatoriumFacade(art,entry,b,id,base,top,height){
 if(!specs[id])return false
 art.level('spa',1650)
 art.identify(entry.rec.n)
 draw(art,entry,b,id,base,top,height)
 if(id===1722){
  court(art,height,-99,1071,-1.49,9.22,18.5)
  fountain(art,height,-87,1072,4.85)
  garden(art,height,-77,1064,.13)
  for(const [x,z] of [[-99,1058],[-97,1082],[-86,1084],[-81,1058],[-67,1073]])landscape(art,height,x,z,1.32)
 }
 if(id===12646){
  court(art,height,577,-322,.07,17.6,18)
  for(const [x,z] of [[571,-316],[579,-307],[573,-302],[565,-306],[587,-305]])landscape(art,height,x,z,1.23)
 }
 if(id===1637){
  court(art,height,868,-287,.25,6.7,9.3)
  art.level('land',820)
  for(const [x,z] of [[850,-282],[865,-279],[897,-275]]){
   const f=art.place(x,terrainSurface(height,x,z),z,.25)
   for(const s of [-1,1]){
    f.rod(s*1.28,0,.65,s*1.28,2.3,0,.081,iron)
    f.rod(s*1.28,0,-.65,s*1.28,2.3,0,.081,iron)
    f.rod(s*.99,2.21,0,s*.99,.58,0,.032,iron)
   }
   f.box(0,.54,0,2.13,.16,.46,wood)
   f.box(0,2.32,0,2.82,.18,1.65,x===865?'#b84b43':'#426693')
  }
  for(const [x,z] of [[854,-293],[843,-297],[835,-303],[847,-289],[852,-278]])landscape(art,height,x,z,1.09)
 }
 if(id===1623){
  court(art,height,1035,-221,.12,13.2,22.6)
  fountain(art,height,1032,-206,4.88)
  for(const [x,z] of [[1025,-223],[1044,-222],[1024,-211],[1045,-209],[1025,-205],[1040,-202]])landscape(art,height,x,z,1.17)
 }
 if(id===3562){
  court(art,height,-741,-108,-1.28,5.8,11.3)
  for(const [x,z] of [[-740,-118],[-738,-104],[-741,-101]])landscape(art,height,x,z,.88)
 }
 art.level('land')
 art.identify(null)
 return true
}
