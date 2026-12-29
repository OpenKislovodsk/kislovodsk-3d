// Unsprung axles are separate from the damped cab. Local forward is -Z.
const {abs,min,max,sin,cos,sign}=Math
const clamp=(v,l,h)=>max(l,min(h,v))
export const track=1.45,base=1.82,radius=.84
export function suspension(){
 let pitch=0,roll=0,heave=0,vp=0,vr=0,vh=0,previous=0
 let y=0,vy=0,cooldown=0
 const wheels=[0,0,0,0]
 return function solve(dt,speed,steer,floor,approaching){
  if(!dt){pitch=roll=heave=vp=vr=vh=previous=y=vy=cooldown=0}
  const accel=clamp((speed-previous)/max(.016,dt),-9,8)
  previous=speed
  const support=max(...floor)
  const front=(floor[0]+floor[1])*.5,rear=(floor[2]+floor[3])*.5
  const left=(floor[0]+floor[2])*.5,right=(floor[1]+floor[3])*.5
  const mean=(front+rear)*.5
  // At speed preload the shocks before reaching the bonnet. Crawl
  // over it at low speed. Never use a building or a tree as a ramp.
  if(approaching&&abs(speed)>5.5&&cooldown<=0&&y<.12){
   vy=min(10,7.9+abs(speed)*.062)
   cooldown=1.65
   vh=-1.85
  }
  for(let time=min(.2,dt);time>0;){
   const h=min(time,1/120)
   time-=h;cooldown-=h
   vy-=13.8*h;y+=vy*h
   const bottom=max(0,support-.44)
   if(y<bottom){
    if(vy< -2)vh+=vy*.35
    y=bottom;vy=0
   }
   const load=clamp((accel*.034+steer*steer*.014),-.2,.19)
   const kick=clamp(vy*.016,-.11,.12)
   vp+=((load+kick+clamp((front-rear)/3.64,-.28,.28)-pitch)*62-vp*8.4)*h
   vr+=((clamp(-steer*speed*.022,-.18,.18)+clamp((right-left)/2.9,-.22,.22)-roll)*76-vr*9)*h
   vh+=((max(0,mean-y)-.012*abs(accel)-heave)*100-vh*8)*h
   pitch+=vp*h;roll+=vr*h;heave=clamp(heave+vh*h,-.29,.58)
  }
  for(let i=0;i<4;i++){
   const droop=heave-pitch*(i<2?-base:base)+roll*(i%2?track:-track)-.22
   wheels[i]=max(floor[i]-y,droop)
  }
  return {pitch,roll,heave,y,wheels}
 }
}
export function truckPath(p,yaw,speed,ground,vehicleAt){
 const u=sin(yaw),v=cos(yaw),dir=sign(speed)||1
 const origin=ground(p.x,p.z)
 function obstacle(x,z){
  const a=p.x+x*v+z*u,b=p.z-x*u+z*v
  const top=vehicleAt?.(a,b)?.top
  return top==null?0:clamp(top-origin,0,3.8)
 }
 const floor=[]
 for(const z of [-base,base])for(const x of [-track,track]){
  const h=ground(p.x+x*v+z*u,p.z-x*u+z*v)-origin
  floor.push(max(h,obstacle(x,z),obstacle(x,z+.53)-.2,obstacle(x,z-.53)-.2,
   obstacle(x*.43,z)-.35,obstacle(0,z)-.72,obstacle(0,0)-.7))
 }
 let approaching=false
 if(abs(speed)>5.5){
  const reach=base+abs(speed)*.38
  for(let d=reach;d>=base&&!approaching;d-=1.4)
   for(const x of [-track,0,track])if(obstacle(x,-dir*d)>.45){approaching=true;break}
 }
 return {floor,approaching}
}
