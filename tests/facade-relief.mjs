import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from '../docs/three.module.min.js'
import {entrancePaths} from '../docs/entrance-paths.js'
import {facadeRelief,hillsideGrade} from '../docs/facade-relief.js'

test('Street details follow the window grid on both footprint windings',()=>{
 const camera=new T.PerspectiveCamera(55,1,.1,5000)
 const on={houses:true,private:true,apart:true,public:true,other:true,hotel:true,spa:true}
 for(const reverse of [true,false]){
  const scene=new T.Scene(),detail=facadeRelief(scene)
  const points=[[0,0],[12,0],[12,10],[0,10]].map(([x,z])=>new T.Vector2(x,z))
  if(reverse)points.reverse()
  for(let j=0;j<4;j++)detail.add(0,'private',points,j,0,8,2,3)
  camera.position.set(6,4,20)
  camera.lookAt(6,4,5)
  detail.update(camera,on)
  const [frames,eaves,bases,drains]=scene.children
  assert.equal(frames.count,6)
  assert.equal(eaves.count,1)
  assert.equal(bases.count,1)
  assert.equal(drains.count,1)
  const matrix=new T.Matrix4(),centres=[]
  for(let i=0;i<frames.count;i++){
   frames.getMatrixAt(i,matrix)
   assert.ok(matrix.determinant()>0)
   assert.ok(matrix.elements[10]>0)
   centres.push(matrix.elements.slice(12,15).join())
  }
  assert.deepEqual(centres.sort(),['2,2,10','2,6,10','6,2,10','6,6,10','10,2,10','10,6,10'].sort())
  eaves.getMatrixAt(0,matrix)
  assert.deepEqual(matrix.elements.slice(12,15),[6,8,10])
  bases.getMatrixAt(0,matrix)
  assert.deepEqual(matrix.elements.slice(12,15),[6,0,10])
  drains.getMatrixAt(0,matrix)
  assert.ok(Math.abs(matrix.elements[12]-.23)<.001)
  assert.equal(matrix.elements[5],8)
  assert.ok(matrix.elements[10]>0)
  detail.update(camera,{...on,private:false})
  assert.ok(scene.children.every(mesh=>mesh.count===0))
  camera.position.z=115
  detail.update(camera,on)
  assert.equal(frames.count,6)
  assert.equal(bases.count+drains.count,0)
  camera.position.z=500
  detail.update(camera,on)
  assert.ok(scene.children.every(mesh=>mesh.count===0))
 }
})

test('Close detail stays within the mobile budget and leaves narrow window bays clear',()=>{
 const scene=new T.Scene(),detail=facadeRelief(scene,true)
 const camera=new T.PerspectiveCamera(55,1,.1,5000)
 const on={houses:true,private:true}
 const points=[[0,0],[6,0],[6,4],[0,4]].map(([x,z])=>new T.Vector2(x,z))
 camera.position.set(3,3,22)
 camera.lookAt(3,3,4)
 detail.add(0,'private',points,2,0,6,2,3)
 detail.update(camera,on)
 const [frames,,bases,drains]=scene.children
 assert.equal(frames.count,6)
 assert.equal(bases.count,1)
 assert.equal(drains.count,0)
 for(let i=1;i<=40;i++)detail.add(i,'private',points,2,0,6,2,2)
 camera.position.z++
 detail.update(camera,on)
 assert.equal(bases.count,36)
 assert.equal(drains.count,35)
 assert.ok(scene.children.every(mesh=>mesh.count<=mesh.instanceMatrix.count))
})

test('Plinths follow a change of grade while the drains stay vertical and reach the surface',()=>{
 const scene=new T.Scene()
 const ground=(x,z)=>-.5+Math.abs(x-6)*.1+(z-10)*.1
 const detail=facadeRelief(scene,false,ground)
 const camera=new T.PerspectiveCamera(55,1,.1,5000)
 const points=[[0,0],[12,0],[12,10],[0,10]].map(([x,z])=>new T.Vector2(x,z))
 detail.add(0,'private',points,2,0,8,2,3)
 camera.position.set(6,4,20)
 camera.lookAt(6,4,5)
 detail.update(camera,{houses:true,private:true})
 const [frames,,bases,drains]=scene.children
 assert.equal(frames.count,6)
 assert.equal(bases.count,2)
 const m=new T.Matrix4()
 for(let i=0;i<bases.count;i++){
  bases.getMatrixAt(i,m)
  for(const edge of [-.5,.5]){
   const p=new T.Vector3(edge,0,.08).applyMatrix4(m)
   assert.ok(Math.abs(p.y-ground(p.x,p.z))<.001)
  }
 }
 drains.getMatrixAt(0,m)
 assert.ok(Math.abs(m.elements[13]-ground(.23,10.15))<.001)
 assert.ok(Math.abs(m.elements[13]+m.elements[5]-8)<.001)
 assert.equal(m.elements[1],0)
})

