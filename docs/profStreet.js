// Profinterna: positive d faces south along both banks.
// At the hairpin use increasing Z instead of X on the east bridge.
const {sin,cos,atan2,PI}=Math
function at(r,id,x,d){
 const a=r[id][2],j=id===2969?1:0,s=id===1887||id===390||id===387?-2:2
 let i=s===2?0:a.length-2
 while(i+2*s>=0&&i+2*s<a.length&&a[i+j+s]<x)i+=s
 const dx=a[i+s]-a[i],dz=a[i+s+1]-a[i+1],t=atan2(dz,dx),k=(x-a[i+j])/(j?dz:dx)
 return [a[i]+k*dx-d*sin(t),a[i+1]+k*dz+d*cos(t),t]
}
export function prepareProf(map,city){
 const r=map.r
 // Keep the near-bank footpath behind the roadside parking.
 map.p[1771][2]=[-137,945,-14,957,...at(r,390,-6,7.54).slice(0,2),...at(r,390,46,7.54).slice(0,2),54,962]
 // The sports hall has its own lower roof and envelope.
 city.b[1723][5].splice(24,12,826,1254)
 for(const [id,d] of [[15465,-3.65],[8841,-2.85],[15464,6],[15466,6],[15467,6],[15469,2.8],[15077,-1.2],[15189,-1.2],[15190,-1.2]]){
  const a=city.b[id][5]
  for(let i=1;i<a.length;i+=2)a[i]+=d
 }
}
export function profBays(r){
 const out=[]
 for(const [id,d,...ns] of [
  [390,4.55,0,7,14,21,28,43],[350,4.6,136,168,175,182,189,196,355,362,427],
  [2729,-4.6,704,711],[2729,4.62,805],[1887,-4.55,805,812,819,826,833,840,847],[1887,4.65,785]
 ])for(const n of ns){
  const [x,z,t]=at(r,id,n,d)
  out.push([x,z,(d>0?PI/2:-PI/2)-t,0,'hillside'])
 }
 return out
}
export function profWalks(map){
 const r=map.r.slice(),p=map.p.slice()
 for(const i of [390,387,350,2729,2969,1887])r[i]=[r[i][0],'',r[i][2]]
 for(const [id,a,b,d] of [[350,143,276,-3.48],[350,350,445,-3.46],[1887,803,865,3.58]]){
  const path=[]
  for(let n=a;n<=b;n+=2)path.push(...at(r,id,n,d).slice(0,2))
  p.push([1.38,'',path])
 }
 return {...map,r,p}
}
export function paintProf(c,r,real,fine){
 c.save();c.lineJoin='round';c.lineCap='butt';c.setLineDash([])
 function line(a,w,col){
  c.beginPath()
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.strokeStyle=col;c.lineWidth=w;c.stroke()
 }
 const dust=real?'#ad9f8d':'#b9ac98'
 for(const id of [390,387,350,2729,2969,1887]){
  const a=r[id][2],forest=id===2729||id===2969
  line(a,7.48,forest?'#767d4b':'#b4a999')
  line(a,5.84,id===1887||id===2969?'#88837b':forest?'#a59b88':dust)
  if(fine&&id!==1887&&id!==2969){
   for(let j=2;j<a.length;j+=2){
    const dx=a[j]-a[j-2],dz=a[j+1]-a[j-1],len=Math.hypot(dx,dz)
    for(let k=.3;k<len;k+=.8){
     const offset=2.56*sin(k*73+j)
     c.beginPath()
     c.arc(a[j-2]+(dx*k-dz*offset)/len,a[j-1]+(dz*k+dx*offset)/len,.04+.085*(1+cos(k*17)),0,2*PI)
     c.fillStyle=sin(k)>0?'#928676':'#cbbfaa';c.fill()
    }
   }
  }
 }
 for(const [,,a] of profWalks({r,p:[]}).p)line(a,1.38,'#c6b8a2')
 line([286,1029,317,1032],13.4,dust)
 for(const [x,z,t] of profBays(r))line([x-3.46*sin(t),z-3.46*cos(t),x+3.46*sin(t),z+3.46*cos(t)],3.85,'#a99e8e')
 c.restore()
}
export function profStreet(art,height,r,p,b,lamps=[]){
 art.level('land',410)
 function place(x,z,t){return art.place(x,height(x,z),z,t)}
 // Dense mixed canopy and understory. Keep paths, drives and parked cars clear.
 const parked=profBays(r)
 function plant(id,n,d){
  const [x,z,t]=at(r,id,n,d)
  if(parked.some(([u,v])=>Math.hypot(x-u,z-v)<4)||lamps.some(([u,v])=>Math.hypot(x-u,z-v)<1.2))return
  const f=place(x,z,t),h=8.4+sin(n)*1.95,l=cos(n*1.34)
  f.cyl(0,2.11,0,.28+.11*l,5.45,'#5b503d')
  for(let j=-1;j<=1;j++){
   const v=1.84*j+l
   f.rod(0,2.7,0,j*1.31,h*.75,v,.15,'#554732')
   f.part('stone',j*1.31,h-j*j*1.12,v,5.81,5.92,6.82,j===0?'#678640':j>0?'#476c38':'#537633',n)
  }
  if(l<.6)f.part('hedge',0,.62,0,4.32,2.29+l,2.68,l<0?'#628538':'#3f642e',n)
 }
 for(const [id,a,end,d] of [[350,514,582,5],[350,512,605,-5.5],[2729,619,720,5],[2729,619,721,-5],[2729,740,777,5],[2729,739,930,-5],[2729,793,807,6],[2729,835,939,5],[2969,1173,1227,-6],[2969,1196,1222,6],[1887,811,864,-9]]){
  for(let n=a;n<end;n+=5.3+1.12*cos(n))plant(id,n,d+sin(n)*.77)
 }
 for(let n=879;n<970;n+=5.2){
  const u=n>958?1241:1229+(n-901)*12/57
  for(const side of [-1,1]){
   const z=u+side*5.42
   if(Math.abs(n-901)<4&&side===1)continue
   const f=place(n,z,.2)
   f.cyl(0,2.3,0,.34,5.6,'#554532')
   f.part('stone',0,7+sin(n),0,8.2,8.4,7.81,side<0?'#547538':'#426333',n)
   f.part('hedge',0,.45,0,5.87,1.73,2.79,'#53742e',n)
  }
 }
 for(let z=1200;z<=1224;z+=2){
  const f=place(...at(r,2969,z,-4.18))
  f.box(0,.38,0,2.25,1.89,.52,'#908578')
  f.box(0,1.31,0,2.27,.14,.62,'#b6ad96')
 }
 art.level('land')
}
