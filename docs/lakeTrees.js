import {lakeBays} from './lakeStreet.js?v=1'
const {sin,cos,hypot}=Math

// Wooded slopes along Ozyornaya. Pass the footways including lakeWalks.
export function lakeTrees(art,height,r,p,b){
 // Test each tree against footways, kerbs, side streets and building footprints.
 const edges=[],homes=[]
 function add(a,w){
  for(let i=2;i<a.length;i+=2){
   const x=a[i-2],z=a[i-1],u=a[i],v=a[i+1]
   if(Math.max(z,v)<-1450||Math.min(z,v)>-1020||Math.max(x,u)<-2010||Math.min(x,u)>-995)continue
   edges.push([x,z,u-x,v-z,w])
  }
 }
 for(const [w,,a] of [...r,...p])add(a,w/2)
 for(const h of b){
  const a=h[5]
  if(a[0]<-2150||a[0]>-870||a[1]<-1590||a[1]>-880)continue
  homes.push(a);add(a,1.55)
 }
 const bays=lakeBays(r),plants=[]
 function clear(x,z,gap){
  for(const [u,v,dx,dz,w] of edges){
   const t=Math.max(0,Math.min(1,((x-u)*dx+(z-v)*dz)/(dx*dx+dz*dz||1)))
   if(hypot(x-u-t*dx,z-v-t*dz)<w+gap)return false
  }
  for(const [u,v] of bays)if(hypot(x-u,z-v)<3.25+gap)return false
  for(const [u,v] of plants)if(hypot(x-u,z-v)<gap+1.38)return false
  for(const a of homes){
   let inside=false
   for(let i=2;i<a.length;i+=2){
    if((a[i-1]>z)!=(a[i+1]>z)&&x<a[i]+(a[i-2]-a[i])*(z-a[i+1])/(a[i-1]-a[i+1]))inside=!inside
   }
   if(inside)return false
  }
  plants.push([x,z])
  return true
 }
 art.level('trees',565)
 const colors=['#567639','#385e30','#668540','#456833','#728b45','#43663a']
 const a=r[384][2]
 let seed=384
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function row(start,end,offset,step,bush=false){
  let i=2
  for(let n=start;n<end;n+=step*(.74+.52*random())){
   while(i<a.length-2&&a[i]<n)i+=2
   const slope=(a[i+1]-a[i-1])/(a[i]-a[i-2]),t=Math.atan(slope)
   const d=offset+(random()-.5)*(bush?1.1:2.5)
   const x=n-d*sin(t),z=a[i+1]+(n-a[i])*slope+d*cos(t)
   if(!clear(x,z,bush?1.25:1.64))continue
   const f=art.place(x,height(x,z),z,random()*6.28)
   const green=colors[Math.floor(random()*colors.length)]
   if(bush){
    f.part('hedge',0,.54,0,2.32,1.6+random(),1.84,green)
    continue
   }
   const pine=random()<(d>0&&n>=-1887&&n<=-1700 ? .84 : n<-1360 ? .42 : .21)
   const h=(pine?14:9)+random()*5,w=(pine?4.3:6.2)+random()*1.8
   const bark=pine?'#865d41':'#69523a'
   f.cyl(0,h*.36-.25,0,pine ? .36 : .49,h*.72+.5,bark)
   if(pine){
    f.rod(0,h*.6,0,-1.48,h*.72,0,.14,bark)
    f.part('stone',-1.36,h*.73,0,w*.77,h*.21,w*.7,'#254b37')
    f.part('stone',.65,h*.79,.27,w,h*.29,w*.88,'#345b41',.64)
    f.part('hedge',0,h*.93,0,w*.68,h*.21,w*.67,'#446746')
   }else{
    f.part('stone',0,h*.72,0,w,h*.63,w*.95,green)
    f.part('hedge',-w*.28,h*.65,.55,w*.67,h*.48,w*.7,'#416332')
    f.part('hedge',w*.25,h*.77,-.5,w*.72,h*.5,w*.76,green)
   }
  }
 }
 row(-1960,-1360,-8,6.5)
 row(-1957,-1360,-15,7.6)
 row(-1960,-1060,9.3,6.5)
 row(-1956,-1060,16,7)
 row(-1959,-1060,23,8.5)
 row(-1958,-1360,-7,3.7,true)
 row(-1955,-1360,-11,4.2,true)
}
