import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from '../docs/three.module.min.js'
import {ranges} from '../docs/ranges.js'
import {seasonMaterials} from '../docs/atmosphere.js'
import {landscape} from '../docs/landscape.js'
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
 }
})
