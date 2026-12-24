// Четыре санатория. Контуры city.b, размеры секций по фотографиям.
// Россия: https://sanatorii-mvd.ru/kavkaz/rossiya-kislovodsk.html
// Родник: https://sanatorii-kmv.ru/rodnik-kislovodsk.php
// Узбекистан: https://www.kurort26.ru/sanatorium/kislovodsk/uzbekistan/
// Луч: https://centrluch.ru/ и https://sanatoriy-luch.ru/o-sanatorii/fotogalereya/
import {terrainSurface} from './clearance.js?v=116'
const {PI,abs,atan2,hypot,round,max,sin,cos}=Math
const white='#fff6e1',glass='#466471',trim='#e2d6bf',stone='#9d8777',iron='#525353'
const cream='#f5e4bb',gold='#e0b748',blue='#397297',rust='#ac5043'
const blocks={
 148:[9,30.4,'e9deca','999b94'],4527:[2,7.8,'ebd7bd','8d918a'],4528:[2,7.8,'e9dac3','8d918a'],
 1723:[3,10.9,'efebe2','879391'],
 2282:[9,29.5,'f2e3c7','8c958a'],1726:[5,16.3,'f0dba1','8b9894'],15085:[2,7.7,'f4deaa','a85b44'],
 1633:[11,34.2,'f3e1bf','58786b'],2684:[3,10.8,'eed9b7','5a806c'],3230:[3,10.9,'ebd8b6','557968']
}
const views=[
 ['r3',1360,-604,228,.32,.39,32],['r31',766,1240,156,.08,.41,26],
 ['r39',-104,646,114,1.13,.37,30],['r40',34,241,146,-.78,.38,36]
]
// Крутой откос у «Родника» занимает часть цоколя. Формируем площадку
// под длинным крылом и плавно возвращаемся к уклону вдоль Профинтерна.
export function parkSanatoriumGrade(x,z,original){
 if(x<630||x>905||z<1140||z>1325)return original
 const u=(x-766)*.992+(z-1250)*.127,v=(z-1250)*.992-(x-766)*.127
 const setback=max(abs(u-5)-62,abs(v+7)-22)
 const t=Math.min(1,max(0,setback/31))
 return original+(13.8-original)*(1-t*t*(3-2*t))
}

export function prepareParkSanatoria(city,atlas,places){
 for(const [key,x,z,r,a,p,top] of views){
  const rec=atlas.keys.get(key)
  Object.assign(rec,{x,z,r,a,p,top})
  places[rec.i].splice(1,2,x,z)
 }
 for(const [key,[floors,h,wall,roof]] of Object.entries(blocks)){
  const id=Number(key),b=city.b[id]
  b.splice(0,4,'spa',h,floors,'model')
  const entry=atlas.facades.get(id)
  Object.assign(entry,{wall,roof})
 }
}

function edges(art,b,base,draw){
 const a=b[5]
 for(let i=0;i<a.length-2;i+=2){
  const [x,z,u,v]=a.slice(i,i+4)
  const w=hypot(u-x,v-z)
  if(w<2.3)continue
  // Все контуры этого квартала идут по часовой стрелке.
  const face=art.place((x+u)/2,base,(z+v)/2,atan2(z-v,x-u))
  draw(face,w,i/2)
 }
}

function window(f,x,y,w,h,lit=0,columns=2){
 f.box(x,y,.037,w+.11,h+.14,.12,white)
 f.box(x,y,.109,w,h,.056,glass,0,0,lit)
 for(let j=1;j<columns;j++)f.box(x+w*(j/columns-.5),y,.154,.062,h,.047,white)
 f.box(x,y+h*.25,.153,w,.048,.051,white)
 f.box(x,y-h*.5-.09,.135,w+.18,.12,.23,trim)
}

