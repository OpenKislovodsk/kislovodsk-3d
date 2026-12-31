import {moscowTime} from './moscow-clock.js?v=21323'
import * as T from './three.module.min.js'
import {terrainSurface} from './clearance.js?v=21310'

const {abs,atan2,cos,hypot,max,min,PI,sin}=Math
const moss='#374c27',ivory='#e4dbc0',iron='#343532'
const bronze='#645448',darkBronze='#423831'
const warmStone=['#d0b795','#c1a684','#d5bf9d','#bfa381','#ceaf8b']
const random=(i,seed=0)=>{const a=sin(i*52.28+seed*29.43)*43758.5453;return a-Math.floor(a)}

function axes(x,z,yaw){
 const c=cos(yaw),s=sin(yaw)
 return (u,w)=>[x+c*u-s*w,z+s*u+c*w]
}

// Надпись из стриженых кустиков. Маска буквы рисуется на холсте, по ней
// расставляются объёмные пучки зелени, поэтому дата меняется без новых деталей.
function topiary(parent,width,height,y,limit){
 const canvas=document.createElement('canvas')
 canvas.width=768;canvas.height=Math.round(768*height/width)
 const shape=canvas.getContext('2d',{willReadFrequently:true})
 const mesh=new T.InstancedMesh(new T.IcosahedronGeometry(.5,0),new T.MeshLambertMaterial({color:'#fff'}),limit)
 mesh.position.set(0,y,0)
 mesh.count=0;mesh.frustumCulled=false
 parent.add(mesh)
 return {canvas,shape,mesh,width,height,limit}
}
const leaves=['#5b7d2f','#6a8e36','#7a9f40','#517129','#8bb04e'].map(c=>new T.Color(c))
const tuft=new T.Object3D()
function plant({canvas,shape,mesh,width:w,height:h,limit},draw){
 const W=canvas.width,H=canvas.height,step=.085
 shape.clearRect(0,0,W,H)
 shape.fillStyle='white';shape.textAlign='center';shape.textBaseline='alphabetic'
 draw(shape,W,H,W/w)
 const mask=shape.getImageData(0,0,W,H).data
 let n=0
 for(let j=0;j*step<h;j++)for(let i=0;i*step<w&&n<limit;i++){
  const a=(i+.5)*step,b=(j+.5)*step
  if(mask[(Math.min(H-1,Math.round(b/h*H))*W+Math.min(W-1,Math.round(a/w*W)))*4+3]<128)continue
  const k=i+211*j,size=.115+.035*random(k,2)
  tuft.position.set(a-w/2+.03*(random(k,3)-.5),h/2-b+.03*(random(k,4)-.5),.1)
  tuft.scale.set(size,size,.24)
  tuft.rotation.set(0,0,random(k,5)*3)
  tuft.updateMatrix()
  mesh.setMatrixAt(n,tuft.matrix)
  mesh.setColorAt(n++,leaves[Math.floor(random(k,7)*leaves.length)])
 }
 mesh.count=n
 mesh.instanceMatrix.needsUpdate=true
 if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true
}

const calendarTilt=.45, bedFront=-6.55, bedBack=7.15
const bedHalf=v=>6.62-.032*(v+6.55)-.24*max(0,v-4.2)**2
const faceCenter=3.38,faceRadius=1.82
const dateCenter=-5.95
const dateRows=[['year',.62,4.6,1.5],['month',-1.32,5.2,1.3],['day',-5.5,1.9,1.15]]
const arcCenter=2.2

