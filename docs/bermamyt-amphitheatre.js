import * as T from './three.module.min.js'

// Two broken arcs and the narrow rock spur between them. The local z axis
// runs down the southwest slope, towards the valley of the Eshkakon.
const x=-22606,z=21447,angle=Math.PI/4
const c=Math.cos(angle),s=Math.sin(angle)
const {sin,cos,hypot}=Math

// Crest in metres along and across the ridge. The outermost ends taper
// back into the hillside. The opening between the arcs stays clear.
const walls=[
 [[-69,26],[-65,14],[-59,4],[-53,-2],[-50,-9],[-41,-16],[-36,-18],
  [-32,-23],[-22,-25],[-17,-28],[-11,-27],[-7,-29],[-2.3,-28]],
 [[2.4,-28],[7,-28],[13,-26],[20,-27],[28,-21],[33,-21],[38,-17],
  [41,-12],[47,-10],[54,-2],[57,6],[63,11],[66,22],[68,28]]
]

// Depth below the crest, overhang and colour of each bed. Hard bands form
// pale projecting steps above recessed, shadowed seams in the softer rock.
const strata=[
 [0,0,1.12],[.4,.16,1.04],[.76,.08,.94],[.91,-.26,.65],[1.14,-.16,.75],
 [1.52,.19,1.03],[2.2,.14,1],[2.39,-.36,.64],[2.59,-.2,.76],
 [3.18,.25,1.04],[3.87,.15,.93],[4.16,-.43,.65],[4.33,-.22,.75],
 [5.18,.23,1.02],[5.61,.18,.95],[6.01,-.34,.67],[6.42,-.19,.77],
 [7.32,.26,1.07],[8.3,.2,.94],[8.62,-.4,.62],[9.03,-.19,.73],
 [10.15,.32,1.03],[11.5,.11,.93],[11.85,-.47,.65],[12.25,-.23,.74],
 [13.82,.22,1.04],[15.2,.18,.93],[15.75,-.37,.65],[16.45,-.1,.8],
 [18.3,.28,1],[19.8,.1,.92],[20.48,-.54,.65],[21.1,-.12,.8],
 [23.6,.23,1.02],[25.2,.15,.9],[26.15,-.31,.69],[27.6,.09,.82],
 [30.4,.18,.97],[32.5,-.35,.71],[35,.18,.91],[38,.06,.79]
]

function mesh(){
 const points=[],colors=[]
 function triangle(a,b,d){
  // Where the ends sink into the bed, two adjacent rows can coincide.
  const abx=b[0]-a[0],aby=b[1]-a[1],abz=b[2]-a[2]
  const adx=d[0]-a[0],ady=d[1]-a[1],adz=d[2]-a[2]
  if(hypot(aby*adz-abz*ady,abz*adx-abx*adz,abx*ady-aby*adx)<.0001)return
  for(const p of [a,b,d]){
   points.push(p[0],p[1],p[2])
   colors.push(p[3],p[3]*.98,p[3]*.94)
  }
 }
 function connect(a,b){
  for(let k=1;k<a.length;k++){
   triangle(a[k-1],a[k],b[k])
   triangle(a[k-1],b[k],b[k-1])
  }
 }
 function finish(){
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(points,3))
  geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  geometry.computeVertexNormals()
  return geometry
 }
 return {connect,finish}
}