function balcony(f,x,y,w,depth,color,curve=false){
 const b=f.frame(x,y,0)
 b.box(0,.09,depth/2,w,.18,depth+.16,white)
 if(curve){
  b.part('cyl',0,.14,depth*.77,w,.22,depth*1.12,rust)
  b.part('cyl',0,.68,depth*.77,w-.05,.87,depth*1.08,cream)
  b.part('cyl',0,1.14,depth*.77,w,.08,depth*1.12,white)
 }else{
  b.box(0,.63,depth,w,.87,.1,color)
  b.box(0,1.11,depth,w+.03,.09,.16,white)
  for(const s of [-1,1])b.box(s*w*.5,.68,depth*.48,.072,.98,depth,white)
 }
}

function facade(art,f,w,n,h,options){
 const {panel,depth,curve,strip,stonework,blank,wide}=options
 const bands=max(1,round(w/(wide?4.3:3.52))),pitch=w/bands,step=h/n
 f.box(0,.49,.09,w,.99,.23,stonework||stone)
 f.box(0,h-.12,.22,w+.07,.27,.61,white)
 f.box(0,h+.12,.03,w+.13,.31,.24,trim)
 if(blank||w<2.9)return
 for(let i=0;i<n;i++){
  const y=i*step
  f.box(0,y+.12,.086,w,.22,.24,strip||trim)
  if(i&&panel&&w>6)f.box(0,y+.055,depth*.52,w+.03,.12,depth+.18,white)
  for(let j=0;j<bands;j++){
   const x=(j+.5-bands*.5)*pitch
   if(!i&&options.entry&&abs(x)<options.entry)continue
   const lit=(i*3+j*5)%9===3?1:0
   window(f,x,y+step*.53,pitch*(wide?.8:.68),step*.65,lit,wide?3:2)
   if(i&&panel&&w>6)balcony(f,x,y,pitch-.04,depth,panel,curve)
   if(i&&panel&&w>6&&j>0)f.box(x-pitch/2,y+step/2,.53,.15,step,1.1,white)
  }
 }
}

function entrance(art,f,height,name,color,width,overhang=3.7){
 const [x,y,z]=f.world(0,0,overhang)
 const ground=terrainSurface(height,x,z)-y
 const floor=ground+.53
 const door=f.frame(0,floor,0)
 door.box(0,1.58,.13,width,3.16,.28,color)
 for(let j=-3;j<=3;j++){
  const u=j*width/7
  window(door,u,1.59,width/7-.1,2.91,1,2)
  if(abs(j)<2)door.box(u,1.44,.25,.064,2.82,.081,white)
 }
 door.box(0,3.49,overhang/2,width+1.5,.53,overhang+.33,color)
 door.box(0,3.84,overhang/2,width+1.84,.16,overhang+.54,white)
 door.sign(0,3.53,overhang+.18,width*.85,.81,name,color,white,true)
 for(const side of [-1,1]){
  door.cyl(side*(width/2-.15),1.69,overhang-.2,.33,3.4,white)
  door.box(side*(width/2-.15),.31,overhang-.2,.53,.6,.52,stone)
 }
 door.box(0,-.3,overhang*.5,width,.61,overhang+.2,stone)
 for(let j=0;j<3;j++){
  const n=.53*(3-j)/3
  door.box(0,-.53+n*.5,overhang+.26+j*.35,width-.1,n,.37,trim)
 }
 for(const side of [-1,1]){
  door.rod(side*width*.42,.82,overhang,side*width*.42,.32,overhang+1.21,.049,iron)
  door.cyl(side*width*.42,.18,overhang+1.15,.06,1.2,iron)
 }
}

