// Rodnik's low sports wing follows the original north façade. Heights,
// cladding panels, railings and the enclosed links are estimates.
export function profSpa(art,height,r,p,b,lamps=[]){
 const {atan2,PI,sin,cos,hypot}=Math
 const blue='#2e74b0',silver='#cbd1d5',white='#f3f5f2',glass='#3b586b',slate='#666f75'
 const hall=art.place(808,height(838,1227),1223,atan2(8,61))
 art.level('spa',1000)
 // The hall and its two projecting stair cores sit on one level plinth.
 hall.box(30.75,2.64,6,61.5,10.14,12,silver)
 hall.box(30.75,.08,6,61.66,4.42,12.1,slate)
 hall.box(30.75,7.79,6,61.81,.31,12.35,'#a5afb8')
 for(const side of [0,12]){
  const sign=side?-1:1
  hall.box(30.75,6.19,side-sign*.08,61.53,2.04,.22,glass)
  for(const y of [2.38,4.81,7.36,7.94])hall.box(30.75,y,side-sign*.14,61.87,.18,.22,blue)
  for(let i=0;i<=40;i++){
   const x=.23+i*1.525
   hall.box(x,6.16,side-sign*.21,.086,2.19,.09,white)
   if(i%2===0)hall.box(x,3.55,side-sign*.05,.027,2.27,.058,'#8c999f')
  }
 }
 for(const x of [3.7,57.8]){
  hall.box(x,4.92,5.93,7.54,13.13,13.28,silver)
  hall.box(x,.09,5.93,7.6,4.14,13.37,slate)
  for(let i=0;i<5;i++)hall.box(x,2.23+2.28*i,5.93,7.68,.17,13.44,blue)
  for(const d of [-1,1])hall.box(x+d*1.23,6.77,-.743,.035,9.17,.065,'#8b969f')
  hall.box(x,11.51,5.93,7.95,.27,13.68,blue)
  hall.part('pyr',x,12.11,5.93,7.99,1.06,13.74,'#417ba2')
 }
 // Glazed walkway running behind the hall to the tall residential wing.
 for(const [x,z,l,w] of [[10,21,18.17,20.8],[40.4,15,42.93,6.34]]){
  hall.box(x,3.32,z,l,9.58,w,silver)
  hall.box(x,8.18,z,l+.22,.23,w+.19,blue)
  for(const s of [-1,1]){
   for(const y of [3.82,6.58]){
    hall.box(x,y,z+s*w/2,l,1.83,.17,glass)
    for(let j=0;j<l;j+=1.56)hall.box(x-l/2+j,y,z+s*w/2,.112,1.94,.24,white)
   }
  }
 }
 for(const s of [-1,1]){
  hall.box(10+s*9.13,6.53,21,.16,1.99,20.52,glass)
  for(let j=0;j<14;j++)hall.box(10+s*9.13,6.55,11.16+1.49*j,.24,2.02,.087,white)
 }
 const entry=hall.frame(0,0,6,PI/2)
 entry.box(0,2.52,.16,4.16,3.82,.32,glass)
 for(const u of [-2,-1,0,1,2])entry.box(u,2.52,.36,.09,3.77,.11,white)
 entry.box(0,4.51,1.48,5.21,.31,3.49,blue)
 for(const u of [-2.31,2.31])entry.cyl(u,2.4,2.87,.14,4.22,slate)
 art.level('land',360)
 function roadside(x,d){
  const a=r[x<871?1887:2969][2]
  let i=0
  while(i+4<a.length&&a[i+2]>x)i+=2
  const t=atan2(a[i+1]-a[i+3],a[i]-a[i+2])
  const u=x-d*sin(t),v=a[i+1]+(x-a[i])*Math.tan(t)+d*cos(t)
  return art.place(u,height(u,v),v,t)
 }
 const brown='#654534'
 for(const [start,end,d] of [[762,783,6.94],[870,878,6.4],[887,898,6.4],[770,789,-3.44]]){
  const n=Math.ceil((end-start)/2.25),step=(end-start)/n,w=step*1.03
  for(let j=0;j<n;j++){
   const f=roadside(start+step*(j+.5),d)
   if(d>0){
    f.box(-w/2,.97,0,.12,2.56,.12,brown)
    for(const y of [.17,1.91])f.box(0,y,0,w,.076,.07,brown)
    for(let i=-4;i<=4;i++){
     f.box(i*w/9,1.06,0,.047,2.09,.045,brown)
     f.part('pyr',i*w/9,2.17,0,.1,.21,.105,brown)
    }
   }else{
    f.box(0,.09,0,w,.93,.44,'#c99784')
    f.box(0,.58,0,w,.11,.51,'#d7c8b4')
    f.box(-w/2,.98,0,.086,.84,.091,white)
    for(const y of [.79,1.06,1.34])f.box(0,y,0,w,.072,.07,white)
   }
  }
 }
 const lamp=roadside(779,-3.52),[u,,v]=lamp.world(0,0,0)
 if(!lamps.some(([x,z])=>hypot(u-x,v-z)<1.8)){
  lamp.cyl(0,1.93,0,.13,4.41,'#2f3137')
  for(const s of [-1,1]){
   lamp.rod(0,3.31,0,s*.52,3.81,0,.092,'#2f3137')
   lamp.part('orb',s*.52,4.02,0,.44,.44,.44,'#fff4dc')
  }
 }
 art.level('land')
}
