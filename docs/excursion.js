import {vehicleSurface} from './walkTraffic.js?v=369'
import * as T from './three.module.min.js'
import {driverCabin} from './cabins.js?v=370'
import {readAsset} from './asset-store.js?v=20'
import {carGeometry} from './vehicles.js?v=377'
import {yardAssets} from './yard-assets.js?v=3'
import {pilotEye} from './su27.js?v=2'
import {traveller} from './travellers.js?v=261'
import {animals} from './wildlife.js?v=260'
import {margin,cloudBand} from './drone.js?v=230'
const {sin,cos,min,max,hypot,random}=Math
const {smoothstep:smooth,clamp}=T.MathUtils
const distance={walk:3.4,bike:4.2,moto:4.6,niva:7.6,plane:32,drone:18,quad:2.9}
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
function windshield(scene){
 const [c,map]=canvas(1024,512)
 map.generateMipmaps=false;map.minFilter=T.LinearFilter
 const pane=new T.Mesh(new T.PlaneGeometry(2.4,1.2),new T.MeshBasicMaterial({map,transparent:true,fog:false,depthWrite:false}))
 pane.renderOrder=9100;scene.add(pane)
 const marks=[]
 let next=0,painted=0,flow=0
 function circle(x,y,r,color){
  c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=color;c.fill()
 }
 function line(x,y,u,v,width,color){
  c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.lineWidth=width;c.strokeStyle=color;c.stroke()
 }
 return {pane,reset(){marks.length=0;next=flow=0},draw(t,dt,car,speed,wet,alt){
  const wind=min(1,speed/900)
  flow+=dt*(.25+wind*1.6)
  const count=dt*(wet*56+min(1,speed/90)*(alt<320?1.1:.25))
  for(let n=count+random();!car&&marks.length<110&&n>=1;n--){
   marks.push({x:110+random()*804,y:70+random()*307,r:1.6+random()*4,flow,start:t,bug:wet<.1&&random()<.29})
  }
  if(t<next||next&&!marks.length&&!painted)return
  next=car?Infinity:t+1/(wet?30:18)
  c.clearRect(0,0,1024,512)
  const tint=c.createLinearGradient(0,0,0,410)
  tint.addColorStop(0,'#4289ad62');tint.addColorStop(.52,'#addff414');tint.addColorStop(1,'#ffffff24')
  c.fillStyle=tint;c.fillRect(0,0,1024,410)
  for(let i=marks.length-1;i>=0;i--){
   let {x,y,r,start,bug}=marks[i]
   const age=t-start,drift=(flow-marks[i].flow)*r*.23
   if(age>8||(!bug&&drift>2.6)){marks.splice(i,1);continue}
   c.globalAlpha=1-smooth(age,2,8)
   if(bug){
    for(let n=0;n<9;n++)circle(x+sin(n*8)*r*1.6,y+cos(n)*r,.9,'#574120aa')
    line(x,y,x+2,y-2*r,r,'#624728ac')
   }else{
    // Water is dragged up and outwards along the curved canopy.
    const dx=(x-512)*.45,dy=(y-355)*.43-38
    const tail=max(0,drift-min(.68,.1+wind*.58))
    c.globalAlpha*=1-smooth(drift,1.3,2.6)
    let u=x+dx*tail,v=y+dy*tail-21*tail*tail
    for(let j=1;j<=4;j++){
     const a=tail+(drift-tail)*j/4,b=x+dx*a,h=y+dy*a-21*a*a
     line(u,v,b,h,r*j*.34,'#49647c3d')
     line(u,v-1,b,h-1,r*j*.15,'#edfbff85')
     u=b;v=h
    }
    x=u;y=v
    circle(x,y,r,'#344e6077');circle(x,y-1,r*.88,'#caeaff90');circle(x-r*.28,y-r*.47,r*.3,'white')
   }
  }
  c.globalAlpha=1
  painted=marks.length
  map.needsUpdate=true
 }}
}

