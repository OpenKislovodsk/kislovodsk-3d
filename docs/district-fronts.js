import {streetHouses} from './district-houses.js?v=2'

const {PI,atan2,hypot,sin,cos,round,max,min}=Math
const cream='#f1e6ce',white='#e9e6db',brown='#594737',iron='#41484a'
const glass=['#435967','#5b7178','#394c58','#667983']
const colors={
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
  districtStyles.set(id,{edge,floors,doors,style,wall,roof,flat:!['house','low','park','historic','villa','favorit','raigond','brick'].includes(style)})
 }
}
const names={
 1618:'улица Клары Цеткин 28',1666:'улица Клары Цеткин 33',
 15588:'Парковая улица 1А, корпус 2',2816:'Дача Твалчрелидзе',
 1529:'Пансионат «Фаворит»',1577:'Отель «Райгонд»',1523:'Ресторанный комплекс «Юлий Цезарь»'
}
export {names as districtNames}
const views={
 'Мемориал «Солдатам Родины»':[27,PI-.46,.21,6],
 [names[1529]]:[38,-2.71,.48,11],
 [names[1577]]:[51,-.69,.33,15],
 [names[2816]]:[39,-.49,.45,17],
 [names[1523]]:[48,2.87,.36,5]
}
const pins=[
 ['Мемориал «Солдатам Родины»',-1124,-1541,'sight','Никто не забыт, ничто не забыто','Вечный огонь Воинская слава проезд Цандера памятник воинам мемориальный парк'],
 [names[1529],1414,10,'hotel','Пансионат "Фаворит"','проспект Ленина 36 гостиница'],
 [names[1577],964,-188,'hotel','Отель "Райгонд"','Вилла Райгонд проспект Ленина 19'],
 [names[1523],949,-93,'food','Ресторанный комплекс "Юлий Цезарь"','Ресторан Юлий Цезарь'],
 [names[2816],784,-196,'sight','Усадьба Кшесинской','Усадьба А И Твалчрелидзе Дача Кшесинской улица Софьи Перовской 6'],
 ['Дружба-Ростов',733,-489,'hotel','Дружба-Ростов','Санаторий Дружба Ростов'],
 ['Церковь святителя Луки',1494,14,'sight','Церковь святителя Луки','Храм святого Луки Войно Ясенецкого проспект Ленина 38']

]
export function prepareDistrict(buildings,places,flat=false){
 // Проезд у дома 10 на Жуковского проходит через смежную секцию без адреса.
 if(flat)buildings[1655][0]=15.9
 else buildings[1655].splice(1,2,15.9,5)
 for(const [id,{floors,style}] of districtStyles){
  const row=buildings[id]
  if(floors){
   const h=style==='villa'?10.8:style==='favorit'?10.25:style==='raigond'?14.5:3*floors+.9
   if(flat)row[0]=h
   else row.splice(0,4,style==='villa'?'public':style==='favorit'||style==='raigond'?'hotel':'apart',h,floors,'model')
  }
  if(!flat&&names[id])row[4]=names[id]
  if(flat){
   const a=row.at(-1),name=names[id]
   if(name&&/\d/.test(name)&&!places.some(p=>p[0]===name)){
    const mid=offset=>(Math.min(...a.filter((_,i)=>i%2===offset))+Math.max(...a.filter((_,i)=>i%2===offset)))/2
    places.push([name,mid(0),mid(1),'pin',floors])
   }
  }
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
function profile(p,style,edge,front,h,w,levels,doors,number){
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
export function districtFront(art,row,id,base,top){
 const {edge,style,doors}=districtStyles.get(id)
 const [kind,,levels,,name,ring]=row
 const faces=new Set()
 let area=0
 for(let j=0;j<ring.length-2;j+=2)area+=ring[j]*ring[j+3]-ring[j+1]*ring[j+2]
 art.level(kind,style==='house'||style==='low'?380:890)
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
  // На боковых стенах сохраняем штатную текстуру карты, кроме торцов с рельефами.
  const end=style==='mural'&&width<16||style==='medallion'&&face===0||style==='star'&&face===12
  if(!main&&!end&&!['favorit','raigond','villa','historic','tower'].includes(style))continue
  if(!main&&width<3)continue
  const number=main&&/\d/.test(name)?name.split(' ').at(-1):''
  profile(p,style,face,main,top-base,width,levels,doors,number)
  faces.add(face)
 }
 art.identify(null)
 return faces
}
