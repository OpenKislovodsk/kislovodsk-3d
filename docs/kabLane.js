// Спокойный, оба въезда на склон и нижний проезд. Середина петли
// без панорам, продолжение колеи между въездами условное.
export function paintKabLane(c,r,real,fine){
 c.save()
 c.lineCap='butt'
 c.lineJoin='round'
 for(const id of [462,463]){
  const a=r[id][2].slice()
  for(const [i,j] of [[0,2],[a.length-2,a.length-4]]){
   const dx=a[j]-a[i],dz=a[j+1]-a[i+1],k=2.9/Math.hypot(dx,dz)
   a[i]+=dx*k;a[i+1]+=dz*k
  }
  function line(d,w,color){
   c.beginPath()
   for(let i=0;i<a.length;i+=2){
    const lo=Math.max(0,i-2),hi=Math.min(a.length-2,i+2)
    const dx=a[hi]-a[lo],dz=a[hi+1]-a[lo+1],k=d/Math.hypot(dx,dz)
    c.lineTo(a[i]-dz*k,a[i+1]+dx*k)
   }
   c.strokeStyle=color;c.lineWidth=w;c.stroke()
  }
  line(0,4.56,real?'#757348':'#a8ad72')
  line(0,3.27,real?'#907862':'#c6ad90')
  if(id===462)line(0,.62,real?'#687144':'#96a762')
  for(const d of [-.81,.81]){
   line(d,.68,real?'#a78e75':'#dac3a7')
   if(fine){
    c.setLineDash([.16,.75,.24,.31,.07,1.72])
    line(d,.53,'#49392742')
    c.setLineDash([])
   }
  }
 }
 c.restore()
}

