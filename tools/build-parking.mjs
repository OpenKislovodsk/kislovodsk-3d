// Regenerate with node tools/build-parking.mjs. These *illustrative* bays
// use the OSM road, path and building data documented in NOTICE.md.
import {readFileSync,writeFileSync} from 'node:fs'
const docs=new URL('../docs/',import.meta.url)
const read=name=>readFileSync(new URL(name,docs))
const map=JSON.parse(read('map.json')),city=JSON.parse(read('city.json'))
const dem=new Int16Array(Uint8Array.from(read('elevation.bin')).buffer)
const {floor,min,max,hypot,abs}=Math
const index=new Map(),bays=[]
const cell=(x,z)=>floor(x/24)*2048+floor(z/24)
function insert(x,z,u,v,r,obj){
 for(let i=floor((min(x,u)-r)/24);i<=floor((max(x,u)+r)/24);i++)
  for(let j=floor((min(z,v)-r)/24);j<=floor((max(z,v)+r)/24);j++){
   const k=i*2048+j
   if(!index.has(k))index.set(k,[])
   index.get(k).push(obj)
  }
}
function segment(x,z,u,v,r,source){
 const a=u-x,b=v-z,d=a*a+b*b
 insert(x,z,u,v,r+1.3,{source,hit(p,q){
  const s=d?max(0,min(1,((p-x)*a+(q-z)*b)/d)):0
  return (p-x-s*a)**2+(q-z-s*b)**2<r*r
 }})
}
function edges(a,r){
 for(let i=2;i<a.length;i+=2)segment(a[i-2],a[i-1],a[i],a[i+1],r,a)
}
for(const [w,,a] of [...map.r,...map.p])edges(a,w/2+.55)
for(const a of map.t)edges(a,4)
for(const [,a] of map.w)edges(a,6)
for(const a of map.lake)edges(a,7)
for(const [kind,,,,,a] of city.b){
 const xx=a.filter((_,i)=>!(i%2)),zz=a.filter((_,i)=>i%2)
 edges(a,1.55)
 insert(min(...xx),min(...zz),max(...xx),max(...zz),0,{hit(x,z){
  let inside=false
  for(let i=0,j=a.length-2;i<a.length;j=i,i+=2)
   if((a[i+1]>z)!==(a[j+1]>z)&&x<a[i]+(a[j]-a[i])*(z-a[i+1])/(a[j+1]-a[i+1]))inside=!inside
  return inside
 }})
 if(kind==='spa'||kind==='apart')for(let i=0;i<a.length;i+=2)
  insert(a[i],a[i+1],a[i],a[i+1],60,{kind,x:a[i],z:a[i+1]})
}
for(const points of [city.trees,JSON.parse(read('gardens.json'))]){
 for(let i=0;i<points.length;i+=2){
  const x=points[i],z=points[i+1]
  if(abs(x)<4200&&abs(z)<5300)segment(x,z,x,z,1.28)
 }
}
function height(x,z){
 const a=x/20+400,b=z/20+450,i=floor(a)+floor(b)*801,u=a%1,v=b%1
 return ((1-v)*(dem[i]*(1-u)+dem[i+1]*u)+v*(dem[i+801]*(1-u)+dem[i+802]*u))/10
}
let seed=137123
const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
function bay(x,z,dx,dz,kind,source){
 const h=height(x,z),s=(height(x+dx*2,z+dz*2)-height(x-dx*2,z-dz*2))/4
 if(abs(s)>.098)return
 for(const f of [-2.5,-1.2,0,1.2,2.5])for(const t of [-1,0,1]){
  const u=x+dx*f+dz*t,v=z+dz*f-dx*t
  if(abs(height(u,v)-h-s*f)>.083)return
  for(const block of index.get(cell(u,v))||[])
   if(block.source!==source&&block.hit?.(u,v))return
 }
 const half=kind===0?3.05:2.74
 bays.push([+x.toFixed(2),+z.toFixed(2),+Math.atan2(dx,dz).toFixed(4),kind])
 insert(x,z,x,z,5,{hit:(u,v)=>abs((u-x)*dx+(v-z)*dz)<half&&abs((u-x)*dz-(v-z)*dx)<1.42})
}
for(const [w,name,a] of map.r){
 if(w<3.4||w>8.2)continue
 for(let j=2;j<a.length;j+=2){
  const x=a[j-2],z=a[j-1],l=hypot(a[j]-x,a[j+1]-z)
  if(l<13||abs(x)>4000||abs(z)>5100)continue
  const dx=(a[j]-x)/l,dz=(a[j+1]-z)/l
  for(const side of [-1,1]){
   const cx=x+l/2*dx,cz=z+l/2*dz
   let kind=0,nearest=54
   for(const b of index.get(cell(cx,cz))||[]){
    if(!b.kind||(b.z-cz)*dx*side-(b.x-cx)*dz*side<0)continue
    const dist=hypot(b.x-cx,b.z-cz)
    if(dist<nearest){nearest=dist;kind=b.kind==='spa'?2:1}
   }
   if(kind===0&&(!name||w<5||random()>.39))continue
   if(kind&&random()>(kind===2?.91:.62))continue
   const gap=kind?2.86:6.45,count=min(kind?8:4,floor((l-7)/gap))
   const inset=(l-gap*(count-1))*.5
   const offset=side*(w/2+(kind?(w<4?3.04:4.58):2.89))
   for(let i=0;i<count;i++){
    if(random()<.18)continue
    const f=inset+i*gap
    bay(x+f*dx-offset*dz,z+f*dz+offset*dx,side*(kind?-dz:dx),side*(kind?dx:dz),kind,a)
   }
  }
 }
}
// Perpendicular bays between the Vokzalnaya access aisle and the
// outbound carriageway. Keep the gaps for access and the crossing.
for(let j=0;j<16;j++)if(![3,8,9,14].includes(j))
 bays.push([81+3*j,+(-97.95+.09*j).toFixed(2),j%3?-.03:3.1116,1])
writeFileSync(new URL('parking.json',docs),'[\n'+bays.map(b=>JSON.stringify(b)).join(',\n')+'\n]\n')
console.log(['curb','yard','resort'].map((name,k)=>[name,bays.filter(a=>a[3]===k).length]))
