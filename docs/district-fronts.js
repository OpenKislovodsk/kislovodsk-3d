import {neighborhoodStyles} from './neighborhoods.js?v=1'
import {streetHouses} from './district-houses.js?v=5'
import {sedloDuplicates} from './sedlogorskaya.js?v=2'

const {PI,atan2,hypot,sin,cos,round,max,min}=Math
const cream='#f1e6ce',white='#e9e6db',brown='#594737',iron='#41484a'
const glass=['#435967','#5b7178','#394c58','#667983']
const colors={
 unfinished:['#9a9994','#777775'],school:['#ddc8a4','#737e80'],
 pobedyTower:['#dedbd4','#696766'],pechorin:['#d7d5cf','#555d63'],
 club:['#d5c4ad','#765949'],terrace:['#e3d1bd','#777676'],shop:['#d7c7ad','#7c5545'],
 panel:['#c5bfb1','#747a79'],brick:['#d7c4a5','#817467'],tower:['#c5bfb4','#747779'],
 historic:['#e8d3bc','#6e655b'],ribbon:['#c5a77c','#6c7273'],pharmacy:['#c5ae90','#807468'],
 mural:['#c5b69b','#7f7c75'],star:['#bfb3a3','#767971'],
 medallion:['#d6c2a6','#767777'],house:['#d6c4aa','#887462'],low:['#d9cbb8','#716963'],
 park:['#e2cab1','#7f6851'],favorit:['#d5b98b','#413952'],raigond:['#e7d2b5','#713c3e'],
 villa:['#e7aa34','#365d46'],caesar:['#be9a73','#6c473e'],druzhba:['#dbc7aa','#6a736c']
}
export const districtStyles=new Map()
for(const rows of Object.values(streetHouses)){
 for(const [id,edge,floors,doors,style] of rows){
  const [wall,roof]=colors[style]
  districtStyles.set(id,{edge,floors,doors,style,wall,roof,flat:!['house','low','park','historic','villa','favorit','raigond','brick','club','shop'].includes(style)})
 }
}
const names={
 5515:'проспект Победы 8А',
 4092:'Школа № 7 · улица Щербакова 20',
 2860:'Санаторий «Белая Вежа» · улица Войкова 39',
 17579:'ЖК «Печорин» · улица Катыхина 185/3',17580:'ЖК «Печорин» · улица Катыхина 185/2',
 17581:'ЖК «Печорин» · улица Катыхина 185/1',17651:'ЖК «Печорин» · улица Катыхина 185 с4',
 17652:'ЖК «Печорин» · улица Катыхина 185 с6',
 1618:'улица Клары Цеткин 28',1666:'улица Клары Цеткин 33',
 15588:'Парковая улица 1А, корпус 2',2816:'Дача Твалчрелидзе',
 1529:'Пансионат «Фаворит»',1577:'Отель «Райгонд»',1523:'Ресторанный комплекс «Юлий Цезарь»'
}
export {names as districtNames}
const views={
 [names[2860]]:[235,.46,.38,32],
 [names[4092]]:[115,-1,.41,11],
 'Мемориал «Солдатам Родины»':[27,PI-.46,.21,6],
 [names[1529]]:[38,-2.71,.48,11],
 [names[1577]]:[51,-.69,.33,15],
 [names[2816]]:[39,-.49,.45,17],
 [names[1523]]:[48,2.87,.36,5]
}
const pins=[
 [names[2860],1613,-495,'pin',names[2860],'недостроенный санаторий Белая Вежа'],
 [names[4092],1760,-1105,'pin',names[4092],'СОШ №7 школа 7 Щербакова 20'],
 ['Мемориал «Солдатам Родины»',-1124,-1541,'sight','Никто не забыт, ничто не забыто','Вечный огонь Воинская слава проезд Цандера памятник воинам мемориальный парк'],
 [names[1529],1414,10,'hotel','Пансионат "Фаворит"','проспект Ленина 36 гостиница'],
 [names[1577],964,-188,'hotel','Отель "Райгонд"','Вилла Райгонд проспект Ленина 19'],
 [names[1523],949,-93,'food','Ресторанный комплекс "Юлий Цезарь"','Ресторан Юлий Цезарь'],
 [names[2816],784,-196,'sight','Усадьба Кшесинской','Усадьба А И Твалчрелидзе Дача Кшесинской улица Софьи Перовской 6'],
 ['Дружба-Ростов',733,-489,'hotel','Дружба-Ростов','Санаторий Дружба Ростов'],
 ['Церковь святителя Луки',1494,14,'sight','Церковь святителя Луки','Храм святого Луки Войно Ясенецкого проспект Ленина 38']

]
export function prepareDistrict(buildings,places,flat=false,roads=[]){
 if(roads.length)neighborhoodStyles(buildings,roads,places,districtStyles,flat)
 // Проезд у дома 10 на Жуковского проходит через смежную секцию без адреса.
 if(flat){
  places.push([names[5515],84,-1849,'pin',2,'Московская улица 8А Московская 8А Победы 8А'])
 }else for(const id of [5515,4092,2860])buildings[id][4]=names[id]
 // The facade of Mira 5 is supplied by clinicCourt.js.
 if(flat)buildings[1714][0]=15.8
 else buildings[1714].splice(1,3,15.8,5,'model')
 if(flat)buildings[1655][0]=15.9
 else buildings[1655].splice(1,2,15.9,5)
 for(const [id,{floors,style}] of districtStyles){
  const row=buildings[id]
  if(floors){
   const h=style==='club'?9.9:style==='pechorin'?19.8:style==='villa'?10.8:style==='favorit'?10.25:style==='raigond'?14.5:3*floors+.9
   if(flat)row[0]=h
   else{
    const kind=style==='shop'?'other':style==='house'&&floors<=2?row[0]:style==='villa'?'public':style==='favorit'||style==='raigond'?'hotel':'apart'
    row.splice(0,4,kind,h,floors,'model')
    if(style==='club')row[4]=row[4].replace('_','/')
   }
  }
  if(style==='unfinished'){
   // The stepped shell has no single storey count. Only the maximum
   // height is used on the plan and in the picking envelope.
   if(flat)row[0]=32
   else row.splice(0,4,'other',32,10,'?')
  }
  if(!flat&&names[id])row[4]=names[id]
  if(flat){
   const a=row.at(-1),name=names[id]
   if(name&&/\d/.test(name)&&!views[name]&&!places.some(p=>p[0]===name)){
    const mid=offset=>(Math.min(...a.filter((_,i)=>i%2===offset))+Math.max(...a.filter((_,i)=>i%2===offset)))/2
    places.push([name,mid(0),mid(1),'pin',floors])
   }
  }
 }
 for(const [id,original] of sedloDuplicates){
  const row=buildings[original]
  if(flat)buildings[id][0]=row[0]
  else buildings[id].splice(0,4,...row.slice(0,4))
 }
}
export function districtPins(places,atlas){
 for(const [name,x,z,kind,previous,alias] of pins){
  const i=places.findIndex(p=>p[0]===previous)
  const index=i<0?places.length:i
  places[index]=[name,x,z,atlas?kind:'pin',null,previous+' '+alias]
  if(!atlas)continue
  const rec=atlas.index.get(index)??{code:'district-'+index,i:index,r:64,a:0,p:.4}
  if(views[name])[rec.r,rec.a,rec.p,rec.top]=views[name]
  if(!atlas.index.has(index)){
   atlas.index.set(index,rec)
   atlas.records.push(rec)
   atlas.keys.set(rec.code,rec)
  }
  Object.assign(rec,{n:name,x,z,k:kind,alias:previous+' '+alias})
  atlas.hidden.delete(index)
  for(const [other,point] of places.entries()){
   if(other===index||Math.hypot(x-point[1],z-point[2])>48)continue
   if(point[0]===previous||point[0]===name||name===names[2816]&&point[0]==='Усадьба А. И. Твалчрелидзе'){
    atlas.hidden.add(other)
    atlas.aliasTo.set(other,index)
   }
  }
 }
 const church=atlas?.keys.get('luke')
 if(church)church.alias='Храм святителя Луки Войно Ясенецкого проспект Ленина 38'
 for(const [key,alias] of [['r25','санаторий Кирова'],['r45','санаторий Орджоникидзе Арджоникидзе'],['r58','санаторий Смена']]){
  const rec=atlas?.keys.get(key)
  if(rec)rec.alias=[rec.alias,alias].filter(Boolean).join(' ')
 }
}

