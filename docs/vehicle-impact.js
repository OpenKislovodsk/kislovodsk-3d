import {meetsVehicle,vehicleContact,carTop} from './walkTraffic.js?v=21323'
import {base,track,radius} from './truck-chassis.js?v=21130'
const {abs,min,max,hypot,sin,cos,atan2,exp}=Math
const clamp=(v,a,b)=>max(a,min(v,b))

// Local +Z points along a traffic vehicle. Keep damage on the individual
// instance, never on a shared car model or its immutable source buffer.
export function crumpleShader(source){
 return 'attribute vec4 carDamage;\n'+source.replace('#include <project_vertex>',`
  if(carDamage.x+carDamage.y>0.0){
   float crush=carDamage.x;
   float fold=sin(transformed.z*62.0+transformed.x*21.0)+0.4*sin(transformed.y*95.0);
   vec2 delta=transformed.xz-carDamage.zw;
   float dent=carDamage.y*(1.0-smoothstep(0.03,0.42,length(delta)));
   float roof=smoothstep(0.045,0.24,transformed.y);
   transformed.xz-=dent*carDamage.zw*(0.39+0.07*fold);
   transformed.y*=1.0-dent*(0.42+0.08*fold);
   transformed.x*=1.0+crush*(0.12+0.045*fold)*roof;
   transformed.y+=roof*fold*(0.021*crush+0.014*dent);
  }
  #include <project_vertex>`)
}

function underTyre(driver,p,height,lift,ground){
 for(const a of [-base,base])for(const b of [-track,track]){
  const x=driver.x+driver.dx*a+driver.dz*b,z=driver.z+driver.dz*a-driver.dx*b
  if(!meetsVehicle(x,z,p,radius*.65))continue
  const offset=(x-p.x)*p.dx+(z-p.z)*p.dz
  const roof=p.y+offset*Math.tan(p.slope??0)+carTop(x,z,p,height)
  if(ground(x,z)+lift<=roof+.08)return true
 }
 return false
}

// A detached body replaces its traffic or parking slot for the duration
// of the collision. Integrate in short steps even on a slow rendering frame.
export function vehicleImpacts(ground,blocked){
 const debris=[]
 function retire(i){
  const [body]=debris.splice(i,1)
  if(body.bay)body.bay.displaced=false
 }
 function contact(driver,speed,vehicle,pose,car,dimensions){
  if(!vehicle.mass)return false
  // Traffic reserves a safety gap. Test the actual body inside that gap.
  const [half,w,height]=dimensions
  const p={x:pose.x,z:pose.z,dx:pose.dx,dz:pose.dz,half,w,y:pose.y,slope:pose.slope}
  if(!vehicleContact(driver,p,ground))return false
  p.y??=ground(p.x,p.z)
  const truck=vehicle.truck
  if(truck&&!underTyre(driver,p,height,vehicle.lift??0,ground))return false
  const vx=driver.dx*speed-p.dx*(pose.velocity||0),vz=driver.dz*speed-p.dz*(pose.velocity||0)
  const relative=hypot(vx,vz)
  if(!truck&&relative<.3)return false
  const dx=p.x-driver.x,dz=p.z-driver.z
  const offset=dz*driver.dx-dx*driver.dz
  const side=Math.sign(abs(offset)>.08?offset:driver.dz*p.dx-driver.dx*p.dz)||1
  const mass=car.bus?3.8:car.truck?2.7:1
  const impulse=min(33,relative*1.35*vehicle.mass/(vehicle.mass+mass))
  const shove=truck?0:side*clamp(impulse*.78,3,22)
  const along=truck?0:Math.sign(speed||1)*impulse*.48
  const xHit=clamp((-dx*p.dz+dz*p.dx)/(2*half),-w/(2*half),w/(2*half))
  const zHit=clamp((-dx*p.dx-dz*p.dz)/(2*half),-.49,.49)
  if(debris.length>=24)retire(0)
  const body={
   x:p.x,z:p.z,dx:p.dx,dz:p.dz,yaw:atan2(p.dx,p.dz),half,w,height,
   y:p.y,slope:p.slope??0,roll:0,
   vx:driver.dx*along-driver.dz*shove,vz:driver.dz*along+driver.dx*shove,
   vy:truck?0:min(7,impulse*.29),spin:truck?0:side*min(5,impulse*.245),
   age:0,flatten:truck,crush:0,dent:0,xHit,zHit,scale:1,
   severity:truck?vehicle.mass/(vehicle.mass+.48):clamp(impulse/20,.15,1),
   model:car.model,rankModel:car.rankModel,bus:car.bus,truck:car.truck,taxi:car.taxi,
   tint:car.tint??car.color??0x888888,bay:car.parked?car:null
  }
  if(body.bay)body.bay.displaced=true
  debris.push(body)
  return true
 }
 function tick(dt,player){
  for(let i=debris.length-1;i>=0;i--){
   const b=debris[i]
   b.age+=dt
   const near=player&&hypot(player.x-b.x,player.z-b.z)<9
   if(b.age>14&&!near&&(!b.bay||!player||hypot(player.x-b.bay.x,player.z-b.bay.z)>18)){
    retire(i);continue
   }
   if(b.flatten){
    b.crush=b.severity*(1-exp(-b.age*11))
    b.scale=1-b.crush
    continue
   }
   b.dent=b.severity*(1-exp(-b.age*18))
   if(b.resting)continue
   for(let left=min(dt,.25);left>0;){
    const h=min(1/90,left)
    left-=h
    const x=b.x+b.vx*h,z=b.z+b.vz*h
    if(blocked(x,z)||ground(x,z)>b.y+.62){
     b.vx*=-.26;b.vz*=-.26;b.spin*=-.52
    }else{b.x=x;b.z=z}
    b.yaw+=b.spin*h;b.dx=sin(b.yaw);b.dz=cos(b.yaw)
    const span=b.half*.75
    const front=ground(b.x+span*b.dx,b.z+span*b.dz),rear=ground(b.x-span*b.dx,b.z-span*b.dz)
    const floor=max(ground(b.x,b.z),(front+rear)/2)+.025
    b.vy-=15*h;b.y+=b.vy*h
    const landed=b.y<=floor
    if(landed){
     b.y=floor;b.vy=b.vy< -1.6?-b.vy*.31:0
    }
    const damp=exp(-h*(landed?3.8:.73))
    b.vx*=damp;b.vz*=damp;b.spin*=damp
    b.slope=atan2(front-rear,span*2)+.031*b.vy
    b.roll=clamp(.19*b.spin,-.98,.98)*sin(b.age*5)
    if(landed)b.roll*=.42
    if(landed&&!b.vy&&hypot(b.vx,b.vz)<.04&&abs(b.spin)<.02){
     b.resting=true;b.roll=0;break
    }
   }
  }
 }
 function topAt(x,z,y){
  let top=null
  for(const b of debris)if(abs(b.y-y)<1.65&&meetsVehicle(x,z,b))
   top=max(top??-Infinity,b.y+((x-b.x)*b.dx+(z-b.z)*b.dz)*Math.tan(b.slope)+carTop(x,z,b,b.height*b.scale))
  return top
 }
 return {debris,contact,tick,topAt,obstructs:p=>debris.some(b=>b.scale>.22&&vehicleContact(p,b,ground))}
}
