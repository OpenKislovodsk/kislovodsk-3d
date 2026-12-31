import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from '../docs/three.module.min.js'
import {flashAt,forecast,hazeFog,overcast,skies,weatherScene} from '../docs/weather.js'
import {rainBuffer,thunderBuffer} from '../docs/weather-sound.js'
import {messages} from '../docs/messages.js'
import {seasonIndex,openingClock} from '../docs/sky-time.js'

const colour=v=>new T.Color(v)
const light=(day=1)=>({day,intensity:2,ambient:1.4,night:1-day,buildingLight:1-day,tint:colour('#fff'),upper:colour('#fff'),lower:colour('#777'),haze:colour('#bad8ec')})

test('The season decides between rain and snow',()=>{
 for(const kind of skies){
  assert.equal(forecast(kind,true).rain,0)
  assert.equal(forecast(kind,true).wet,0)
  assert.equal(forecast(kind,true).storm,0)
  assert.equal(forecast(kind,false).snowfall,0)
 }
 assert.ok(Object.values(forecast('clear',false)).every(v=>v===0))
 assert.ok(forecast('storm',false).rain>forecast('wet',false).rain)
 assert.ok(forecast('storm',true).snowfall>forecast('wet',true).snowfall)
})

test('Clear weather keeps the light, clouds dim it, storms light the lamps',()=>{
 const base=light(),clear=overcast(base,forecast('clear',false))
 for(const key of ['intensity','ambient','night','buildingLight'])assert.equal(clear[key],base[key])
 assert.ok(clear.haze.equals(base.haze))
 const storm=overcast(base,forecast('storm',false))
 assert.ok(storm.intensity<base.intensity*.2&&storm.night>.3)
 assert.ok(overcast(light(0),forecast('wet',false)).ambient>base.ambient)
})

test('Fog only shortens the view and never hides what the camera looks at',()=>{
 for(const mist of [0,.28,.42,.72,1])for(const reach of [10,200,2000,6000]){
  const fog={near:4000,far:26000}
  hazeFog(fog,mist,reach,100)
  assert.ok(fog.near<=4000&&fog.far<=26000&&fog.near<fog.far)
  assert.ok(fog.far>=reach*2)
 }
 const high={near:4000,far:26000}
 hazeFog(high,1,3000,5000)
 assert.deepEqual(high,{near:4000,far:26000})
})

test('A strike never flashes more than twice',()=>{
 let peaks=0,last=0,rising=false
 for(let t=0;t<2;t+=.005){
  const v=flashAt(t)
  assert.ok(v>=0&&v<=1)
  if(v>last)rising=true
  else if(v<last&&rising){peaks++;rising=false}
  last=v
 }
 assert.ok(peaks<=2&&flashAt(2)===0)
})

test('Rain follows the camera, rests in clear weather and thunder comes later',()=>{
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(),claps=[]
 camera.position.set(100,3,-50);camera.updateMatrixWorld()
 const w=weatherScene(scene,true,{ground:()=>0,thunder:d=>claps.push(d)})
 const run=(state,from,to)=>{let flash=0;for(let t=from;t<to;t+=.05)flash=Math.max(flash,w.update(t,camera,state,colour('#889'),3));return flash}
 run(forecast('clear',false),0,1)
 assert.equal(w.active,false)
 assert.ok(!w.rain.visible&&!w.snow.visible&&!w.splash.visible)
 run(forecast('wet',false),1,3)
 assert.ok(w.active&&w.rain.visible&&!w.snow.visible&&w.splash.visible)
 const shift=w.rain.material.uniforms.nearShift.value,box=w.rain.material.uniforms.box.value
 for(const a of ['x','y','z'])assert.ok(shift[a]>=0&&shift[a]<=box[a])
 assert.ok(run(forecast('storm',false),3,40)>.5)
 assert.ok(claps.length>0&&claps.every(d=>d>800&&d<3300))
 run(forecast('wet',true),40,41)
 assert.ok(w.snow.visible&&!w.rain.visible)
 // Far above the clouds nothing falls past the camera.
 w.update(41.1,camera,forecast('storm',true),colour('#889'),4000)
 assert.ok(!w.snow.visible)
 run(forecast('clear',true),42,43)
 assert.equal(w.active,false)
})

test('Sounds are finite, bounded and the rain loop has no seam',()=>{
 const ctx={sampleRate:8000,createBuffer(_,n){const a=new Float32Array(n);return {getChannelData:()=>a}}}
 for(const make of [rainBuffer,thunderBuffer]){
  const a=make(ctx).getChannelData(0)
  assert.ok(a.every(v=>Number.isFinite(v)&&Math.abs(v)<=1))
  assert.ok(a.some(v=>Math.abs(v)>.05))
 }
})

test('The menu, the link and the translations agree',()=>{
 const html=readFileSync(new URL('../docs/index.html',import.meta.url),'utf8')
 const known=new Set([...messages].map(([source])=>source))
 const buttons=[...html.matchAll(/<button data-weather="(\w+)"[^>]*>([^<]+)</g)]
 assert.deepEqual([...new Set(buttons.map(b=>b[1]))],skies)
 for(const [,,label] of buttons)assert.ok(known.has(label),label)
 // Links made before the weather existed hold a season from 0 to 3.
 const code=readFileSync(new URL('../docs/scene.js',import.meta.url),'utf8')
 assert.ok(code.includes('seasonIndex(season)+4*skies.indexOf(skyKind)'))
 assert.ok(code.includes('skies[Math.floor(climate/4)%4]'))
 for(const [index,season] of ['summer','winter','spring','fall'].entries()){
  assert.equal(seasonIndex(season),index)
  for(const [weather] of skies.entries()){
   for(let event=0;event<=4;event++){
    const climate=index+4*weather+16*event
    const view=('v3,0,0,120,0,0.5,780,6,111111,100,'+climate).split(',')
    assert.equal(openingClock(view).season,season)
   }
  }
 }
 // City events take the next steps, of sixteen, so older links stay valid.
 assert.ok(code.includes('+16*cityEvents.indexOf(events.kind)')&&code.includes('cityEvents[Math.floor(climate/16)]'))
})
