// Observed sections of fencing near houses 44Б, 81 and 103 on Piatigorskaya.
// Heights and offsets are estimates from the street panorama.
export function pyatRoad(art,height,roads){
 const {atan2,ceil,cos,hypot,sin}=Math
 const road=roads[264][2]
 const corrugate='#a7a79c',plinth='#bbb6a5',concrete='#bdbab0'
 const stone=['#ab9777','#b9a481','#a78f6f','#b3a083']
 function along(x,offset){
  let i=0
  while(i+4<road.length&&x<road[i+2])i+=2
  const dx=road[i]-road[i+2],dz=road[i+1]-road[i+3],angle=atan2(dz,dx)
  const z=road[i+1]+(x-road[i])*dz/dx
  return [x-offset*sin(angle),z+offset*cos(angle)]
 }
 function bays(start,end,offset,width,draw){
  const count=ceil((end-start)/width)
  for(let i=0;i<count;i++){
   const [x,z]=along(start+(end-start)*i/count,offset)
   const [u,v]=along(start+(end-start)*(i+1)/count,offset)
   const y=height(x,z),rise=height(u,v)-y,length=hypot(u-x,v-z)
   const part=art.place((x+u)/2,y+rise/2,(z+v)/2,atan2(v-z,u-x))
   draw(part,length,rise,i)
  }
 }
 art.level('public',280)
 for(const [start,end] of [[2031,2053],[2084,2110]]){
  bays(start,end,3.76,2.1,(part,length,rise)=>{
   const pitch=atan2(rise,length),span=hypot(length,rise)
   part.part('box',0,.16,0,span+.03,.48,.27,plinth,0,pitch)
   part.part('box',0,.99,0,span+.02,1.39,.075,corrugate,0,pitch)
   const ribs=ceil(length/.14)
   for(let k=0;k<ribs;k++){
    const t=(k+.5)/ribs-.5
    part.box(length*t,.99+rise*t,-.046,.049,1.35,.035,'#999b92')
   }
  })
 }
 for(const [start,end] of [[1865,1886],[1917,1944],[1974,2000]]){
  bays(start,end,3.9,2.15,(part,length,rise)=>{
   const pitch=atan2(rise,length)
   part.part('box',0,.73,0,hypot(length,rise)-.025,1.65,.16,concrete,0,pitch)
   part.box(-length/2,.79-rise/2,0,.14,1.84,.24,'#a9a69c')
  })
 }
 // Leave breaks at the side road and the entrances seen between wall sections.
 for(const [start,end,h] of [[1925,1941,.67],[1978,2003,.94],[2036,2051,1.04],[2087,2110,.93]]){
  bays(start,end,-4.24,.68,(part,length,rise,i)=>{
   const pitch=atan2(rise,length)
   const top=h+((i*7)%5-2)*.025
   part.part('box',0,top*.5-.055,0,hypot(length,rise)+.055,top+.19,.38,'#a9997d',0,pitch)
   for(let row=0;row<3;row++){
    const shift=(row%2-.5)*length*.23
    part.part('stone',shift,(row+.5)*top/3,.17,length*.94,top*.38,.18,stone[(row+i)%stone.length],0,pitch)
   }
  })
 }
 art.level('land')
}
