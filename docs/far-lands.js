// The mountains and the airport take more memory than the city itself.
// A phone opens the city alone and loads one side of the surroundings when the
// visitor heads there. The page reloads for that, which also frees the rest.
export const farView=9000

export function landsAt(x,z){
 const lands=[]
 if(!Number.isFinite(x)||!Number.isFinite(z))return lands
 if(x< -11800)lands.push('west')
 if(z>6800)lands.push('south')
 if(!lands.length&&(z< -7200||x>6800))lands.push('north')
 return lands
}

// Points the page is about to open, from the saved session or from the link.
export function startPoints(hash,saved){
 if(saved){
  const {view,air}=saved,points=[]
  if(view[2]<farView)points.push([view[0],view[1]])
  if(air)points.push([air.x,air.z])
  return points
 }
 const a=hash.replace(/^#/,'').split(',')
 if(['v2','v3'].includes(a[0])){
  const points=+a[3]<farView?[[+a[1],+a[2]]]:[]
  if(a.length>=17)points.push([+a[13],+a[14]])
  return points
 }
 return a.length===5?[[+a[0],+a[1]]]:[]
}

export function farLands(lazy,points=[]){
 const loaded=new Set(lazy?points.flatMap(p=>landsAt(...p)):['north','south','west'])
 return {
  lazy,loaded,
  // Only lands this page has not asked for, so a failed download never loops.
  missing:(x,z)=>lazy&&landsAt(x,z).some(land=>!loaded.has(land))
 }
}
