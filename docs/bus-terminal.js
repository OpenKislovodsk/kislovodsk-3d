import {terrainSurface} from './clearance.js?v=2125'
import {yardPaving} from './yard-paving.js?v=1'

export const busTerminal='Автовокзал'
export const busTerminalAlias='Автовокзал Кисловодск'
export const terminalView=[970,-5239,119,.63,.55]
export const terminalBuilding=2783

const angle=Math.atan2(-24,31), co=Math.cos(angle), si=Math.sin(angle)
const point=(u,v)=>[975.5+co*u-si*v,-5257+si*u+co*v]
const bays=[-61,-55,-49,-43,-37,-31,-25]
const seats=[[-56,-11.4],[-45,-11.4],[-33,-11.4],[-12,2.1],[13,2.2]]
const routes=[
 {width:3.6,spacing:5.2,points:[[-61,-11.5],[-26,-11.5],[-22,-8],[-22,2.7],[-17,4.7],[1,4.7]]},
 {width:3,spacing:5.4,points:[[0,4.2],[13,4.2],[19.5,4.4],[22,1.3],[22,-10],[22,-18]]},
 {width:3,spacing:6.8,points:[[-79,15.2],[-58,15.2],[-43,15.2],[-28,15.2]]},
 {width:3,spacing:6.5,points:[[-26,15.2],[-8,15.2],[5,15.2],[19,15.2]]}
]

// The original connected footprint includes the low, open boarding canopy.
// Keep the enclosed terminal and attached halls in the city's collision mesh.
export function prepareTerminal(city){
 const b=city.b[terminalBuilding]
 b[0]='public'
 b[1]=6.8
 b[2]=1
 b[5]=[830,-5285,903,-5343,947,-5287,965,-5302,991,-5269,960,-5245,926,-5290,864,-5242,830,-5285]
}

export function terminalBays(model){
 if(!model)return []
 return bays.filter((_,i)=>i!==2&&i!==5).map(u=>{
  const [x,z]=point(u,-1.6)
  return {x,z,model,yaw:-angle,parked:true,inspection:true}
 })
}

export function terminalWalks(map,ground){
 const paths=routes.map(({width,spacing,points})=>[
  width,'',points.flatMap(([u,v])=>point(u,v)),{terminal:true,spacing,ground:(x,z)=>ground(x,z)+.14}
 ])
 return {...map,p:[...map.p,...paths]}
}

