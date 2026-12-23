// Olkhovka bank. Dimensions and planting intervals are estimates.
export function olNorth(art,height,r,p,b,lamps=[]){
 const {sin,cos,atan2,ceil,hypot,PI}=Math
 const road=r[472][2],rust='#804d3a',bark='#60503e'
 function frame(n,d){
  let i=0
  while(road[i+2]<n)i+=2
  const t=atan2(road[i+3]-road[i+1],road[i+2]-road[i])
  const x=n-d*sin(t),z=road[i+1]+(n-road[i])*Math.tan(t)+d*cos(t)
  return [x,z,t]
 }
 function at(n,d){
  const [x,z,t]=frame(n,d)
  return art.place(x,height(x,z),z,t)
 }
 // Miter adjacent sections at bends so the fence remains continuous.
 function edge(n,d){
  const [x,z,t]=frame(n,0),u=frame(n+.001,0)[2],a=(u+t)/2
  return [x-d*sin(a)/cos(a-t),z+d*cos(a)/cos(a-t)]
 }
 art.level('land',325)
 // Follow the grade segment by segment; keep all the wall footings on dry land.
 for(const [lo,hi,d,type] of [
  [-65,-53,-3.58,0],[-53,-39,-3.58,0],[-39,-26,-3.58,0],[-26,-10,-3.58,0],
  [-10,5,-3.58,0],[5,27,-3.58,0],[27,80,-3.58,0],
  [-64,-53,5.68,1],[-53,-39,5.68,1],[-39,-32,5.68,1],
  [-22,-10,4.61,2],[-10,-6,4.61,2],
  [3,5,4.35,3],[5,13,4.35,3],[13,18,4.35,4],[18,27,4.35,3],[27,35,4.35,3]
 ]){
  const [x,z]=edge(lo,d),[u,v]=edge(hi,d)
  const len=hypot(u-x,v-z),angle=atan2(v-z,u-x)
  const count=ceil(len/2.38),w=len/count,h=type===2?1.16:type===4?.08:.49
  for(let i=0;i<count;i++){
   const k=(i+.5)/count,X=x+(u-x)*k,Z=z+(v-z)*k
   const f=art.place(X,height(X,Z),Z,angle)
   f.box(0,h*.5-.52,0,w+.06,h+1.04,.36,i%3?'#94816d':'#a18e79')
   f.box(0,h,0,w+.08,.124,.45,'#c8b8a4')
   if(!type||type===2)for(let j=0;j<3;j++){
    f.box(w*(j-1)/3,h-.23,type?-.186:.186,w/3-.03,.25,.035,(i+j)%2?'#b2a088':'#a79681')
   }
   if(!type)continue
   const col=type===2?rust:type===1?'#893e33':'#7d827f'
   f.box(-w/2,h+.8,0,.103,1.84,.12,col)
   if(type===2){
    for(const y of [.24,1.38])f.box(0,h+y,0,w,.058,.063,rust)
    for(let j=1;j<12;j++)f.box(w*(j/12-.5),h+.8,0,.044,1.66,.044,rust)
   }else{
    const high=type===4?2.13:1.74
    f.box(0,h+high/2,0,w,high,.092,type===3?'#b6b8b3':col)
    for(let j=-5;j<=5;j++)f.box(w*j/11,h+high/2,-.056,.046,high,.05,type===3?'#9d9e97':col)
    f.box(0,h+high,0,w,.074,.147,col)
    if(type===4)f.rod(-w/2,.16,-.1,w/2,2.17,-.1,.075,'#56595b')
   }
  }
 }
 // The steep river side has very little soil between the parapet and the channel.
 for(const [d,xs] of [
  [-4.51,[-63,-58,-54,-49,-45,-41,-38,-34,-31,-27,-24,-21,-17,-14,-11,-6,0,8,14,20,24,31,37,43]],
  [-3.97,[48,54,60,65,70,77]],
  [4.52,[-63,-59,-54,-48,-44,-39,-35,44,48,64,69,74,79]],
  [6.95,[52,57,61]]
 ]){
  for(const n of xs){
   const f=at(n,d),[x,,z]=f.world(0,0,0)
   if(lamps.some(([u,v])=>hypot(u-x,v-z)<1.24))continue
   const h=7.2+1.36*cos(n)
   f.part('hedge',0,.74,0,4.37,2.41+sin(n),2.31,n%3?'#587937':'#71953e',n)
   if(n===-6){
    f.cyl(0,2.23,0,.58,5.3,bark)
    for(let k=0;k<11;k++){
     const a=2*PI*k/11,u=3.04*cos(a),v=2.59*sin(a)
     f.rod(0,3.75,0,u,6.68,v,.17,bark)
     f.part('stone',u*.73,6.54,v*.73,3.91,3.29,3.62,'#739343',a)
     f.part('stone',u,4.84,v,1.86,4.55+sin(k),1.73,k%2?'#709042':'#5e8139',a)
    }
    continue
   }
   if(sin(n)<-.62)continue
   f.cyl(0,2.25,0,.33,5.21,bark)
   for(let j=-1;j<=1;j++){
    f.rod(0,2.81,0,1.51*j,h*.74,cos(n+j),.139,bark)
    f.part('stone',1.51*j,h-.91*j*j,cos(n+j),5.37,5.72,5.11,j?'#486934':'#638639',n+j)
   }
  }
 }
 for(const n of [-52,-2,39]){
  const f=at(n,-3.24),[x,,z]=f.world(0,0,0)
  if(lamps.some(([u,v])=>hypot(u-x,v-z)<12))continue
  f.cyl(0,3.13,0,.149,6.67,'#666967')
  f.rod(0,5.94,0,0,6.66,1.2,.082,'#535754')
  f.box(0,6.66,1.44,.31,.14,.85,'#676763')
  f.box(0,6.56,1.44,.28,.064,.77,'#f9ecc5')
 }
 art.level('land')
}
