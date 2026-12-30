// Корпуса «Пикета», «Арники», «Факела» и центра МЧС.
// План и фотографии «Пикета»: https://www.kurort26.ru/sanatorium/kislovodsk/picket/gallery/
// «Арника»: https://xn-----6kcabapq4accgqcdnwfomb3aeorfg.xn--p1ai/gallery/
// «Факел»: https://www.vashkurort.net/sanatoria-kislovodska/sanatoriy-fakel
// МЧС: https://www.kurort26.ru/sanatorium/kislovodsk/fgbu_sanatorno_reabilitatsionnyy_tsentr_mchs_rossii/gallery/
import {terrainSurface} from './clearance.js?v=2125'

const {PI,cos,sin,atan2,abs,hypot,max,min,round}=Math
const ivory='#f5ebd7',white='#fff6e7',stone='#aa9070',steel='#555c5e'
const glaze=['#435665','#576e78','#536670','#4a5963']
const brown='#664539',trim='#d8cfc3'
const blocks={
 1738:[4,15.7,'e5dfce','8b9da2'],1719:[2,8.1,'f0e6c3','899b9e'],
 1736:[6,19.4,'ece5cc','a8aa99'],1739:[5,16.7,'eee4d3','acafa3'],
 1741:[6,19.4,'e8dfca','aeb6b3'],3326:[1,4.5,'e4ded0','849491'],
 1806:[3,11.7,'f2e3c9','a99887'],1825:[9,29.5,'e5d4c0','725346']
}
const views=[
 ['r30',1094,1632,152,1.18,.37,25],
 ['r34',-115,154,96,.13,.35,18],
 ['r35',528,-217,112,2.88,.36,32],
 ['r6',273,-2539,158,-1.72,.45,23]
]

