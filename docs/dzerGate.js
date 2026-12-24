// West entrance at the Dzerzhinskogo crossing. Stone dimensions estimated
// against the pedestrian and curb in the 2025 street panorama.
export function dzerGate(art,height){
 const x=644.5,z=-509.1
 const stone='#b7a183',cap='#c1ae91',base='#978771',iron='#292d28'
 const gate=art.place(x,height(x,z),z,-Math.PI/2)
 art.level('land',630)
 function rise(u,v=0){
  const [x,y,z]=gate.world(u,0,v)
  return height(x,z)-y
 }
 function pier(u,w,h){
  const y=rise(u)
  gate.box(u,y+h*.5,0,w,h,.56,stone)
  gate.box(u,y+.09,0,w+.11,.18,.64,base)
  gate.box(u,y+h,0,w+.17,.14,.71,cap)
 }
 // Keep the vehicle opening and the pedestrian arch clear at ground level.
 pier(-5.47,.5,2.64);pier(-3.03,.46,2.65);pier(2.98,.58,2.94)
 const center=-4.25,r=.99,spring=1.68
 const deck=rise(center)
 for(let i=0;i<14;i++){
  const angle=i*Math.PI/14,next=(i+1)*Math.PI/14
  const a=center+r*Math.cos(angle),b=center+r*Math.cos(next)
  const y=deck+spring+r*Math.sin(angle),top=deck+spring+r*Math.sin(next)
  gate.box((a+b)/2,(y+top)/2,0,Math.hypot(a-b,y-top)+.015,.29,.54,i%2?stone:cap,0,Math.atan2(top-y,b-a))
 }
 gate.box(center,deck+2.86,0,2.74,.28,.61,stone)
 gate.box(center,deck+3.04,0,2.91,.12,.68,cap)
 gate.box(center,deck+2.84,.316,1.31,.26,.018,'#3d5e79')
 // Join the public pavement to the small pedestrian opening.
 for(let i=0;i<10;i++){
  const v=2.38-i*.44,u=center+Math.max(0,1.2-v)*.53
  gate.box(u,rise(u,v)+.036,v,1.61,.10,.451,i%3?'#a2917d':'#a79784')
 }
 for(const [a,b] of [[-17,-5.47],[2.98,16.2]]){
  const n=Math.ceil((b-a)/3.15)
  for(let i=0;i<n;i++){
   const u=a+(b-a)*i/n,v=a+(b-a)*(i+1)/n,y=rise(u),h=rise(v)
   gate.rod(u,y+.21,0,v,h+.21,0,.32,base)
   for(const rail of [.49,1.48])gate.rod(u,y+rail,0,v,h+rail,0,.046,iron)
   for(let t=u+.16;t<v-.08;t+=.16)gate.box(t,rise(t)+.99,0,.027,1.25,.031,iron)
   if(i)pier(u,.31,1.72)
  }
 }
}
