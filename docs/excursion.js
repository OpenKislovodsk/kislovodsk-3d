import * as T from './three.module.min.js'
import {traveller} from './travellers.js?v=200'
import {margin,cloudBand} from './drone.js?v=200'
const {sin,cos,min,max,hypot,random}=Math
const {smoothstep:smooth,clamp}=T.MathUtils
const distance={walk:3.4,bike:4.2,moto:4.6,niva:7.6,plane:32,drone:18}
const clouds=[[-3680,312,-2650],[2950,490,-3050],[-2650,618,3170],[4100,472,1800],[-7620,590,1350],[740,326,-5420]]

export function mist(x,y,z,band=450){
 let density=1-smooth(margin(x,z),band,band*3.3)
 for(const [a,b,c] of clouds)density=max(density,.86*(1-smooth(hypot(a-x,3*(b-y),c-z),100,590)))
 return density
}
function canvas(w,h){
 const el=document.createElement('canvas')
 el.width=w;el.height=h
 const map=new T.CanvasTexture(el)
 map.colorSpace=T.SRGBColorSpace
 return [el.getContext('2d'),map]
}
function weather(scene){
 const [c,map]=canvas(128,128),gradient=c.createRadialGradient(64,64,0,64,64,64)
 gradient.addColorStop(0,'#ffffffef');gradient.addColorStop(.58,'#ecf3ff98');gradient.addColorStop(1,'#ffffff00')
 c.fillStyle=gradient;c.fillRect(0,0,128,128)
 const bank=new T.Group(),material=new T.SpriteMaterial({map,depthWrite:false,opacity:.75})
 for(const [x,y,z] of clouds)for(let i=0;i<9;i++){
  const p=new T.Sprite(material)
  p.position.set(x+sin(i*4)*248,y+sin(i*7)*49,z+cos(i*4)*215)
  p.scale.set(800,280+120*cos(i),1);bank.add(p)
 }
 const veil=new T.Mesh(new T.SphereGeometry(1,16,10),new T.MeshBasicMaterial({side:T.BackSide,transparent:true,depthWrite:false,fog:false}))
 veil.renderOrder=9000
 bank.add(veil);scene.add(bank)
 return {bank,veil}
}