function calendarPanel(scene,base,x,z,a){
 const slope=new T.Group()
 slope.position.set(x,base,z)
 slope.rotation.set(calendarTilt-PI/2,-a,0,'YXZ')
 scene.add(slope)
 const soil=new T.Shape()
 soil.moveTo(-bedHalf(bedFront),bedFront)
 soil.lineTo(bedHalf(bedFront),bedFront)
 for(let i=1;i<=36;i++){
  const d=bedFront+(bedBack-bedFront)*i/36
  soil.lineTo(bedHalf(d),d)
 }
 for(let i=1;i<=14;i++){
  const u=bedHalf(bedBack)*(1-i/7)
  soil.lineTo(u,bedBack+.33*(1-(u/bedHalf(bedBack))**2))
 }
 for(let i=35;i>=0;i--){
  const d=bedFront+(bedBack-bedFront)*i/36
  soil.lineTo(-bedHalf(d),d)
 }
 const panel=new T.Mesh(new T.ShapeGeometry(soil),new T.MeshStandardMaterial({color:'#b08a70',roughness:1}))
 slope.add(panel)
 const dialCore=new T.Mesh(new T.CircleGeometry(faceRadius-.17,80),
  new T.MeshStandardMaterial({color:'#453d32',roughness:1}))
 dialCore.position.set(0,faceCenter,.037)
 slope.add(dialCore)
 const edging=new T.Mesh(new T.RingGeometry(faceRadius-.23,faceRadius+.08,80),
  new T.MeshStandardMaterial({color:'#738640',roughness:.95}))
 edging.position.set(0,faceCenter,.051)
 slope.add(edging)
 const marks=new T.InstancedMesh(new T.BoxGeometry(.099,.247,.028),new T.MeshStandardMaterial({color:'#c9d2ad'}),12)
 const peg=new T.Object3D()
 for(let i=0;i<12;i++){
  const angle=i*PI/6,r=faceRadius-.36
  peg.position.set(r*sin(angle),faceCenter+r*cos(angle),.065)
  peg.rotation.z=-angle
  peg.updateMatrix()
  marks.setMatrixAt(i,peg.matrix)
 }
 slope.add(marks)
 // Название города стоит по дуге над циферблатом.
 const heading=topiary(slope,11.6,4.4,5.2,2600)
 plant(heading,(g,W,H,k)=>{
  g.font='900 '+Math.round(1.3*k)+'px Arial Black, Arial, sans-serif'
  const text=[...'КИСЛОВОДСК']
  text.forEach((letter,i)=>{
   const angle=(i-(text.length-1)/2)*.262
   g.save()
   g.translate(W/2+3.84*k*sin(angle),H/2+(5.2-arcCenter)*k-3.84*k*cos(angle))
   g.rotate(angle)
   g.fillText(letter,0,0)
   g.restore()
  })
 })
 const dates=dateRows.map(([part,y,w,h])=>[part,topiary(slope,w,h,y,1300)])
 const handMat=new T.MeshStandardMaterial({color:'#eaede8',roughness:.59})
 function hand(length,width,h){
  const root=new T.Group()
  const shape=new T.Shape()
  shape.moveTo(-width*.4,-.27)
  shape.lineTo(width*.4,-.27)
  shape.lineTo(width/2,length*.71)
  shape.lineTo(0,length)
  shape.lineTo(-width/2,length*.71)
  shape.closePath()
  const blade=new T.Mesh(new T.ShapeGeometry(shape),handMat)
  root.position.set(0,faceCenter,h)
  root.add(blade)
  slope.add(root)
  return root
 }
 const hour=hand(1.13,.133,.15),minute=hand(1.55,.093,.18)
 const hub=new T.Mesh(new T.SphereGeometry(.105,14,8),handMat)
 hub.position.set(0,faceCenter,.181);hub.scale.z=.41
 slope.add(hub)
 let previousDate=''
 return parts=>{
  hour.rotation.z=-parts.hourAngle
  minute.rotation.z=-parts.minuteAngle
  const display=parts.day+parts.month+parts.year
  if(display!==previousDate){
   for(const [part,p] of dates)plant(p,(g,W,H,k)=>{
    g.font='900 '+Math.round(p.height*1.02*k)+'px Arial, sans-serif'
    g.fillText(parts[part],W/2,H*.86,W*.96)
   })
   previousDate=display
  }
 }
}

