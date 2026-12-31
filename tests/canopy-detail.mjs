import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from '../docs/three.module.min.js'
import {canopyGeometry,canopyBatches,species} from '../docs/canopy.js'
import {crownMesh} from '../docs/foliage.js'

test('Twig faces share the leaf pattern on both sides and stay outside winter wood',()=>{
 for(const kind of species){
  const geometry=canopyGeometry(kind,true)
  const {position,leafUV}=geometry.attributes
  assert.equal(leafUV.count,position.count)
  let sheets=0
  for(let i=0;i<leafUV.count;i+=3){
   if(leafUV.getY(i)===0)continue
   assert.ok(i>= (geometry.userData.woodCount??0))
   for(let j=0;j<3;j++){
    const front=i+j,back=i+5-j
    assert.equal(leafUV.getX(front),leafUV.getX(back))
    assert.equal(leafUV.getY(front),leafUV.getY(back))
    assert.ok(leafUV.getY(front)>0&&leafUV.getY(front)<1)
    assert.ok(leafUV.getY(front)>.5===['pine','fir','spruce','thuja'].includes(kind))
    assert.ok(new T.Vector3().fromBufferAttribute(position,front).equals(new T.Vector3().fromBufferAttribute(position,back)))
   }
   sheets++
   i+=3
  }
  assert.ok(sheets>0)
 }
})

test('Spruce and fir have exposed wooden boughs and needle tips without increasing the near budget',()=>{
 for(const kind of ['spruce','fir']){
  const {position,color,leafUV}=canopyGeometry(kind,true).attributes
  assert.ok(position.count<=5420*3,kind)
  let reach=0,needles=0
  const directions=new Set()
  for(let i=0;i<position.count;i++){
   const x=position.getX(i),z=position.getZ(i),radius=Math.hypot(x,z)
   if(leafUV.getY(i)>.5&&radius>.8)needles++
   if(color.getX(i)<=color.getY(i))continue
   reach=Math.max(reach,radius)
   if(radius>.45)directions.add(Math.floor(Math.atan2(z,x)*4/Math.PI))
  }
  assert.ok(reach>.75&&directions.size===8,kind)
  assert.ok(needles>0,kind)
 }
})

test('Every side spray has a needle mask, including at the middle distance',()=>{
 for(const kind of ['spruce','fir'])for(const near of [true,false]){
  const {position,leafUV,color}=canopyGeometry(kind,near).attributes
  const elevations=new Set()
  let sprays=0,plain=0
  for(let i=0;i<position.count;i+=3){
   if(color.getY(i)<=color.getX(i))continue
   if(leafUV.getY(i)===0){
    plain++
    assert.ok(position.getY(i)>.87,kind)
    continue
   }
   if(leafUV.getX(i)!==0||leafUV.getX(i+1)!==0)continue
   assert.ok(leafUV.getY(i)>.5&&leafUV.getY(i+1)>.5&&leafUV.getY(i+2)>.5)
   assert.equal(leafUV.getX(i+2),1)
   elevations.add(Math.round(position.getY(i+2)*1000))
   sprays++
  }
  assert.equal(plain,20,kind)
  assert.ok(sprays>=(near?1400:100),kind)
  assert.ok(elevations.size>(near?160:18),kind)
 }
})

test('Spruce and fir keep the same needle tips and trunk attachments at both distances',()=>{
 for(const kind of ['spruce','fir']){
  const {position:close,leafUV:full}=canopyGeometry(kind,true).attributes
  const {position:middle,leafUV:thin}=canopyGeometry(kind,false).attributes
  const tips=new Set()
  const point=(p,i)=>[p.getX(i),p.getY(i),p.getZ(i)].join()
  for(let i=0;i<close.count;i++)if(full.getX(i)===1)tips.add(point(close,i))
  const retained=new Set()
  for(let i=0;i<middle.count;i+=6){
   if(thin.getY(i)===0)continue
   const tip=point(middle,i+2)
   assert.ok(tips.has(tip),kind)
   retained.add(tip)
   // The base of each spray straddles the trunk centre.
   const a=new T.Vector3().fromBufferAttribute(middle,i)
   const b=new T.Vector3().fromBufferAttribute(middle,i+1)
   assert.ok(Math.hypot(a.x+b.x,a.z+b.z)<.00001,kind)
  }
  assert.equal(retained.size,25,kind)
 }
})