// Draw the canopy in vehicle coordinates so marks stay on the glass during a head turn.
function cockpit(scene){
 const [c,map]=canvas(1024,512)
 map.generateMipmaps=false;map.minFilter=T.LinearFilter
 const pane=new T.Mesh(new T.PlaneGeometry(2.4,1.2),new T.MeshBasicMaterial({map,transparent:true,fog:false,depthWrite:false}))
 pane.renderOrder=9100;scene.add(pane)
 const marks=[]
 let next=0
 function circle(x,y,r,color){
  c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=color;c.fill()
 }
 function line(x,y,u,v,width,color){
  c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.lineWidth=width;c.strokeStyle=color;c.stroke()
 }
 return {pane,reset(){marks.length=0;next=0},draw(t,dt,id,speed,turn,wet,alt,limit){
  const car=id==='niva',jet=id==='plane'
  if(!car&&marks.length<92&&random()<dt*(wet*54+min(1,speed/90)*(alt<320?1.1:.25))){
   marks.push({x:110+random()*804,y:70+random()*307,r:1.6+random()*4,start:t,bug:wet<.1&&random()<.29})
  }
  if(t<next&&!car)return
  next=t+1/24
  c.clearRect(0,0,1024,512)
  const tint=c.createLinearGradient(0,0,0,410)
  tint.addColorStop(0,'#4289ad62');tint.addColorStop(.52,'#addff414');tint.addColorStop(1,'#ffffff24')
  c.fillStyle=tint;c.fillRect(0,0,1024,410)
  for(let i=marks.length-1;i>=0;i--){
   const {x,y,r,start,bug}=marks[i],age=t-start
   if(age>8){marks.splice(i,1);continue}
   c.globalAlpha=1-smooth(age,2,8)
   if(bug){
    for(let n=0;n<9;n++)circle(x+sin(n*8)*r*1.6,y+cos(n)*r,.9,'#574120aa')
    line(x,y,x+2,y-2*r,r,'#624728ac')
   }else{
    circle(x,y,r,'#344e6077');circle(x,y-1,r*.88,'#caeaff90');circle(x-r*.28,y-r*.47,r*.3,'white')
   }
  }
  c.globalAlpha=1
  const dark='#172431',rim='#53606a'
  if(jet){
   for(const [w,color] of [[30,dark],[4,rim]]){
    c.beginPath();c.ellipse(512,407,378,372,0,Math.PI,2*Math.PI);c.strokeStyle=color;c.lineWidth=w;c.stroke()
   }
  }else{
   for(const s of [-1,1])line(512+s*303,0,512+s*430,428,24,dark)
   c.fillStyle=dark;c.fillRect(0,0,1024,25)
   if(!car)line(512,0,512,408,9,dark)
  }
  c.save()
  c.fillStyle=dark;c.fillRect(-220,404,1464,108)
  c.fillStyle=rim;c.fillRect(-220,404,1464,5)
  // Keep the panel clear of the lower-left instruments when there is room.
  const right=document.getElementById('altitude').getBoundingClientRect().right
  const factor=500/innerHeight
  const end=min(495,innerWidth*.5*factor)-9
  const start=max(-177,(right-innerWidth*.5)*factor+9)
  const fit=clamp((end-start)/354,.54,1)
  const offset=min(end-177*fit,start+177*fit)
  c.translate(512+offset,444);c.scale(fit,fit);c.translate(-512,-444)
  c.beginPath();c.roundRect(335,375,354,154,40);c.fillStyle=dark;c.fill()
  for(let i=-2;i<=2;i++){
   const x=512+i*66,y=425+Math.abs(i)*5
   circle(x,y,31,rim);circle(x,y,28,'#0c141b')
   for(let j=-10;j<=10;j++){
    const a=j*.23
    line(x+sin(a)*21,y-cos(a)*21,x+sin(a)*25,y-cos(a)*25,2,'#d7eae3')
   }
   const a=-2.3+4.6*(i===0?speed/(jet?1235:car?limit:300):i===1?min(1,alt/1000):.45+i*.08)
   line(x,y,x+sin(a)*21,y-cos(a)*21,3,'#ff8151')
   circle(x,y,4,'#ccc')
  }
  c.font='bold 16px monospace';c.textAlign='center';c.fillStyle='#9fffd5'
  c.fillText(Math.round(speed)+' km/h',512,479)
  if(car){
   c.save();c.translate(512,522);c.rotate(-turn*.8)
   c.beginPath();c.arc(0,0,143,0,Math.PI*2);c.lineWidth=18;c.strokeStyle='#11161a';c.stroke()
   line(-142,-24,142,-24,17,'#272b30');circle(0,-24,26,dark);c.restore()
  }
  c.restore()
  map.needsUpdate=true
 }}
}