export function flowerCalendar(studio,height,scene,name){
 const x=-114.8,z=351.9,a=1.255,tilt=calendarTilt,toWorld=axes(x,z,a)
 const front=toWorld(0,-bedFront*cos(tilt))
 const base=terrainSurface(height,...front)-bedFront*sin(tilt)+.065
 const p=studio.place(x,base,z,a)
 const greens=['#506432','#617440','#697b3c','#839250','#435c31']
 const blossoms=['#9e354b','#b94563','#d4677d','#d98e9e','#e4dfc5','#f1eacb','#af6490']
 studio.identify(name)
 studio.level('land',760)
 const onSlope=(v,u=0)=>{
  const w=-v*cos(tilt),y=v*sin(tilt)
  const [px,pz]=toWorld(u,w)
  return [w,y,terrainSurface(height,px,pz)-base]
 }
 // Low shaped bank with soft low hedges around both sides of the formal parterre.
 for(let i=0;i<40;i++){
  const v=bedFront+.17+i*.344,w=bedHalf(v)
  const [d,y,ground]=onSlope(v)
  const fill=max(.18,y-ground+.22)
  p.box(0,y-fill/2-.13,d,w*2,fill,.331,'#6d6549')
  for(const side of [-1,1]){
   p.part('hedge',side*w,y+.15,d,.68,.46,.51,greens[i%4])
  }
 }
 const lime=['#8fae3c','#a3bf4a','#7f9f38'],bed=['#4f6b34','#5c7a3b','#456030']
 const flowers={
  white:['#f4f1e4','#fbf9f0','#e9e6d2'],pink:['#a8416b','#c0567f','#8c3560','#d68aa6'],red:['#c02f2c','#d5443a','#a92a2c'],
 }
 // Рисунок партера: лаймовые бордюры, белые, розовые и красные ленты, между ними дорожки.
 const pattern=(u,v)=>{
  const side=abs(u),w=bedHalf(v),dial=hypot(u,v-faceCenter),arc=hypot(u,v-arcCenter)
  if(dial<1.84)return null
  if(dial<2.14)return 'lime'
  if(v>2.9){
   if(arc>3.2&&arc<3.55)return 'red'
   if(arc>=3.55&&arc<5.02)return null
   if(arc>=5.02&&arc<5.36)return 'red'
   return arc>=5.6?'lawn':null
  }
  if(side>3.7)return side<4.05?'lime':side<4.55?'white':side<5.3?'pink':side<5.65?'white':side<w-.3?'lime':null
  if(side<2.55&&v>1.5&&v<2)return 'white'
  if(side<2.75&&v>-.52&&v<-.18)return 'lime'
  if(side<3&&v>-4.35&&v<-2.2)return v>-2.5||v<-4.05||side>2.7?'lime':'white'
  if(v<-4.35&&side>1.75&&side<3.2)return side<2.05?'lime':'white'
  return null
 }
 const cell=.31
 for(let j=0;j<45;j++)for(let i=-22;i<=22;i++){
  const v=bedFront+.14+j*cell,u=i*cell,k=i+22+45*j
  if(abs(u)>bedHalf(v)-.3)continue
  const kind=pattern(u,v)
  if(!kind)continue
  const [d,y]=onSlope(v),plain=kind==='lime'||kind==='lawn'
  const set=kind==='lime'?lime:bed
  p.part('hedge',u,y+(kind==='lime'?.13:.07),d,.36,kind==='lime'?.4:.22,.36,set[Math.floor(random(k,4)*set.length)])
  if(plain)continue
  for(let n=0;n<3;n++){
   const a0=n*PI*2/3+random(k,9)*PI,colors=flowers[kind]
   p.part('orb',u+.1*cos(a0),y+.21+.07*random(k,7+n),d+.1*sin(a0),.17,.11,.17,colors[Math.floor(random(k,11+n)*colors.length)])
  }
 }
 // A crescent of small clipped shrubs encloses the separate day at the foot.
 for(let i=0;i<=27;i++){
  const angle=i*PI/27,u=1.58*cos(angle),v=dateCenter+1.39*sin(angle)
  const [d,y]=onSlope(v,u)
  p.part('hedge',u,y+.10,d,.43,.31,.39,'#6b8748')
 }
 const zEdge=-bedFront*cos(tilt)+.18
 const fence=p.frame(0,bedFront*sin(tilt),zEdge)
 fence.box(0,.025,0,13.14,.15,.29,'#b09a80')
 for(let i=-16;i<=16;i++){
  const u=i*.379
  const mid=abs(i)%8===0
  fence.cyl(u,mid?.43:.151,0,mid?.080:.039,mid?.85:.30,'#3d3d35')
  if(mid)fence.part('orb',u,.88,0,.123,.121,.122,'#2f352a')
  if(mid||i===16)continue
  const r=.145
  for(let k=0;k<7;k++){
   const t=k*PI/4,t1=(k+1)*PI/4
   fence.rod(u+.187+r*cos(t),.155+r*sin(t),0,u+.187+r*cos(t1),.155+r*sin(t1),0,.022,iron)
  }
 }
 for(const u of [-3.03,3.03])for(const s of [-1,1])for(let i=0;i<16;i++){
  const a0=i*.34,a1=(i+1)*.34,r=.32-i*.016
  const [x0,x1]=[u+s*(.26+r*cos(a0)),u+s*(.26+(r-.016)*cos(a1))]
  fence.rod(x0,.58+r*sin(a0),.009,x1,.58+(r-.016)*sin(a1),.009,.041,iron)
 }
 fence.box(0,.082,0,13.11,.04,.053,iron)
 studio.level('trees',700)
 // Плотная стриженая изгородь с трёх сторон, за ней деревья парка.
 const wall=['#2f4d2b','#365730','#2a4527']
 const clipped=(u,v,k)=>{
  const [px,pz]=toWorld(u,-v*cos(tilt)),ground=terrainSurface(height,px,pz)-base
  const y=max(ground,v*sin(tilt))
  p.box(u,y+.42,-v*cos(tilt),1.1,1.55,.86,wall[k%3])
  // Ниже изгороди склон насыпи, он расходится к земле травяными уступами.
  const drop=y-.3-ground
  if(drop>.2)for(let n=0;n<4;n++){
   const out=(3-n)*.3*Math.min(1,drop/2),back=v>bedBack
   p.box(u+(back?0:Math.sign(u)*out/2),ground-.2+(n+.5)*(drop+.2)/4,-v*cos(tilt)-(back?out/2:0),1.1+(back?0:out),(drop+.2)/4+.02,.86+(back?out:0),['#41602f','#476833','#4d6f37','#426030'][n])
  }
  for(let n=0;n<2;n++)p.part('hedge',u+.24*(2*n-1),y+1.22,-v*cos(tilt)+.2*(random(k,n)-.5),.92,.62,.94,wall[(k+n)%3])
 }
 for(let j=0;j<20;j++)for(const side of [-1,1]){
  const v=bedFront+.9+j*.68
  clipped(side*(bedHalf(v)+.85),v,j)
 }
 for(let i=-6;i<=6;i++)clipped(i*.92,bedBack+1.15,i+6)
 for(const u of [-4.6,-1.6,1.6,4.6]){
  const [d,y]=onSlope(bedBack+1.15,u)
  p.part('orb',u,y+2.1,d,1.25,1.2,1.25,'#7f9a3e')
 }
 studio.identify(null)
 const update=calendarPanel(scene,base,x,z,a)
 update(moscowTime(Date.now()))
 return update
}

