import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

test('Every ride in the menu has a ready picture',()=>{
 const html=readFileSync(new URL('../docs/index.html',import.meta.url),'utf8')
 const rides=[...html.matchAll(/data-trip="([^"]+)"/g)].map(m=>m[1]).filter(id=>id!=='map')
 assert.ok(rides.length>20)
 for(const id of rides){
  const file=readFileSync(new URL('../docs/rides/'+id+'.webp',import.meta.url))
  assert.equal(file.toString('latin1',8,12),'WEBP')
 }
})
