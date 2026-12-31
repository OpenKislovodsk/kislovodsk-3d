// The orbit is relative to the rider. Only an explicit reset recentres it.
export function tripGaze(){
 let returning=null
 return {
  yaw:0,pitch:0,
  move(dx,dy){
   if(!dx&&!dy)return
   returning=null
   const angle=this.yaw-dx*.006
   this.yaw=Math.atan2(Math.sin(angle),Math.cos(angle))
   this.pitch=Math.max(-Math.PI/2,Math.min(Math.PI/2,this.pitch-dy*.005))
  },
  reset(){
   returning=null
   this.yaw=this.pitch=0
  },
  center(now){
   if(this.yaw||this.pitch)returning={start:now,yaw:this.yaw,pitch:this.pitch}
  },
  step(now){
   if(!returning)return false
   const t=Math.max(0,now-returning.start)/340
   if(t>=1)this.reset()
   else{
    const weight=1-t*t*(3-2*t)
    this.yaw=returning.yaw*weight
    this.pitch=returning.pitch*weight
   }
   return true
  }
 }
}
