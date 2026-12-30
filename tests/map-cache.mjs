import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'

test('Offline warmup releases uncached terrain responses and still caches eligible files',async()=>{
 const handlers={},stored=[],released=[]
 const scope='https://example.org/map/'
 const cache={match:async()=>null,put:async url=>stored.push(url)}
 const self={registration:{scope},addEventListener:(name,fn)=>{handlers[name]=fn}}
 const fetch=async url=>new Response(new ReadableStream({cancel(){released.push(url)}}),{
  headers:{'Cache-Control':url.endsWith('.bin')?'no-store':'public'}
 })
 runInNewContext(readFileSync(new URL('../docs/map-cache.js',import.meta.url),'utf8'),{
  self,URL,fetch,caches:{open:async()=>cache}
 })
 const terrain=Array.from({length:8},(_,i)=>scope+i+'.bin')
 let done
 handlers.message({data:{type:'warm',urls:[...terrain,scope+'ride.webp']},waitUntil:p=>{done=p}})
 await done
 assert.deepEqual(released,terrain)
 assert.deepEqual(stored,[scope,scope+'ride.webp'])
})
