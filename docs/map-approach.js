// Frame the entire building, even when the click lands on a roof edge.
export function approachView({point,rec,building},eye,dist,yaw,width,height){
 let {x,z}=point
 let radius=42,pitch=.34
 if(rec){
  x=rec.x;z=rec.z
  radius=Math.max(42,rec.r||0)
  pitch=Math.max(.3,Math.min(.58,rec.p||.4))
 }else if(building){
  const outline=building[5]
  let left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity
  for(let i=0;i<outline.length;i+=2){
   left=Math.min(left,outline[i]);right=Math.max(right,outline[i])
   top=Math.min(top,outline[i+1]);bottom=Math.max(bottom,outline[i+1])
  }
  x=(left+right)/2;z=(top+bottom)/2
  radius=Math.max(48,Math.hypot(right-left,bottom-top)*1.45,building[2]*7)
  pitch=.43
 }
 if(!Number.isFinite(x+z+radius))return
 const available=width>540?width-306:width
 const scale=Math.max(1,Math.min(2.2,height/available))
 const range=Math.max(42,Math.min(radius*scale,dist*.72))
 // Catalogued places have a preferred view of the facade. For a street
 // or an ordinary house, retain the incoming direction instead.
 const angle=rec?.a??(Math.hypot(eye.x-x,eye.z-z)<1?yaw:Math.atan2(eye.x-x,eye.z-z))
 return [x,z,range,angle,pitch]
}

// Interpolate the orbit in metres and the zoom in ratios. Keeping the last
// part of the approach slow gives the street time to settle into focus.
export function approachStep(from,to,q){
 const p=q*q*q*(10+q*(-15+6*q))
 const view=from.map((v,i)=>v+(to[i]-v)*p)
 view[2]=from[2]*(to[2]/from[2])**p
 // Start towards the destination before turning to face its entrance.
 view[3]=from[3]+(to[3]-from[3])*p*p
 return {view,swell:Math.sin(Math.PI*p)}
}
