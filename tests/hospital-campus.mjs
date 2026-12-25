import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from '../docs/three.module.min.js'
import {studio} from '../docs/studio.js'
import {drawHospitalCampus,gradeHospital,hospitalBays,prepareHospitalPaths,registerHospitalCampus} from '../docs/hospitalCampus.js'

const read=name=>JSON.parse(readFileSync(new URL('../docs/'+name,import.meta.url)))
const city=read('city.json'),map=read('map.json'),roads=structuredClone(map.r),existing=map.p.length
const rec={n:'Городская больница'},atlas={facades:new Map()}
const courts=registerHospitalCampus(city,atlas,rec)
assert.equal(courts.length,5)
assert.equal(atlas.facades.size,29)
assert.ok([...atlas.facades.values()].every(p=>p.rec===rec))
prepareHospitalPaths(map)
assert.equal(map.p.length,existing+8)
assert.deepEqual(map.r,roads)
assert.ok(hospitalBays().length>=30)
assert.equal(gradeHospital(-1650,310,89),89)

let parts=0
const scene=new T.Scene(),art=studio(scene,{part(_,g,m){assert.ok(g&&m.every(Number.isFinite));parts++},sign(){}})
const roofs=drawHospitalCampus(scene,art,(x,z)=>gradeHospital(x,z,100),courts)
assert.equal(roofs.length,5)
assert.ok(parts>5000)
scene.updateMatrixWorld(true)
const ray=new T.Raycaster(undefined,new T.Vector3(0,-1,0))
for(const [[{x,z,w},id],roof] of courts.map((c,i)=>[c,roofs[i]])){
 ray.ray.origin.set(x,250,z)
 assert.equal(ray.intersectObject(roof).length,0,'the courtyard is open to the sky')
 ray.ray.origin.x=x+w*.41
 assert.ok(ray.intersectObject(roof).length>0)
 assert.equal(roof.userData.ids[0],id)
}
console.log('Five clear hospital courtyards, roof selection, parking and approach data passed')