function planting(art,height,x,z,r,color){
 const f=art.place(x,terrainSurface(height,x,z)+.06,z)
 f.part('hedge',0,.22,0,r*2,.5,r*2,'#446836')
 for(let i=0;i<12;i++)f.part('orb',r*.69*cos(i*PI/6),.44,r*.69*sin(i*PI/6),.33,.21,.32,color)
 f.part('orb',0,.82,0,r*1.4,.94,r*1.4,'#5c763f')
}
function pavement(art,height,x,z,a,w,d){
 const p=art.place(x,0,z,a)
 for(let j=0;j<d;j+=1.25){
  const [u,,v]=p.world(0,0,j-d/2)
  const f=art.place(u,terrainSurface(height,u,v)+.048,v,a)
  f.box(0,0,0,w,.15,1.27,j%2?'#c8afa0':'#e1c7ac')
  for(let k=-1;k<=1;k++)f.box(k*(w*.32),.083,0,.12,.029,1.27,'#aa8575')
 }
}
function square(art,height,x,z,r,angle){
 const y=terrainSurface(height,x,z)
 const f=art.place(x,y,z,angle)
 art.level('land',900)
 f.cyl(0,-.41,0,r*2,1.55,'#b6aa96')
 f.cyl(0,.36,0,r*1.84,.06,'#70b1c3')
 f.cyl(0,.56,0,.92,.54,white)
 for(let i=0;i<14;i++){
  const g=f.frame(0,0,0,i*PI/7)
  g.box(0,.47,r-.11,.48,.25,.31,trim)
  for(let j=0;j<6;j++){
   const z=t=>r*(.15+t*.66),h=t=>.73+1.43*sin(t*PI)-.32*t
   g.rod(0,h(j/6),z(j/6),0,h((j+1)/6),z((j+1)/6),.052,'#d5ecea')
  }
 }
 for(const side of [-1,1]){
  const [u,,v]=f.world(side*(r+2.8),0,0)
  const bench=art.place(u,terrainSurface(height,u,v),v,angle+side*PI/2)
  for(const k of [-1,1])bench.box(k*.91,.28,0,.14,.57,.53,iron)
  bench.box(0,.52,0,2.3,.12,.52,'#9a5940')
  bench.box(0,.84,-.24,2.3,.49,.11,'#9a5940')
 }
 art.level('trees',840)
 for(let i=0;i<4;i++){
  const [u,,v]=f.world((i-1.5)*2.7,0,r+3.45)
  planting(art,height,u,v,.81,i%2?'#cf5456':'#f3bf4c')
 }
 art.level('spa',1650)
}

// «Россия». Верхняя вывеска, ступенчатые крылья и остеклённый вестибюль.
function rossiya(art,b,id,base,h,height){
 edges(art,b,base,(f,w,i)=>{
  const tower=id===148,balconies=tower&&[7,8,17,23,24,25,26,29].includes(i)
  facade(art,f,w,b[2],h,{panel:balconies?'#d8cab8':null,depth:1.35,wide:!balconies,
   entry:tower&&i===24?6:0,blank:tower&&[4,6,13,21,28].includes(i)})
  if(tower&&i===24){
   entrance(art,f,height,'САНАТОРИЙ «РОССИЯ»','#714845',11.2,5)
   for(const sign of [-1,1]){
    const x=sign*5.83
    f.box(x,h+1.28,.39,.1,2.32,.13,iron)
    f.box(x,13,.13,.31,26,.31,white)
   }
   f.sign(0,h+1.32,.53,11.06,1.74,'РОССИЯ','#b3282a','#e6dccc',true)
   for(let k=0;k<8;k++){
    const y=5.03+3.1*k
    f.box(0,y,.27,10.55,2.8,.29,'#5f7e8b')
    for(let j=-3;j<=3;j++)f.box(j*1.66,y,.47,.09,2.87,.12,white)
    f.box(0,y+1.4,.44,10.72,.14,.19,white)
   }
  }
 })
 if(id===148){
  art.level('land',850)
  pavement(art,height,1374,-588,-.53,8.32,21.5)
  square(art,height,1383,-573,4.52,-.53)
  art.level('trees',900)
  for(const [x,z] of [[1376,-576],[1391,-572],[1388,-559],[1377,-563],[1384,-590],[1361,-587]])planting(art,height,x,z,1.03,'#b73140')
 }
}

