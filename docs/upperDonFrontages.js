// Frontage details visible from the north approach to Verkhnyedonskaya in 2025.
export function upperDonFrontages(art,height,roads){
 const [,,axis]=roads[1395]
 const earth='#74685b',mortar='#8b8173'
 const brown='#51372e',silver='#7f8b90',pipe='#855b48'
 const stone=['#b5a58c','#bfae93','#aa9981']
 const block=['#a29987','#958b7a','#aaa08f']

 function verge(z,offset){
  let i=axis.length-2
  while(i>2&&axis[i-1]<z)i-=2
  const dx=axis[i-2]-axis[i],dz=axis[i-1]-axis[i+1]
  return [axis[i]+(z-axis[i+1])*dx/dz+offset,z]
 }

 function panels(start,end,offset,draw){
  const count=Math.ceil((end-start)/2.4)
  for(let i=0;i<count;i++){
   const [x,z]=verge(start+(end-start)*i/count,offset)
   const [nextX,nextZ]=verge(start+(end-start)*(i+1)/count,offset)
   const y=height(x,z),rise=height(nextX,nextZ)-y
   const length=Math.hypot(nextX-x,nextZ-z)
   const frame=art.place(x,y,z,Math.atan2(nextZ-z,nextX-x))
   draw(frame,length,rise,i)
  }
 }

 function masonry(start,end,offset,rows,colors){
  panels(start,end,offset,(f,w,rise,i)=>{
   const rowHeight=.215,top=rows*rowHeight,roll=Math.atan2(rise,w)
   f.box(w/2,(top+rise)/2-.065,0,w+.015,top+.13,.33,mortar,0,roll)
   const perRow=Math.ceil(w/.58)
   for(let row=0;row<rows;row++){
    for(let j=0;j<perRow;j++){
     const fraction=(j+.5)/perRow
     f.box(w*fraction,rowHeight*(row+.5)+rise*fraction,-.17,w/perRow-.025,rowHeight-.018,.039,colors[(i+j+2*row)%colors.length],0,roll)
    }
   }
   f.box(w/2,top+.023+rise/2,0,w+.027,.063,.39,colors[0],0,roll)
  })
 }

 function corrugated(start,end,offset,base,wall,sheet){
  panels(start,end,offset,(f,w,rise,i)=>{
   const roll=Math.atan2(rise,w)
   if(base>0)f.box(w/2,base/2+rise/2-.045,0,w+.022,base+.10,.28,'#b8b1a0',0,roll)
   const h=wall+(i%3===1?.065:0)
   f.box(w/2,base+h/2+rise/2,0,w+.012,h,.07,sheet,0,roll)
   const ribs=Math.ceil(w/.17)
   for(let j=0;j<ribs;j++){
    const fraction=(j+.5)/ribs
    f.box(w*fraction,base+h/2+rise*fraction,offset>0?.043:-.043,.039,h-.043,.025,sheet,0,roll)
   }
   f.box(0,base+h/2,0,.075,h+.105,.10,earth)
  })
 }

 art.level('land',340)
 masonry(2372,2386,-6.2,4,stone)
 corrugated(2418,2425,5.55,.25,1.62,brown)
 corrugated(2432,2450,5.55,.29,1.62,brown)
 // Short service pipe above the photographed eastern gate, free of the road.
 const [a,b]=verge(2424.5,5.8),[c,d]=verge(2432,5.8)
 const y=height(a,b),dy=height(c,d)-y,w=Math.hypot(c-a,d-b)
 const f=art.place(a,y,b,Math.atan2(d-b,c-a))
 f.rod(0,.22,0,0,2.82,0,.095,pipe)
 f.rod(0,2.82,0,w,dy+2.82,0,.095,pipe)
 f.rod(w,dy+.22,0,w,dy+2.82,0,.095,pipe)
 masonry(2489,2498,-5.1,4,block)
 corrugated(2500,2507,-6.15,0,1.72,silver)
 corrugated(2503,2515,-4.9,.16,1.60,brown)
 art.level('land')
 // Loosely spaced deciduous growth at the surveyed residential verges.
 art.level('trees',390)
 const grove=[[688,2394,6.7],[680,2417,6.1],[673,2474,7.5],[672,2508,7.2],
  [735,2348,6.8],[747,2354,5.7],[760,2361,7.9],[781,2380,5.8]]
 for(const [i,[x,z,h]] of grove.entries()){
  const tree=art.place(x,height(x,z),z,i*.66)
  tree.cyl(0,h*.29,0,h*.041,h*.62,'#5d4d37')
  for(const side of [-1,1]){
   tree.rod(0,h*.34,0,h*.19*side,h*.74,h*.07,.103,'#5d4d37')
   tree.part('stone',h*.2*side,h*(side<0?.74:.82),h*.08,h*.52,h*.49,h*.48,side<0?'#526a37':'#627c43')
  }
  tree.part('hedge',0,h*.84,-h*.12,h*.52,h*.53,h*.47,'#496532')
 }
 for(const [x,z,h] of [[705,2402,1.1],[712,2440,1.25],[695,2499,1.2],[714,2520,1.4],[764,2409,1.8]]){
  const bush=art.place(x,height(x,z),z)
  bush.part('hedge',0,h*.61,0,h*1.75,h*1.17,h*1.5,'#5b7945')
 }
 art.level('land')
}