function window(p,x,y,w,h,tint,trim=white,arch=false){
 p.box(x,y,.12,w+.2,h+.23,.17,trim)
 p.box(x,y,.23,w,h,.1,tint,0,0,1)
 p.box(x,y,.3,.055,h,.08,trim)
 p.box(x,y-h*.5,.29,w+.32,.11,.27,trim)
 if(arch){
  for(let j=0;j<10;j++){
   const a=j*PI/10,b=a+PI/10,r=w*.5+.05
   p.rod(x+r*cos(a),y+h*.5+r*sin(a),.34,x+r*cos(b),y+h*.5+r*sin(b),.34,.13,trim)
  }
  p.part('cyl',x,y+h*.5,.26,w,.11,w,tint,0,0,1,PI/2)
  p.box(x,y+w*.25,.36,.066,h+w*.5,.09,trim)
 }
}
function entrance(p,x,w,number){
 p.box(x,1.18,.15,1.55,2.36,.29,iron)
 p.box(x,1.45,.31,1.32,1.65,.1,glass[0])
 p.box(x,2.62,.66,w,.2,1.48,white)
 p.box(x,.08,.61,w,.26,1.18,'#a49787')
 if(number)p.sign(x+1.12,2,.28,.92,.49,number,white,'#3f505b',true)
}
function emblem(p,y,medal){
 const red='#b5232e',gold='#cf9842'
 p.part('cyl',0,y,.33,3.3,.18,3.3,red,0,0,0,PI/2)
 for(let i=0;i<5;i++){
  const a=i*2*PI/5
  p.box(.59*sin(a),y+.59*cos(a),.48,.68,1.83,.13,gold,0,-a)
 }
 p.part('cyl',0,y,.57,1.3,.18,1.3,medal?red:gold,0,0,0,PI/2)
 if(medal)for(let i=0;i<10;i++){
  const a=i*PI/5
  p.box(1.33*sin(a),y+1.33*cos(a),.51,.28,.86,.15,gold,0,-a)
 }
}
function relief(p,h,w){
 const tone='#a48159',chalk='#e4d7c1'
 p.box(0,h*.5,.15,w,h,.25,'#c9b99f')
 for(let j=-4;j<=4;j++){
  const x=w*j*.09
  p.box(x,h*.62,.29,.17,h*.62,.07,tone)
  p.box(x,h*.47,.34,.43,h*.38,.07,chalk)
 }
 for(let j=0;j<12;j++){
  const a=j*PI/6
  p.box(3.2*sin(a),h*.52+3.2*cos(a),.38,.38,1.65,.14,tone,0,-a)
 }
 p.part('cyl',0,h*.52,.44,4.71,.24,4.71,chalk,0,0,0,PI/2)
 p.part('cyl',0,h*.52,.57,3.94,.23,3.94,tone,0,0,0,PI/2)
 for(let i=-2;i<=2;i++)p.box(.32*i,h*.52-.6,.83,.19,1.23,.14,chalk,0,i*.16)
 p.box(0,h*.52+.21,.83,2.35,.29,.17,chalk)
 p.box(0,h*.52+.65,.8,1.97,.19,.17,chalk)
}
function lodge(p,style,w,h){
 const villa=style==='villa',rai=style==='raigond'
 const roof=villa?'#365844':rai?'#652e35':'#443d51'
 const trim=villa?cream:'#ead8bc'
 const count=villa?7:rai?5:3,pitch=w/count
 const step=h/(rai?4:3)
 if(!villa&&!rai){
  p.box(0,h*.53,.61,w*.46,h*1.06,1.25,trim)
  for(const s of [-1,1]){
   p.box(s*w*.125,h+.42,.66,w*.32,.34,1.83,roof,0,-s*.48)
   p.box(s*w*.23,h*.51,1.26,.22,h*1.05,.23,cream)
  }
 }
 p.box(0,.77,.12,w,1.54,.3,rai?'#bc905d':'#ad967c')
 p.box(0,h-.3,.2,w+.32,.44,.47,trim)
 for(let j=0;j<count;j++){
  const x=(j+.5-count/2)*pitch
  const middle=j===(count-1)/2
  for(let k=0;k<(rai?3:2);k++){
   const y=(k+.55)*step
   if(middle&&k===0)continue
   window(p,x,y,pitch*.57,step*.52,glass[(k+j)%4],trim,k===1)
   if(rai&&middle&&k>0){
    p.box(x,k*step+.15,.78,pitch+.12,.28,1.55,cream)
    for(let m=-5;m<=5;m++)p.box(x+m*pitch/11,k*step+.58,1.49,.045,.98,.06,iron)
    p.box(x,k*step+1.06,1.49,pitch,.1,.08,iron)
   }
  }
  if(!middle){
   p.box(x,h-step*.5,.13,pitch+.12,step+.1,.21,roof)
   window(p,x,h-step*.55,pitch*.48,step*.49,glass[1],trim)
   for(const side of [-1,1])p.box(x+side*pitch*.22,h-.84,.57,pitch*.63,.23,1.6,roof,0,-side*.82)
  }
 }
 for(const x of [-pitch*.56,pitch*.56]){
  p.box(x,h*.5,.2,.38,h,.61,trim)
  p.box(x,h-.24,.28,.58,.48,.77,white)
 }
 p.box(0,h-step*.5,.22,pitch*1.1,step+.5,.42,trim)
 window(p,0,h-step*.6,pitch*.56,step*.55,glass[0],white,true)
 if(rai){
  for(const s of [-1,1])p.box(s*pitch*.31,h+.22,.35,pitch*.75,.35,1.53,trim,0,-s*.56)
  p.box(0,h+.03,.14,pitch*.49,.41,.33,white)
  p.sign(0,h+.73,.55,4.25,.59,'РАЙГОНД','#3d665a',cream,true)
 }
 if(!villa)entrance(p,0,pitch,'')
 if(!villa)p.box(0,2.83,1,pitch+1.6,.27,2.1,rai?'#3f6959':brown)
 if(!villa)p.sign(0,2.88,2.08,pitch+1.4,.63,rai?'РАЙГОНД':'ФАВОРИТ',white,rai?'#426957':'#896444',true)
 if(villa){
  const tower=p.frame(-w*.19,0,1.47)
  for(const [x,y,r] of [[-w*.35,2.34,1.5],[-w*.19,2.36,1.12]]){
   p.part('cyl',x,y,.39,2*r+.32,.25,2*r+.32,cream,0,0,0,PI/2)
   p.part('cyl',x,y,.56,2*r,.22,2*r,glass[0],0,0,0,PI/2)
   for(let j=-2;j<=2;j++)p.box(x+j*.35,y,.72,.08,r*1.6,.1,cream)
  }
  tower.cyl(0,h*.56,0,5.2,h*1.12,'#e5a520')
  for(const v of [1,3.15,6.6,h+.32])tower.cyl(0,v,0,5.55,.31,white)
  tower.part('spire',0,h+3.31,0,6.6,5.6,6.6,'#365947')
  tower.cyl(0,h+6.35,0,.11,.67,iron)
  for(let j=-1;j<=1;j++)window(tower.frame(0,0,0,j*.65),0,5.2,1.02,2.33,glass[1],cream,true)
  for(let j=-3;j<=3;j++){
   const side=tower.frame(0,0,0,j*PI/7)
   side.box(0,h-.62,2.63,1.18,1.02,.17,glass[0])
   side.box(.55,h-.68,2.68,.13,1.41,.25,cream)
  }
  const bay=p.frame(w*.1,0,.8)
  bay.box(0,h*.49,.12,4.17,h,.8,'#dc9f2f')
  for(const x of [-1.9,1.9])bay.box(x,h*.56,.5,.25,h*.97,.31,cream)
  for(const y of [2.5,5.78,8.95])window(bay.frame(0,0,.5),0,y,1.92,2,glass[0],cream,true)
  bay.part('pyr',0,h+.7,0,5.1,2.06,3.82,roof)
 }
}
// The twelve-storey block has projecting, paired loggias and a patterned
// concrete screen on the stairwell. The end walls follow the stepped outline.
function pobedyTower(p,front,h,w,number){
 const concrete='#e8e6df',frame='#42464a',step=h/12
 p.box(0,1.7,.1,w,3.4,.26,'#34393d')
 p.box(0,h-.12,.17,w,.25,.4,concrete)
 if(w<5)return
 const screen=front&&w>10
 const left=screen?-w*.5+1.5:-w*.5
 if(screen){
  p.box(left,.5*h,.29,2.75,h,.42,frame)
  for(let i=0;i<36;i++){
   const y=(i+.5)*h/36
   for(const s of [-1,1]){
    const x=left+s*.58
    p.box(x,y,.56,.17,h/36+.08,.17,concrete)
    p.box(x+(i%2?s:-s)*.3,y,.56,.76,.19,.17,concrete)
   }
  }
 }
 const free=w-(screen?3:0),count=max(1,round(free/3.3)),pitch=free/count
 for(let i=0;i<count;i++){
  const x=w*.5-(i+.5)*pitch
  for(let f=1;f<12;f++){
   const y=(f+.5)*step
   if(i%3!==2&&w>9){
    const offset=f%2?.83:.63
    p.box(x,y,offset,pitch+.06,step-.24,.18,concrete)
    p.box(x,y-.94,offset+.08,pitch+.02,.25,.16,frame)
    p.box(x,y+.16,offset+.12,pitch-.35,1.4,.14,glass[(f+i)%4])
    for(const s of [-1,0,1])p.box(x+s*pitch*.22,y+.16,offset+.22,.065,1.4,.06,white)
    p.box(x,y-step*.5+.06,.41,pitch+.04,.18,.97,frame)
   }else window(p,x,y,min(1.7,pitch*.68),1.57,glass[(i+f)%4])
  }
 }
 if(front)entrance(p,w*.1,3.1,number)
}

