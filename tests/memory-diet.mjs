import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from '../docs/three.module.min.js'
import {slimBuffers,gpuParking,dropCanvas,packMatrices,skipEmptyUploads} from '../docs/memory-diet.js'

// Just enough of WebGL to upload buffers and read them back.
function fakeGL(){
 const store=new Map(),bound={}
 return {
  lost:false,reads:0,bound,store,
  isContextLost(){return this.lost},
  getParameter:name=>bound[{0x8895:0x8893,0x8894:0x8892}[name]]??null,
  bindBuffer(target,buffer){bound[target]=buffer},
  getBufferSubData(target,offset,copy){this.reads++;copy.set(store.get(bound[target]))}
 }
}
function upload(gl,attribute,kind=0x8892){
 const buffer={}
 gl.bindBuffer(kind,buffer)
 gl.store.set(buffer,attribute.array.slice())
 attribute.onUploadCallback()
}
const released=a=>!!Object.getOwnPropertyDescriptor(a,'array').get
function scene(){
 const geometry=new T.BoxGeometry(),mesh=new T.InstancedMesh(geometry,new T.MeshBasicMaterial(),3)
 for(let i=0;i<3;i++)mesh.setMatrixAt(i,new T.Matrix4().makeTranslation(i,2,3))
 return {geometry,mesh}
}

test('Uploaded static buffers leave and come back unchanged',()=>{
 let time=0
 const gl=fakeGL(),diet=slimBuffers(gl,{delay:10,now:()=>time}),{geometry,mesh}=scene()
 const before=[...geometry.attributes.position.array],index=[...geometry.index.array],matrices=[...mesh.instanceMatrix.array]
 diet.add(mesh)
 upload(gl,geometry.attributes.position);upload(gl,geometry.index,0x8893);upload(gl,mesh.instanceMatrix)
 diet.sweep()
 assert.equal(diet.stats.released,0)
 time=20;diet.sweep()
 assert.equal(diet.stats.released,3)
 assert.ok(released(geometry.attributes.position)&&released(geometry.index)&&released(mesh.instanceMatrix))
 // Counts stay available without touching the data.
 assert.equal(geometry.attributes.position.count,24)
 assert.equal(diet.stats.restored,0)
 assert.deepEqual([...geometry.attributes.position.array],before)
 assert.deepEqual([...geometry.index.array],index)
 assert.ok(geometry.index.array instanceof Uint16Array)
 const m=new T.Matrix4();mesh.getMatrixAt(2,m)
 assert.equal(m.elements[12],2)
 assert.deepEqual([...mesh.instanceMatrix.array],matrices)
 assert.equal(diet.stats.released,0)
 assert.equal(diet.stats.bytes,0)
})

test('Changing, dynamic and pending buffers keep their copies',()=>{
 let time=0
 const gl=fakeGL(),diet=slimBuffers(gl,{delay:10,now:()=>time}),{geometry,mesh}=scene()
 const {position,normal,uv}=geometry.attributes
 uv.setUsage(T.DynamicDrawUsage)
 diet.add(mesh)
 upload(gl,position);upload(gl,position)
 upload(gl,normal);normal.needsUpdate=true
 upload(gl,uv)
 time=20;diet.sweep()
 assert.ok(!released(position)&&!released(normal)&&!released(uv))
 upload(gl,mesh.instanceMatrix)
 time=40;gl.lost=true;diet.sweep()
 assert.ok(!released(mesh.instanceMatrix))
})

test('Disposing a geometry saves its data first',()=>{
 let time=0
 const gl=fakeGL(),diet=slimBuffers(gl,{delay:10,now:()=>time}),{geometry,mesh}=scene()
 diet.add(mesh)
 upload(gl,geometry.attributes.position)
 time=20;diet.sweep()
 geometry.dispose()
 assert.ok(!released(geometry.attributes.position))
 assert.equal(geometry.attributes.position.array.length,72)
})

test('A canvas is emptied once its texture is uploaded',()=>{
 const texture={image:{width:512,height:256}}
 dropCanvas(texture)
 assert.equal(texture.image.width,512)
 texture.onUpdate()
 assert.deepEqual(texture.image,{width:0,height:0})
})

test('Matrices of objects never shown are packed without loss',()=>{
 let time=0
 const gl=fakeGL(),diet=slimBuffers(gl,{delay:10,now:()=>time})
 const mesh=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial(),100),dummy=new T.Object3D()
 for(let i=0;i<100;i++){
  dummy.position.set(i*1.37,Math.sin(i),-i);dummy.rotation.y=i*.31;dummy.scale.set(1+i/7,2,3+i/9)
  dummy.updateMatrix();mesh.setMatrixAt(i,dummy.matrix)
 }
 const before=mesh.instanceMatrix.array.slice(),packed=packMatrices(before)
 assert.ok(packed.byteLength<=before.byteLength*.6)
 assert.deepEqual(new Uint8Array(packed.unpack(new Float32Array(1600)).buffer),new Uint8Array(before.buffer))
 diet.add(mesh)
 time=15;diet.sweep()
 assert.ok(!released(mesh.instanceMatrix))
 time=25;diet.sweep()
 assert.ok(released(mesh.instanceMatrix))
 assert.deepEqual([...mesh.instanceMatrix.array],[...before])
 assert.equal(diet.stats.bytes,0)
 upload(gl,mesh.instanceMatrix)
 time=60;diet.sweep()
 assert.ok(released(mesh.instanceMatrix))
 assert.deepEqual([...mesh.instanceMatrix.array],[...before])
 // Nothing repeats here, so there is nothing to gain.
 assert.equal(packMatrices(Float32Array.from({length:64},(_,i)=>i*i)),null)
})

test('Empty ranges are not sent to the graphics card',()=>{
 const sent=[],gl={bufferSubData(...args){sent.push(args)}}
 skipEmptyUploads(gl)
 gl.bufferSubData(1,0,[1,2,3],0,0)
 gl.bufferSubData(1,0,[1,2,3],0,2)
 gl.bufferSubData(1,0,[1,2,3])
 assert.equal(sent.length,2)
})

test('Geometry is handed over once, undrawn and in portions',()=>{
 const drawn=[]
 const renderer={
  shadowMap:{autoUpdate:true,needsUpdate:true},target:null,
  getRenderTarget(){return this.target},setRenderTarget(t){this.target=t},
  render(mesh){drawn.push([mesh.geometry,mesh.geometry.drawRange.count,this.shadowMap.needsUpdate])}
 }
 const root=new T.Group(),large=()=>new T.PlaneGeometry(10,10,60,60)
 const first=large(),second=large(),tile=large(),moving=large()
 tile.setAttribute('position',first.attributes.position);tile.setAttribute('normal',first.attributes.normal);tile.setAttribute('uv',first.attributes.uv)
 moving.attributes.position.setUsage(T.DynamicDrawUsage)
 first.setDrawRange(3,9)
 for(const g of [first,second,tile,moving,new T.BoxGeometry()])root.add(new T.Mesh(g))
 const parking=gpuParking(renderer,root)
 parking.collect()
 assert.ok(parking.send(1)>0)
 assert.equal(drawn.length,1)
 while(parking.send(1e9));
 parking.collect()
 assert.equal(parking.send(1e9),0)
 assert.deepEqual(drawn.map(([g])=>g),[first,second])
 assert.ok(drawn.every(([,count,shadow])=>count===0&&!shadow))
 assert.deepEqual([first.drawRange.start,first.drawRange.count],[3,9])
 assert.equal(renderer.target,null)
 assert.deepEqual(renderer.shadowMap,{autoUpdate:true,needsUpdate:true})
})