test('Downpipes meet the cornice, attach to the wall and clear custom upper bays',()=>{
 for(const [height,custom] of [[3,false],[15,false],[15,true]]){
  const camera=new T.PerspectiveCamera(65,1,.1,500)
  const points=[[0,0],[12,0],[12,10],[0,10]].map(p=>new T.Vector2(...p))
  camera.position.set(6,height/2,25)
  camera.lookAt(6,height/2,10)
  const scene=new T.Scene(),detail=facadeRelief(scene)
  detail.add(0,'apart',points,2,0,height,height/3,4)
  if(custom){
   const fixture=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial(),1)
   fixture.userData.staticCity=true
   fixture.setMatrixAt(0,new T.Matrix4().makeScale(1,1,1).setPosition(.5,height-1,10.5))
   scene.add(fixture)
  }
  detail.reserveFronts()
  detail.update(camera,{houses:true,apart:true})
  const [,eaves,,drains]=scene.children
  assert.equal(drains.count,custom?0:1)
  if(custom)continue
  assert.ok(drains.geometry.index.count/3<=60)
  const bounds=mesh=>{
   const matrix=new T.Matrix4()
   mesh.getMatrixAt(0,matrix)
   return new T.Box3().setFromBufferAttribute(mesh.geometry.attributes.position).applyMatrix4(matrix)
  }
  const pipe=bounds(drains),cornice=bounds(eaves)
  assert.ok(Math.abs(pipe.max.y-cornice.max.y)<.001)
  assert.ok(pipe.max.z<=cornice.max.z)
  const anchors=new Set(),vertices=drains.geometry.attributes.position
  for(let i=0;i<vertices.count;i++){
   if(Math.abs(vertices.getZ(i))<.001)anchors.add(Math.round(vertices.getY(i)*4))
  }
  assert.deepEqual([...anchors],[1,2,3])
 }
})

test('No foundation or downpipe projects into a road or under a passage',()=>{
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(55,1,.1,5000)
 const points=[[0,0],[12,0],[12,10],[0,10]].map(([x,z])=>new T.Vector2(x,z))
 const detail=facadeRelief(scene,false,()=>0,(x,z)=>x>2&&x<4&&z>10.08)
 for(const id of [0,1655,3572])detail.add(id,'private',points,2,0,8,2,3)
 detail.add(2684,'private',[...points,points[0],points[2],points[3]],5,0,8,2,3)
 camera.position.set(6,4,20)
 camera.lookAt(6,4,5)
 detail.update(camera,{houses:true,private:true})
 assert.deepEqual(scene.children.map(mesh=>mesh.count),[6,1,0,0,0,0,0,0,0,0,0])
})

test('Only unoccupied apartment fronts receive projecting balconies above street level',()=>{
 const camera=new T.PerspectiveCamera(65,1,.1,500)
 camera.position.set(12,9,50)
 camera.lookAt(12,8,10)
 const points=[[0,0],[24,0],[24,10],[0,10]].map(p=>new T.Vector2(...p))
 const on={houses:true,apart:true}
 for(const occupied of [true,false]){
  const scene=new T.Scene(),detail=facadeRelief(scene)
  detail.add(0,'apart',points,2,0,16,5,7)
  if(occupied){
   const panel=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial(),1)
   panel.userData.staticCity=true
   panel.setMatrixAt(0,new T.Matrix4().makeScale(4,2,1.3).setPosition(12,7,10.7))
   scene.add(panel)
  }
  detail.reserveFronts()
  detail.update(camera,on)
  const balconies=scene.children[4]
  assert.equal(balconies.count,occupied?0:8)
  if(occupied){
   assert.equal(scene.children[5].count+scene.children[6].count,0)
   assert.equal(scene.children[0].count,34)
  }
  const transform=new T.Matrix4()
  for(let i=0;i<balconies.count;i++){
   balconies.getMatrixAt(i,transform)
   assert.ok(transform.elements[13]>=3.2)
   assert.ok(transform.elements[10]>0)
  }
  detail.update(camera,{...on,apart:false})
  assert.equal(balconies.count,0)
 }
})

