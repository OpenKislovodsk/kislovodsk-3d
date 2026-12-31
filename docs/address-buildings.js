// Геометрия строится по контурам зданий. Шаг окон и расположение лоджий
// задаются отдельно для каждого фасада. Номера граней следуют порядку в city.json.
import {gorkyEleven} from './boulevard-houses.js?v=1'
const white='#eee9df',stone='#b9b6ae',dark='#50443c',glass=['#4a606b','#3c4b57','#6a7980','#49545c']
const frontEdge={
 203:2,224:3,188:2,177:2,197:2,156:2,166:0,2612:2,3269:0,
 123:1,1583:1,15505:0,164:1,160:1,227:1,167:1,158:1,2426:0,
 2425:0,145:1,2404:0,165:7,120:1,2420:3,122:3,109:3,2408:2,
 2407:0,2402:4,218:0,2438:4,2447:18,2452:6,1822:6,1823:5,4:1,
 127:3,211:0,3167:2,2405:1,2391:0,2395:0,2449:2,2450:1,2487:11,
 2787:1,2788:2,2459:6,3171:12,1799:4,1800:2,1801:1
}
const addresses=[
 // Этажность сверена по паспортам домов, кровли по снимкам сверху.
 // Для фасадов без фотографий использованы приблизительные оконные ряды.
 [15505,6,'#eeeee6','#89a63a',[0,1,2,4,5],3],
 [164,5,'#d1c4ad','#e4d3bb',[1,3],3],
 [160,6,'#d7cfc0','#c4b6aa',[1,2,4,5],4],
 [227,5,'#c5c2b5','#e4ddd0',[1,2,4,5],4],
 [167,6,'#d9cdb6','#dbd0b8',[1,2,4,5],4],
 [158,6,'#c6c5bb','#dddcd4',[1,3],4],
 [2426,9,'#c4c5bc','#aa927e',[0,2],3],
 [2425,9,'#d2ccc2','#a39482',[0,2],3],
 [145,5,'#cbcbba','#dedacb',[1,3],3],
 [2404,5,'#d5c7b0','#bba686',[0,8],3],
 [165,5,'#dbc6a7','#c0ac84',[2,7],4],
 [120,5,'#e0c89e','#d9ccaf',null,3],
 [2420,5,'#d0c3ae','#c7b896',null,4],
 [122,5,'#dbc7aa','#b5ad9e',[1,3],4],
 [109,5,'#dbc7aa','#c3b5a2',[1,3],4],
 [2408,5,'#bebeb3','#d8d8ce',[0,2],4],
 [2407,5,'#d8ceb9','#b9aa93',[0,2],3],
 [2402,5,'#c2c4bf','#d6d5cb',[2,4,6],3],
 [218,5,'#cdb599','#e6daca',null,3],
 [2438,14,'#c6c5bd','#cfcab8',null,3],
 [2447,5,'#d3c9ae','#c3b8a0',null,4],
 [2452,7,'#dfcdae','#bdac93',null,3],
 [1822,5,'#d9c5a9','#beb59d',null,4],
 [1823,5,'#c9bda6','#ded4c3',null,4],
 // Тельмана. Цвета кровель и ориентация секций по снимку сверху.
 [203,5,'#d1c4ae','#cbbfa5',[0,2],3],
 [224,4,'#e0cfb6','#c7ad89',[1,3],3],
 [188,5,'#d8cfc1','#dedaca',[0,2],4],
 [177,3,'#cdbda9','#ccc3b5',[0,2],3],
 [197,5,'#d4c6b1','#e8e3dc',[1,5],3],
 [156,4,'#c3b8a0','#d8c9b6',[1,3],3],
 [166,6,'#c7baa5','#e2dcd2',[0,3],4],
 [2612,5,'#d0c3ad','#c5b5a1',[0,2],3],
 [3269,5,'#d0c7b3','#bdb5a5',[1,3],3],
 // Высота, шаг окон и отделка отдельных домов по фотографиям DomoPhoto.
 [4,9,'#c1bcac','#ddd7c4',[1,3],4],
 [127,9,'#aaa8a1','#d9d6cd',[1,3],5],
 [211,9,'#a7a197','#b4ad9f',[0,3],4],
 [3167,9,'#a7a197','#b4ad9f',[0,2],4],
 [123,4,'#d2c4ac','#d3c8b3',[1,3],4],
 [1583,5,'#d1c6af','#dbd9d0',[1,3],4],
 [2405,5,'#d1bb92','#d8c299',[0,2,4,6,8,10,12,14],3],
 // Улица Горького 11, камень и кровля по панораме 2025 года.
 [3602,3,'#94745f','#d9c9b0',null,3],
 [2395,7,'#c9c7bb','#ddd7c7',[0,10],2],
 [2391,5,'#cfbea9','#c6c7bf',[0,2],2],
 [2449,16,'#d6bc84','#c3bfad',[0,2,3],4],
 [2450,16,'#d5b1a3','#c6cbc9',[0,1,2,3],3],
 [2487,17,'#bc7d65','#e4d5c1',null,3],
 [2787,10,'#c3c4bf','#c7bdb5',[1,2,4,6,7],4],
 [2788,9,'#cbc9bd','#c3b9ad',[2,5],4],
 [2459,9,'#d4d5cd','#b8bbb7',[0,2,3,6,8,10,11],4],
 [2512,9,'#c6b498','#ded4bf',null,3],
 [2462,14,'#b5ae9f','#dfdcd0',[0,2],3],
 [2463,14,'#c5b69d','#ded6c1',[0,2],3],
 [2464,14,'#bfb19e','#dfdcd0',[0,2],3],
 [2465,14,'#c0b39f','#e0dacc',[0,2],3],
 [1799,5,'#dcb9a1','#e5dfd1',[1,4],4],
 [1800,5,'#e1c7a9','#ddd0b3',[2,4],4],
 [1801,5,'#dfdbd0','#c4ad89',[1,3],4],
 [2429,9,'#b2b9b8','#c5c6c1',[2,3,4,6,7,9,10,11,12],4],
 [2482,5,'#c9c9c1','#e4ded6',[1,2,4,6,8,9],4],
 [2460,5,'#d5cbb7','#ece2d8',null,4],
 [2461,5,'#ccc5b9','#e4d6cb',null,4],
 [2500,5,'#d7b49a','#e6e0d6',[1,3],4],
 [2683,9,'#cba369','#e0cfb6',[1,2,3,4,5],3],
 [2328,7,'#e7ded0','#b76547',null,3],
 [17341,9,'#5f5b55','#ab6446',null,4],
 [17591,9,'#6a625c','#b66948',null,4],
 [16,5,'#c7bca8','#f7f3e7',[1,3],3],
 [15187,10,'#e3e2dc','#dddcd5',[1,2,3,4],4],
 [3124,17,'#cca28b','#eed4c5',[0,1,3,5,6,10,11,13,16,17],4],
 [3171,16,'#e4c9ad','#f5efe5',[1,2,3,4,5,6,9,10,11,12,13,14],3]
]
const pitched=new Map([
 [188,'#abb3b5'],[197,'#869699'],[203,'#99897c'],[224,'#a6acaa'],[156,'#a4a89f'],[177,'#7f8887'],[3269,'#a6a7a3'],[1822,'#a0acaa'],[1823,'#a3aeae'],[3602,'#7c2c2a'],[2447,'#9fa9ae'],[2452,'#715044'],
 [4,'#899a9e'],[120,'#887065'],[122,'#8c7367'],[109,'#856a5d'],[2408,'#8c999b'],[2407,'#806653'],[218,'#9e9e95']])
