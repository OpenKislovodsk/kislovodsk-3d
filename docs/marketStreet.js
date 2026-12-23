// Station along Gorkogo and Telmana is X, along Gubina and Kuibysheva Z.
// Positive offsets point south and west respectively.
const {PI,atan2,cos,sin,hypot}=Math
function site(r,id,n,d){
 const a=r[id][2],j=id===591||id===62?0:1,s=a[j]<a.at(j-2)?2:-2
 let i=s===2?0:a.length-2
 while(i+2*s>=0&&i+2*s<a.length&&a[i+s+j]<n)i+=s
 const dx=a[i+s]-a[i],dz=a[i+s+1]-a[i+1],t=atan2(dz,dx)
 const k=(n-a[i+j])/(j?dz:dx)
 return [a[i]+dx*k-d*sin(t),a[i+1]+dz*k+d*cos(t),t]
}
function trace(r,id,a,b,d){
 const out=[]
 for(let n=a;n<b;n+=2.3)out.push(...site(r,id,n,d).slice(0,2))
 return [...out,...site(r,id,b,d).slice(0,2)]
}
export function marketBays(r){
 const list=[]
 for(const [id,d,...ns] of [
  [591,4.83,-930,-923,-916,-909,-902,-895,-778,-739,-732,-672,-666,-633,-612,-505,-498,-479,-472],
  [591,-4.85,-934,-927,-920,-815,-808,-801,-794,-655,-649,-619,-600,-530,-507,-500,-462,-455],
  [1236,4.16,-967],[1236,-4.28,-1072,-1065,-1058,-982,-975,-968,-961,-954],
  [626,-4.65,-1124,-1117,-1110,-1103,-1032,-1025,-958,-951],
  [626,4.62,-897,-890],
  [62,-4.22,-843,-836,-796,-789,-740,-733,-715,-683,-666,-659,-638,-632,-602,-596,-590],
  [62,4.22,-646,-640,-601,-595,-589]
 ]){
  for(const n of ns){
   const [x,z,t]=site(r,id,n,d)
   list.push([x,z,(d>0?PI/2:-PI/2)-t,0,'hillside'])
  }
 }
 for(const [id,d,start,count,step] of [
  [591,-6.35,-902,10,3.1],[591,-6.42,-842,7,3.06],
  [591,6.37,-887,3,3.17],[591,6.51,-841,17,3.03],
  [591,-6.28,-690,5,2.81],[1236,5.88,-986,4,2.92],
  [1236,-5.94,-1048,11,2.98],[626,-6.45,-1059,6,3.12]
 ]){
  for(let i=0;i<count;i++){
   const [x,z,t]=site(r,id,start+i*step,d)
   list.push([x,z,-t+(i%3?0:PI),2,'hillside'])
  }
 }
 return list
}
const walks=[
 [591,-946,-868,-10.45],[591,-845,-770,-10.27],[591,-750,-721,-7.3],
 [591,-945,-879,10.63],[591,-842,-773,10.45],[591,-750,-723,7.46],
 [591,-701,-667,-10.1],[591,-664,-555,-7.62],[591,-687,-565,7.6],
 [591,-533,-428,7.42],[591,-533,-426,-7.47],
 [1236,-1078,-950,9.61],[1236,-1078,-947,-9.44],
 [62,-908,-775,-7.23],[62,-910,-773,7.32],[62,-749,-565,-7.19],[62,-749,-563,7.11],
 [626,-1193,-1079,7.66],[626,-1193,-1085,-7.57],[626,-1059,-1019,-10.41],
 [626,-1057,-1017,7.77],[626,-998,-849,8.16],[626,-971,-851,-6.41]
]
export function marketWalks(map){
 const r=map.r.slice(),p=map.p.slice()
 for(const id of [591,1236,62,626])r[id]=[r[id][0],'',r[id][2]]
 for(const args of walks)p.push([1.74,'',trace(r,...args)])
 return {...map,r,p}
}
export function paintMarket(c,r,real,fine){
 c.save();c.lineCap='butt';c.lineJoin='round'
 const tar=real?'#65666a':'#898c90',tile=real?'#ac9e8a':'#d5c5af'
 function line(a,w,col,dash=[]){
  c.beginPath();c.lineWidth=w;c.strokeStyle=col;c.setLineDash(dash)
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.stroke()
 }
 for(const args of walks){
  const a=trace(r,...args)
  line(a,2.17,tile)
  if(fine)line(a,2.15,'#756f6542',[.043,.41])
 }
 for(const [id,start,end,w] of [[591,-945,-872,18.65],[591,-846,-770,18.68],[1236,-1076,-950,16.61]]){
  line(trace(r,id,start,end,0),w,tar)
 }
 for(const [x,z,t,k] of marketBays(r)){
  const u=3.36*sin(t),v=3.36*cos(t)
  line([x-u,z-v,x+u,z+v],k?3.09:2.93,tar)
  if(k&&fine){
   const dx=1.45*cos(t),dz=-1.45*sin(t)
   line([x+dx-u*.74,z+dz-v*.74,x+dx+u*.74,z+dz+v*.74],.078,'#dfddd19a')
  }
 }
 c.restore()
}
export function marketStreet(art,h,r,p,b,lights=[]){
 const bays=marketBays(r)
 const at=(x,z,t)=>art.place(x,h(x,z),z,t)
 art.level('land',480)
 // Open-sided market canopy behind the southern parking strip.
 for(let i=0;i<7;i++){
  const f=at(...site(r,591,-836+i*5.36,15.82))
  for(const s of [-1,1]){
   f.cyl(-2.74,1.89,s*3.58,.16,4.98,'#605c58')
   f.rod(-2.74,3.09,s*3.58,-2.74,4.57,s*1.81,.103,'#66625d')
   f.box(0,4.32,s*3.67,5.65,.17,.16,'#615e5b')
   f.part('box',0,4.83,s*2.03,5.68,.14,4.22,'#d5d0bc',0,0,0,s*.16)
   for(const u of [-2.74,0,2.74])f.rod(u,4.21,s*4.14,u,5.04,0,.12,'#756d65')
  }
  if(i===3)continue
  f.box(0,1.18,2.2,5.33,3.51,2.7,'#d9cdb6')
  f.box(0,1.76,.79,4.91,1.94,.17,'#406570')
  for(let k=-2;k<=2;k++)f.box(k,1.76,.68,.074,1.97,.1,'#eeeddc')
  f.box(0,2.97,.63,5.23,.45,.3,i%2?'#965544':'#316a64')
 }
 const centre=at(-850,-964,3.46)
 centre.sign(0,7.61,1.88,11,1.57,'КРЫМ','#a83e31','#e5dfc9',true)
 // Steel pedestrian barriers at the eastern crossings.
 for(const [id,d,start,len] of [[591,-4.16,-448,4],[591,-4.14,-426,3],[591,4.1,-448,5],[626,-4.52,-887,11],[626,4.65,-848,3]]){
  for(let j=0;j<len;j++){
   const f=at(...site(r,id,start+j*2.12,d))
   f.cyl(-1.06,.47,0,.073,1.27,'#787f7b')
   for(const y of [.18,.98])f.box(0,y,0,2.15,.068,.064,'#999e98')
   for(const s of [-1,1])f.rod(-1,.58+s*.37,0,1,.58-s*.37,0,.04,'#858d8b')
  }
 }
 // Low limestone wall and brown entry gates, Telmana uphill.
 for(let x=-908;x<-869;x+=1.97){
  if(x>-895&&x<-890)continue
  const f=at(...site(r,62,x,-5.3))
  f.box(0,.54,0,2.21,2.47,.38,x<-879?'#a39781':'#864d3d')
  f.box(0,1.81,0,2.22,.14,.47,'#928674')
  if(x<-879)for(let j=0;j<5;j++)f.box(0,.19+j*.34,0,2.17,.036,.41,'#887965')
 }
 const [x,z,t]=site(r,62,-904,-3.78)
 const priority=at(x,z,t-PI/2)
 priority.cyl(0,1.28,0,.076,2.85,'#777b79')
 for(const [w,v,col] of [[.76,.06,'#fffef1'],[.625,.098,'#e5b733']])priority.box(0,2.38,v,w,w,.05,col,0,PI/4)
 // Market wayfinding pylon, freestanding near the corner.
 const tower=at(...site(r,591,-725,9.2))
 for(const x of [-1.04,1.04])tower.box(x,3.43,0,.14,7.35,.18,'#52595b')
 for(const [i,col] of ['#977239','#436550','#ae4a35','#385071','#f4e5cd'].entries()){
  tower.box(0,2.73+i*.86,0,2.39,.81,.37,col)
  if(i<4)for(const s of [-1,1])tower.rod(.13,2.73+i*.86+s*.23,-.215,.48,2.73+i*.86,-.215,.073,'#fff8e9')
 }
 tower.sign(0,6.21,-.23,2.29,.77,'ТЦ','#373f47','#f4e5cd',true)
 art.level('trees',685)
 function tree(id,n,d){
  const [x,z,t]=site(r,id,n,d)
  if(lights.some(([u,v])=>hypot(x-u,z-v)<1.5)||bays.some(([u,v])=>hypot(x-u,z-v)<3.48))return
  const f=at(x,z,t),H=8.57+1.63*cos(n)
  f.cyl(0,H*.36,0,.39,H*.84,'#654f39')
  for(let j=0;j<4;j++){
   const a=n+j*2.084,u=cos(a)*1.94,v=sin(a)*1.94
   f.rod(0,2.84,0,u,H*.79,v,.183,'#62503f')
   f.part('stone',u,H*.82+j*.58,v,5.86,6.32,5.75,j%2?'#537138':'#456830',a)
  }
 }
 for(const [id,d,lo,hi,step] of [
  [591,6.2,-659,-569,9.25],[591,-5.74,-650,-551,8.92],[591,-5.83,-532,-429,8.83],[591,6.19,-507,-440,11.6],
  [626,5.68,-1187,-1021,9.73],[626,-5.47,-1157,-1087,10.4],[626,5.74,-993,-878,9.17],[626,-5.03,-971,-881,10.12],
  [62,5.69,-843,-574,7.47],[62,10.14,-816,-609,9.54],[62,-5.71,-832,-581,8.36],
  [1236,-9.52,-1072,-1050,8.41]
 ]){
  for(let n=lo;n<hi;n+=step){
   if(id===62&&[-809,-761,-709,-692,-674,-620,-579].some(k=>Math.abs(k-n)<5.2))continue
   if(id===626&&[-1161,-1076,-1067,-984].some(k=>Math.abs(k-n)<5.5))continue
   if(id===591&&[-587,-523,-432].some(k=>Math.abs(k-n)<5.5))continue
   tree(id,n,d)
  }
 }
 for(const x of [-912,-901,-890,-861,-848])tree(62,x,5.5)
 for(const n of [-938,-930,-918,-906])tree(591,n,-10.37)
 for(let x=-987;x<-969;x+=1.12){
  const z=-1034+.74*(x+987)
  at(x,z,.637).part('hedge',0,.62,0,1.86,1.62,1.43,'#61813b')
 }
 art.level('land')
}