function masonry(f,x,z,w,y0,y1,depth){
 const rows=Math.ceil((y1-y0)/.37),n=Math.ceil(w/1.02),course=(y1-y0)/rows,brick=w/n
 f.box(x,(y0+y1)/2-.026,z,w,y1-y0-.05,depth,'#ad9476')
 for(let row=0;row<rows;row++)for(let i=-1;i<n;i++){
  const start=max(0,(i+row%2*.5)*brick),end=min(w,(i+1+row%2*.5)*brick)
  if(end-start<.041)continue
  f.box(x-w/2+(start+end)/2,y0+(row+.5)*course,z+depth/2+.025,end-start-.028,course-.032,.081,
   warmStone[(i+1+row*7+i*i)%warmStone.length])
 }
}

function steppedCurve(spread,offset,u){
 return Math.sqrt(max(0,(spread+offset)**2-(abs(u)+offset)**2))
}

function archBorder(f,r,curve,y,z,col){
 const n=40
 for(let i=0;i<n;i++){
  const a=(i/n*2-1)*PI/2,b=((i+1)/n*2-1)*PI/2
  const x0=r*sin(a),x1=r*sin(b),y0=y+steppedCurve(r,curve,x0),y1=y+steppedCurve(r,curve,x1)
  const w=hypot(x1-x0,y1-y0),angle=atan2(y1-y0,x1-x0)
  f.box((x0+x1)/2,(y0+y1)/2,z,w+.019,.22,.23,col[i%col.length],0,angle)
 }
}

function demonRelief(f){
 const rock=['#514438','#655447','#51493d','#6e5d4a']
 for(let i=0;i<14;i++){
  const u=(i-6.5)*.17
  f.part('stone',u,.31+random(i,19)*.32,-.19,.54,.72+random(i,7)*.46,.48,rock[i%4],i*.27,.13)
 }
 const body=f.frame(.22,.47,-.08,-.17)
 body.part('orb',0,.62,0,.48,.80,.32,bronze,0,-.33)
 body.part('orb',-.04,1.07,.10,.36,.45,.36,bronze,0,-.32)
 body.part('orb',-.048,1.17,.062,.395,.35,.36,'#655348',0,-.29)
 body.part('orb',-.057,1.085,.265,.108,.124,.104,'#7b6553')
 for(const side of [-1,1]){
  const wing=f.frame(side*.27,.46,-.08,0)
  for(let i=0;i<9;i++){
   const spread=.24+i*.074,y=1.06-i*.049
   wing.rod(side*(.12+i*.037),y,.037,side*spread,.17-i*.016,.19,.083,rock[(i+2)%4])
   wing.rod(side*(.08+i*.06),y+.06,.035,side*spread,.27-i*.014,.14,.028,'#99806a')
  }
  body.rod(side*.21,.83,.09,side*.32,.49,.30,.096,bronze)
  body.rod(side*.32,.49,.30,side*.10,.39,.53,.082,bronze)
  body.rod(side*.164,.25,.06,side*.28,.41,.60,.175,darkBronze)
  body.rod(side*.28,.41,.60,side*.23,-.19,.70,.152,darkBronze)
  body.part('orb',side*.23,-.19,.77,.19,.114,.27,bronze)
 }
 for(let i=0;i<7;i++)f.part('stone',i*.33-.98,.114+random(i,1)*.07,.68+.1*random(i,9),.39,.29,.40,
  ['#afaa98','#d0bfaa','#c0ad90'][i%3],i*.47)
}