function modernHome(p,style,front,h,w,levels,number){
 const step=h/levels,pechorin=style==='pechorin',club=style==='club'
 const count=max(1,round(w/(pechorin?2.5:3.4))),pitch=w/count
 const stone=pechorin?'#62676a':club?'#9c8065':'#997f68'
 const metal=pechorin?'#263847':'#524e4b'
 p.box(0,step*.49,.09,w,step,.18,stone)
 p.box(0,step,.17,w+.2,.22,.47,white)
 p.box(0,h,.12,w+.18,.28,.54,pechorin?'#c8ac75':stone)
 if(w<2.7)return
 const door=front?Math.floor(count/2):-1
 for(let i=0;i<count;i++){
  const x=(i+.5-count/2)*pitch
  if(door===i)entrance(p,x,min(2.75,pitch),number)
  else window(p,x,step*.52,pitch*.71,step*.65,glass[i%4],metal)
  if(pechorin){
   p.box(x,(h+step)/2,.13,pitch*.79,h-step,.22,metal)
   if(i%4===0)p.box(x-pitch*.49,(h+step)/2,.2,.14,h-step,.36,'#935f4d')
  }
  for(let f=1;f<levels;f++){
   const y=(f+.53)*step
   window(p,x,y,pitch*(pechorin?.63:.59),step*.58,glass[(f+i)%4],pechorin?metal:white)
   if(pechorin){
    p.box(x,y-step*.5+.36,.28,pitch*.7,.81,.19,'#d2d4d3')
    p.box(x,y-step*.5+.37,.39,pitch*.46,.35,.13,'#aaaeb1')
   }
   if(i%3===1&&(!pechorin||f>=levels-2)){
    const rail=pechorin?'#708996':metal
    p.box(x,y-step*.5+.09,.74,pitch*.95,.2,1.36,stone)
    p.box(x,y-step*.5+.65,1.4,pitch*.94,.97,.09,rail)
    p.box(x,y-step*.5+1.14,1.43,pitch*.98,.078,.13,white)
    for(const s of [-1,1])p.box(x+s*pitch*.46,y-step*.5+.67,.81,.09,1.06,1.25,metal)
   }
  }
 }
}

