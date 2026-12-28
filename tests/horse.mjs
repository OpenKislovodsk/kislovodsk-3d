import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import test from 'node:test'
import {validSession} from '../docs/map-session.js'

test('Animal and bird cards offer one free ride and two distinct eagle launches',()=>{
 const html=readFileSync(new URL('../docs/index.html',import.meta.url),'utf8')
 const cards=html.slice(html.indexOf('<section id="animalRides"'),html.indexOf('<section id="airRides"'))
 assert.deepEqual([...cards.matchAll(/data-trip="([^"]+)">(.+?)<\/button>/g)].map(m=>m.slice(1)),[
  ['gunn','Конь'],['dog','Собака'],['cat','Кошка'],['squirrel','Белка'],
  ['eagle','Орёл'],['redEagle','Беркут'],['woodpecker','Дятел']
 ])
 assert.doesNotMatch(html,/horseBriefing|horseStatus/)
})

test('Only the free ride can resume from a saved horse session',()=>{
 const data={v:1,at:Date.now(),view:[0,0,10,0,0,12,-1],mode:'gunn',speed:6,hash:'v3,0,0,10,0,0,720,-1'}
 assert.ok(validSession(data))
 assert.equal(validSession({...data,mode:'horse',horse:{trail:'gum'}}),false)
})
