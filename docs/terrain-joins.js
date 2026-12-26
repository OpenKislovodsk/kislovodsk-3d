import {MathUtils,BufferGeometry,Float32BufferAttribute,Mesh} from './three.module.min.js'
import {kmvBounds} from './kmv.js?v=4'
import {elbrusBounds} from './elbrus-places.js?v=4'

// Adjacent elevation surveys can differ by hundreds of metres. Taper the
// correction into the lower-priority side of the join, keeping the full
// detail on the surveyed roads and avoiding a vertical wall at the edge.
function match(terrain,other,edge,road=[]){
 if(!terrain||!other)return
 const p=terrain.geometry.attributes.position
 const corrections=[]
 // Keep the road's original clearance above the ground, including for
 // the driving index, which shares the same centre-line points.
 const levels=road.map(([x,z])=>edge(x,z)?terrain.surface(x,z,true):undefined)
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),z=p.getZ(i)
  const point=edge(x,z)
  if(!point)continue
  const [u,v,distance]=point
  const target=other.surface(u,v,true)
  const base=terrain.surface(u,v,true)
  if(!Number.isFinite(target)||!Number.isFinite(base))continue
  const delta=target-base
  const blend=1-MathUtils.smoothstep(distance,0,1250)
  corrections.push(i,p.getY(i)+delta*blend)
 }
 for(let i=0;i<corrections.length;i+=2)p.setY(corrections[i],corrections[i+1])
 for(const [i,level] of levels.entries()){
  if(!Number.isFinite(level))continue
  const point=road[i]
  const adjusted=terrain.surface(point[0],point[1],true)
  if(Number.isFinite(adjusted))point[2]+=adjusted-level
 }
 p.needsUpdate=true
 terrain.geometry.computeVertexNormals()
}

export function joinSurveys({highlands,gum,mara,resorts,elbrus,plateau}){
 match(highlands,elbrus,(x,z)=>{
  if(z<52750||x<elbrusBounds.west||x>elbrusBounds.east)return
  return [x,54000,54000-z]
 })
 match(highlands,gum,(x,z)=>{
  if(x<=-12000&&z>=18000&&z<=19250)return [x,18000,z-18000]
  if(x>=-12000&&x<=-10750&&z<=18000)return [-12000,z,x+12000]
 },plateau)
 match(mara,resorts,(x,z)=>{
  if(x> -56000)return
  if(z<=8250)return [x,7000,z-7000]
  if(z>=16750)return [x,18000,18000-z]
 })
}

// The triangulations use different vertices even where the survey samples
// agree. Fill the residual gaps with narrow strips between the two profiles.
export function sealJoins(scene,{highlands,gum,mara,resorts,elbrus,airport,alpine,pass,maraScene,mountains}){
 function seal(a,b,land,edges){
  if(!a||!b||!land)return
  const pos=[],colors=[],indices=[]
  for(const [x,z,u,v] of edges){
   const n=Math.ceil(Math.hypot(u-x,v-z)/20)
   let prev=null
   for(let i=0;i<=n;i++){
    const p=MathUtils.lerp(x,u,i/n),q=MathUtils.lerp(z,v,i/n)
    const y=a.surface(p,q,true),h=b.surface(p,q,true)
    if(!Number.isFinite(y)||!Number.isFinite(h)){prev=null;continue}
    const k=pos.length/3
    pos.push(p,Math.min(y,h)-3,q,p,Math.max(y,h)+3,q)
    const shade=MathUtils.smoothstep(y,1100,2300)
    for(let j=0;j<2;j++)colors.push(.21-.06*shade,.29-.13*shade,.12+.01*shade)
    if(prev!==null)indices.push(prev,k,prev+1,k,k+1,prev+1)
    prev=k
   }
  }
  if(!indices.length)return
  const geometry=new BufferGeometry()
  geometry.setAttribute('position',new Float32BufferAttribute(pos,3))
  geometry.setAttribute('color',new Float32BufferAttribute(colors,3))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  const seam=new Mesh(geometry,land.material)
  scene.add(seam)
 }
 const outer=mountains.userData
 // The surrounding, coarser DEM has the same edges but fewer samples.
 seal(gum,outer,mountains,[[-46800,-9000,-12000,-9000],[-46800,18000,-32120,18000],[-46800,-9000,-46800,7000],[-12000,-9000,-12000,-6400],[-12000,3600,-12000,7000]])
 seal(mara,outer,mountains,[[-56000,7000,-46800,7000],[-56000,18000,-46800,18000]])
 seal(resorts,outer,mountains,[[-78000,-5200,-56000,-5200],[-56000,-5200,-56000,7000],[-56000,18000,-56000,75600],[-78000,75600,-56000,75600]])
 seal(highlands,outer,mountains,[[-32120,18000,-32120,54000],[0,7000,0,54000],[elbrusBounds.east,54000,0,54000]])
 const {west,east,south}=elbrusBounds
 seal(elbrus,outer,mountains,[[west,54000,-32120,54000],[west,54000,west,south],[east,54000,east,south],[west,south,east,south]])
 const {x0,z0,right,bottom}=kmvBounds
 seal(airport,outer,mountains,[[x0,z0,right,z0],[x0,z0,x0,-9000],[right,z0,right,bottom],[8000,bottom,right,bottom]])
 seal(mara,resorts,maraScene?.land,[[-70000,7000,-56000,7000],[-70000,18000,-56000,18000]])
 seal(gum,highlands,pass?.land,[[-32120,18000,-12000,18000],[-12000,7000,-12000,18000]])
 seal(highlands,elbrus,alpine?.land,[[-32120,54000,elbrusBounds.east,54000]])
}
