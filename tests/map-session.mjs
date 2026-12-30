import test from 'node:test'
import assert from 'node:assert/strict'
import {mapSession,validSession} from '../docs/map-session.js'

const state={
 mode:'niva',car:'niva',view:[-18393.78,-4431.94,60,1.949,0,13,-1],speed:120,
 hash:'v3,-18394,-4432,60,1.949,0,780,-1,1111110000000111111,100,0',
 cabin:{driver:true,trip:2042},radio:{channel:'jazz',paused:false}
}
function tab(type='navigate'){
 const store=new Map()
 const document={cookie:''}
 return {document,location:{pathname:'/map/index.html',hash:'',protocol:'https:'},
  performance:{getEntriesByType:()=>[{type}]},
  localStorage:{setItem:(k,v)=>store.set(k,v),getItem:k=>store.get(k)}}
}
test('Terrain reload restores one trip in this tab only, without persistent storage',()=>{
 const browser=tab('reload'),items=new Map()
 browser.sessionStorage={setItem:(k,v)=>items.set(k,v),getItem:k=>items.get(k),removeItem:k=>items.delete(k)}
 const session=mapSession(browser)
 assert.equal(session.transfer(state),true)
 assert.equal(session.read(),null)
 assert.equal(browser.document.cookie,'')
 assert.deepEqual(mapSession(browser).takeTransfer().view,state.view)
 assert.equal(session.takeTransfer(),null)
 session.transfer(state)
 browser.location.hash='#v3,1,2,3'
 assert.equal(session.takeTransfer(),null)
 browser.location.hash=''
 assert.equal(session.takeTransfer(),null)
 browser.sessionStorage=null
 assert.equal(session.transfer(state),false)
 assert.equal(session.takeTransfer(),null)
})
test('A car resumes at its exact location with or without Web Storage',()=>{
 const browser=tab(),session=mapSession(browser)
 session.save(state,true)
 assert.match(browser.document.cookie,/Path=\/map\/; Max-Age=2592000; SameSite=Lax; Secure/)
 assert.deepEqual(session.read().view,state.view)
 browser.localStorage=null
 const saved=session.read()
 assert.deepEqual(saved.view,state.view)
 assert.equal(saved.car,'niva')
 assert.equal(saved.cabin.driver,true)
 assert.equal(saved.radio.channel,'jazz')
})
test('Explicit links win on a new visit, while reloading the same link resumes the session',()=>{
 const browser=tab(),session=mapSession(browser)
 browser.location.hash='#tour=dombay.0-4-7-10-14.'
 session.save(state,true)
 assert.equal(session.read(),null)
 browser.performance.getEntriesByType=()=>[{type:'reload'}]
 assert.equal(session.read().mode,'niva')
 browser.location.hash='#guide=elbrus-west'
 assert.equal(session.read(),null)
})
test('A long GPX track stays local and the cookie still records the last position',()=>{
 const browser=tab(),session=mapSession(browser)
 session.save({...state,mode:'map',trip:{link:'gpx.0-1.'+'a'.repeat(3500),progress:321}},true)
 assert.equal(session.read().trip.progress,321)
 assert.ok(browser.document.cookie.length<4096)
 browser.localStorage=null
 assert.deepEqual(session.read().view,state.view)
})
test('Expired, corrupted and non-finite checkpoints are ignored',()=>{
 const now=Date.now(),saved={...state,v:1,at:now}
 assert.ok(validSession(saved,now))
 assert.equal(validSession({...saved,at:0},now),false)
 assert.equal(validSession({...saved,view:[NaN,...state.view.slice(1)]},now),false)
 assert.equal(validSession({...saved,mode:'bad'},now),false)
 const browser=tab()
 browser.document.cookie='kislovodsk.resume.v1=%'
 assert.equal(mapSession(browser).read(),null)
})
