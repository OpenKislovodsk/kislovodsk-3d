const {PI,atan2,sin,cos}=Math
function at(r,id,n,d){
 const a=id===2236?r[id][2].slice(0,6):r[id][2],j=[44,2236,2948].includes(id)?1:0,s=j||id===2946?2:-2
 let i=s===2?0:a.length-2
 while(i+2*s>=0&&i+2*s<a.length&&a[i+s+j]<n)i+=s
 const dx=a[i+s]-a[i],dz=a[i+s+1]-a[i+1],t=atan2(dz,dx)
 const k=(n-a[i+j])/(j?dz:dx)
 return [a[i]+k*dx-d*sin(t),a[i+1]+k*dz+d*cos(t),t]
}
function trace(r,id,a,b,d){
 const out=[]
 for(let n=a;n<b;n+=1.6)out.push(...at(r,id,n,d).slice(0,2))
 return [...out,...at(r,id,b,d).slice(0,2)]
}
export function dobBays(r){
 const out=[]
 for(const [id,d,...ns] of [[37,4.6,2004,2011,2018,2025,2132,2140,2147],[37,-4.65,2050,2057,2064],[2236,-5,-381,-374,-367],[2949,3.96,1830,1837,1844,1851,1884,1891,1898]]){
  for(const n of ns){
   const [x,z,t]=at(r,id,n,d)
   out.push([x,z,(d>0?PI/2:-PI/2)-t,0,'hillside'])
  }
 }
 for(let j=0;j<6;j++){
  const [x,z,t]=at(r,2948,-527+j*3.1,6)
  out.push([x,z,-t,2,'hillside'])
 }
 return out
}
const paths=[[37,2035,2123,3.73],[37,2190,2326,3.73],[2949,1774,1917,-2.72]]
export function dobWalks(map){
 const p=map.p.slice(),r=map.r.slice()
 r[37]=[r[37][0],'',r[37][2]]
 for(const args of paths)p.push([1.27,'',trace(r,...args)])
 return {...map,r,p}
}
export function paintDob(c,r,real){
 const tar=real?'#807d79':'#99938b',stone='#b6afa2'
 c.save();c.lineJoin='round';c.lineCap='butt';c.setLineDash([])
 function line(a,w,col){
  c.beginPath()
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.strokeStyle=col;c.lineWidth=w;c.stroke()
 }
 line(r[2946][2],4.1,stone)
 line(r[1428][2].slice(-6),4.1,stone)
 line(trace(r,44,-485,-453,0),4.6,stone)
 line(trace(r,2236,-398,-322,0),4.8,stone)
 line(trace(r,37,1998,2337,0),5.55,tar)
 line(r[2949][2],3.8,tar)
 line(r[2948][2],4.5,tar)
 line(trace(r,2948,-530,-508,5.4),6.44,'#958d81')
 for(const args of paths)line(trace(r,...args),1.46,'#cfc5b3')
 for(const [x,z,t,type] of dobBays(r))if(!type)line([x-3.4*sin(t),z-3.4*cos(t),x+3.4*sin(t),z+3.4*cos(t)],3.44,'#aba296')
 c.restore()
}
// Approximate roadside details along Zheleznodorozhnaya.
export function dobStreet(art,height,r){
 art.level('land',320)
 function place(id,n,d){
  const [x,z,t]=at(r,id,n,d)
  return art.place(x,height(x,z),z,t)
 }
 for(const [id,a,end,d,col] of [[2946,1949,1964,3.8,'#d1af88'],[2946,1998,2010,-4,'#919693'],[1428,2040,2079,-4.8,'#406146'],[1428,2106,2120,-4.4,'#a59e94']]){
  for(let n=a;n<end;n+=1.8){
   const f=place(id,n,d)
   f.box(0,.25,0,2.24,1,.33,'#978e82')
   f.box(0,1.29,0,2.21,1.5,.13,col)
   f.box(-1,1,0,.13,2.54,.18,'#504942')
   if(d<0&&n<2080)f.box(0,2.37,0,2.27,.11,.11,'#ecae38')
   if(d===-4.8&&Math.round(n)%3)f.part('spire',0,2.6,-1.6,2.2,7+sin(n),2.1,'#335b3b')
  }
 }
 const f=place(1428,2062,0)
 for(const d of [-4.45,4.45])f.cyl(0,2.32,d,.15,6.2,'#ecae38')
 f.box(0,5.43,0,.15,.15,9.05,'#ecae38')
 for(const [id,a,end,d] of [[2946,1978,1995,-5],[1428,2039,2097,5.6]]){
  for(let n=a;n<end;n+=5.7){
   const tree=place(id,n,d)
   tree.cyl(0,2,0,.31,5,'#645343')
   tree.part('stone',0,5+sin(n),0,6,7,6,sin(n)>0?'#607c38':'#547336',n)
  }
 }
 art.level('land')
}