export function excursion(scene,garage){
 const cache=new Map(),anchor=new T.Vector3(),axis=new T.Vector3()
 let id,model,sky,dash,goal=1,zoom=1,last,phase,turn,slope,previous,initialNear
 function stop(cam){
  if(!id)return
  model.body.visible=false
  if(sky)sky.bank.visible=false
  if(dash)dash.pane.visible=false
  cam.near=initialNear;cam.updateProjectionMatrix()
  id=null;previous=null
 }
 return {
  stop,
  get animating(){return id&&(id==='drone'||id==='plane'||zoom!==goal||Math.abs(turn)>.001)},
  get first(){return !!id&&!model.body.visible},
  get position(){return previous},
  wheel(delta){goal=clamp(goal+clamp(delta*.0018,-.52,.52),0,3.8)},
  view(cam,key,p,yaw,gaze,ground,blocked,attitude,speed,steer,time,kph){
   const vehicle=key==='niva'?garage?.car:null
   const modelKey=vehicle?.key??key
   if(id!==key){
    stop(cam);id=key;initialNear=cam.near
    if(!cache.has(modelKey)){
     const m=vehicle?garage.model:traveller(id)
     if(id!=='plane'&&id!=='drone'){
      const [c,map]=canvas(64,64),g=c.createRadialGradient(32,32,1,32,32,32)
      g.addColorStop(0,'#101420aa');g.addColorStop(1,'#10142000')
      c.fillStyle=g;c.fillRect(0,0,64,64)
      const shadow=new T.Mesh(new T.PlaneGeometry(vehicle?vehicle.width*1.7:1.24,id==='walk'?1.1:vehicle?vehicle.length*1.42:2.86),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}))
      shadow.rotation.x=-Math.PI/2;shadow.position.y=.044;m.body.add(shadow)
     }
     scene.add(m.body);cache.set(modelKey,m)
    }
    model=cache.get(modelKey);last=time;goal=zoom=1;phase=turn=slope=0
    dash?.reset()
   }
   const dt=clamp((time-last)/1000,0,.2)
   last=time
   const air=id==='plane'||id==='drone',car=id==='niva',walk=id==='walk'
   const dx=previous?p.x-previous.x:0,dz=previous?p.z-previous.z:0
   const travel=hypot(dx,dz)*(-dx*sin(yaw)-dz*cos(yaw)<0?-1:1)
   const change=previous?yaw-previous.yaw:0
   previous={x:p.x,y:p.y,z:p.z,yaw}
   const blend=1-Math.exp(-dt*10)
   turn+=((steer??clamp(change/max(.001,dt),-1,1))-turn)*blend
   phase+=travel*(walk?4.4:1.44)
   zoom+=(goal-zoom)*blend
   if(Math.abs(zoom-goal)<.001)zoom=goal
   const body=model.body,base=air?p.y:ground(p.x,p.z)
   const tilt=air?Math.atan2(p.y-(model.y??p.y),max(.4,Math.abs(travel))):
    Math.atan2(ground(p.x-sin(yaw),p.z-cos(yaw))-ground(p.x+sin(yaw),p.z+cos(yaw)),2)
   model.y=p.y
   slope+=(clamp(tilt,-.45,.45)-slope)*(dt?blend:air?0:1)
   const orbit=air?smooth(p.y,12000,150000):0
   const bank=air?turn*(id==='plane'?.76:.23)-attitude.bank*.46:walk?0:turn*(car?-.042:.32)*min(1,speed/15)
   body.position.set(p.x,base+(walk?.044*Math.abs(sin(phase)):0),p.z)
   body.rotation.set(walk?0:slope-orbit*1.3-(air?attitude.nose:0),yaw,bank,'YXZ')
   model.animate(dt,turn,phase,slope,travel)
   cam.clearViewOffset()
   cam.near=air?.32:.14;cam.fov=68;cam.updateProjectionMatrix()
   const az=yaw+gaze.yaw,external=smooth(zoom,0,.94)
   const elevation=clamp(.24*external+orbit*1.3-gaze.pitch,-1.42,1.55)
   const follow=vehicle?Math.max(7.6,vehicle.length*1.42+2.2):distance[id]
   const radius=follow*zoom*max(1,1.13/cam.aspect)
   axis.set(sin(az)*cos(elevation),sin(elevation),cos(az)*cos(elevation))
   anchor.set(p.x,p.y+(air?0:(base+(vehicle?vehicle.height*.52:.99)-p.y)*external),p.z)
   let reach=radius
   for(let d=.22;d<=radius+.4;d+=air?1:.32){
    const r=min(d,radius),x=p.x+r*axis.x,z=p.z+r*axis.z
    if(anchor.y+r*axis.y<ground(x,z)+.18||(!air&&blocked(x,z))){
     reach=max(0,r-(air?1:.32));break
    }
   }
   cam.position.copy(anchor).addScaledVector(axis,reach)
   const fraction=reach/follow,inside=1-smooth(fraction,.02,.31)
   const fade=smooth(fraction,air?.37:car?.26:.18,air?.65:.5)
   body.visible=fade>0
   model.paint.opacity=fade
   model.paint.transparent=fade<1
   cam.rotation.set(-elevation-.085*inside+(air?slope*.42:walk?0:slope)*inside,az,bank*(.09+.6*inside),'YXZ')
   const wet=air?mist(p.x,p.y,p.z,cloudBand(id==='plane',kph)):0
   if(air){
    sky??=weather(scene);sky.bank.visible=true
    sky.veil.position.copy(cam.position);sky.veil.material.opacity=wet;sky.veil.visible=wet>0
   }
   if((air||car)&&inside>0){
    dash??=cockpit(scene)
    const pane=dash.pane
    pane.visible=true;pane.material.opacity=inside
    pane.rotation.set(-.085-orbit*1.3+(air?slope*.42:slope),yaw,bank*.69,'YXZ')
    pane.scale.setScalar(1+reach/.87)
    pane.position.set(0,0,-.87-reach).applyQuaternion(pane.quaternion).add(cam.position)
    dash.draw(time/1000,dt,id,speed,turn,wet,p.y-ground(p.x,p.z),vehicle?.limit??120)
   }else if(dash)dash.pane.visible=false
  }
 }
}
