import test from 'node:test'
import assert from 'node:assert/strict'
import {sparseGrid,flattenBuckets} from '../docs/sparse-grid.js'

test('Packing the roof grid keeps every height bit for bit',()=>{
 const grid=sparseGrid(),expected=new Map()
 let seed=7
 const random=()=>(seed=Math.imul(seed,48271)>>>0)/4294967296
 for(let i=0;i<40000;i++){
  const key=Math.floor(random()*400)-200,cell=Math.floor(random()*1024),y=Math.fround(random()*900-200)
  grid.raise(key,cell,y)
  const id=key*1024+cell
  expected.set(id,Math.max(expected.get(id)??-Infinity,y))
 }
 // The top bit of a word and a completely full tile.
 for(let cell=0;cell<1024;cell++)grid.raise(300,cell,cell)
 grid.raise(301,31,5);grid.raise(301,1023,6)
 const read=()=>{
  const all=[]
  for(let key=-201;key<=202;key++)for(let cell=0;cell<1024;cell++)all.push(grid.get(key,cell))
  return all
 }
 const before=read(),size=grid.bytes
 grid.pack()
 assert.deepEqual(read(),before)
 for(const [id,y] of expected)assert.equal(grid.get(Math.floor(id/1024),((id%1024)+1024)%1024),y)
 assert.equal(grid.get(301,31),5)
 assert.equal(grid.get(301,30),-Infinity)
 assert.equal(grid.get(500,0),undefined)
 assert.ok(grid.bytes<size)
 grid.clear()
 assert.equal(grid.get(300,3),undefined)
 grid.raise(300,3,9)
 assert.equal(grid.get(300,3),9)
})

test('Flat buckets keep the items and their order',()=>{
 const lists=[[7,[3,1,2]],[-4,[]],[9,[8]]]
 const map=new Map(lists.map(([key,list])=>[key,[...list]])),{starts,items}=flattenBuckets(map)
 for(const [key,list] of lists){
  const bucket=map.get(key)
  assert.deepEqual([...items.subarray(starts[bucket],starts[bucket+1])],list)
 }
 assert.equal(map.get(1),undefined)
})
