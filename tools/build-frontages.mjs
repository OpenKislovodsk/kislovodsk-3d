// node tools/build-frontages.mjs after regenerating parking.json.
// Schematic road-facing fences only. OSM here has no cadastral ownership.
import {readFileSync,writeFileSync} from 'node:fs'
const docs=new URL('../docs/',import.meta.url)
const read=file=>readFileSync(new URL(file,docs))
const load=name=>JSON.parse(read(name+'.json'))
const city=load('city'),map=load('map'),dem=new Int16Array(Uint8Array.from(read('elevation.bin')).buffer)
const {hypot,abs,floor,round,sin,cos,min,max}=Math
const obstacles=new Map(),streets=new Map()
const code=(x,z)=>floor(x/32)*2048+floor(z/32)
function insert(grid,x,z,u,v,r,obj){
 for(let i=floor((min(x,u)-r)/32);i<=floor((max(x,u)+r)/32);i++){
  for(let j=floor((min(z,v)-r)/32);j<=floor((max(z,v)+r)/32);j++){
   const key=i*2048+j
   if(!grid.has(key))grid.set(key,[])
   grid.get(key).push(obj)
  }
 }
}
function barrier(x,z,u,v,r){
 const a=u-x,b=v-z,len=a*a+b*b
 insert(obstacles,x,z,u,v,r,(p,q)=>{
  const t=len?min(1,max(0,((p-x)*a+(q-z)*b)/len)):0
  return (p-x-t*a)**2+(q-z-t*b)**2<r*r
 })
}
function lines(a,r,road=0){
 for(let i=2;i<a.length;i+=2){
  const x=a[i-2],z=a[i-1],u=a[i],v=a[i+1],l=hypot(u-x,v-z)
  barrier(x,z,u,v,r)
  if(road>=3&&l>=9)insert(streets,x,z,u,v,100,{x,z,l,dx:(u-x)/l,dz:(v-z)/l,road})
 }
}
for(const [w,,a] of map.r)lines(a,w/2+1.96,w)
for(const [w,,a] of map.p)lines(a,w/2+1.05)
for(const a of map.t)lines(a,5)
for(const [,a] of map.w)lines(a,7)
for(const a of map.lake)lines(a,8)
for(const [x,z,yaw] of load('parking')){
 const dx=sin(yaw)*2,dz=cos(yaw)*2
 barrier(x-dx,z-dz,x+dx,z+dz,2.05)
}
for(const points of [city.trees,load('gardens')])for(let i=0;i<points.length;i+=2){
 const x=points[i],z=points[i+1]
 barrier(x,z,x,z,.85)
}
for(const [,,,,,a] of city.b){
 lines(a,1.2)
 const xx=a.filter((_,i)=>i%2===0),zz=a.filter((_,i)=>i%2)
 insert(obstacles,min(...xx),min(...zz),max(...xx),max(...zz),0,(x,z)=>{
  let inside=false
  for(let i=2;i<a.length;i+=2){
   const u=a[i-2],v=a[i-1],p=a[i],q=a[i+1]
   if((v>z)!==(q>z)&&x<u+(p-u)*(z-v)/(q-v))inside=!inside
  }
  return inside
 })
}
function grade(x,z){
 const a=x/20+400,b=z/20+450,i=floor(a)+floor(b)*801,u=a%1,v=b%1
 return ((1-v)*(dem[i]*(1-u)+dem[i+1]*u)+v*(dem[i+801]*(1-u)+dem[i+802]*u))/10
}
function clear(x,z){
 return !(obstacles.get(code(x,z))||[]).some(test=>test(x,z))
}
const rows=[]
function frontage([kind,,,,title,a],id){
 const spa=kind==='spa'
 if(!spa&&kind!=='private'||title==='Плаза')return
 const xx=a.filter((_,i)=>i%2===0),zz=a.filter((_,i)=>i%2)
 const cx=(min(...xx)+max(...xx))/2,cz=(min(...zz)+max(...zz))/2
 if(abs(cx-1036)<120&&abs(cz+48)<107||abs(cx+345)<78&&abs(cz+616)<78)return
 let best
 for(const {x,z,l,dx,dz,road} of streets.get(code(cx,cz))||[]){
  const s=(cx-x)*dx+(cz-z)*dz,normal=(cz-z)*dx-(cx-x)*dz,sign=Math.sign(normal)
  const gap=abs(normal)-road/2
  if(gap<(spa?12:6)||gap>(spa?95:26)||s<2||s>l-2||best&&gap>=best.gap)continue
  best={gap,dx:dx*sign,dz:dz*sign,px:x+s*dx,pz:z+s*dz,road}
 }
 if(!best)return
 const {dx,dz,px,pz,road}=best
 const projections=xx.map((x,i)=>(x-cx)*dx+(zz[i]-cz)*dz)
 const half=min(spa?34:11,max(spa?15:6,(max(...projections)-min(...projections))/2+2.5))
 const gate=spa?7.6:4.3
 for(const offset of spa?[5.3,8.5,3.4]:[3,4.8,2.44]){
  const x=px-dz*(road/2+offset),z=pz+dx*(road/2+offset)
  for(const delta of spa?[0,-6,6]:[id%2?1.6:-1.6,0]){
   const u=x+delta*dx,v=z+delta*dz
   const free=(s,t=0)=>clear(u+s*dx-t*dz,v+s*dz+t*dx)
   // Reserve the complete gate swing to the inside of the lot.
   if(![-1,1].every(sign=>[0,.6,1.2,1.8].every(t=>free(sign*gate/2,t))))continue
   const limits=[]
   for(const sign of [-1,1]){
    let run=gate/2,prev=grade(u+dx*run*sign,v+dz*run*sign)
    while(run+.4<half-sign*delta){
     const s=sign*(run+.4),y=grade(u+dx*s,v+dz*s)
     if(!free(s)||abs(y-prev)>.094)break
     run+=.4;prev=y
    }
    limits.push(run)
   }
   if(min(...limits)<gate/2+1.45||limits[0]+limits[1]<gate+(spa?8:5))continue
   const [l,r]=limits
   barrier(u-l*dx,v-l*dz,u+r*dx,v+r*dz,1.65)
   rows.push([id,spa?3:id%3,+u.toFixed(2),+v.toFixed(2),+Math.atan2(dz,dx).toFixed(5),+l.toFixed(2),+r.toFixed(2)])
   return
  }
 }
}
city.b.forEach((b,i)=>{if(b[0]==='spa')frontage(b,i)})
city.b.forEach((b,i)=>{if(b[0]==='private')frontage(b,i)})
writeFileSync(new URL('frontages.js',docs),'// OSM-derived illustrative geometry. See NOTICE.md and tools/build-frontages.mjs.\nexport default [\n'+rows.map(r=>JSON.stringify(r)).join(',\n')+'\n]\n')
console.log('Private, resort frontages',rows.filter(a=>a[1]!==3).length,rows.filter(a=>a[1]===3).length)
