import test from 'node:test'
import assert from 'node:assert/strict'
import {farLands,landsAt,startPoints} from '../docs/far-lands.js'

test('The city needs no surroundings, each side asks for its own',()=>{
 assert.deepEqual(landsAt(34,-210),[])
 assert.deepEqual(landsAt(-10700,1850),[])
 assert.deepEqual(landsAt(12000,-24000),['north'])
 assert.deepEqual(landsAt(-20000,61000),['west','south'])
 assert.deepEqual(landsAt(-3000,30000),['south'])
 assert.deepEqual(landsAt(NaN,0),[])
})

test('A computer loads everything and never reloads',()=>{
 const far=farLands(false)
 assert.equal(far.loaded.size,3)
 assert.equal(far.missing(12000,-24000),false)
})

test('A phone loads the side it opens and reports the others',()=>{
 const far=farLands(true,startPoints('#v3,12000,-24000,900,0.5,0.6,780,-1,11'))
 assert.deepEqual([...far.loaded],['north'])
 assert.equal(far.missing(12000,-24000),false)
 assert.equal(far.missing(34,-210),false)
 assert.equal(far.missing(-3000,30000),true)
})

test('Links and saved flights open the place, a view from space does not',()=>{
 assert.deepEqual(startPoints('#v3,12000,-24000,50000,0.5,0.6,780,-1,11'),[])
 assert.deepEqual(startPoints('#v3,0,0,300,0,0.6,780,-1,11,100,0,,plane,1,-30000,900,600'),[[0,0],[1,-30000]])
 assert.deepEqual(startPoints('',{view:[0,0,300,0,.5,13,-1],air:{x:5,z:8000}}),[[0,0],[5,8000]])
 assert.deepEqual(startPoints(''),[])
})
