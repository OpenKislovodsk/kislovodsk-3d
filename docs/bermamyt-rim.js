import * as T from './three.module.min.js'
import {outcrop} from './crags.js?v=16'
import {roadAt} from './jily.js?v=37'

// The southwest escarpment of Bermamyt, about two kilometres long.
// s runs southeast along the plateau, v across it towards the valley.
// Layered limestone with vertical joints, after the photographs of the rim.
const x0=-23300,z0=20600,dx=.6246950475544243,dz=.7808688094430304
const {sin,cos,max,min,floor,abs,PI}=Math
const smooth=T.MathUtils.smoothstep,mix=T.MathUtils.lerp
const at=(s,v)=>[x0+dx*s-dz*v,z0+dz*s+dx*v]
// The viewing platform projects over the edge here (bermamyt.js).
const deck={s:1677,v:41.6}
// The amphitheatre at 1095 m has its own geometry.
const sections=[[395,1008],[1182,2205]]
const step=2.6,rows=[]

function random(i,j=0){
 const n=sin(i*127.1+j*311.7)*43758.5453
 return n-floor(n)
}
// Depth, projection and shade of each bed. Thin plates near the crest,
// thicker benches below, dark recessed seams between them.
for(let depth=0,i=0;depth<66;i++){
 const thick=(depth<8?.7:depth<24?1.5:3.1)*(.6+random(i,1))
 const lip=.42*random(i,2)-.1,shade=.88+.2*random(i,3)
 rows.push([depth,lip,shade],[depth+thick*.86,lip-.08,shade*.95])
 rows.push([depth+thick*.9,lip-.42-.3*random(i,4),.6])
 depth+=thick
}
rows.push([68,1,.55])

// Joint blocks of uneven width. Each stands a little apart from its neighbours.
const blocks=[]
for(let s=380,i=0;s<2230;i++){
 const width=5+13*random(i,5)**1.4
 blocks.push({a:s,b:s+width,out:5.4*random(i,6)-2.4,skew:.34*(random(i,7)-.5),drop:random(i,8)<.3?1.2+3*random(i,9):.35*random(i,9)})
 s+=width
}

export function rimProfile(ground){
 // The break of slope: walk uphill from the steepest part of each profile.
 const crest=new Map(),raw=[]
 for(let s=360;s<=2240;s+=10){
  const h=[]
  for(let v=-60;v<=230;v+=5)h.push(ground(...at(s,v)))
  let steep=0,k=6
  for(let i=2;i<h.length-3;i++){
   const slope=h[i-2]-h[i+3]
   if(slope>steep){steep=slope;k=i}
  }
  while(k>1&&h[k-1]-h[k+1]>4.4)k--
  raw.push([s,-60+k*5,steep/25])
 }
 raw.forEach(([s],i)=>{
  let v=0,g=0,n=0
  for(let j=-4;j<=4;j++){
   const p=raw[min(raw.length-1,max(0,i+j))],w=5-abs(j)
   v+=p[1]*w;g+=p[2]*w;n+=w
  }
  crest.set(s,[v/n,g/n])
 })
 return s=>{
  const a=min(2230,max(360,floor(s/10)*10)),t=(s-a)/10
  const p=crest.get(a),q=crest.get(a+10)
  return [mix(p[0],q[0],t),mix(p[1],q[1],t)]
 }
}

function columns(ground,from,to,crestAt){
 const stations=[]
 for(const block of blocks){
  if(block.b<from||block.a>to)continue
  const n=Math.ceil((block.b-block.a)/step)
  for(let j=0;j<=n;j++){
   const t=j/n,s=mix(block.a,block.b,t)
   if(s>=from&&s<=to)stations.push({s:s+(j===0?.06:j===n?-.06:0),t,joint:j===0||j===n,block})
  }
 }
 const list=stations.map(q=>{
  const {s,t,joint,block}=q
  let [c,slope]=crestAt(s)
  // By the platform the shelf begins beyond the end of the footpath.
  const beside=1-smooth(abs(s-deck.s),27,40)
  c=mix(c,max(c,33),beside)
  const ends=smooth(s,from,from+34)*(1-smooth(s,to-34,to))
  // Gentle parts of the hillside have no exposed wall.
  let open=ends*smooth(slope,.5,.95)
  // Move out until the hillside has fallen by the height of the wall.
  const crown=ground(...at(s,c)),target=29+8*sin(s/61)+5*sin(s/23+1)
  let reach=6
  while(reach<34&&crown-ground(...at(s,c+reach))<target)reach+=1
  q.reach0=reach;q.beside=beside
  // Leave tracks and footpaths on the natural surface.
  for(let v=c-2;v<c+reach+5;v+=2.2)if(roadAt(...at(s,v),3.4,true)&&abs(s-deck.s)>45)open=0
  return {...q,c,open}
 })
 // Average the coves, then set the joint blocks forward and back.
 list.forEach((q,i)=>{
  let sum=0,n=0
  for(let j=i-7;j<=i+7;j++)if(list[j]){sum+=list[j].reach0;n++}
  const {s,t,joint,block,beside}=q
  const out=1.5*block.out+(t-.5)*(block.b-block.a)*block.skew+3*sin(s/17)
  q.reach=max(5,sum/n+out*(1-.6*beside)-(joint?1.5:0)+.3*sin(s*1.9))
 })
 const opened=list.map((q,i)=>{
  let o=q.open
  for(let j=i-9;j<=i+9;j++)if(list[j])o=min(o,list[j].open+abs(list[j].s-q.s)/20)
  return o
 })
 list.forEach((q,i)=>{
  const {s,c}=q,o=opened[i]
  const near=1-smooth(abs(s-deck.s),6,30)
  let edge=c+q.reach*o
  let height=ground(...at(s,c))-.4-q.block.drop*(1-near)-(1-o)*9+.2*sin(s*.8)
  if(near){
   edge=mix(edge,deck.v,near)
   height=mix(height,ground(...at(deck.s,deck.v-8.5))-.62,near)
  }
  Object.assign(q,{edge,height,o,c:min(c,edge-3)})
 })
 return list
}

