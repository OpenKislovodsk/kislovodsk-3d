// Furniture along the paved park walk. Positive offsets face right uphill.
export function parkIron(art,height,r,p){
 const {atan2,hypot,ceil}=Math,iron='#262d2b',edge='#454b46',wood='#9a5931'
 const road=r[922][2]
 function side(a,i,t,d){
  const dx=a[i+2]-a[i],dz=a[i+3]-a[i+1],l=hypot(dx,dz)
  const x=a[i]+dx*t-d*dz/l,z=a[i+1]+dz*t+d*dx/l
  return [x,height(x,z),z,atan2(dz,dx)]
 }
 function at(x,d){
  let i=0
  while(road[i+2]<x)i+=2
  return side(road,i,(x-road[i])/(road[i+2]-road[i]),d)
 }
 // Join posts across each bend and step the panel edges with the terrain.
 function fence(start,end,solid){
  const d=solid?-5:-4.5,h=solid?2:1.35
  const post=([x,y,z,a])=>{
   const {box,part}=art.place(x,y,z,a)
   box(0,h/2-.05,0,.11,h+.23,.11,solid?'#1e4c43':iron)
   if(!solid)part('pyr',0,h+.14,0,.18,.18,.18,iron)
  }
  let prev=at(start,d)
  post(prev)
  for(let i=2;i<road.length&&road[i-2]<end;i+=2){
   if(road[i]<=start)continue
   const [x,y,z]=prev,[ex,ey,ez]=at(Math.min(road[i],end),d)
   const dx=ex-x,dz=ez-z,n=ceil(hypot(dx,dz)/2.45),l=hypot(dx,dz)/n,a=atan2(dz,dx)
   for(let k=1;k<=n;k++){
    const u=x+dx*k/n,w=z+dz*k/n,v=height(u,w)
    const {box,rod,part}=art.place(...prev.slice(0,3),a)
    const rise=v-prev[1]
    if(solid){
     box(l/2,.92+rise/2,0,l+.015,2.16,.065,'#2b675b',0,atan2(rise,l))
     for(let j=.1;j<l;j+=.19)box(j,.97+rise*j/l,.032,.052,2.04,.032,'#235a51')
     rod(0,h,0,l,h+rise,0,.09,'#3c796a')
    }else{
     for(const b of [.17,.89,1.13])rod(0,b,0,l,b+rise,0,.047,iron)
     for(let j=1;j<10;j++){
      const t=j/10,u=l*t,y=rise*t
      box(u,y+.7,0,.03,1.09,.03,iron)
      part('pyr',u,y+1.3,0,.085,.16,.085,iron)
      if(j%2)for(const s of [-1,1]){
       rod(u,y+.35,0,u+s*.15,y+.59,0,.023,edge)
       rod(u+s*.15,y+.59,0,u,y+.83,0,.023,edge)
      }
     }
    }
    prev=[u,v,w,a]
    post(prev)
   }
  }
 }
 art.level('land',510)
 fence(106,150,true)
 // Break the rail at the return from the parallel sand path.
 fence(504,510,false)
 fence(515,542,false)
 function bench(x){
  const {box,rod,frame}=art.place(...at(x,-9.12))
  for(const u of [-.76,.76]){
   box(u,.18,0,.085,.59,.46,iron)
   rod(u,.3,-.16,u,.95,-.34,.064,iron)
   box(u,.63,0,.07,.055,.51,iron)
   box(u,.53,.19,.055,.23,.055,iron)
  }
  for(let j=0;j<4;j++)box(0,.46,-.16+j*.125,1.93,.056,.107,wood)
  for(let j=0;j<3;j++)box(0,.58+j*.135,-.27-j*.034,1.93,.112,.045,wood)
  const bin=frame(1.63,0,.02)
  bin.part('cup',0,.32,0,.46,.69,.46,edge)
  bin.cyl(0,.65,0,.48,.065,iron)
  bin.cyl(0,.686,0,.39,.012,'#101719')
 }
 for(const x of [304,362,389,420,451,479])bench(x)
 art.level('lamps',580)
 function lamp([x,y,z,a]){
  const {box,cyl,part}=art.place(x,y,z,a)
  box(0,.07,0,.5,.33,.5,iron)
  box(0,.54,0,.35,.75,.35,edge)
  for(const s of [-1,1])box(0,.54,s*.176,.25,.58,.016,iron)
  box(0,.94,0,.43,.09,.43,iron)
  part('ringRoof',0,1.13,0,.39,.3,.39,iron)
  cyl(0,2.49,0,.112,2.5,'#e7e5d9')
  for(const b of [1.29,1.37,3.57,3.68])cyl(0,b,0,.18,.065,iron)
  part('cup',0,3.79,0,.34,.18,.34,iron)
  part('orb',0,4.1,0,.54,.59,.54,'#fff3d5',0,0,2)
  part('ringRoof',0,4.37,0,.36,.1,.36,iron)
  cyl(0,4.46,0,.06,.14,iron)
 }
 for(const [id,index,t] of [[2811,4,.64],[2811,8,.45],[2811,10,.58],[2812,0,.53],[3129,0,.35],[3128,0,.31],[3128,0,.66],[3128,2,.19],[3128,2,.75]])
  lamp(side(r[id][2],index,t,id>=3128?3.04:-3.03))
 for(const x of [110,132,157,181,205,229,250,280,298,319,341,363,384,405,424,443,463,482,501,517,535,558,582])
  lamp(at(x,(x>=274&&x<=341)||x>=535?-2.83:3.05))
 art.level('land')
}
