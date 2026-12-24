// Frontages and the priority sign on the surveyed bend of Prudnaya Street.
export function pruSouthFrontages(art,height,roads){
 const [,,axis]=roads[1432]
 function roadside(x,offset){
  let i=axis.length-2
  while(i>2&&axis[i-2]<x)i-=2
  const dx=axis[i-2]-axis[i],dz=axis[i-1]-axis[i+1]
  const bearing=Math.atan2(dz,dx)
  return [x-offset*Math.sin(bearing),axis[i+1]+(x-axis[i])*dz/dx+offset*Math.cos(bearing),bearing]
 }
 art.level('land',340)
 // Separate fence runs leave the photographed driveways and parking open.
 for(const [start,end,offset,count,sheet,rib] of [
  [853,861,5.45,4,'#513b33','#5b453b'],
  [899,910,5.8,5,'#4d3831','#584238'],
  [943,950,7.5,4,'#365952','#42645c']
 ]){
  let [x,z]=roadside(start,offset)
  for(let i=0;i<count;i++){
   const [nextX,nextZ]=roadside(start+(end-start)*(i+1)/count,offset)
   const ground=height(x,z),rise=height(nextX,nextZ)-ground
   const length=Math.hypot(nextX-x,nextZ-z),roll=Math.atan2(rise,length)
   const panel=art.place(x,ground,z,Math.atan2(nextZ-z,nextX-x))
   panel.box(length/2,.12+rise/2,0,length+.02,.36,.27,'#948b7d',0,roll)
   panel.box(length/2,1.07+rise/2,0,length+.018,1.57,.081,sheet,0,roll)
   const ribCount=Math.ceil(length/.15)
   for(let j=0;j<ribCount;j++){
    const fraction=(j+.5)/ribCount
    panel.box(length*fraction,1.07+rise*fraction,-.047,.035,1.54,.027,rib,0,roll)
   }
   panel.box(0,.91,0,.078,1.92,.102,sheet)
   if(i===count-1)panel.box(length,.91+rise,0,.078,1.92,.102,sheet)
   x=nextX
   z=nextZ
  }
 }
 // Sign 2.1 faces eastbound drivers on the south verge, before the junction.
 const [signX,signZ,along]=roadside(947,4.65)
 const post=art.place(signX,height(signX,signZ),signZ,along+Math.PI/2)
 post.cyl(0,1.15,0,.066,2.3,'#898780')
 for(const [size,depth,color] of [[.57,0,'#74736d'],[.535,.029,'#f2eee0'],[.422,.047,'#b4a36b'],[.395,.053,'#deca75']]){
  post.box(0,2.18,depth,size,size,.013,color,0,Math.PI/4)
 }
 art.level('trees',365)
 for(const [along,offset,scale] of [[894,-7.85,1],[904,-8.5,.82]]){
  const [x,z,bearing]=roadside(along,offset)
  const bush=art.place(x,height(x,z),z,bearing,scale)
  bush.part('hedge',-.8,.78,0,2.42,1.77,1.82,'#4d6531',.1)
  bush.part('hedge',.52,.93,-.18,2.5,2.02,1.86,'#5f773a',-.27)
  bush.part('hedge',1.4,.59,.55,1.92,1.46,1.48,'#536d36',.26)
 }
 art.level('land')
}