function geometry(points,shades){
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(points,3))
 g.setAttribute('color',new T.Float32BufferAttribute(shades,3))
 g.computeVertexNormals()
 return g
}

function build(list,ground,origin){
 const rock=[[],[]],turf=[[],[]]
 const face=([points,shades],a,b,d)=>{
  const ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=d[0]-a[0],vy=d[1]-a[1],vz=d[2]-a[2]
  if(Math.hypot(uy*vz-uz*vy,uz*vx-ux*vz,ux*vy-uy*vx)<.0004)return
  for(const p of [a,b,d]){
   points.push(p[0],p[1],p[2])
   shades.push(...p[3])
  }
 }
 const stone=k=>[k,k*.97,k*.92]
 const green=k=>[.105*k,.122*k,.052*k]
 const point=(s,v,y,color)=>{
  const [x,z]=at(s,v)
  return [x-origin[0],y-origin[1],z-origin[2],color]
 }
 const lines=list.map(({s,c,edge,height,joint},i)=>{
  const wide=edge-c
  const back=v=>min(ground(...at(s,v))+.12,height+4)
  const tone=.82+.3*random(i,11)
  const top=[
   point(s,c-5,ground(...at(s,c-5))-.5,green(tone)),
   point(s,c-2.4,back(c-2.4),green(tone*1.05)),
   point(s,c+wide*.3,max(height+.5,back(c+wide*.3)),green(tone)),
   point(s,edge-1.5-random(i,12)*1.6,height+.12,green(tone*.9))
  ]
  const wall=[[...top[3].slice(0,3),stone(1.02)]]
  for(const [j,[depth,lip,shade]] of rows.entries()){
   const wander=.24*sin(s*.9+depth*.5)+.2*sin(s*2.7+depth*1.7)
   // Benches: the face steps forwards at two thick beds.
   const bench=1.3*smooth(depth,11,11.6)+1.9*smooth(depth,27,28)
   const crack=joint?-1.1-.5*sin(i+depth*.3):0
   const v=edge+(depth?lip+wander*min(1,depth/2):0)+bench+depth*.075+crack*min(1,depth/1.5)
   const y=height-depth+.16*sin(s*.31+depth*.2)+.06*sin(s*2.1+j)
   wall.push(point(s,v,y,stone(shade*(joint?.68:1)*(.95+.09*sin(s*.6+depth*.4)))))
  }
  return {top,wall}
 })
 for(let i=1;i<lines.length;i++)for(const key of ['top','wall']){
  const a=lines[i-1][key],b=lines[i][key],mesh=key==='top'?turf:rock
  for(let j=1;j<a.length;j++){
   face(mesh,a[j-1],a[j],b[j-1])
   face(mesh,b[j-1],a[j],b[j])
  }
 }
 return [geometry(...rock),geometry(...turf)]
}

export function buildRim(art,terrain){
 const ground=(x,z)=>terrain.surface(x,z,true)
 const crestAt=rimProfile(ground)
 // The escarpment is the silhouette of the plateau, so keep it in view
 // from across the valley. Loose blocks are only drawn nearby.
 art.level('land',5200)
 const walls=[]
 let part=0
 for(const [from,to] of sections){
  const list=columns(ground,from,to,crestAt)
  walls.push(...list)
  for(let i=0;i<list.length-1;i+=130){
   const piece=list.slice(i,i+131)
   const {s,edge}=piece[floor(piece.length/2)],[x,z]=at(s,edge)
   const origin=[x,ground(x,z),z]
   const [rock,turf]=build(piece,ground,origin)
   const name='outcropBermamytRim'+part++
   art.geometry(name,rock)
   ;(art.turf??art.geometry)(name+'Turf',turf)
   const frame=art.place(x,origin[1],z)
   frame.part(name,0,0,0,1,1,1,'#b9a489')
   frame.part(name+'Turf',0,0,0,1,1,1,'#ffffff')
  }
 }
 art.level('land',1500)
 const shapes=['outcropRimSlab','outcropRimCrest','outcropRimStep']
 shapes.forEach((key,i)=>art.geometry(key,outcrop(i)))
 const shades=['#b2a38d','#8c7c68','#a99a82','#c2b49b']
 // Fallen blocks on the scree below, chips and boulders along the lip.
 for(let i=0;i<620;i++){
  const q=walls[floor(random(i,21)*walls.length)]
  if(q.o<.5)continue
  const lip=i%4===0
  const v=lip?q.c+(q.edge-q.c)*random(i,22)*.8:q.edge+6+46*random(i,22)**1.6
  const [x,z]=at(q.s,v)
  if(abs(q.s-deck.s)<12&&lip||roadAt(x,z,4,true))continue
  const w=lip?.25+.8*random(i,23)**2:.6+3.4*random(i,23)**3
  const y=lip?q.height+.1:ground(x,z)-.1
  art.place(x,y,z,random(i,24)*PI*2)
   .part(shapes[i%3],0,0,0,w,w*.8,w*.86,shades[i%4],0,0,0,lip?0:-.4)
 }
}