test('The supports, guard and glazing reach the wall on both sides of each loggia',()=>{
 for(const reverse of [true,false]){
  const scene=new T.Scene(),detail=facadeRelief(scene)
  const camera=new T.PerspectiveCamera(65,1,.1,500)
  const points=[[0,0],[24,0],[24,10],[0,10]].map(p=>new T.Vector2(...p))
  if(reverse)points.reverse()
  detail.add(0,'apart',points,reverse?0:2,0,16,5,7)
  camera.position.set(12,9,32)
  camera.lookAt(12,8,10)
  detail.update(camera,{houses:true,apart:true})
  const [,,,,balconies,,glass]=scene.children
  const matrix=new T.Matrix4()
  glass.getMatrixAt(0,matrix)
  const x=matrix.elements[12],floor=matrix.elements[13]-.96
  for(const side of [-1,1]){
   // Probe just outside the wall, then at the slab end of the bracket.
   for(const [mesh,height,depth] of [[balconies,-.32,.001],[balconies,-.14,.49],
    [balconies,.5,.001],[balconies,1.2,.001],[balconies,1.46,.001],[glass,2,.001]]){
    const ray=new T.Raycaster(new T.Vector3(x+side*1.7,floor+height,10+depth),
     new T.Vector3(-side,0,0),0,1)
    assert.ok(ray.intersectObject(mesh).length>0,'Missing support at '+height+' m')
   }
  }
 }
})

test('Glazing clears the guard posts and the side head rails tie into the wall',()=>{
 const scene=new T.Scene()
 facadeRelief(scene)
 const [,,,,guard,,glass]=scene.children
 const panel=new T.Mesh(glass.geometry,glass.material)
 const rail=new T.Mesh(guard.geometry,guard.material)
 const hit=(mesh,origin,direction)=>new T.Raycaster(
  new T.Vector3(...origin),new T.Vector3(...direction)
 ).intersectObject(mesh)[0]
 // At a quarter of the frame height the window runs past the guard.
 const y=.24
 for(const side of [-1,1]){
  const front=[side*.1,y,2],toward=[0,0,-1]
  assert.ok(hit(panel,front,toward).point.z>hit(rail,front,toward).point.z)
  const outside=[side, y,.5],inward=[-side,0,0]
  assert.ok(hit(panel,outside,inward).distance<hit(rail,outside,inward).distance)
  for(const z of [.001,.55,1.09]){
   const top=hit(panel,[side, .99,z],inward)
   assert.ok(top&&side*top.point.x>.425)
  }
 }
})

test('Tilted sashes hinge on the sill and stay inside the right half of the window',()=>{
 const scene=new T.Scene()
 facadeRelief(scene)
 const {geometry}=scene.children[5]
 const {position}=geometry.attributes
 assert.equal(geometry.index.count/3,32)
 const hinges=new Set()
 let nearestTop=Infinity
 for(let i=0;i<position.count;i++){
  const x=position.getX(i),y=position.getY(i),z=position.getZ(i)
  assert.ok(x>1/64&&x<15/64)
  assert.ok(y>-.1875&&y<.28125)
  assert.ok(z>=-1e-6)
  if(z<1e-6){
   assert.ok(y<-.16)
   hinges.add(x<8/64?'mullion':'jamb')
  }
  if(y>.2)nearestTop=Math.min(nearestTop,z)
 }
 assert.equal(hinges.size,2)
 assert.ok(nearestTop>.2)
})