export const addressStyles=new Map(addresses.map(([id,floors,wall,balcony,edges,repeat])=>[id,{
 floors,wall,balcony,edges,repeat,roof:pitched.get(id)??'#787e7c',flat:!pitched.has(id)
}]))
export function prepareAddresses(buildings,places,flat=false){
 for(const [id,{floors}] of addressStyles){
  const row=buildings[id],height=id===3124?52:3*floors+.9
  if(flat)row[0]=height
  else row.splice(0,4,'apart',height,floors,'model')
  if(!flat){
   const pin=places.find(p=>p[0]===row[4])
   if(id===3171)row[4]='ЖК «Звезда» · проспект Победы 43А'
   if(pin){pin[0]=row[4];pin[4]=floors}
  }
 }
 // Отдельная секция № 73 отсутствовала между № 71 и № 75.
 const outline=[-1442,-1982,-1421,-1944,-1427,-1941,-1422,-1931,-1414,-1935,-1417,-1941,-1405,-1947,
  -1411,-1957,-1413,-1956,-1430,-1988,-1442,-1982]
 const name='Ленинградская улица 73'
 buildings.push(flat?[16,outline]:['apart',15.9,5,'f',name,outline])
 for(const item of [[name,-1424,-1960,'pin',5],['ЖК «Звезда» · проспект Победы 43А',-33,-2032,'pin',16],['проспект Победы 37/1 · Цветы',-53,-1705,'shop'],['проспект Победы 9',-306,-935,'pin',3],
  ['Семь звёзд · проспект Победы 123',412,-3548,'shop'],['ТЦ «Гранд» · проспект Победы 94',526,-3727,'shop'],
  ['Вокзальная улица 2 · Эдита',-362,-316,'shop'],['Ле Бристоль · проспект Победы 9А',-295,-958,'hotel'],
  ['улица Шаумяна 31',-569,-155,'pin']]){
  if(!places.some(p=>p[0]===item[0]))places.push(item)
 }
}
function pane(p,x,y,z,w,h,frame,tint,mullions){
 p.box(x,y,z,w+.17,h+.16,.12,frame)
 p.box(x,y,z+.09,w,h,.08,tint,0,0,1)
 for(let i=1;i<mullions;i++)p.box(x+w*(i/mullions-.5),y,z+.14,.065,h,.062,frame)
 p.box(x,y+h*.26,z+.14,w,.055,.06,frame)
}
function entrance(p,x,width,number,ground){
 p.box(x,1.21,.21,1.64,2.48,.4,dark)
 p.box(x,1.44,.45,1.28,1.65,.12,glass[1])
 p.box(x,1.25,.54,.09,2.29,.08,stone)
 p.box(x,2.66,.79,width,.18,1.76,'#7d7971')
 p.sign(x+1.06,2.05,.3,1,.52,number,white,'#304760',true)
 if(!ground){
  for(let i=0;i<3;i++)p.box(x,.17-i*.1,.45+i*.38,width,.34,.4,stone)
  return
 }
 // Each landing starts at the same floor level. Find the first tread
 // that reaches the slope, rather than extending a fixed flight into air.
 const landing=.32,depth=.29,span=2.18
 p.box(x,landing-.14,.63,span,.28,1.28,stone)
 let count=0
 for(let i=1;i<=24;i++){
  const z=1.26+(i-.5)*depth,y=landing-i*.16
  const [u,base,v]=p.world(x,0,z)
  if(y<=ground(u,v)-base)break
  p.box(x,y-.14,z,span,.28,depth+.01,stone)
  p.box(x,y-.025,z,span+.02,.05,depth+.025,'#c7c5bd')
  count=i
 }
 if(count<3)return
 for(const side of [-1,1]){
  const u=x+side*(span/2-.08)
  p.rod(u,landing+.92,.13,u,landing+.92,1.26,.052,dark)
  p.rod(u,landing+.92,1.26,u,landing+.92-count*.16,1.26+count*depth,.052,dark)
  for(let i=0;i<=count;i++)p.box(u,landing+.46-i*.16,1.26+i*depth,.037,.96,.037,dark)
  p.box(u,landing+.46,.2,.037,.96,.037,dark)
 }
}
// Параметры подъездов на Победы 18, 20 и 22. Привязка к длинной грани
// двора и равный шаг между лестничными клетками рассчитаны по контуру.
const pobedyEntrances={1799:4,1800:1,1801:6}
function courtyard26(p,length,h,step,floors,edge){
 for(let k=1;k<floors;k++)p.box(0,k*step,.07,length,.09,.07,'#d4d2c9')
 p.box(0,h/2,.03,length,h,.08,edge%2?'#bfc2bd':'#cbcabf')
 if(edge%2)return
 const bays=Math.max(1,Math.round(length/3.3)),pitch=length/bays
 for(let c=0;c<bays;c++){
  const u=(c+.5)*pitch-length/2,stair=length>9&&c===bays>>1
  p.box(u-pitch/2,h/2,.09,.1,h,.09,'#d4d2c9')
  if(stair)entrance(p,u,Math.min(pitch,3),'26')
  for(let k=stair?1:0;k<floors;k++){
   const y=k*step,tint=glass[(c*3+k+edge)%4],w=Math.min(1.55,pitch*.62)
   if(stair){pane(p,u,y+.1,.12,1.3,1.1,white,tint,2);continue}
   if(k&&(length<9?c===0:c%2===0)&&length>4){
    p.box(u,y+.1,.6,pitch-.25,.18,1.2,stone);p.box(u,y+.6,1.14,pitch-.25,.86,.12,(k+c)%3?'#dedbd0':'#a9b7ba')
    for(const s of [-1,1])p.box(u+s*(pitch/2-.17),y+.6,.6,.1,.86,1.1,'#d4d2c9')
    if((k+c+edge)%3)pane(p,u,y+1.92,1.1,pitch-.35,1.7,(k+edge)%4===1?'#6a4a3a':white,tint,3)
    else pane(p,u,y+1.5,.12,1.9,2.05,white,tint,3)
    continue
   }
   pane(p,u,y+step*.55,.12,w,step*.5,white,tint,2)
   p.box(u,y+step*.29,.16,w+.2,.07,.22,stone)
   if((c+k*2+edge)%9===0){p.box(u+w*.5+.5,y+step*.42,.32,.78,.56,.34,'#e9e9e4');p.part('cyl',u+w*.5+.44,y+step*.42,.5,.42,.05,.42,'#777d80',0,0,0,Math.PI/2)}
  }
 }
}
export function addressFront(art,id,row,base,top,ground){
 if(id===3602)return gorkyEleven(art,row,base,top,ground)
 const {floors,balcony,edges,repeat,roof}=addressStyles.get(id)
 const ring=row[5],h=top-base,step=h/floors,faces=new Set()
 const tower=id===2487,star=id===3171,panels=id===2787||id===2788||id===2459
 let area=0
 for(let i=0;i<ring.length-2;i+=2)area+=ring[i]*ring[i+3]-ring[i+1]*ring[i+2]
 art.level('apart',1450)
 art.identify(row[4])
 for(let i=0;i<ring.length-2;i+=2){
  const edge=i/2,[x,z,u,v]=ring.slice(i,i+4),length=Math.hypot(u-x,v-z)
  if(length<.1)continue
  const a=Math.atan2(v-z,u-x)+(area>0?Math.PI:0)
  const p=art.place((x+u)/2,base,(z+v)/2,a)
  faces.add(edge)
  p.box(0,h+.17,0,length+.15,.37,.35,roof)
  p.box(0,h-.16,.05,length+.1,.16,.32,white)
  p.box(0,.14,.06,length,1.21,.18,star?'#66504b':'#978e83')
  if(id===127&&ground){
   // Extend the visible plinth between ground and the first floor.
   const segments=Math.ceil(length/2)
   for(let i=0;i<segments;i++){
    const t=length/segments,x=(i+.5)*t-length/2
    const [u,y,v]=p.world(x,0,.07)
    const drop=y-ground(u,v)+.22
    if(drop>0)p.box(x,-drop/2,.06,t+.012,drop,.18,'#978e83')
   }
  }
  if(star||tower)p.box(0,step*.53,.08,length,step-.3,.2,star?'#946a58':'#754838')
  if(length<2.4)continue
  const bays=Math.max(1,Math.round(length/(star?3.24:3.55))),pitch=length/bays
  const green=id===15505
  if(green){
   p.box(0,h+.37,0,length+.15,.07,.08,dark)
   p.box(0,h+.81,0,length+.15,.07,.08,dark)
   for(let j=0;j<=bays;j++)p.box(j*pitch-length/2,h+.43,0,.06,.88,.1,dark)
   p.box(0,1.27,.09,length,2.54,.21,'#789329')
   for(let k=0;k<floors;k++){
    p.box(0,(k+.9)*step,.1,length,.34,.25,'#f1eee7')
    if(k%2===1)p.box(0,(k+.7)*step,.09,length,.86,.2,'#96b13a')
   }
  }
  const panelBlock=id===127||id===4||id===2391||id===2395
  const ribbon=id===211||id===3167||id===2405
  const publicSide=edges===null||edges.includes(edge)||id===2395&&length>=18
  const front=edge===(frontEdge[id]??1)
  const loft=id===17341||id===17591
  const shop=panels&&front||loft||id===15187&&publicSide
  if(panelBlock){
   for(let i=1;i<floors;i++)p.box(0,i*step,.08,length,.09,.06,'#d4d2c9')
   for(let i=1;i<bays;i++)p.box(-length/2+i*pitch,h/2,.08,.1,h,.1,'#d4d2c9')
  }
  if(id===2395&&edge>1&&edge<15){
   // Courtyard of Горького 26: panel seams, stair towers and loggias.
   courtyard26(p,length,h,step,floors,edge)
   continue
  }
  if(id===2395&&length<15){
   p.box(0,h/2,.16,length,h,.23,'#b3b8b8')
   if(edge===1){
    // Орден на торце дома № 26. Рельеф собран из отдельных металлических деталей.
    const f=p.frame(0,h*.61,.3)
    for(let i=-2;i<=2;i++)f.box(i*.44,-h*.11,0,.44,h,.04,i%2?'#c4683d':'#322c2c')
    for(const [j,color] of ['#efebe4','#414b72','#a33734'].entries())
     f.box(1.52,2.16-j*.76,.14,4.1,.76,.15,color,0,-.3)
    f.part('cyl',-1.56,1.48,.4,4.57,.22,4.57,'#c7c5be',0,0,0,Math.PI/2)
    for(let i=0;i<5;i++){
     const a=i*Math.PI*.4
     f.box(-1.56+.94*Math.sin(a),1.48+.94*Math.cos(a),.57,1.08,2.31,.18,'#9e3027',0,-a)
    }
    f.part('cyl',-1.56,1.48,.69,1.76,.2,1.76,'#83674b',0,0,0,Math.PI/2)
    for(let j=-3;j<=3;j++)f.part('orb',j*.57,-2.42+j*j*.06,.28,.84,.31,.27,'#a74639',0,j*.24)
   }
   continue
  }
  if(id===2391&&length<20){
   p.box(0,h/2,.15,length,h,.23,'#aeb8ad')
   for(let k=0;k<floors;k++)pane(p,0,(k+.5)*step,.3,1.4,1.45,white,glass[k%4],2)
   continue
  }
  const lightBase=id===15187||id===16
  if(loft||lightBase)p.box(0,step*.53,.09,length,step-.16,.14,'#484843')
  if(loft)p.box(0,step*1.51,.09,length,step-.13,.14,'#534e49')
  const entrances=pobedyEntrances[id]
  const stairs=entrances&&front?new Set(Array.from({length:entrances},(_,j)=>Math.floor((j+.5)*bays/entrances))):null
  for(let c=0;c<bays;c++){
   const u=(c+.5)*pitch-length/2
   const stair=!green&&front&&!shop&&!star&&!tower&&(stairs?stairs.has(c):c%6===2)
   const loggia=publicSide&&!stair&&!loft&&(tower?edge%4!==0:star?c%3!==1:c%repeat===1||panels&&c%repeat===2||id===2391||id===2395||id===127&&c%5===2)
   const glazed=loggia&&(!star||c%3===0)
   const accent=star?'#6e4c3e':tower&&edge%3===1?white:balcony
   if(green){
    const band=c%6===2||c%6===3
    if(band)p.box(u,h/2,.23,pitch,h,.5,'#45494a')
    for(let k=0;k<floors;k++){
     const y=step*k
     if(band){
      pane(p,u,y+step*.54,.53,pitch-.13,step*.62,dark,glass[0],4)
      continue
     }
     pane(p,u,y+step*.56,.2,pitch*.7,step*.56,dark,glass[(k+c)%4],2)
     if(c%6===1||c%6===4){
      p.box(u,y+.1,.67,pitch,.23,1.41,balcony)
      p.box(u,y+.3,1.34,pitch,.55,.16,balcony)
      for(let i=0;i<3;i++)p.box(u,y+.68+.18*i,1.32,pitch,.04,.05,dark)
      for(const sign of [-1,1])p.box(u+sign*pitch*.49,y+.61,.73,.08,1.1,1.22,dark)
     }
    }
    if(c===2&&front)entrance(p,u,pitch,'96Б')
    continue
   }
   if(loggia||stair)p.box(u,h/2,.06,pitch-.06,h,.11,stair?'#aca9a3':accent)
   if(loft)p.box(u-pitch/2,(h+step*2)/2,.17,.48,h-step*2,.38,balcony)
   if(star)p.box(u-pitch/2,h/2,.12,.13,h,.26,'#977065')
   if(stair)entrance(p,u,pitch,row[4].split(' ').at(-1),id===127?ground:null)
   for(let k=0;k<floors;k++){
    const y=k*step,color=glass[(c*3+k+edge)%4]
    if(k===0&&stair)continue
    if(ribbon&&!stair){
     const broad=id===2405?length<9||c%3!==1:c%4!==0
     const w=broad?pitch*.94:pitch*.58
     const frame=(k+c)%3===1?'#76513e':white
     pane(p,u,y+.56*step,.18,w,step*.47,frame,color,broad?5:2)
     if(broad)p.box(u,y+step*.29,.23,w,.08,.19,frame)
     continue
    }
    if(loft){
     pane(p,u,y+step*.52,.22,pitch*.65,step*.62,'#352d29',color,3)
     p.box(u,y+step*.52,.38,pitch*.67,.07,.075,dark)
     if(k>1)p.box(u,y+.07,.04,pitch,.23,.29,balcony)
     continue
    }
    if(k===0&&shop){
     pane(p,u,step*.48,.28,pitch-.18,step*.79,white,glass[0],3)
     continue
    }
    if(k===0&&tower&&[9,10,11,12].includes(edge)){
     pane(p,u,step*.53,.25,pitch*.71,step*.72,dark,glass[1],2)
     continue
    }
    if(!k||!loggia){
     pane(p,u,y+step*(stair?.4:.55),star?.2:.13,pitch*(stair?.38:.58),step*(stair?.31:.51),star?dark:white,color,2)
     continue
    }
    const depth=star?1.14:tower?.98:.78
    if(id===2391||id===2395){
     p.box(u,y+.08,.48,pitch,.19,1.05,stone)
     // Горького 26: ribbed parapets, a patchwork of owners' glazing and
     // the warm end section seen from the street.
     const warm=id===2395&&c>=bays-2
     p.box(u,y+.55,1,pitch,.93,.16,warm?'#a4663f':(c+k)%4===0?'#8b6b58':balcony)
     if(id===2395){
      for(let i=0;i<7;i++)p.box(u+pitch*((i+.5)/7-.5),y+.55,1.1,.09,.86,.06,warm?'#b87a52':'#e6e3da')
      p.box(u,y+1.05,1.03,pitch,.09,.24,white)
      if((c*3+k)%7===0){
       p.box(u+pitch*.22,y+.62,1.32,.82,.6,.34,'#e9e9e4');p.part('cyl',u+pitch*.17,y+.62,1.5,.44,.05,.44,'#777d80',0,0,0,Math.PI/2)
      }
     }
     if((c+k)%5!==0)pane(p,u,y+1.94,1.02,pitch-.08,1.85,(k+c)%4===1?'#533c33':(k*2+c)%7===3?'#9a5a35':white,color,(c+k)%3+3)
     else for(const s of [-.3,.3])p.box(u+s*pitch,y+1.9,.6,.03,.03,.8,dark)
     continue
    }
    if(lightBase){
     pane(p,u,y+step*.54,.15,pitch*.61,step*.59,dark,color,2)
     p.box(u,y+.09,depth/2,pitch,.22,depth+.21,white)
     for(let q=0;q<=7;q++)p.box(u+pitch*(q/7-.5),y+.59,depth,.04,1,.055,dark)
     p.box(u,y+1.09,depth,pitch,.09,.1,dark)
     continue
    }
    p.box(u,y+.08,depth/2,pitch+.04,.18,depth+.15,white)
    p.box(u,y+.55,depth,pitch+.03,.92,.16,star?white:accent)
    if(glazed){
     pane(p,u,y+step*.66,depth,pitch-.11,step*.57,star?dark:white,color,3)
     p.box(u,y+step*.5,depth/2,pitch,.16,depth,white)
    }else{
     pane(p,u,y+step*.53,.18,pitch*.59,step*.67,dark,color,2)
     p.box(u,y+1.04,depth,pitch+.04,.08,.14,dark)
    }
   }
  }
  if(panels&&edge===0&&length>10){
   for(let i=1;i<floors;i++){
    const y=i*step
    p.box(0,y,.05,length,.08,.14,'#999995')
   }
  }
  if(shop&&!loft&&!lightBase){
   p.box(0,step-.03,.36,length,.78,.46,'#b43228')
   p.box(0,step+.32,.51,length,.13,.96,'#c1b8ae')
  }
  if(star&&front)for(const x of [-length*.31,length*.31])entrance(p,x,2.75,'43А')
  if(tower&&front){
   p.sign(0,3.19,.52,3.8,.61,'ПОЧТА',white,'#475978',true)
   p.box(0,1.05,.77,length,2.1,1.44,'#ba9176')
   for(let i=0;i<6;i++)p.box(0,.9-i*.17,1.67+i*.34,length*.84,.38,.35,stone)
  }
  if(id===1801&&publicSide){
   p.box(0,step-.18,.99,length,.083,.08,'#ab8a4c')
   for(let c=1;c<bays;c+=4){
    const u=(c+.5)*pitch-length/2
    for(let k=1;k<floors;k++)p.box(u,step*k+.53,.89,pitch-.1,.86,.08,c%8===1?'#b0a38d':'#874746')
   }
  }
 }
 art.identify(null)
 return faces
}
export function sevenStars(art,base,ring){
 art.level('public',1150)
 art.identify('Семь звёзд · проспект Победы 123')
 const p=art.place(435.1,base,-3553,-1.34)
 const edges=new Set()
 for(let i=0;i<ring.length-2;i+=2){
  const [x,z,u,v]=ring.slice(i,i+4)
  const length=Math.hypot(u-x,v-z),a=Math.atan2(v-z,u-x)+Math.PI
  const side=art.place((x+u)/2,base,(z+v)/2,a)
  edges.add(i/2)
  const retail=i<6||i===14
  const background=retail?'#c7bba7':'#b4a48e'
  side.box(0,5.41,.07,length+.05,11.31,.21,background)
  side.box(0,10.79,.22,length+.2,.43,.41,retail?'#b84c2a':stone)
  const count=Math.ceil(length/3.1),pitch=length/count
  for(let j=0;j<count;j++){
   const u=(j+.5)*pitch-length/2
   side.box(u,5.51,.2,.13,10.68,.33,'#d4c8b4')
   if(retail){
    pane(side,u,1.69,.24,pitch-.28,3.26,dark,glass[0],2)
    pane(side,u,6.23,.24,pitch-.29,4.77,'#90452f',glass[1],2)
   }else{
    for(let y of [2,5.41,8.7])pane(side,u,y,.23,pitch*.56,1.8,white,glass[0],2)
   }
  }
 }
 for(const s of [-1,1])p.box(s*5.14,5.46,-1,1.15,10.98,2.45,'#b65436')
 const red='#c63f21',cream='#e2d9c6'
 for(let i=-6;i<=6;i++){
  const a=i*.112,f=p.frame(-8.6*Math.sin(a),0,8.6*Math.cos(a)-8.1,a)
  f.box(0,10.17,0,1.03,2.18,.43,red)
  f.box(0,6.33,0,1,5.72,.29,'#4e5962')
  f.box(-.49,6.33,.19,.064,5.67,.12,red)
  f.box(0,3.4,.05,1.03,.83,.62,'#ae251b')
  f.box(0,1.5,0,1.04,3.16,.2,glass[1])
  if(i%4===0)f.box(0,1.5,.45,.25,3.21,.63,cream)
 }
 p.sign(0,10.16,.95,8.8,1.05,'СЕМЬ ЗВЁЗД',white,red,true)
 p.sign(0,3.45,1.08,6.33,.78,'RBT.ru',white,'#a1251c',true)
 for(let i=-3;i<=3;i++)p.sign(i*.72,9.48,.96,.68,.43,'★',white,red,true)
 for(let j=0;j<4;j++)p.box(0,.14-j*.08,.93+j*.36,8.7,.34,.43,stone)
 art.identify(null)
 return edges
}