function terraceRail(f,x0,x1,y0,y1,z){
 const count=Math.round(abs(x1-x0)/.53)
 for(let i=0;i<=count;i++){
  const t=i/count,x=x0+(x1-x0)*t,y=y0+(y1-y0)*t
  f.box(x,y+.29,z,i===0||i===count?.29:.155,.61,.29,ivory)
 }
 f.rod(x0,y0+.61,z,x1,y1+.61,z,.21,ivory)
 f.rod(x0,y0+.04,z,x1,y1+.04,z,.17,'#baa78d')
}

function crossingSteps(f,start,end,y0,y1,w,stone,base){
 const n=Math.round((y1-y0)/.178),run=hypot(end[0]-start[0],end[1]-start[1])
 const direction=atan2(end[1]-start[1],end[0]-start[0])
 const flight=f.frame(start[0],0,start[1],direction)
 for(let j=0;j<n;j++){
  const t=(j+.5)/n,h=y0+(j+1)/n*(y1-y0)
  flight.box(run*t,h-.09,0,run/n+.03,.18,w,stone)
  flight.box(run*t-run/n*.46,h-.021,0,.060,.072,w+.045,ivory)
  // Fill the stair spandrel down to the footing instead of suspending the treads.
  flight.box(run*t,(h+base)/2-.089,0,run/n+.019,h-base-.11,w-.068,
   warmStone[(j+Math.floor(run))%warmStone.length])
  for(let mortar=base+.31;mortar<h-.19;mortar+=.38){
   for(const side of [-1,1])flight.box(run*t,mortar,side*(w/2-.03),run/n+.016,.021,.023,'#a48b72')
  }
 }
}