test('Tilting sashes and glazed sections stay within existing bay and floor clearances',()=>{
 for(const compact of [false,true]){
  const scene=new T.Scene(),detail=facadeRelief(scene,compact)
  const camera=new T.PerspectiveCamera(65,1,.1,500)
  const points=[[0,0],[24,0],[24,10],[0,10]].map(p=>new T.Vector2(...p))
  const on={houses:true,apart:true}
  detail.add(0,'apart',points,2,0,16,5,7)
  detail.reserveFronts()
  camera.position.set(12,9,32)
  camera.lookAt(12,8,10)
  detail.update(camera,on)
  const [,,,,balconies,sashes,glass]=scene.children
  assert.ok(sashes.count>0&&glass.count>0&&glass.count<balconies.count)
  const m=new T.Matrix4(),point=new T.Vector3()
  for(const mesh of [sashes,glass]){
   mesh.getMatrixAt(0,m)
   const p=mesh.geometry.attributes.position
   for(let i=0;i<p.count;i++){
    point.fromBufferAttribute(p,i).applyMatrix4(m)
    assert.ok(point.z>=10&&point.z<11.16)
    assert.ok(point.y>3.2&&point.y<16)
    assert.ok(Math.abs(point.x-m.elements[12])<24/14)
   }
  }
  const sum=scene.children.reduce((n,mesh)=>n+mesh.instanceMatrix.count*mesh.geometry.index.count/3,0)
  assert.ok(sum<=(compact?41472:124856))
  camera.position.z=126
  detail.update(camera,on)
  assert.equal(sashes.count+glass.count,0)
 }
})

test('An entrance moves to the usable face when the street side is too steep',()=>{
 for(const reverse of [true,false]){
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(65,1,.1,500)
  const ground=(x,z)=>z<0?-.8:-.1+.02*(z-10)
  const detail=facadeRelief(scene,false,ground,(x,z)=>z< -3)
  const points=[[0,0],[24,0],[24,10],[0,10]].map(p=>new T.Vector2(...p))
  if(reverse)points.reverse()
  for(let i=0;i<4;i++)detail.add(0,'apart',points,i,0,16,5,i%2?3:7)
  detail.reserveFronts()
  camera.position.set(12,6,32)
  camera.lookAt(12,6,10)
  const on={houses:true,apart:true}
  detail.update(camera,on)
  const [frames,,,,balconies,,,doors,stairs]=scene.children
  assert.equal(doors.count,1)
  assert.equal(stairs.count,1)
  assert.equal(frames.count,34)
  const matrix=new T.Matrix4()
  doors.getMatrixAt(0,matrix)
  const [x,y,z]=matrix.elements.slice(12,15)
  assert.equal(x,12)
  assert.equal(z,10)
  assert.equal(matrix.elements[10],1)
  const vertices=doors.geometry.attributes.position
  for(let i=0;i<vertices.count;i++){
   const p=new T.Vector3().fromBufferAttribute(vertices,i).applyMatrix4(matrix)
   assert.ok(p.y<3.2&&p.z>=10&&p.z<11.2&&Math.abs(p.x-12)<1.17)
  }
  stairs.getMatrixAt(0,matrix)
  assert.ok(Math.abs(y-matrix.elements[5]-ground(x,z+.1))<.001)
  assert.ok(y-matrix.elements[5]/2>ground(x,z+1.36))
  for(const mesh of [frames,balconies])for(let i=0;i<mesh.count;i++){
   mesh.getMatrixAt(i,matrix)
   if(matrix.elements[12]===x)assert.ok(matrix.elements[13]>3.2)
  }
  camera.position.z=-22
  camera.lookAt(12,6,0)
  detail.update(camera,on)
  assert.equal(doors.count+stairs.count,0)
  assert.equal(frames.count,35)
 }
})

