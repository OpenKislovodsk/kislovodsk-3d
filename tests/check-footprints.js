// Independent audit after integration. Recompute every pose and test
// projected extents on all four axes without consulting the planner grid.
const {floor,abs}=Math
export function spacing(){
 const cells=new Map(),pool=[]
 let count=0
 function reset(){cells.clear();count=0}
 function reserve(x,z,dx,dz,car){
  const a=pool[count]??={}
  a.x=x;a.z=z;a.dx=dx;a.dz=dz;a.half=car.required*.5+.1;a.w=1.155
  const key=floor(x/8)*4000+floor(z/8)
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
   for(let b=cells.get(key+i*4000+j);b;b=b.prev){
    const u=x-b.x,v=z-b.z
    if(u*u+v*v>64)continue
    const dot=abs(dx*b.dx+dz*b.dz),cross=abs(dx*b.dz-dz*b.dx)
    if(abs(u*dx+v*dz)>a.half+dot*b.half+cross*b.w)continue
    if(abs(u*dz-v*dx)>a.w+cross*b.half+dot*b.w)continue
    if(abs(u*b.dx+v*b.dz)>b.half+dot*a.half+cross*a.w)continue
    if(abs(u*b.dz-v*b.dx)>b.w+cross*a.half+dot*a.w)continue
    return false
   }
  }
  a.prev=cells.get(key);cells.set(key,a);count++
  return true
 }
 return {reserve,reset}
}
