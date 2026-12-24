// A surveyed stretch of precast panels on the uphill side of Verkhne-Donskaya.
export function upperDonPanels(art,height,roads){
 const [,,axis]=roads[2577]
 const edge=[]
 const north=2640,south=2696
 for(let i=axis.length-2;i>0;i-=2){
  const [x,z]=axis.slice(i,i+2)
  const [nextX,nextZ]=axis.slice(i-2,i)
  const start=Math.max(north,z),end=Math.min(south,nextZ)
  if(start>=end)continue
  const xAt=value=>x+(nextX-x)*(value-z)/(nextZ-z)-(10-.063*(value-north))
  if(!edge.length)edge.push([xAt(start),start])
  edge.push([xAt(end),end])
 }
 const panels=['#b7b4a8','#bab7ad','#b6b3a9']
 art.level('land',380)
 for(let i=1;i<edge.length;i++){
  const [x,z]=edge[i-1],[nextX,nextZ]=edge[i]
  const dx=nextX-x,dz=nextZ-z,length=Math.hypot(dx,dz)
  const yaw=Math.atan2(dz,dx),count=Math.ceil(length/2.8),width=length/count
  for(let j=0;j<count;j++){
   const start=j/count,end=(j+1)/count
   const footX=x+dx*start,footZ=z+dz*start
   const y=height(footX,footZ),rise=height(x+dx*end,z+dz*end)-y
   const frame=art.place(footX,y,footZ,yaw)
   const face=rise/2,slope=Math.atan2(rise,width),baseDepth=.24+Math.abs(rise)
   frame.box(width/2,.19+face,0,width+.015,.55+baseDepth,.28,'#a09e91',0,slope)
   frame.box(width/2,1.25+face,0,width-.12,1.82,.22,panels[(i+j)%panels.length],0,slope)
   frame.box(width/2,2.17+face,0,width-.11,.075,.26,'#c8c4b7',0,slope)
   for(let row=0;row<3;row++){
    for(let column=0;column<5;column++){
     const u=width*(column+.5+.19*(row%2))/5
     frame.box(u,.75+.47*row+rise*u/width,-.111,.25,.25,.055,
      (row+column)%3===0?'#c1bdb0':'#bdb9ad',0,Math.PI/4)
    }
   }
   frame.box(0,1.06,0,.23,2.34,.36,'#a8a699')
   frame.box(0,2.28,0,.27,.13,.40,'#c1bdb0')
   if(i===edge.length-1&&j===count-1){
    frame.box(width,1.06+rise,0,.23,2.34,.36,'#a8a699')
    frame.box(width,2.28+rise,0,.27,.13,.40,'#c1bdb0')
   }
  }
 }
 art.level('land')
}
