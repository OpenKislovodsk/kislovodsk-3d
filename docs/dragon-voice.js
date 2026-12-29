// Original two-layer creature scream and turbulent flame. Render once per
// sample rate, then play through the city's normal mixer and mute controls.
export function breathBuffer(ctx,cry){
 const rate=ctx.sampleRate
 const buffer=ctx.createBuffer(1,Math.ceil(rate*2.7),rate)
 const out=buffer.getChannelData(0),tau=Math.PI*2
 let seed=3391,low=0,air=0,phase=0,sub=0
 for(let i=0;i<out.length;i++){
  const t=i/rate
  seed=(Math.imul(seed,1664525)+1013904223)>>>0
  const noise=seed/2147483648-1
  low+=(noise-low)*.042
  air+=(noise-air)*.41
  const onset=1-Math.exp(-t*14),tail=Math.min(1,(2.7-t)*1.6)
  let v
  if(cry){
   const f=(175+730*(1-Math.exp(-t*9))*Math.exp(-t*.55)+81*Math.sin(t*5)+29*Math.sin(t*39))
   phase+=tau*f*(1+.12*low)/rate
   sub+=tau*(f*.481+7*Math.sin(t*17))/rate
   const grit=Math.sin(phase+.51*Math.sin(phase*2)+low*.63)
   v=(grit*.33+.14*Math.sin(phase*2.07)+.18*Math.sin(sub)+.23*(air-low))*
    (.86+.14*Math.sin(t*46))*Math.exp(-t*.52)
  }else{
   const flutter=.75+.17*Math.sin(t*13)+.08*Math.sin(t*55)
   v=(low*3+air*.24)*flutter
  }
  out[i]=Math.tanh(v)*onset*tail*tail
 }
 return buffer
}
