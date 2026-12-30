import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {studio} from '../docs/studio.js'
import {register} from '../docs/catalog.js'
import {narzanBlock,narzanBuildings,prepareNarzanBlock} from '../docs/narzanBlock.js'
import {galleryCourt} from '../docs/galleryCourt.js'
import {Box3,Matrix4} from '../docs/three.module.min.js'
const read=name=>readFileSync(new URL('../docs/'+name,import.meta.url))
const city=JSON.parse(read('city.json')),places=JSON.parse(read('places.json'))
const atlas=register(city,places)
const ids=['spring','s38'].map(code=>atlas.keys.get(code).i)
const length=places.length
prepareNarzanBlock(city,atlas,places)
assert.equal(places.length,length)
assert.deepEqual(['spring','s38'].map(code=>atlas.keys.get(code).i),ids)
assert.equal(new Set(atlas.records.map(rec=>rec.i)).size,atlas.records.length)
for(const code of ['mim','vesna','narzanFour','grandHotel','spring','s38']){
 const rec=atlas.keys.get(code)
 assert.deepEqual(places[rec.i],[rec.n,rec.x,rec.z,rec.k])
 assert.equal(atlas.index.get(rec.i),rec)
 assert.ok(!atlas.hidden.has(rec.i))
}
assert.deepEqual([...narzanBuildings],[1537,1538,4403])
const dem=new Int16Array(Uint8Array.from(read('elevation.bin')).buffer)
function height(x,z){
 const u=x/20+400,v=z/20+450,i=Math.floor(u)+801*Math.floor(v),s=u%1,t=v%1
 return ((1-t)*(dem[i]*(1-s)+dem[i+1]*s)+t*(dem[i+801]*(1-s)+dem[i+802]*s))/10-880
}
const signs=[],matrix=new Matrix4(),box=new Box3()
let parts=0
const art=studio(null,{
 part(geo,shape,m){
  assert.ok(m.every(Number.isFinite))
  if(!shape.boundingBox)shape.computeBoundingBox()
  box.copy(shape.boundingBox).applyMatrix4(matrix.fromArray(m))
  // The boulevard and the two approaches stay clear at walking height.
  const x=m[12],z=m[14]
  if(box.max.y>height(x,z)+.45&&box.min.y<height(x,z)+1.85){
   for(const [px,pz] of [[-278,0],[-278,27],[-276,35],[-262,35],[-261,44],[-248,63],[-237,62],[-226,63],[-276,86]]){
    assert.ok(px<box.min.x||px>box.max.x||pz<box.min.z||pz>box.max.z,JSON.stringify([x,z,px,pz]))
   }
  }
  parts++
 },
 sign(layer,far,x,y,z,a,w,h,label){
  assert.ok(Number.isFinite(x+y+z+a+w+h))
  signs.push(label)
 }
})
narzanBlock(art,height)
galleryCourt(art,height)
for(const label of ['НАРЗАНЪ','ТОРГОВАЯ ГАЛЕРЕЯ','Весна','МУЗЕЙ ВОСКОВЫХ ФИГУР','ВЫСТАВОЧНЫЙ ЗАЛ'])assert.ok(signs.includes(label))
assert.equal(signs.filter(s=>['ОБЩИЙ','СУЛЬФАТНЫЙ','ДОЛОМИТНЫЙ'].includes(s)).length,6)
console.log('Narzan block:',parts,'parts, six taps, clear approaches and original links')
