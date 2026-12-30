// Lowers the resolution of the 3D picture when frames stay slow. A step is
// kept only if it really helps: a phone in low power mode or a busy processor
// gains nothing from fewer pixels, so the sharp picture comes back.
const steps=[1,.85,.72]
export function autoQuality({slow=40,fast=56,window=1500}={}){
 let step=0,start=0,last=0,frames=0,bad=0,good=0
 let trial=null,settle=false,blocked=0,raised=-Infinity
 function reset(){start=frames=bad=good=0;settle=false}
 function measured(t,fps){
  if(settle){settle=false;return}
  if(trial!==null){
   if(fps<trial*1.08){step--;blocked=t+120000;settle=true}
   trial=null;bad=good=0
   return
  }
  if(fps<slow){
   good=0
   if(++bad<2||step===steps.length-1||t<blocked)return
   if(t-raised<15000)blocked=t+120000
   trial=fps;step++;bad=0;settle=true
  }else{
   bad=0
   if(fps<fast||!step||t<blocked)good=0
   else if(++good>=14){step--;good=0;raised=t;settle=true}
  }
 }
 return {
  get scale(){return steps[step]},
  reset,
  tick(t){
   // Loading, a hidden tab or a single long pause says nothing about speed.
   if(!start||t-last>400){start=last=t;frames=0;return}
   last=t;frames++
   if(t-start<window)return
   const fps=1000*frames/(t-start)
   start=t;frames=0
   measured(t,fps)
  }
 }
}
