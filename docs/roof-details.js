import * as T from './three.module.min.js'
import {architectureMaterial} from './architecture-material.js?v=5'

// A folded metal cap follows the ridge. The sides overlap the roof planes
// at different pitches, so the joint stays closed even on a shallow roof.
function flashing(){
 const points=[],colors=[]
 const profile=[[-.22,-.19],[-.035,-.19],[.045,-.125],[.092,0],[.045,.125],[-.035,.19],[-.22,.19]]
 function face(a,b,c,tint){
  points.push(...a,...b,...c)
  for(let i=0;i<3;i++)colors.push(tint,tint,tint)
 }
 for(let i=1;i<profile.length;i++){
  const a=[-.5,...profile[i-1]],b=[.5,...profile[i-1]]
  const c=[.5,...profile[i]],d=[-.5,...profile[i]]
  const shade=i===1||i===6?.68:1.18
  face(a,d,b,shade);face(d,c,b,shade)
  face(a,[-.5,0,0],d,.83);face(b,c,[.5,0,0],.83)
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(points,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 geo.computeVertexNormals()
 return geo
}

// One profile shared by all the chimneys. The lead apron straddles the
// ridge and extends below both pitches. Its opening sits inside the shaft.
function flue(){
 const points=[],colors=[]
 function triangle(a,b,c,tint){
  points.push(...a,...b,...c)
  for(let i=0;i<3;i++)colors.push(tint.r,tint.g,tint.b)
 }
 function panel(a,b,c,d,tint){
  triangle(a,b,c,tint)
  triangle(a,c,d,tint)
 }
 const rings=[
  [.42,.44,-.36,0x51555a],
  [.42,.44,-.18,0x7d8384],
  [.275,.295,.018,0x9d735c],
  [.275,.295,1.02,0x6a5950],
  [.34,.36,1.03,0xc3b7a3],
  [.34,.36,1.13,0x817b72],
  [.23,.25,1.13,0x423e39]
 ]
 const ring=rings.map(([x,z,y])=>[[-x,y,-z],[x,y,-z],[x,y,z],[-x,y,z]])
 const iron=new T.Color('#535655'),hood=new T.Color('#676e70')
 for(let i=0;i<4;i++){
  const j=(i+1)%4
  for(let k=1;k<ring.length;k++){
   const lower=ring[k-1],upper=ring[k]
   const tint=new T.Color(rings[k-1][3])
   // Soot collects below the weather hood, especially on the leeward side.
   if(k===3)tint.multiplyScalar(i%2?.89:1)
   panel(lower[i],upper[i],upper[j],lower[j],tint)
  }
  // Seat each bracket inside the coping and follow the pitch of the
  // hood along its entire top edge, leaving the flue opening clear.
  const [x,,z]=ring[4][i],sx=Math.sign(x),sz=Math.sign(z)
  const eave=1.32,peak=1.4
  const depth=z*.86,height=eave+(peak-eave)*.14
  const left=.26*sx-.025*sz,right=.26*sx+.025*sz
  panel([left,1.13,depth],[right,1.13,depth],[right,height,depth],[left,height,depth],iron)
  const [w,,d]=ring[4][j]
  triangle([x,eave,z],[0,peak,0],[w,eave,d],hood)
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(points,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 geo.computeVertexNormals()
 return geo
}

// The side cheeks run into the roof. Only the front face, the window
// reveal and the two little pitched covers project above it.
function dormer(){
 const position=[],colors=[]
 function panel(a,b,c,d,tint){
  const color=new T.Color(tint)
  position.push(...a,...b,...c)
  if(d)position.push(...a,...c,...d)
  for(let i=0;i<(d?6:3);i++)colors.push(color.r,color.g,color.b)
 }
 const plaster='#d5cabc',frame='#eee9da',metal='#5d6468'
 const front=.69,back=-.69
 panel([-.68,-.78,front],[.68,-.78,front],[.68,.48,front],[-.68,.48,front],plaster)
 panel([-.68,.48,front],[.68,.48,front],[0,.91,front],null,plaster)
 // The fascia underside continues the gable pitch to the eaves.
 const edgeHeight=.48-.43*(.78/.68-1)
 for(const side of [-1,1]){
  const x=side*.68,edge=side*.78
  function face(a,b,c,d,tint){
   if(side===1)panel(a,b,c,d,tint)
   else panel(d,c,b,a,tint)
  }
  face([x,-.78,front],[x,-.78,back],[x,.48,back],[x,.48,front],plaster)
  face([0,.94,.8],[edge,edgeHeight+.03,.8],[edge,edgeHeight+.03,-.8],[0,.94,-.8],metal)
  face([0,.94,.8],[0,.91,.8],[edge,edgeHeight,.8],[edge,edgeHeight+.03,.8],frame)
  // Close the rear gable where it meets a shallow roof.
  face([x,-.78,back],[0,-.78,back],[0,.91,back],[x,.48,back],plaster)
 }
 // The sill sits above the roof surface even on the shallowest pitch.
 function pane(x,y,w,h,z,tint){
  panel([x-w/2,y-h/2,z],[x+w/2,y-h/2,z],[x+w/2,y+h/2,z],[x-w/2,y+h/2,z],tint)
 }
 pane(0,.2,1.12,.56,front+.01,frame)
 pane(0,.2,.97,.44,front+.02,'#3d5565')
 pane(0,.2,.052,.5,front+.03,frame)
 pane(0,.275,1,.04,front+.03,frame)
 panel([-.59,-.08,front],[-.59,-.11,.87],[.59,-.11,.87],[.59,-.08,front],frame)
 panel([-.59,-.11,.87],[-.59,-.16,.87],[.59,-.16,.87],[.59,-.11,.87],metal)
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(position,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 geo.computeVertexNormals()
 return geo
}

// A folded eave, from the roof edge through the gutter to the soffit.
// The same corner bisector on both sides closes the mitred hip joints.
// Start at the drip edge and follow the lining down into the gutter,
// around its outer wall and back to the fascia. Both folds meet the same
// rear lip so the return cannot cut through the gutter or the soffit.
const backLip=[.24,-.09]
const section=[
 [0,0],backLip,[.26,-.09],[.30,-.19],[.35,-.19],[.39,-.13],
 [.41,-.13],[.36,-.21],[.29,-.21],backLip,[.24,-.22],[0,-.22]
]
const faces=section.length-1
function eaves(scene,limit){
 const geo=new T.BufferGeometry()
 const position=new T.BufferAttribute(new Float32Array(limit*faces*12),3)
 const colors=new T.BufferAttribute(new Float32Array(position.array.length),3)
 const normals=new T.BufferAttribute(new Float32Array(position.array.length),3)
 const indices=[]
 for(let i=0;i<limit*faces;i++){
  const v=4*i
  indices.push(v,v+1,v+2,v+2,v+1,v+3)
 }
 geo.setIndex(indices)
 geo.setAttribute('position',position)
 geo.setAttribute('color',colors)
 geo.setAttribute('normal',normals)
 geo.setDrawRange(0,0)
 const mesh=new T.Mesh(geo,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}))
 mesh.frustumCulled=false
 mesh.receiveShadow=true
 scene.add(mesh)
 const metal=new T.Color('#788184'),soffit=new T.Color('#c2bba9')
 const previous=new T.Vector2(),next=new T.Vector2(),start=new T.Vector2(),end=new T.Vector2()
 const normal=new T.Vector3(),along=new T.Vector3(),across=new T.Vector3()
 let count=0
 function corner(pts,i,out,sign){
  const p=pts[i]
  previous.subVectors(p,pts[(i+3)%4]).normalize()
  next.subVectors(pts[(i+1)%4],p).normalize()
  const factor=sign/(1+previous.dot(next))
  return out.set(previous.y+next.y,-previous.x-next.x).multiplyScalar(factor)
 }
 function add({corners:pts,hips,y,rise,colors:palette},real){
  if(!pts||count>=limit)return
  const tint=palette[real?3:2],base=y-rise,sign=Math.sign(T.ShapeUtils.area(pts))
  for(let i=0;i<4&&count<limit;i++){
   if(!hips&&i%2)continue
   const j=(i+1)%4,a=pts[i],b=pts[j]
   if(hips){
    corner(pts,i,start,sign)
    corner(pts,j,end,sign)
    if(start.lengthSq()>4||end.lengthSq()>4)continue
   }else{
    start.subVectors(b,a).normalize()
    start.set(start.y,-start.x).multiplyScalar(sign)
    end.copy(start)
   }
   along.set(b.x-a.x,0,b.y-a.y)
   for(let side=0;side<faces;side++){
    const depth=section[side+1][0]-section[side][0]
    across.set(start.x*depth,section[side+1][1]-section[side][1],start.y*depth)
    normal.crossVectors(along,across).normalize()
    const color=side===0?tint:side===faces-1?soffit:metal
    for(let k=0;k<4;k++){
     const [offset,height]=section[side+(k>>1)]
     const p=k%2?b:a,dir=k%2?end:start
     const v=4*(count*faces+side)+k
     position.setXYZ(v,p.x+offset*dir.x,base+height,p.y+offset*dir.y)
     colors.setXYZ(v,color.r,color.g,color.b)
     normals.setXYZ(v,normal.x,normal.y,normal.z)
    }
   }
   count++
  }
 }
 function finish(){
  geo.setDrawRange(0,count*faces*6)
  if(!count)return
  for(const attr of [position,colors,normals]){
   attr.clearUpdateRanges()
   attr.addUpdateRange(0,count*faces*12)
   attr.needsUpdate=true
  }
  count=0
 }
 return {add,finish}
}

export function roofDetails(scene,compact){
 const range=compact?115:220,cellSize=128
 const layers=['private','apart','spa','hotel','public','other']
 const cells=new Map(),nearby=[]
 const key=(x,z)=>Math.floor(x/cellSize)*4096+Math.floor(z/cellSize)
 const material=architectureMaterial(new T.MeshLambertMaterial({vertexColors:true}))
 function batch(geometry,capacity,surface=material){
  const mesh=new T.InstancedMesh(geometry,surface,capacity)
  mesh.frustumCulled=false
  mesh.receiveShadow=true
  mesh.count=0
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
  scene.add(mesh)
  return mesh
 }
 const caps=batch(flashing(),compact?65:200),vents=batch(flue(),compact?18:65)
 const edges=eaves(scene,compact?48:144)
 const windows=batch(dormer(),compact?12:38,architectureMaterial(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})))
 windows.castShadow=true
 const sphere=new T.Sphere(),matrix=new T.Matrix4(),projected=new T.Matrix4(),last=new T.Matrix4()
 const pivot=new T.Vector3(),corner=new T.Vector3(),direction=new T.Vector3()
 const side=new T.Vector3(),up=new T.Vector3()
 const frustum=new T.Frustum()
 let previous
 function add(a,b,y,kind,id,colors,hips,rise,corners){
  const length=a.distanceTo(b)
  if(length<1.4&&!hips)return
  const x=(a.x+b.x)/2,z=(a.y+b.y)/2
  const cell=key(x,z)
  if(!cells.has(cell))cells.set(cell,[])
  const roof={x,y,z,length,angle:Math.atan2(a.y-b.y,b.x-a.x),kind,id,colors,hips,rise,corners}
  // Match the actual sloping face emitted by roofscape. Its two
  // triangles share the diagonal from the eave start to the ridge end.
  if(corners&&kind==='private'&&id%4===1&&length>=4&&rise>=1.95){
   const i=id%8===1?0:2
   const start=corners[i],end=corners[i+1],ridge=i===0?b:a
   const dx=end.x-start.x,dz=end.y-start.y,span=start.distanceTo(end)
   const offset=((ridge.x-start.x)*dz-(ridge.y-start.y)*dx)/span
   if(Math.abs(offset)>=3.6&&rise/Math.abs(offset)<.58){
    const sign=Math.sign(offset)
    roof.window={
     x:start.x*.5+ridge.x*.5,z:start.y*.5+ridge.y*.5,
     angle:Math.atan2(-dz*sign,dx*sign)
    }
   }
  }
  cells.get(cell).push(roof)
 }
 // Put the four inclined caps along the actual hip edges. The ridge
 // takes priority so the near detail limit cannot remove a main ridge.
 function addHips(roof,real){
  const {x,y,z,angle,length,hips,rise,colors}=roof
  const dx=Math.cos(angle)*length*.5,dz=-Math.sin(angle)*length*.5
  for(let i=0;i<4&&caps.count<caps.instanceMatrix.count;i++){
   const p=hips[i],end=i<2?-1:1
   pivot.set(x+end*dx,y,z+end*dz)
   corner.set(p.x,y-rise,p.y)
   direction.subVectors(corner,pivot)
   side.set(-direction.z,0,direction.x).normalize()
   up.crossVectors(side,direction).normalize()
   matrix.makeBasis(direction,up,side).setPosition(pivot.lerp(corner,.5))
   caps.setColorAt(caps.count,colors[real?3:2])
   caps.setMatrixAt(caps.count++,matrix)
  }
 }
 function update(camera,on){
  camera.updateMatrixWorld()
  projected.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
  let mask=0
  if(on.houses)for(let i=0;i<layers.length;i++)if(on[layers[i]])mask|=1<<i
  if(mask&&on.real)mask|=64
  if(previous===mask&&projected.equals(last))return
  previous=mask
  last.copy(projected)
  caps.count=vents.count=windows.count=0
  if(!mask){edges.finish();return}
  nearby.length=0
  frustum.setFromProjectionMatrix(projected)
  const eye=camera.position
  for(let x=eye.x-range;x<=eye.x+range+cellSize;x+=cellSize){
   for(let z=eye.z-range;z<=eye.z+range+cellSize;z+=cellSize){
    const group=cells.get(key(x,z))
    if(!group)continue
    for(const roof of group){
     if(!on[roof.kind])continue
     sphere.center.set(roof.x,roof.y,roof.z)
     sphere.radius=roof.length/2+1.5
     const distance=eye.distanceTo(sphere.center)
     if(distance>range||!frustum.intersectsSphere(sphere))continue
     roof.distance=distance
     nearby.push(roof)
    }
   }
  }
  nearby.sort((a,b)=>a.distance-b.distance)
  for(const {x,y,z,length,angle,id,colors,kind,distance} of nearby){
   if(caps.count===caps.instanceMatrix.count)break
   if(length<1.4)continue
   matrix.makeRotationY(angle).scale(sphere.center.set(length,1,1)).setPosition(x,y,z)
   caps.setColorAt(caps.count,colors[on.real?3:2])
   caps.setMatrixAt(caps.count++,matrix)
   if(vents.count===vents.instanceMatrix.count||distance>range*.7||length<4||id%3||kind!=='private')continue
   const offset=length*.24
   matrix.makeRotationY(angle).setPosition(x+offset*Math.cos(angle),y,z-offset*Math.sin(angle))
   vents.setMatrixAt(vents.count++,matrix)
  }
  for(const roof of nearby){
   if(caps.count===caps.instanceMatrix.count||roof.distance>range*.65)break
   if(roof.hips)addHips(roof,on.real)
  }
  for(const roof of nearby){
   if(roof.distance>range*.65)break
   edges.add(roof,on.real)
   if(roof.window&&windows.count<windows.instanceMatrix.count){
    const {x,z,angle}=roof.window
    matrix.makeRotationY(angle).setPosition(x,roof.y-roof.rise*.5,z)
    windows.setMatrixAt(windows.count++,matrix)
   }
  }
  edges.finish()
  for(const mesh of [caps,vents,windows])if(mesh.count){
   mesh.instanceMatrix.clearUpdateRanges()
   mesh.instanceMatrix.addUpdateRange(0,mesh.count*16)
   mesh.instanceMatrix.needsUpdate=true
  }
  if(caps.count){
   caps.instanceColor.clearUpdateRanges()
   caps.instanceColor.addUpdateRange(0,caps.count*3)
   caps.instanceColor.needsUpdate=true
  }
 }
 return {add,update}
}
