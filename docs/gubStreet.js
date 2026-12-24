// Andreya Gubina from Kuibysheva to Karla Libknekhta. Station by Z, west positive.
const {PI,sin,cos,atan2}=Math
function at(r,z,d){
 const a=r[33][2]
 let i=0
 while(i+4<a.length&&a[i+3]<z)i+=2
 const dx=a[i+2]-a[i],dz=a[i+3]-a[i+1],t=atan2(dz,dx)
 return [a[i]+dx*(z-a[i+1])/dz-d*sin(t),z+d*cos(t),t]
}
function trace(r,a,b,d){
 const out=[]
 for(let z=a;z<b;z+=1.6)out.push(...at(r,z,d).slice(0,2))
 return [...out,...at(r,b,d).slice(0,2)]
}
export function gubBays(r){
 const list=[]
 for(const [d,...zs] of [
  [-4.44,-2035,-2028,-1746,-1739,-1732,-1610,-1603,-1596,-1589,-1582,-1575,-1541,-1534,-1527,-1377],
  [4.47,-2034,-2027,-1668,-1661]
 ])for(const z of zs){
  const [x,v,t]=at(r,z,d)
  list.push([x,v,(d>0?PI/2:-PI/2)-t,0,'hillside'])
 }
 for(const [d,start,count] of [[6.12,-1977,7],[-5.93,-1850,5]]){
  for(let j=0;j<count;j++){
   const [x,v,t]=at(r,start+j*3.1,d)
   list.push([x,v,-t+(j%3?PI:0),2,'hillside'])
  }
 }
 return list
}
export function gubWalks(map){
 // Take walkers behind the perpendicular parking in front of the bay windows.
 const r=map.r.slice(),p=map.p.slice()
 const [w,name,a]=p[867]
 const i=a.findIndex((v,j)=>j%2&&v===-1860)-1
 const detour=[-1827,-1833,-1852,-1855].flatMap(z=>at(r,z,-10.48).slice(0,2))
 p[867]=[w,name,[...a.slice(0,i),...detour,...a.slice(i)]]
 r[33]=[r[33][0],'',r[33][2]]
 return {...map,r,p}
}
export function paintGub(c,r,real,fine){
 c.save();c.lineJoin='round';c.lineCap='butt';c.setLineDash([])
 function line(a,w,col){
  c.beginPath()
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.strokeStyle=col;c.lineWidth=w;c.stroke()
 }
 const tar=real?'#807d77':'#99948c'
 const strip=(a,b,d,w,col)=>line(trace(r,a,b,d),w,col)
 // Paved aprons, with a continuous pedestrian route along the shop windows.
 strip(-2040,-2020,-9.86,5.2,'#c4ae97')
 strip(-2038,-2023,7.22,8.79,'#aba296')
 strip(-2039,-1996,13.98,2.81,'#bdafa0')
 line([-440,-2010,-468,-2015],4.46,'#bdaea1')
 line([-448,-1966,-471,-1972],3.86,'#bcafa2')
 strip(-2036,-2023,28,8.79,'#9d8362')
 strip(-1980,-1953,11.09,4.26,'#bcb9ac')
 strip(-1863,-1834,-9.52,10.7,'#c5b7a2')
 strip(-1857,-1840,6.32,6.34,'#c1b6a4')
 strip(-1710,-1680,12.8,7.1,'#c8b79e')
 strip(-1787,-1779,9,7.2,'#b9b09e')
 strip(-1625,-1570,-10.78,11.8,'#bbb09d')
 for(const [x,z,a,type] of gubBays(r)){
  const u=sin(a),v=cos(a)
  const len=type?3.38:3.54
  line([x-u*len,z-v*len,x+u*len,z+v*len],type?3.36:3.57,tar)
  if(type&&fine&&z< -1900)for(const d of [-1.55,1.55]){
   const X=x+d*v,Z=z-d*u
   line([X-u*2.54,Z-v*2.54,X+u*2.54,Z+v*2.54],.116,'#eee8d9')
  }
 }
 line(r[33][2],5.66,tar)
 if(fine){
  // Faint seams and repaired patches at the Ostrovskogo junction.
  for(const [a,b,d,w] of [[-1575,-1569,.48,.17],[-1552,-1542,-1,.63],[-1528,-1524,1.25,.8],[-1521,-1514,1.16,.36],[-1495,-1482,-.5,.125],[-1690,-1677,1.17,.11]]){
   strip(a,b,d,w,'#48453f45')
  }
 }
 c.restore()
}
