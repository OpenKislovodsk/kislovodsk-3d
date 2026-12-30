// Каскадная лестница, 1936 г., Л. С. Залесская и К. А. Шевченко.
// Plan from the mapped flights and aerial imagery, details from photographs.
// Lower half: planted terraces with fountains between twin flights. Upper
// half: a broad central flight between two cascades of scalloped basins.
// The local DEM smooths out the hill, so the rise is gentler than on site.
const {PI,sin,cos,tan,atan,round,abs,sqrt,hypot}=Math
const stone='#d8bf97',edge='#efdcb6',tread='#c8b08c',dark='#a98f6e',column='#efd8a8'
const paving='#c79c8b',pool='#3f8c9b',foam='#c9eef0',iron='#2b3736',soil='#5f4a35',green='#4d7339'
const lean=-.022
const centre=z=>560+(z-48)*.022

function lantern(p){
 p.box(0,.2,0,.42,.4,.42,iron)
 p.cyl(0,.5,0,.27,.3,iron)
 p.cyl(0,1.9,0,.1,2.9,iron)
 for(const y of [.8,1.5,3.1])p.cyl(0,y,0,.17,.07,iron)
 p.rod(-.52,3.18,0,.52,3.18,0,.055,iron)
 for(const s of [-1,1]){
  p.rod(s*.52,3.1,0,s*.52,3.36,0,.05,iron)
  p.part('cup',s*.52,3.6,0,.34,.48,.34,'#ffe9bb',0,0,2)
  p.part('pyr',s*.52,3.95,0,.46,.24,.46,iron)
 }
 p.part('spire',0,3.5,0,.13,.5,.13,iron)
}
function fir(p,tall,seed){
 p.cyl(0,1,0,.4,2.4,'#6d5538')
 for(let k=0;k<9;k++){
  const w=(9-k)*tall*.045+.6
  p.part('spire',0,1.3+k*tall*.1,0,w,tall*.24,w,k%2?'#2a5648':'#31634b',seed+k)
 }
}
function thuja(p,tall,seed){
 p.cyl(0,.3,0,.2,.8,'#605342')
 for(let k=0;k<5;k++){
  const d=1.42-k*.17
  p.part('hedge',0,.9+k*tall/5,0,d,tall*.42,d,(k+seed)%2?'#2f5a3c':'#386545',k+seed)
 }
}
function flowers(p,x,z,i){
 p.part('hedge',x,.1,z,.5,.3,.5,'#4c6b31',i)
 p.part('hedge',x,.25,z,.4,.2,.4,i%5===0?'#ffc44c':i%2?'#f08a24':'#e4701d',i)
}
// Seven-sided balusters under a moulded rail, along a straight run.
function balustrade(p,length,ends=true){
 const n=round(length/.36)
 p.box(0,.09,0,length,.18,.4,stone)
 p.box(0,.92,0,length+.04,.15,.4,edge)
 for(let i=0;i<n;i++){
  const u=(i+.5)*length/n-length/2
  p.cyl(u,.5,0,.1,.7,edge)
  p.part('orb',u,.4,0,.2,.34,.2,edge)
 }
 if(ends)for(const s of [-1,1]){
  p.box(s*length/2,.52,0,.5,1.04,.5,stone)
  p.box(s*length/2,1.08,0,.62,.12,.62,edge)
 }
}

