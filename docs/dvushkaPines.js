// Along the eastern bend of the lower park. Offsets are visual estimates.
const {max,min,floor,hypot}=Math
const lanes=[1075,3130,2723,80]
function setbacks(r,p,b){
 const edges=[],walls=[]
 function add(a,d){
  for(let i=0;i+3<a.length;i+=2){
   const x=a[i],z=a[i+1],u=a[i+2],v=a[i+3]
   if(max(x,u)<540||min(x,u)>1280||max(z,v)<200||min(z,v)>605)continue
   const dx=u-x,dz=v-z,l=dx*dx+dz*dz
   if(l)edges.push({x,z,dx,dz,l,d})
  }
 }
 r.forEach(([w,,a],i)=>add(a,lanes.includes(i)?2.1:w/2))
 for(const [w,,a] of p)add(a,w/2)
 for(const [,,,,,a] of b){
  if(!a.some((x,i)=>!(i%2)&&x>=500&&x<=1300&&a[i+1]>=170&&a[i+1]<=640))continue
  const xs=a.filter((_,i)=>!(i%2)),zs=a.filter((_,i)=>i%2)
  walls.push([min(...xs),min(...zs),max(...xs),max(...zs)])
 }
 return (x,z,radius)=>{
  const m=radius+2
  if(walls.some(([l,t,u,v])=>x>l-m&&x<u+m&&z>t-m&&z<v+m))return false
  for(const e of edges){
   const a=x-e.x,b=z-e.z,s=max(0,min(1,(a*e.dx+b*e.dz)/e.l))
   if((a-e.dx*s)**2+(b-e.dz*s)**2<(radius+e.d)**2)return false
  }
  return true
 }
}

export function dvushkaPines(art,height,r,p,b){
 const clear=setbacks(r,p,b),trunks=[]
 let seed=739
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const pick=a=>a[floor(random()*a.length)]
 const pine=['#395737','#395c40','#33583d','#41623d']
 const leaves=['#4b713b','#557943','#6e8b3c','#638337','#467040']
 function site(x,z){return art.place(x,height(x,z),z,random()*6.28)}
 function plant(x,z,thuja){
  if(!clear(x,z,thuja?1.6:1.1)||trunks.some(([u,v])=>(u-x)**2+(v-z)**2<13))return
  trunks.push([x,z])
  const f=site(x,z)
  if(thuja){
   const h=7+random()*3
   f.cyl(0,.8,0,.24,2.2,'#624635')
   for(let j=0;j<3;j++){
    const w=2.68-j*.46
    f.part('spire',0,h*(.34+j*.19),0,w,h*.62,w,pine[j])
   }
   return
  }
  const conifer=random()<.59,h=(conifer?11:7)+random()*5
  const wood=conifer?'#895c40':pick(['#645647','#594a3c','#776e5e'])
  const tint=conifer?pine:leaves
  f.cyl(0,h*.44-.2,0,.31+random()*.21,h*.88+.55,wood)
  for(const side of [-1,1]){
   const dx=side*(1.1+random()),dz=random()*2-1,y=h*(.74+random()*.16)
   f.rod(0,y-(conifer?1.6:3),0,dx,y,dz,.18,wood)
   f.part('stone',dx,y,dz,4.5,conifer?2.9:5.4,4.8,pick(tint))
  }
  f.part('stone',0,h,0,4.8,conifer?4.1:5.9,4.7,pick(tint))
 }
 art.level('land',540)
 // Weathered blocks share a low base on the slope above the fork.
 for(let j=0;j<8;j++){
  const x=727+j*2.1,z=303+j*.84+random(),h=2+random()*3
  if(!clear(x,z,3.5))continue
  const f=art.place(x,height(x,z),z,.37)
  f.part('stone',0,.48,0,5.5,h,4.8,'#944d38',0,-.16)
  f.part('stone',.14,h*.46,0,4.45,h*.52,3.7,pick(['#b36247','#a8593e','#b86c50']),0,.23)
  f.part('stone',0,.05,2.18,1.8,1.48,1.8,'#99543b')
 }
 // Follow the original polylines in their stored direction. Positive is
 // right of travel; the southern stretch runs east to west.
 function scatter(id,spacing,offset,place){
  const a=r[id][2]
  let s=random()*spacing
  for(let j=0;j+3<a.length;j+=2){
   if(id===1075&&a[j]<620)break
   const x=a[j],z=a[j+1],dx=a[j+2]-x,dz=a[j+3]-z,len=hypot(dx,dz)
   for(;s<len;s+=spacing*(.8+.4*random())){
    const d=offset(),u=x+dx*s/len,v=z+dz*s/len
    if(id===2723&&d>0&&v>377&&v<443)continue
    if(id===80&&d>6&&(u>637&&u<842||u>1045&&u<1120))continue
    const X=u-d*dz/len,Z=v+d*dx/len
    if(X>722&&X<747&&Z>298&&Z<315)continue
    place(X,Z,d,u)
   }
   s-=len
  }
 }
 art.level('trees',620)
 scatter(1075,4.5,()=>4.8,(x,z,d,u)=>{if(u>630&&u<680)plant(x,z,true)})
 for(const id of lanes)for(const side of [-1,1])for(let row=0;row<2;row++){
  scatter(id,6.2+row,()=>side*(4.4+row*7+random()*(row?6:2)),(x,z)=>plant(x,z,false))
 }
 art.level('trees',300)
 for(const id of lanes)for(const side of [-1,1]){
  scatter(id,4.3,()=>side*(4.5+random()*8),(x,z)=>{
   if(!clear(x,z,2.4)||random()<.3)return
   const f=site(x,z)
   for(const j of [-1,0,1])f.part('hedge',j*.79,.3,.33*j,1.77,.95+random(),1.8,pick(leaves))
  })
 }
 art.level('land')
}
