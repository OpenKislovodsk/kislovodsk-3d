// Kubanskaya. Estimated finishes, with distances measured along each road segment.
export function kubEdge(art,height,r,p,b){
 const line=r[442][2],steel='#62686b',yellow='#edbd40'
 art.level('land',420)
 function section(i,d){
  const x=line[i],z=line[i+1],a=Math.atan2(line[i+3]-z,line[i+2]-x)
  const c=Math.cos(a),s=Math.sin(a)
  return t=>{
   const X=x+t*c-d*s,Z=z+t*s+d*c
   return art.place(X,height(X,Z),Z,a+(d>0?Math.PI:0))
  }
 }
 function wall(at,start,n,base,face,blocks=false){
  for(let i=0;i<n;i++){
   const f=at(start+2.4*i+1.2)
   f.box(0,-.08,0,2.42,1.24,.37,base)
   f.box(0,1.21,0,2.4,1.34,.26,face)
   f.box(0,1.94,0,2.44,.12,.36,'#cdcac0')
   if(blocks){
    for(let j=0;j<5;j++){
     f.box(0,.54+j*.268,.132,2.4,.019,.012,base)
     for(let k=0;k<3;k++)f.box(-1+.8*k+.4*(j%2),.674+j*.268,.132,.019,.26,.012,base)
    }
   }else f.box(1.15,.85,0,.14,2.32,.34,base)
  }
 }
 function gate(f,w,color){
  f.box(0,.96,0,w,2.02,.11,color)
  for(const side of [-1,1]){
   f.box(side*(w/2+.08),.9,0,.16,2.48,.2,steel)
   f.box(0,1+side*.89,.07,w,.07,.05,steel)
  }
  for(let i=.18;i<w;i+=.19)f.box(i-w/2,1,.062,.035,1.72,.03,'#979ea0')
  if(w>2)f.box(0,1,.09,.06,1.99,.05,steel)
  f.box(w>2?.14:w/2-.15,1,.13,.15,.045,.09,'#353839')
 }
 const concrete='#aaa9a3'
 wall(section(14,6.45),7,15,'#868784',concrete)
 // Between 7808 and 17587.
 wall(section(14,6.25),83,5,'#ba9a76','#e6dfcc',true)
 const south=section(16,6.55)
 wall(south,12,6,'#888781',concrete)
 gate(south(27.2),1.28,'#838888')
 wall(south,28,7,'#888781',concrete)
 const pipe=south(27.2)
 const rise=t=>south(27.2+t).world(0,0,0)[1]-pipe.world(0,0,0)[1]
 for(let t=-15;t<17;t+=4){
  pipe.rod(-t,2.43+rise(t),.31,-t-4,2.43+rise(t+4),.31,.095,yellow)
  pipe.cyl(-t,1.15+rise(t),.31,.07,2.56,yellow)
 }
 // Keep the junction with r436 open. North gates fit between 7781 and 7780.
 gate(section(18,-6.3)(5.5),4.4,'#c0c5c5')
 const white=section(18,6.8)
 wall(white,1,7,'#514f50','#f3f1e9')
 const entry=white(12)
 entry.box(0,1,.15,1.18,2,.09,'#596768')
 entry.box(0,2.19,.38,1.95,.13,1.04,'#288e8b',0,0,0,.18)
 for(const u of [-.8,.8])entry.rod(u,1.65,.17,u,2.03,.75,.055,steel)
 // West side of the bend, between 7783 and 16337.
 gate(section(26,-6.4)(9.6),4.6,'#888e91')
 art.level('land')
}
