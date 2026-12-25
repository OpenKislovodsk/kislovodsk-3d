import * as T from './three.module.min.js'

// Steps, plinths and paving around park monuments can be higher than the DEM.
// Keep just the nearby rigid surfaces, without raycasting the whole city.
export function pawGround(scene,terrain){
 const probe=new T.Raycaster(),matrix=new T.Matrix4(),bounds=new T.Box3()
 const candidates=[],point=new T.Vector3(),hits=[]
 probe.ray.direction.set(0,-1,0)
 probe.far=1.6
 let cx=Infinity,cz=Infinity
 function gather(x,z,y){
  cx=x;cz=z;candidates.length=0
  scene.traverse(o=>{
   if(!o.isInstancedMesh||!o.userData.staticCity||!o.boundingSphere)return
   const c=o.boundingSphere.center
   if(Math.hypot(c.x-x,c.z-z)>o.boundingSphere.radius+10)return
   const g=o.geometry
   if(!g.boundingBox)g.computeBoundingBox()
   for(let i=0;i<o.count;i++){
    o.getMatrixAt(i,matrix)
    const e=matrix.elements
    if(Math.abs(e[12]-x)>8+Math.abs(e[0])+Math.abs(e[4])+Math.abs(e[8])||
       Math.abs(e[14]-z)>8+Math.abs(e[2])+Math.abs(e[6])+Math.abs(e[10]))continue
    bounds.copy(g.boundingBox).applyMatrix4(matrix)
    if(bounds.max.y<y-6||bounds.min.y>y+6||bounds.max.y-bounds.min.y>3)continue
    const part=new T.Mesh(g,o.material)
    part.matrixWorld.copy(matrix)
    candidates.push({part,box:bounds.clone(),source:o})
   }
  })
 }
 return (x,z)=>{
  const y=terrain(x,z)
  if(Math.hypot(x-cx,z-cz)>4)gather(x,z,y)
  probe.ray.origin.set(x,y+1.6,z)
  let floor=y
  for(const {part,box,source} of candidates){
   if(!source.visible||box.max.y<=floor||!probe.ray.intersectBox(box,point))continue
   hits.length=0
   part.raycast(probe,hits)
   for(const hit of hits)if(hit.face.normal.y>.45)floor=Math.max(floor,hit.point.y)
  }
  return floor+.012
 }
}