function wall(profile,ground,side){
 const {connect,finish}=mesh()
 let previous
 for(let i=1;i<profile.length;i++){
  const [a,b]=profile[i-1],[d,e]=profile[i]
  const length=hypot(d-a,e-b)
  const nx=(b-e)/length
  const count=Math.ceil(length/.95)
  for(let j=0;j<=count;j++){
   const t=j/count,u=a+t*(d-a),v=b+t*(e-b)
   if(i>1&&j===0)continue
   const joint=j===0||j===count
   const taper=T.MathUtils.smoothstep(Math.abs(u),53,69)
   const gap=joint?.68+.24*sin(i*2.7):0
   const rough=.28*sin(u*1.73)+.17*cos(u*3.9)+.12*sin(v*2.15)
   const reach=16+2.1*sin(u*.34+side)+rough-gap-12*taper
   const forward=.53+.12*sin(u*.17)
   const top=ground(u,v)+.9+.32*sin(u*1.14)+.14*cos(v*3.7)-gap*.8-taper
   const line=[
    [u,ground(u,v-4)-.42,v-4,.77],
    [u,ground(u,v-2)+.12,v-2,.97],
    [u,top+.14,v+.25,1.08],
    [u,top+.08+.22*sin(u*.91),v+reach*.32,1.1],
    [u,top-.12+.16*sin(u*.64),v+reach*.76,1.09]
   ]
   for(const [depth,lip,shade] of strata){
    const fracture=.17*sin(u*.73+depth*.19)+.14*cos(i*2+depth*.3)
    const offset=reach+lip*(1+.35*sin(i*4+depth*.6))+fracture
    const run=offset+depth*forward+.16*Math.max(0,depth-9)
    const height=top-depth+.15*sin(u*.46+depth*.28)
    const tone=shade*(.95+.08*sin(i*7+depth*.42)+.04*cos(u*2))*(joint?.75:1)
    line.push([u+.16*nx*sin(depth*.4),height,v+run,tone])
   }
   const last=line.at(-1)
   line.push([last[0],Math.min(last[1]-1,ground(last[0],last[2])-2),last[2],.59])
   if(!previous){
    const buried=line.map(p=>[p[0],ground(p[0],p[2])-2,p[2],.67])
    connect(buried,line)
   }else connect(previous,line)
   previous=line
  }
 }
 const buried=previous.map(p=>[p[0],ground(p[0],p[2])-2,p[2],.67])
 connect(previous,buried)
 return finish()
}

// The natural viewing ledge is at most 1.5 m wide. Its narrow top and
// recessed sides are visible from both halves of the amphitheatre.
function spur(ground){
 const {connect,finish}=mesh()
 let previous
 const top=ground(0,-28)+.45
 for(let i=0;i<=28;i++){
  const t=i/28,v=-28+30*t
  const width=.66+.07*sin(i*.65)+.019*cos(i*1.8)
  const center=.18*sin(t*4.7)
  const height=top-.82*t+.12*sin(i*.55)
  const line=[]
  for(const side of [1,-1]){
   const x=center+width*side
   const face=[[x,height,v,1.1]]
   for(const [depth,lip,shade] of strata){
    if(depth>9)break
    const u=center+side*(width-.11+lip*.34+.08*sin(depth+i))
    face.push([u,height-depth-.12,v,shade])
   }
   face.push([x,Math.min(face.at(-1)[1]-.4,ground(x,v)-2),v,.55])
   if(side>0)line.push(...face.reverse())
   else line.push(...face)
  }
  if(previous)connect(previous,line)
  previous=line
 }
 // A fractured end face closes the cross section at the tip of the ledge.
 const half=previous.length/2
 const right=previous.slice(0,half)
 const left=previous.slice(half).reverse()
 const center=right.map((p,i)=>[(p[0]+left[i][0])/2,p[1]-.06,p[2]+.16,p[3]*.9])
 connect(right,center)
 connect(center,left)
 return finish()
}

export function buildAmphitheatre(art,terrain){
 const base=terrain.surface(x,z,true)
 const ground=(u,v)=>terrain.surface(x+c*u-s*v,z+s*u+c*v,true)-base
 const site=art.place(x,base,z,angle)
 const pieces=[wall(walls[0],ground,-1),wall(walls[1],ground,1),spur(ground)]
 for(const [i,geometry] of pieces.entries()){
  const name='outcropBermamytAmphitheatre'+i
  art.geometry(name,geometry)
  site.part(name,0,0,0,1,1,1,i===2?'#b2a58c':'#9d917d')
 }
}
