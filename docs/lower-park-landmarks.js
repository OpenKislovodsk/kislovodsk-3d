import * as T from './three.module.min.js'
import {terrainSurface} from './clearance.js?v=115'

const {abs,atan2,cos,hypot,max,min,PI,sin}=Math
const moss='#374c27',ivory='#e4dbc0',iron='#343532'
const bronze='#645448',darkBronze='#423831'
const warmStone=['#d0b795','#c1a684','#d5bf9d','#bfa381','#ceaf8b']
const random=(i,seed=0)=>{const a=sin(i*52.28+seed*29.43)*43758.5453;return a-Math.floor(a)}
const moscow=new Intl.DateTimeFormat('ru-RU',{
 timeZone:'Europe/Moscow',day:'numeric',month:'long',year:'numeric',
 hour:'2-digit',minute:'2-digit',hourCycle:'h23'
})

function axes(x,z,yaw){
 const c=cos(yaw),s=sin(yaw)
 return (u,w)=>[x+c*u-s*w,z+s*u+c*w]
}

function flowerPanel(parent,width,height){
 const canvas=document.createElement('canvas')
 canvas.width=1024;canvas.height=width<2*height?1024:512
 const context=canvas.getContext('2d')
 const mask=document.createElement('canvas')
 mask.width=canvas.width;mask.height=canvas.height
 const shape=mask.getContext('2d',{willReadFrequently:true})
 const texture=new T.CanvasTexture(canvas)
 texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=4
 const mesh=new T.Mesh(new T.PlaneGeometry(width,height),new T.MeshBasicMaterial({
  map:texture,transparent:true,alphaTest:.24
 }))
 mesh.position.z=.095
 parent.add(mesh)
 return {canvas,context,shape,texture,mesh}
}

function plantedText(panel,text,baseline,palette,arched=false,font=106){
 const {canvas,context,shape}=panel
 const {width:w,height:h}=canvas
 shape.clearRect(0,0,w,h)
 shape.font='900 '+font+'px Arial, sans-serif'
 shape.fillStyle='white'
 shape.textAlign='center'
 if(arched){
  const characters=[...text],step=91
  for(const [i,letter] of characters.entries()){
   const u=i-(characters.length-1)/2
   shape.save()
   shape.translate(w/2+u*step,baseline+u*u*1.9)
   shape.rotate(u*.062)
   shape.fillText(letter,0,0)
   shape.restore()
  }
 }else shape.fillText(text,w/2,baseline,w*.92)
 const mask=shape.getImageData(0,0,w,h).data
 context.drawImage(shape.canvas,0,0)
 context.globalCompositeOperation='source-in'
 context.fillStyle=palette[0]
 context.fillRect(0,0,w,h)
 context.globalCompositeOperation='source-over'
 for(let j=max(0,baseline-font-4);j<min(h,baseline+60);j+=5){
  for(let i=0;i<w;i+=5){
   const a=i+2*(random(i+j,1)-.5),b=j+2*(random(i+j,3)-.5)
   if(mask[(Math.round(b)*w+Math.round(a))*4+3]<180)continue
   const k=i+275*j
   context.fillStyle=palette[Math.floor(random(k,4)*palette.length)]
   context.beginPath()
   context.ellipse(a,b,2.2+2*random(k,5),1.7+2*random(k,6),random(k,7)*PI,0,PI*2)
   context.fill()
  }
 }
 panel.texture.needsUpdate=true
}

