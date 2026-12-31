import {roadPainter} from './road-paint.js?v=21323'

import {mipChain} from './road-mips.js?v=521'
const on={},buffers=new Map()
let paint
function texture(size){
 const image=new OffscreenCanvas(size,size)
 return [{image,dispose(){}},image.getContext('2d',{alpha:false,willReadFrequently:true})]
}
self.onmessage=({data})=>{
 if(data.init){
  paint=roadPainter(data.init,on,texture)
  self.postMessage({ready:true})
  return
 }
 const {size,x,z,span,real}=data
 on.real=real
 const tx=paint(size,x,z,span,buffers.get(size))
 buffers.set(size,tx)
 if(span===3200){
  // Let the GPU build mipmaps for the large patch, as for a local canvas.
  const bitmap=tx.image.transferToImageBitmap()
  self.postMessage({...data,bitmap},[bitmap])
  return
 }
 const pixels=tx.image.getContext('2d').getImageData(0,0,size,size).data
 const levels=mipChain(new Uint8Array(pixels.buffer),size)
 self.postMessage({...data,levels},levels.map(l=>l.data.buffer))
}
