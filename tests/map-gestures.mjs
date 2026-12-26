import {test} from 'node:test'
import assert from 'node:assert/strict'
import {mapGestures,streetAnchor,minMapDistance} from '../docs/map-gestures.js'

function map(){
 let view=[0,0,100,0,0]
 const gestures=mapGestures({
  history:{begin(){},record(){},release(){}},
  read:()=>view.slice(),write:value=>{view=value.slice()},
  pan(x,y){view[0]+=x;view[1]+=y},
  orbit(yaw,pitch){view[3]+=yaw;view[4]+=pitch},
  zoom(scale){view[2]*=scale},
  rotatesMap:e=>e.button===0,
  rotationGlide(){}
 })
 const event=(pointerId,clientX,clientY,pointerType='touch',button=0)=>({pointerId,clientX,clientY,pointerType,button})
 return {gestures,event,view:()=>view}
}

test('A single touch pans on both axes without changing the heading or tilt',()=>{
 const {gestures:g,event,view}=map()
 g.down(event(1,10,10))
 g.move(event(1,10,50))
 g.move(event(1,60,50))
 assert.equal(g.up(event(1,60,50)),false)
 assert.deepEqual(view(),[50,40,100,0,0])
})

test('Pinching and turning use one reference view and the remaining finger resumes panning',()=>{
 const {gestures:g,event,view}=map()
 g.down(event(1,50,100))
 g.down(event(2,150,100))
 g.move(event(2,100,200))
 g.move(event(1,100,0))
 assert.deepEqual(view(),[0,0,50,Math.PI/2,0])
 assert.equal(g.up(event(2,100,200)),false)
 g.move(event(1,101,0))
 g.move(event(1,101,30))
 assert.deepEqual(view(),[1,30,50,Math.PI/2,0])
 assert.equal(g.up(event(1,101,30)),false)
})

test('Tap jitter, cancellation and mouse buttons preserve selection and desktop controls',()=>{
 const {gestures:g,event,view}=map()
 g.down(event(1,10,10))
 g.move(event(1,11,11))
 assert.equal(g.up(event(1,11,11)),true)
 g.down(event(1,10,10))
 g.cancel()
 assert.equal(g.up(event(1,10,10)),false)
 g.down(event(2,10,10,'mouse'))
 g.move(event(2,20,30,'mouse'))
 g.up(event(2,20,30,'mouse'))
 g.down(event(2,10,10,'mouse',2))
 g.move(event(2,20,30,'mouse',2))
 assert.deepEqual(view(),[10,20,100,-.06,.1])
})

test('Street zoom locates a detail under the pointer and ignores the skyline',()=>{
 const ground=(x,z)=>.1*x
 const origin={x:5,y:5,z:10}
 const hit=streetAnchor({origin,direction:{x:-.25,y:-.4,z:-1}},ground,0,0,12)
 const t=(5-.8-.1*5)/(.4-.1*.25)
 assert.ok(Math.abs(hit.x-(5-.25*t))<.001&&Math.abs(hit.z-(10-t))<.001)
 for(const y of [.5,-.05,-.09]){
  assert.equal(streetAnchor({origin,direction:{x:0,y,z:-1}},ground,0,0,12),null)
 }
 assert.equal(minMapDistance,3.5)
})
