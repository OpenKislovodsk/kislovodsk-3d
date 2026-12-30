import test from 'node:test'
import assert from 'node:assert/strict'
import {studio} from '../docs/studio.js'
import {narzan} from '../docs/narzan-gallery.js'
import {mainBaths} from '../docs/mainBaths.js'
import {galleryCourt} from '../docs/galleryCourt.js'
import {lowerWalk} from '../docs/lowerWalk.js'
import {Matrix4,Vector3} from '../docs/three.module.min.js'

function build(...models){
 const parts=[],signs=[],point=new Vector3()
 const art=studio(null,{
  part(shape,geo,m){
   assert.ok(geo&&m.every(Number.isFinite))
   const inverse=new Matrix4().fromArray(m).invert()
   parts.push({x:m[12],y:m[13],z:m[14],holds:(x,y,z)=>{
    point.set(x,y,z).applyMatrix4(inverse)
    return Math.max(...point.toArray().map(Math.abs))<=.5
   }})
  },
  sign(...a){signs.push(a[8])}
 })
 for(const f of models)f(art,()=>0)
 return {parts,signs}
}
const inside=(parts,x,y,z)=>parts.some(p=>p.holds(x,y,z))

test('gallery keeps the surveyed footprint and both entrances open',()=>{
 const {parts}=build(narzan)
 const own=parts.filter(p=>p.x> -273)
 assert.ok(Math.min(...own.map(p=>p.z))> -78.5&&Math.max(...own.map(p=>p.z))<55.5)
 assert.ok(Math.max(...own.map(p=>p.x))< -208)
 // South forecourt and the first metre of each glazed doorway.
 for(const x of [-240.65,-237,-233.35])for(let z=55;z>53.2;z-=.2)assert.ok(!inside(parts,x,1.7,z),[x,z].join())
 // The square in front of the north steps stays free.
 for(const x of [-246,-240,-234])assert.ok(!inside(parts,x,1.2,-80))
 // Towers rise above the portal, the keep above the side ranges.
 const peak=(l,r,a,b)=>Math.max(...parts.filter(p=>p.x>l&&p.x<r&&p.z>a&&p.z<b).map(p=>p.y))
 assert.ok(peak(-245,-241,51,55)>peak(-239,-235,52,55)+1.5)
 assert.ok(peak(-250,-231,-74,-60)>peak(-262,-253,-74,-60)+2)
})

test('no detached joinery or railing remains around the gallery',()=>{
 const near=p=>p.x> -258&&p.x< -219&&p.y>1.5&&(p.z>45&&p.z<56||p.z> -78&&p.z< -70)
 assert.equal(build(galleryCourt,lowerWalk).parts.filter(near).length,0)
})

test('baths have a hollow porch and loggia behind the open arches',()=>{
 const {parts,signs}=build(mainBaths)
 assert.ok(signs.includes('ГЛАВНЫЕ НАРЗАННЫЕ ВАННЫ'))
 const front=-267.5-5.3,z=-253.2
 for(const [y,offsets] of [[2.8,[-1,0,1]],[8.6,[-1.7,0,1.7]]])for(const u of offsets)
  for(let d=.6;d>-2.3;d-=.2)assert.ok(!inside(parts,front+d,y,z-u),[y,u,d].join())
 // Both street pavilions align with the boulevard and mirror each other.
 for(const s of [-1,1])assert.ok(inside(parts,-268.2,4,z-s*21.6))
})