export function excursion(scene,garage,timeCar){
 const cache=new Map(),rides=new Map(),anchor=new T.Vector3(),axis=new T.Vector3(),eye=new T.Vector3()
 let drawCabin,cabin,flares,driver=false
 let id,model,sky,dash,goal=1,zoom=1,last,phase,turn,slope,previous,initialNear
 function stop(cam){
  if(!id)return
  flares?.clear()
  if(id!=='delorean')model.body.visible=false
  if(sky)sky.bank.visible=false
  if(dash)dash.pane.visible=false
  cam.near=initialNear;cam.updateProjectionMatrix()
  id=null;previous=null;cabin=null;driver=false
 }
 return {
  stop,
  async loadRide(key){
   if(cache.has(key)||rides.has(key))return
   const name=key==='moto'?'enduro-motorcycle':'mountain-bicycle'
   const [,file,length]=yardAssets[name]
   try{
    const bytes=await readAsset(new URL('./cars/yard/'+file+'.glb?v=12',import.meta.url))
    rides.set(key,carGeometry(bytes).scale(length,length,length).rotateY(Math.PI))
   }catch(error){console.warn('Упрощённая модель '+name,error)}
  },
  flare(){if(id==='plane')(flares??=flareShow(scene)).start()},
  renderCabin(gl,cam,speed,night){
   gl.domElement.ownerDocument.body.classList.toggle('inCabin',!!cabin||id==='delorean'&&timeCar().inside)
   if(!cabin)return
   drawCabin??=driverCabin()
   cabin.speed=speed;drawCabin(gl,cam,cabin,night,scene)
  },
  get animating(){return id&&(id==='horse'||id==='delorean'||id==='quad'||id==='drone'||id==='plane'||zoom!==goal||Math.abs(turn)>.001)},
  get first(){return !!id&&id!=='delorean'&&!model.body.visible},
  get position(){return previous},
  get driver(){return driver},
  get inCabin(){return !!cabin||id==='delorean'&&timeCar().inside},
  toggleDriver(){
   if(id==='niva'||id==='drone'||id==='plane'){
    driver=!driver;goal=driver?0:1
   }
  },
  wheel(delta){
   if(id==='delorean')return timeCar().wheel(delta)
   const cockpit=id==='niva'||id==='drone'||id==='plane'
   const next=clamp(goal+clamp(delta*.0018,-.52,.52),0,id==='niva'?1.65:3.8)
   // Keep intermediate positions inside the fuselage transient.
   if(cockpit){
    driver=driver?delta<=0:next<.45||goal===.56&&delta<0
    goal=driver?0:max(.56,next)
   }else goal=next
  },
  view(cam,key,p,yaw,gaze,ground,blocked,attitude,speed,steer,time,kph,lift=0,hoof){
   if(key==='delorean'){
    if(id!==key){stop(cam);id=key;initialNear=cam.near}
    const car=timeCar()
    car.view(cam,p,yaw,gaze,attitude,time,speed)
    previous=car.position
    const wet=mist(p.x,p.y,p.z,cloudBand(false,kph))
    sky??=weather(scene);sky.bank.visible=true
    sky.veil.position.copy(cam.position);sky.veil.material.opacity=wet;sky.veil.visible=wet>0
    return
   }
   const pet=animals[key]
   const vehicle=key==='niva'?garage?.car:null
   const modelKey=vehicle?.key??key
   if(id!==key){
    stop(cam);id=key;initialNear=cam.near
    if(!cache.has(modelKey)){
     const m=vehicle?garage.model:traveller(id,rides.get(id))
     rides.delete(id)
     if(id!=='plane'&&id!=='drone'&&id!=='quad'){
      const [c,map]=canvas(64,64),g=c.createRadialGradient(32,32,1,32,32,32)
      g.addColorStop(0,'#101420aa');g.addColorStop(1,'#10142000')
      c.fillStyle=g;c.fillRect(0,0,64,64)
      const shadow=new T.Mesh(new T.PlaneGeometry(pet?pet.scale*.81:vehicle?vehicle.width*1.7:1.24,pet?pet.scale*1.49:id==='walk'?1.1:vehicle?vehicle.length*1.42:2.86),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}))
      shadow.rotation.x=-Math.PI/2;shadow.position.y=.044;m.body.add(shadow);m.shadow=shadow
     }
     scene.add(m.body);cache.set(modelKey,m)
    }
    model=cache.get(modelKey);last=time;goal=zoom=id==='quad'?0:1;phase=turn=slope=0
    dash?.reset()
   }
   const dt=clamp((time-last)/1000,0,.2)
   last=time
   const quad=id==='quad',heli=id==='drone',air=quad||id==='plane'||heli,car=id==='niva',walk=id==='walk'
   const dx=previous?p.x-previous.x:0,dz=previous?p.z-previous.z:0
   const travel=hypot(dx,dz)*(-dx*sin(yaw)-dz*cos(yaw)<0?-1:1)
   const change=previous?yaw-previous.yaw:0
   previous={x:p.x,y:p.y,z:p.z,yaw}
   const blend=1-Math.exp(-dt*10)
   turn+=((steer??clamp(change/max(.001,dt),-1,1))-turn)*blend
   phase+=travel*(walk?4.4:1.44)
   zoom+=(goal-zoom)*blend
   if(Math.abs(zoom-goal)<.001)zoom=goal
   const body=model.body
   const support=vehicle&&vehicleSurface(ground,p.x,p.z,-sin(yaw),-cos(yaw),vehicle.length,vehicle.width)
   const base=support?.y??(air?p.y:ground(p.x,p.z)+(id==='horse'?lift:0))
   if(id==='horse')model.shadow.position.y=.044-lift
   const tilt=support?support.slope:air?Math.atan2(p.y-(model.y??p.y),max(.4,Math.abs(travel))):
    Math.atan2(ground(p.x-sin(yaw),p.z-cos(yaw))-ground(p.x+sin(yaw),p.z+cos(yaw)),2)
   model.y=p.y
   slope+=(clamp(tilt,-.45,.45)-slope)*(dt?blend:air?0:1)
   if(id==='plane'&&p.pathPitch!=null)slope=p.pathPitch
   if(support){slope=tilt;previous.y=base+vehicle.eye}
   const orbit=air?smooth(p.y,12000,150000):0
   const bank=pet?0:quad?-attitude.bank:air?turn*(id==='plane'?.76:.23)-attitude.bank*.46:walk?0:turn*(car?-.042:.32)*min(1,speed/15)
   body.position.set(p.x,base+(walk?.044*Math.abs(sin(phase)):0),p.z)
   body.rotation.set(walk?0:(quad?0:slope)-orbit*1.3-(air?attitude.nose:0),yaw,bank,'YXZ')
   const jet=id==='plane',cockpit=jet||heli||car
   const displayPitch=jet?Math.asin(sin(slope)):slope
   model.animate(dt,turn,phase,displayPitch,travel,kph,lift,hoof)
   let inside=cockpit?1-smooth(zoom,.01,.46):0
   if(id==='plane')flares?.step(dt,body,speed)
   cam.clearViewOffset()
   cam.near=air?.32:pet?.055:.14;cam.fov=68;cam.updateProjectionMatrix()
   const external=smooth(zoom,0,.94),az=yaw+gaze.yaw+(pet?(id==='squirrel'?.53:.29)*external:0)
   const offset=vehicle ? .14*(1-inside)-slope:(pet?.36:.24)*external
   const elevation=clamp(offset+(jet?0:orbit*1.3)-gaze.pitch,-1.42,1.55)
   const follow=vehicle?Math.max(7.6,vehicle.length*1.42+2.2):pet?.follow??distance[id]
   const radius=follow*zoom*max(1,1.13/cam.aspect)
   axis.set(sin(az)*cos(elevation),sin(elevation),cos(az)*cos(elevation))
   anchor.set(p.x,p.y+(air?0:(base+(pet?pet.eye*.77:.99)-p.y)*external),p.z)
   if(vehicle)anchor.y=base+vehicle.height+.7
   if(jet){
    axis.set(sin(gaze.yaw)*cos(elevation),sin(elevation),cos(gaze.yaw)*cos(elevation)).applyQuaternion(body.quaternion)
   }
   if(cockpit&&inside){
    if(vehicle){
     const seat=vehicle.length*.36,left=vehicle.width*.24
     eye.set(p.x-seat*sin(yaw)-left*cos(yaw),base+vehicle.eye+seat*sin(slope),p.z-seat*cos(yaw)+left*sin(yaw))
    }else{
     if(jet)eye.set(...pilotEye)
     else eye.set(.49,.12,-1.85)
     eye.applyQuaternion(body.quaternion).add(body.position)
    }
    anchor.lerp(eye,inside)
   }
   let reach=radius
   for(let d=.22;d<=radius+.4;d+=air?1:.32){
    const r=min(d,radius),x=anchor.x+r*axis.x,z=anchor.z+r*axis.z
    if(anchor.y+r*axis.y<ground(x,z)+(pet?.08:.18)||(!air&&blocked(x,z))){
     reach=max(0,r-(air?1:.32));break
    }
   }
   if(vehicle&&!inside&&reach<vehicle.length*.5+1){
    // Keep the outside view above the roof when a wall shortens the boom.
    // A camera obstruction must never change the selected driving mode.
    reach=0
    anchor.y=base+vehicle.height+2.2
   }
   cam.position.copy(anchor).addScaledVector(axis,reach)
   const fraction=reach/follow
   if(!cockpit)inside=1-smooth(fraction,.02,.31)
   if(id==='horse')body.userData.rider.visible=fraction>.21
   const fade=id==='horse'?1:cockpit?smooth(zoom,.34,.55):smooth(fraction,air?.37:.18,air?.65:.5)
   body.visible=fade>0
   model.paint.opacity=fade
   model.paint.transparent=fade<1
   const pitch=vehicle?T.MathUtils.lerp(reach||inside?-.025:-.72,-.085,inside):(-.085+(heli||walk?0:slope))*inside
   cam.rotation.set(-elevation+pitch,az,bank*(.09+.6*inside),'YXZ')
   if(jet){
    // Both chase and pilot views share the airframe's local up through a loop.
    cam.rotation.set(-elevation-.085*inside,gaze.yaw,0,'YXZ')
    cam.quaternion.premultiply(body.quaternion)
   }
   if(quad){
    cam.rotation.set(-elevation-orbit*1.3-attitude.nose*inside,az,bank*(.09+.91*inside),'YXZ')
   }
   const wet=air?mist(p.x,p.y,p.z,cloudBand(id==='plane',kph)):0
   if(air){
    sky??=weather(scene);sky.bank.visible=true
    sky.veil.position.copy(cam.position);sky.veil.material.opacity=wet;sky.veil.visible=wet>0
   }
   if(!quad&&(air||car)&&inside>0){
    dash??=windshield(scene)
    const pane=dash.pane
    pane.visible=true;pane.material.opacity=inside
    pane.rotation.set(-.085-orbit*1.3+(air&&id!=='plane'?slope*.42:slope),yaw,bank*.69,'YXZ')
    if(jet){pane.quaternion.copy(body.quaternion);pane.rotateX(-.085)}
    pane.scale.setScalar(1+reach/.87)
    pane.position.set(0,0,-.87-reach).applyQuaternion(pane.quaternion).add(cam.position)
    const alt=vehicle?vehicle.eye:p.y-ground(p.x,p.z)
    dash.draw(time/1000,dt,car,speed,wet,alt)
    const inverted=jet&&cos(slope)<0
    cabin={key:modelKey,orientation:pane.quaternion,opacity:inside,reverse:travel<0,speed,alt,yaw:inverted?yaw+Math.PI:yaw,bank:bank+(inverted?Math.PI:0),slope:displayPitch,turn,limit:vehicle?.limit??(id==='plane'?1235:300)}
   }else{
    cabin=null
    if(dash)dash.pane.visible=false
   }
  }
 }
}

