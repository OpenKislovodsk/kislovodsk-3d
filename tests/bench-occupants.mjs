import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {studio} from '../docs/studio.js'
import {gradeVardan,upperKut,upperKutWalks} from '../docs/kutuzovaUpper.js'
import {terrainSurface} from '../docs/clearance.js'

const read=name=>readFileSync(new URL('../docs/'+name,import.meta.url))
const map=JSON.parse(read('map.json'))
const dem=read('elevation.bin')
function height(x,z){
 const u=x/20+400,v=z/20+450,i=Math.floor(u)+801*Math.floor(v)
 const a=u%1,b=v%1,at=j=>dem.readInt16LE(j*2)
 return gradeVardan(x,z,((1-b)*(at(i)*(1-a)+at(i+1)*a)+b*(at(i+801)*(1-a)+at(i+802)*a))/10-880)
}
const parts=[]
const art=studio(null,{part(shape,g,m){parts.push([...m])},sign(){}})
upperKut(art,height,map.r)
assert.equal(art.seats.length,4)
assert.equal('terminalSeats' in upperKutWalks(map),false)

for(const {x,z,top,yaw} of art.seats){
 const nearby=parts.filter(m=>Math.hypot(x-m[12],z-m[14])<.4)
 const slats=nearby.filter(m=>Math.abs(m[13]+.029-top)<1e-6)
 assert.equal(slats.length,4)
 assert.ok(Math.abs(top-terrainSurface(height,x,z)-.509)<.025)
 const stageBack=nearby.filter(m=>m[13]>top+.12&&Math.hypot(m[0],m[2])>1.8)
 assert.equal(stageBack.length,3)
 for(const m of stageBack){
  const ahead=(m[12]-x)*Math.sin(yaw)+(m[14]-z)*Math.cos(yaw)
  assert.ok(ahead<-.2,'the backrest is behind the seated person')
 }
}
console.log('Four courtyard benches have matching ground, seat slats and facing')
