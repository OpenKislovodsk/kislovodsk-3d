// Piketny Lane. Estimated dimensions on the steep downhill side.
export function pikWest(art,height,r,p,b,lamps=[]){
 const {sin,cos,atan2,hypot}=Math
 const a=r[459][2],timber='#846044',iron='#484843'
 function at(n,d,base=d){
  let i=0
  while(a[i+2]<n)i+=2
  const t=atan2(a[i+3]-a[i+1],a[i+2]-a[i]),z=a[i+1]+(n-a[i])*Math.tan(t)
  return art.place(n-d*sin(t),height(n-base*sin(t),z+base*cos(t)),z+d*cos(t),t)
 }
 art.level('land',310)
 // The coping sits just above the uphill sidewalk. The wall reaches the lower yards.
 for(const [start,end] of [[140,183],[189,205],[232,265]]){
  const count=Math.ceil((end-start)/1.47),step=(end-start)/count
  for(let j=0;j<count;j++){
   const n=start+step*(j+.5),f=at(n,n>230?-5.39:-4.67,-3.63),w=step*(n>186&&n<225?1.08:1.033)
   f.box(0,-.51,0,w,1.97,.31,'#877f70')
   f.box(0,.45,0,w,.12,.41,'#bcb39e')
   for(let k=-1;k<=1;k++)f.box(k*w/3,.29,.152,w/3-.036,.17,.048,(k+j)%2?'#968a74':'#a49883')
  }
 }
 for(const [n,gate] of [[146,false],[149,false],[152,true],[155,true],[158,false],[161,false]]){
  const f=at(n,-6.9)
  f.box(-1.54,.58,0,.13,2.49,.14,gate?iron:timber)
  for(const h of [.13,1.28])f.box(0,h,-.056,3.1,.11,.075,iron)
  for(let j=-6;j<=6;j++)f.box(.237*j,.65,0,.22,1.93+.044*sin(j),.085,gate?'#3872a1':j%2?'#845d42':'#916c50')
  if(gate)f.rod(-1.49,.04,.065,1.49,1.36,.065,.07,'#395674')
 }
 // Two pitches over a small timber shed below the blue gate.
 const shed=at(154,-11.8)
 shed.box(0,.63,0,6.64,3.96,4.58,'#826146')
 for(const s of [-1,1]){
  for(let row=0;row<7;row++)shed.box(s*3.29,2.65+row*.12,0,.12,.126,4.38-row*.61,row%2?'#947353':'#785841')
  shed.part('box',0,2.91,s*1.24,7.14,.18,2.77,'#ada398',0,0,0,s*.378)
  for(let i=-8;i<=8;i++)shed.rod(i*.42,3.49,0,i*.42,2.53,2.5*s,.049,'#857971')
 }
 shed.box(0,3.48,0,7.18,.13,.2,'#716a64')
 shed.box(0,1.57,2.31,1.57,1.03,.09,'#e0d3bb')
 for(const x of [-.34,.34])shed.box(x,1.57,2.38,.58,.87,.07,'#4b6062')
 // Pull-off, clear of the path and of the driveway at the fork.
 const bin=at(207,-5.42,-3.81)
 bin.box(0,-.62,0,3.06,1.21,2.15,'#938c7c')
 bin.box(0,.59,0,1.44,.91,1.07,'#226343')
 bin.box(0,1.08,0,1.54,.14,1.16,'#31563c')
 for(let j=-3;j<=3;j++)bin.box(j*.192,.58,.547,.052,.75,.052,'#39795b')
 for(const x of [-.54,.54])for(const z of [-.38,.38])bin.part('orb',x,.11,z,.18,.22,.17,iron)
 for(const [start,end,d] of [[145,301,5.6],[155,204,10.21],[143,164,-8.6],[191,203,-6.7],[233,298,-6.68]]){
  for(let n=start;n<end;n+=5.23+cos(n)){
   if(n>149&&n<159&&d<0)continue
   const f=at(n,d+.71*cos(n*3)),[x,,z]=f.world(0,0,0)
   if(lamps.some(([u,v])=>hypot(x-u,z-v)<1.12))continue
   const h=7.7+1.52*sin(n)
   f.cyl(0,1.99,0,.36,5.21,'#665140')
   for(const j of [-1,1]){
    f.rod(0,2.34,0,j*1.26,h*.79,j,.16,'#584838')
    f.part('stone',j*1.43,h+j*.72,j,6.21,6.43,6.67,j<0?'#4c6935':'#638344',n+j)
   }
  }
 }
 for(const [start,end,d] of [[143,302,4.76],[237,298,-6.44]]){
  for(let n=start;n<end;n+=2.33){
   const f=at(n,d)
   f.part('hedge',0,.5,0,3.62,2.12+.84*cos(n),2.96,sin(n)>0?'#597c35':'#47652c',n)
  }
 }
 art.level('land')
}
