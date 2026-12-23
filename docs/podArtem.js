// Artyoma, from the bend west of Spokoyny to Gagarina.
// Elevations, plantings and gate spans are visual estimates.
export function podArtem(art,height,r,p,b){
 const {sin,cos,hypot,atan2,ceil,PI}=Math
 const road=r[437][2],lime='#ebe2d0',iron='#47443d',base='#7c7062'
 function place(x,d){
  let i=2
  while(i<road.length-2&&road[i]<x)i+=2
  const t=atan2(road[i+1]-road[i-1],road[i]-road[i-2]),s=sin(t),c=cos(t)
  const u=x-s*d,v=road[i+1]+(x-road[i])*s/c+d*c
  return art.place(u,height(u,v),v,t+(d>0?PI:0))
 }
 art.level('land',420)
 // Wall fronts stay tied to the model footprints even on the steep cross slope.
 for(const [id,i,j,col,n] of [
  [16567,2,0,'#ce9687',3],[6238,6,4,'#cdb48f',3],[6323,2,0,'#796554',2],
  [6226,6,4,'#b7a687',3],[16569,2,0,'#a39e94',4],[6270,6,4,'#e2c8a4',4],
  [16558,2,0,'#eee9dd',3]
 ]){
  const [,h,f,,,q]=b[id],dx=q[j]-q[i],dz=q[j+1]-q[i+1],w=hypot(dx,dz)
  let y=0
  for(let k=0;k<q.length-2;k+=2)y+=height(q[k],q[k+1])
  const a=art.place(q[i]+dx/2,y/(q.length/2-1),q[i+1]+dz/2,atan2(dz,dx))
  const brown=id===6238||id===16558
  a.box(0,h/2,.05,w-.02,h,.092,col)
  a.box(0,-.64,.09,w,2.61,.16,id===16558?'#463934':base)
  a.box(0,h-.09,.14,w+.17,.18,.5,brown?'#824c37':iron)
  if(f>1)a.box(0,h/2,.08,w,.19,.18,'#9a8870')
  for(let k=0;k<n;k++)for(let t=0;t<f;t++){
   const x=w*((k+.5)/n-.5),v=h*(t+.56)/f
   a.box(x,v,.106,1.56,1.75,.09,lime)
   a.box(x,v,.16,1.33,1.52,.056,'#475666')
   a.box(x,v,.2,.066,1.56,.05,brown?'#785343':lime)
   a.box(x,v+.32,.2,1.34,.058,.05,brown?'#785343':lime)
   a.box(x,v-.91,.19,1.75,.118,.34,'#d8c9b5')
  }
  if(id===6238){
   a.box(-3.8,h+.22,-1.24,.42,1.95,.47,lime)
   a.box(-3.8,h+1.24,-1.24,.61,.12,.64,iron)
   const pipe=[[-4.25,3.67],[-4.25,2.94],[-2.97,1.22],[3.87,1.22],[3.87,-.24]]
   for(let k=1;k<pipe.length;k++){
    const [x,v]=pipe[k-1],[u,z]=pipe[k]
    a.rod(x,v,.55,u,z,.55,.102,'#f7f2df')
   }
  }
 }
 // Plinths, sheet metal gates and pillars. Retain the driveway breaks.
 const brick='#9d5641',stone='#ab9984'
 for(const [lo,hi,d,col,gate] of [
  [-701,-689,6.7,stone],[-689,-683,6.7,'#757c80',1],[-683,-669,6.7,stone],
  [-669,-658,6.75,'#857a67'],[-657,-641,6.6,stone],[-626,-622,6.48,'#703f30',1],
  [-615,-612,6.54,brick],[-604,-589,6.36,'#a29283'],[-589,-584,6.36,'#7b473b',1],
  [-584,-570,6.36,'#ad8b74'],[-560,-552,7.16,'#82382e',1],[-552,-547,7.16,stone],
  [-526,-521,5.96,'#893926',1],[-521,-500,5.96,'#9d826b'],[-494,-491,5.8,brick],
  [-699,-695,-5.48,'#7e7468'],[-669,-648,-5.63,'#95816f'],[-606,-602,-5.5,'#7e654a',1],
  [-594,-582,-7.43,'#857362'],[-552,-541,-6.72,'#9a846f'],[-528,-524,-6.21,'#84504a',1],
  [-506,-498,-6.56,brick],[-488,-484,-6.33,'#8f5647',1],[-475,-471,-5.7,stone],
  [-447,-430,-10.17,'#7a6452'],[-417,-412,-6.36,'#7e5747',1]
 ]){
  const count=gate?2:ceil((hi-lo)/2.45),w=(hi-lo)/count
  for(let k=0;k<count;k++){
   const a=place(lo+w*(k+.5),d),h=gate?2.2:1.84
   a.box(0,h/2-.19,0,w*1.054,h+.38,.123,col)
   a.box(0,h,.01,w*1.06,.08,.22,iron)
   if(gate){
    for(let j=-3;j<=3;j++)a.box(j*w/8,.98,.074,.033,1.96,.045,iron)
    a.box(k===0?.43*w:-.43*w,1,.09,.07,.23,.12,iron)
   }else{
    a.box(0,-.05,.035,w*1.05,.87,.21,base)
    a.box(-w*.5,.84,0,.28,2.23,.31,col)
    a.box(-w*.5,1.98,0,.36,.09,.4,iron)
   }
  }
 }
 // Low concrete planters with irises and garden flowers.
 for(const [x,d] of [[-624,-5.52],[-611,-5.56],[-568,-5.83],[-513,-5.94],[-505,-5.23],[-440,-5.47],[-434,-5.47]]){
  const a=place(x,d)
  a.box(0,-.06,0,4.54,.75,1.09,'#b5aa92')
  a.box(0,.33,0,4.36,.07,.93,'#69523e')
  for(let k=0;k<15;k++){
   const u=(k-7)*.282,v=.53+.05*sin(k+x),z=.23*cos(k*4)
   a.part('hedge',u,v,z,.48,.52,.47,k%2?'#50702c':'#6b923e',k)
   a.part('orb',u,v+.24,z,.16,.17,.15,['#977bc6','#ebcd71','#f1ede6','#c95851'][k%4])
  }
 }
 for(const [lo,hi,d] of [[-697,-691,-4.41],[-665,-650,-4.27],[-596,-580,-4.6],[-557,-542,-4.53],[-444,-430,4.82],[-416,-392,6.82],[-410,-403,-4.36]]){
  for(let x=lo;x<hi;x+=1.24){
   const a=place(x,d)
   a.part('stone',0,.64,0,2.19,1.87+.54*sin(x),1.49,cos(x)>0?'#5b7837':'#455e31',x)
  }
 }
 for(const [x,d] of [[-695,4.5],[-658,-4.32],[-648,4.84],[-599,4.34],[-586,-5.45],[-562,-5.22],[-549,-4.8],[-499,-4.57],[-472,-4.36],[-446,-5.2],[-436,5.11],[-412,5.68],[-405,-5.06],[-397,6.7]]){
  const a=place(x,d),h=4.12+cos(x)
  a.cyl(0,h*.39,0,.21,h,'#71553d')
  for(const k of [-1,0,1]){
   a.rod(0,h*.52,0,k*1.12,h+.22,.34*k,.095,'#674833')
   a.part('stone',k*1.03,h+.85-.88*k*k,k*.42,3.12,3.64,3.71,['#577938','#547337','#486533'][k+1],x)
  }
 }
}