export function prepareHillSanatoria(city,atlas,places){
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

export function hillSanatoriumGrade(x,z,original){
 if(x>455&&x<603&&z> -260&&z< -178){
  const u=.965*(x-528)+.262*(z+217),v=.965*(z+217)-.262*(x-528)
  const edge=max(abs(u)-28,abs(v)-9)
  const t=max(0,min(1,edge/19))
  return -14+(original+14)*t*t*(3-2*t)
 }
 if(x> -160&&x< -60&&z>90&&z<215){
  const edge=max(abs(x+116)-27,abs(z-154)-33)
  const t=max(0,min(1,edge/21))
  return -41+(original+41)*t*t*(3-2*t)
 }
 if(x>825&&x<1185&&z>1510&&z<1890){
  const dx=x-1094,dz=z-1632
  const edge=max(abs(.928*dx+.372*dz)-27,abs(.928*dz-.372*dx)-46)
  const t=max(0,min(1,edge/29))
  return 89+(original-89)*t*t*(3-2*t)
 }
 return original
}

function faces(art,b,base,draw){
 const a=b[5],sign=b[4]==='Факел'?-1:1
 for(let i=0;i<a.length-2;i+=2){
  const [x,z,u,v]=a.slice(i,i+4)
  const w=hypot(x-u,z-v)
  if(w<1.9)continue
  const f=art.place((x+u)/2,base,(z+v)/2,atan2(sign*(z-v),sign*(x-u)))
  draw(f,w,i/2)
 }
}

function pane(f,x,y,w,h,bar=white,lit=0){
 const glass=glaze[round(abs(x+y))%4]
 f.box(x,y,.07,w+.14,h+.15,.14,bar)
 f.box(x,y,.16,w,h,.09,glass,0,0,lit)
 f.box(x,y,.22,.055,h,.08,bar)
 f.box(x,y+.22*h,.22,w,.061,.07,bar)
 f.box(x,y-.5*h-.06,.17,w+.25,.12,.34,trim)
}

function arch(f,x,y,r,z,bar){
 for(let i=0;i<16;i++){
  const a=PI*i/16,b=PI*(i+1)/16
  f.rod(x+r*cos(a),y+r*sin(a),z,x+r*cos(b),y+r*sin(b),z,.14,bar)
  const h=r*sin((a+b)/2)
  f.box(x+r*(cos(a)+cos(b))/2,y+h/2,z-.07,r*(cos(a)-cos(b))+.012,h,.08,glaze[1])
 }
}

function flowerBed(art,height,x,z,a,length,colors){
 const g=art.place(x,terrainSurface(height,x,z),z,a)
 g.box(0,.08,0,length,.2,1.08,'#54653a')
 for(const s of [-1,1])g.box(0,.13,s*.54,length,.25,.1,stone)
 for(let i=0;i<length*3;i++){
  const u=i/3-length/2+.16
  g.part('hedge',u,.31,0,.49,.34,.97,'#5d7944')
  g.part('orb',u,.52,.26*sin(i*2),.32,.23,.29,colors[i%colors.length])
 }
}

function arnika(art,b,base,h,height){
 const ochre='#dcb889',clad='#754f3c',brick='#b8a089',metal='#60473a'
 faces(art,b,base,(f,w,e)=>{
  const front=e===4||e===3
  const n=max(1,round(w/(front?3.15:3.72))),pitch=w/n
  f.box(0,3.5,.018,w,7.04,.08,brick)
  f.box(0,6.99,.11,w+.18,.27,.36,white)
  for(let i=0;i<n;i++){
   const x=(i+.5)*pitch-w/2
   const balcony=front&&e===4&&i%4===2
   const end=e===2||e===0||e===3&&i<1
   const band=front&&e===4&&i%4<2
   if(band||end)f.box(x,h*.53+3,.052,pitch-.02,h-6,.12,end?ochre:ivory)
   if(end)f.box(x,h-5.55,.18,pitch+.04,7.39,.35,clad)
   if(!band&&!end&&front)f.box(x,h-5.79,.12,pitch+.03,7.46,.24,clad)
   for(let j=0;j<9;j++){
    const y=j<2?1.89+j*3.22:7.18+(j-2)*3.16+1.33
    const v=front&&!end&&j>1?2.07:1.68
    pane(f,x,y,v,j<2?1.96:2.15,metal,j%3===0?1:0)
    if(j>1&&front&&!end)arch(f,x,y+1.06,v/2,.215,white)
    if(j===1&&front&&!end)arch(f,x,y+.95,v/2,.216,ivory)
    if(balcony&&j>1){
     f.box(x,y-1.13,.65,pitch-.18,.2,1.39,white)
     for(const u of [-1,1])f.box(x+u*(pitch/2-.15),y-.52,.73,.072,1.03,1.23,metal)
     f.box(x,y-.04,1.28,pitch-.2,.07,.12,metal)
     for(let k=-4;k<=4;k++)f.box(x+k*.29,y-.57,1.26,.039,1.09,.062,metal)
    }
   }
   for(const s of [-1,1]){
    f.box(x+s*(pitch*.5-.15),3.45,.09,.28,6.92,.19,stone)
    if(front&&!end)f.box(x+s*(pitch*.5-.13),18.21,.165,.24,22.26,.31,white)
   }
   if(band)f.box(x,27.66,.23,pitch,.31,.5,white)
  }
  for(const y of [3.24,6.9,h-2.12,h-.24])f.box(0,y,.06,w+.1,.19,.28,y<7?stone:white)
  if(e===4){
   const door=f.frame(-w*.3,0,.23)
   door.box(0,1.65,.11,4.46,3.33,.22,brown)
   for(const s of [-1,1]){
    door.box(1.09*s,1.61,.29,1.95,3.05,.21,glaze[1])
    door.cyl(s*2.39,1.92,2.32,.34,3.74,ivory)
   }
   door.box(0,3.53,1.23,5.51,.4,2.87,stone)
   door.sign(0,3.62,2.74,4.99,.58,'АРНИКА',white,brown,true)
   door.box(0,.01,1.45,5.46,.28,3.11,trim)
  }
 })
 const roof=art.place(529,base+h,-216,.255)
 for(const s of [-1,1]){
  roof.box(s*19,1.51,0,6.08,3.04,8.8,ivory)
  roof.box(s*19,2.98,0,6.4,.25,9.21,stone)
  for(const u of [-1,1])roof.box(s*19,1.69,4.45*u,3,1.54,.17,glaze[2])
 }
 art.level('trees',670)
 flowerBed(art,height,527,-228.1,.26,9,['#9a3934','#efc451','#f7e0cb'])
 flowerBed(art,height,542,-224,.26,8,['#d04d39','#efc551','#f4dfba'])
}

function fakel(art,b,base,h,height){
 const wall='#f0dfbd',dome='#864134',patina='#795e51'
 faces(art,b,base,(f,w,e)=>{
  f.box(0,.81,.1,w,.86,.29,stone)
  for(const y of [3.34,7.23,h-.31])f.box(0,y,.1,w+.07,.26,.36,white)
  if(w<4.8)return
  const n=max(1,round(w/3.63))
  for(let i=0;i<n;i++){
   const x=(i+.5)*w/n-w/2
   for(let j=0;j<3;j++){
    const y=2.16+j*3.61
    pane(f,x,y,1.88,2.08,brown,j===1?1:0)
    if(j===0||e===10||e===14)arch(f,x,y+.99,.96,.23,white)
   }
   f.box(x-w/(2*n),6.23,.12,.22,10.67,.26,wall)
  }
 })
 // Круглая терраса, застеклённый эркер и открытая ротонда над крышей.
 const p=art.place(-124.7,base,169.4,.12)
 p.cyl(0,5.42,0,25.32,11.39,wall)
 for(const y of [1.11,4.42,7.13,10.79,11.18])p.cyl(0,y,0,25.78,.32,ivory)
 for(let i=-5;i<=5;i++){
  const q=p.frame(0,0,0,i*PI/13)
  for(const y of [2.69,8.95])pane(q.frame(0,0,12.7),0,y,2.28,2.15,brown,1)
  q.box(0,6.9,12.76,2.78,.31,.33,ivory)
  q.box(0,11.51,12.8,2.84,.19,.32,ivory)
  q.box(0,12.53,12.56,2.93,.09,.13,steel)
  for(let j=-3;j<=3;j++)q.cyl(j*.42,12.04,12.56,.04,.98,steel)
 }
 const tower=p.frame(7.8,0,9.95)
 tower.cyl(0,5.71,0,5.94,11.92,wall)
 for(let i=0;i<12;i++){
  const q=tower.frame(0,0,0,i*PI/6)
  q.box(0,7.1,2.98,1.48,7.46,.17,glaze[1])
  q.box(.73,7.09,3.08,.08,7.65,.12,brown)
  for(let j=0;j<8;j++)q.box(0,3.37+j*1.04,3.11,1.51,.078,.12,brown)
 }
 tower.cyl(0,11.44,0,6.38,.47,white)
 tower.part('orb',0,11.72,0,6.29,3.79,6.29,dome)
 tower.cyl(0,13.63,0,.086,1.17,patina)
 const rotunda=p.frame(-2.4,11.18,1.07)
 rotunda.cyl(0,.38,0,10.04,.69,ivory)
 for(let i=0;i<10;i++){
  const q=rotunda.frame(0,0,0,i*PI/5)
  q.cyl(0,2.13,4.23,.48,3.38,white)
  for(const y of [.67,3.69])q.cyl(0,y,4.23,.72,.19,ivory)
 }
 rotunda.cyl(0,4.05,0,10.14,.56,ivory)
 rotunda.part('orb',0,4.36,0,9.86,5.17,9.86,dome)
 rotunda.cyl(0,7.18,0,.16,1.52,patina)
 const sign=rotunda.frame(0,0,4.72)
 sign.sign(0,1.15,.21,6.92,1.16,'ФАКЕЛ','#ac3031',ivory,true)
 const drive=art.place(-105,terrainSurface(height,-105,142),142,-2.36)
 for(let s of [-1,1]){
  drive.box(s*2.73,.61,2.21,.37,1.52,4.76,stone)
  drive.rod(s*2.73,1.01,0,s*2.73,.49,4.77,.17,ivory)
 }
 for(let j=0;j<12;j++)drive.box(0,.54-j*.062,4.52-j*.39,5.09,.43,.42,'#a4998e')
 art.level('trees',565)
 for(const [x,z] of [[-119,119],[-112,121],[-110,129],[-137,154],[-139,159],[-137,166],[-136,186]]){
  const f=art.place(x,terrainSurface(height,x,z),z)
  f.part('hedge',0,.48,0,2.22,1.47,2.17,'#4d7339')
  f.part('hedge',.38,.65,-.29,1.56,1.89,1.64,'#587a42')
 }
}

function piket(art,b,id,base,h,height){
 const club=id===1738,clinic=id===1719
 const floors=blocks[id][0]
 const band=id===1739?'#ae4434':id===1736?'#d9a43d':'#426b5f'
 if(id===3326){
  const roof=art.place(1150,base+h,1650,.16)
  roof.cyl(0,.18,0,13.06,.41,white)
  roof.part('ringRoof',0,1.02,0,13.11,1.37,13.11,'#9caeb7')
  for(let i=0;i<12;i++){
   const q=roof.frame(0,0,0,i*PI/6)
   q.cyl(0,-h/2,5.73,.42,h,ivory)
   q.rod(0,1.69,1.25,0,.39,6.51,.081,'#5d757d')
  }
  return
 }
 faces(art,b,base,(f,w,e)=>{
  if(w<3)return
  const n=max(1,round(w/(club?1.76:clinic?3.25:3.6))),pitch=w/n
  const facade=id===1739?e===0:e===1
  for(let j=0;j<n;j++){
   const x=(j+.5)*pitch-w/2
   const step=h/floors
   if(club){
    f.box(x,7.82,.064,pitch-.07,h-1.58,.092,glaze[j%4])
    f.box(x-pitch*.48,7.51,.43,.22,h-.65,.91,white)
    for(let k=0;k<=12;k++)f.box(x,.91+k*1.17,.147,pitch,.07,.21,steel)
   }else for(let k=0;k<floors;k++){
    const y=(k+.55)*step
    pane(f,x,y,min(pitch-.39,2.39),min(2.12,step*.66),ivory,k%3===1?1:0)
    if(!clinic&&facade&&k>0){
     const bal=f.frame(x,y-1.3,0)
     bal.box(0,.09,.69,pitch,.18,1.64,white)
     bal.box(0,.67,1.46,pitch-.12,.81,.06,band)
     for(const s of [-1,1])bal.box(s*(pitch/2-.1),.63,.78,.103,1.12,1.39,trim)
     bal.box(0,1.16,1.47,pitch,.058,.08,steel)
     for(let j=-2;j<=2;j++)bal.box(.55*j,.69,1.52,.04,.97,.04,steel)
    }
   }
   if(clinic)f.box(x-pitch/2,3.87,.12,.22,h-.63,.38,stone)
  }
  for(let i=1;i<=floors;i++)f.box(0,i*h/floors-.23,.095,w+.12,.18,.37,ivory)
  if(club&&e===8){
   const door=f.frame(0,0,0)
   door.box(0,1.77,.32,8.71,3.49,.73,glaze[0])
   for(let j=-4;j<=4;j++)door.box(j*.96,1.72,.69,.11,3.45,.16,white)
   door.box(0,3.72,2.76,12.41,.72,5.93,white)
   for(const side of [-1,1])door.cyl(side*5.41,1.81,5.12,.76,3.7,white)
   for(let i=0;i<14;i++){
    const a=i*PI/14,c=(i+1)*PI/14
    const x=6.22*cos(a),v=6.22*cos(c),y=4.11+2.39*sin(a),t=4.11+2.39*sin(c)
    door.rod(x,y,5.71,v,t,5.71,.15,steel)
    door.box((x+v)/2,(y+t)/2,2.8,hypot(x-v,y-t)+.03,.14,5.79,'#727a78',0,atan2(y-t,x-v))
   }
   door.sign(0,3.81,5.8,8.79,.63,'ПИКЕТ',steel,white,true)
   for(let j=0;j<4;j++)door.box(0,.25-j*.08,5.73+j*.26,11.32,.52,.31,stone)
   for(let i=0;i<19;i++)door.box(7.5,3.41-i*.17,1+i*.32,2.05,.24,.35,trim)
  }
 })
 if(!club)return
 // Спортивные площадки перед клубом. Их положение привязано к плану
 // территории и осям соседних корпусов, размеры приблизительны.
 art.level('land',750)
 for(const [x,z,w,d] of [[1018,1617,32,18],[976,1642,33,21],[997,1687,42,25]]){
  const court=art.place(x,terrainSurface(height,x,z),z,.24)
  court.box(0,-.22,0,w,.56,d,'#ab6554')
  for(const s of [-1,1]){
   court.box(0,.08,s*d*.49,w,.036,.093,white)
   court.box(s*w*.49,.08,0,.093,.036,d,white)
   court.box(s*w*.39,.08,0,.09,.04,d*.44,white)
   court.box(s*w*.44,.08,d*.22,w*.1,.036,.09,white)
   court.box(s*w*.44,.08,-d*.22,w*.1,.036,.09,white)
   court.cyl(s*w*.42,1.4,0,.12,2.8,steel)
   court.box(s*w*.42,2.93,0,.11,1.02,1.69,white)
  }
  court.box(0,.08,0,.087,.03,d,white)
  for(let i=0;i<28;i++){
   const a=i*PI/14,b=(i+1)*PI/14
   court.rod(1.93*cos(a),.09,1.93*sin(a),1.93*cos(b),.09,1.93*sin(b),.08,white)
  }
 }
 art.level('trees',690)
 for(const [x,z] of [[1078,1691],[1100,1678],[1057,1628],[1061,1665],[1120,1682]]){
  const g=art.place(x,terrainSurface(height,x,z),z)
  g.cyl(0,3.5,0,.39,7.43,brown)
  for(let j=0;j<5;j++)g.part('spire',0,4.55+j*1.5,0,5.68-j*.76,5.27,5.77-j*.74,j%2?'#41593a':'#496548')
 }
}

export function hillSanatoriumFacade(art,entry,b,id,base,top,height){
 if(!blocks[id])return false
 art.level('spa',1650)
 art.identify(entry.rec.n)
 if(id===1806)fakel(art,b,base,top-base,height)
 else if(id===1825)arnika(art,b,base,top-base,height)
 else piket(art,b,id,base,top-base,height)
 art.identify(null)
 art.level('land')
 return true
}

// У центра МЧС один отдельный GLB с теми же деталями, что и при
// генерации в браузере. План фасада ориентирован на проспект Победы.
export function emergencyCenter(art,height){
 const wall='#ddbb7b',roof='#6b8580',stone='#855d42',dark='#6a4c3e'
 const p=art.place(273,height(273,-2539),-2539,.19)
 art.level('spa',1750)
 function wing(x,z,w,d,n,a=0){
  const q=p.frame(x,0,z,a),h=n*3.36+.7
  q.box(0,h*.5-.91,0,w,h+1.81,d,wall)
  q.box(0,.31,0,w+.24,.98,d+.22,stone)
  q.box(0,h-.14,0,w+.76,.39,d+.74,white)
  q.box(0,h+.13,0,w+.5,.26,d+.47,roof)
  for(let k=0;k<4;k++){
   const side=q.frame(0,0,0,k*PI/2)
   const width=k%2?d:w,L=k%2?w:d
   const face=side.frame(0,0,.5*L)
   const bays=max(1,round(width/3.44)),pitch=width/bays
   for(let i=0;i<bays;i++){
    const x=(i+.5)*pitch-width/2
    for(let j=0;j<n;j++){
     const y=2.03+j*3.36
     pane(face,x,y,2.3,2.02,dark,j%3===1?1:0)
     if(j===0&&k===0)arch(face,x,y+1,.97,.26,white)
    }
    face.box(x-pitch/2,h/2,.09,.26,h-.39,.28,ivory)
   }
   for(let j=1;j<n;j++){
    face.box(0,j*3.36,.11,width+.22,.51,.38,white)
    face.box(0,j*3.36-.32,.22,width+.29,.14,.41,trim)
   }
  }
  return q
 }
 wing(-8.5,32,65,18,5)
 wing(-9.5,-16.5,69,17,4)
 wing(15.5,8,30,17,5,PI/2)
 wing(35,-18,21,22,4)
 wing(-36.5,-31.5,15,13,4)
 const front=p.frame(-8,0,41.13)
 for(let i=-2;i<=2;i++){
  const q=front.frame(i*4.55,0,0)
  q.box(0,8.59,.12,4.65,8.51,.41,'#79543f')
  for(let j=0;j<4;j++)q.box(0,5.6+j*1.89,.37,4.56,1.83,.13,glaze[j])
  for(let j=-3;j<=3;j++)q.box(j*.61,8.62,.44,.066,8.37,.12,dark)
 }
 for(const s of [-1,1]){
  const tower=front.frame(s*24,0,.21)
  tower.box(0,9.96,.16,4.56,15.92,.49,glaze[0])
  arch(tower,0,17.92,2.28,.52,white)
  for(let j=-2;j<=2;j++)tower.box(j*.71,9.96,.44,.077,15.92,.1,dark)
  for(let j=0;j<18;j++)tower.box(0,2.1+j*.91,.45,4.58,.055,.08,dark)
  tower.box(0,17.76,-3.72,7.81,1.81,7.59,wall)
  tower.box(0,18.68,-3.72,8.13,.31,7.83,white)
  tower.box(0,18.94,-3.72,8.03,.23,7.76,roof)
 }
 front.part('orb',-24,19.12,-3.7,5.84,3.64,5.84,'#9a7543')
 const main=p.frame(-41.12,0,32,PI/2)
 main.box(0,2.18,.37,9.34,4.26,.86,glaze[2])
 for(let i=-4;i<=4;i++)main.box(i,2.18,.85,.13,4.21,.16,dark)
 main.box(0,4.18,2.02,12.8,.47,5.03,white)
 main.sign(0,4.2,4.67,9.4,.82,'МЧС РОССИИ','#244278',white,true)
 for(const s of [-1,1]){
  main.cyl(s*5.31,2.04,3.88,.48,4.12,ivory)
  main.rod(s*4.61,1.37,4.32,s*4.61,.82,7.05,.077,steel)
 }
 for(let i=0;i<7;i++)main.box(0,.89-i*.09,4.6+i*.35,10.88,.91,.39,stone)
 const court=p.frame(-14,0,5)
 court.box(0,-.77,0,40,2.38,23,'#c39a74')
 for(let i=-3;i<=3;i++){
  const tile=court.frame(i*5.5,.42,0)
  tile.box(0,0,0,3.88,.04,3.88,'#e1b788',PI/4)
 }
 // Детская площадка и зелёный двор.
 const play=p.frame(-36,.31,-8)
 for(let s of [-1,1]){
  for(let a of [-1,1])play.rod(s*1.84,2.18,0,s*1.84,.06,a*.93,.078,'#eab938')
  play.rod(s*.66,2.22,0,s*.66,.53,0,.044,steel)
 }
 play.box(0,2.23,0,4.13,.14,.12,'#a7332e')
 play.box(0,.52,0,1.6,.14,.43,'#d9a726')
 for(let i=0;i<4;i++){
  const bed=p.frame(-30+i*10,0,15)
  bed.box(0,.18,0,5.07,.4,2.32,stone)
  for(let j=0;j<8;j++)bed.part('hedge',2.13*cos(j),.74,.57*sin(j),1.65,1.18,1.45,j%2?'#617d42':'#436339')
 }
}
