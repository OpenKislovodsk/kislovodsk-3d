// Kuibysheva from Gubina to Karla Libknekhta. Station by Z, west positive.
const {PI,sin,cos,atan2}=Math
function at(r,z,d){
 const a=r[19][2]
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
export function kuiBays(r){
 const list=[]
 for(const [d,...zs] of [
  [-4.76,-2013,-2006,-1999,-1904,-1897,-1890,-1883,-1876,-1869,-1834,-1827,-1754,-1747,-1740],
  [-4.82,-1348,-1341,-1334,-1327,-1310,-1303,-1296]
 ])for(const z of zs){
  const [x,v,t]=at(r,z,d)
  list.push([x,v,-PI/2-t,0,'hillside'])
 }
 for(const [start,count] of [[-1478,6],[-1452,6],[-1427,4]]){
  for(let j=0;j<count;j++){
   const [x,v,t]=at(r,start+j*3.14,7.07)
   list.push([x,v,-t+(j%3?PI:0),2,'hillside'])
  }
 }
 return list
}
export function kuiWalks(map){
 const r=map.r.slice(),p=map.p.slice()
 // Use the surveyed sidewalks instead of another pair of synthetic routes.
 r[19]=[r[19][0],'',r[19][2]]
 const a=p[846][2],end=a.findIndex((v,i)=>i%2&&v<=-1488)-1
 p[846]=[2,'',a.slice(end)]
 p.push([1.72,'',trace(r,-1486,-1414,11.64)])
 p.push([1.36,'',trace(r,-1403,-1382,4.18)])
 return {...map,r,p}
}
export function paintKui(c,r,real,fine){
 c.save();c.lineJoin='round';c.lineCap='butt'
 function line(a,w,col){
  c.beginPath();c.lineWidth=w;c.strokeStyle=col
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.stroke()
 }
 const tar=real?'#797872':'#96928b'
 line(r[19][2],6.2,tar)
 // Shelter forecourt and paving leading to the two openings in the railings.
 line([-392.4,-2042.15,-382.3,-2039.34],8.15,'#bfb6a8')
 for(const z of [-1455.5,-1432]){
  line([...at(r,z,4).slice(0,2),...at(r,z,12).slice(0,2)],2.65,'#c6ac98')
 }
 line(trace(r,-1485,-1414,7.23),8.53,tar)
 line(trace(r,-1485,-1414,12.65),4.97,'#c6ac98')
 if(fine)for(let d=10.54;d<15.1;d+=.52)line(trace(r,-1485,-1414,d),.052,'#a48876')
 for(const [x,z,a,type] of kuiBays(r)){
  const u=sin(a),v=cos(a)
  if(!type)line([x-u*3.35,z-v*3.35,x+u*3.35,z+v*3.35],3.56,tar)
  else if(fine)for(const d of [-1.57,1.57]){
   const X=x+d*v,Z=z-d*u
   line([X-u*2.61,Z-v*2.61,X+u*2.61,Z+v*2.61],.098,'#e6e2d5')
  }
 }
 line(trace(r,-1602,-1579,5.24),4.48,tar)
 line(trace(r,-1602,-1579,8.68),2.61,'#beb5a2')
 line(trace(r,-1800,-1710,4.02),1.7,'#82914f')
 c.restore()
}
