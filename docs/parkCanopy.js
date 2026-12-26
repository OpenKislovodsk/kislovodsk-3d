// The lower park has two distinct planting patterns: a clipped avenue and
// irregular woodland. Distances and crown sizes are visual estimates in metres.
// Контуры площадок у кафе «Старый парк» и Лукоморья.
// OpenStreetMap w944310808, w724023829.
const yards=[
 [269.1,585.8,-.31,29.6,19.3],
 [51.7,408.2,-.735,39.6,18.9]
]
const route=[2811,2812,922,3129,3128]
const leaves=['#527837','#476d37','#668342','#416036','#547e42']
const bark=['#67594a','#55483e','#67513d']

function clearances(r,p,b){
 const edges=[]
 function add(a,margin){
  for(let i=0;i+3<a.length;i+=2){
   const x=a[i],z=a[i+1],u=a[i+2],v=a[i+3],dx=u-x,dz=v-z
   if(Math.max(x,u)<-25||Math.min(x,u)>760||Math.max(z,v)<290||Math.min(z,v)>650)continue
   const len=dx*dx+dz*dz
   if(len)edges.push({x,z,dx,dz,len,margin})
  }
 }
 r.forEach(([w,,a],i)=>add(a,route.includes(i)?2.3:w/2))
 p.forEach(([w,,a])=>add(a,w/2))
 // Test the actual terrace footprints: a bounding rectangle around the
 // oblique cafe at the bend would extend into the central planting strip.
 const walls=[]
 for(const building of b){
  const a=building[5]
  if(!a.some((x,i)=>!(i%2)&&x>-25&&x<760&&a[i+1]>290&&a[i+1]<650))continue
  add(a,1.15)
  walls.push(a)
 }
 return (x,z,radius)=>{
  if(x>232&&x<283&&z>524)return false
  for(const [a,b,yaw,w,d] of yards){
   const u=x-a,v=z-b,co=Math.cos(yaw),si=Math.sin(yaw)
   if(Math.abs(u*co+v*si)<w/2+radius&&Math.abs(v*co-u*si)<d/2+radius)return false
  }
  for(const a of walls){
   let inside=false
   for(let i=0,j=a.length-2;i<a.length;j=i,i+=2){
    const u=a[i+1],v=a[j+1]
    if((u>z)!==(v>z)&&x<a[i]+(z-u)*(a[j]-a[i])/(v-u))inside=!inside
   }
   if(inside)return false
  }
  for(const e of edges){
   const a=x-e.x,b=z-e.z,t=Math.max(0,Math.min(1,(a*e.dx+b*e.dz)/e.len))
   if((a-e.dx*t)**2+(b-e.dz*t)**2<(radius+e.margin)**2)return false
  }
  return true
 }
}

