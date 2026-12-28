import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from '../docs/three.module.min.js'
import {roofscape} from '../docs/roofscape.js'
import {roofDetails} from '../docs/roof-details.js'

test('Ridge caps follow both turns of the Kolos roof without changing the original roof',()=>{
 const points=[[0,0],[0,10],[18,10],[20,12],[20,28],[30,28],[30,8],[24,0],[18,0]].map(p=>new T.Vector2(...p))
 const tris=T.ShapeUtils.triangulateShape(points,[])
 const original=[],covered=[],ridges=[]
 roofscape(points,tris,7968,'spa',3,(p,y)=>original.push([p,y]))
 roofscape(points,tris,7968,'spa',3,(p,y)=>covered.push([p,y]),(a,b,y)=>ridges.push([a,b,y]))
 assert.deepEqual(covered,original)
 assert.equal(ridges.length,3)
 for(const [i,[a,b,y]] of ridges.entries()){
  if(i)assert.ok(a.equals(ridges[i-1][1]))
  for(const end of [a,b])assert.ok(original.some(([p,h])=>p.equals(end)&&h===y))
 }
})

test('Nearby roofs track the selected palette, building visibility and camera distance',()=>{
 const scene=new T.Scene(),details=roofDetails(scene,true)
 const camera=new T.PerspectiveCamera(55,1,.1,2000)
 const palette=[0,0,new T.Color('#ccccbb'),new T.Color('#985437')]
 const on={houses:true,private:true,real:true}
 details.add(new T.Vector2(-3,-4),new T.Vector2(3,4),8,'private',3,palette)
 camera.position.set(0,18,30)
 camera.lookAt(0,8,0)
 details.update(camera,on)
 const [caps,vents]=scene.children
 assert.equal(caps.count,1)
 assert.equal(vents.count,1)
 const m=new T.Matrix4(),c=new T.Color()
 caps.getMatrixAt(0,m)
 for(const side of [-.5,.5]){
  const v=new T.Vector3(side,0,0).applyMatrix4(m)
  assert.ok(v.distanceTo(new T.Vector3(side*6,8,side*8))<.00001)
 }
 caps.getColorAt(0,c)
 assert.equal(c.getHex(),palette[3].getHex())
 details.update(camera,{...on,real:false})
 caps.getColorAt(0,c)
 assert.equal(c.getHex(),palette[2].getHex())
 details.update(camera,{...on,private:false})
 assert.equal(caps.count+vents.count,0)
 camera.position.z=180
 details.update(camera,on)
 assert.equal(caps.count+vents.count,0)
})

test('Inclined hip caps connect the ridge ends to the four roof corners',()=>{
 const points=[[0,0],[22,0],[22,12],[0,12]].map(p=>new T.Vector2(...p))
 const scene=new T.Scene(),details=roofDetails(scene,false)
 const palette=[0,0,new T.Color('#a39991'),new T.Color('#77422f')]
 const camera=new T.PerspectiveCamera(55,1,.1,500)
 const base=19
 const type=roofscape(points,T.ShapeUtils.triangulateShape(points,[]),4,'private',2,()=>{},
  (a,b,h,hips)=>details.add(a,b,base+h,'private',4,palette,hips,h))
 assert.equal(type,'hip')
 camera.position.set(11,38,42)
 camera.lookAt(11,base,6)
 details.update(camera,{houses:true,private:true,real:true})
 const [caps]=scene.children
 assert.equal(caps.count,5)
 const m=new T.Matrix4(),tips=[]
 for(let i=1;i<caps.count;i++){
  caps.getMatrixAt(i,m)
  const corner=new T.Vector3(.5,0,0).applyMatrix4(m)
  assert.ok(Math.abs(corner.y-base)<.0001)
  tips.push(new T.Vector2(corner.x,corner.z))
 }
 for(const p of points)assert.ok(tips.some(q=>p.distanceTo(q)<.0001))
})

