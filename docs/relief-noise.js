import * as T from './three.module.min.js'

// Seamless six-octave value noise, evaluated once per page instead of per
// cloud sample per pixel. Mipmaps filter the fine octaves near the horizon.
let texture
export function reliefNoise(){
 if(texture)return texture
 const size=512,values=new Float32Array(size*size)
 let seed=673
 for(let n=16;n<=size;n*=2){
  const grid=Float32Array.from({length:n*n},()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296))
  const step=i=>{const f=i*n/size%1;return f*f*(3-2*f)}
  for(let y=0;y<size;y++){
   const j=Math.floor(y*n/size),a=j*n,b=((j+1)%n)*n,f=step(y)
   for(let x=0;x<size;x++){
    const u=Math.floor(x*n/size),v=(u+1)%n,t=step(x)
    const p=grid[a+u]*(1-t)+grid[a+v]*t,q=grid[b+u]*(1-t)+grid[b+v]*t
    values[y*size+x]+=(p+(q-p)*f)*8/n
   }
  }
 }
 texture=new T.DataTexture(Uint8Array.from(values,x=>Math.round(x*255)),size,size,T.RedFormat)
 texture.wrapS=texture.wrapT=T.RepeatWrapping
 texture.generateMipmaps=true
 texture.minFilter=T.LinearMipmapLinearFilter;texture.magFilter=T.LinearFilter
 texture.needsUpdate=true
 return texture
}
