import assert from 'node:assert/strict'
import * as T from '../docs/three.module.min.js'
import {studio} from '../docs/studio.js'
import {glassStream,mirrorPondOutline,mirrorWaterAt} from '../docs/glass-stream.js'

const gallery=new T.Scene(),art=studio(gallery)
const display=glassStream(gallery,art,()=>-37.65)
art.finish()

const vaults=gallery.children.filter(mesh=>mesh.name==='Единый свод «Стеклянной струи»')
assert.equal(vaults.length,1,'The four perpendicular gables share one roof')
assert.ok(vaults[0].geometry.index.count>750)
for(const [x,z] of [[21,742],[4.4,757.8],[-1.2,763.8]])assert.ok(mirrorWaterAt(x,z))
for(const [x,z] of [[34,730],[45,745],[27.1,755.1],[13,786]])assert.ok(!mirrorWaterAt(x,z))
assert.ok(Math.min(...mirrorPondOutline.map(([x])=>x))<-2)
assert.ok(Math.max(...mirrorPondOutline.map(([,z])=>z))>766)

// The roof stands directly behind the straight end of the pond.
vaults[0].geometry.computeBoundingBox()
const center=vaults[0].geometry.boundingBox.getCenter(new T.Vector3())
assert.ok(!mirrorWaterAt(center.x,center.z))
assert.ok(mirrorWaterAt(center.x-2.2,center.z+2.3))
const wet=gallery.getObjectByName('Зеркальный пруд').geometry.attributes.position
assert.ok(wet.count>100)
for(let i=1;i<wet.count;i++)assert.equal(wet.getY(i),wet.getY(0))

const sheet=gallery.children.filter(mesh=>mesh.name==='Стеклянная струя · водосброс')
assert.equal(sheet.length,1,'One continuous spillway sheet')
display.update(14,.25,.85)
assert.equal(sheet[0].material.uniforms.clock.value,14)
console.log('Single groin vault, rounded pond with concave bank and continuous spillway')
