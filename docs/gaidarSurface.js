// The unmarked surface in the 2025 street survey is weathered asphalt.
export function paintGaidarSurface(c,roads,real,fine){
 const [width,,line]=roads[2313]
 c.save()
 c.beginPath()
 c.moveTo(line[0],line[1])
 for(let i=2;i<line.length;i+=2)c.lineTo(line[i],line[i+1])
 c.lineWidth=width-.32
 c.lineJoin='round'
 c.strokeStyle=real?'rgba(155,145,126,.62)':'rgba(166,157,141,.6)'
 c.stroke()
 if(fine){
  c.strokeStyle='rgba(73,66,57,.37)'
  c.lineWidth=.058
  for(let i=4;i<line.length;i+=2){
   const x=line[i-2],z=line[i-1],dx=line[i]-x,dz=line[i+1]-z
   const len=Math.hypot(dx,dz),ux=dx/len,uz=dz/len
   for(let s=6;s<len-5;s+=8.2){
    const k=Math.sin(s*1.81+i),u=x+s*ux,v=z+s*uz
    c.beginPath()
    c.moveTo(u-uz*1.34,v+ux*1.34)
    c.lineTo(u+ux*k-uz*.12,v+uz*k+ux*.12)
    c.lineTo(u+ux*.43+uz*1.48,v+uz*.43-ux*1.48)
    c.stroke()
   }
  }
 }
 c.restore()
}
