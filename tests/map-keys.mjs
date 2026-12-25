import test from 'node:test'
import assert from 'node:assert/strict'
import {keyboardNavigation} from '../docs/movement.js'

test('Map keys follow the pad directions, normalize diagonals and release on blur',t=>{
 const handlers={}
 globalThis.window={addEventListener(name,fn){handlers[name]=fn}}
 globalThis.document={addEventListener(){}}
 t.after(()=>{delete globalThis.window;delete globalThis.document})
 const steps=[],noop=()=>{}
 const keyboard=keyboardNavigation({
  $:s=>s==='#flightGuide'?{querySelectorAll:()=>[]}:null,
  modes:{ground:false},attitude:{nose:0,bank:0},refresh:noop,
  flying:()=>false,busy:()=>false,wake:noop,begin:noop,
  mapPan:(x,y)=>steps.push([x,y])
 })
 const down=(code,editing=false)=>handlers.keydown({code,target:{closest:()=>editing},preventDefault:noop})
 down('ArrowUp',true)
 assert.equal(keyboard.moving,false)
 for(const [code,x,y] of [['KeyW',0,1],['ArrowDown',0,-1],['KeyA',1,0],['ArrowRight',-1,0]]){
  down(code)
  keyboard.step(performance.now()+100)
  const [dx,dy]=steps.at(-1)
  assert.ok(Math.abs(dx-x*.1)<.01&&Math.abs(dy-y*.1)<.01)
  handlers.keyup({code})
  assert.equal(keyboard.moving,false)
 }
 down('ArrowUp');down('KeyD')
 keyboard.step(performance.now()+100)
 const [x,y]=steps.at(-1)
 assert.ok(x<0&&y>0&&Math.abs(Math.hypot(x,y)-.1)<.01)
 handlers.blur()
 assert.equal(keyboard.moving,false)
})