test('Eaves close at hip corners and follow only the two slopes of a gable',()=>{
 for(const reverse of [false,true])for(const id of [3,4]){
  const pts=[[0,0],[18,1],[20,9],[1,8]].map(p=>new T.Vector2(...p))
  if(reverse)pts.reverse()
  const scene=new T.Scene(),details=roofDetails(scene,false)
  const palette=[0,0,new T.Color('#a39991'),new T.Color('#77422f')]
  const camera=new T.PerspectiveCamera(55,1,.1,500)
  const type=roofscape(pts,T.ShapeUtils.triangulateShape(pts,[]),id,'private',2,()=>{},
   (a,b,h,hips,corners)=>details.add(a,b,19+h,'private',id,palette,hips,h,corners))
  camera.position.set(11,38,42)
  camera.lookAt(11,19,6)
  const on={houses:true,private:true,real:true}
  details.update(camera,on)
  const geo=scene.children[2].geometry
  const count=type==='hip'?4:2
  const {position,normal}=geo.attributes
  const stride=geo.drawRange.count/count/6*4
  assert.equal(stride,44)
  for(let i=0;i<count;i++){
   const v=i*stride
   const a=new T.Vector3().fromBufferAttribute(position,v)
   const b=new T.Vector3().fromBufferAttribute(position,v+1)
   const c=new T.Vector3().fromBufferAttribute(position,v+2)
   assert.equal(a.y,19)
   assert.ok(c.y<a.y)
   assert.ok(pts.some(p=>p.distanceTo(new T.Vector2(a.x,a.z))<.00001))
   const center=new T.Vector3(10,19,4)
   assert.ok(c.distanceTo(center)>a.distanceTo(center))
   if(type==='gable')assert.ok(a.distanceTo(b)>17)
   for(let k=0;k<stride;k++){
    const n=new T.Vector3().fromBufferAttribute(normal,v+k)
    assert.ok(Math.abs(n.length()-1)<.0001)
    if(type==='hip'){
     const joint=new T.Vector3().fromBufferAttribute(position,v+k)
     const next=new T.Vector3().fromBufferAttribute(position,((i+1)%count)*stride+k-1)
     if(k%2===1)assert.ok(joint.distanceTo(next)<.00001)
    }
   }
  }
  details.update(camera,{...on,houses:false})
  assert.equal(geo.drawRange.count,0)
 }
})

test('The gutter has an open trough, a closed rear lip and a separate soffit',()=>{
 for(const reverse of [false,true]){
  const pts=[[0,0],[18,0],[18,8],[0,8]].map(p=>new T.Vector2(...p))
  if(reverse)pts.reverse()
  const scene=new T.Scene(),details=roofDetails(scene,false)
  const camera=new T.PerspectiveCamera(55,1,.1,500)
  const palette=[0,0,new T.Color('#a39991'),new T.Color('#77422f')]
  roofscape(pts,T.ShapeUtils.triangulateShape(pts,[]),3,'private',2,()=>{},
   (a,b,h,hips,corners)=>details.add(a,b,19+h,'private',3,palette,hips,h,corners))
  camera.position.set(9,38,42)
  camera.lookAt(9,19,4)
  details.update(camera,{houses:true,private:true,real:true})
  const geo=scene.children[2].geometry
  const p=geo.attributes.position
  assert.equal(geo.drawRange.count,2*11*6)
  for(const start of [0,44]){
   const z=p.getZ(start),sign=z===0?-1:1
   const vertices=[]
   for(let i=0;i<11;i++){
    const k=start+i*4
    vertices.push(new T.Vector2(sign*(p.getZ(k)-z),p.getY(k)-19))
   }
   vertices.push(new T.Vector2(sign*(p.getZ(start+42)-z),p.getY(start+42)-19))
   // The drip edge meets the two sides of the fascia at one joint.
   assert.ok(vertices[1].distanceTo(vertices[9])<.00001)
   assert.ok(Math.abs(vertices[9].x-vertices[10].x)<.00001)
   assert.ok(vertices[10].y<vertices[9].y&&vertices[10].y===vertices[11].y)
   // A vertical section through the trough meets only the two metal
   // skins, with the inner surface above the outer one throughout.
   for(const x of [.265,.28,.31,.34,.37,.385]){
    const hits=[]
    for(let i=0;i<vertices.length-1;i++){
     const a=vertices[i],b=vertices[i+1]
     if((a.x<x)===(b.x<x))continue
     hits.push(a.y+(b.y-a.y)*(x-a.x)/(b.x-a.x))
    }
    assert.equal(hits.length,2)
    assert.ok(hits[0]>hits[1]+.01)
   }
  }
 }
})

