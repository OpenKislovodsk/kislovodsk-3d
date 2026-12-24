// Eastern Dekabristov. Approximate details measured along the sloping street.
export function dobEast(art,height,r,p,b,lamps=[]){
 const {sin,cos,atan2,PI,hypot}=Math
 const road=r[37][2],iron='#383736',glass='#425565',cream='#ebd5b2',brick='#ab5845'
 function at(x,d){
  let i=0
  while(i+4<road.length&&road[i+2]>x)i+=2
  const t=atan2(road[i+1]-road[i+3],road[i]-road[i+2])
  const z=road[i+1]+(x-road[i])*Math.tan(t)+d*cos(t),u=x-d*sin(t)
  return art.place(u,height(u,z),z,t+(d>0?PI:0))
 }
 function facade(id,i,j){
  const a=b[id][5]
  let base=0
  for(let k=0;k<a.length-2;k+=2)base+=height(a[k],a[k+1])/(a.length/2-1)
  return art.place((a[i]+a[j])/2,base,(a[i+1]+a[j+1])/2,atan2(a[j+1]-a[i+1],a[j]-a[i]))
 }
 art.level('public',370)
 for(const [id,i,j,n,w,color,raw] of [
  [11200,6,4,4,3.62,'#753f30',false],[17669,2,4,4,4.46,'#775449',false],
  [17692,0,6,8,4.15,'#b55b43',false],[4047,6,4,4,3.58,brick,true],
  [4046,6,4,4,3.54,'#b55c42',true],[4022,6,4,7,4.04,'#dbb275',false],
  [4021,6,4,5,3.86,'#ca928a',false]
 ]){
  const f=facade(id,i,j),floors=b[id][2],h=b[id][1]
  f.box(0,h/2-.91,.07,w*n,h+1.82,.35,color)
  f.box(0,.02,.22,w*n,1.21,.22,'#80675b')
  for(let k=0;k<floors;k++){
   const y=1.76+k*3.19
   f.box(0,y+1.46,.24,n*w,.14,.27,raw?'#92887b':cream)
   for(let a=0;a<n;a++){
    const x=(a-(n-1)/2)*w
    f.box(x,y,.24,1.91,1.89,.18,raw?'#743a2d':'#efdfca')
    f.box(x,y,.36,1.69,1.72,.095,raw?'#241e19':glass)
    if(raw){
     f.box(x,y+.97,.42,2.2,.21,.32,'#ab9681')
     continue
    }
    f.box(x,y,.43,.07,1.79,.06,cream)
    f.box(x,y+.45,.44,1.71,.06,.06,cream)
    if(k&&a%3===1){
     f.box(x,y-.97,.74,2.84,.18,1.57,'#a49a85')
     f.box(x,y-.42,1.45,2.76,.07,.06,iron)
     for(let t=-6;t<=6;t++)f.box(x+t*.216,y-.67,1.45,.048,.56,.055,iron)
     for(const s of [-1,1])f.box(x+s*1.33,y-.42,.85,.06,.08,1.26,iron)
    }
   }
  }
 }
 art.level('land',400)
 for(const [lo,hi,d,col] of [
  [2001,2047,-7.58,'#d5c6a7'],[2107,2145,-5.95,brick],[2191,2201,-7.3,brick],[2209,2248,-7.3,brick],
  [2001,2039,9.12,'#74483c'],[2057,2105,6.8,'#775343'],[2110,2149,9.08,'#68473a'],
  [2193,2227,8.92,brick],[2231,2251,6.7,'#a8573e'],[2264,2284,6.68,'#994e39']
 ]){
  for(let x=lo;x<hi;x+=2.28){
   const f=at(x,d)
   f.box(0,.79,0,2.75,2.34,.24,col)
   f.box(-1.21,.74,0,.31,2.78,.36,d<0&&x>2190?cream:col)
   f.box(0,1.97,0,2.72,.11,.36,d<0?cream:'#73544a')
   if(col===brick)for(let k=0;k<5;k++)f.box(0,.31+.31*k,.129,2.67,.025,.025,'#754f46')
  }
 }
 const arch=at(2205,-7.29)
 for(const s of [-1,1]){
  arch.box(s*3.03,1.14,0,.61,3.54,.72,cream)
  arch.box(s*3.03,2.93,0,.76,.21,.89,'#fff0d5')
  arch.box(s*1.38,.96,0,2.72,2.04,.21,'#714235')
  for(let j=0;j<12;j++){
   const x=j*.24,top=2.86-.67*(x/2.65)**2
   arch.box(s*x,top/2,.18,.054,top,.075,iron)
   arch.rod(s*x,top,.18,s*(x+.25),top-.048*x,.18,.089,iron)
  }
  arch.part('orb',s*.52,1.8,.24,.34,.34,.095,'#b89851')
 }
 const gate=at(2258,6.83)
 for(const s of [-1,1]){
  gate.box(s*2.55,.96,0,.37,2.66,.45,brick)
  gate.box(s*1.22,.95,0,2.41,2.11,.17,'#335442')
  for(let j=1;j<13;j++)gate.box(s*j*.19,1,.1,.039,2.04,.039,'#466852')
 }
 // Unfinished roof, exposed rafters and the ridge beam.
 const site=at(2297,12.76)
 site.box(0,.23,0,13.51,1.69,8.32,'#99938c')
 for(let j=-4;j<=4;j++)for(const s of [-1,1]){
  site.box(j*1.61,2.31,s*3.8,.17,3.17,.17,'#995c39')
  site.rod(j*1.61,3.8,s*4.24,j*1.61,6.47,0,.18,'#ce9559')
 }
 for(const s of [-1,1])site.box(0,3.78,s*3.81,13.69,.18,.18,'#ad7046')
 site.box(0,6.46,0,13.7,.23,.23,'#b9824a')
 const sign=at(2145,-4.23).frame(0,0,0,-PI/2)
 sign.cyl(0,1.31,0,.08,3.26,'#6d7478')
 sign.box(0,2.5,0,.87,.87,.089,'#215c98')
 for(let i=0;i<12;i++)sign.box(0,2.83-i*.055,.06,.065+i*.061,.06,.032,'#fffdea')
 sign.part('orb',0,2.31,.092,.41,.159,.049,iron)
 for(let x=2195;x<2218;x+=2.52){
  const f=at(x,10.38)
  f.cyl(0,.62,0,.15,1.68,'#644932')
  f.part('spire',0,2.47,0,1.95,4.97,1.9,'#325338')
 }
 for(const [lo,hi,d] of [[2000,2046,-6.2],[2003,2044,10.65],[2060,2097,8.9],[2115,2140,10.61],[2230,2249,8.4],[2312,2330,-5.74]]){
  for(let x=lo;x<hi;x+=7.72){
   const f=at(x,d),[u,,v]=f.world(0,0,0)
   if(lamps.some(([a,b])=>hypot(u-a,v-b)<1.45))continue
   const h=6.7+sin(x)
   f.cyl(0,1.88,0,.26,4.65,'#725236')
   for(let j=-1;j<=1;j++){
    f.rod(0,2,0,j*1.42,h*.86,cos(x+j),.12,'#614832')
    f.part('stone',j*1.42,h-j*j,cos(x+j),5.18,5.74,5.3,j?'#476437':'#688d44',j+x)
   }
  }
 }
 art.level('land')
}