export function parkCanopy(art,height,r,p,b=[]){
 const clear=clearances(r,p,b),trunks=[]
 let seed=331
 const random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
 const pick=a=>a[Math.floor(random()*a.length)]
 const path=route.flatMap((id,i)=>r[id][2].slice(i?2:0))
 // Keep the spacing continuous across road boundaries and bends.
 function along(step,offset,draw){
  let s=step/2
  for(let i=0;i+3<path.length;i+=2){
   const x=path[i],z=path[i+1],dx=path[i+2]-x,dz=path[i+3]-z,len=Math.hypot(dx,dz)
   const angle=Math.atan2(dz,dx)
   for(;s<len;s+=step){
    const X=x+dx*s/len,d=offset(X)
    draw(X-dz*d/len,z+(dz*s+dx*d)/len,angle,d)
   }
   s-=len
  }
 }
 function tree(x,z,clipped){
  if(!clear(x,z,clipped ? .64 : .84)||trunks.some(([a,b])=>(x-a)**2+(z-b)**2<14))return
  trunks.push([x,z])
  const f=art.place(x,height(x,z),z,random()*6.28),wood=pick(bark)
  if(clipped){
   f.cyl(0,1.08,0,.19,2.64,wood)
   f.part('orb',0,2.98,0,2.46,2.18,2.46,pick(leaves))
   return
  }
  const top=6.8+random()*4.8,w=4.9+random()*2.2,base=top*.49
  f.cyl(0,base/2,0,.36+random()*.29,base+.67,wood)
  for(const side of [-1,1]){
   const a=side*w*.29,z=1.6*random()-.8,y=top-random()*1.72
   f.rod(0,base-.43,0,a,y,z,.24,wood)
   f.part('stone',a,y,z,w*.94,w*1.06,w,pick(leaves))
  }
  f.part('stone',0,top+1.7,0,w,w*1.03,w,pick(leaves))
 }
 function avenue(x){return x>283&&x<495&&(x<398||x>405)}
 // Обе площадки нанесены по контурам, размеры и цвета оборудования оценочны.
 art.level('land',840)
 for(const [x,z,yaw,w,d] of yards){
  const co=Math.cos(yaw),si=Math.sin(yaw)
  const world=(u,v)=>[x+u*co-v*si,z+u*si+v*co]
  const ground=(u,v)=>height(...world(u,v))
  const rows=Math.ceil(w/3),cols=Math.ceil(d/3)
  const a=w/rows,b=d/cols
  for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){
   const u=(i+.5)*a-w/2,v=(j+.5)*b-d/2
   const [s,t]=world(u,v)
   const roll=Math.atan2(ground(u+a/2,v)-ground(u-a/2,v),a)
   const tilt=Math.atan2(ground(u,v-b/2)-ground(u,v+b/2),b)
   art.place(s,ground(u,v),t,yaw).box(0,.045,0,a+.01,.16,b+.01,x>200?'#94987a':'#a16d56',0,roll,0,tilt)
  }
 }
 for(const u of [-8,0,8]){
  for(const v of [-4,4]){
   const x=269.1+u*.952+v*.305,z=585.8-u*.305+v*.952
   const f=art.place(x,height(x,z),z,-.31)
   const metal='#484f4e',paint='#d4ac49'
   for(const side of [-1,1])f.cyl(side*.72,1.13,0,.09,2.26,metal)
   for(let j=0;j<6;j++)f.box(0,.76+j*.26,0,1.44,.053,.049,j===5?paint:metal)
   if(v<0)for(const side of [-1,1]){
    f.rod(-.72,1.12,side*.31,.72,1.12,side*.31,.065,paint)
    for(const edge of [-1,1])f.cyl(edge*.72,.56,side*.31,.069,1.12,metal)
   }
  }
 }
 art.level('trees',590)
 // Сохраняем просветы у входов и не перекрываем дорогу.
 for(const [x,z,w,d] of [[123,442,26,34],[177,509,37,16],[214,519,27,16],[314,593,22,16]]){
  for(let i=0;i<46;i++){
   const a=i*2.4,s=Math.sqrt((i+.5)/46)
   const u=x+w*s*Math.cos(a),v=z+d*s*Math.sin(a)
   if(u>80&&v>397)tree(u,v,false)
  }
 }
 along(5.45,()=>-3.59,(x,z)=>{
  if(avenue(x))tree(x,z,true)
  else if(x>580&&x<700)tree(x,z,false)
 })
 function terrace(x,d){return d>0&&((x>35&&x<77)||(x>279&&x<360)||(x>535&&x<592))}
 for(const side of [-1,1])for(const row of [0,1]){
  along(7.25+row*1.85,x=>side*((side<0&&x>269?10.7:4.15)+row*7.3+random()*2.76),(x,z,a,d)=>{
   if(!terrace(x,d))tree(x,z,false)
  })
 }
 art.level('trees',330)
 along(.96,()=>-3.59,(x,z,a)=>{
  if(!avenue(x)||!clear(x,z,.6))return
  const f=art.place(x,height(x,z),z,a)
  f.box(0,.23,0,1.04,.65,.74,'#385e32')
  f.part('stone',0,.54,0,1.44,.51,.94,pick(leaves))
 })
 for(const side of [-1,1]){
  along(3.76,x=>side*((side<0&&x>269?11:4.9)+random()*5),(x,z,a,d)=>{
   if(terrace(x,d)||!clear(x,z,1.6)||random()<.34)return
   const f=art.place(x,height(x,z),z,a)
   for(const j of [-1,0,1])f.part('hedge',j*.8,.37,j*.26,1.94,.96+random(),1.68,pick(leaves))
  })
 }
}
