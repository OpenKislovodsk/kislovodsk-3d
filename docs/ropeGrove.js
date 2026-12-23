// Rope course beside the lower fitness trail. The tree locations and spans
// are estimates, with the two levels following the grade of the hillside.
export function ropeGrove(art,height,r,p){
 const {atan2,hypot,ceil,cos,sin,PI}=Math
 const dark='#663925',wood='#925336',light='#b97a4a',rope='#eadaba',steel='#37403d'
 const at=(x,z,a=0)=>art.place(x,height(x,z),z,a)
 const ground=art.place(0,0,0)
 const track=r[2723][2]
 // Follow the outside of the bend at a constant setback. Intersect the
 // adjacent parallels at each corner so the rope net stays continuous.
 function postLine(i){
  const x=track[i],z=track[i+1]
  const a=atan2(z-track[i-1],x-track[i-2]),b=atan2(track[i+3]-z,track[i+2]-x)
  const d=3.6/(1+cos(a-b))
  return [x-d*(sin(a)+sin(b)),z+d*(cos(a)+cos(b))]
 }
 function net([x,z],[u,v]){
  const n=ceil(hypot(x-u,z-v)/2.48)
  let last
  for(let i=0;i<=n;i++){
   const X=x+(u-x)*i/n,Z=z+(v-z)*i/n,Y=height(X,Z)
   if(!i||i===n||i%2===0)at(X,Z).box(0,.43,0,.14,1.32,.14,wood)
   if(last){
    const [a,b,c]=last
    for(const h of [.21,.61,1.04])ground.rod(a,b+h,c,X,Y+h,Z,.029,rope)
    for(let k=1;k<=4;k++){
     const t=k/4,m=a+t*(X-a),y=b+t*(Y-b),w=c+t*(Z-c)
     ground.rod(m,y+.21,w,m,y+1.04,w,.022,rope)
    }
   }
   last=[X,Y,Z]
  }
 }
 art.level('land',420)
 const turn=postLine(6),south=postLine(10)
 net([637,380.5],turn)
 net(turn,[611,395.77])
 net([606,401.25],south)
 net(south,[592,428])
 // Facing the lane, leave an open gate between the numbered notice boards.
 function board(x,z,label,color){
  const q=at(x,z,-.79)
  for(let i=-4;i<=4;i++)q.box(.15*i,1.04,0,.143,2.34,.09,i%2?wood:dark)
  for(const s of [-1,1]){
   q.box(.71*s,1.15,0,.14,2.68,.16,dark)
   q.box(.71*s,2.52,0,.2,.08,.2,light)
  }
  q.box(0,2.25,0,1.66,.13,.25,wood)
  q.sign(0,2.08,.14,1.8,.36,label,'#fffdee',color)
  q.box(0,1.31,.065,.88,.58,.06,'#a53125')
  for(let k=0;k<4;k++)q.box(0,1.45-.09*k,.1,k?.48:.68,.032,.015,rope)
 }
 board(605,400.5,'1  ЖЁЛТАЯ ТРАССА','#b58919')
 board(610,394.6,'2  СИНЯЯ ТРАССА','#2377a4')
 const sites=[[604,396],[594,400],[583,407],[582,394],[591,384],[602,383],[614,385],[623,378],[607,375]]
 const base=height(604,396)
 const nodes=sites.map(([x,z],i)=>{
  const q=at(x,z),y=height(x,z),h=15.2+2.7*sin(i*39)
  q.cyl(0,h*.49,0,.54,h+.65,'#654833')
  q.cyl(0,.43,0,.75,1.36,'#5c402d')
  for(let j=0;j<3;j++){
   const u=sin(i+j*2.1)*1.44,w=cos(i+j*2.1)*1.44
   q.rod(0,h-4.9,0,u,h-1+j*.87,w,.18,'#654833')
   q.part('stone',u,h-1+j*.87,w,4.7,4.9,4.7,j===1?'#335535':'#3c623c')
  }
  const deck=y*.59+base*.41+3.55
  for(const v of [deck,deck+3.32]){
   const f=art.place(x,v,z)
   for(let j=-4;j<=4;j++)f.box(.24*j,-.07,0,.231,.14,2.13,j%2?wood:light)
   for(const s of [-1,1]){
    f.box(.74*s,-.23,0,.16,.22,2.18,dark)
    f.rod(0,-1.2,0,.74*s,-.31,0,.14,dark)
    f.rod(0,-1.2,0,0,-.21,.85*s,.14,dark)
   }
   for(const v of [-.81,1.18,2.15])f.cyl(0,v,0,.61,.1,steel)
  }
  return [x,deck,z]
 })
 function ladder(i,upper,angle){
  const [x,y,z]=nodes[i],v=y+(upper?3.32:0)
  const q=art.place(x,v,z,angle)
  const [u,,w]=q.world(0,0,2.26)
  const h=v-height(u,w)+.15
  for(const s of [-1,1])q.rod(.45*s,-h,2.26,.45*s,.68,.93,.115,wood)
  for(let j=1;j<h/.32;j++)q.rod(-.46,-j*.32,1.05+1.21*j*.32/h,.46,-j*.32,1.05+1.21*j*.32/h,.09,light)
 }
 ladder(0,false,-.8)
 ladder(6,true,-.45)
 ladder(2,false,0)
 ladder(8,true,PI/2)
 // Sample both hand lines and the deck along the same sagging cable.
 function span(i,j,high){
  const [x,y,z]=nodes[i],[u,v,w]=nodes[j],l=hypot(u-x,w-z)
  const q=art.place(x,y+(high?3.32:0),z,atan2(w-z,u-x))
  const n=ceil((l-2)/(high?.68:.43)),step=(l-2)/n
  const rise=t=>(v-y)*t-2.14*t*(1-t)
  q.rod(0,2.15,0,l,v-y+2.15,0,.044,steel)
  for(let k=0;k<n;k++){
   const a=1+k*step,b=a+step,A=rise(a/l),B=rise(b/l)
   q.box((a+b)/2,(A+B)/2-.062,0,high?.24:step-.045,.108,.96,k%2?light:wood,0,atan2(B-A,step))
   for(const s of [-.43,.43]){
    q.rod(a,A-.12,s,b,B-.12,s,.044,steel)
    q.rod(a,A+1.12,s,b,B+1.12,s,.049,rope)
    if(high||k%2===0)q.rod(a,A-.12,s,a,A+1.12,s,.03,rope)
    if(!k)q.rod(0,1.18,0,a,A+1.12,s,.042,rope)
    if(k===n-1)q.rod(b,B+1.12,s,l,v-y+1.18,0,.042,rope)
   }
  }
 }
 for(let i=0;i<7;i++){
  span(i,i+1,false)
  span(i,i+1,true)
 }
 span(7,8,true)
 span(8,5,false)
 span(5,0,true)
 art.level('land')
}