test('Pine needles retain their branch tips between LODs and leave the lower trunk clear',()=>{
 const tips=detailed=>{
  const {position,leafUV,color}=canopyGeometry('pine',detailed).attributes
  assert.ok(position.count<=3*(detailed?2332:258))
  const fans=new Set(),directions=new Set()
  let reach=0
  for(let i=0;i<position.count;i++){
   const x=position.getX(i),y=position.getY(i),z=position.getZ(i)
   if(color.getX(i)>color.getY(i)){
    reach=Math.max(reach,Math.hypot(x,z))
    continue
   }
   assert.ok(y>.46&&leafUV.getY(i)>.5)
   if(leafUV.getX(i)!==1)continue
   fans.add([x,y,z].join())
   if(Math.hypot(x,z)>.8)directions.add(Math.floor(Math.atan2(z,x)*4/Math.PI))
  }
  assert.ok(reach>.65)
  assert.equal(directions.size,8)
  return fans
 }
 const near=tips(true),mid=tips(false)
 assert.ok(mid.size>=20&&near.size>=mid.size*6)
 for(const point of mid)assert.ok(near.has(point))
})

test('Pines sharing a species seed retain individual orientations and the same shadow geometry across LODs',()=>{
 const batch=(g,m,n)=>{
  const mesh=new T.InstancedMesh(g,m,n)
  mesh.count=0
  return mesh
 }
 const {draw}=canopyBatches(batch,false,()=>new T.MeshLambertMaterial())
 const orientations=new Set()
 const obstacles={crown(){}}
 for(let i=0;i<12;i++){
  const models=[]
  for(const distance of [12,80,250]){
   draw((mesh,x,y,z,w,h,d,tint,angle)=>{
    models.push({mesh,angle})
    mesh.count++
   },obstacles,220+i,30,805,'pine',7,9,distance**2,true)
  }
  const [near,mid,far]=models
  orientations.add(near.angle)
  assert.equal(near.angle,mid.angle)
  assert.equal(near.angle,far.angle)
  assert.equal(near.mesh.material,mid.mesh.material)
  assert.ok(near.mesh.customDepthMaterial)
  assert.equal(near.mesh.customDepthMaterial,mid.mesh.customDepthMaterial)
  assert.ok(near.mesh.geometry.attributes.position.count<=2024*3)
 }
 assert.equal(orientations.size,12)
})

test('Winter hides the deciduous canopy and summer restores the full geometry',()=>{
 const batch=(g,m,n)=>new T.InstancedMesh(g,m,n)
 const {meshes,setWinter}=canopyBatches(batch,false,()=>new T.MeshLambertMaterial())
 const crowns=meshes.filter(m=>m.geometry.attributes.leafUV)
 setWinter(true)
 for(const {geometry:g} of crowns)assert.equal(g.drawRange.count,g.userData.woodCount??Infinity)
 setWinter(false)
 for(const {geometry:g} of crowns)assert.equal(g.drawRange.count,g.userData.woodCount?g.attributes.position.count:Infinity)
})

test('Root collars remain connected and embedded on steep ground at both tree LODs',()=>{
 for(const kind of species){
  for(const detailed of [true,false]){
   const geometry=canopyGeometry(kind,detailed)
   const {position,leafUV}=geometry.attributes
   const basal=[]
   const limit=geometry.userData.woodCount??position.count
   for(let i=0;i<limit;i++){
    const x=position.getX(i),y=position.getY(i),z=position.getZ(i)
    if(y<0){
     assert.equal(leafUV.getY(i),0)
     basal.push(y+.42*Math.hypot(x,z))
    }
   }
   assert.ok(basal.length>0&&basal.every(y=>y<0),kind)
   if(detailed){
    // The collar and the next trunk section must share actual edges,
    // not just overlapping rings whose ends can show through the bark.
    const levels=[.082,kind==='thuja'?.12:kind==='spruce'||kind==='fir'?.15:.89/8]
    for(const level of levels){
     const rim=new Map()
     const key=i=>[position.getX(i),position.getZ(i)].map(v=>Math.round(v*1e5)).join(',')
     for(let i=0;i<limit;i+=3){
      for(let j=0;j<3;j++){
       const a=i+j,b=i+(j+1)%3
       if(Math.abs(position.getY(a)-level)>.00001||Math.abs(position.getY(b)-level)>.00001)continue
       const pair=[key(a),key(b)].sort().join('|')
       rim.set(pair,(rim.get(pair)??0)+1)
      }
     }
     assert.equal(rim.size,level===.082?12:kind==='thuja'?6:8,kind)
     assert.ok([...rim.values()].every(n=>n===2),kind)
    }
   }
  }
 }
})