export function kabLane(art,height,r,p,b){
 const iron='#493b34',grey='#ada795',wood='#795540'
 const at=(x,z,t=0)=>art.place(x,height(x,z),z,t)
 // Southern lane. The centre line runs north from Artyoma.
 const a=r[463][2],angle=Math.atan2(a[3]-a[1],a[2]-a[0])
 const lane=(u,d)=>at(a[0]+u*Math.cos(angle)-d*Math.sin(angle),a[1]+u*Math.sin(angle)+d*Math.cos(angle),angle)
 art.level('land',480)
 function wall(from,to,d,color){
  for(let j=from;j<to;j++){
   const q=lane(j+.5,d)
   q.box(0,.78,0,1.025,2.34,.21,color)
   q.box(0,1.98,0,1.045,.11,.31,'#847c6d')
   if(color===grey)for(let i=0;i<6;i++){
    q.box(0,.24+i*.294,0,1.014,.019,.222,'#8d8577')
    q.box(i%2?.21:-.24,.38+i*.294,0,.019,.26,.22,'#8d8577')
   }
  }
 }
 function gate(u,d,color){
  const q=lane(u,d)
  for(const s of [-1,1]){
   q.box(1.68*s,.95,0,.17,2.47,.25,iron)
   q.box(.81*s,.99,0,1.6,2.04,.105,color)
   for(let k=0;k<8;k++)q.box((.14+.193*k)*s,1,0,.046,1.95,.143,color)
   for(const y of [.22,1.83])q.box(.81*s,y,0,1.58,.063,.153,iron)
  }
  q.box(0,2.19,0,3.82,.12,.63,iron)
 }
 wall(8,23,3.14,'#bcb7a6')
 wall(23,40,3.14,grey)
 gate(41.7,3.14,'#793d36')
 wall(43.4,47.4,3.14,grey)
 gate(49,3.14,'#664435')
 gate(19,-3.16,'#66413c')
 wall(20.7,29.7,-3.16,'#95887a')
 wall(48,55,-3.16,'#b7ac8f')
 gate(56.69,-3.16,'#eee0b6')
 for(const [id,tint] of [[6337,'#d5be95'],[3816,'#d1b68c'],[6338,'#bc6945']]){
  const v=b[id][5]
  // Select the long edge facing the lane.
  let best=-Infinity,face
  for(let i=2;i<v.length;i+=2){
   const x=(v[i-2]+v[i])/2,z=(v[i-1]+v[i+1])/2
   const dx=v[i]-v[i-2],dz=v[i+1]-v[i-1],len=Math.hypot(dx,dz)
   const d=(x-a[0])*-Math.sin(angle)+(z-a[1])*Math.cos(angle)
   if(len<4||-Math.abs(d)<=best)continue
   best=-Math.abs(d)
   const t=Math.atan2(dz,dx)
   face=[x,z,t+(Math.cos(t-angle)*d>0?Math.PI:0),len]
  }
  if(!face)continue
  const [x,z,t,l]=face,q=at(x,z,t)
  q.box(0,1.17,.06,l,4.16,.19,tint)
  q.box(0,3.29,.16,l+.21,.2,.53,'#e9ded1')
  const n=Math.floor(l/2.8)
  for(let j=0;j<n;j++){
   const u=l*((j+.5)/n-.5)
   q.box(u,1.77,.2,1.25,1.59,.135,'#ece7da')
   q.box(u,1.77,.28,1.09,1.42,.05,'#455764')
   q.box(u,1.77,.32,.056,1.4,.06,'#fff6ea')
   q.box(u,1,.36,1.37,.084,.34,'#e1d5bd')
  }
 }
 // Poles and backyard tree belts. Keep the trunks outside the roads.
 const near=v=>v.some((x,i)=>!(i%2)&&x>-805&&x<-370&&v[i+1]>900&&v[i+1]<1260)
 const roads=[...r,...p].filter(q=>near(q[2]))
 const lots=b.map(q=>q[5]).filter(near)
 function clear(x,z,pad){
  for(const [w,,v] of roads)for(let i=2;i<v.length;i+=2){
   const dx=v[i]-v[i-2],dz=v[i+1]-v[i-1],u=x-v[i-2],s=z-v[i-1]
   const f=Math.max(0,Math.min(1,(dx*u+dz*s)/(dx*dx+dz*dz||1)))
   if(Math.hypot(u-f*dx,s-f*dz)<w/2+pad)return false
  }
  for(const v of lots){
   let inside=false
   for(let i=2;i<v.length;i+=2){
    const a=v[i-1],b=v[i+1]
    if((a>z)!==(b>z)&&x<v[i-2]+(z-a)*(v[i]-v[i-2])/(b-a))inside=!inside
   }
   if(inside)return false
  }
  return true
 }
 for(const [x,z] of [[-484,1166],[-515,1165],[-550,1154],[-582,1145],[-614,1127],[-663,1110],[-699,1075],[-640,1180],[-431,985]]){
  if(!clear(x,z,.21))continue
  const q=at(x,z)
  q.cyl(0,3.19,0,.19,7.28,wood)
  q.cyl(0,.56,0,.27,1.61,grey)
  q.box(0,6.35,0,.11,.09,1.46,iron)
  for(let i=-1;i<=1;i++)q.cyl(0,6.48,i*.61,.114,.18,'#e1dccc')
 }
 art.level('trees',710)
 let seed=517
 const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223)>>>0)/4294967296
 function grove(x,z,X,Z,n){
  for(let i=0;i<n;i++){
   const t=(i+rnd())/n,u=x+t*(X-x)+rnd()*2-1,v=z+t*(Z-z)+rnd()*2-1
   if(!clear(u,v,1.71))continue
   const q=at(u,v,i)
   q.part('hedge',0,.59,0,2.37,1.88,2.41,'#456833')
   if(i%3)continue
   const y=6.57+rnd()*2.2
   q.cyl(0,y*.34,0,.29,y*.83,'#604c3b')
   for(let j=-1;j<=1;j++){
    q.rod(0,1.85,0,j*1.33,y-.45,j*.59,.14,'#67523d')
    q.part('stone',j*1.33,y-Math.abs(j),j*.59,4.28,4.65,4.19,j===0?'#608140':'#436735')
   }
  }
 }
 grove(-724,1046,-684,1104,28)
 grove(-665,1106,-642,1117,14)
 grove(-640,1111,-639,1085,14)
 grove(-620,1136,-589,1146,15)
 grove(-563,1141,-537,1148,15)
 grove(-522,1153,-489,1163,11)
 grove(-512,1166,-477,1177,10)
 grove(-649,1201,-644,1182,7)
 grove(-440,981,-461,979,11)
 art.level('land')
}
