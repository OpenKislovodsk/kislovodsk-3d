// Approximate frontage dimensions on the lower stretch of Kuibysheva.
export function kuiSouth(art,height,r,p,b,lamps=[]){
 const {PI,sin,cos,atan2,hypot}=Math
 const road=r[19][2],dark='#333335',iron='#929999',white='#fffdea'
 function at(z,d){
  let j=0
  while(j+4<road.length&&road[j+3]<z)j+=2
  const t=atan2(road[j+3]-road[j+1],road[j+2]-road[j])
  const x=road[j]+(z-road[j+1])*cos(t)/sin(t)+d*sin(t)
  z-=d*cos(t)
  return art.place(x,height(x,z),z,t)
 }
 art.level('land',450)
 // Sloping masonry with coping, returning as a hedge south of the wall.
 for(let i=0;i<33;i++){
  const f=at(-1375.8+i*2,-4.26)
  f.box(0,1.25,0,2.12,3.5,.56,'#9e8268')
  f.box(0,3.02,0,2.13,.15,.71,'#c4ac85')
  for(let k=0;k<4;k++){
   f.box(0,.48+k*.66,-.29,2.08,.034,.03,'#826b56')
   f.box(k%2?.48:-.48,.8+k*.66,-.29,.04,.65,.03,'#806751')
  }
  if(i%4===1)f.box(.7,1.44,-.23,.42,3.28,.46,'#b39979')
 }
 for(let z=-1310;z<-1258;z+=1.7){
  const f=at(z,-4.38)
  f.box(0,.81,0,1.82,2.02,.42,'#766754')
  f.part('hedge',0,1.22,0,2.95,3.34,1.72,'#406634',z)
 }
 for(let z=-1371;z<-1260;z+=7.4){
  const f=at(z,z<-1360?-4.98:-5.26),h=7+1.4*sin(z)
  f.cyl(0,h*.42,0,.3,h,'#655343')
  for(let j=-1;j<2;j++){
   f.rod(0,3,0,j*1.5,h,cos(j+z),.14,'#564536')
   f.part('stone',j*1.5,h-j*j,cos(j+z),5.8,6,5.84,j?'#4a7136':'#658740',z+j)
  }
 }
 for(const [z,d] of [[-1495,6],[-1478,5.6],[-1459,5.2],[-1418,5.2],[-1389,6],[-1374,6],[-1285,5],[-1267,5],[-1245,5],[-1239,5.6],[-1225,6.4],[-1220,-8.3]]){
  const f=at(z,d),[x,,v]=f.world(0,0,0)
  if(lamps.some(([u,w])=>hypot(x-u,v-w)<1.8))continue
  const pop=z>-1250,h=pop?12:7
  f.cyl(0,h*.39,0,.3,h*.87,'#725c45')
  f.part('stone',0,h,0,pop?3.6:6,pop?13:8,pop?3.6:6,'#527737',z)
  f.part('hedge',1,h-1,.36,pop?3:6,pop?10:6,pop?3:5,'#647f35',z)
 }
 art.level('land',280)
 const shades=['#6c392f','#457057','#47647c','#814c36','#514f45']
 for(const [start,count] of [[-1498,5],[-1449,4],[-1431,4],[-1401,3],[-1380,3],[-1334,6],[-1298,9],[-1254,5]]){
  for(let i=0;i<count;i++){
   const f=at(start+i*3.75,10.36),col=shades[(i+Math.abs(start))%5]
   f.box(0,.88,0,3.86,2.15,.16,col)
   f.box(0,1.97,0,3.86,.12,.23,dark)
   f.box(-1.84,1,0,.26,2.31,.32,'#a3826a')
   f.box(0,.98,.09,.054,1.93,.045,dark)
   for(const s of [-1,1])f.box(s*.15,1,.13,.045,.19,.06,iron)
  }
 }
 for(const [start,end] of [[-1480,-1458],[-1453,-1435],[-1429,-1417]]){
  for(let z=start;z<end;z+=2){
   const f=at(z,-10.88)
   f.box(0,.03,0,2.1,.34,.29,'#b6aa9d')
   f.box(-1,.51,0,.064,1.33,.064,dark)
   for(const y of [.46,.97,1.16])f.box(0,y,0,2.1,.054,.055,dark)
   f.part('cyl',0,.71,0,.5,.06,.5,dark,0,0,0,PI/2)
  }
 }
 const a=b[3136][5],base=[0,2,4,6,8].reduce((s,i)=>s+height(a[i],a[i+1]),0)/5
 const bank=art.place((a[4]+a[6])/2,base,(a[5]+a[7])/2,atan2(a[7]-a[5],a[6]-a[4]))
 bank.box(0,3.25,1.28,8.8,.51,2.62,'#168549')
 bank.box(0,2.99,1.27,8.66,.08,2.48,white)
 for(const s of [-1,1]){
  bank.cyl(s*3.74,1.21,2.15,.22,3.64,'#777d79')
  bank.box(s*9,2.69,.39,6.5,.56,.24,s<0?'#844075':'#315984')
 }
 for(let z=-1236;z<-1217;z+=2){
  const f=at(z,3.91)
  f.box(-1,.4,0,.08,1.24,.08,iron)
  f.box(0,.94,0,2.12,.08,.08,iron)
  f.rod(-1,.12,0,1,.88,0,.05,iron)
  f.rod(-1,.88,0,1,.12,0,.05,iron)
 }
 const sign=at(-1221,-4.54).frame(0,0,0,PI/2)
 sign.cyl(0,1.48,0,.076,3.46,iron)
 for(let i=0;i<7;i++)sign.box(0,2.79+i*.069,.08,.14+i*.13,.077,.045,white)
 for(const s of [-1,1])sign.rod(0,2.72,.12,s*.53,3.57,.12,.085,'#bf3124')
 sign.box(0,3.57,.12,1.08,.085,.085,'#bf3124')
 sign.box(0,2.45,.08,1,.3,.054,'#245695')
 sign.box(.23,2.46,.12,.36,.045,.03,white)
 for(const s of [-1,1])sign.rod(.4,2.46,.12,.31,2.46+s*.068,.12,.036,white)
 sign.box(-.28,2.48,.12,.22,.13,.03,white)
 sign.box(-.105,2.45,.12,.1,.09,.03,white)
 for(const x of [-.34,-.12])sign.part('cyl',x,2.39,.12,.066,.04,.066,white,0,0,0,PI/2)
 art.level('land')
}