test('Bent boughs share their entire middle ring at each change of direction',()=>{
 for(const kind of ['spruce','fir','pine','beech','ash','birch'])for(const detailed of [true,false]){
  const {position,normal,color,leafUV}=canopyGeometry(kind,detailed).attributes
  const edges=new Map()
  const vertex=i=>[position.getX(i),position.getY(i),position.getZ(i)].map(v=>Math.round(v*1e5)).join(',')
  for(let i=0;i<position.count;i+=3){
   if(leafUV.getY(i)>0||color.getX(i)<color.getY(i))continue
   assert.ok(new T.Vector3().fromBufferAttribute(normal,i).length()>.99,kind)
   const points=[vertex(i),vertex(i+1),vertex(i+2)]
   for(let j=0;j<3;j++){
    const edge=[points[j],points[(j+1)%3]].sort().join('|')
    edges.set(edge,(edges.get(edge)??0)+1)
   }
  }
  // Only the two ends of each bough should have unpaired edges.
  const trunk=detailed?12+8:10
  const boughs=kind==='spruce'||kind==='fir'?(detailed?83*6:0):
   detailed?10*(5+4+4*(4+3)):kind==='pine'?6*6:10*6
  const leaders=kind==='pine'&&detailed?2*6:0
  const scars=kind==='birch'&&detailed?76:0
  const forks=detailed&&['birch','ash','beech'].includes(kind)?40*6:0
  assert.equal([...edges.values()].filter(count=>count===1).length,trunk+boughs+leaders+scars+forks,kind)
  assert.ok([...edges.values()].every(count=>count<=2),kind)
 }
})

test('Tree levels retain the same height and crown spread without adding triangles',()=>{
 const radius=geometry=>{
  const p=geometry.attributes.position
  let r=0
  for(let i=0;i<p.count;i++)r=Math.max(r,Math.hypot(p.getX(i),p.getZ(i)))
  return r
 }
 for(const kind of species){
  const near=canopyGeometry(kind,true),mid=canopyGeometry(kind,false),far=crownMesh(kind)
  const maxTriangles=kind==='thuja'?246:kind==='spruce'||kind==='fir'?240:kind==='pine'?258:300
  assert.ok(mid.attributes.position.count<=maxTriangles*3,kind)
  assert.equal(far.index.count,18)
  near.computeBoundingBox()
  for(const g of [mid,far]){
   g.computeBoundingBox()
   assert.ok(Math.abs(g.boundingBox.max.y-near.boundingBox.max.y)<.04,kind)
   assert.ok(radius(g)<=1.34,kind)
  }
  assert.ok(Math.abs(radius(near)-radius(mid))<.12,kind)
  const p=far.attributes.position
  for(let i=0;i<8;i+=4){
   // The two profiles cross the plan view along the same trunk axis.
   for(const j of [i,i+2]){
    const a=new T.Vector3().fromBufferAttribute(p,j),b=new T.Vector3().fromBufferAttribute(p,j+1)
    const centre=a.add(b).multiplyScalar(.5)
    assert.ok(Math.hypot(centre.x,centre.z)<.0001,kind)
   }
  }
  // The plan view occupies its own atlas region and covers the crown
  // from above without adding triangles to the distant model.
  const uv=far.attributes.uv
  for(let i=8;i<12;i++){
   assert.equal(p.getY(i),p.getY(8),kind)
   assert.ok(uv.getY(i)>=.75&&uv.getY(i)<=1,kind)
  }
  assert.ok(p.getY(8)>.4&&p.getY(8)<.9,kind)
  assert.ok(Math.abs((p.getX(11)-p.getX(8))*(p.getZ(11)-p.getZ(8)))>3,kind)
 }
})