export function drawTerminal(scene,art,height,city){
 const pave=yardPaving(scene,height)
 const at=(u,v)=>{const [x,z]=point(u,v);return art.place(x,height(x,z),z,angle)}
 const hall=city.b[terminalBuilding][5]
 const levels=[]
 for(let i=0;i<hall.length-2;i+=2)levels.push(height(hall[i],hall[i+1]))
 const top=Math.max(levels.reduce((a,b)=>a+b)/levels.length+city.b[terminalBuilding][1],Math.max(...levels)+1)
 const [x,z]=point(0,0), base=height(x,z)
 const front=art.place(x,base,z,angle)
 const h=top-base
 const [metal,tile,plinth,frame,glass]=['#929a9b','#b9ab91','#373935','#745743','#40555c']

 const asphalt=[[-69,-21,-8.9,7.2],[-20.8,21.5,6.3,7.6],[-78,22,11.35,13.4],
  [-73,-48,18.5,23],[-73,-18,23,24.9],[-43,4,18.55,22],
  [14.5,26,17,30],[23.9,56,-8.8,7.6],[21.5,50,7.6,11.35],[22,49,11.35,16.9],[-76,-69,17,25],[-80,-66,-10,6],[-66,-19,-27,-15]]
 const pavement=[[-65,-23,-13.2,-8.9],[-23.4,-20.7,-12.2,5.6],[-20.8,21.5,0,6.3],
  [20.1,23.9,-19,0],[-81,22,13.4,17],[-82,-78,-5,13.4]]
 pave('Автовокзал · посадочный двор и подъезд',point,asphalt,0x8a877e)
 pave('Автовокзал · тротуары и перрон',point,pavement,0xb19b85,.14)
 pave('Автовокзал · обочины и зелёные полосы',point,
  [[-73,-18,25,29],[-17,4,22.5,26],[24,32,-19,-8.8]],0x606948,.078)
 pave('Автовокзал · бортовой камень',point,[[-80,22,13.34,13.48],[-81,22,16.93,17.05],[-20.75,21.5,6.19,6.33]],0xc4bdb0,.153)
 pave('Автовокзал · край посадочного перрона',point,[[-65,-23,-9.1,-8.93]],0xded2b9,.15)
 pave('Автовокзал · линии посадочных мест',point,
  Array.from({length:8},(_,i)=>[-64+i*6-.065,-64+i*6+.065,-8.87,4.3]),0xd7d7c9,.092)
 pave('Автовокзал · гостевые парковочные места',point,
  Array.from({length:9},(_,i)=>[-71+i*2.7,-70.88+i*2.7,18.56,22.4]),0xc5c5b9,.093)

 art.level('public',700)
 art.identify(busTerminal)
 front.box(0,.11,.18,39.15,1.3,.38,plinth)
 front.box(0,1.9,.18,39.15,2.36,.38,tile)
 front.box(0,(3.08+h)/2,.18,39.15,h-3.08,.38,metal)
 front.box(0,h-.13,.21,39.55,.27,.78,'#686e70')
 for(let u=-19.4;u<19.6;u+=.4)front.box(u,(h+3.08)/2,.391,.032,h-3.1,.052,'#777f80')
 for(let y=.82;y<3.03;y+=.39)front.box(0,y,.384,39.15,.025,.026,'#9a907d')
 for(let row=0;row<6;row++)for(let u=-19.2+row%2*.31;u<19.3;u+=.62)
  front.box(u,.99+row*.39,.385,.018,.36,.027,'#a99d88')

 function glazing(left,right,y,ht,n,trim){
  const width=(right-left)/n
  front.box((left+right)/2,y,.457,right-left,ht,.15,trim)
  for(let i=0;i<n;i++)front.box(left+(i+.5)*width,y,.547,width-.14,ht-.16,.049,glass,0,0,2)
 }
 glazing(-18.5,-7.2,3.8,.7,7,'#e0ded1')
 glazing(-15.4,-9.7,1.95,.63,4,'#e0ded1')
 glazing(-1.5,11.9,2.29,3.02,9,frame)
 glazing(-1.5,11.9,4.05,.79,9,frame)
 glazing(13.2,18.5,3.79,.7,4,'#e0ded1')
 glazing(-7,-2.2,1.62,2.28,4,frame)
 for(const u of [-5.23,-3.98])front.box(u,1.54,.59,.063,.38,.055,'#c4c2b7')

 // Entrance steps and shallow arched canopy standing on two steel posts.
 for(let i=0;i<4;i++)front.box(-4.6,.035+i*.073,2.76-i*.48,5.15,.24+i*.146,.51,'#beb5a6')
 for(let i=0;i<9;i++){
  const v=.62+i*.36,y=3.08+.31*Math.sin(Math.PI*i/8)
  const tilt=-.31*Math.PI/2.88*Math.cos(Math.PI*i/8)
  front.box(-4.6,y,v,5.83,.096,.39,'#dfded0',0,0,0,tilt)
 }
 for(const u of [-7.28,-1.92]){
  front.rod(u,.1,3.48,u,3.13,3.48,.074,'#a0a3a0')
  front.rod(u,.86,3.2,u,1.18,.72,.061,'#b8bbba')
  for(const v of [1.22,2.9])front.rod(u,.14,v,u,v<2?1.12:.91,v,.046,'#a0a3a0')
 }

 // Roof joints follow the visible bars of the building. Keep them at
 // the same level as the city's enclosing mesh.
 const roof=art.place(x,top,z,angle)
 const seams='#858c8b'
 for(let u=-17;u<18;u+=4.25)roof.box(u,.035,-20.6,.055,.06,40.15,seams)
 for(let u=-92;u<-6;u+=6.5)roof.box(u,.035,-83,.064,.06,48.1,seams)
 for(const [u,v,l,w] of [[0,-.47,38.7,.18],[8,-41,20.5,.18],[-50,-111,90,.21],[-60,-57,70,.22]])
  roof.box(u,.035,v,l,.11,w,'#747d7d')
 // Двускатная кровля над кассовым залом, торец обращён к привокзальной площади.
 const slope=Math.atan2(2.33,20.5)
 for(const sign of [-1,1]){
  roof.box(0,1.16,-20.5+sign*10.25,39.62,.18,20.72,'#a4abac',0,0,0,sign*slope)
  for(let u=-19;u<20;u+=2.6)roof.box(u,1.27,-20.5+sign*10.25,.045,.065,20.72,seams,0,0,0,sign*slope)
 }
 roof.box(0,2.33,-20.5,39.64,.19,.28,'#646c6e')
 for(let i=0;i<82;i++){
  const v=-.25-i*.5,ht=2.33*(1-Math.abs(v+20.5)/20.5)
  roof.box(19.44,ht/2,v,.28,ht+.04,.51,'#b8bdbc')
 }
 const side=front.frame(19.35,0,-19,-Math.PI/2)
 side.box(0,.12,.17,38.9,1.24,.37,plinth)
 side.box(0,1.92,.17,38.9,2.39,.37,tile)
 side.box(0,(h+3.1)/2,.17,38.9,h-3.1,.37,'#b4b8b6')
 for(let u=-19;u<19;u+=.42)side.box(u,(h+3.1)/2,.37,.028,h-3.1,.047,metal)
 for(let y=.83;y<3.11;y+=.39)side.box(0,y,.37,38.9,.03,.03,'#998c79')
 for(const u of [-12,-8,-4,0,4,8,12]){
  side.box(u,2.76,.38,2.92,.55,.12,'#dad9cc')
  for(const dx of [-.72,.72])side.box(u+dx,2.76,.46,1.32,.39,.07,glass)
 }
 side.box(0,4.17,.4,23,.91,.17,'#e2ded3')
 for(let u=-11;u<=11;u++)side.box(u,4.17,.52,.91,.76,.08,glass)
 for(const u of [-5,5]){
  side.box(u,h+.77,.36,.87,.98,.15,plinth)
  for(let i=0;i<7;i++)side.box(u,h+.41+i*.12,.47,.82,.045,.07,metal)
 }
 side.part('cyl',12,h+.42,.45,.44,.18,.44,plinth,0,0,0,Math.PI/2)
 side.box(10,1.59,.47,1.48,2.82,.19,'#dad9cc')
 side.box(10,1.63,.58,1.23,2.57,.14,glass)
 side.box(10,1.71,.68,.09,2.68,.09,'#dad9cc')
 side.box(-13,3.86,2.06,13,.36,4.27,metal)
 for(const u of [-18,-8])side.box(u,1.9,4,.2,3.8,.26,plinth)

 const tower=at(20.4,1.12)
 for(const u of [-.54,.54])tower.box(u,4.8,0,.2,9.64,.32,'#e1dfda')
 tower.box(0,5.92,.02,1.07,7.14,.2,'#b8b6ae')
 for(const [i,letter] of [...'АВТОВОКЗАЛ'].entries())
  tower.sign(0,9.14-i*.695,.15,.98,.68,letter,'#a92d25','#b8b6ae',true)
 tower.part('cyl',0,2.17,.25,.89,.26,.89,'#dedbd0',0,0,0,Math.PI/2)
 for(let i=0;i<12;i++)tower.box(.34*Math.cos(i*Math.PI/6),2.17+.34*Math.sin(i*Math.PI/6),.4,.06,.04,.03,plinth)
 tower.rod(0,2.17,.43,-.21,2.3,.43,.035,plinth)
 tower.rod(0,2.17,.43,.18,2.42,.43,.026,plinth)
 const canopy=at(-44,-12.5)
 canopy.box(0,4.09,0,42.3,.24,4.5,'#727f85',0,0,0,.045)
 canopy.box(0,3.86,2.27,42.3,.32,.12,'#868e8e')
 canopy.box(0,.53,-1.93,41.8,1.06,.16,'#b9b5a9')
 for(let i=0;i<=7;i++){
  const u=-20+i*5.72
  canopy.box(u,1.98,1.88,.16,3.97,.18,'#444a4a')
  canopy.box(u,1.98,-1.93,.16,3.97,.18,'#444a4a')
 }
 for(const [i,u] of bays.entries())canopy.sign(u+44,3.22,2.14,.88,.42,String(i+1),'#f5f0dd','#34484d',true)
 const booth=at(10.5,25.2)
 booth.box(0,3.89,0,7.77,.24,4.38,'#ad864f')
 booth.box(0,2.08,-2.18,4.2,1.1,.12,'#687a7b')
 for(const [u,v] of seats){
  const [x,z]=point(u,v)
  const bench=art.place(x,terrainSurface(height,x,z)+.19,z,angle)
  bench.seat(0,.515,.025)
  bench.box(0,.46,0,2.3,.10,.49,'#80644e')
  bench.box(0,.73,-.22,2.3,.34,.086,'#80644e')
  for(const x of [-.85,.85])bench.box(x,.21,0,.09,.43,.34,'#444c49')
 }
 art.identify(null)
 art.level('land',700)

 function fence(left,right,v,iron){
  const n=Math.ceil(right-left)
  for(let i=0;i<=n;i++){
   const u=left+(right-left)*i/n
   const post=at(u,v)
   post.box(0,.75,0,i%3===0?.075:.025,1.52,.063,iron)
   if(i<n)for(const y of [.34,1.29])post.box((right-left)/n/2,y,0,(right-left)/n+.027,.046,.049,iron)
  }
 }
 fence(-47,-20,18.2,'#6c5142')
 fence(-15,4,18.2,'#6c5142')
 fence(-17,-8,6.04,'#496358')
 fence(0,13,6.04,'#496358')
 for(const [u,v] of [[-62,5.55],[-47,5.55],[-32,5.55],[18,5.7],[-17,16.7],[10,16.7]])at(u,v).cyl(0,.47,0,.13,.94,'#686d67')

 art.level('trees',700)
 for(const [u,v,size,type] of [[26,-13,8,0],[26,20,6,0],[29,21,7,0],[31,-11,8.4,1],[-75,23,8.5,1],
  [-65,26,7,1],[-55,28,8.8,1],[-42,26,7.8,0],[-28,28,9.8,1],[-17,27,6.3,0]]){
  const tree=at(u,v)
  tree.cyl(0,size*.21,0,size*.042,size*.43,'#64503d')
  if(type){
   tree.part('hedge',0,size*.73,0,size*.64,size*.61,size*.6,'#496337')
   tree.part('hedge',size*.15,size*.69,size*.09,size*.38,size*.49,size*.42,'#57723c')
  }else for(let i=0;i<5;i++){
   const w=size*(.43-i*.071)
   tree.part('spire',0,size*(.35+i*.13),0,w,size*.45,w,i%2?'#36513b':'#425f42')
  }
 }
 art.level('land')
}
