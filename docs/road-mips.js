// Opaque sRGB road maps. Average in linear light and quantize once per level.
const linear=new Uint16Array(256),encode=new Uint8Array(65536)
for(let i=0;i<256;i++){
 const c=i/255
 linear[i]=Math.round(65535*(c<=.04045?c/12.92:((c+.055)/1.055)**2.4))
}
for(let i=0;i<65536;i++){
 const c=i/65535
 encode[i]=Math.round(255*(c<=.0031308?12.92*c:1.055*c**(1/2.4)-.055))
}
export function mipChain(data,width){
 const levels=[{data,width,height:width}]
 while(width>1){
  const n=width>>1,out=new Uint8Array(n*n*4),stride=width*4
  for(let y=0;y<n;y++){
   let p=2*y*stride,d=4*y*n
   for(let x=0;x<n;x++,p+=8,d+=4){
    for(let k=0;k<3;k++){
     const a=p+k,b=a+stride
     out[d+k]=encode[(linear[data[a]]+linear[data[a+4]]+linear[data[b]]+linear[data[b+4]]+2)>>2]
    }
    out[d+3]=255
   }
  }
  levels.push({data:out,width:n,height:n})
  data=out;width=n
 }
 return levels
}
