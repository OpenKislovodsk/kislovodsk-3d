export const walkerRadius=.33

export function meetsVehicle(x,z,{x:u,z:v,dx,dz,half,w},radius=walkerRadius){
 const forward=Math.abs((x-u)*dx+(z-v)*dz)
 const side=Math.abs((x-u)*dz-(z-v)*dx)
 return Math.hypot(Math.max(0,forward-half),Math.max(0,side-w))<radius
}

// Keep the bonnet and boot lower than the cabin. The obstacle still uses
// the full footprint, including the clearance around both bumpers.
export function carTop(x,z,p,height){
 const u=x-p.x,v=z-p.z
 const along=Math.abs(u*p.dx+v*p.dz)/p.half
 const across=Math.abs(u*p.dz-v*p.dx)/p.w
 const cabin=Math.max(0,Math.min(1,(.82-along)*4,(1.13-across)*4))
 return height*(.67+.33*cabin)
}
