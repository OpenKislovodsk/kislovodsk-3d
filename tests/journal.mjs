import test from 'node:test'
import assert from 'node:assert/strict'
import {openJournal,homeAddress} from '../docs/journal.js'
import {journalServer} from '../tools/live-journal.mjs'

function shelf(){
 const data=new Map()
 return {getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,String(v)),removeItem:k=>data.delete(k),data}
}
test('The next start knows how the previous one ended',()=>{
 const cases=[
  [j=>{j.ready();j.beat('map')},true,/не хватило памяти/],
  [()=>{},true,/во время загрузки/],
  [j=>{j.ready();j.end('left')},false,/закрыли или обновили/],
  [j=>{j.ready();j.end('graphics');j.end('left')},false,/сбой видеокарты/],
  [j=>{j.ready();j.hidden(true)},false,/в фоне/]
 ]
 for(const [act,killed,words] of cases){
  const storage=shelf(),tab=shelf()
  let time=1000
  const open=()=>openJournal({storage,tab,now:()=>time,device:'phone'})
  assert.equal(open().killed,false)
  time+=1000
  act(open())
  time+=5000
  const next=open()
  assert.equal(next.killed,killed)
  assert.equal(next.kills,killed?2:0)
  if(killed)assert.equal(open().kills,3)
  assert.match(next.text(),words)
 }
})
test('Other tabs, old runs and broken storage are not mistaken for a crash',()=>{
 const storage=shelf(),tab=shelf()
 let time=0
 openJournal({storage,tab,now:()=>time}).ready()
 assert.equal(openJournal({storage,tab:shelf(),now:()=>time}).killed,false)
 time=3600000
 assert.equal(openJournal({storage,tab,now:()=>time}).killed,false)
 storage.setItem('kislovodsk.journal','{')
 assert.equal(openJournal({storage,tab}).killed,false)
 const bare=openJournal({})
 bare.note('works without storage')
 assert.match(bare.text(),/works without storage/)
})
test('The journal stays short',()=>{
 const storage=shelf(),tab=shelf()
 for(let run=0;run<20;run++){
  const j=openJournal({storage,tab})
  for(let i=0;i<500;i++){j.note('event '+i+'x'.repeat(500));j.beat('state '+i)}
 }
 const ids=JSON.parse(storage.getItem('kislovodsk.journal'))
 assert.equal(ids.length,12)
 assert.equal(storage.data.size,13)
 for(const id of ids)assert.ok(JSON.parse(storage.getItem('kislovodsk.journal.'+id)).events.length<=150)
 assert.equal(openJournal({storage,tab}).text().match(/Старт/g).length,12)
})
test('Live sending is limited to the home network',()=>{
 for(const host of ['localhost','127.0.0.1','192.168.1.7','10.0.0.2','172.20.1.1','mac.local'])assert.ok(homeAddress(host))
 for(const host of ['kislovodsk.net','172.40.1.1','110.1.1.1','example.com'])assert.ok(!homeAddress(host))
})
test('The local server prints entries and serves only the map',async t=>{
 const lines=[],server=journalServer(line=>lines.push(line))
 await new Promise(done=>server.listen(0,'127.0.0.1',done))
 t.after(()=>server.close())
 const base='http://127.0.0.1:'+server.address().port
 const post=body=>fetch(base+'/journal',{method:'POST',body}).then(r=>r.status)
 assert.equal(await post(JSON.stringify({id:'abcd',at:0,text:'hi\u001b[31m\nthere'})),204)
 assert.equal(await post('nonsense'),400)
 assert.equal(lines.length,1)
 assert.ok(!/[\u001b\n]/.test(lines[0]))
 assert.equal((await fetch(base+'/index.html')).status,200)
 assert.equal((await fetch(base+'/%2e%2e%2fpackage.json')).status,404)
 assert.equal((await fetch(base+'/..%2fREADME.md')).status,404)
})
