// Western Zhukovskogo. Tree spacing, gates and facade details are estimates.
export function zhukWest(art,height,r,p,b,lamps=[]){
 const {sin,cos,hypot,atan2,ceil}=Math
 const road=r[57][2],silver='#adb4b6',black='#343338'
 function at(x,d){
  let i=0
  while(road[i+2]<x)i+=2
  const t=atan2(road[i+3]-road[i+1],road[i+2]-road[i])
  const u=x-d*sin(t),v=road[i+1]+(x-road[i])*Math.tan(t)+d*cos(t)
  return art.place(u,height(u,v),v,t)
 }
 art.level('land',410)
 for(const [d,xs] of [
  [-3.77,[355,364,373,381,389,398,406,415,423,429,442,450,459,467,476,485,493,501,510,521,536,545,554,564,573,583,592,599,628,638,647,655,664,673,683]],
  [3.82,[352,360,368,381,390,404,411,422,431,455,464,484,538,546,555,576,584,593,600,621]],
  [6.22,[498,507,529,666,676,684]]
 ]){
  for(const x of xs){
   const f=at(x,d),[u,,v]=f.world(0,0,0)
   if(lamps.some(([a,c])=>hypot(a-u,c-v)<1.38))continue
   const h=7.8+sin(x)*1.3
   f.cyl(0,2.5,0,.42+.1*cos(x),5.7,'#554436')
   f.cyl(0,.51,0,.49+.1*cos(x),1.16,'#d9d3c2')
   for(let i=-1;i<=1;i++){
    const w=sin(x+2*i)*1.38
    f.rod(0,3,0,i*2.1,h*.79,w,.18,'#554436')
    f.part('stone',i*2.1,h-i*i*1.36,w,6.3,6.15,6.25,i===0?'#628544':i<0?'#496b32':'#527536',x+i)
   }
  }
 }
 art.level('land',220)
 // The south railing bends behind the roadside parking. Keep both crossing approaches clear.
 for(const [d,a,end] of [[-3.14,546,603.5],[3.16,546,559],[6.06,559,571],[3.16,571,603.5]]){
  const n=ceil((end-a)/2.3),step=(end-a)/n,w=step*1.051
  for(let j=0;j<n;j++){
   const f=at(a+(j+.5)*step,d)
   f.box(-w/2,.43,0,.086,1.18,.086,silver)
   if(j===n-1)f.box(w/2,.43,0,.086,1.18,.086,silver)
   for(const h of [.16,.97])f.box(0,h,0,w,.063,.058,silver)
   for(const s of [-1,1])f.rod(-w/2*s,.17,0,w/2*s,.96,0,.051,silver)
  }
 }
 for(const [a,end,style] of [[438,469,0],[476,511,1],[615,623,2],[623,640,3],[669,679,1],[684,689,1]]){
  const n=ceil((end-a)/2.32),step=(end-a)/n,w=step*1.05
  for(let i=0;i<n;i++){
   const f=at(a+(i+.5)*step,style<2&&a<512?-9.5:-8.44),col=style===2?silver:black
   f.box(0,.11,0,w,.53,.23,'#938c7e')
   if(style===0||style===3){
    const h=style?1.84:1.12
    f.box(0,h/2,0,w,h,.16,style?'#b7a080':'#a8a8a4')
    f.box(-w/2,h/2,0,.21,h+.34,.3,'#79746c')
    f.box(0,h,0,w,.13,.32,'#ddd2bd')
    if(style)f.part('hedge',0,1.39,.74,w*1.4,2.86+sin(i)*.44,1.29,'#537630',i)
    else for(let j=-1;j<=1;j++)f.box(j*w/3,.67,.087,w/3-.09,.68,.05,'#c6c5be')
   }else{
    f.box(-w/2,1,0,.12,2.34,.13,col)
    for(const y of [.44,1.65])f.box(0,y,0,w,.071,.075,col)
    for(let j=-4;j<=4;j++){
     const u=j*w/9
     f.box(u,1,0,.043,1.78,.045,col)
     if(style===2)f.part('pyr',u,1.97,0,.12,.23,.12,col)
    }
   }
  }
 }
 // Match the existing footprints. Face the street from either side.
 for(const [id,start,end,rows,cols] of [[2626,6,0,2,9],[1655,6,14,5,16]]){
  const a=b[id][5],x=a[start],z=a[start+1],dx=a[end]-x,dz=a[end+1]-z
  const w=hypot(dx,dz),u=x+dx/2,v=z+dz/2
  const f=art.place(u,height(u,v),v,atan2(dz,dx)),north=id===2626
  // The access lane through the block meets the facade near local x = -6.
  const pieces=north?[[0,w]]:[[-w/4-4.3,w/2-8.6],[w/4-1.6,w/2+3.2]]
  if(!north)f.box(-5.9,9.32,-.08,5.42,10.94,.64,'#bab09e')
  for(const [mid,width] of pieces){
   f.box(mid,rows*1.47-.7,-.08,width,rows*2.94+1.4,.64,north?'#a9694d':'#bab09e')
   f.box(mid,.04,-.09,width,2.19,.75,north?'#746960':'#948b7e')
  }
  for(let j=0;j<rows;j++){
   f.box(0,3.04+j*2.94,-.32,w,.12,.29,north?'#c48060':'#d4caba')
   for(let i=0;i<cols;i++){
    const s=(i+.5-cols/2)*w/cols,y=2.04+j*2.94
    if(!north&&!j&&(i===12||i===6||i===5))continue
    if(!north&&j&&i%4===0){
     f.box(s,y,-.69,2.51,2.12,.85,'#b4ac9f')
     f.box(s,y+.32,-1.13,2.44,1.37,.11,'#455a64')
     for(let k=-1;k<=1;k++)f.box(s+k*.64,y+.33,-1.21,.08,1.41,.09,'#e4e1d8')
     continue
    }
    f.box(s,y,-.43,1.94,1.79,.1,'#e0dcd3')
    f.box(s,y,-.5,1.79,1.63,.07,'#485563')
    f.box(s,y,-.56,.072,1.69,.06,'#d6d3ce')
   }
  }
  if(!north){
   const s=4.5*w/cols
   f.box(s,1.7,-.48,2.36,2.62,.18,'#473e37')
   f.box(s,3.23,-1.52,3.82,.22,2.73,'#8b8273')
   for(let i=0;i<4;i++)f.box(s,.23-i*.086,-.88-i*.36,3.4,.88-i*.16,.46,'#b7b2a4')
   for(const x of [-13,-1,3,7,11,21,25])f.part('stone',x,.65,-1.8,3.82,1.77,1.83,'#4e7036')
  }
 }
 // The two wall openings are centred on the original vertices of the lane.
 const tunnel=art.place(605,height(605,-1121),-1121,atan2(4,14))
 tunnel.box(0,9.55,0,5.59,10.89,14.72,'#bab09e')
 for(const side of [-1,1]){
  tunnel.box(2.55*side,1.03,0,.31,6.26,14.73,'#948b7e')
  tunnel.box(0,4.16,side*7.3,5.48,.28,.29,'#ded7c9')
 }
 art.level('land')
}