export function lermontovGrotto(studio,height,labels){
 const x=-190,z=121,a=1.23,world=axes(x,z,a)
 const base=terrainSurface(height,...world(0,8.39))+.035
 const p=studio.place(x,base,z,a)
 let footing=0
 for(const u of [-10,-7,0,7,10])for(const w of [-9,-5,1,5,8])footing=min(footing,terrainSurface(height,...world(u,w))-base)
 footing-=.92
 const stone=['#d1bda0','#c8b298','#cdb392','#d8c8ab','#c0a88b']
 function foundation(u,z,w,d,top,color){
  p.box(u,(top+footing)/2,z,w,top-footing,d,color)
 }
 studio.identify(labels.platform)
 studio.level('land',1150)
 // Retaining banks bridge the separate stair runs and follow the main hillside.
 // The narrow slot behind the main arch remains clear for the Demon recess.
 foundation(0,-3.92,15.42,9.55,3.76,stone[2])
 foundation(0,-8.02,15.80,2.69,5.89,stone[0])
 foundation(0,-4.69,8.85,5.38,5.89,stone[0])
 foundation(0,6.69,6.68,1.97,.535,stone[1])
 foundation(0,7.77,6.50,1.16,.34,stone[1])
 masonry(p,0,-2.01,8.92,3.60,5.975,.76)
 p.box(0,5.99,-2.00,9.04,.15,.92,stone[3])
 for(let j=0;j<5;j++){
  const y=(j+1)*.149
  const z=8.34-j*.34
  foundation(0,z,6.49,.34,y-.205,stone[1])
  p.box(0,y-.13,z,6.54,.272,.37,stone[0])
  p.box(0,y-.047,8.50-j*.34,6.56,.086,.092,ivory)
 }
 p.box(0,.545,6.94,6.67,.398,1.27,stone[2])
 // The front stair branches run laterally and switch back up behind the vaulted opening.
 for(const side of [-1,1]){
  foundation(side*5.76,2.30,7.50,4.60,1.93,stone[1])
  foundation(side*6.13,3.67,5.22,1.58,1.99,stone[1])
  foundation(side*4.66,.43,4.52,1.21,3.48,stone[2])
  foundation(side*7.84,-1.09,3.08,5.23,3.54,stone[1])
  foundation(side*9.17,3.24,2.49,4.37,2.22,stone[2])
  crossingSteps(p,[side*3.58,6.94],[side*6.77,4.04],.74,2.10,2.34,stone[0],footing)
  p.box(side*7.04,1.93,3.78,2.43,.35,2.18,stone[3])
  crossingSteps(p,[side*7.27,3.55],[side*3.34,1.0],2.10,3.75,2.20,stone[0],footing)
  p.box(side*3.57,3.59,.95,2.55,.31,1.86,stone[3])
  crossingSteps(p,[side*5.93,-.46],[side*5.93,-6.72],3.75,6.00,2.41,stone[0],footing)
  p.box(side*5.72,5.81,-7.55,2.79,.40,1.95,stone[3])
  masonry(p,side*8.02,5.02,4.53,footing,2.33,.84)
  p.box(side*8.04,2.37,5.08,4.68,.24,.99,ivory)
  p.rod(side*3.16,.93,7.17,side*6.66,2.37,5.6,.41,stone[3])
  p.rod(side*3.16,.74,7.17,side*6.60,2.23,5.60,.24,stone[1])
  p.box(side*3.33,.44,7.12,.57,.92,.76,stone[2])
  p.box(side*3.33,.94,7.15,.69,.19,.84,ivory)
  p.box(side*3.33,.094,7.15,.88,.16,1.02,stone[3])
  terraceRail(p,side*7.33,side*2.19,2.35,4.05,4.99)
  for(let i=0;i<21;i++){
   const u=2.22+i*.245,top=4.04-(u-2.22)*.327
   foundation(side*u,4.46,.259,.77,top,stone[i%5])
   for(let y=.12;y<top-.14;y+=.36)p.box(side*u,y,4.86,.245,.020,.035,'#af977c')
  }
  for(let j=0;j<7;j++){
   const position=side*(6.96+j*.45)
   p.cyl(position,2.78,4.22,.046,1.04,iron)
   p.rod(position-.15,2.54,4.22,position+.15,2.92,4.22,.028,iron)
  }
 }
 terraceRail(p,-2.19,2.19,4.05,4.05,4.99)
 p.box(0,3.80,1.95,8.33,.49,6.04,stone[0])
 p.box(0,3.89,4.71,4.38,.30,1.12,stone[3])
 p.box(0,5.78,-5.47,12.93,.42,4.78,stone[3])
 p.box(0,4.90,-5.47,12.64,1.38,4.94,stone[2])
 // Cut a pointed arched doorway through the front masonry. The statue sits
 // much farther back behind a second, smaller arch in the plastered passage.
 const entry=p.frame(0,.744,5.14)
 studio.identify(labels.grotto)
 const width=1.61,spring=.91,offset=.58
 for(let side of [-1,1]){
  masonry(entry,side*2.28,-.28,1.23,0,3.18,.56)
  entry.box(side*1.58,1.35,-1.63,.20,2.77,3.24,'#807363')
  entry.box(side*(width+.034),.45,-.018,.113,.93,.21,ivory)
 }
 const pieces=52,bounding=2.20
 for(let i=0;i<pieces;i++){
  const u=(i+.5)/pieces*bounding*2-bounding
  const raw=abs(u)<width?spring+steppedCurve(width,offset,u):0
  const ymax=3.30-min(.13,max(abs(u)-1.88,0)*.16)
  const low=min(ymax-.04,raw)
  entry.box(u,(low+ymax)/2,.002,bounding*2/pieces+.003,ymax-low,.48,stone[3+(i%6===0?1:0)])
 }
 archBorder(entry,width+.052,offset,spring,.322,stone)
 entry.box(0,2.69,-1.68,3.28,.24,2.99,'#726559')
 entry.box(0,.006,-1.52,3.14,.064,3.01,'#9f9382')
 const gateMat='#37312b'
 for(let i=-11;i<=11;i++){
  const u=i*.136,barTop=spring+steppedCurve(width,offset,u)-.017
  entry.cyl(u,barTop*.5,.291,i===0?.065:.043,barTop,gateMat)
 }
 for(const y of [.17,.40,.84])entry.box(0,y,.301,3.18,.053,.063,gateMat)
 for(let col=-4;col<=4;col++)for(let row=0;row<3;row++){
  const u=col*.31,y=.56+row*.40
  if(y>spring+steppedCurve(width,offset,u)-.3)continue
  for(let j=0;j<6;j++){
   const a0=j*PI*.30,a1=(j+1)*PI*.30
   const r=.115-j*.006
   entry.rod(u+r*cos(a0),y+r*sin(a0),.326,u+(r-.006)*cos(a1),y+(r-.006)*sin(a1),.326,.027,gateMat)
  }
 }
 for(let side of [-1,1]){
  entry.rod(side*.08,.79,.39,side*.21,.79,.39,.049,'#a89376')
  entry.rod(side*.12,.63,.39,side*.12,.95,.39,.048,'#a89376')
 }
 const inner=entry.frame(0,0,-3.09)
 inner.box(0,1.19,-.19,3.19,2.39,.15,'#4b3f34')
 for(let side of [-1,1])inner.box(side*1.38,.62,.02,.45,1.24,.25,'#887560')
 archBorder(inner,1.18,0,.55,.065,['#8b7b68','#8e7d69'])
 inner.box(0,2.07,.11,1.95,.79,.16,'#817366')
 inner.box(0,2.14,.208,.64,.31,.025,'#645444')
 demonRelief(inner.frame(0,.05,.19))

 studio.identify(labels.platform)
 const medallion=p.frame(.11,4.04,.46)
 masonry(medallion,-2.34,-.20,2.06,0,3.09,.64)
 masonry(medallion,2.34,-.20,2.06,0,3.09,.64)
 medallion.box(0,1.47,.12,3.34,2.95,.35,'#cfbaa0')
 for(let q=0;q<7;q++)medallion.box(0,q*.41-.13,.30,3.28,.017,.019,'#aa967d')
 medallion.box(0,3.02,.14,5.12,.27,1.1,stone[3])
 medallion.part('cyl',0,1.89,.335,1.88,.092,1.88,'#8d7963',0,0,0,PI/2)
 medallion.part('orb',0,1.89,.36,1.70,1.70,.18,'#ac9072')
 for(let i=0;i<72;i++){
  const t=i*PI/36,t1=(i+1)*PI/36
  medallion.rod(.91*cos(t),1.89+.91*sin(t),.46,.91*cos(t1),1.89+.91*sin(t1),.46,.082,'#846d53')
  const u=.888*cos(t),y=1.89+.888*sin(t)
  medallion.part('orb',u,y,.503,.077,.13,.049,i%2?'#a48a5e':'#957b57',0,t+sidePattern(i)*.38)
 }
 const bust=medallion.frame(0,1.34,.42)
 bust.part('orb',0,.18,0,1.28,.52,.33,bronze)
 bust.cyl(0,.50,.07,.29,.25,bronze)
 bust.part('orb',0,.69,.108,.56,.62,.42,bronze)
 bust.part('orb',-.02,.84,.063,.59,.36,.49,'#58493d')
 bust.part('orb',.006,.678,.317,.096,.127,.096,'#876b52')
 for(let s of [-1,1]){
  bust.rod(s*.50,.229,.165,s*.215,.31,.20,.047,'#7c644b')
  bust.rod(s*.278,.39,.202,s*.108,.21,.234,.041,'#85725c')
  bust.part('orb',s*.125,.705,.295,.105,.065,.027,'#4d4138')
  bust.part('orb',s*.064,.555,.306,.152,.044,.025,'#504136')
 }
 for(let i=0;i<29;i++){
  const x=-.61+i*.058,d=.485+.56*(i/28)**1.97
  const x1=x+.059,d1=.486+.56*((i+1)/28)**1.97
  medallion.rod(x,d,.43,x1,d1,.43,.029,'#8f7953')
  if(i<4)continue
  medallion.rod(x,d,.445,x-.15,d+.14+i*.003,.445,.023,'#927650')
  medallion.rod(x,d,.445,x+.045,d-.093,.445,.019,'#826e51')
 }
 const quote=[
  'ХОТЯ Я СУДЬБОЙ НА ЗАРЕ МОИХ ДНЕЙ,',
  'О ЮЖНЫЕ ГОРЫ, ОТОРГНУТ ОТ ВАС,',
  'ЧТОБ ВЕЧНО ИХ ПОМНИТЬ, ТАМ НАДО БЫТЬ РАЗ:',
  'КАК СЛАДКУЮ ПЕСНЮ ОТЧИЗНЫ МОЕЙ,',
  'ЛЮБЛЮ Я КАВКАЗ.'
 ]
 for(let i=0;i<quote.length;i++)medallion.sign(-.13,.39-i*.076,.307,2.78,.072,quote[i],'#554532','#cfbaa0',true)

 studio.level('public',1150)
 const portico=p.frame(-1.93,6.01,-6.46)
 portico.box(0,-.07,0,8.10,.21,4.19,stone[0])
 for(let i=0;i<5;i++){
  const u=i*1.71-3.42
  portico.cyl(u,.068,1.47,.52,.22,'#dfd6bf')
  portico.cyl(u,1.49,1.47,.31,2.91,'#eae4d0')
  portico.cyl(u,2.98,1.47,.45,.18,ivory)
  portico.box(u,3.115,1.47,.53,.13,.52,ivory)
 }
 portico.box(0,3.34,0,8.19,.35,4.23,'#e5dcc6')
 portico.box(0,3.51,1.77,8.24,.145,.68,ivory)
 for(let j=-26;j<=26;j++){
  const u=j*.152,h=1.10-abs(u)*.254
  portico.box(u,3.49+h/2,1.82,.155,h,.30,'#d9cdb4')
 }
 for(let s of [-1,1]){
  portico.rod(.0,4.68,2.077,s*4.15,3.56,2.077,.173,'#f0ead6')
  portico.rod(.0,4.61,2.067,s*4.08,3.49,2.067,.085,'#736f62')
  portico.box(s*1.99,4.08,-.08,4.34,.139,4.33,'#c6bba4',0,-s*.263)
 }
 studio.identify(null)
}