test('Dormers face downhill, intersect the roof and stay below its ridge',()=>{
 for(const id of [1,5,9,21])for(const reverse of [false,true]){
  const pts=[[0,0],[19,1],[20,15],[1,14]].map(p=>new T.Vector2(...p))
  if(reverse)pts.reverse()
  const scene=new T.Scene(),details=roofDetails(scene,true)
  const palette=[0,0,new T.Color('#a39991'),new T.Color('#77422f')]
  const camera=new T.PerspectiveCamera(55,1,.1,500)
  const base=11,vertices=[]
  let ridge
  roofscape(pts,T.ShapeUtils.triangulateShape(pts,[]),id,'private',2,(p,h)=>vertices.push(new T.Vector3(p.x,base+h,p.y)),
   (a,b,h,hips,corners)=>{
    ridge=base+h
    details.add(a,b,ridge,'private',id,palette,hips,h,corners)
   })
  camera.position.set(11,27,37)
  camera.lookAt(11,base,6)
  const on={houses:true,private:true}
  details.update(camera,on)
  const windows=scene.children[3]
  assert.equal(windows.count,1)
  const matrix=new T.Matrix4()
  windows.getMatrixAt(0,matrix)
  const origin=new T.Vector3().setFromMatrixPosition(matrix)
  const down=new T.Vector3(0,0,1).transformDirection(matrix)
  const surface=new T.Triangle()
  let contact=false
  for(let i=0;i<vertices.length;i+=3){
   surface.set(vertices[i],vertices[i+1],vertices[i+2])
   if(surface.closestPointToPoint(origin,new T.Vector3()).distanceTo(origin)<.0001){
    const n=surface.getNormal(new T.Vector3())
    assert.ok(n.dot(down)*Math.sign(n.y)>0)
    contact=true
   }
  }
  assert.ok(contact)
  const {position}=windows.geometry.attributes
  assert.ok(position.count<=31*3)
  const ray=new T.Ray(new T.Vector3(),new T.Vector3(0,-1,0))
  let lipCorners=0
  for(let i=0;i<position.count;i++){
   const p=new T.Vector3().fromBufferAttribute(position,i).applyMatrix4(matrix)
   assert.ok(p.y<=ridge&&p.y>=base)
   assert.ok(p.x>1&&p.x<19&&p.z>1&&p.z<14)
   // All corners of the projecting sill must lie above the actual roof.
   if(position.getZ(i)<.68||position.getY(i)<-.2||position.getY(i)>-.06)continue
   ray.origin.copy(p)
   ray.origin.y=ridge+1
   const hits=[]
   for(let j=0;j<vertices.length;j+=3){
    const hit=ray.intersectTriangle(vertices[j],vertices[j+1],vertices[j+2],false,new T.Vector3())
    if(hit)hits.push(hit.y)
   }
   assert.ok(hits.length&&Math.max(...hits)<p.y)
   lipCorners++
  }
  assert.ok(lipCorners>=6)
  details.update(camera,{...on,private:false})
  assert.equal(windows.count,0)
 }
})

test('Both dormer eaves follow the gable and face outwards',()=>{
 const scene=new T.Scene()
 roofDetails(scene,true)
 const {position,normal}=scene.children[3].geometry.attributes
 const panels=[]
 for(let i=0;i<position.count;i+=3){
  const vertices=[0,1,2].map(k=>new T.Vector3().fromBufferAttribute(position,i+k))
  const n=new T.Vector3().fromBufferAttribute(normal,i)
  if(vertices.every(v=>v.y>.4&&v.y<.95))panels.push({vertices,n})
 }
 for(const side of [-1,1]){
  const slopes=panels.filter(({vertices})=>vertices.some(v=>v.x*side>.77)&&vertices.some(v=>v.z<0))
  assert.equal(slopes.length,2)
  for(const {n,vertices} of slopes){
   assert.ok(n.y>0&&n.x*side>0)
   for(const v of vertices)assert.ok(Math.abs(v.y-(.94-.43*Math.abs(v.x)/.68))<.00001)
  }
  const fascia=panels.filter(({vertices})=>vertices.some(v=>v.x*side>.77)&&vertices.every(v=>v.z>.79))
  assert.equal(fascia.length,2)
  for(const {n,vertices} of fascia){
   assert.ok(n.z>.99)
   for(const v of vertices){
    const y=.91-.43*Math.abs(v.x)/.68
    assert.ok(Math.abs(v.y-y)<.00001||Math.abs(v.y-y-.03)<.00001)
   }
  }
 }
})

