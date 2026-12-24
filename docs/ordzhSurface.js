// Compacted gravel and remnants of pavement on the surveyed residential section.
export function paintOrdzhSurface(c,roads,real,fine){
 const path=roads[299][2]
 c.save()
 for(let i=2;i<path.length;i+=2){
  const x0=path[i-2],z0=path[i-1],dx=path[i]-x0,dz=path[i+1]-z0,length=Math.hypot(dx,dz)
  const angle=Math.atan2(dz,dx),ux=dx/length,uz=dz/length
  for(let s=3,k=0;s<length-2;s+=3.4,k++){
   const x=x0+s*ux,z=z0+s*uz
   const worn=x>665&&x<750&&(k*13+i*7)%11<6
   if(!fine&&!worn)continue
   c.save()
   c.translate(x,z)
   c.rotate(angle)
   if(worn){
    const along=.6+((k*29+i*31)%17)*.073
    const across=.48+((k*41+i*17)%19)*.046
    const side=((k*17+i*13)%13-6)*.22
    const shift=((k*37+i*11)%17-8)*.13
    c.fillStyle=real?'#736f645c':'#857d715c'
    c.beginPath()
    for(const [u,v] of [[-1.69,-.33],[-1.18,-1.54],[.13,-1.85],[1.61,-.72],[1.22,1.44],[-.28,1.51],[-1.46,.75]]){
     c.lineTo(u*along+shift,v*across+side+u*.13)
    }
    c.closePath()
    c.fill()
   }
   if(fine){
    for(let j=0;j<6;j++){
     const u=((j*37+k*17+i)%100)/36-1.35
     const v=((j*41+k*31+i*13)%100)/20.5-2.43
     c.fillStyle=(j+k)%2?'#d6c6a55c':'#5b554338'
     c.fillRect(u,v,.11+(j%3)*.05,.08+(k%3)*.05)
    }
   }
   c.restore()
  }
 }
 c.restore()
}
