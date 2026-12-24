import assert from 'node:assert/strict'
import {readFileSync as read} from "node:fs"
import {register} from "../docs/catalog.js"
import {terrainSurface} from '../docs/clearance.js'
import {prepareResortCampus,leonidovClear,leonidovGrade} from "../docs/resort-campus.js"
import {studio} from "../docs/studio.js"
import {dress} from "../docs/architecture.js"
import * as T from "../docs/three.module.min.js"
const load=name=>read(new URL('../docs/'+name,import.meta.url))
const city=JSON.parse(load('city.json')),map=JSON.parse(load('map.json')),places=JSON.parse(load('places.json'))
const dem=new Int16Array(Uint8Array.from(load('elevation.bin')).buffer)
function height(x,z){const u=x/20+400,v=z/20+450,i=Math.floor(u)+801*Math.floor(v),s=u%1,t=v%1;return ((1-t)*(dem[i]*(1-s)+dem[i+1]*s)+t*(dem[i+801]*(1-s)+dem[i+802]*s))/10-880}
const grade=(x,z)=>leonidovGrade(x,z,height(x,z))
const atlas=register(city,places)
prepareResortCampus(city,atlas,places)
const covered=new Set(),captions=[]
for(const [id,entry] of atlas.facades){
 const {rec}=entry
 if(!['r4','r32','r45','r62'].includes(rec.code)||[1567,1569].includes(id))continue
 const b=city.b[id],a=b[5],ps=Array.from({length:a.length/2-1},(_,i)=>new T.Vector2(...a.slice(i*2,i*2+2)))
 const base=ps.reduce((s,p)=>s+height(p.x,p.y),0)/ps.length
 let parts=0
 const art=studio(null,{
  part(geo,g,m,color,layer){
   assert.ok(g&&m.every(Number.isFinite),id)
   assert.equal(layer,'spa')
   if(id===1548&&Math.hypot(m[12]-1537,m[14]+36)<10.8){
    assert.ok(leonidovClear(m[12],m[14]))
    const surface=terrainSurface(grade,m[12],m[14])+.05
    assert.ok(m[13]+m[5]/2>surface,'Stair or landing buried in ground at '+[m[12],m[14],m[13]+m[5]/2,surface])
   }
   parts++
  },
  sign(...a){captions.push(a[8])}
 })
 dress(art,entry,b,id,base,base+b[1],grade,map.r,city.b)
 assert.ok(parts>20,id)
 assert.deepEqual(places[rec.i].slice(1,3),[rec.x,rec.z])
 covered.add(id)
}
assert.equal(covered.size,26)
assert.ok(captions.includes('СОЛНЕЧНЫЙ')&&captions.includes('ВИКТОРИЯ'))
assert.equal(city.b[1779][2],11)
assert.equal(atlas.facades.get(3244).rec.code,'r32')
// The central fountain in the third block must remain open to the sky.
const outline=city.b[1621][5]
const points=Array.from({length:outline.length/2-1},(_,i)=>new T.Vector2(...outline.slice(2*i,2*i+2)))
const triangles=T.ShapeUtils.triangulateShape(points,[])
assert.equal(triangles.length,points.length-2)
for(const [a,b,c] of triangles){
 const shape=new T.Triangle(...[a,b,c].map(i=>new T.Vector3(points[i].x,0,points[i].y)))
 assert.ok(!shape.containsPoint(new T.Vector3(1249,0,-259)))
}
console.log(covered.size,'sanatorium blocks, court opening and directory positions checked')
