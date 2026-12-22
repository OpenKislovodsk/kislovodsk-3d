// Distances stay in map metres. Each revolution interpolates between two
// ellipses with a common centre, so the city does not jump at the seam.
const {PI,cos,sin,hypot}=Math
const TAU=2*PI
const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v))
const smooth=t=>t*t*(3-2*t)
const lerp=(a,b,t)=>a+(b-a)*t
function ellipse(r){
 return {a:clamp(r*(1.09+Math.random()*.54),128,5410),
  ratio:.66+.22*Math.random(),axis:Math.random()*PI,
  tilt:.46+.23*Math.random(),phase:Math.random()*TAU}
}
function radius(e,theta){
 const v=theta-e.axis
 return e.a/hypot(cos(v),sin(v)/e.ratio)
}
export function orbitPath(initialDistance,initialYaw,initialPitch){
 const r=clamp(initialDistance,110,4750)
 let a=ellipse(r),b=ellipse(r),elapsed=0,lap=0
 return function advance(delta){
  // A quarter-speed clock for rotation, radius, pitch and the soft start.
  elapsed+=delta*.25
  const turns=(elapsed<3?elapsed*elapsed/6:elapsed-1.5)/60
  const p=turns-Math.floor(turns),angle=initialYaw+p*TAU
  if(Math.floor(turns)>lap){a=b;b=ellipse(r)}
  lap=Math.floor(turns)
  const w=smooth(p),intro=smooth(Math.min(elapsed/8,1))
  const d=lerp(radius(a,angle),radius(b,angle),w)
  const tilt=e=>e.tilt+.075*sin(angle+e.phase)
  return [lerp(initialDistance,d,intro),initialYaw+TAU*turns,
   lerp(initialPitch,lerp(tilt(a),tilt(b),w),intro)]
 }
}

