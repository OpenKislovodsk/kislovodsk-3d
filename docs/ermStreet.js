const {PI,sin,cos,hypot,atan2}=Math
function site(r,id,n,d){
 const a=r[id][2],j=id===2731||id===1391||id===438||id===171?0:1
 const step=a[j]<a.at(j-2)?2:-2
 let i=step===2?0:a.length-2
 while(i+2*step>=0&&i+2*step<a.length&&a[i+step+j]<n)i+=step
 const dx=a[i+step]-a[i],dz=a[i+step+1]-a[i+1],t=atan2(dz,dx)
 const k=(n-a[i+j])/(j?dz:dx)
 return [a[i]+dx*k-d*sin(t),a[i+1]+dz*k+d*cos(t),t]
}
function trace(r,id,lo,hi,d){
 const a=[]
 for(let n=lo;n<hi;n+=1.5)a.push(...site(r,id,n,d).slice(0,2))
 return [...a,...site(r,id,hi,d).slice(0,2)]
}
const paths=[
 [403,594,612,5.6],[403,620,666,-7.8],[403,620,665,7.8],
 [2690,508,569,5.56],[352,668,698,-5.62],
 [161,717,775,-4.17],[161,786,857,-5.53],[161,926,1010,4.92],
 [171,-564,-500,-5.52],[1641,860,947,5.6],[1641,950,1037,-5.5]
]
export function ermWalks(map){
 const r=map.r.slice(),p=map.p.slice()
 for(const id of [161,171,1641,2690,352,403])r[id]=[r[id][0],'',r[id][2]]
 for(const args of paths)p.push([1.53,'',trace(r,...args)])
 return {...map,r,p}
}
export function ermBays(r){
 const out=[]
 for(const [id,d,...ns] of [
  [403,4.2,598,605],[403,-4.2,601,609],
  [403,5,621,624,627,630,633,642,645,648,651,654,657,660,663],
  [403,-5,632,635,641,644,647,650,653,656,659,662],
  [2690,4.25,513,520,527,555,562],[2690,-4.89,530,534,538,542,552,556,560,564],
  [2731,4.2,-543],[352,-4.3,672,680,687,694],
  [161,4.26,778,785,992,1000],[161,-4.24,779,838,845,852],
  [1641,4.3,877,885,893,1015],
  [1641,-4.3,889,897]
 ]){
  for(const n of ns){
   const [x,z,t]=site(r,id,n,d)
   const turn=id===403&&n>=620?PI/2:id===2690&&d<0?PI/3:0
   out.push([x,z,(d>0?PI/2:-PI/2)-t-turn,turn?2:0,'hillside'])
  }
 }
 return out
}
export function paintErm(c,r,real,fine){
 const tar=real?'#73716e':'#95918c',dust=real?'#a19683':'#c0ae94'
 c.save();c.lineJoin='round';c.lineCap='butt'
 function line(a,w,col,dash=[]){
  c.beginPath();c.lineWidth=w;c.strokeStyle=col;c.setLineDash(dash)
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.stroke()
 }
 for(const args of paths){
  const a=trace(r,...args)
  line(a,1.87,'#c2b7a6');line(a,1.54,'#988e82')
  if(fine)line(a,1.56,'#776d634f',[.056,1.27])
 }
 for(const id of [161,171,1641,2690,352,2731,403]){
  line(r[id][2],r[id][0]+.55,dust)
  line(r[id][2],r[id][0],tar)
 }
 for(const [x,z,t] of ermBays(r)){
  const u=2.97*sin(t),v=2.97*cos(t)
  line([x-u,z-v,x+u,z+v],2.68,tar)
 }
 line(r[1391][2],.13,'#eeebe1',[2,3])
 c.restore()
}
export function ermStreet(art,height,r,p,b,lamps=[]){
 const at=(x,z,t=0)=>art.place(x,height(x,z),z,t)
 const place=(...args)=>at(...site(r,...args))
 const blue='#296085',ivory='#ece8d8',steel='#797a76',dark='#303d43'
 art.level('land',500)
 for(const [id,lo,hi,w] of [[1393,707,715,3.13],[1391,-647,-636,3.52]]){
  for(const side of [-1,1])for(let n=lo;n<hi;n++){
   const f=place(id,n+.5,side*w)
   const len=id===1393?1.23:1.04
   if(id===1393){
    f.cyl(0,.39,0,.08,1.42,steel)
    for(const y of [.45,1.04])f.rod(-len/2,y,0,len/2,y,0,.115,'#dead36')
   }else{
    f.box(0,.12,0,len,.43,.39,'#999489')
    f.box(0,1,0,len,.17,.37,ivory)
    for(const u of [-.33,0,.33])f.cyl(u,.6,0,.17,.66,ivory)
   }
  }
 }
 const stop=place(171,-532,3.55).frame(0,0,0,PI/2)
 stop.cyl(0,1.42,0,.08,3.45,steel)
 for(const [d,c,z] of [[.76,'#b33324',0],[.63,blue,.045]])stop.part('cyl',0,2.72,z,d,.06,d,c,0,0,0,PI/2)
 for(const a of [-1,1])stop.box(0,2.72,.09,.68,.063,.042,'#c72c22',0,a*PI/4)
 stop.box(0,2,0,.32,.61,.06,ivory)
 stop.rod(0,1.76,.05,0,2.24,.05,.034,dark)
 for(const j of [-1,1])for(const i of [-1,1])stop.rod(0,2+j*.24,.05,i*.08,2+j*.14,.05,.032,dark)
 const hump=place(1641,1019,3.3).frame(0,0,0,PI/2)
 hump.cyl(0,1.55,0,.076,3.8,steel)
 hump.box(0,2.96,0,.93,.93,.07,'#cce239')
 hump.box(0,2.96,.05,.77,.77,.048,blue)
 for(let i=0;i<16;i++)hump.box(0,3.22-.035*i,.09,.04+i*.041,.041,.045,ivory)
 hump.part('orb',0,2.75,.12,.43,.18,.056,dark)
 for(const [d,c,z] of [[.76,'#b33324',0],[.62,ivory,.045]])hump.part('cyl',0,2.04,z,d,.06,d,c,0,0,0,PI/2)
 hump.sign(0,2.04,.098,.46,.31,'20',dark,ivory)
 const bays=ermBays(r)
 function tree(id,n,d,poplar=false){
  const [x,z,t]=site(r,id,n,d)
  if(lamps.some(([u,v])=>hypot(x-u,z-v)<1.7)||bays.some(([u,v])=>hypot(x-u,z-v)<3.84))return
  const f=at(x,z,t),h=7.24+1.15*sin(n)
  f.cyl(0,2.55,0,.36,5.79,'#675136')
  for(let i=0;i<4;i++){
   const u=cos(n+2.38*i),v=sin(n+2.38*i)
   if(poplar)f.part('stone',u*.27,4.52+2.53*i,v*.26,4.2-.41*i,7.3,4.21-.37*i,'#4e7034',i)
   else{
    f.rod(0,2.5,0,u*1.76,h*.81,v*1.76,.18,'#695341')
    f.part('stone',u*1.76,h*.81+i*.57,v*1.76,5.21,5.82,5.37,i%2?'#507035':'#65833b',i)
   }
  }
 }
 for(const [id,a,end,d,step] of [
  [2731,-552,-532,5.35,6],[352,669,700,-6.44,5],
  [161,718,781,-5.3,7.3],[161,760,801,4.95,7.6],[161,944,965,-5.26,8],
  [171,-574,-447,5.7,6.7],[403,594,611,-5.76,7.3],[2690,504,529,-5.35,7]
 ])for(let n=a;n<end;n+=step)tree(id,n,d)
 for(const n of [832,926]){
  const f=place(161,n,-5.86)
  f.cyl(0,1,0,.28,2.8,'#70573e')
  for(let j=0;j<7;j++)f.part('stone',0,2+j*.89,0,4.62-.56*j,3.1,4.62-.56*j,j%2?'#315a45':'#3d6649',j)
 }
 for(let n=841;n<900;n+=1.7)place(161,n,4.36).part('hedge',0,.54,0,2.3,1.5+.35*sin(n),1.34,'#547239',n)
 art.level('land')
}
