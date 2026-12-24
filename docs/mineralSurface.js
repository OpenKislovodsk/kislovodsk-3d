// Existing asphalt gives way to weathered concrete strips east of Kislovodskaya.
export function paintMineral(c,roads,real,fine){
 const [, ,line]=roads[186]
 const [u,v,x,z,a,b]=line
 const angle=Math.atan2(v-z,u-x),length=Math.hypot(u-x,v-z)
 const approach=Math.hypot(a-x,b-z),first=Math.hypot(1556-x,(1556-x)*Math.tan(angle))
 c.save()
 c.translate(x,z)
 c.rotate(angle)
 const gravel=real?'#a19481':'#b6aa93', worn=real?'#85817a':'#a49e92'
 c.fillStyle=gravel;c.fillRect(-approach+8,-2.86,approach-8+first,5.72)
 c.fillStyle=worn;c.fillRect(-approach+7,-2.58,approach-7+first,5.16)

 const panels=real?['#98958c','#9c998f','#a29d92','#918d84']:['#b4ada0','#bbb3a4','#b8b1a2','#afa99a']
 const concreteStart=-80,concreteEnd=Math.min(2.5,length)
 for(let strip=0;strip<3;strip++){
  for(let i=0;i<24;i++){
   const start=concreteStart+i*3.6+(strip%2)*.71
   const end=Math.min(start+3.58,concreteEnd)
   if(end<=start)break
   const y=-2.46+strip*1.64
   c.fillStyle=panels[(strip*7+i*3)%panels.length]
   c.fillRect(start,y,end-start,1.61)
   if(!fine)continue
   const seed=i*17+strip*23
   c.strokeStyle='#605a515e';c.lineWidth=.035
   c.beginPath()
   c.moveTo(start+.43+(seed%7)*.2,y+.05)
   c.lineTo(start+.29+(seed%9)*.16,y+.56)
   c.lineTo(start+.56+(seed%8)*.20,y+1.03)
   c.lineTo(start+.70+(seed%7)*.18,y+1.55);c.stroke()
  }
 }
 c.restore()
}