test('Winter silhouettes project the medium branches onto the side and plan views',t=>{
 const strokes=[]
 const context={
  beginPath(){},moveTo(){},stroke(){},
  lineTo(x,y){strokes.push([x,y])}
 }
 const original=globalThis.document
 globalThis.document={createElement:()=>({getContext:()=>context})}
 t.after(()=>{
  if(original)globalThis.document=original
  else delete globalThis.document
 })
 const batch=(g,m,n)=>new T.InstancedMesh(g,m,n)
 const {meshes,setWinter}=canopyBatches(batch,false,()=>new T.MeshLambertMaterial({map:new T.Texture()}))
 setWinter(true)
 const painted=strokes.length
 const matches=(x,y)=>strokes.some(([u,v])=>Math.hypot(x-u,y-v)<.001)
 for(const kind of ['birch','beech','ash']){
  const mid=meshes.find(m=>m.name===kind+' · средний план')
  const far=meshes.find(m=>m.name===kind+' · дальний план')
  const {position:p}=far.geometry.attributes
  const branches=mid.geometry.userData.branches
  assert.equal(branches.length,10)
  for(const {tip:[x,y,z]} of branches){
   assert.ok(matches(128+128*x/p.getX(1),512-384*y/p.getY(2)),kind)
   assert.ok(matches(128+64*x/p.getX(11),64+64*z/p.getZ(11)),kind)
  }
  assert.ok(far.material.map.isCanvasTexture)
 }
 setWinter(false)
 setWinter(true)
 assert.equal(strokes.length,painted)
})

test('Deciduous trees retain the same principal limbs and leaf detail across both 3D levels',()=>{
 for(const kind of ['birch','beech','ash']){
  const near=canopyGeometry(kind,true),medium=canopyGeometry(kind,false)
  const tips=geometry=>{
   const points=[]
   const {position,leafUV}=geometry.attributes
   const leaves=new Set()
   for(let i=0;i<position.count;i++){
    if(i<geometry.userData.woodCount){
     assert.equal(leafUV.getY(i),0)
     const p=new T.Vector3().fromBufferAttribute(position,i)
     if(Math.hypot(p.x,p.z)>.3)points.push(p)
    }else if(leafUV.getY(i)>0){
     assert.ok(leafUV.getY(i)<.5)
     if(leafUV.getX(i)===1)leaves.add([position.getX(i),position.getY(i),position.getZ(i)].join())
    }
   }
   return {points,leaves}
  }
  const branches=tips(near),simplified=tips(medium)
  assert.ok(simplified.points.length>0)
  for(const tip of simplified.points){
   assert.ok(branches.points.some(p=>tip.distanceTo(p)<.015),kind)
  }
  // The winter skeleton reaches the upper crown, and every retained
  // summer shoot ends at the same point in the close model.
  assert.ok(simplified.points.some(p=>p.y>.78),kind)
  // Ten filler fans close the crown between the thirteen shared shoots.
  assert.equal(simplified.leaves.size,23,kind)
  assert.equal([...simplified.leaves].filter(tip=>branches.leaves.has(tip)).length,13,kind)
  assert.ok(near.attributes.position.count/3<=(kind==='birch'?3444:3332),kind)
  assert.ok(medium.attributes.position.count/3<=300,kind)
 }
})

test('Close deciduous shoots have folded leaves attached to the winter skeleton',()=>{
 for(const kind of ['birch','beech','ash']){
  const near=canopyGeometry(kind,true)
  const {position,leafUV}=near.attributes
  const wood=near.userData.woodCount
  const p=i=>new T.Vector3().fromBufferAttribute(position,i)
  const attached=Array.from({length:wood},(_,i)=>p(i))
  let count=0
  for(let i=wood;i<position.count;i+=6){
   assert.ok(leafUV.getY(i)>0,kind)
   if(leafUV.getX(i)!==.015625||leafUV.getY(i)!==.0703125||leafUV.getY(i+1)<=.1)continue
   const root=p(i)
   assert.ok(attached.some(v=>v.distanceToSquared(root)<.002**2),kind)
   // The two sides meet along a raised central vein.
   const mid=p(i+2),edge=p(i+1).lerp(p(i+14),.5)
   assert.ok(mid.distanceTo(edge)>.005,kind)
   count++
  }
  assert.equal(count,80,kind)
 }
})