function calendarPanel(scene,base,x,z,a,tilt){
 const slope=new T.Group()
 slope.position.set(x,base,z)
 // The upright plane is folded back toward the uphill (+v) direction.
 slope.rotation.set(tilt-PI/2,-a,0,'YXZ')
 scene.add(slope)
 const green=new T.MeshBasicMaterial({color:'#2a3a20'})
 const edging=new T.MeshStandardMaterial({color:'#b9ae83',roughness:.92})
 const shape=new T.Shape()
 shape.moveTo(-10.1,-4.25);shape.lineTo(10.1,-4.25)
 shape.bezierCurveTo(10.6,-1.25,10.1,4.4,7.15,5.52)
 shape.bezierCurveTo(3.5,6.85,-3.5,6.85,-7.15,5.52)
 shape.bezierCurveTo(-10.1,4.4,-10.6,-1.25,-10.1,-4.25)
 const panel=new T.Mesh(new T.ShapeGeometry(shape,32),green)
 slope.add(panel)
 const planted=new T.Mesh(new T.RingGeometry(2.88,3.14,96),edging)
 planted.position.set(0,.73,.045)
 slope.add(planted)
 const face=new T.Mesh(new T.CircleGeometry(2.88,96),
  new T.MeshStandardMaterial({color:'#c7bc98',roughness:.87}))
 face.position.set(0,.73,.032)
 slope.add(face)
 const ticks=new T.InstancedMesh(new T.BoxGeometry(.064,.17,.032),new T.MeshStandardMaterial({color:'#423b26'}),60)
 const mark=new T.Object3D()
 for(let i=0;i<60;i++){
  const angle=i*PI/30,r=i%5?2.67:2.59
  mark.position.set(r*sin(angle),.73+r*cos(angle),.065)
  mark.rotation.z=-angle
  mark.scale.set(i%5?1:2,i%5?1:1.7,1)
  mark.updateMatrix()
  ticks.setMatrixAt(i,mark.matrix)
 }
 slope.add(ticks)
 const dial=flowerPanel(slope,5.3,5.3)
 dial.mesh.position.y=.73
 dial.context.textAlign='center'
 dial.context.textBaseline='middle'
 dial.context.font='bold 64px Georgia, serif'
 dial.context.fillStyle='#3f3526'
 for(let i=1;i<=12;i++){
  const angle=i*PI/6
  dial.context.fillText(String(i),512+405*sin(angle),512-405*cos(angle))
 }
 const heading=flowerPanel(slope,19,2.18)
 heading.mesh.position.y=4.72
 plantedText(heading,'КИСЛОВОДСК',345,['#deddb5','#e9e4c4','#c9cba0','#f1ecd6','#babc8d'],true,123)
 const date=flowerPanel(slope,18.5,2.15)
 date.mesh.position.y=-3.07
 const handMat=new T.MeshStandardMaterial({color:'#222519',roughness:.58})
 function hand(length,width,h){
  const root=new T.Group(),shaft=new T.Mesh(new T.BoxGeometry(width,length*.79,.065),handMat)
  const point=new T.Mesh(new T.ConeGeometry(width*1.14,length*.25,12),handMat)
  shaft.position.y=length*.29;point.position.y=length*.8
  root.add(shaft,point)
  root.position.set(0,.73,h);slope.add(root)
  return root
 }
 const hour=hand(1.58,.14,.145),minute=hand(2.33,.083,.205)
 const hub=new T.Mesh(new T.SphereGeometry(.145,16,8),handMat)
 hub.position.set(0,.73,.218);hub.scale.z=.48;slope.add(hub)
 let previousMinute='',previousDate='',checkedAt=0
 function update(){
  const now=Date.now()
  if(now-checkedAt<5000)return
  checkedAt=now
  const parts=Object.fromEntries(moscow.formatToParts(new Date(now)).map(p=>[p.type,p.value]))
  const display=parts.day+' '+parts.month.toUpperCase()+' '+parts.year
  if(display!==previousDate){
   date.context.clearRect(0,0,1024,512)
   plantedText(date,display,368,['#cdd9a4','#bad082','#a5ba6f','#dce7b0','#7e9d53'],false,164)
   previousDate=display
  }
  const time=parts.hour+':'+parts.minute
  if(time!==previousMinute){
   hour.rotation.z=-(+parts.hour%12+parts.minute/60)*PI/6
   minute.rotation.z=-parts.minute*PI/30
   hour.updateMatrixWorld(true);minute.updateMatrixWorld(true)
   previousMinute=time
  }
 }
 update()
 panel.onBeforeRender=update
}

