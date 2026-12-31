// Alpha-tested foliage loses area each time its texture is halved, so a
// crown goes bald with distance. Rescale the alpha of every level until the
// same share of texels passes the cutout. The idea follows ProcThreeTree,
// MIT, Copyright (c) 2026 SamG-Coder and contributors. See NOTICE.md.
export function halve(src,w,h){
 const W=Math.max(1,w>>1),H=Math.max(1,h>>1),out=new Uint8ClampedArray(W*H*4)
 const right=w>1?4:0,down=h>1?w*4:0
 for(let y=0,k=0;y<H;y++)for(let x=0;x<W;x++,k+=4){
  const i=(y*(h>1?2:1)*w+x*(w>1?2:1))*4
  const at=[i,i+right,i+down,i+right+down]
  const alpha=src[at[0]+3]+src[at[1]+3]+src[at[2]+3]+src[at[3]+3]
  for(let c=0;c<3;c++){
   let sum=0
   for(const j of at)sum+=src[j+c]*(alpha?src[j+3]:1)
   out[k+c]=sum/(alpha||4)
  }
  out[k+3]=alpha/4
 }
 return out
}

export function coverage(data,w,from,to,cutoff){
 let n=0
 for(let i=from*w*4+3;i<to*w*4;i+=4)if(data[i]>=cutoff)n++
 return n/Math.max(1,(to-from)*w)
}

// Bands are fractions of the height. The needles, the broad leaves and the
// plan view share one canvas and must not dilute each other.
export function leafMips(data,w,h,cutoff,bands=[0,1]){
 const limit=Math.ceil(cutoff*255),levels=[]
 const target=bands.slice(1).map((b,i)=>coverage(data,w,Math.round(bands[i]*h),Math.round(b*h),limit))
 let raw=data
 while(w>1||h>1){
  raw=halve(raw,w,h)
  w=Math.max(1,w>>1);h=Math.max(1,h>>1)
  const level=raw.slice()
  target.forEach((share,i)=>{
   const from=Math.round(bands[i]*h),to=Math.round(bands[i+1]*h)
   if(to<=from||!share)return
   const histogram=new Uint32Array(256)
   for(let k=from*w*4+3;k<to*w*4;k+=4)histogram[raw[k]]++
   const wanted=Math.max(1,Math.round(share*(to-from)*w))
   let seen=0,threshold=255
   for(;threshold>1;threshold--){
    seen+=histogram[threshold]
    if(seen>=wanted)break
   }
   const gain=Math.min(4,limit/threshold)
   for(let k=from*w*4+3;k<to*w*4;k+=4)level[k]=raw[k]*gain
  })
  levels.push({data:level,width:w,height:h})
 }
 return levels
}

// Transparent texels are black in a canvas. Paint them with the mean leaf
// tone so filtered edges do not turn into dark outlines.
export function applyLeafMips(texture,cutoff,bands){
 const canvas=texture.image,g=canvas?.getContext?.('2d')
 if(!g?.getImageData||typeof ImageData==='undefined')return texture
 const {width:w,height:h}=canvas
 const pixels=g.getImageData(0,0,w,h),{data}=pixels
 const sum=[0,0,0];let n=0
 for(let i=0;i<data.length;i+=16)if(data[i+3]>200){
  for(let c=0;c<3;c++)sum[c]+=data[i+c]
  n++
 }
 if(!n)return texture
 for(let i=0;i<data.length;i+=4)if(data[i+3]<8)for(let c=0;c<3;c++)data[i+c]=sum[c]/n
 texture.image=pixels
 texture.mipmaps=[pixels,...leafMips(data,w,h,cutoff,bands).map(m=>new ImageData(m.data,m.width,m.height))]
 texture.generateMipmaps=false
 texture.needsUpdate=true
 return texture
}