test('Canopy rails meet both ends of the roof and the treads split the landing rise equally',()=>{
 for(const reverse of [false,true])for(const level of [0,-.21]){
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(65,1,.1,500)
  const detail=facadeRelief(scene,false,()=>level)
  const points=[[0,0],[24,0],[24,10],[0,10]].map(p=>new T.Vector2(...p))
  if(reverse)points.reverse()
  detail.add(0,'apart',points,reverse?0:2,0,16,5,7)
  detail.reserveFronts()
  camera.position.set(12,6,32)
  camera.lookAt(12,6,10)
  detail.update(camera,{houses:true,apart:true})
  const [,,,,,,,doors,stairs]=scene.children
  assert.equal(doors.count,1)
  assert.equal(stairs.count,1)
  const p=doors.geometry.attributes.position
  const door=new T.Matrix4()
  doors.getMatrixAt(0,door)
  const y=door.elements[13]
  // A side view through the grip sees the empty slot between the fixings.
  const hit=(x,height,depth,side)=>new T.Raycaster(
   new T.Vector3(12+x,y+height,10+depth),new T.Vector3(-side,0,0),0,.18
  ).intersectObject(doors).length>0
  for(const height of [.89,1.17])assert.ok(hit(.3,height,.24,1))
  assert.ok(!hit(.3,1.03,.24,1))
  assert.ok(hit(.3,1.03,.28,1))
  // Check the brace at the jamb, in the open span and where it meets the rail.
  for(const side of [-1,1]){
   assert.ok(hit(side*1.04,1.89,.2,side))
   assert.ok(hit(side*1.04,2.02,.5,side))
   assert.ok(hit(side*1.04,2.21,.995,side))
   assert.ok(!hit(side*1.04,1.89,.5,side))
  }
  for(const side of [-1,1])for(const z of [0,1.14]){
   let railTop=-Infinity,underside=Infinity
   for(let i=0;i<p.count;i++){
    if(Math.abs(p.getZ(i)-z)>.001)continue
    const x=side*p.getX(i),y=p.getY(i)
    if(Math.abs(x-.91)<.04)railTop=Math.max(railTop,y)
    if(x>1.15&&y>2.25)underside=Math.min(underside,y)
   }
   assert.ok(railTop>=underside&&railTop-underside<.01)
  }
  const m=new T.Matrix4()
  stairs.getMatrixAt(0,m)
  const step=stairs.geometry.attributes.position
  let tread=-Infinity,landing=-Infinity
  for(let i=0;i<step.count;i++){
   const p=new T.Vector3().fromBufferAttribute(step,i).applyMatrix4(m)
   if(p.z>11.35)tread=Math.max(tread,p.y)
   if(p.z<11.05)landing=Math.max(landing,p.y)
  }
  assert.ok(Math.abs(landing-m.elements[13])<.001)
  assert.ok(Math.abs(landing-tread-(tread-level))<.001)
 }
})

test('Entrances wait for the road index and avoid the outer step, steep slopes and existing doorways',()=>{
 const camera=new T.PerspectiveCamera(65,1,.1,500)
 camera.position.set(12,6,32)
 camera.lookAt(12,6,10)
 const points=[[0,0],[24,0],[24,10],[0,10]].map(p=>new T.Vector2(...p))
 const on={houses:true,apart:true}
 for(const reason of ['road','slope','buried','existing','clear']){
  const scene=new T.Scene()
  let ready=false
  const detail=facadeRelief(scene,false,(x,z)=>reason==='slope'?(x-12)*.2:
   reason==='buried'&&z>11.2?.16:0,
   (x,z)=>ready?reason==='road'&&x>13&&z>11.2:undefined)
  detail.add(0,'apart',points,2,0,16,5,7)
  if(reason==='existing'){
   const panel=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial(),1)
   panel.userData.staticCity=true
   panel.setMatrixAt(0,new T.Matrix4().makeScale(2,2,.32).setPosition(12,1,10.16))
   scene.add(panel)
  }
  detail.reserveFronts()
  detail.update(camera,on)
  const [frames,,bases,,,,,doors,stairs]=scene.children
  assert.equal(doors.count+stairs.count,0)
  ready=true
  detail.update(camera,on)
  const count=reason==='clear'?1:0
  assert.equal(doors.count,count)
  assert.equal(stairs.count,count)
  assert.equal(frames.count,reason==='existing'?34:35-count)
  if(reason==='existing'){
   const m=new T.Matrix4()
   for(let i=0;i<bases.count;i++){
    bases.getMatrixAt(i,m)
    assert.ok(Math.abs(m.elements[12]-12)-Math.abs(m.elements[0])*.5>=1)
   }
   for(let i=0;i<frames.count;i++){
    frames.getMatrixAt(i,m)
    assert.ok(m.elements[12]!==12||m.elements[13]>2)
   }
  }
  assert.ok(bases.count>=1)
 }
})

