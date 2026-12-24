// Roadside details observed between the Kommunalnaya and Ordzhonikidze junctions.
export function osipWest(art,height,roads){
 const {atan2,ceil,cos,hypot,sin}=Math
 const road=roads[60][2]

 function roadside(x,offset){
  let i=0
  while(i+4<road.length&&road[i+2]<x)i+=2
  const dx=road[i+2]-road[i],dz=road[i+3]-road[i+1]
  const a=atan2(dz,dx),z=road[i+1]+(x-road[i])*dz/dx
  return [x-sin(a)*offset,z+cos(a)*offset]
 }
 function place(x,z,a=0){
  return art.place(x,height(x,z),z,a)
 }
 function pieces(start,end,offset,spacing,build){
  const count=ceil((end-start)/spacing)
  for(let i=0;i<count;i++){
   const [x,z]=roadside(start+(end-start)*i/count,offset)
   const [u,v]=roadside(start+(end-start)*(i+1)/count,offset)
   const len=hypot(u-x,v-z),y=height(x,z),rise=height(u,v)-y
   const mid=art.place((x+u)/2,y+rise/2,(z+v)/2,atan2(v-z,u-x))
   build(mid,len,rise,i)
  }
 }
 const blue='#468ea9',steel='#46575b',burgundy='#633e3e'
 art.level('public',280)
 const swing=place(684,-1397,.5)
 for(const x of [-1.47,1.47]){
  for(const z of [-.88,.88]){
   swing.box(x,.023,z,.2,.11,.21,'#8b8f83')
   swing.rod(x,.035,z,x,2.04,0,.068,blue)
  }
 }
 swing.rod(-1.54,2.04,0,1.54,2.04,0,.083,blue)
 for(const x of [-.65,.65]){
  swing.box(x,.48,0,.43,.063,.23,'#3e5662')
  for(const d of [-.17,.17])swing.rod(x+d,.52,0,x+d,1.99,0,.018,steel)
 }

 // Corrugated fence on the northeast frontage. Leave a gap for the entrance.
 for(const [start,end] of [[764,775],[780,797]]){
  pieces(start,end,-5.85,2.4,(f,len,rise)=>{
   const pitch=atan2(rise,len),span=hypot(len,rise)
   f.part('box',0,.79,0,span+.024,1.65,.09,burgundy,0,pitch)
   f.box(-len/2,.83-rise/2,0,.087,1.8,.11,'#4b3434')
   for(let i=0,n=ceil(len/.15);i<n;i++){
    const t=(i+.5)/n-.5
    f.box(len*t,.79+rise*t,.052,.034,1.57,.032,'#523638')
   }
  })
 }

 // Retaining panels sit behind the parking pockets, clear of parked cars.
 pieces(804,849,10.8,3.1,(f,len,rise,i)=>{
  const pitch=atan2(rise,len),span=hypot(len,rise)
  const color=i%3===1?'#9b9b90':'#a4a397'
  f.part('box',0,.61,0,span+.027,1.44,.34,color,0,pitch)
  f.part('box',0,1.33,0,span+.03,.105,.46,'#777c71',0,pitch)
  f.box(-len/2,.63-rise/2,-.173,.028,1.32,.025,'#85877b')
 })

 const leaves=['#486338','#526e3d','#597747','#3d5a33']
 const shrub=(f,s,i)=>{
  f.part('hedge',0,.42*s,0,1.48*s,1.08*s,1.28*s,leaves[i%leaves.length])
  f.part('hedge',.38*s,.41*s,-.12*s,1.07*s,.91*s,1.03*s,leaves[(i+1)%leaves.length])
 }
 art.level('land',390)
 for(const [i,[x,z,s]] of [[675,-1398,.8],[680,-1401,.63],[687,-1394,.7],[691,-1391,.85]].entries()){
  shrub(place(x,z),s,i)
 }
 for(const [x,z,s] of [[678,-1397,1.1],[690,-1395,.88]]){
  const tree=place(x,z)
  tree.cyl(0,.41*s,0,.103*s,.82*s,'#554735')
  tree.part('spire',0,1.17*s,0,1.01*s,1.76*s,.94*s,'#365338')
  tree.part('spire',0,1.75*s,0,.78*s,1.31*s,.69*s,'#42603d')
 }
 for(const [i,[x,z,s]] of [[724,-1382,.92],[728,-1375,1.2],[733,-1372,1],[739,-1370,1.05],[744,-1366,.85]].entries()){
  shrub(place(x,z),s,i)
 }
 for(const [i,[x,z,s]] of [[764,-1338,1.3],[771,-1334,1.4],[777,-1328,1.55],[784,-1325,1.18],[793,-1322,1.23],[800,-1317,1.6]].entries()){
  shrub(place(x,z),s,i)
 }
 art.level('land')
}
