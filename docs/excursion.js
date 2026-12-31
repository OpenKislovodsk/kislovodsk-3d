import {customRoad,isDragon,isSpecial,getRide,specialView} from './special-rides.js?v=21401'
import {atvLaunch} from './atv-launch.js?v=2742'
import {balloon} from './balloon.js?v=2112'
import {paraglider} from './paraglider.js?v=2129'
import {scenic} from './gorge-flight.js?v=2113'
import {vehicleSurface} from './walkTraffic.js?v=21323'
import * as T from './three.module.min.js'
import {driverCabin} from './cabins.js?v=2100'
import {readAsset} from './asset-store.js?v=2129'
import {carGeometry} from './vehicles.js?v=21323'
import {yardAssets} from './yard-assets.js?v=3'
import {pilotEye} from './su27.js?v=2112'
import {loadCharacter,hikerModel} from './characters.js?v=21323'
import {traveller} from './travellers.js?v=2129'
import {margin,cloudBand} from './drone.js?v=2113'
import {datum} from './flight-control.js?v=2113'
import {animals} from './wildlife.js?v=2112'
const {sin,cos,min,max,hypot,random}=Math
const {smoothstep:smooth,clamp}=T.MathUtils
const distance={balloon:32,paraglider:17,walk:3.4,bike:4.2,moto:4.6,atv:4.4,niva:7.6,plane:32,drone:18,quad:2.9}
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
 gradient.addColorStop(0,'#ffffffb8');gradient.addColorStop(.48,'#ecf3ff75');gradient.addColorStop(1,'#ffffff00')
 c.fillStyle=gradient;c.fillRect(0,0,128,128)
 const white=new T.Color(0xffffff)
 const bank=new T.Group(),material=new T.SpriteMaterial({map,depthWrite:false,opacity:.75})
 for(const [x,y,z] of clouds)for(let i=0;i<9;i++){
  const p=new T.Sprite(material)
  p.position.set(x+sin(i*4)*320,y+sin(i*7)*62,z+cos(i*4)*310)
  p.scale.set(680+240*cos(i),150+80*cos(i*1.4),1);bank.add(p)
 }
 const veil=new T.Mesh(new T.SphereGeometry(1,16,10),new T.MeshBasicMaterial({side:T.BackSide,transparent:true,depthWrite:false,fog:false}))
 veil.renderOrder=9000
 bank.add(veil);scene.add(bank)
 return {bank,veil,material,white}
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

