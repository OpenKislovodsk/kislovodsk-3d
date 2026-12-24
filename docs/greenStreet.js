const road=165

// Measurements stay relative to the existing centerline so fences and
// planting follow the bend without spilling into the road at junctions.
function station(path,z,offset){
 for(let i=0;i<path.length-2;i+=2){
  const from=path[i+1],to=path[i+3]
  if(z<from||z>to||to<=from)continue
  const dx=path[i+2]-path[i],dz=to-from,length=Math.hypot(dx,dz)
  return [path[i]+dx*(z-from)/dz+offset*dz/length,z-offset*dx/length]
 }
}

export function paintGreenDrain(c,fine){
 if(!fine)return
 c.save()
 c.translate(951.8,-1665.4)
 c.rotate(.48)
 c.fillStyle='#594338'
 for(let i=0;i<3;i++){
  c.fillRect(-.37,-1.55+i*1.07,.74,.98)
  c.fillStyle='#292822'
  for(let j=0;j<8;j++)c.fillRect(-.31,-1.48+i*1.07+j*.105,.62,.041)
  c.fillStyle='#594338'
 }
 c.restore()
}

export function greenStreet(art,height,r){
 const path=r[road][2]
 const at=(x,z)=>height(x,z)+.045
 const world=art.place(0,0,0)
 art.level('land',490)
 // Interrupted frontages leave openings at the observed driveways.
 for(const [a,b,d,h,paint,pier] of [
  [-1807,-1798,4.35,1.72,'#955e4f','#a77562'],
  [-1795,-1785,4.36,1.66,'#9b6350','#a77562'],
  [-1773,-1754,-4.38,1.02,'#616053','#787165'],
  [-1643,-1634,-4.65,1.46,'#875342','#a6684e'],
  [-1619,-1601,-4.6,1.49,'#aea084','#bcaa8c'],
  [-1596,-1583,-4.88,1.45,'#a99a7f','#b9a88f'],
  [-1504,-1495,-4.52,1.59,'#404343','#917562'],
  [-1489,-1475,-4.65,1.71,'#353a3a','#a08673'],
  [-1412,-1399,4.48,1.63,'#d0ccbb','#aaa090'],
  [-1393,-1374,4.58,1.7,'#ccc8b8','#a89d86'],
  [-1351,-1338,-4.75,1.54,'#62705a','#8a866f']
 ]){
  const spans=Math.ceil((b-a)/3.6)
  for(let i=0;i<spans;i++){
   const [x,z]=station(path,a+(b-a)*i/spans,d)
   const [u,v]=station(path,a+(b-a)*(i+1)/spans,d)
   const y=at(x,z),top=at(u,v),angle=Math.atan2(v-z,u-x)
   const f=art.place((x+u)/2,(y+top)/2,(z+v)/2,angle)
   f.box(0,h*.48,0,Math.hypot(x-u,z-v)+.04,h,.13,paint)
   world.rod(x,y+h,z,u,top+h,v,.094,pier)
   art.place(x,y,z,angle).box(0,h*.5,0,.27,h+.13,.25,pier)
  }
 }
 art.level('trees',590)
 for(const [a,b,d] of [
  [-1829,-1812,4.6],[-1780,-1758,-5.7],[-1752,-1694,4.75],
  [-1658,-1564,4.8],[-1540,-1510,5.0],[-1508,-1470,5.45],
  [-1423,-1402,-4.55],[-1385,-1327,-5.25]
 ]){
  for(let z=a;z<=b;z+=3.7){
   const [x,t]=station(path,z,d+Math.sin(z*1.48)*.22)
   const f=art.place(x,at(x,t),t)
   const h=.75+(Math.sin(z*1.31)+1)*.42
   f.part('hedge',0,h*.46,0,1.48,h,1.65,z%3<1?'#577344':'#4d6638')
   if(Math.round((z-a)/3.7)%4)continue
   const tree=4.6+(Math.sin(z*.48)+1)*1.15
   f.cyl(0,tree*.24,0,.23,tree*.53,'#625340')
   f.part('hedge',0,tree*.72,0,tree*.63,tree*.62,tree*.66,'#526e3b',z)
  }
 }
 art.level('land')
}