test('Splayed reveals, drip edges and balcony brackets share the existing geometry budget',()=>{
 for(const compact of [true,false]){
  const scene=new T.Scene()
  facadeRelief(scene,compact)
  const [frames,,,,balconies]=scene.children
  for(const [mesh,limit] of [[frames,72],[balconies,150]]){
   assert.ok(mesh.geometry.index.count/3<=limit)
   const {position,normal}=mesh.geometry.attributes
   const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),n=new T.Vector3()
   for(let i=0;i<position.count;i+=4){
    a.fromBufferAttribute(position,i)
    b.fromBufferAttribute(position,i+2).sub(a)
    c.fromBufferAttribute(position,i+1).sub(a)
    n.fromBufferAttribute(normal,i)
    assert.ok(b.cross(c).normalize().dot(n)>.999)
   }
  }
  const p=frames.geometry.attributes.position
  let flange=false
  for(let i=0;i<p.count;i++){
   if(p.getY(i)<-.238&&p.getZ(i)>.15&&p.getZ(i)<.175)flange=true
  }
  assert.ok(flange)
  for(const side of [-1,1]){
   const widths=[0,.132].map(z=>{
    let inner=Infinity
    for(let i=0;i<p.count;i++){
     const x=side*p.getX(i)
     if(x>.2&&p.getY(i)>.2&&p.getY(i)<.32&&Math.abs(p.getZ(i)-z)<.001)inner=Math.min(inner,x)
    }
    return inner
   })
   assert.deepEqual(widths,[15/64,17/64])
  }
  const q=balconies.geometry.attributes.position
  const brackets=new Set()
  for(let i=0;i<q.count;i++)if(q.getY(i)<-.26&&q.getZ(i)<.03)brackets.add(Math.sign(q.getX(i)))
  assert.deepEqual([...brackets].sort(),[-1,1])
 }
})

test('An uphill plinth ends at the first sill clearance without becoming horizontal',()=>{
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(65,1,.1,500)
 const ground=x=>-.4+x*.1
 const detail=facadeRelief(scene,false,ground)
 const points=[[0,0],[12,0],[12,10],[0,10]].map(p=>new T.Vector2(...p))
 detail.add(0,'private',points,2,0,8,2,3)
 camera.position.set(6,4,20)
 camera.lookAt(6,4,5)
 detail.update(camera,{houses:true,private:true})
 const bases=scene.children[2],matrix=new T.Matrix4()
 assert.equal(bases.count,1)
 bases.getMatrixAt(0,matrix)
 const a=new T.Vector3(-.5,0,.08).applyMatrix4(matrix)
 const b=new T.Vector3(.5,0,.08).applyMatrix4(matrix)
 assert.ok(Math.abs(a.x)<.0001)
 assert.ok(Math.abs(b.x-7.4)<.0001)
 for(const point of [a,b])assert.ok(Math.abs(point.y-ground(point.x))<.0001)
})

test('Basement openings only occupy exposed wall above a clear, continuous grade',()=>{
 for(const reverse of [true,false])for(const obstruction of ['none','road','slope','custom']){
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(65,1,.1,500)
  const points=[[0,0],[24,0],[24,10],[0,10]].map(p=>new T.Vector2(...p))
  if(reverse)points.reverse()
  const ground=(x,z)=>obstruction==='slope'&&z>10.1?-.8:-1.44+.05*x
  const detail=facadeRelief(scene,false,ground,(x,z)=>obstruction==='road'&&z>10.11)
  detail.add(0,'apart',points,reverse?0:2,0,16,5,7)
  if(obstruction==='custom'){
   const panel=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial(),1)
   panel.userData.staticCity=true
   panel.setMatrixAt(0,new T.Matrix4().makeScale(3,2,.4).setPosition(2,1,10.2))
   scene.add(panel)
  }
  detail.reserveFronts()
  camera.position.set(12,6,32)
  camera.lookAt(12,6,10)
  const on={houses:true,apart:true}
  detail.update(camera,on)
  const windows=scene.children[9]
  assert.equal(windows.count,obstruction==='none'?2:0)
  const m=new T.Matrix4(),vertices=windows.geometry.attributes.position
  for(let i=0;i<windows.count;i++){
   windows.getMatrixAt(i,m)
   for(let j=0;j<vertices.count;j++){
    const p=new T.Vector3().fromBufferAttribute(vertices,j).applyMatrix4(m)
    assert.ok(p.y<0&&p.y>ground(p.x,p.z)+.25)
    assert.ok(p.z>=10&&p.z<10.15)
   }
  }
  camera.position.z=127
  detail.update(camera,on)
  assert.equal(windows.count,0)
  detail.update(camera,{...on,apart:false})
  assert.equal(windows.count,0)
 }
})