// «Родник». В общем контуре объединены три этажа лечебного блока и семь
// этажей спального. Надстраиваем только вытянутый жилой корпус.
function rodnik(art,b,base,h,height){
 edges(art,b,base,(f,w,i)=>{
  const upper=i===18
  facade(art,f,w,3,h,{wide:true,depth:1.22,panel:upper?gold:null,entry:i===18?6:0,strip:blue,stonework:'#8e8a81'})
 })
 const p=art.place(766,base,1250,.127)
 p.box(5.5,h+6.61,.39,108.6,13.24,13.5,'#f1ede4')
 p.box(5.5,h+13.36,.39,109.14,.28,13.91,'#90979b')
 for(const side of [-1,1]){
  const f=p.frame(5.5,h,.39+6.75*side,side===1?0:PI)
  facade(art,f,108.6,4,13.24,{depth:1.43,panel:gold,strip:'#e3e4de'})
  for(let i=-14;i<=14;i++)f.box(i*3.51,6.61,1.31,.16,13.21,.29,'#f8f3e6')
  const end=p.frame(5.5+side*54.3,h,.39,-side*PI/2)
  facade(art,end,13.5,4,13.24,{wide:true,strip:'#6995b1'})
 }
 const front=p.frame(5.5,0,7.01)
 entrance(art,front,height,'САНАТОРИЙ «РОДНИК»',blue,11.1,4.15)
 for(let i=0;i<4;i++){
  const x=-41+i*4.92
  front.box(x,1.4,.31,4.91,2.93,.3,'#979993')
  front.box(x,1.24,.5,3.54,2.51,.09,'#3e5157')
  front.part('cyl',x,2.45,.497,3.54,.09,3.54,'#3e5157',0,0,0,PI/2)
  for(let j=0;j<14;j++){
   const a=(j+.5)*PI/14
   front.box(x+1.78*cos(a),2.45+1.78*sin(a),.64,.41,.27,.27,trim,0,a+PI/2)
  }
 }
 art.level('land',780)
 pavement(art,height,769,1267,.13,12,16)
 square(art,height,768,1281,4.54,.13)
 art.level('trees',750)
 for(const [x,z] of [[752,1270],[789,1276],[785,1284],[748,1280],[784,1290],[752,1289]]){
  const f=art.place(x,terrainSurface(height,x,z),z)
  f.cyl(0,1.11,0,.28,2.3,'#7c5e46')
  f.part('orb',0,3.85,0,1.67,6.24,1.71,'#49683e')
 }
}

