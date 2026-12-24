const {abs,cos,sin,hypot}=Math

function heightOverlap(feet,person){
 return feet<person.y+person.height&&feet+1.55>person.y+.08
}

function inWay(player,person){
 if(person.key==null||!heightOverlap(player.y,person))return false
 const dx=player.x-person.x,dz=player.z-person.z
 const forward=dx*sin(person.yaw)+dz*cos(person.yaw)
 const lateral=dx*cos(person.yaw)-dz*sin(person.yaw)
 return forward>=-.04&&forward<person.radius+.42&&abs(lateral)<person.radius+.03
}

// Nearby people are tracked before frustum culling so turning away cannot
// remove a collider. A delayed group keeps its place on its original path.
export function pedestrianContacts(){
 const actors=[],holds=new Set(),clocks=new Map()
 let focus,previous,nearest=null,lastSpoken=-Infinity,said=null,since=0,holdStep=0
 function begin(t,player,mapFocus=player){
  holdStep=previous!=null?Math.max(0,t-previous):0
  previous=t;focus=mapFocus
  holds.clear();nearest=null
  if(player&&!player.half)for(const person of actors){
   if(!inWay(player,person))continue
   holds.add(person.key)
   if(person.child)continue
   const distance=hypot(person.x-player.x,person.z-player.z)
   if(!nearest||person.id===said||nearest.id!==said&&distance<nearest.distance)nearest={...person,distance}
  }
  actors.length=0
  // Time can run normally again after the group leaves the sampled area.
  for(const [key,clock] of clocks)if(t-clock.seen>2&&!holds.has(key))clocks.delete(key)
 }
 function observe(w,key,female){
  if(!focus||abs(w.x-focus.x)>5||abs(w.z-focus.z)>5)return
  const radius=w.child?.44:w.seated?.56:.57
  actors.push({key,id:w.seed,x:w.x,y:w.y,z:w.z,yaw:w.yaw,radius,
   height:w.seated?1.21:w.child?1.22:1.77,child:w.child,female})
 }
 function blocked(x,z,feet,from){
  for(const a of actors){
   const dx=x-a.x,dz=z-a.z,dist=dx*dx+dz*dz
   if(dist>=a.radius*a.radius||!heightOverlap(feet??a.y,a))continue
   // If a scene change spawned the player inside a body, permit a step out.
   if(from){
    const bx=from.X-a.x,bz=from.Z-a.z,current=bx*bx+bz*bz
    if(current<a.radius*a.radius&&dist>current&&(x-from.X)*bx+(z-from.Z)*bz>=0)continue
   }
   return true
  }
  return false
 }
 function stepTime(key,t){
  const held=holds.has(key)
  let state=clocks.get(key)
  if(!held&&!state)return t
  if(!state){state={delay:0,seen:t};clocks.set(key,state)}
  if(held)state.delay+=holdStep
  state.seen=t
  return t-state.delay
 }
 function speak(t){
  const id=nearest?.id??null
  if(id!==said){said=id;since=t}
  if(!nearest||t-since<.6||t-lastSpoken<4.8||since<lastSpoken)return null
  lastSpoken=t
  return nearest
 }
 return {begin,observe,blocked,stepTime,speak,held:key=>holds.has(key),get delay(){return holdStep}}
}
