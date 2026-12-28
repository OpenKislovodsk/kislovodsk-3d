import test from 'node:test'
import assert from 'node:assert/strict'
import {windowSlot} from '../docs/panels.js'

const menu={left:16,right:276,top:12,bottom:499}
test('Directory opens next to expanded tools and sound controls',()=>{
 const settings={left:286,right:652,top:12,bottom:489}
 assert.deepEqual(windowSlot(1280,720,404,686,[menu,settings]),{left:662,top:12})
 assert.deepEqual(windowSlot(1280,720,404,686,[menu,settings],{left:817,top:26}),{left:817,top:26})
 assert.equal(windowSlot(960,720,404,686,[menu,settings]),undefined)
})
test('Snap beside moved or collapsed tools and constrain dragged windows',()=>{
 const right={...menu,left:988,right:1248}
 assert.deepEqual(windowSlot(1280,720,404,686,[right]),{left:574,top:12})
 assert.deepEqual(windowSlot(390,844,300,780,[{...menu,right:54.58}]),{left:65,top:12})
 assert.deepEqual(windowSlot(1280,720,404,686,[menu],{left:1610,top:400}),{left:870,top:28})
})
