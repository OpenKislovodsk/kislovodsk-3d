import test from 'node:test'
import assert from 'node:assert/strict'
import {gpuMeter} from '../docs/gpu-meter.js'

test('The meter follows buffers and textures without changing the calls',()=>{
 let bound=null
 const calls=[]
 const call=name=>function(...args){calls.push([name,...args]);return name}
 const gl={drawingBufferWidth:100,drawingBufferHeight:100,getParameter:()=>bound}
 for(const name of ['bufferData','deleteBuffer','texStorage2D','texStorage3D','texImage2D','deleteTexture','renderbufferStorage','renderbufferStorageMultisample','deleteRenderbuffer'])gl[name]=call(name)
 const meter=gpuMeter(gl),a={},b={},c={}
 bound=a
 assert.equal(gl.bufferData(0x8892,new Float32Array(100),0x88E4),'bufferData')
 assert.equal(meter.total.buffers,400)
 gl.bufferData(0x8892,1000,0x88E4)
 assert.equal(meter.total.buffers,1000)
 bound=b
 gl.texStorage2D(0x0DE1,11,0x8C43,1024,1024)
 assert.equal(Math.round(meter.total.textures),Math.round(1024*1024*4*4/3))
 gl.texImage2D(0x0DE1,0,0x1908,0x1908,0x1401,{width:10,height:20})
 assert.equal(meter.total.textures,800)
 bound=c
 gl.renderbufferStorageMultisample(0x8D41,4,0x88F0,10,10)
 assert.equal(meter.total.targets,1600)
 gl.deleteBuffer(a);gl.deleteTexture(b);gl.deleteRenderbuffer(c);gl.deleteBuffer({})
 assert.deepEqual([meter.total.buffers,meter.total.textures,meter.total.targets],[0,0,0])
 assert.ok(meter.total.peak>5000000)
 assert.equal(calls.length,9)
})