// A fixed pool draws the entire burst in one pass. Each pair leaves in the
// aircraft's local frame, then drifts independently while the pilot turns.
function flareShow(scene){
 const count=10,samples=42
 const geometry=new T.BufferGeometry()
 const attribute=(name,n)=>{
  const a=new T.BufferAttribute(new Float32Array(count*samples*n),n)
  geometry.setAttribute(name,a);return a
 }
 const positions=attribute('position',3),style=attribute('style',3)
 const points=new T.Points(geometry,new T.ShaderMaterial({
  transparent:true,depthWrite:false,
  vertexShader:`
   attribute vec3 style;
   varying vec2 tint;
   void main(){
    vec4 p=modelViewMatrix*vec4(position,1.);
    gl_Position=projectionMatrix*p;
    gl_PointSize=clamp(style.x/max(1.,-p.z),2.,150.);
    tint=style.yz;
   }`,
  fragmentShader:`
   varying vec2 tint;
   void main(){
    float r=length(gl_PointCoord-.5)*2.;
    float core=1.-smoothstep(.07,.24,r);
    vec3 fire=mix(vec3(1.,.34,.045),vec3(1.,1.,.84),core);
    vec3 color=mix(vec3(.86,.81,.77),fire,tint.y);
    gl_FragColor=vec4(color,tint.x*(1.-smoothstep(0.,1.,r))*(.63+.37*core));
   }`
 }))
 points.frustumCulled=false;points.visible=false;scene.add(points)
 const tracks=Array.from({length:count},()=>({origin:new T.Vector3(),v:new T.Vector3()}))
 let elapsed=0
 return {
  start(){if(!points.visible){elapsed=0;points.visible=true}},
  clear(){points.visible=false},
  step(dt,body,speed){
   if(!points.visible)return
   elapsed+=dt
   if(elapsed>3.5){points.visible=false;return}
   let n=0
   tracks.forEach(({origin,v},i)=>{
    const pair=i>>1,side=i%2?1:-1,age=elapsed-pair*.19
    if(age<0||age>=2.7)return
    if(age<=dt){
     origin.set(side*2.15,-.55,7.5).applyQuaternion(body.quaternion).add(body.position)
     v.set(side*(19+pair*4),6-pair*4,24-speed/3.6).applyQuaternion(body.quaternion)
    }
    for(let j=0;j<samples;j++){
     const lag=j*.027,t=age-lag
     if(t<0)break
     const drag=(1-Math.exp(-1.35*t))/1.35
     positions.setXYZ(n,origin.x+v.x*drag,origin.y+v.y*drag-4.9*t*t,origin.z+v.z*drag)
     const hot=Math.exp(-lag*15),fade=1-smooth(age,1.25,2.7)
     style.setXYZ(n++,650+4700*hot+2400*lag,fade*(.17+.83*hot)*(1-lag/1.12),hot)
    }
   })
   geometry.setDrawRange(0,n)
   positions.needsUpdate=style.needsUpdate=true
  }
 }
}
