// The paving on the east end of Lenina continues past Plaza as a narrow
// park alley. Only the original centreline is used for the survey queue.
const {PI,hypot,atan2,sin,cos}=Math
function axes(r){
 function south(id,n,d){
  const a=r[id][2]
  let i=0
  while(i+4<a.length&&a[i+3]<n)i+=2
  const dx=a[i+2]-a[i],dz=a[i+3]-a[i+1],l=hypot(dx,dz)
  return [a[i]+(n-a[i+1])*dx/dz-d*dz/l,n+d*dx/l,atan2(dz,dx)]
 }
 function east(x,d=0){
  const a=r[81][2]
  let i=0
  while(i+4<a.length&&a[i+2]>x)i+=2
  const dx=a[i]-a[i+2],dz=a[i+1]-a[i+3],l=hypot(dx,dz)
  return [x-d*dz/l,a[i+1]+(x-a[i])*dz/dx+d*dx/l,atan2(dz,dx)]
 }
 return [(n,d)=>south(762,n,d),(n,d)=>south(764,n,d),east]
}
function trace(site,a,b,d){
 const out=[]
 for(let n=a;n<b;n+=2)out.push(...site(n,d).slice(0,2))
 return [...out,...site(b,d).slice(0,2)]
}
export function sanBays(r){
 const [street,court,east]=axes(r),bays=[]
 function row(site,lo,hi,step,d,across=false){
  for(let n=lo;n<=hi;n+=step){
   const [x,z,a]=site(n,d)
   bays.push([x,z,(across?0:d>0?PI/2:-PI/2)-a,across?2:0,'hillside'])
  }
 }
 row(court,-117,-91,3.14,-5.97,true)
 row(court,-123,-95,3.14,5.88,true)
 row(street,-191,-148,6.7,-5.78)
 row(street,-163,-144,6.63,5.69)
 row(street,-87,-81,6.59,5.38)
 row(east,1296,1317,6.65,4.12)
 return bays
}
export function sanWalks(map){
 const [street,court]=axes(map.r),r=map.r.slice(),p=map.p.slice()
 for(const i of [81,762,764])r[i]=[r[i][0],'',r[i][2]]
 p.push([2.86,'',r[81][2].slice(0,-2).concat(987,-102.4)])
 for(const [start,end,d] of [[-199,-135,-8.4],[-200,-175,7.92],[-77,-54,5.46],[-93,-43,-8.74]]){
  p.push([1.62,'',trace(street,start,end,d)])
 }
 p.push([1.62,'',trace(court,-121,-87,9.41)])
 return {...map,r,p}
}
export function addSan(add,r){
 const [street,court,east]=axes(r)
 for(const [start,end,w] of [[983,1254,3.94],[1254,1330,5.3],[1330,1548,3.36]]){
  const a=trace(east,start,end,0)
  add(a,'#c6bba0',w+.52)
  add(a,'#938e83',w)
 }
 add(trace(east,1330,1546,-2.55),'#b79576',1.35)
 add([986,-117,1117,-84,1265,-47],'#ceb998',4.38)
 for(const x of [1001,1028,1068,1113,1141,1182,1235]){
  add(trace((n,d)=>east(x,n),-14,0,0),'#ceb998',2.6)
 }
 // Connect the two openings in the stone coping to the deck and stair.
 add(trace(east,1110,1137,4.42),'#c6b29a',3.51)
 for(const [x,start,end] of [[1112,1.8,10],[1184.5,1.8,10.3]]){
  add([...east(x,start).slice(0,2),...east(x,end).slice(0,2)],'#c6b29a',3.16)
 }
 add(trace(court,-128,-87,0),'#858381',17.36)
 add(trace(street,-192,-139,0),'#84837e',13.79)
}
export function paintSan(c,r,real,fine){
 const [street,court,east]=axes(r),tile=real?'#b29880':'#d0b59a',tar=real?'#656567':'#898b8c'
 function stroke(a,w,color,dash=[]){
  c.lineWidth=w;c.strokeStyle=color;c.setLineDash(dash);c.beginPath()
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.stroke()
 }
 c.save();c.lineJoin='round';c.lineCap='butt'
 stroke(trace(court,-128,-87,0),17.25,tar)
 stroke(trace(court,-121,-87,9.41),1.65,tile)
 for(const d of [-1,1])for(let n=-d*3-122;n<-89;n+=3.14)
  stroke([...court(n,3.55*d).slice(0,2),...court(n,8.26*d).slice(0,2)],.123,'#eeead5')
 for(const [a,b,d] of [[-199,-135,-8.4],[-200,-175,7.92],[-77,-54,5.46],[-93,-43,-8.74]]){
  stroke(trace(street,a,b,d),2.35,tile)
 }
 stroke(trace(street,-147,-114,10.06),9.4,tile)
 stroke(trace(street,-122,-110,-10.61),11.2,tile)
 for(const [x,z,yaw,k] of sanBays(r)){
  if(k)continue
  const dx=3.53*sin(yaw),dz=3.53*cos(yaw)
  stroke([x-dx,z-dz,x+dx,z+dz],3.22,tar)
 }
 if(fine){
  // Alternating granite setts, laid across the footway.
  for(const [a,b,w] of [[986,1250,3.91],[1291,1329,5.24],[1330,1547,3.31]]){
   for(let j=0;j<8;j++){
    const band=trace(east,a,b,w*((j+.5)/8-.5))
    stroke(band,w/8-.035,j%2?'#776f6766':'#d0c6b956',[.31,.31])
   }
  }
 }
 c.restore()
}
export function sanStreet(art,h,r,p,b,lights=[]){
 const [street,court,east]=axes(r),bays=sanBays(r)
 function at([x,z,t],a=0){return art.place(x,h(x,z),z,t+a)}
 art.level('land',465)
 // Piers and iron railings around the court parking area.
 for(const [s,lo,hi] of [[-1,-116,-90],[1,-108,-90]]){
  for(let n=lo;n<hi;n+=2.6){
   const f=at(court(n,10.54*s))
   f.box(0,.71,0,.39,2.9,.4,'#b29673')
   f.box(0,2.21,0,.48,.13,.49,'#d6c4a4')
   for(const y of [.18,1.82])f.box(1.34,y,0,2.72,.07,.068,'#3e4140')
   for(let j=1;j<12;j++)f.cyl(j*.224,.96,0,.043,1.82,'#414645')
  }
 }
 const sign=at(court(-91,8.92),-PI/2)
 sign.cyl(0,1.36,0,.07,3.1,'#70746e')
 sign.sign(0,2.45,.07,.69,.82,'P','#fff9ed','#2359a1',true)
 for(const n of [-134,-131,-128]){
  const f=at(court(n,-2.79))
  f.cyl(0,.41,0,.14,.95,'#5b5c57')
  f.cyl(0,.75,0,.15,.08,'#f6e6bf')
 }
 art.level('trees',670)
 function tree(point,seed){
  const [x,z]=point
  if(lights.some(([u,v])=>hypot(x-u,z-v)<1.3)||bays.some(([u,v])=>hypot(x-u,z-v)<3.49))return
  const f=at(point),t=8.28+1.54*sin(seed*14)
  f.cyl(0,t*.4,0,.37,t*.94,'#674e39')
  for(let j=0;j<4;j++){
   const a=seed+j*2.05,u=cos(a)*1.75,v=sin(a)*1.75
   f.rod(0,t*.39,0,u,t*.83,v,.17,'#65513c')
   f.part('stone',u,t*.88+(j===3?2.15:0),v,5.5,5.98,5.49,j%2?'#557635':'#456534',a)
  }
 }
 for(let x=995;x<1251;x+=9.17){
  if([1001,1028,1068,1113,1141,1182,1235].some(n=>Math.abs(x-n)<2.28))continue
  tree(east(x,-9.14),x)
  const f=at(east(x,-9.14))
  for(let j=0;j<3;j++)f.part('hedge',j*.89,.32,0,1.32,.92,1.02,j%2?'#659137':'#567933')
 }
 for(const n of [-194,-164,-150,-141])tree(street(n,-10.2),n)
 for(const n of [-110,-100,-92])tree(court(n,11.87),n)
 art.level('land')
}