function profile(p,style,edge,front,h,w,levels,doors,number){
 if(style==='school'){
  const step=h/levels,count=max(1,round(w/3.2)),pitch=w/count
  p.box(0,.4,.16,w,.82,.35,'#827166')
  p.box(0,h,.16,w+.42,.32,.57,'#f3e9da')
  for(let j=0;j<count;j++){
   const x=(j+.5-count/2)*pitch
   for(let f=0;f<levels;f++){
    if(front&&!f&&j===Math.floor(count/2))continue
    window(p,x,(f+.54)*step,min(2.05,pitch*.74),step*.54,glass[(f+j)%4])
   }
  }
  if(front){
   entrance(p,0,3.6,number)
   p.sign(0,2.98,.4,4.35,.68,'ШКОЛА № 7',white,'#345374')
  }
  return
 }
 if(style==='pobedyTower')return pobedyTower(p,front,h,w,number)
 if(style==='pechorin'||style==='club'||style==='terrace')return modernHome(p,style,front,h,w,levels,number)
 if(style==='shop'){
  p.box(0,.38,.14,w,.77,.26,'#8e7868')
  p.box(0,h-.16,.14,w+.23,.27,.52,'#724d3e')
  entrance(p,-w*.22,2.45,number)
  window(p,w*.19,h*.48,w*.39,1.82,glass[0])
  p.sign(0,h-.56,.35,w*.67,.69,'ПРОДУКТЫ',white,'#48694b')
  return
 }
 const step=h/levels
 if(style==='historic'&&front){
  p.box(0,h*.55,.45,4.1,h*1.09,.9,cream)
  p.box(0,h*.65,.96,1.64,h*.5,.21,glass[0])
  for(const x of [-.4,0,.4])p.box(x,h*.65,1.09,.09,h*.51,.1,white)
  p.box(0,h+.08,.54,4.95,.26,1.35,brown)
  for(const s of [-1,1])p.box(s*1.19,h+.73,.53,2.79,.25,1.42,brown,0,-s*.41)
  entrance(p.frame(0,0,.96),0,3.1,number)
 }
 if(['favorit','raigond','villa'].includes(style)&&front){
  lodge(p,style,w,h)
  return
 }
 if(style==='mural'&&w<16){
  relief(p,h,w)
  return
 }
 if((style==='medallion'&&edge===0||style==='star'&&edge===12)&&w<17){
  for(const x of [-.35,-.12,.12,.35])for(let k=0;k<levels;k++){
   window(p,w*x,(k+.52)*step,1.36,1.66,glass[0])
  }
  emblem(p,h*.62,style==='medallion')
  p.box(0,h-.14,.1,w,.34,.35,white)
  return
 }
 const single=style==='house'||style==='low'||style==='park'
 const n=max(1,round(w/(single?3.15:3.7))),pitch=w/n
 const ribbon=style==='ribbon'||style==='mural'
 const tower=style==='tower'
 const section=style==='panel'||style==='pharmacy'||style==='medallion'||style==='star'
 const shop=style==='pharmacy'&&front
 const color=style==='brick'?'#beaa90':'#d9d6ca'
 p.box(0,h-.14,.12,w+.06,.31,.34,white)
 p.box(0,.24,.09,w,.88,.24,'#9e907c')
 if(w<2.3)return
 if(!single)for(let j=1;j<levels;j++)p.box(0,j*step,.12,w,.15,.21,color)
 const doorCount=front?min(max(1,doors),max(1,round(n/3))):0
 const stair=new Set()
 for(let j=0;j<doorCount;j++)stair.add(min(n-1,Math.floor((j+.5)*n/doorCount)))
 for(let j=0;j<n;j++){
  const x=(j+.5-n/2)*pitch
  if(style==='historic'&&front&&Math.abs(x)<2.3)continue
  const isStair=stair.has(j)&&!shop
  const balcony=!single&&!isStair&&w>10&&(ribbon||tower||section&&j%3!==0||style==='brick'&&j%3===1)
  if(isStair)entrance(p,x,min(2.8,pitch),j===stair.values().next().value?number:'')
  if(tower&&j===Math.floor(n/2)){
   p.box(x,h*.5,.29,pitch*.63,h,.36,iron)
   for(let k=-3;k<=3;k++)p.box(x+k*pitch*.092,h*.5,.54,.105,h,.09,white)
  }
  for(let k=0;k<levels;k++){
   const y=k*step
   if(!k&&isStair||tower&&j===Math.floor(n/2))continue
   const tint=glass[(k+j+edge)%4]
   if(!k&&shop){
    p.box(x,.95,.27,pitch-.1,1.99,.32,glass[1],0,0,1)
    p.box(x,2.22,.45,pitch,.5,.21,'#254d89')
    if(j>=n-3)p.sign(x,2.22,.58,3.1,.46,'АПТЕКА',white,'#254d89',true)
   }else if(k&&balcony){
    const color=(k+j)%5===1?'#93705a':white
    p.box(x,y+.13,.43,pitch+.03,.22,.87,white)
    p.box(x,y+.59,.82,pitch-.06,.91,.16,color)
    p.box(x,y+1.97,.85,pitch-.11,1.76,.13,tint,0,0,1)
    for(let i=-1;i<=1;i++)p.box(x+i*pitch*.25,y+1.96,.94,.055,1.85,.1,color)
   }else {
    const width=min(pitch*.67,isStair?1.2:2.14)
    window(p,x,y+step*.56,width,step*(isStair?.32:.5),tint,single?cream:white)
   }
  }
 }
 if(style==='caesar'&&front){
  p.box(0,2.33,.8,w,.33,1.67,'#573e2f')
  p.sign(0,3.02,1.69,7.6,.91,'ЮЛИЙ ЦЕЗАРЬ',cream,'#674535',true)
 }
}
export function districtTreeClear(x,z){
 // Оставить просветы перед входами между рядами деревьев.
 return x>1400&&x<1427&&z>15&&z<33||x>768&&x<798&&z>-192&&z< -174
}
// Voikova 39. Recessed concrete floors and the open central frame are
// based on the municipal photograph, with an estimated stepped profile.
export function belayaVezha(art,row,base){
 const ring=row[5]
 const concrete='#a29d93',shadow='#383a38',rust='#764b34'
 art.level('public',1600)
 art.identify(row[4])
 function wing(a,b,depth,low,high){
  const x=ring[a*2],z=ring[a*2+1],u=ring[b*2],v=ring[b*2+1]
  const width=hypot(u-x,v-z),angle=atan2(v-z,u-x)+PI
  const p=art.place((x+u)/2,base,(z+v)/2,angle)
  const count=Math.ceil(width/4.3),pitch=width/count
  for(let j=0;j<count;j++){
   const t=(j+.5)/count,pos=(t-.5)*width
   const floors=Math.round(low+(high-low)*t)
   for(let k=0;k<floors;k++){
    const y=k*3.18
    p.box(pos,y+1.58,-depth/2,pitch+.01,3.18,depth-.68,shadow)
    if(!k)p.box(pos,-4,-depth/2,pitch+.01,8,depth-.11,'#817c75')
    p.box(pos,y+3.03,-depth/2,pitch+.08,.34,depth+.26,concrete)
    p.box(pos,y+2.62,.03,pitch+.04,.56,.25,concrete)
    p.box(pos-pitch/2,y+1.47,.02,.46,2.94,.42,concrete)
    p.box(pos,y+.28,-depth+.01,pitch+.02,.4,.28,concrete)
   }
   p.box(pos,floors*3.18+.46,-depth/2,pitch,.96,depth+.25,'#86847e')
  }
 }
 wing(0,1,10.4,10,4)
 wing(10,11,11,4,10)
 wing(11,0,10,10,10)
 const framework=art.place(1609,base,-497,.43)
 for(let i=0;i<=6;i++){
  const x=(i-3)*4.6
  for(const z of [-7,0,7])framework.box(x,11,z,.46,30,.46,rust)
  for(let k=1;k<=8;k++)framework.box(x,3.18*k,0,.34,.39,14.3,rust)
 }
 for(let k=1;k<=8;k++)for(const z of [-7,0,7])framework.box(0,3.18*k,z,28,.33,.42,rust)
 art.identify(null)
}