test('Residential floors clear a crest between corners and the foundation reaches the downhill edge',()=>{
 const points=[[0,0],[12,0],[12,9],[0,9]].map(([x,z])=>new T.Vector2(x,z))
 const ground=(x,z)=>3-Math.abs(x-6)*.5-z/9
 for(const outline of [points,points.slice().reverse()]){
  const grade=hillsideGrade(outline,0,12,ground)
  assert.equal(grade.base,3.05)
  assert.ok(grade.low< -1)
 }
 assert.equal(hillsideGrade(points,0,12,()=>.2).base,0)
 assert.equal(hillsideGrade(points,0,3,ground).base,0)
 assert.deepEqual(hillsideGrade(points,0,3.7,()=>31),{base:0,low:Infinity})
 assert.deepEqual(hillsideGrade(points,0,3.7,()=>NaN),{base:0,low:Infinity})
})

test('The drip edge sits level above the sloping base and leaves the pipe clear',()=>{
 for(const reverse of [false,true])for(const depth of [2,.35]){
  const points=[[0,0],[12,0],[12,10],[0,10]].map(p=>new T.Vector2(...p))
  if(reverse)points.reverse()
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(65,1,.1,500)
  const detail=facadeRelief(scene,false,x=>-depth+x*.04)
  detail.add(0,'private',points,reverse?0:2,0,8,2,3)
  camera.position.set(6,4,22)
  camera.lookAt(6,4,10)
  detail.update(camera,{houses:true,private:true})
  const ledge=scene.children.at(-1)
  assert.equal(ledge.count,depth>1?1:0)
  if(!ledge.count)continue
  const m=new T.Matrix4(),p=ledge.geometry.attributes.position
  ledge.getMatrixAt(0,m)
  for(let i=0;i<p.count;i++){
   const v=new T.Vector3().fromBufferAttribute(p,i).applyMatrix4(m)
   assert.ok(v.x>.4&&v.x<12&&v.z>=10&&v.z<10.11)
   assert.ok(v.y<=.01&&v.y>-.08)
  }
  detail.update(camera,{houses:true,private:false})
  assert.equal(ledge.count,0)
 }
})

test('An entrance path meets a mapped sidewalk, follows grade and stops outside the road',()=>{
 const scene=new T.Scene(),ground=(x,z)=>.024*(z-10)
 const road=(x,z)=>z>18.15
 const detail=facadeRelief(scene,false,ground,road)
 const points=[[0,0],[24,0],[24,10],[0,10]].map(p=>new T.Vector2(...p))
 detail.add(0,'apart',points,2,0,16,5,7)
 detail.reserveFronts()
 const doors=detail.entrances()
 assert.equal(doors.length,1)
 const streets=new Map([[1,{w:5.5,name:'Street',curve:[0,21.5,24,21.5]}]])
 const path=entrancePaths(doors,[],streets,ground,road)
 const {position,normal}=path.geometry.attributes
 assert.ok(Math.abs(position.getZ(0)-11.29)<.001)
 assert.ok(position.getZ(position.count-1)>17.78)
 for(let i=0;i<position.count;i++){
  const x=position.getX(i),z=position.getZ(i)
  assert.ok(!road(x,z)&&normal.getY(i)>.95)
  assert.ok(Math.abs(position.getY(i)-ground(x,z)-.045)<.001)
 }
 assert.equal(entrancePaths(doors,[],streets,ground,(x,z)=>z>13&&z<15),undefined)
 assert.equal(entrancePaths(doors,[],new Map(),ground,road),undefined)
 assert.equal(entrancePaths(doors,[],streets,(x,z)=>z*.3,road),undefined)
})

test('Both edges of an oblique entrance path land on the existing pavement',()=>{
 const entry={x:0,z:0,dx:1,dz:0}
 const paths=[[2,'',[-10,6,10,12]]]
 const mesh=entrancePaths([entry],paths,new Map(),()=>0,()=>false)
 const p=mesh.geometry.attributes.position
 for(const i of [p.count-4,p.count-1]){
  const x=p.getX(i),z=p.getZ(i)
  assert.ok(Math.abs(z-9-.3*x)<Math.hypot(1,.3))
 }
 assert.ok(Math.abs(p.getZ(p.count-4)-p.getZ(p.count-1))>.35)
})
