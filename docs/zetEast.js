// Клары Цеткин до Дзержинского. Пролёты и отделка фасадов приблизительные.
export function zetEast(art,height,r,p,b){
 const {hypot,atan2,ceil,PI,cos,sin}=Math
 const road=r[63][2],iron='#393c39',sand='#cfb27e',cap='#d9c9ab',gas='#e7b845'
 function point(x,d){
  let i=road.indexOf(430)
  while(road[i+2]<x)i+=2
  const slope=(road[i+3]-road[i+1])/(road[i+2]-road[i])
  const offset=d<0?d-Math.min(3.35,Math.max(0,(x-660)*.09)):d*hypot(1,slope)
  const z=road[i+1]+(x-road[i])*slope+offset
  return [x,height(x,z),z]
 }
 function run(start,end,d,type){
  const n=ceil((end-start)/3.1)
  let [x,y,z]=point(start,d)
  for(let j=1;j<=n;j++){
   const [u,h,v]=point(start+(end-start)*j/n,d)
   const w=hypot(u-x,v-z),f=art.place((u+x)/2,(y+h)/2,(v+z)/2,atan2(v-z,u-x))
   if(type==='sand'||type==='blocks'){
    const warm=type==='sand',rows=warm?9:5,dy=warm?.21:.44
    f.box(0,rows*dy/2-.3,0,w+.02,rows*dy+.6,.29,warm?'#907958':'#787976')
    for(let k=0;k<rows;k++){
     const split=(k%2?.28:-.28)*w
     for(const side of [-1,1]){
      const edge=side*w/2
      f.box((edge+split)/2,(k+.5)*dy,0,Math.abs(edge-split)-.022,dy-.02,.34,
       warm?[sand,'#bea372','#d5bc8b'][(k+j+side+1)%3]:k%2?'#a7a49c':'#afafa8')
     }
    }
    f.box(0,rows*dy+.05,0,w+.03,.11,.44,warm?cap:'#858580')
    if(!warm){
     f.rod(-w/2,2.73+(y-h)/2,0,w/2,2.73+(h-y)/2,0,.105,gas)
     if(j%2)f.cyl(-w/2,2.48+(y-h)/2,0,.075,.54,gas)
    }
   }else if(type==='bars'||type==='wood'){
    const wood=type==='wood',col=wood?'#84634c':iron
    f.box(0,-.07,0,w+.02,.72,.28,'#978a79')
    for(const t of [.44,wood?.97:1.63])f.box(0,t,0,w,.07,.08,col)
    for(let k=0;k<13;k++)f.box(w*((k+.5)/13-.5),wood?.7:1.06,.04,wood?.17:.044,wood?1.02:1.69,.055,col)
    f.box(-w/2,.88,0,wood?.14:.39,wood?1.02:2.46,.36,wood?col:sand)
    if(!wood)f.box(-w/2,2.12,0,.48,.12,.46,cap)
   }else{
    const col=type==='red'?'#773f35':type==='grey'?'#888989':iron
    f.box(0,.82,0,w+.01,2.43,.13,col)
    f.box(-w/2,.95,0,.15,2.44,.23,iron)
    f.box(0,2.06,0,w,.08,.18,iron)
    if(type!=='grey')for(let k=1;k<10;k++)f.box(w*(k/10-.5),1,0,.035,2,.16,col)
   }
   x=u;y=h;z=v
  }
 }
 run(445,506,-7.5,'sand')
 run(506,576,-7.5,'bars')
 run(576,588,-7.5,'dark')
 // Проезд r2580.
 run(599,678,-7.5,'grey')
 run(678,714,-7.5,'blocks')
 for(const x of [708,709.5,711]){
  const f=art.place(...point(x,-5.39),atan2(12,17))
  f.box(0,.64,0,1.12,1.02,.84,'#387251')
  f.box(0,1.19,0,1.19,.13,.93,'#24563d')
  for(const s of [-1,1])f.box(.44*s,.11,.29,.17,.22,.16,iron)
 }
 run(460,560,7.4,'bars')
 run(576,622,7.4,'wood')
 run(639,675,7.1,'red')
 run(699,709,7.1,'dark')
 // У дома №5 уличная грань первая, у №1 последняя.
 function facade(id,i,count,arched){
  const [,h,,,,a]=b[id],x=a[i],z=a[i+1],u=a[i+2],v=a[i+3],w=hypot(u-x,v-z)
  let y=0
  for(let j=0;j<a.length-2;j+=2)y+=height(a[j],a[j+1])
  const f=art.place((x+u)/2,y/(a.length/2-1),(z+v)/2,atan2(v-z,u-x))
  f.box(0,h/2-.45,-.09,w,h+.9,.22,arched?'#a8533e':'#b96f52')
  f.box(0,-.19,-.21,w,1.47,.19,'#867566')
  for(const t of [h/2,h-.4,h-.12])f.box(0,t,-.24,w+.17,.16,.33,cap)
  for(let k=0;k<count;k++)for(let level=0;level<2;level++){
   const g=f.frame(w*((k+.5)/count-.5),level*h/2+1.55,-.24)
   g.box(0,0,0,1.46,1.63,.14,cap)
   g.box(0,0,-.08,1.22,1.47,.08,'#40505a')
   if(arched){
    g.part('orb',0,.71,-.06,1.25,1.19,.12,'#40505a')
    for(let j=0;j<9;j++){
     const t=(j+.5)*PI/9
     g.box(.707*cos(t),.71+.707*sin(t),-.09,j===4?.31:.19,.235,.23,cap,0,t)
    }
   }
   g.box(0,.14,-.14,.064,1.8,.06,cap)
   g.box(0,.55,-.14,1.24,.07,.06,cap)
   g.box(0,-.82,-.07,1.7,.13,.33,cap)
  }
 }
 facade(12665,0,6,true)
 facade(12652,6,4,false)
}
