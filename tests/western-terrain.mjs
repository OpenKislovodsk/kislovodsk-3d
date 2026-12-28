import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from '../docs/three.module.min.js'
import {ranges} from '../docs/ranges.js'
import {seasonMaterials} from '../docs/atmosphere.js'
import {landscape,landform} from '../docs/landscape.js'
import {westTerrain,accessTerrain,honeyDetail} from '../docs/honeyTerrain.js'

const data=new Uint8Array(readFileSync(new URL('../docs/ridges.bin',import.meta.url))).buffer
const height=(x,z)=>200+17*Math.sin(x/54)+Math.cos(z/120)
test('Ridge faces follow every sample on both edges of the western survey',()=>{
 const {geometry:g}=ranges(new T.Scene(),data,height,true,true)
 const p=g.attributes.position
 for(const [z,step] of [[-6400,40],[3600,20]]){
  const spans=new Map()
  for(let i=0;i<g.index.count;i+=3){
   const a=g.index.getX(i),b=g.index.getX(i+1),c=g.index.getX(i+2)
   if(p.getZ(a)!==z&&p.getZ(b)!==z&&p.getZ(c)!==z)continue
   const edge=[a,b,c].filter(k=>p.getZ(k)===z&&p.getX(k)>=-12000&&p.getX(k)<=-8000)
   if(edge.length!==2)continue
   const [l,r]=edge.sort((a,b)=>p.getX(a)-p.getX(b))
   assert.ok(!spans.has(p.getX(l)))
   spans.set(p.getX(l),p.getX(r))
   for(const k of edge){
    const x=p.getX(k),u=Math.floor(x/step)*step
    const y=T.MathUtils.lerp(height(u,z),height(u+step,z),(x-u)/step)
    assert.ok(Math.abs(p.getY(k)-y)<.0001)
   }
  }
  for(let x=-12000;x< -8000;x+=step)assert.ok(spans.has(x))
  let end=-12000
  for(const [left,right] of [...spans].sort((a,b)=>a[0]-b[0])){
   assert.equal(left,end)
   end=right
  }
  assert.equal(end,-8000)
 }
})

test('All western ground materials share one satellite image and retain seasonal shading',t=>{
 const scene=new T.Scene(),near=new T.Mesh(),paint=()=>new T.Texture()
 scene.fog=new T.Fog(0xffffff,1,10000)
 const tiles=[accessTerrain(scene,height,near),westTerrain(scene,height,paint,near),honeyDetail(scene,height,paint)]
 const hills=ranges(scene,data,height,true,true)
 t.mock.method(T.TextureLoader.prototype,'load',paint)
 seasonMaterials(scene,tiles,hills,{},new T.Group())
 const shared=landscape(tiles,hills,()=>{})
 for(const tile of [...tiles,hills]){
  const shader={...T.ShaderLib.lambert,uniforms:{}}
  tile.material.onBeforeCompile(shader)
  assert.equal(shader.uniforms.regionMap,shared.regionMap)
  assert.match(shader.vertexShader,/groundPos=.*modelMatrix/)
  assert.match(shader.fragmentShader,/texture2D\(regionMap/)
  assert.match(shader.fragmentShader,/if\(snow>0\.\)/)
  assert.equal(shader.uniforms.grassDetail.value.colorSpace,T.SRGBColorSpace)
  assert.equal(shader.uniforms.grassNormal.value.colorSpace,T.NoColorSpace)
  assert.match(shader.fragmentShader,/texture2D\(forestFloor,earthUV\)/)
  assert.match(shader.fragmentShader,/textureGrad\(turfMap,meadowUV,dx\/630\.,dy\/630\.\)/)
  assert.match(shader.fragmentShader,/textureGrad\(stoneMap,screeUV,turn\*dx\/1060\.,turn\*dy\/1060\.\)/)
  if(tile===hills){
   assert.equal(tile.receiveShadow,true)
   assert.match(shader.vertexShader,/slopeShape=landform/)
   assert.equal(shader.uniforms.cliffColor,shared.cliffColor)
   assert.equal(shader.uniforms.cliffColor.value.colorSpace,T.SRGBColorSpace)
   assert.equal(shader.uniforms.cliffNormal.value.colorSpace,T.NoColorSpace)
   assert.match(shader.fragmentShader,/mountainSurface\(surface\*relief/)
   // Both subjects of the survey blend gain texture before haze is added.
   assert.match(shader.fragmentShader,/localSurface\*=distant;\s*mist=mix/)
   assert.match(shader.fragmentShader,/surface\*=mix\(1\.,distant,.36\+\.64\*day\)/)
   assert.match(shader.fragmentShader,/float fade=1\.-smoothstep\(780\.,2400\.,rangeM\)/)
   assert.match(shader.fragmentShader,/float coverage=smoothstep\(780\.,2400\.,rangeM\)/)
   assert.match(shader.fragmentShader,/texture2D\(cliffColor,q\.zy\)/)
   assert.match(shader.fragmentShader,/texture2D\(cliffColor,q\.xy\)/)
  }else{
   assert.equal(shader.uniforms.cliffColor,undefined)
   assert.match(shader.fragmentShader,/vegetationWeight=green\*\(1\.-stream\)\*\(1\.-max\(bank,path\)\*gorge\)/)
  }
 }
})

test('Survey slopes retain their heights while hollows receive more shelter than ridges',()=>{
 const sample=height=>{
  const g=new T.PlaneGeometry(20,20,2,2).rotateX(-Math.PI/2)
  const p=g.attributes.position
  for(let i=0;i<p.count;i++)p.setY(i,height(p.getX(i),p.getZ(i)))
  g.computeVertexNormals()
  const before=p.array.slice()
  landform(g)
  const shape=g.attributes.landform
  assert.deepEqual(p.array,before)
  assert.equal(shape.count,p.count)
  assert.equal(shape.array.byteLength,p.count*2)
  return [shape.getX(4),shape.getY(4)]
 }
 const flat=sample((x,z)=>.4*x+.2*z)
 const hollow=sample((x,z)=>.6*Math.hypot(x,z))
 const ridge=sample((x,z)=>-.6*Math.hypot(x,z))
 assert.ok(Math.abs(flat[0]-.5)<.01)
 assert.ok(hollow[0]>flat[0]&&flat[0]>ridge[0])
 assert.ok(hollow[1]>flat[1]&&flat[1]>ridge[1])
})