test('Individual growth varies within each species but stays aligned across LODs and seasons',()=>{
 for(const mobile of [true,false]){
  const batch=(g,m,n)=>{
   const mesh=new T.InstancedMesh(g,m,n)
   mesh.count=0
   return mesh
  }
  const {draw,setWinter}=canopyBatches(batch,mobile,()=>new T.MeshLambertMaterial())
  let clearance,transform,geometry
  const obstacles={crown(x,z,r,top){clearance={x,z,r,top}}}
  function put(mesh,x,y,z,w,h,d,tint,angle,slope){
   geometry=mesh.geometry
   const orientation=new T.Quaternion().setFromEuler(new T.Euler(-slope,angle,0,'YXZ'))
   transform=new T.Matrix4().compose(new T.Vector3(x,y,z),orientation,new T.Vector3(w,h,d))
  }
  for(const kind of species){
   const heights=new Set(),widths=new Set(),leans=new Set()
   for(let x=1;x<=12;x++){
    draw(put,obstacles,x,8,35,kind,13,10,1,true)
    const original=transform.clone()
    const near=geometry
    const top=new T.Vector3(0,1,0).applyMatrix4(transform)
    heights.add(top.y)
    widths.add(transform.elements[0])
    leans.add(top.z)
    assert.ok(new T.Vector3().applyMatrix4(transform).equals(new T.Vector3(x,8,35)))
    for(const distance of [80,250]){
     draw(put,obstacles,x,8,35,kind,13,10,distance**2,true)
     assert.ok(transform.equals(original),kind)
     assert.notEqual(geometry,near)
     assert.equal(geometry.index!==null,distance===250)
    }
    // Both the tilted peak and the outermost limbs fit the collision envelope.
    const point=new T.Vector3()
    for(const g of [near,geometry]){
     const position=g.attributes.position
     for(let j=0;j<position.count;j++){
      point.fromBufferAttribute(position,j).applyMatrix4(transform)
      assert.ok(point.y<=clearance.top&&Math.hypot(point.x-x,point.z-35)<=clearance.r,kind)
     }
    }
    setWinter(true)
    draw(put,obstacles,x,8,35,kind,13,10,1,true)
    assert.ok(transform.equals(original),kind)
    setWinter(false)
   }
   for(const unique of [heights,widths,leans])assert.ok(unique.size>=10,kind)
  }
 }
})


test('Trunk relief and leaf cutouts are independent of tint and winter draw range',()=>{
 for(const kind of species)for(const detailed of [true,false]){
  const geometry=canopyGeometry(kind,detailed)
  const {color,leafUV}=geometry.attributes
  for(let i=0;i<leafUV.count;i++){
   if(leafUV.getY(i)>0)continue
   const expected=color.getY(i)>color.getX(i)?-1:kind==='birch'?-2:0
   assert.equal(leafUV.getX(i),expected,kind)
  }
 }
})

test('The colour and shadow passes share the same cutout atlas and pine deformation',t=>{
 const context={
  scale(){},translate(){},rotate(){},save(){},restore(){},beginPath(){},moveTo(){},lineTo(){},
  quadraticCurveTo(){},bezierCurveTo(){},stroke(){},fill(){},createLinearGradient(){return {addColorStop(){}}}
 }
 const previous=globalThis.document
 globalThis.document={createElement:()=>({getContext:()=>context})}
 t.after(()=>{
  if(previous===undefined)delete globalThis.document
  else globalThis.document=previous
 })
 const batch=(g,m,n)=>new T.InstancedMesh(g,m,n)
 const {meshes}=canopyBatches(batch,true,()=>new T.MeshLambertMaterial())
 const compile=(material,library)=>{
  const shader={...library,uniforms:{}}
  material.onBeforeCompile(shader)
  return shader
 }
 const keys=new Set()
 for(const kind of ['pine','birch','fir']){
  const near=meshes.find(mesh=>mesh.name===kind)
  const mid=meshes.find(mesh=>mesh.name===kind+' · средний план')
  assert.equal(near.material,mid.material)
  assert.equal(near.customDepthMaterial,mid.customDepthMaterial)
  const colour=compile(near.material,T.ShaderLib.lambert)
  const shadow=compile(near.customDepthMaterial,T.ShaderLib.depth)
  assert.equal(colour.uniforms.leafTexture.value,shadow.uniforms.leafTexture.value)
  assert.match(colour.vertexShader,/treeGrain.w=fract/)
  assert.match(colour.fragmentShader,/vLeafUV.x< -1.5/)
  assert.match(colour.fragmentShader,/reflectedLight.indirectDiffuse\*back/)
  for(const shader of [colour,shadow]){
   assert.match(shader.fragmentShader,/blade.a<\.4\)discard/)
   assert.equal(shader.vertexShader.includes('transformed.xz+=.085'),kind==='pine')
  }
  keys.add(near.material.customProgramCacheKey())
 }
 assert.equal(keys.size,2)
})
