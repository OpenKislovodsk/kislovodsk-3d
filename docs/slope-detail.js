import * as T from './three.module.min.js'
import {kit} from './travellers.js?v=2129'

const {sin,cos,atan2,min,PI}=Math

// Разметка учебных участков. Флажки стоят по краям, вне полосы
// движения; на Эльбрусе у трасс уже есть собственные указатели.
export function slopeTrack(path,height,site){
 const {width=0,name}=site
 const bike=site.kind==='bike'
 const half=width+(bike?.65:2.6)
 const vertices=[],faces=[],colors=[]
 const {root,box,rod,finish}=kit()
 const n=Math.ceil(path.length)
 for(let i=0;i<=n;i++){
  const s=i*path.length/n
  const a=path.centre(s-3),b=path.centre(s+3)
  const angle=atan2(b.x-a.x,b.z-a.z)
  const {x,z}=path.centre(s)
  const f=1-Math.abs(2*i/n-1)
  for(const side of [-1,0,1]){
   const u=x+side*half*cos(angle),v=z-side*half*sin(angle)
   const y=height(u,v)
   vertices.push(u,y+.09+.06*f,v)
   const shade=side?.85:1
   if(bike)colors.push(.46*shade,.32*shade,.18*shade)
   else colors.push(.77*shade,.87*shade,.95*shade)
   if(!bike&&side&&i%24===0&&i>3&&i<n-3){
    const red=i%48===0
    rod(root,0x657382,[u,y-.2,v],[u,y+1.54,v],.033)
    box(root,red?0xc73323:0x2667ac,u,y+1.31,v,.42,.38,.035,0,angle)
    box(root,0xf2f5f4,u,y+1.28,v,.43,.048,.045,0,angle)
   }
  }
  const j=3*i
  if(i)faces.push(j-3,j-2,j,j,j-2,j+1,j-2,j-1,j+1,j+1,j-1,j+2)
 }
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 geometry.setIndex(faces)
 geometry.computeVertexNormals()
 const track=new T.Mesh(geometry,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}))
 track.name=name+(bike?' · грунт':' · снег')
 const group=finish()
 group.add(track)
 return group
}

// В низкой части курорта у троп весной появляются цветы,
// а осенью — группы травы и кустарников с золотой листвой.
export function trailPlants(path,height,season){
 const {root,box,oval,finish}=kit()
 const spring=season==='spring'
 for(let i=0;i<min(38,Math.floor(path.length/5));i++){
  const d=i*5+1
  const p=path.position(d)
  if(p.y+880>2250)continue
  const a=path.position(d+1)
  const angle=atan2(a.x-p.x,a.z-p.z)
  const side=(i%2?1:-1)*(2.8+sin(i*2.5)*.86)
  const x=p.x+side*cos(angle),z=p.z-side*sin(angle)
  const y=height(x,z)
  if(!Number.isFinite(y)||Math.abs(y-p.y)>1.4)continue
  if(spring){
   for(let j=0;j<7;j++){
    const u=x+.43*sin(j*2.4),v=z+.32*cos(j*2.4),h=height(u,v)
    if(!Number.isFinite(h))continue
    const rise=.18+.13*Math.abs(sin(i+j))
    box(root,0x608a35,u,h+rise*.5,v,.029,rise,.027)
    box(root,[0xffc621,0xf7f8ff,0xe66276][(j+i)%3],u,h+rise,v,.123,.083,.12,0,j*PI/4)
   }
  }else{
   for(let j=0;j<4;j++){
    const u=x+.38*sin(j*1.58),v=z+.37*cos(j*1.58)
    oval(root,[0x99732c,0xd49534,0xb35021,0xcfac48][(j+i)%4],u,y+.17,v,.36,.32,.33)
   }
  }
 }
 return finish()
}
