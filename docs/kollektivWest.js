// Frontage details on the western stretch of Kollektivnaya.
function point(roads,x,offset){
 const path=roads[179][2]
 const i=x<=path[4]?2:4
 const dx=path[i+2]-path[i],dz=path[i+3]-path[i+1],angle=Math.atan2(dz,dx)
 return [x-offset*Math.sin(angle),path[i+1]+(x-path[i])*dz/dx+offset*Math.cos(angle),angle]
}

export function paintKollektivWest(c,map,real){
 c.save()
 c.lineJoin='round'
 c.lineCap='butt'
 c.strokeStyle=real?'#807d78':'#95928b'
 c.lineWidth=1.17
 c.beginPath()
 c.moveTo(...point(map.r,754.5,-3.92).slice(0,2))
 for(const [x,offset] of [[761,-4.03],[767,-3.99],[774,-4.02],[778,-4.06]]){
  c.lineTo(...point(map.r,x,offset).slice(0,2))
 }
 c.stroke()
 c.restore()
}

export function kollektivWest(art,height,map){
 function span(a,b,offset,draw){
  const [x,z]=point(map.r,a,offset),[u,v]=point(map.r,b,offset)
  const y=height(x,z),rise=height(u,v)-y,w=Math.hypot(u-x,v-z),tilt=Math.atan2(rise,w)
  draw(art.place((x+u)/2,y+rise/2,(z+v)/2,Math.atan2(v-z,u-x)),w,rise,Math.hypot(w,rise),tilt)
 }
 art.level('land',345)
 // The masonry and gates leave breaks at the access points along both sides.
 for(const [a,b,d] of [[709,714.55,-5.5],[718.0,721.3,-5.5],[729.2,733.05,-5.38],
  [737.3,743.7,-5.35]]){
  const n=Math.ceil((b-a)/2.05)
  for(let i=0;i<n;i++)span(a+(b-a)*i/n,a+(b-a)*(i+1)/n,d,(p,w,rise,length,tilt)=>{
   p.part('box',0,.27,0,length+.026,.72,.42,'#9e8c74',0,tilt)
   for(let j=0;j<3;j++)for(let k=0;k<3;k++){
    const t=(k+.52)/3-.5
    p.part('stone',w*t,.11+j*.192+t*rise,.207,w*.355,.237,.149,
     ['#ae9d82','#9f8f78','#b1a38b'][(i+j+k)%3],0,tilt)
   }
   p.part('box',0,1.12,0,length-.032,.99,.07,i%2?'#81827d':'#8a8b86',0,tilt)
   p.box(-w/2,1.11-rise/2,.045,.064,1.05,.079,'#787975')
   for(let u=-w/2+.11;u<w/2-.07;u+=.135)p.box(u,1.12+u*rise/w,.044,.034,.98,.039,'#747772')
  })
 }
 function gate(a,b,d,col,ridge,post){
  span(a,b,d,(p,w,rise,length,tilt)=>{
   p.part('box',0,.94,0,length-.074,1.81,.083,col,0,tilt)
   const outward=d<0?1:-1
   for(let u=-w/2+.085;u<w/2;u+=.16)p.box(u,.94+u*rise/w,outward*.052,.035,1.77,.034,ridge)
   p.box(0,.95,outward*.061,.05,1.83,.036,ridge)
   p.box(-.17,.90,outward*.086,.07,.11,.07,'#3f403b')
   for(const s of [-1,1]){
    p.box(s*w/2,1+s*rise/2,0,.28,2.08,.33,post)
    p.box(s*w/2,2.05+s*rise/2,0,.36,.11,.39,'#aaa18e')
   }
  })
 }
 gate(714.55,718,-5.5,'#775a4d','#6b5047','#aa9d85')
 gate(733.05,737.3,-5.38,'#76594d','#654e46','#a89b83')
 for(const [a,b] of [[710.35,712],[716.1,719.1],[723.5,727.65],[731.8,735.8],[740.0,744.2]])span(a,b,5.24,(p,w,rise,length,tilt)=>{
  p.part('box',0,.81,0,length+.025,1.77,.375,'#bba784',0,tilt)
  for(let i=0;i<9;i++)p.part('box',0,.052+i*.194,-.193,length-.045,.019,.019,'#a3977e',0,tilt)
  p.part('box',0,1.72,0,length+.04,.12,.45,'#c8b79b',0,tilt)
 })
 for(const [a,b] of [[712,716.1],[719.1,723.5],[727.65,731.8],[735.8,740]])gate(a,b,5.24,'#455c4f','#3c5147','#bca783')

 for(const [a,b] of [[755.2,761.4],[765.5,770.1],[774.2,778.2]])span(a,b,-5.68,(p,w,rise,length,tilt)=>{
  p.part('box',0,.88,0,length+.035,1.89,.34,'#bea98c',0,tilt)
  p.part('box',0,1.83,0,length+.05,.12,.44,'#c2b6a2',0,tilt)
  p.part('box',0,.16,.186,length,.33,.065,'#a5937d',0,tilt)
 })
 for(const [a,b] of [[761.4,765.5],[770.1,774.2]])gate(a,b,-5.68,'#555852','#4b504a','#bbab94')

 art.level('trees',575)
 for(const [i,[x,offset]] of [[752.4,6.3],[757.6,6.57],[761.3,6.75],[766,6.63],[772.4,6.22],[776.9,6.58]].entries()){
  const [u,z]=point(map.r,x,offset),p=art.place(u,height(u,z),z,i*.71)
  p.part('hedge',-.22,.74,0,3.76,1.66,2.45,i%2?'#4a693d':'#526e40')
  p.part('hedge',.76,1.08,.38,2.13,1.62,1.87,i%2?'#5b7747':'#456337')
 }
 const [x,z,angle]=point(map.r,769,8.1),spruce=art.place(x,height(x,z),z,angle)
 spruce.cyl(0,4.45,0,.37,9,'#6a5240')
 for(let i=0;i<6;i++){
  const spread=5.55-i*.77,y=4.65+i*1.13
  spruce.part('spire',0,y,0,spread,3.48-i*.19,spread,i%2?'#395f47':'#315641')
 }
 art.level('land')
}