// «Узбекистан». Белые стойки, жёлтые парапеты, мозаика на торце.
function uzbekistan(art,b,id,base,h,height){
 edges(art,b,base,(f,w,i)=>{
  const top=id===2282,wing=id===1726
  const panel=top&&i%2===0||wing&&[1,4,6,11].includes(i)
  facade(art,f,w,b[2],h,{panel:panel?gold:null,depth:1.14,strip:cream,wide:!panel,entry:top&&i===2?4.6:0,blank:top&&i%2===1})
  if(top&&i%2){
   f.box(0,h*.5,.28,7.85,h-.51,.45,'#d4ba96')
   f.box(0,h*.5,.57,6.8,h-.94,.19,'#548487')
   for(let k=0;k<12;k++){
    const y=1.62+k*2.29
    for(const s of [-1,1]){
     f.box(2.29*s,y,.71,.7,.72,.12,'#d6b666',0,PI/4)
     f.box(.77*s,y,.71,1.51,1.5,.12,'#e9dbac',0,PI/4)
     f.box(.77*s,y,.8,.94,.95,.09,'#3a787d',0,PI/4)
    }
   }
  }
  if(top&&i===2){
   entrance(art,f,height,'УЗБЕКИСТАН','#417679',8.72,3.56)
   const [x,y,z]=f.world(0,0,3.12)
   const step=terrainSurface(height,x,z)-y+.46
   f.box(-6.88,step-.21,1.12,5.4,.26,1.9,stone,0,.105)
   f.rod(-9.62,step+.35,2.04,-4.22,step+.9,2.04,.059,iron)
   for(let j=0;j<4;j++)f.cyl(-9.62+j*1.8,step+j*.19,2.04,.07,1.12,iron)
  }
 })
 if(id===2282){
  art.level('land',830)
  pavement(art,height,-86,631,1.02,7.2,21)
  art.level('trees',830)
  for(const [x,z] of [[-88,623],[-94,614],[-81,638],[-76,647],[-72,654],[-87,650]]){
   const f=art.place(x,terrainSurface(height,x,z),z)
   f.cyl(0,.64,0,.22,1.38,iron)
   f.part('orb',0,2.25,0,1.42,4.57,1.42,'#4d7143')
  }
  for(const [x,z] of [[-84,636],[-79,644],[-75,650],[-83,655],[-78,660]])planting(art,height,x,z,1.02,'#c44d3c')
 }
}

function luch(art,b,id,base,h,height){
 edges(art,b,base,(f,w,i)=>{
  if(id===2684&&i>=18)return
  const tower=id===1633,curved=tower&&i%2===1
  facade(art,f,w,b[2],h,{panel:curved?cream:null,depth:1.23,curve:curved,
   strip:rust,wide:!tower,entry:id===2684&&i===11?5:0,blank:id===3230&&i>=32&&i<=35})
  if(tower&&i===3)f.sign(0,h+.93,.51,20,1.49,'САНАТОРИЙ ЛУЧ',rust,white)
  if(id===2684&&i===11)entrance(art,f,height,'САНАТОРИЙ «ЛУЧ»',rust,9.94,4.4)
  if(id===3230&&w>15){
   f.box(0,h-.3,.17,w+.2,.27,.37,'#436552')
   for(let j=0;j<Math.round(w/3.55);j++){
    const n=Math.round(w/3.55),x=(j+.5-n/2)*w/n
    f.box(x,h/2,.24,.19,h,.25,'#f7ebd8')
   }
  }
 })
 if(id!==1633)return
 // Тёплый переход между главным и нижним корпусом, открытая дорога под ним.
 const p=art.place(23,terrainSurface(height,23,278),278,.714)
 p.box(0,4.42,0,4.73,.42,39,'#dbbf9a')
 p.box(0,7.55,0,5.15,.35,39,'#567967')
 for(const side of [-1,1]){
  p.box(side*2.37,5.95,0,.15,2.67,39,glass)
  for(let k=-9;k<=9;k++)p.box(side*2.43,5.94,2*k,.16,2.72,.16,white)
  for(const z of [-8,8])p.cyl(side*1.73,1.98,z,.58,4.94,trim)
 }
 art.level('land',740)
 pavement(art,height,34,196,.84,8.7,7)
 square(art,height,44,178,3.6,.84)
 art.level('trees',830)
 for(const [x,z] of [[33,173],[38,168],[52,177],[55,183],[50,168]])planting(art,height,x,z,1.55,'#c5413b')
}

export function parkSanatoriumFacade(art,entry,b,id,base,top,height){
 if(!blocks[id])return false
 art.level('spa',1650)
 art.identify(entry.rec.n)
 const h=top-base
 if(entry.rec.code==='r3')rossiya(art,b,id,base,h,height)
 if(entry.rec.code==='r31')rodnik(art,b,base,h,height)
 if(entry.rec.code==='r39')uzbekistan(art,b,id,base,h,height)
 if(entry.rec.code==='r40')luch(art,b,id,base,h,height)
 art.level('land')
 art.identify(null)
 return true
}