// Каменные дома у рынка. Фотографии торцов и дворов — DomoPhoto 345390,
// 346918 и 348650. Ритм окон за пределами кадра повторяет видимую часть.
export function stoneFront(art,row,id,base,top){
 const a=row[5],h=top-base,levels=row[2],step=h/levels,faces=new Set()
 const color=id===2581?'#985b45':id===2679?'#a89a87':'#a78c6e'
 let area=0
 for(let i=0;i<a.length-2;i+=2)area+=a[i]*a[i+3]-a[i+1]*a[i+2]
 art.identify(row[4])
 art.level('apart',1050)
 for(let i=0;i<a.length-2;i+=2){
  const [x,z,u,v]=a.slice(i,i+4),w=Math.hypot(u-x,v-z)
  if(w<.1)continue
  faces.add(i/2)
  const p=art.place((u+x)/2,base,(z+v)/2,Math.atan2(v-z,u-x)+(area>0?Math.PI:0))
  p.box(0,h-.14,.08,w+.29,.35,.45,'#6b5b50')
  p.box(0,h-.41,.08,w+.23,.17,.34,color)
  p.box(0,.33,.14,w,1.55,.27,'#bbab9b')
  p.box(0,1.15,.16,w,.19,.34,'#d3c4ac')
  if(w<2.6)continue
  const count=Math.max(1,Math.round(w/(id===2680?3.16:4.42))),span=w/count
  for(let j=0;j<count;j++){
   const t=(j+.5)*span-w/2
   p.box(t,h+.43,0,.06,.84,.08,dark)
   if(id===2680)p.box(t,h-.73,.2,.36,.38,.49,'#c0ad8d')
   for(let k=0;k<levels;k++){
    const y=k*step+step*.59
    const balcony=k>0&&w>12&&j%3===1&&id!==2680||id===2680&&k===2&&w>25&&Math.abs(t)<3
    const frame=id===2581&&j%3===1?white:'#5d4738'
    if(k===0&&j%5===2&&w>14){
     entrance(p,t,2.17,row[4].split(' ').at(-1))
     continue
    }
    pane(p,t,y,.16,1.55,1.75,frame,glass[(j+k)%4],2)
    p.box(t,y-.89,.21,1.89,.12,.39,'#c3b49e')
    if(id===2680){
     p.box(t,y+1.04,.21,1.97,.17,.48,'#bca583')
     if(k===1)for(let b=-3;b<=3;b++)p.box(t+b*.2,y-1.09,.28,.11,.31,.23,'#c8b392')
    }
    if(balcony){
     p.box(t,y-.97,.66,2.9,.2,1.38,stone)
     p.box(t,y-.44,1.3,2.86,.87,.12,id===2581?white:'#775c47')
     if(id===2581||j%2===0){
      pane(p,t,y+.82,1.31,2.88,1.58,white,glass[1],4)
      for(const s of [-1,1])p.box(t+1.42*s,y+.42,.72,.11,2.59,1.21,white)
     }else for(let m=-5;m<=5;m++)p.box(t+m*.26,y+.12,1.36,.06,.38,.09,dark)
    }
   }
  }
  for(const y of [.49,.87])p.box(0,h+y,0,w,.05,.08,dark)
 }
 art.identify(null)
 return faces
}