export function staircase(studio,height){
 const at=(u,y,z)=>studio.place(centre(z)+u,y,z,lean)
 // Nosings show the count of risers from the opposite end of the avenue.
 function flight(u,width,z0,z1,y0,y1){
  const n=round((y1-y0)/.166),d=(z1-z0)/n,rise=(y1-y0)/n
  for(let i=0;i<n;i++){
   const p=at(u,y0+(i+1)*rise,z0+(i+.5)*d)
   p.box(0,-1.1,0,width,2.2,d+.02,i%2?tread:'#c1a884')
   p.box(0,-.012,-d/2,width,.049,.09,edge)
  }
 }
 function slab(u,width,z0,z1,y,col=paving){
  const p=at(u,y,(z0+z1)/2)
  p.box(0,-1.6,0,width,3.18,z1-z0,stone)
  p.box(0,-.05,0,width-.02,.11,z1-z0-.02,col)
 }
 // A masonry cheek that follows the flight, with a projecting coping.
 function cheek(u,z0,z1,y0,y1,size=.62,drop=2){
  const p=at(u,(y0+y1)/2,(z0+z1)/2),len=hypot(z1-z0,y1-y0),tilt=-atan((y1-y0)/(z1-z0))
  p.part('box',0,.42-drop/2,0,size,drop,len,stone,0,0,0,tilt)
  p.part('box',0,.47,0,size+.14,.13,len+.05,edge,0,0,0,tilt)
 }
 function pier(u,z,y,h=.9,size=.92){
  const p=at(u,y,z)
  p.box(0,h/2-1.1,0,size,h+2.2,size,stone)
  p.box(0,h+.05,0,size+.16,.14,size+.16,edge)
  return p.frame(0,h+.12,0)
 }
 studio.level('public',2600)
 // Street steps between two lamp pedestals, then the broad lower flight.
 const street=height(560,46.4)+.12
 const a0=3.55,a1=6.55,rise=1.33
 flight(0,9.4,46.3,50.6,street,a0)
 slab(0,11.6,50.6,55.5,a0)
 for(const s of [-1,1]){
  cheek(s*5,46.3,50.6,street-.1,a0-.1)
  lantern(pier(s*5.2,50.9,a0,1.1,1.15))
 }
 flight(0,10,55.5,66,a0,a1)
 slab(0,16.6,66,75,a1)
 for(const s of [-1,1]){
  cheek(s*5.35,55.5,66,a0,a1,.75,2.6)
  pier(s*5.35,55.2,a0,.66)
  pier(s*5.35,66.2,a1,.66)
  at(s*8.2,a1,70.5).box(0,.1,0,.4,.95,9,stone)
  at(s*8.2,a1,70.5).box(0,.61,0,.54,.12,9.1,edge)
 }
 // Five modules of a flight, a landing and a raised flower bed.
 for(let k=0;k<5;k++){
  const z=75+10*k,y=a1+rise*k,top=y+rise
  for(const s of [-1,1]){
   flight(s*5.75,4.3,z,z+5,y,top)
   slab(s*5.75,4.3,z+5,z+10,top)
   cheek(s*8.2,z,z+5,y,top,.62,2.4)
   const wall=at(s*8.2,top,z+7.6)
   wall.box(0,-.75,0,.6,2.4,4.8,stone)
   wall.box(0,.49,0,.74,.12,4.8,edge)
   const pedestal=pier(s*8.2,z+5.1,top,.72)
   if(k%2===0)lantern(pedestal)
   else{
    pedestal.part('cup',0,.3,0,.92,.62,.92,edge)
    pedestal.part('hedge',0,.66,0,.86,.5,.86,green)
    for(let j=0;j<6;j++)pedestal.part('hedge',.3*sin(j),.84,.3*cos(j),.3,.24,.3,j%2?'#e6502f':'#ffb63f')
   }
  }
  // The bed wall carries the full step in level, as in the photographs.
  const front=z+.4,back=k===4?z+8.6:z+10.4,bed=at(0,top+.36,(front+back)/2),len=back-front
  bed.box(0,-1.7,0,7.1,3.4,len,stone)
  bed.box(0,.02,0,6.5,.12,len-.6,green)
  for(const s of [-1,1])bed.box(s*3.42,.06,0,.36,.2,len+.1,edge)
  for(const s of [-1,1])bed.box(0,.06,s*(len/2-.14),7.2,.2,.38,edge)
  bed.box(0,-1.62,-len/2-.05,7.18,.22,.16,edge)
  for(const v of [-len/2+.62,-len/2+1.12])for(let j=0;j<13;j++)flowers(bed,(j-6)*.4,v,j+k)
  for(const s of [-1,1]){
   for(let j=0;j<16;j++)flowers(bed,s*2.86,-len/2+1.62+j*.47,j+k)
   bed.part('hedge',s*2.75,.55,-len/2+.86,1.2,1.15,1.2,'#3f6a34',k)
   bed.part('hedge',s*2.75,.5,len/2-.9,1.05,1.02,1.05,'#477539',k+2)
  }
  const jet=bed.frame(0,.08,.5)
  jet.cyl(0,.1,0,3.5,.5,stone)
  jet.cyl(0,.38,0,3.66,.1,edge)
  jet.cyl(0,.42,0,3.1,.07,pool)
  jet.cyl(0,.6,0,.42,.5,edge)
  jet.part('spire',0,1.55,0,.2,1.8,.2,foam)
  for(let j=0;j<10;j++){
   const q=jet.frame(0,0,0,j*PI/5)
   q.rod(.05,2.1,0,.42,1.75,0,.045,foam)
   q.rod(.42,1.75,0,.66,.5,0,.045,foam)
  }
  if(!k){
   const strip=at(0,a1,74.7)
   strip.box(0,.05,0,7.6,.3,1.3,stone)
   strip.box(0,.17,0,7.2,.12,.95,soil)
   for(let j=0;j<7;j++)strip.part('hedge',(j-3)*1.06,.6,0,.92,.9,.92,j%2?'#3d6833':'#45733a',j)
  }
 }
 // Middle square and the upper cascades.
 const b0=a1+5*rise,b1=b0+2.05,mid=(b0+b1)/2
 slab(0,22.6,125,138,b0)
 for(const s of [-1,1]){
  const seat=at(s*10.4,b0,131)
  for(const v of [-2.6,2.6]){
   seat.box(0,.46,v,.55,.09,2,'#8b5a38')
   seat.box(s*.27,.82,v,.08,.5,2,'#8b5a38')
   for(const d of [-.75,.75])seat.box(0,.22,v+d,.5,.44,.09,iron)
  }
  lantern(at(s*10.5,b0,126.4))
 }
 flight(0,7.4,138,147,b0,mid)
 slab(0,7.2,147,149,mid,tread)
 flight(0,6.4,149,158,mid,b1)
 slab(0,18,158,164,b1)
 slab(0,14.4,164,172,b1)
 for(const s of [-1,1]){
  cheek(s*4.05,138,147,b0+.1,mid+.1,.7,2.2)
  cheek(s*3.55,149,158,mid+.1,b1+.1,.7,2.2)
  at(s*3.8,mid,148).box(0,-.4,0,1.2,1.9,2.3,stone)
  at(s*3.8,mid,148).box(0,.6,0,1.34,.13,2.4,edge)
  cheek(s*9.05,138,158,b0+.1,b1+.1,.5,2.6)
  cheek(s*11.5,138,158,b0,b1,.45,2)
  flight(s*10.3,2.1,138,158,b0,b1)
  slab(s*10,3.2,158,161,b1)
  const wall=at(s*6.55,b0,137.7)
  wall.box(0,.1,0,5.6,1.5,.6,stone)
  wall.box(0,.88,0,5.76,.13,.76,edge)
  // Each basin spills over a lip of three lobes into the next one down.
  const drop=(b1-b0)/6
  for(let j=0;j<6;j++){
   const z0=138.3+j*3.25,p=at(s*(j<3?6.6:6.35),b0+(j+1)*drop+.22,z0+1.62)
   const w=j<3?4.5:4.95,lobe=w/3
   p.box(0,-1.1,.35,w,2.2,2.6,dark)
   p.box(0,.03,.45,w-.3,.06,2.4,pool)
   for(let n=-1;n<=1;n++){
    const q=p.frame(n*lobe,0,-.78)
    q.cyl(0,-1.1,0,lobe+.1,2.2,stone)
    q.cyl(0,.02,0,lobe+.2,.14,edge)
    q.cyl(0,.07,0,lobe-.16,.08,pool)
    for(let m=-3;m<=3;m++){
     const t=m*.3,x=(lobe/2+.13)*sin(t),v=-(lobe/2+.13)*cos(t)
     q.box(x,-drop/2+.06,v,.17,drop+.1,.05,m%2?foam:'#8fd0d8',t)
     if(j)q.part('orb',x*1.15,-drop+.12,v*1.15,.3,.1,.26,foam)
    }
   }
  }
 }
 // Curved flights climb around the drum below the colonnade.
 const crown=b1+1.5,p=at(0,crown,177)
 const ring=(r0,r1,from,to,n,y,h,col)=>{
  const d=(to-from)/n
  for(let i=0;i<n;i++){
   const a=from+(i+.5)*d
   p.frame(0,0,0,-a).box(0,y,(r0+r1)/2,2*r1*tan(abs(d)/2)+.01,h,r1-r0,col)
  }
 }
 p.cyl(0,-1.6,0,11.3,3.1,stone)
 p.cyl(0,-.04,0,11.5,.13,paving)
 ring(5.55,5.72,0,2*PI,48,-.12,.17,edge)
 for(let i=0;i<17;i++){
  const v=i*.5+.25,w=2*sqrt(8.8*8.8-v*v)
  p.box(0,-1.6,v,w,3.18,.5,stone)
  p.box(0,-.05,v,w-.02,.125,.5,paving)
 }
 for(const s of [-1,1]){
  // Angles run from the south axis, so the entrance side is close to PI.
  const from=PI-.52,to=PI/2+.04,n=9,d=(from-to)/n
  for(let i=0;i<n;i++){
   const a=from-(i+.5)*d,y=-1.5+(i+1)*1.5/n
   for(const [r0,r1] of [[5.6,6.6],[6.6,7.6],[7.6,8.6]]){
    const q=p.frame(0,0,0,-s*a),w=2*r1*tan(d/2)+.02
    q.box(0,y-1.1,(r0+r1)/2,w,2.2,1.01,i%2?tread:'#c1a884')
    q.box(s*w/2,y-.01,(r0+r1)/2,.09,.049,1,edge)
   }
   const q=p.frame(0,0,0,-s*a)
   q.part('box',0,y-.6,8.86,9.2*tan(d/2)*2+.05,2.3,.5,stone,0,-s*atan(1.5/n/(8.86*d)))
   q.part('box',0,y+.6,8.86,9.2*tan(d/2)*2+.09,.13,.64,edge,0,-s*atan(1.5/n/(8.86*d)))
  }
  const foot=p.frame(0,0,0,-s*(from+.05)).frame(0,-1.5,8.86)
  foot.box(0,0,0,.85,2,.85,stone)
  foot.box(0,1.06,0,1,.13,1,edge)
  lantern(foot.frame(0,1.12,0))
  // Low balustrades continue the terrace wall across the slope.
  for(let j=0;j<3;j++){
   const u=s*(11.9+j*4),[x,,z]=p.world(u,0,.4)
   const q=studio.place(x,height(x,z)+.35,z,lean)
   q.box(0,-.5,0,4.02,1.1,.5,stone)
   balustrade(q,3.9)
  }
 }
 for(let i=0;i<14;i++){
  const a=PI+(i-6.5)*.19
  balustrade(p.frame(0,0,0,-a).frame(0,.02,5.4),.19*5.4,i===0||i===13)
 }
 // A half ring of ten Tuscan columns opens towards the city.
 ring(7.55,9.5,-PI/2-.12,PI/2+.12,44,-1.4,3,stone)
 ring(7.5,9.55,-PI/2-.12,PI/2+.12,44,.06,.12,edge)
 for(let i=0;i<5;i++)ring(9.5,9.95+i*.42,-PI/2-.05,PI/2+.05,40,-.95-i*.165,1.7,i%2?tread:'#c1a884')
 for(let i=0;i<10;i++){
  const a=(i/9-.5)*PI,q=p.frame(0,.12,0,-a).frame(0,0,8.5)
  q.box(0,.09,0,1.26,.18,1.26,edge)
  q.cyl(0,.26,0,1.18,.18,edge)
  q.cyl(0,.4,0,1.04,.12,column)
  q.cyl(0,3.22,0,.86,5.6,column)
  q.cyl(0,6.02,0,.9,.09,edge)
  q.cyl(0,6.18,0,.98,.26,column)
  q.box(0,6.38,0,1.16,.17,1.16,edge)
 }
 const span=PI/2+.085
 ring(7.98,9.02,-span,span,48,6.8,.62,column)
 ring(7.9,9.1,-span,span,48,7.15,.1,edge)
 ring(8.02,8.98,-span,span,48,7.46,.54,column)
 ring(7.8,9.2,-span,span,48,7.8,.14,edge)
 ring(7.58,9.42,-span-.02,span+.02,48,7.96,.19,edge)
 ring(7.7,9.3,-span-.01,span+.01,48,8.1,.1,dark)
 for(const s of [-1,1]){
  const q=p.frame(0,0,0,-s*PI/2).frame(0,.12,8.5)
  q.box(0,6.68,0,1.36,.62,1.32,column)
  q.box(0,7.3,0,1.3,.56,1.28,column)
  q.box(0,7.7,0,1.62,.16,1.62,edge)
  q.box(0,7.87,0,1.86,.2,1.9,edge)
 }
 studio.level('trees',1500)
 for(const s of [-1,1]){
  for(let j=0;j<4;j++){
   const z=140+j*6,x=centre(z)+s*14.4
   thuja(studio.place(x,height(x,z),z),4.6+.4*cos(j*3),j)
  }
  for(let j=0;j<11;j++){
   const z=139+j*1.9,x=centre(z)+s*12.6
   studio.place(x,height(x,z),z).part('hedge',0,.45,0,1.2,1.2,2.1,j%2?'#41672f':'#4c7638')
  }
  for(const [u,z,t] of [[19,171,15],[17,186,12.5],[23,181,17]]){
   const x=centre(z)+s*u
   fir(studio.place(x,height(x,z),z),t,z)
  }
 }
 for(let j=0;j<6;j++){
  const z=78+9*j,x=centre(z)-10.7
  thuja(studio.place(x,height(x,z),z),4.7+.5*cos(j*5),j)
 }
 studio.level('land')
}
