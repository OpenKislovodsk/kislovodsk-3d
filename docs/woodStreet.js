// Подъём от Прудной к «Пикету». Знаки и границы мощения привязаны к оси дороги.
const {atan2,cos,sin,PI}=Math
function edge(a,i,d){
 const angle=j=>atan2(a[j+3]-a[j+1],a[j+2]-a[j])
 const t=angle(i?i-2:i),u=angle(i+2<a.length?i:i-2),k=d/cos((t-u)/2)
 return [a[i]-k*sin((t+u)/2),a[i+1]+k*cos((t+u)/2)]
}
function strip(a,start,end,d){
 const path=[]
 for(let i=0;i+2<a.length;i+=2){
  const x=a[i],y=a[i+2]
  if(x>=end||y<=start)continue
  const [u,v]=edge(a,i,d),[s,t]=edge(a,i+2,d)
  function add(n){
   const f=(n-x)/(y-x)
   path.push(u+f*(s-u),v+f*(t-v))
  }
  if(!path.length)add(Math.max(x,start))
  add(Math.min(y,end))
 }
 return path
}
export function prepareWood(map){
 const a=map.r[483][2],p=map.p[1230][2]
 map.p[1230]=[1.7,'',[...p.slice(0,10),...strip(a,-115,-11,-4.06),...p.slice(20,44),...strip(a,262,1039,-4.06)]]
}
export function paintWood(c,r,real,fine){
 const a=r[483][2]
 c.save();c.lineJoin='round';c.lineCap='butt';c.setLineDash([])
 function line(start,end,d,w,col){
  const path=strip(a,start,end,d)
  c.beginPath()
  for(let i=0;i<path.length;i+=2)c.lineTo(path[i],path[i+1])
  c.strokeStyle=col;c.lineWidth=w;c.stroke()
 }
 for(const [x,y] of [[-115,-11],[258,1262]]){
  line(x,y,-3.24,.22,'#c7c0ad')
  if(x>0){
   line(258,711,3.24,.22,'#b9b2a7')
   line(736,1056,3.24,.22,'#b9b2a7')
   line(1060,1262,3.24,.22,'#b9b2a7')
  }
  line(x,y,0,6.4,real?'#847f78':'#98938d')
  const end=Math.min(y,1039)
  line(x,end,-4.06,1.83,'#d1c7b8')
  line(x,end,-4.06,1.53,'#b5a493')
  if(fine){
   line(x,end,-4.62,.16,x<0?'#ab5445':'#9b8173')
   line(x,end,-3.56,.073,'#c7b6a2')
  }
 }
 line(1013,1034,4.12,1.86,'#aa9f91')
 if(fine)line(331,372,3.03,.11,'#d1af59')
 c.restore()
}
export function woodStreet(art,height,r){
 const a=r[483][2],blue='#174b92',ink='#19232a',white='#f4f2e8'
 art.level('land',395)
 function pole(n,d,h,side){
  const [x,z,u,v]=strip(a,n,n+.1,d)
  const f=art.place(x,height(x,z),z,atan2(v-z,u-x)+side*PI/2)
  f.cyl(0,h/2-.08,0,.071,h+.16,'#797975')
  return f
 }
 for(const s of [-1,1]){
  const f=pole(1019-2.8*s,s>0?5.42:-5.17,s>0?3.52:2.41,s)
  f.box(0,2.36,0,.93,.93,.062,'#dada3a')
  f.box(0,2.36,.04,.73,.73,.024,white)
  f.box(0,2.36,.06,.68,.68,.023,blue)
  f.part('spire',0,2.36,.085,.64,.58,.02,white)
  f.cyl(0,2.43,.11,.07,.075,ink)
  for(const [x,y,u,v] of [[.01,2.39,-.04,2.27],[-.04,2.27,-.112,2.16],[-.04,2.27,.086,2.16],[-.09,2.32,.08,2.36]])f.rod(x,y,.103,u,v,.103,.037,ink)
  if(s>0){
   f.box(0,3.41,0,.7,.7,.06,white,0,PI/4)
   f.box(0,3.41,.04,.54,.54,.026,'#ecb821',0,PI/4)
  }
 }
 const f=pole(1028,5.41,2.49,1)
 f.box(0,2.38,0,.65,.93,.055,blue)
 f.box(0,2.48,.038,.54,.54,.016,white)
 f.box(0,2.48,.055,.41,.18,.018,ink)
 for(let j=-2;j<=2;j++)f.box(j*.077,2.512,.069,.061,.069,.014,white)
 for(const x of [-.13,.13])f.cyl(x,2.378,.064,.065,.065,ink)
}

// Generated lights would otherwise stand in the bus platform and the retaining walls.
export function woodLamp([x,z],a){
 if(x<264||x>1255||z<1210||z>1620)return false
 for(let i=42;i+2<a.length;i+=2){
  const dx=a[i+2]-a[i],dz=a[i+3]-a[i+1],u=x-a[i],v=z-a[i+1]
  const t=Math.max(0,Math.min(1,(u*dx+v*dz)/(dx*dx+dz*dz)))
  if(Math.hypot(u-dx*t,v-dz*t)<4.8)return true
 }
 return false
}