export function excursion(scene,garage,timeCar,vehicleAt,setLift){
 const cache=new Map(),anchor=new T.Vector3(),seatPoint=new T.Vector3(),axis=new T.Vector3()
 let drawCabin,cabin,flares,driver=false,cabinFov=68
 let id,model,sky,dash,goal=1,zoom=1,last,phase,turn,slope,lean=0,previous,initialNear
 let trip=0,reverse=false
 let viewHeight,viewYaw,viewSlope,boom,boomLift,settling=false
 const axle=new T.Vector3(),pivot=new T.Vector3(),flat=new T.Quaternion()
 let launch,savedView
 function stop(cam){
  if(!id)return
  flares?.clear()
  if(id!=='delorean')model.body.visible=false
  if(isSpecial(id)){cache.delete(id);model=null}
  if(sky)sky.bank.visible=false
  if(dash)dash.pane.visible=false
  cam.near=initialNear;cam.updateProjectionMatrix()
  id=null;previous=null;cabin=null;driver=false;cabinFov=68
  viewHeight=viewYaw=viewSlope=boom=boomLift=undefined
  settling=false
 }
 return {
  stop,
  async loadRide(key){
   if(cache.has(key))return
   if(key==='walk'){
    const asset=await loadCharacter('hiker')
    if(asset)cache.set(key,hikerModel(asset))
    return
   }
   if(key==='moto'){cache.set(key,traveller(key));return}
   const name='mountain-bicycle'
   const [,file,length]=yardAssets[name]
   try{
    const bytes=await readAsset(new URL('./cars/yard/'+file+'.glb?v=12',import.meta.url))
    const bike=traveller(key,carGeometry(bytes).scale(length,length,length).rotateY(Math.PI))
    cache.set(key,bike)
   }catch(error){console.warn('Упрощённая модель '+name,error)}
  },
  updateSpeed(kph){if((id==='atv'||id==='moto')&&driver)model.body.userData.readout(kph)},
  get motorcycle(){return cache.get('moto')},
  flare(){if(id==='plane')(flares??=flareShow(scene)).start()},
  renderCabin(gl,cam,speed,night){
   gl.domElement.ownerDocument.body.classList.toggle('inCabin',id==='moto'&&driver||!!cabin||id==='delorean'&&timeCar().inside)
   if(!cabin)return
   drawCabin??=driverCabin()
   cabin.speed=speed;drawCabin(gl,cam,cabin,night,scene)
  },
  get animating(){return id&&(isSpecial(id)||id==='gunn'||id==='delorean'||id==='walk'||id==='quad'||id==='drone'||id==='plane'||zoom!==goal||settling||Math.abs(turn)>.001)},
  get first(){return !!id&&id!=='delorean'&&(driver||!model.body.visible)},
  get position(){return previous},
  get dashboard(){return {trip,reverse,slope,steering:turn}},
  get driver(){return driver},
  snapshot(){return {driver,zoom:goal,fov:cabinFov,trip,reverse}},
  resume(data){savedView=data},
  get inCabin(){return !!cabin||id==='delorean'&&timeCar().inside},
  toggleDriver(){if(isSpecial(id)||(id==='atv'||id==='moto')||id==='niva'||id==='drone'||id==='plane'||id==='gunn'||scenic(id)){driver=!driver;zoom=goal=driver?0:1}},
  resetZoom(){
   if(id==='delorean')return timeCar().resetZoom()
   driver=false;cabinFov=68
   goal=id==='quad'?0:1
  },
  wheel(delta){
   if(id==='delorean')return timeCar().wheel(delta)
   if(driver&&delta<=0){cabinFov=clamp(cabinFov+delta*.025,54,82);return}
   if(isSpecial(id)||(id==='atv'||id==='moto')||id==='niva'||id==='plane'||id==='drone'||id==='gunn'||scenic(id)){
    const next=clamp(goal+clamp(delta*.0018,-.52,.52),0,id==='niva'?1.65:3.8)
    driver=driver?delta<=0:next<.45||goal===.56&&delta<0
    goal=driver?0:max(.56,next)
    return
   }
   const minimum=0
   goal=clamp(goal+clamp(delta*.0018,-.52,.52),minimum,id==='niva'?1.65:scenic(id)?1.8:3.8)
  },
  view(cam,key,p,yaw,gaze,ground,blocked,attitude,speed,steer,time,kph,lift=0,hoof,gas,night=0){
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
   const pet=animals[key==='gunn'?'horse':key]
   const vehicle=key==='niva'?garage?.car:customRoad[key]
   const modelKey=vehicle?.key??key
   if(id!==key){
    stop(cam);id=key;initialNear=cam.near
    if(!cache.has(modelKey)){
     const m=isSpecial(id)?getRide(id):vehicle?garage.model:
      id==='balloon'?balloon():id==='paraglider'?paraglider():traveller(id==='gunn'?'horse':id)
     cache.set(modelKey,m)
    }
    const m=cache.get(modelKey)
    if(!m.body.parent){
     if(!isDragon(id)&&id!=='plane'&&id!=='drone'&&id!=='quad'&&!scenic(id)){
      const [c,map]=canvas(64,64),g=c.createRadialGradient(32,32,1,32,32,32)
      g.addColorStop(0,'#101420aa');g.addColorStop(1,'#10142000')
      c.fillStyle=g;c.fillRect(0,0,64,64)
      const shadow=new T.Mesh(new T.PlaneGeometry(pet?pet.scale*.81:vehicle?vehicle.width*1.7:1.24,pet?pet.scale*1.49:id==='walk'?1.1:vehicle?vehicle.length*1.42:2.86),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}))
      shadow.rotation.x=-Math.PI/2;shadow.position.y=.044;m.shadow=shadow;m.body.add(shadow)
     }
     scene.add(m.body)
    }
    model=cache.get(modelKey);last=time;goal=zoom=id==='quad'?0:1;phase=turn=slope=lean=trip=0;reverse=false
    launch=(id==='atv'||id==='moto')?atvLaunch():null
    dash?.reset()
    if(savedView){
     const state=savedView
     savedView=null
     driver=state.driver===true
     if(Number.isFinite(state.zoom))zoom=goal=clamp(state.zoom,0,3.8)
     if(driver)zoom=goal=0
     if(Number.isFinite(state.fov))cabinFov=clamp(state.fov,54,82)
     if(Number.isFinite(state.trip))trip=clamp(state.trip,0,1e8)
     reverse=state.reverse===true
    }
   }
   const dt=clamp((time-last)/1000,0,.2)
   last=time
   const quad=id==='quad',heli=id==='drone',tour=scenic(id)
   const air=quad||id==='plane'||heli||tour,car=id==='niva',walk=id==='walk'
   const dx=previous?p.x-previous.x:0,dz=previous?p.z-previous.z:0
   const travel=hypot(dx,dz)*(-dx*sin(yaw)-dz*cos(yaw)<0?-1:1)
   const motion=walk?{x:dx,z:dz,lift}:undefined
   if(vehicle&&travel){
    trip+=Math.abs(travel)
    reverse=travel<0
   }
   const change=previous?Math.atan2(sin(yaw-previous.yaw),cos(yaw-previous.yaw)):0
   const previousY=previous?.y
   previous={x:p.x,y:p.y,z:p.z,yaw}
   const blend=1-Math.exp(-dt*10)
   turn+=((steer??clamp(change/max(.001,dt),-1,1))-turn)*blend
   phase+=travel*(walk?4.4:1.44)
   zoom+=(goal-zoom)*blend
   if(Math.abs(zoom-goal)<.001)zoom=goal
   if(isSpecial(id)){
    specialView(model,id,cam,p,yaw,gaze,ground,blocked,{time,dt,zoom,first:driver,turn,travel,fov:cabinFov,night,vehicleAt,setLift})
    return
   }
   const body=model.body
   const support=vehicle&&vehicleSurface(ground,p.x,p.z,-sin(yaw),-cos(yaw),vehicle.length,vehicle.width)
   const base=support?.y??(air?p.y:ground(p.x,p.z)+(id==='gunn'?lift:0))
   const tilt=support?support.slope:air?Math.atan2(p.y-(previousY??p.y),max(.4,Math.abs(travel))):
    Math.atan2(ground(p.x-sin(yaw),p.z-cos(yaw))-ground(p.x+sin(yaw),p.z+cos(yaw)),2)
   slope+=(clamp(tilt,-.45,.45)-slope)*(dt?blend:air?0:1)
   if(id==='plane'&&p.pathPitch!=null)slope=p.pathPitch
   // The body faces -Z here, so the traffic roll changes sign.
   lean+=((support?-support.roll:0)-lean)*(viewHeight==null||Math.abs(travel)>15?1:blend)
   if(support){
    previous.y=base+vehicle.eye
    // Follow the road grade, but isolate the camera from short changes
    // in axle contact. Predict the vertical travel on a steady incline
    // so the camera does not trail the vehicle on long climbs.
    const grade=clamp(tilt,-.45,.45)
    if(viewHeight==null||Math.abs(travel)>15){
     viewHeight=base
     viewSlope=slope=grade
     viewYaw=yaw
     boom=boomLift=undefined
    }else{
     const damping=1-Math.exp(-dt*6)
     viewSlope+=(grade-viewSlope)*damping
     const predicted=viewHeight+travel*Math.tan(viewSlope)
     viewHeight=predicted+(base-predicted)*blend
     viewYaw+=Math.atan2(sin(yaw-viewYaw),cos(yaw-viewYaw))*(1-Math.exp(-dt*15))
     settling=Math.abs(viewHeight-base)>.002||Math.abs(viewSlope-grade)>.0005||Math.abs(sin(viewYaw-yaw))>.0005
    }
   }
   const orbit=air?smooth(p.y,12000,150000):0
   const jet=id==='plane',displayPitch=jet?Math.asin(sin(slope)):slope
   const riding=id==='gunn',atv=(id==='atv'||id==='moto')
   const bank=pet||id==='atv'?0:tour?turn*(id==='balloon'?.022:.37):quad?-attitude.bank:air?turn*(id==='plane'?.76:.23)-attitude.bank*.46:walk?0:turn*(car?-.042:.32)*min(1,speed/15)+lean
   const clearance=walk||id==='gunn'?lift:0
   body.position.set(p.x,base,p.z)
   if((walk||id==='gunn')&&model.shadow){
    model.shadow.position.y=.044-clearance
    model.shadow.material.opacity=1/(1+clearance)
   }
   body.rotation.set(p.landingPitch??(walk?0:(quad||tour?0:slope)-orbit*1.3-(air?attitude.nose:0)),yaw,bank,'YXZ')
   if(riding)body.userData.sleeves.visible=zoom<=.21
   if(atv){
    body.userData.rider.visible=zoom>.24
    // Resolve contact at the actual hub positions, including cross slopes.
    let center=0,grade=0,cross=0
    const wheels=body.userData.wheels
    for(const w of wheels){
     const x=w.s*.49,z=w.front?-.68:.68
     w.level=ground(p.x+x*cos(yaw)+z*sin(yaw),p.z-x*sin(yaw)+z*cos(yaw))
     center+=w.level/wheels.length
     grade+=w.level*(w.front?1:-1)/(wheels.length*.68)
     cross+=w.level*w.s/1.96
    }
    const roll=clamp(id==='moto'?bank:Math.atan(cross),-.4,.4)
    const angle=clamp(Math.atan(grade),-.45,.45)
    launch.step(dt,travel,turn,angle,gas)
    settling=launch.active
    body.position.y=center
    body.rotation.set(angle,yaw,roll,'YXZ')
    for(const w of wheels){
     const local=w.s*.49*sin(roll)*cos(angle)+(w.front?.68:-.68)*sin(angle)
     w.fork.position.y=clamp((w.level+.35-center-local)/(cos(roll)*cos(angle)),.22,.48)
    }
    // Keep the rear axle fixed in world space, including on cross slopes.
    const lift=launch.angle,load=launch.compression
    flat.copy(body.quaternion)
    let rearHeight=0
    for(const w of wheels)if(!w.front)rearHeight+=2*w.fork.position.y/wheels.length
    axle.set(0,rearHeight,.68)
    pivot.copy(axle).applyQuaternion(flat)
    body.rotateX(lift-Math.atan2(load,1.36))
    body.position.add(pivot).sub(axle.applyQuaternion(body.quaternion))
    for(const w of wheels)if(w.front)w.fork.position.y+=load
    body.userData.rider.rotation.x=-lift*.45-load
    // The soft contact shadow belongs to the road, not the tilted frame.
    model.shadow.position.set(p.x,center+.044,p.z)
    model.shadow.position.sub(body.position).applyQuaternion(flat.copy(body.quaternion).invert())
    model.shadow.rotation.x=-Math.PI/2-lift+Math.atan2(load,1.36)
   }
   if(id==='gunn')model.animate(dt,turn,phase,displayPitch,travel,kph,lift,hoof)
   else model.animate(dt,turn,phase,displayPitch,travel,speed,p.gear,motion)
   const seatBlend=1-smooth(zoom,.1,.56)
   if(id==='gunn')body.userData.rider.visible=zoom>.21
   if(id==='plane')flares?.step(dt,body,speed)
   cam.clearViewOffset()
   cam.near=air?.32:pet?.055:.14;cam.fov=driver?cabinFov:68;cam.updateProjectionMatrix()
   const az=(vehicle?viewYaw:yaw)+gaze.yaw,external=smooth(zoom,0,.94)
   const offset=riding?.23-slope:atv?.255-slope-launch.angle*.54*seatBlend:tour?(driver?.42:.29):vehicle?(driver?0:.14)-viewSlope:air&&driver?0:.24*external
   let elevation=clamp(offset+(jet?0:orbit*1.3)-gaze.pitch,-1.42,1.55)
   const follow=vehicle?Math.max(7.6,vehicle.length*1.42+2.2):pet?.follow??distance[id]
   const radius=follow*zoom*max(1,1.13/cam.aspect)
   axis.set(sin(az)*cos(elevation),sin(elevation),cos(az)*cos(elevation))
   anchor.set(p.x,p.y+(air?0:(base+(pet?pet.eye*.77:.99)-p.y)*external),p.z)
   if(tour){
    anchor.y+=id==='balloon'?10:2.9
    if(driver){
     const eye=id==='balloon'?[.44,1.58,-.24]:[0,.7,-.25]
     anchor.set(...eye).applyQuaternion(body.quaternion).add(body.position)
    }
   }else if(riding||atv){
    const high=atv?1.59:2.35,low=atv?.94:1.56
    anchor.set(0,low+(high-low)*seatBlend,(atv?.32:.095)*seatBlend).applyQuaternion(body.quaternion).add(body.position)
   }else if((heli||jet)&&seatBlend){
    if(heli)seatPoint.set(.49,.12,-2.4)
    else seatPoint.set(...pilotEye)
    anchor.lerp(seatPoint.applyQuaternion(body.quaternion).add(body.position),seatBlend)
   }else if(vehicle){
    anchor.y=max(viewHeight,base-.55)+vehicle.height+.7
    const seat=vehicle.length*.36,left=vehicle.width*.24
    seatPoint.set(p.x-seat*sin(yaw)-left*cos(yaw),viewHeight+vehicle.eye+seat*sin(viewSlope),p.z-seat*cos(yaw)+left*sin(yaw))
    anchor.lerp(seatPoint,seatBlend)
   }
   if(jet){
    axis.set(sin(gaze.yaw)*cos(elevation),sin(elevation),cos(gaze.yaw)*cos(elevation)).applyQuaternion(body.quaternion)
   }
   // Lift the boom above a rising shoulder before testing the line of sight.
   // A single sample on a slope must not snap the camera onto the roof.
   if(vehicle&&!driver&&radius>0){
    const horizontal=radius*cos(elevation)
    const count=Math.ceil(horizontal/.48)
    let rise=-Infinity
    for(let i=1;i<=count;i++){
     const run=horizontal*i/count
     const y=ground(anchor.x+run*sin(az),anchor.z+run*cos(az))
     rise=max(rise,(y+.52-anchor.y)/run)
    }
    if(rise>Math.tan(elevation)){
     elevation=clamp(Math.atan(rise),elevation,1.55)
     axis.set(sin(az)*cos(elevation),sin(elevation),cos(az)*cos(elevation))
    }
   }
   let reach=radius
   for(let d=.22;d<=radius+.4;d+=air?1:.32){
    const r=min(d,radius),x=anchor.x+r*axis.x,z=anchor.z+r*axis.z
    if(anchor.y+r*axis.y<ground(x,z)+(pet?.08:.18)||(!air&&blocked(x,z))){
     reach=max(0,r-(air?1:.32));break
    }
   }
   if(vehicle&&!driver){
    // Ease back out after a wall. As the boom retracts, lift the camera
    // over the roof progressively instead of snapping to a second view.
    const available=reach
    boom=boom==null?reach:min(reach,boom+(reach-boom)*blend)
    reach=boom
    const lift=1-smooth(reach,0,vehicle.length*.5+1)
    boomLift=boomLift==null||Math.abs(lift-boomLift)<.0001?lift:boomLift+(lift-boomLift)*blend
    settling=settling||available-boom>.002||Math.abs(lift-boomLift)>.001
    anchor.y+=boomLift*1.5*(1-seatBlend)
   }
   cam.position.copy(anchor).addScaledVector(axis,reach)
   const cockpit=vehicle||heli||id==='plane'||tour
   const fraction=reach/follow,inside=tour?Number(driver):cockpit?seatBlend:1-smooth(fraction,.02,.31)
   if(id==='balloon')model.showPilot?.(!driver)
   const fade=riding||atv||id==='balloon'?1:cockpit?1-inside:smooth(fraction,air?.37:car?.26:.18,air?.65:.5)
   body.visible=fade>0
   model.paint.opacity=fade
   model.paint.transparent=fade<1
   const pitch=riding||atv?-.034*seatBlend:tour?-.04:air&&driver?-.085:vehicle?(driver?-.085:-.025-.695*boomLift):-.085*inside+(air?slope*.42:walk?0:slope)*inside
   cam.rotation.set(-elevation+pitch,az,bank*(.09+.6*inside),'YXZ')
   if(jet){
    // Both chase and pilot views share the airframe's local up through a loop.
    cam.rotation.set(-elevation-.085*inside,gaze.yaw,0,'YXZ')
    cam.quaternion.premultiply(body.quaternion)
   }
   if(quad){
    // С места пилота видны наклон при разгоне и торможении и крен.
    cam.rotation.set(-elevation-orbit*1.3-attitude.nose*inside,az,bank*(.09+.91*inside),'YXZ')
   }
   const wet=air?mist(p.x,p.y,p.z,cloudBand(id==='plane',kph)):0
   if(air){
    sky??=weather(scene);sky.bank.visible=true
    const light=scene.fog?.color??sky.white
    const daylight=smooth(.035,.36,light.g)
    sky.material.color.copy(light).lerp(sky.white,daylight*.85+.16)
    sky.material.opacity=(.22+.47*daylight)*(1-.65*smooth(540,1950,p.y))
    sky.veil.position.copy(cam.position);sky.veil.material.opacity=wet;sky.veil.visible=wet>0
   }
   if(!quad&&!tour&&(air||car)&&inside>0){
    dash??=windshield(scene)
    const pane=dash.pane
    pane.visible=true;pane.material.opacity=inside
    pane.rotation.set(-.085-orbit*1.3+(air?slope*.42:viewSlope),vehicle?viewYaw:yaw,bank*.69,'YXZ')
    if(jet){pane.quaternion.copy(body.quaternion);pane.rotateX(-.085)}
    pane.scale.setScalar(1+reach/.87)
    pane.position.set(0,0,-.87-reach).applyQuaternion(pane.quaternion).add(cam.position)
    const agl=vehicle?vehicle.eye:p.y-ground(p.x,p.z)
    const alt=air?p.y+datum:agl
    dash.draw(time/1000,dt,car,speed,wet,agl)
    const inverted=jet&&cos(slope)<0
    cabin={key:modelKey,trip,orientation:pane.quaternion,opacity:inside,reverse:travel<0,speed,alt,yaw:vehicle?viewYaw:inverted?yaw+Math.PI:yaw,bank:bank+(inverted?Math.PI:0),slope:vehicle?viewSlope:jet?displayPitch:slope,turn,limit:vehicle?.limit??(id==='plane'?1235:300)}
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
