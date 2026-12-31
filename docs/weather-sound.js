// Rain and thunder are computed once per sample rate and need no download.
const {exp,floor,ceil,min,tanh}=Math
function noise(seed){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2147483648-1}}

// Steady hiss with single drops. The end is folded into the start: no seam.
export function rainBuffer(ctx,seconds=6){
 const rate=ctx.sampleRate,n=floor(rate*seconds),fold=floor(rate*.5),next=noise(7411)
 const raw=new Float32Array(n+fold)
 let low=0,soft=0,drop=0,tone=0
 for(let i=0;i<raw.length;i++){
  const v=next()
  low+=(v-low)*.07;soft+=(v-soft)*.5
  if(next()>.99965){drop=.5+.5*next();tone=.12+.2*(next()+1)}
  drop*=.9955
  raw[i]=(soft-low)*.2+low*.5+drop*Math.sin(i*tone)*.1
 }
 const buffer=ctx.createBuffer(1,n,rate),out=buffer.getChannelData(0)
 for(let i=0;i<n;i++)out[i]=i<fold?raw[i]*(i/fold)+raw[n+i]*(1-i/fold):raw[i]
 return buffer
}
// A crack for a close strike, then several rolling echoes.
export function thunderBuffer(ctx,seconds=6.5){
 const rate=ctx.sampleRate,n=ceil(rate*seconds),next=noise(9127)
 const buffer=ctx.createBuffer(1,n,rate),out=buffer.getChannelData(0)
 const rolls=[[0,1,1.7],[.55,.7,1.5],[1.3,.8,1.1],[2.3,.5,.9],[3.4,.35,.8]]
 let deep=0,mid=0
 for(let i=0;i<n;i++){
  const t=i/rate,v=next()
  deep+=(v-deep)*.011;mid+=(v-mid)*.075
  let body=0
  for(const [at,gain,fade] of rolls)if(t>at)body+=gain*min(1,(t-at)*9)*exp(-(t-at)*fade)
  const crack=exp(-t*9)*min(1,t*400)
  out[i]=tanh(deep*9*body+mid*1.1*body*exp(-t*.9)+(v-mid)*.3*crack)*min(1,(seconds-t)*1.5)
 }
 return buffer
}
// A single firework: the thump of the burst and a short crackle after it.
export function burstBuffer(ctx,seconds=1.9){
 const rate=ctx.sampleRate,n=ceil(rate*seconds),next=noise(4231)
 const buffer=ctx.createBuffer(1,n,rate),out=buffer.getChannelData(0)
 let low=0,spark=0
 for(let i=0;i<n;i++){
  const t=i/rate,v=next()
  low+=(v-low)*.03
  if(t>.25&&next()>.9988)spark=.5+.5*next()
  spark*=.985
  out[i]=tanh(low*7*min(1,t*300)*exp(-t*5.5)+v*.22*exp(-t*26)+v*spark*.16*exp(-t*1.6))*min(1,(seconds-t)*3)
 }
 return buffer
}
