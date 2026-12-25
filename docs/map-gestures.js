function pairGeometry(points){
 const [[x,y],[u,v]]=points.values()
 return {x:(x+u)/2,y:(y+v)/2,r:Math.hypot(u-x,v-y),angle:Math.atan2(v-y,u-x)}
}

// A single touch pans. Two touches transform a shared starting view, so
// processing the two pointer events separately never doubles the movement.
export function mapGestures({history,read,write,pan,orbit,zoom,rotatesMap,rotationGlide}){
 const points=new Map()
 let start,rot,moved,remaining,pair
 function beginPair(){
  pair={...pairGeometry(points),view:read()}
 }
 function down(e){
  history.begin(e.timeStamp)
  remaining=null
  start=[e.clientX,e.clientY]
  points.set(e.pointerId,start)
  moved=points.size>1
  rot=e.pointerType!=='touch'&&rotatesMap(e)
  if(points.size===2)beginPair()
  else pair=null
 }
 function move(e){
  if(!points.has(e.pointerId))return
  if(points.size>2){
   points.set(e.pointerId,[e.clientX,e.clientY])
   return
  }
  const [x,y]=points.get(e.pointerId),dx=e.clientX-x,dy=e.clientY-y
  if(!dx&&!dy)return
  if(remaining){
   if(Math.hypot(e.clientX-remaining[0],e.clientY-remaining[1])<4)return
   history.begin(e.timeStamp)
   remaining=null
  }
  if(!moved&&Math.hypot(start[0]-e.clientX,start[1]-e.clientY)>4)moved=true
  if(!moved&&e.pointerType==='touch')return
  points.set(e.pointerId,[e.clientX,e.clientY])
  if(points.size===2){
   const next=pairGeometry(points)
   if(pair.r<10||next.r<10){beginPair();history.begin(e.timeStamp);return}
   const angle=next.angle-pair.angle
   write(pair.view)
   pan(next.x-pair.x,next.y-pair.y)
   orbit(Math.atan2(Math.sin(angle),Math.cos(angle)),0)
   zoom(pair.r/next.r)
  }else if(rot)orbit(-dx*.006,dy*.005)
  else pan(dx,dy)
  history.record(e.timeStamp)
 }
 function up(e){
  if(!points.delete(e.pointerId))return false
  if(points.size){
   if(points.size===2){beginPair();history.begin(e.timeStamp)}
   else remaining=points.values().next().value
   return false
  }
  if(moved){
   history.release(e.timeStamp)
   if(rot&&!pair)rotationGlide()
  }
  return !moved&&e.button===0&&!e.shiftKey
 }
 function cancel(){points.clear();remaining=pair=null;moved=true}
 return {points,down,move,up,cancel,get moved(){return moved}}
}
