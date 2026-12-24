// The surveyed verge beside the paved park boundary east of the junction.
// Follow the mapped road's bends while keeping the plinth behind its shoulder.
export function pruParkBorder(art,height,roads){
 const [,,axis]=roads[1093],edge=[]
 const west=1466,east=1580,setback=4.6
 for(let i=axis.length-2;i>0;i-=2){
  const x=axis[i],z=axis[i+1],nextX=axis[i-2],nextZ=axis[i-1]
  const start=Math.max(west,x),end=Math.min(east,nextX)
  if(start>=end)continue
  const span=nextX-x,slope=(nextZ-z)/span
  if(!edge.length)edge.push([start,z+(start-x)*slope-setback])
  edge.push([end,z+(end-x)*slope-setback])
 }
 art.level('land',390)
 const concrete='#a9a69b',cap='#c2beb4',metal='#b6bdba'
 for(let i=1;i<edge.length;i++){
  const [x,z]=edge[i-1],[nextX,nextZ]=edge[i]
  const dx=nextX-x,dz=nextZ-z,length=Math.hypot(dx,dz),yaw=Math.atan2(dz,dx)
  const count=Math.ceil(length/2.62)
  for(let n=0;n<count;n++){
   const t=n/count,u=(n+1)/count,w=length/count
   const footX=x+t*dx,footZ=z+t*dz,y=height(footX,footZ)
   const rise=height(x+u*dx,z+u*dz)-y,roll=Math.atan2(rise,w)
   const panel=art.place(footX,y,footZ,yaw)
   panel.box(w/2,.12+rise/2,0,w+.012,.36,.34,concrete,0,roll)
   panel.box(w/2,.318+rise/2,0,w+.018,.061,.391,cap,0,roll)
   for(const h of [.45,1.5])panel.rod(0,h,0,w,h+rise,0,.044,metal)
   panel.box(0,.99,0,.113,1.43,.116,metal)
   const bars=Math.round(w/.16)
   for(let j=1;j<bars;j++){
    const f=j/bars
    panel.box(f*w,1.026+f*rise,0,.026,1.185,.03,metal)
   }
   if(i===edge.length-1&&n===count-1){
    panel.box(w,.99+rise,0,.113,1.43,.116,metal)
   }
  }
 }
 art.level('land')
}
