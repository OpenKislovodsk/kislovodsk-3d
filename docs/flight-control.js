// The scene datum is 880 m above sea level. Only aircraft have a ceiling;
// the map camera can still be zoomed out to the globe.
export const datum=880, ceiling=8000
export const top=ceiling-datum
const {min,max,abs,hypot,sin,cos,atan2}=Math
const clamp=(v,a,b)=>max(a,min(b,v))

export function altitude(position,ground){
 return {sea:Math.round(position.y+datum),agl:Math.round(max(0,position.y-ground(position.x,position.z)))}
}

// The plane's nose, wingtips and tail must all clear the terrain even when
// the view is inside the cockpit. Use the larger envelope during a bank.
function support(floor,x,z,plane){
 const r=plane?13:9
 let peak=max(floor(x,z),floor(x-r,z),floor(x+r,z),floor(x,z-r),floor(x,z+r))
 const corner=r*.71
 for(const a of [-corner,corner])for(const b of [-corner,corner])peak=max(peak,floor(x+a,z+b))
 return peak+(plane?10:5)
}

export function enterFlight(cruise,floor,plane){
 const base=support(floor,cruise.x,cruise.z,plane)
 cruise.y=clamp(cruise.y,base,top)
 cruise.vertical=0
 cruise.avoid=0
}

// Test the path in the direction of travel, including sideways and reverse
// helicopter movement. Positive angles are left turns in the scene axes.
function passage(c,heading,range,clearance,surface){
 const dx=-sin(heading),dz=-cos(heading)
 const n=Math.ceil(range/28)
 let free=0
 for(let i=1;i<=n;i++){
  const d=range*i/n,x=c.x+d*dx,z=c.z+d*dz
  if(surface(x,z)+clearance>c.y)break
  free=d
 }
 return free
}

export function controlFlight(c,dx,dz,yaw,dt,climb,plane,surface,floor,steering=0,stabilized=false){
 const rate=plane?85:24
 // Ease the climb into the ceiling and leave descent immediately available.
 const demand=clamp(climb/dt,-1,1)*rate
 const wanted=demand>0?min(demand,max(0,top-c.y)*.7):demand
 const change=(wanted-c.vertical)*(-Math.expm1(-dt/.42))
 const rise=wanted*dt-change*.42
 c.vertical+=change
 const low=support(floor,c.x,c.z,plane)
 c.y=clamp(c.y+rise,low,top)
 if(c.y===top&&c.vertical>0||c.y===low&&c.vertical<0)c.vertical=0
 const distance=hypot(dx,dz)
 if(!distance){c.avoid=0;return yaw}
 const heading=atan2(-dx,-dz),range=max(55,distance/dt*(plane?3.2:2.8))
 // Near the ground a fixed margin would report every direction as blocked and
 // keep turning the helicopter. Look for terrain rising towards it instead.
 const clearance=plane?42:clamp(c.y-surface(c.x,c.z)-4,6,25)
 const straight=passage(c,heading,range,clearance,surface)
 let correction=0
 if(straight<range){
  // Keep the chosen side until the crossing is clear. Prefer the path that
  // stays open furthest, and the smaller heading change when both are clear.
  let best=straight,side=c.avoid||1
  for(const direction of [side,-side]){
   for(const angle of [.38,.8,1.25,1.65]){
    const free=passage(c,heading+angle*direction,range,clearance,surface)
    const score=free-range*(angle*.055+(c.avoid&&direction!==side?.13:0))
    if(score>best){best=score;side=direction}
    if(free===range)break
   }
  }
  // A deliberate turn takes precedence over automatic steering. The
  // swept clearance check below still prevents entry into the mountain.
  c.avoid=steering?Math.sign(steering):side
  if(!steering&&!stabilized)correction=side*min(1.18,1.6*(1-straight/range)+.26)*dt
 }else c.avoid=0
 const direction=heading+correction
 const u=-sin(direction),v=-cos(direction)
 // A low restored view or a sudden descent can leave no time to steer.
 // Sweep the actual movement as well, stopping at the last clear point.
 const steps=Math.ceil(distance/3)
 for(let i=0;i<steps;i++){
  const x=c.x+u*distance/steps,z=c.z+v*distance/steps
  const need=support(floor,x,z,plane)
  if(need>c.y){
   // A helicopter held against a roof or a tree climbs over it. Without this
   // it hangs still at rooftop height until the pilot finds the climb key.
   if(!plane&&climb>=0)c.y=min(top,need,c.y+14*dt)
   if(need>c.y)break
  }
  c.x=x;c.z=z
 }
 return yaw+correction
}