test('Chimney aprons meet both pitches and their hoods cover a clear flue',()=>{
 for(const id of [3,9,21])for(const reverse of [false,true]){
  const pts=[[0,0],[19,1],[20,15],[1,14]].map(p=>new T.Vector2(...p))
  if(reverse)pts.reverse()
  const scene=new T.Scene(),details=roofDetails(scene,true)
  const palette=[0,0,new T.Color('#a39991'),new T.Color('#77422f')]
  const camera=new T.PerspectiveCamera(55,1,.1,500)
  const roof=[]
  let ridge
  roofscape(pts,T.ShapeUtils.triangulateShape(pts,[]),id,'private',2,
   (p,h)=>roof.push(new T.Vector3(p.x,11+h,p.y)),(a,b,h,hips,corners)=>{
    ridge=11+h
    details.add(a,b,ridge,'private',id,palette,hips,h,corners)
   })
  camera.position.set(11,27,37)
  camera.lookAt(11,11,6)
  details.update(camera,{houses:true,private:true})
  const [caps,vents]=scene.children
  assert.equal(vents.count,1)
  const matrix=new T.Matrix4()
  vents.getMatrixAt(0,matrix)
  const {position,normal}=vents.geometry.attributes
  assert.ok(position.count<=60*3)
  assert.ok(caps.geometry.attributes.position.count<=24*3)
  const point=new T.Vector3()
  const ray=new T.Ray(new T.Vector3(),new T.Vector3(0,-1,0))
  for(let i=0;i<position.count;i++){
   assert.ok(Math.abs(point.fromBufferAttribute(normal,i).length()-1)<1e-5)
   point.fromBufferAttribute(position,i)
   if(point.y>-.3)continue
   ray.origin.copy(point.applyMatrix4(matrix))
   ray.origin.y=ridge+2
   let surface
   for(let j=0;j<roof.length;j+=3){
    const hit=ray.intersectTriangle(roof[j],roof[j+1],roof[j+2],false,new T.Vector3())
    if(hit)surface=hit.y
   }
   assert.ok(surface>point.y&&surface<ridge)
  }
  // The top is a pitched shelter, not a solid block filling the channel.
  ray.origin.set(0,2,0)
  let hits=0
  for(let i=0;i<position.count;i+=3){
   const vertices=[0,1,2].map(k=>new T.Vector3().fromBufferAttribute(position,i+k))
   if(ray.intersectTriangle(...vertices,false,point)){
    assert.ok(point.y>1.3&&point.y<=1.41)
    hits++
   }
  }
  assert.ok(hits>0)
 }
})

test('Chimney faces are visible from outside and the hood is seated on four brackets',()=>{
 const scene=new T.Scene()
 roofDetails(scene,true)
 const {position}=scene.children[1].geometry.attributes
 const faces=[]
 for(let i=0;i<position.count;i+=3){
  faces.push([0,1,2].map(k=>new T.Vector3().fromBufferAttribute(position,i+k)))
 }
 const ray=new T.Ray(),point=new T.Vector3()
 for(const axis of ['x','z'])for(const sign of [-1,1]){
  ray.origin.set(0,.4,0)
  ray.origin[axis]=sign
  ray.direction.set(0,0,0)
  ray.direction[axis]=-sign
  const expected=axis==='x'?.275:.295
  assert.ok(faces.some(face=>ray.intersectTriangle(...face,true,point)&&
   Math.abs(point[axis]-sign*expected)<1e-5))
 }
 const brackets=faces.filter(face=>face.every(p=>p.y>1.12)&&face.some(p=>p.y<1.2)&&face.some(p=>p.y>1.2))
 assert.equal(brackets.length,8)
 for(const face of brackets){
  const [a,b,c]=face
  assert.ok(new T.Triangle(a,b,c).getNormal(point).z*a.z>0)
  for(const p of face){
   assert.ok(Math.abs(p.x)>.23&&Math.abs(p.x)<.34&&Math.abs(p.z)>.25&&Math.abs(p.z)<.36)
   if(p.y>1.2){
    const hood=1.4-.08*Math.max(Math.abs(p.x)/.34,Math.abs(p.z)/.36)
    assert.ok(Math.abs(p.y-hood)<1e-5)
   }
  }
 }
})
