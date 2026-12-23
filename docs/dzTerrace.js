// Estimated street furniture and façades on the middle stretch of Dzerzhinskogo.
export function dzTerrace(art,height,r,p,b){
 const a=r[182][2],{PI,hypot,atan2,ceil}=Math
 const ink='#333635',rail='#303d38',pine='#224e44',wood='#a66b3f',white='#f4efdd',glass='#425963'
 const at=(x,z,t)=>art.place(x,height(x,z),z,t)
 function point(n,d){
  let i=0
  while(i+4<a.length&&-a[i+3]<n)i+=2
  const dx=a[i+2]-a[i],dz=a[i+3]-a[i+1],l=hypot(dx,dz)
  return [a[i]+(-n-a[i+1])*dx/dz-d*dz/l,-n+d*dx/l,atan2(dz,dx)]
 }
 const site=(n,d)=>at(...point(n,d))
 art.level('land',495)
 // Local positive Z faces the road on the west side.
 function fence(start,end,d,h,iron){
  const [x,z]=point(start,d),[u,v]=point(end,d),length=hypot(x-u,z-v)
  const count=ceil(length/2.4),w=length/count
  for(let j=0;j<count;j++){
   const t=(j+.5)/count
   const f=at(x+(u-x)*t,z+(v-z)*t,atan2(v-z,u-x))
   f.box(0,h*.5-.35,0,w+.02,h+.7,.48,iron?'#968572':'#93928e')
   f.box(0,h,0,w+.04,.13,.58,'#b8b1a1')
   if(!iron)continue
   if(h>1)for(let k=0;k<4;k++)for(let s=-1;s<=1;s++)
    f.box(.328*s*w+(k%2?.06:-.06),h-.25-k*.428,.245,w*.307,.386,.06,['#968572','#ad9b85','#a7947a'][(k+j+s+1)%3])
   f.box(-w/2,h+.63,0,.103,1.43,.103,ink)
   for(const y of [.23,1.07,1.19])f.box(0,h+y,0,w,.054,.05,rail)
   for(let k=1;k<11;k++){
    const u=w*(k/11-.5)
    f.box(u,h+.72,0,.026,1.2,.03,rail)
    if(k%2)f.part('spire',u,h+1.38,0,.073,.16,.073,ink)
   }
  }
 }
 fence(650,670,-13.4,1.82,true)
 fence(664,686,12.32,.93,false)
 fence(838,854,-15.25,.35,true)
 // Bus stop marker and opposite shelter.
 const stop=site(615,-12.6).frame(0,0,0,-PI/2)
 stop.cyl(0,1.54,0,.085,3.37,'#8d9291')
 stop.box(0,2.71,0,.78,1.05,.08,'#28569c')
 stop.box(0,2.77,.05,.63,.64,.04,white)
 stop.box(0,2.77,.08,.49,.24,.036,ink)
 for(let i=-2;i<=2;i++)stop.box(i*.09,2.807,.102,.067,.095,.02,white)
 for(const s of [-1,1])stop.part('cyl',s*.144,2.638,.092,.08,.04,.08,ink,0,0,0,PI/2)
 const shelter=site(624,10.65)
 shelter.box(0,-.25,0,6.85,.74,2.83,'#b6a898')
 for(const x of [-3.12,0,3.12]){
  shelter.box(x,1.36,.8,.13,2.82,.13,pine)
  shelter.rod(x,1.92,.8,x,2.98,-.96,.105,pine)
  shelter.box(x,2.86,0,.12,.13,2.68,pine)
 }
 shelter.box(0,2.97,0,6.72,.16,2.79,pine)
 for(let i=0;i<6;i++)shelter.box(0,2.85,-1.1+i*.45,6.41,.07,.4,wood)
 for(const u of [-1.65,1.65]){
  for(const s of [-1,1])shelter.box(u+s*.94,.31,.19,.08,.57,.52,pine)
  for(let j=0;j<4;j++)shelter.box(u,.62,j*.137-.08,2.76,.07,.121,wood)
  for(let j=0;j<3;j++)shelter.box(u,.84+j*.139,.49,2.76,.115,.075,wood)
 }
 // Raised café deck between the walkway and the corner building.
 const deck=site(657,15.98)
 deck.box(0,-.41,0,14,3.76,5.64,'#8e8981')
 deck.box(0,1.52,0,14.24,.19,5.84,'#c0ae97')
 for(let j=-2;j<=2;j++){
  for(const s of [-1,1])deck.box(j*3.39,3.23,2.62*s,.14,3.28,.14,ink)
  deck.box(j*3.39,4.87,0,.14,.19,6.22,ink)
 }
 deck.box(0,5.04,0,14.61,.21,6.38,'#393a36')
 deck.box(0,4.92,-3.11,14.61,.33,.13,wood)
 for(const y of [1.78,2.52])deck.box(0,y,-2.63,13.6,.073,.074,ink)
 for(let k=-32;k<=32;k++)deck.box(k*.207,2.14,-2.63,.035,.79,.035,ink)
 for(const x of [-5.1,-1.7,1.7,5.1]){
  deck.cyl(x,2,0,.13,.82,ink)
  deck.cyl(x,2.41,0,1.3,.095,wood)
  for(const s of [-1,1]){
   deck.box(x+s,1.85,0,.49,.52,.54,'#815437')
   deck.box(x+s*1.23,2.27,0,.08,.51,.55,wood)
  }
 }
 // Shopfront follows the recessed perimeter of number 30.
 const wall=b[3098][5]
 for(const i of [4,8,12,16]){
  const [x,z,u,v]=wall.slice(i,i+4),w=hypot(u-x,v-z)
  const q=at((x+u)/2,(z+v)/2,atan2(v-z,u-x))
  q.box(0,1.43,-.12,w,3.52,.27,'#a75d39')
  q.box(0,1.67,-.29,w-.26,2.57,.09,glass)
  for(let j=-1;j<=1;j++)q.box(j*w*.29,1.67,-.36,.07,2.6,.06,white)
  q.box(0,3.41,-.72,w+.12,.49,1.54,'#53a044')
 }
 const edge=b[2476][5]
 let base=0
 for(let i=0;i<edge.length-2;i+=2)base+=height(edge[i],edge[i+1])
 base/=(edge.length/2-1)
 for(let i=4;i<12;i+=2){
  const [x,z,u,v]=edge.slice(i,i+4)
  const q=art.place((x+u)/2,base,(z+v)/2,atan2(v-z,u-x))
  q.box(0,3.25,.115,hypot(u-x,v-z)+.06,.78,.29,'#923549')
 }
 art.level('trees',550)
 for(const [start,end,d,size] of [[670,686,-13,8.7],[718,729,12.1,3.12]]){
  for(let n=start;n<=end;n+=size>5?2:1.34){
   const f=site(n,d),h=size+.47*Math.sin(n)
   f.cyl(0,.47,0,.16,1.32,'#584938')
   f.part('stone',0,h*.44,0,h*.35,h*.88,h*.35,'#365d32')
   f.part('spire',0,h*.71,0,h*.32,h*.69,h*.32,'#47723b')
  }
 }
 art.level('land')
}
