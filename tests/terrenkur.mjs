import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {terrenkurRoutes,terrenkurPathMatches,paintTerrenkur} from '../docs/terrenkur.js'
import {addParkPaths} from '../docs/park.js'

const data=JSON.parse(readFileSync(new URL('../docs/map.json',import.meta.url)))
const city=JSON.parse(readFileSync(new URL('../docs/city.json',import.meta.url)))
const network=terrenkurPathMatches(data.p)
assert.deepEqual(terrenkurRoutes.map(({id,km})=>[id,km]),[['1',1.6],['2',5.8],['2a',1],['2b',10.4],['3',5.5],['trail',5.9]])
assert.equal(terrenkurRoutes.find(route=>route.id==='2b').tracks.length,2)

const distance=({x,z,X,Z})=>Math.hypot(x-X,z-Z)
const measure=parts=>parts.reduce((sum,part)=>sum+distance(part),0)
const walkways=new Set(data.p.map(([, ,line])=>line))
for(const route of terrenkurRoutes){
 assert.ok(route.source.startsWith('https://kispark.ru/routes/'))
 assert.ok(route.bounds.every(Number.isFinite))
 const {solid,gps,ways}=network.byRoute.get(route.id)
 assert.ok(measure(solid)>700,route.name)
 assert.ok(gps.every(piece=>distance(piece)<95),route.name)
 assert.ok([...ways.keys()].every(line=>walkways.has(line)),route.name)
}
const lower=network.byRoute.get('1')
assert.ok(measure(lower.solid)>1250)
assert.ok(measure(lower.gps)<400)
assert.ok(measure(network.byRoute.get('2').solid)>3500,'Rejecting gaps between GPS fixes must not erase connected mapped sections')

const empty=terrenkurPathMatches([])
for(const value of empty.byRoute.values())assert.equal(value.solid.length,0)
assert.equal(empty.byPath.size,0)

const coats=[]
addParkPaths((line,tint)=>coats.push([line,tint]),data.p,city.woods)
assert.ok(coats.some(([line,tint])=>network.byPath.has(line)&&tint==='#c98763'))
assert.ok(coats.every(([line])=>walkways.has(line)),'Surface paints may use only existing mapped paths')

const segments=[]
const ctx={save(){},restore(){},setLineDash(){},beginPath(){},stroke(){},
 moveTo(...coords){segments.push(coords)},lineTo(...coords){segments.push(coords)}}
paintTerrenkur(ctx,'1',data.p,5000,-6000,80,112)
assert.equal(segments.length,0)
paintTerrenkur(ctx,'1',data.p,-140,410,400,720)
assert.ok(segments.length>700)
assert.ok(segments.flat().every(Number.isFinite))
console.log('Official terrenkur tracks, path matching, map clipping and ground surfaces passed')