const sidePattern=i=>i%2?1:-1

export function lermontovEagle(studio,height,name){
 // The 2016 and 2024 photos show this outcrop on the right of the Lermontov stairs,
 // with both wings lifted sharply above the head, distinct from the Red Rocks eagle.
 const x=-182,z=134,base=terrainSurface(height,x,z)
 const f=studio.place(x,base,z,1.42)
 const rock=['#929084','#9c998b','#817f74','#a39b89','#8c8678','#746f64','#b4aa97']
 studio.identify(name)
 studio.level('land',1000)
 f.part('stone',-.21,1.44,-.21,4.66,4.42,3.77,'#948d7f',.19,-.17,0,.13)
 f.part('stone',.43,2.75,-.26,2.76,2.92,2.55,'#a79b87',-.59,.25,0,-.11)
 f.part('stone',-1.41,.76,.22,2.59,2.22,2.89,'#79776d',1.14,.21,0,.18)
 f.part('stone',1.31,1.39,.29,1.68,2.57,2.69,'#8c8678',.46,.22,0,.13)
 f.part('stone',.187,3.47,-.26,1.54,1.27,1.67,'#aaa094',.46,.18)
 for(let i=0;i<24;i++){
  const a=i/24*2*PI,r=1.46+.27*random(i,9),s=f.frame(r*cos(a)-.1,.36,r*sin(a)-.16,0)
  s.part('stone',0,.56+.74*random(i,8),0,.48+.59*random(i,13),1.0+1.17*random(i,6),.42+.53*random(i,1),
   rock[i%7],a,.28+.38*random(i,3),0,.24)
 }
 for(let i=0;i<34;i++){
  const j=i%13,u=.22+1.78*cos(i*.36),y=.41+(i%11)*.26
  const scale=1-y*.157
  f.part('stone',u*scale,y,1.55*scale+.13*cos(j*.61),.148+.27*random(i,6),
   .39+.49*random(i,8),.26+.23*random(i,10),rock[i%7],i*.49,-.37+.45*random(i,4),0,.24)
 }
 // Stone surface between the talons, facing the city.
 studio.eaglePerch=f.world(.16,4.066,-.25)
 studio.level("bronzeEagle",1000)
 const bird=f.frame(.16,4.06,-.25,-.16)
 const bronzeColors=['#6b523f','#624b3a','#795e47','#503e30','#675140']
 bird.part('orb',0,.61,0,.62,1.01,.91,'#6d523e',0,.04,0,-.35)
 bird.part('orb',.055,.88,.32,.43,.42,.54,'#765a42')
 bird.part('orb',.072,.88,.574,.205,.17,.25,'#715d43')
 bird.part('orb',.073,.808,.645,.135,.15,.149,'#514436')
 for(const s of [-1,1]){
  bird.part('orb',.035+s*.166,.936,.443,.048,.050,.049,'#351f18')
  bird.rod(s*.14,.32,.13,s*.203,.086,.26,.110,'#766049')
  for(let j=-1;j<=1;j++){
   bird.rod(s*.204+j*.061,.089,.258,s*.244+j*.073,.037,.41,.041,'#8a7052')
   bird.rod(s*.244+j*.073,.037,.41,s*.244+j*.073,.031,.467,.029,'#5f4834')
  }
  bird.part('orb',s*.43,.93,-.092,.66,.27,.59,bronzeColors[0],0,s*.77)
  bird.rod(s*.37,.87,-.02,s*.88,1.59,-.06,.23,bronzeColors[1])
  bird.rod(s*.88,1.59,-.06,s*1.25,2.17,-.09,.116,bronzeColors[2])
  for(let j=0;j<14;j++){
   const q=j/13,tip=1.24-.84*q,yTop=2.21-.4*q,yBase=.85+.71*(1-q)
   const xBase=.32+.52*(1-q)
   const w=.12+.067*q
   const angle=atan2(yTop-yBase,s*(tip-xBase))
   bird.part('orb',s*(tip+xBase)/2,(yTop+yBase)/2,-.105-.61*q,
    hypot(tip-xBase,yTop-yBase),w,.145,bronzeColors[j%5],0,angle)
  }
  for(let j=0;j<7;j++)bird.part('orb',s*(.46+j*.084),.96+j*.107,-.065,.30,.145,.192,bronzeColors[j%5],0,s*.57)
 }
 for(let j=-3;j<=3;j++)bird.part('orb',j*.056,.391,-.44,.127,.126,.59,bronzeColors[(j+5)%5],j*.085)
 let last=[-.28,.078,.19]
 for(let i=1;i<=21;i++){
  const t=i/21,pt=[-.28+.74*t,.056+.079*sin(t*5.35),.20+.13*sin(t*8.23)]
  bird.rod(...last,...pt,.059-.017*t,'#6e5844')
  last=pt
 }
 bird.part('orb',.47,.073,.32,.1,.061,.112,'#705136')
 studio.level('land',1000)
 studio.identify(null)
}