export function flowerCalendar(studio,height,scene,name){
 const x=-114.8,z=351.9,a=1.255,tilt=.41
 const toWorld=axes(x,z,a)
 const front=toWorld(0,4)
 const base=terrainSurface(height,...front)+1.79
 const p=studio.place(x,base,z,a)
 studio.identify(name)
 studio.level('land',760)
 function bed(v,u){
  const w=-v*cos(tilt),y=v*sin(tilt)
  const [px,pz]=toWorld(u,w)
  return [w,y,terrainSurface(height,px,pz)-base]
 }
 for(let i=0;i<29;i++){
  const v=-4.24+i*.37,w=10.08-max(0,v-2.1)**2*.265
  const [d,y,ground]=bed(v,0)
  const edge=max(.27,y-ground+.34)
  p.box(0,y-edge/2-.035,d,w*2,edge,.36,moss)
 }
 for(const side of [-1,1]){
  for(let i=0;i<34;i++){
   const v=-4.26+i*.30,w=10.04-max(0,v-2.1)**2*.265
   const [d,y]=bed(v,side*w)
   p.part('hedge',side*w,y+.095,d,.54,.39,.68,'#506932')
  }
 }
 const greens=['#507033','#577440','#61783d','#748451','#436131']
 const blossoms=['#a42f4e','#c74767','#d65e7c','#f0a0aa','#e6dfc2','#f7ebd1','#b26399']
 for(let j=0;j<25;j++)for(let i=-24;i<=24;i++){
  const v=-3.9+j*.414,u=i*.41,k=i+24+49*j
  const w=9.89-max(0,v-2.1)**2*.265,r=hypot(u,v-.73)
  if(abs(u)>w||r<3.22||v>3.74&&abs(u)<9.1||v< -2.31&&abs(u)<9)continue
  const d1=min(hypot(abs(u)-6.55,v+.04),hypot(abs(u)-6.52,v-2.22))
  const scrolling=sin(abs(u)*1.72+v*2.23)*.31
  const ribbon=abs(d1-1.48+scrolling)<.57||abs(abs(u)-w+.61)<.42||v< -2.91
  const [d,y]=bed(v,u)
  const size=.35+random(k,2)*.22
  p.part('hedge',u,y+.045,d,size,.21,size,greens[Math.floor(random(k,4)*greens.length)])
  if(!ribbon||random(k,5)<.16)continue
  const h=.23+random(k,6)*.13
  const color=blossoms[(Math.floor(random(k,8)*4)+(v>0?2:0))%blossoms.length]
  for(let n=0;n<3;n++){
   const t=n*PI*2/3+random(k,9)*PI
   p.part('orb',u+.105*cos(t),y+h+.023*sin(t),d+.108*sin(t),.155,.103,.145,color)
  }
 }
 for(let j=-31;j<=31;j++){
  const v=-4.34,u=j*.32,[d,y]=bed(v,u)
  p.part('hedge',u,y+.01,d,.50,.37,.45,'#61934a')
 }
 studio.level('trees',700)
 for(const side of [-1,1])for(let j=0;j<5;j++){
  const [px,pz]=toWorld(side*(11.05-j*.15),-2.25-j*1.96)
  const f=studio.place(px,terrainSurface(height,px,pz),pz,a),h=3.25+.85*random(j,17)
  f.cyl(0,h*.31,0,.17,h*.62,'#59493a')
  for(let k=0;k<5;k++){
   const w=1.28-k*.196
   f.part('hedge',0,h*(.32+k*.145),0,w,h*(.38-k*.036),w,greens[k])
  }
 }
 studio.identify(null)
 calendarPanel(scene,base,x,z,a,tilt)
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

function carvedArch(f,span,spring,depth,front,stone=warmStone){
 const n=27
 for(let i=0;i<n;i++){
  const t=(i+.5)*PI/n
  f.box(span*cos(t),spring+span*sin(t),front,(span+.13)*PI/n+.024,.31,depth,
   stone[i%stone.length],0,t-PI/2)
 }
}

function demonFigure(f){
 f.part('stone',0,.31,-.36,2.5,.89,1.42,'#443c34')
 const p=f.frame(-.1,.44,-.39,.19)
 p.part('orb',0,.69,0,.83,1.03,.55,bronze,0,-.26)
 p.part('orb',-.07,1.29,.21,.45,.48,.41,bronze,0,-.31,0,.23)
 p.part('orb',-.10,1.41,.17,.53,.43,.45,darkBronze,0,-.27)
 p.part('orb',-.065,1.28,.397,.13,.145,.17,bronze)
 for(let side of [-1,1]){
  p.part('orb',side*.49,.76,-.25,.67,1.02,.23,darkBronze,0,-side*.47)
  for(let j=0;j<6;j++)p.rod(side*(.37+j*.04),1.10-j*.08,-.32,side*(.71+j*.041),.78-j*.11,-.36,.091,darkBronze)
  const k=side===1?1:0
  p.rod(side*.26,.94,.12,side*.45,.57+k*.1,.35,.185,bronze)
  p.rod(side*.45,.57+k*.1,.35,side*.16,.55+k*.2,.71,.128,bronze)
  p.part('orb',side*.15,.55+k*.2,.73,.19,.15,.22,bronze)
  p.rod(side*.19,.3,.10,side*.39,.53+k*.15,.66,.29,darkBronze)
  p.rod(side*.39,.53+k*.15,.66,side*.32,-.14,.78,.205,darkBronze)
  p.part('orb',side*.32,-.17,.88,.25,.17,.38,bronze)
 }
}

function railing(f,x,z,start,run,rise){
 for(let i=0;i<=8;i++){
  const v=i/8
  f.cyl(x,start+rise*v+.42,z-run*v,.056,.91,iron)
  if(i===8)continue
  const dz=run/8,dy=rise/8
  f.rod(x,start+rise*v+.88,z-run*v,x,start+rise*v+dy+.88,z-run*v-dz,.065,iron)
  f.rod(x,start+rise*v+.29,z-run*v,x,start+rise*v+dy+.64,z-run*v-dz,.038,iron)
 }
}

function flight(f,x,w,z0,z1,y0,y1,n,rail){
 const run=z0-z1,length=run/n,rise=y1-y0
 for(let j=0;j<n;j++){
  const top=y0+rise*(j+1)/n,z=z0-length*(j+.5)
  f.box(x,top-.15,z,w,.34,length+.037,warmStone[j%warmStone.length])
  f.box(x,top-.048,z+length*.44,w+.055,.086,.13,'#dbc5a4')
  f.box(x,(top+y0)/2-.24,z,w-.11,top-y0+.44,length, '#b39b7e')
 }
 railing(f,x+rail*(w*.5-.12),z0,y0,run,rise)
}

export function lermontovGrotto(studio,height,labels){
 const x=-190,z=121,a=1.23,world=axes(x,z,a)
 const base=terrainSurface(height,...world(0,10.55))+.025
 const p=studio.place(x,base,z,a)
 studio.identify(labels.platform)
 studio.level('land',1150)
 const stone=['#d3bea2','#c8b298','#cdb392','#d3bb98','#c5a987']
 for(const side of [-1,1]){
  flight(p,side*6.22,4.6,10.55,4.36,0,1.92,11,side)
  p.box(side*6.22,1.73,3.49,4.68,.38,1.75,stone[0])
  flight(p,side*6.22,4.6,2.65,-3.1,1.92,3.72,10,side)
  p.box(side*6.22,3.51,-3.92,4.73,.43,1.64,stone[0])
  flight(p,side*5.94,4.21,-4.74,-9.52,3.72,5.34,9,side)
  p.box(side*8.64,.55,6.71,.49,1.2,8.42,stone[1],0,0,0,.214)
  p.box(side*8.64,1.99,1.68,.49,1.92,6.15,stone[1],0,0,0,.25)
  p.box(side*8.62,3.51,-4.14,.56,2.9,6.83,stone[1],0,0,0,.25)
  for(let j=0;j<4;j++){
   const f=p.frame(side*(8.74+j*.56),0,8.82-j*2.49)
   f.part('stone',0,.11+j*.17,0,1.35,.52,.84,stone[j],j*.48,side*.11)
  }
 }
 p.box(0,.57,4.73,7.85,2.24,2.03,stone[1])
 p.box(0,1.7,4.07,7.85,.41,2.15,stone[0])
 p.box(0,3.41,-1.93,7.78,.69,5.9,stone[0])
 p.box(0,3.83,.98,7.99,.23,.55,ivory)
 p.box(0,5.11,-8.81,14.83,.46,2.22,stone[0])
 p.box(0,4.5,-8.61,14.6,1.23,2.36,stone[1])
 // A real vaulted recess behind the gate.
 const entry=p.frame(0,1.92,5.38)
 studio.identify(labels.grotto)
 const radius=1.52,spring=.93
 for(const side of [-1,1]){
  masonry(entry,side*2.67,-.65,2.25,0,2.83,1.21)
  entry.box(side*1.68,1.36,-1.74,.31,2.81,2.13,stone[1])
  entry.box(side*1.55,.49,.063,.135,1.03,.20,ivory)
 }
 entry.box(0,1.36,-2.68,3.35,2.72,.34,'#3b312b')
 for(let i=0;i<18;i++){
  const u=(i%6-2.5)*.55,v=.34+Math.floor(i/6)*.66
  entry.part('stone',u,v,-2.38,.6+.2*random(i,3),.65,.48, ['#594b40','#6d5948','#574638'][i%3],random(i,4)*2)
 }
 for(let i=-12;i<=12;i++){
  const u=i*.133,foot=spring+Math.sqrt(max(0,radius**2-u*u))
  entry.box(u,(foot+2.84)/2,.007,.141,2.84-foot,.54,stone[(i+12)%stone.length])
 }
 carvedArch(entry,radius+.116,spring,.27,.31)
 entry.box(0,2.87,.12,7.2,.16,.58,ivory)
 for(let j=-7;j<=7;j++){
  const u=j*.20,barTop=spring+Math.sqrt(max(0,radius**2-u*u))
  entry.cyl(u,barTop*.495,.412,j===0?.082:.052,barTop-.049,iron)
  if(j%2===0&&abs(j)<7){
   const low=.33,rail=.83
   entry.rod(u-.11,low,.435,u,rail,.435,.035,iron)
   entry.rod(u,rail,.435,u+.11,low,.435,.035,iron)
   entry.rod(u+.11,low,.435,u-.11,low,.435,.035,iron)
  }
 }
 for(let y of [.20,.57,1.17])entry.box(0,y,.41,3.01,.064,.061,iron)
 entry.part('orb',0,1.06,.47,.145,.18,.062,'#706650')
 demonFigure(entry.frame(0,0,-1.35))
 entry.box(0,.025,-1.1,3.24,.063,2.68,'#6f5944')
 studio.identify(labels.platform)
 const bust=p.frame(0,4.38,1.12)
 const panelW=6.31
 for(const side of [-1,1]){
  bust.box(side*2.18,1.56,-.195,panelW/3,3.14,.68,stone[2])
  bust.box(side*1.932,1.49,.16,.113,3,.108,ivory)
 }
 bust.box(0,1.28,-.64,2.85,2.76,.36,'#8e7a66')
 carvedArch(bust,1.23,1.62,.25,.10)
 bust.box(0,2.96,0,6.31,.34,1.19,stone[0])
 bust.box(0,.15,.19,6.46,.31,.93,ivory)
 bust.box(0,.65,-.02,1.9,.64,1.10,stone[1])
 bust.box(0,.99,.16,1.70,.14,1.08,ivory)
 const statue=bust.frame(0,.97,.31)
 statue.part('orb',0,.38,0,1.20,.71,.62,bronze)
 statue.cyl(0,.695,0,.31,.42,bronze)
 statue.part('orb',.02,1.01,.031,.61,.70,.55,bronze,0,.116)
 statue.part('orb',.014,1.19,-.024,.67,.43,.60,darkBronze)
 statue.part('orb',.03,1.011,.308,.125,.14,.133,bronze)
 for(const side of [-1,1])statue.rod(side*.29,.27,.28,side*.145,.61,.211,.106,'#796551')
 bust.sign(0,.37,.55,2.9,.26,'М. Ю. ЛЕРМОНТОВ','#5a4839','#ddc7a6',true)
 bust.sign(0,-.34,.86,6.3,.27,'КАК СЛАДКУЮ ПЕСНЮ ОТЧИЗНЫ МОЕЙ,',bronze,stone[0],true)
 bust.sign(0,-.61,.87,4.68,.25,'ЛЮБЛЮ Я КАВКАЗ.',bronze,stone[0],true)
 studio.level('public',1150)
 const roof=p.frame(0,5.29,-8.49)
 for(let i=-3;i<=3;i++){
  const u=i*1.63
  roof.cyl(u,.20,.16,.55,.37,'#ded4bc')
  roof.cyl(u,1.64,.16,.33,2.79,'#efead7')
  roof.cyl(u,3.03,.16,.59,.19,'#f0e9d6')
  roof.box(u,3.18,.16,.65,.14,.64,'#e8dfca')
 }
 roof.box(0,3.41,-.20,11.26,.48,2.75,'#e7dec6')
 roof.box(0,3.72,-.20,11.54,.21,2.99,ivory)
 roof.box(0,3.89,-.20,11.44,.14,2.88,'#93968a')
 studio.identify(null)
}
