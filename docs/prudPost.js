// Примыкание Прудной. Размеры навеса и оград оценены по виду с дороги.
export function paintPrudPost(c,r,real,fine){
 c.save()
 function patch(a,col){
  c.beginPath()
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.closePath();c.fillStyle=col;c.fill()
 }
 patch([2165,1809,2158,1821,2151,1823,2148,1820,2161,1803],real?'#988d7a':'#b9ae96')
 patch([2185,1860,2190,1858,2195,1869,2187,1872,2183,1863],real?'#968b79':'#b9afa4')
 patch([2197,1862,2208,1869,2213,1872,2204,1875,2203,1879],real?'#a59373':'#c8b495')
 c.restore()
}
export function prudPost(art,height,r,p,b,trees){
 const {atan2,PI}=Math
 const white='#f3efe2',ink='#353332',roof='#724335',glass='#4c6371',blue='#214e94',green='#276248'
 const at=(x,z,a=0)=>art.place(x,height(x,z),z,a)
 function pane(q,x,z,w){
  q.box(x,1.61,z,w,1.38,.12,white)
  q.box(x,1.61,z+.071,w-.13,1.25,.043,glass)
  q.box(x,1.61,z+.106,.052,1.26,.043,white)
  q.box(x,.93,z+.045,w+.09,.067,.27,white)
 }
 art.level('land',530)
 function priority(x,z,a){
  const q=at(x,z,a)
  q.cyl(0,1.19,0,.075,2.83,'#87898a')
  for(const [d,w,c] of [[.046,.75,'#626469'],[.074,.711,white],[.097,.553,'#e3ac29']])
   q.box(0,2.49,d,w,w,.029,c,0,PI/4)
 }
 priority(2147.45,1783,atan2(21,11)+PI/2)
 priority(2209.3,1889,atan2(302,119)-PI/2)
 // The existing mapped lodge carries the main wall volume.
 const v=b[12062][5]
 const y=v.slice(0,-2).reduce((s,x,j)=>j%2?s:s+height(x,v[j+1]),0)/(v.length/2-1)
 const lodge=art.place(2157,y,1826,-3*PI/4)
 for(const s of [-1,1]){
  lodge.box(s*.8,4.32,0,2.11,.15,6.32,roof,0,-s*.631)
  lodge.box(s*1.58,3.69,0,.15,.19,6.29,'#4e332b')
 }
 lodge.box(0,4.93,0,.19,.13,6.35,roof)
 for(let j=0;j<11;j++)lodge.box(0,3.69+j*.111,0,2.91-j*.256,.13,5.75,white)
 lodge.box(0,1.28,2.848,2.84,4.8,.131,white)
 pane(lodge,0,2.939,1.43)
 lodge.sign(0,3.02,2.934,1.05,.31,'КПП',white,blue,true)
 pane(lodge.frame(1.45,0,0,-PI/2),0,0,1.68)
 // Keep the barrier raised and leave the mapped lane open.
 const axis=art.place(2141.5,0,1829.7,-2.428)
 function site(u,d=0){
  const [x,,z]=axis.world(u,0,d)
  return at(x,z,-2.428)
 }
 for(const s of [-1,1]){
  const pier=site(3.64*s)
  pier.box(0,.99,0,.54,2.76,.54,white)
  pier.box(0,2.42,0,.69,.14,.69,ink)
  pier.part('pyr',0,2.6,0,.68,.28,.68,roof)
  const count=s<0?4:1
  for(let j=0;j<count;j++){
   const q=site((5.2+2.73*j)*s)
   q.box(0,.78,0,2.78,2.27,.149,roof)
   q.box(0,1.94,0,2.8,.11,.23,ink)
   q.box(1.38*s,.91,0,.32,2.86,.37,white)
   for(let k=-6;k<=6;k++){
    q.box(k*.211,.91,.088,.038,1.92,.038,'#52392b')
    q.rod(k*.211,1.92,0,k*.211,2.38-k*k*.008,0,.042,ink)
    if(k<6)q.rod(k*.211,2.38-k*k*.008,0,(k+1)*.211,2.38-(k+1)**2*.008,0,.044,ink)
   }
   if(s>0){
    q.box(0,1.23,.134,2.19,1.22,.083,white)
    q.part('cyl',0,1.23,.208,1.04,.072,1.04,green,0,0,0,PI/2)
    for(const i of [-1,0,1])q.part('spire',i*.21,1.23,.269,.345,i?.426:.64,.093,white)
   }
  }
 }
 const barrier=site(-3.68,-1.1)
 barrier.box(0,.46,0,.44,1.28,.45,'#bb4434')
 for(let j=0;j<12;j++)barrier.box(0,1.19+j*.379,0,.117,.38,.11,j%2?white:'#cf4234')
 for(let j=0;j<3;j++){
  const q=site(4.11+j*1.12,1.12)
  q.cyl(0,2.72,0,.089,5.94,'#bebdb8')
  q.part('orb',0,5.78,0,.136,.136,.136,'#cdac65')
  for(let k=0;k<3;k++)q.box(.444,5.48-k*.172,0,.87,.176,.034,[[green,green,green],[white,blue,'#c44243'],[white,white,white]][j][k])
 }
 const cabin=at(2187.13,1865.7,atan2(72,35)+PI)
 cabin.box(0,.84,0,5.62,3.99,2.72,white)
 cabin.box(0,1.11,0,5.66,.42,2.76,blue)
 cabin.box(0,2.86,0,5.86,.168,2.96,'#a6a6a1')
 cabin.box(0,.06,0,5.67,.27,2.77,'#746f68')
 pane(cabin,-.12,1.429,1.64)
 cabin.box(1.79,1.13,1.439,1.08,2.26,.128,ink)
 cabin.frame(2.32,0,1.49,-1.27).box(-.49,1.12,0,.99,2.21,.103,'#76392b')
 cabin.sign(-1.88,1.108,1.404,1.57,.34,'ПОЛИЦИЯ',white,blue,true)
 cabin.frame(-2.85,0,0,PI/2).sign(0,1.108,0,2.36,.393,'ПОЛИЦИЯ',white,blue,true)
 art.level('land')
}
