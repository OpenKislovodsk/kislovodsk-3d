// Short frontages in the 2025 panoramas of the bend near Olkhovskaya 80A.
export function olSouthFrontages(art,height,roads){
 const [,,axis]=roads[1397]
 function verge(x,offset){
  let i=0
  while(axis[i+2]<x)i+=2
  const dx=axis[i+2]-axis[i],dz=axis[i+3]-axis[i+1]
  const t=Math.atan2(dz,dx)
  return [x-offset*Math.sin(t),axis[i+1]+(x-axis[i])*dz/dx+offset*Math.cos(t)]
 }
 function panels(start,end,offset,count,draw){
  let [x,z]=verge(start,offset)
  for(let i=0;i<count;i++){
   const [nextX,nextZ]=verge(start+(end-start)*(i+1)/count,offset)
   const y=height(x,z),rise=height(nextX,nextZ)-y
   const w=Math.hypot(nextX-x,nextZ-z)
   const frame=art.place(x,y,z,Math.atan2(nextZ-z,nextX-x))
   draw(frame,w,rise,i)
   x=nextX;z=nextZ
  }
 }
 art.level('land',360)
 // The 40 km/h limit and hump warning share the post near the riverside bend.
 const [signX,signZ]=verge(684,3.88)
 const bearing=Math.atan2(axis[3]-axis[1],axis[2]-axis[0])+Math.PI/2
 const post=art.place(signX,height(signX,signZ),signZ,bearing)
 const red='#b7352a',white='#f4f1e8',ink='#202326'
 post.cyl(0,1.36,0,.07,2.73,'#787975')
 for(const [diameter,color,depth] of [[.66,red,0],[.53,white,.032]]){
  post.part('cyl',0,1.91,depth,diameter,.03,diameter,color,0,0,0,Math.PI/2)
 }
 post.sign(0,1.91,.05,.36,.28,'40',ink,'#d5d2c9',true)
 for(let row=0;row<20;row++){
  const y=2.32+row*.028,width=.76-row*.037
  post.box(0,y,0,width,.031,.038,red)
  if(row>2&&width>.23)post.box(0,y,.022,width-.19,.03,.012,white)
 }
 post.part('orb',0,2.474,.034,.38,.127,.024,ink)
 // A short sheet-metal boundary on the river side, with unpaved bank beyond.
 panels(743.5,757.5,-4.3,6,(f,w,rise,i)=>{
  f.rod(0,-.05,0,0,1.17,0,.075,'#655c52')
  if(i===5)f.rod(w,rise-.05,0,w,rise+1.17,0,.075,'#655c52')
  f.box(w/2,.51+rise/2,0,w+.015,1.14,.075,'#535b60',0,Math.atan2(rise,w))
  for(let i=0;i<12;i++){
   const u=w*(i+.5)/12
   f.box(u,.51+u*rise/w,.044,.042,1.11,.032,i%3?'#5a6267':'#464f54')
  }
 })
 // Uphill concrete block wall, with brown infill between light brick piers.
 // Stop before the pullout and leave the approaches at both ends open.
 panels(770,789,4.45,10,(f,w,rise,i)=>{
  const slope=Math.atan2(rise,w)
  f.box(w/2,.63+rise/2,0,w+.026,1.52,.46,'#a8a092',0,slope)
  for(let j=0;j<3;j++){
   const h=.2+j*.47
   f.rod(0,h,-.234,w,h+rise,-.234,.027,'#746f65')
   const u=w*(j%2?.69:.37)
   f.rod(u,h+u*rise/w,-.237,u,h+.47+u*rise/w,-.237,.024,'#817a6e')
  }
  f.box(w/2,1.405+rise/2,0,w+.04,.085,.49,'#b1a99b',0,slope)
  f.box(w/2,2+rise/2,0,w-.11,1.18,.1,'#514139',0,slope)
  for(let j=0;j<14;j++){
   const u=w*(j+.5)/14
   f.box(u,2+u*rise/w,-.063,.036,1.18,.034,j%3?'#5b4a41':'#43372f')
  }
  f.box(0,2.09,0,.225,1.38,.31,'#c6af86')
  for(let j=0;j<9;j++)f.box(0,1.46+j*.144,-.157,.228,.018,.016,'#97876d')
  if(i===9)f.box(w,2.09+rise,0,.225,1.38,.31,'#c6af86')
 })
 art.level('land')
}