function neighborhoodFront(p,w,h,levels,number,seed,unknown){
 const count=Math.max(1,Math.round(w/(unknown?5.2:3.1))),bay=w/count
 const step=h/levels
 const trim=seed%3===0?'#c9b797':white
 const door=seed%2===0?0:count-1
 p.box(0,.28,.07,w,.56,.16,'#8f8173')
 p.box(0,h-.13,.13,w+.17,.22,.33,trim)
 for(let i=0;i<count;i++){
  const x=(i+.5-count/2)*bay
  for(let floor=0;floor<levels;floor++){
   if(!unknown&&i===door&&floor===0){
    entrance(p,x,Math.min(bay,2.35),number)
    continue
   }
   const y=floor*step+step*.5+.09
   if(unknown){
    p.box(x,y,.1,Math.min(2.4,bay*.62),Math.min(1.3,step*.42),.14,glass[(seed+i+floor)%glass.length])
    p.box(x,y-.66,.16,Math.min(2.6,bay*.67),.12,.22,trim)
    continue
   }
   const width=Math.min(1.7,bay*.61),height=Math.min(1.57,step*.54)
   window(p,x,y,width,height,glass[(seed+i+floor)%glass.length],trim)
  }
 }
}

export function districtFront(art,row,id,base,top){
 const {edge,style,doors,unknown}=districtStyles.get(id)
 const [kind,,levels,,name,ring]=row
 const faces=new Set()
 let area=0
 for(let j=0;j<ring.length-2;j+=2)area+=ring[j]*ring[j+3]-ring[j+1]*ring[j+2]
 art.level(kind,style==='house'||style==='low'||style==='neighborhood'?380:890)
 art.identify(name)
 for(let j=0;j<ring.length-2;j+=2){
  const [x,z,u,v]=ring.slice(j,j+4),width=hypot(u-x,v-z)
  if(width<1.4)continue
  const face=j/2
  const p=art.place((x+u)/2,base,(z+v)/2,atan2(v-z,u-x)+(area>0?PI:0))
  if(id===173&&face===edge){
   const depth=hypot(ring[2]-ring[0],ring[3]-ring[1])
   p.part('pyr',0,top-base+1.19,-depth*.5,width+.52,2.57,depth+.58,'#36588a')
  }
  const main=face===edge
  if(id===2474&&main){
   // После ремонта 2026 года нижняя полоса фасада темнее верхней.
   p.box(0,(top-base)/2,.03,width,top-base,.08,'#f1ead6')
   p.box(0,1.66,.08,width,3.32,.1,'#c69d76')
   p.box(0,top-base+.11,.13,width+.12,.27,.39,'#494340')
   p.rod(-width/2,3.51,.25,width/2,3.51,.25,.086,'#c79839')
   for(let i=0;i<4;i++){
    const x=(i-1.5)*width/4
    p.box(x,2.73,.78,2.75,.14,1.53,'#3f4040')
    p.box(x,1.28,.35,1.56,2.49,.09,'#595b5c')
    p.box(x,1.19,.44,.055,2.32,.06,'#c7c1b2')
    p.box(x+1.41,1.7,.31,.09,3.52,.13,'#3b322c')
   }
  }
  if(style==='neighborhood'){
   if(main){
    const number=name.match(/(?:^| )([0-9]+[А-Яа-яЁё]?(?:\/[0-9]+)?)$/)?.[1]??''
    neighborhoodFront(p,width,top-base,levels,number,id,unknown)
    faces.add(face)
   }
   continue
  }
  // На боковых стенах сохраняем штатную текстуру карты, кроме торцов с рельефами.
  const end=style==='mural'&&width<16||style==='medallion'&&face===0||style==='star'&&face===12
  if(!main&&!end&&!['favorit','raigond','villa','historic','tower','club','pechorin','terrace','pobedyTower','school'].includes(style))continue
  if(!main&&width<3)continue
  const number=main&&/\d/.test(name)?name.split(' ').at(-1):''
  profile(p,style,face,main,top-base,width,levels,doors,number)
  faces.add(face)
 }
 art.identify(null)
 return faces
}
