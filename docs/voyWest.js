// Western Voikova. Plantings and frontage dimensions are approximate.
// Stations follow the x coordinate on the straight part of the street.
export function voyWest(art,height,r,p,b){
 const {atan2,hypot,cos,sin,ceil,round,max}=Math
 const [, ,x0,z0,x1,z1]=r[429][2],a=atan2(z1-z0,x1-x0),c=cos(a),s=sin(a)
 const dark='#363a36',limestone='#ded0b4',cream='#f1e6cb',brick='#a2513c'
 function point(n,d){
  const x=n-s*d,z=z0+(n-x0)*s/c+c*d
  return [x,height(x,z),z]
 }
 const at=(n,d)=>art.place(...point(n,d),a)
 art.level('land',420)
 // The birches stand between the driveway and the boundary wall.
 for(const [l,u,d,stride] of [[941,962,-5.2,6.3],[970,1019,-4.31,7.5],[1025,1037,-5.1,6.1],[943,947,5.3,3.5],[959,963,4.5,5],[1064,1078,-5.2,8.2]]){
  for(let n=l;n<u;n+=stride){
   const birch=d>0,wood=birch?'#dfddd0':'#605343'
   const h=8.2+1.6*cos(n),f=at(n,d+.43*sin(n))
   f.cyl(0,2.23,0,birch?.23:.39,5.31,wood)
   for(let i=-1;i<=1;i++){
    const w=1.61*cos(n+i),t=h-1.74*i*i
    f.rod(0,2.82,0,1.62*i,t-.83,w,birch?.106:.175,wood)
    f.part('stone',1.62*i,t,w,birch?4.6:6.3,6.4,birch?4.2:5.7,
      birch?(i?'#709444':'#85a049'):i>0?'#416936':i<0?'#537d3d':'#4f7235',n)
   }
   if(birch)for(let i=0;i<8;i++)f.box(0,.3+i*.39,-.1,.153,.057,.059,dark,i*.43)
  }
 }
 for(let n=940;n<968;n+=1.7){
  at(n,-4.49).part('hedge',0,.91,0,3.51,2.67+.4*sin(n),1.83,n%3<1?'#557939':'#446732',.28*sin(n))
 }
 // Loose pine crowns behind the lawn and layered blue spruces opposite.
 for(const n of [973,982,991,1007,1013,1023,1038,1046]){
  const f=at(n,8.2+1.35*sin(n)),h=6.74+1.76*cos(n)
  f.cyl(0,h*.37,0,.325,h*.88,'#624939')
  for(let i=0;i<6;i++){
   const x=1.48*sin(i*2.4),z=1.48*cos(i*2.4),y=h*.52+.45*i
   f.rod(0,y-.65,0,x,y,z,.12,'#624939')
   f.part('stone',x,y,z,4.63,3.67,4.18,i%2?'#375649':'#3d6750',i)
  }
  f.part('stone',0,h,.22,3.42,3.64,3.55,'#486958')
 }
 for(const n of [1042,1049,1057,1074]){
  const f=at(n,-5.78),h=7.6+cos(n)
  f.cyl(0,1.15,0,.29,3.05,'#57493a')
  for(let i=0;i<6;i++){
   const w=5.12-i*.59
   f.part('spire',0,2.39+(h-3.91)*i/5,0,w,3.22,w,i%2?'#456b65':'#507a77',i)
  }
 }
 art.level('land',260)
 // Leave breaks for each apron. A raised plinth takes up local grade.
 for(const [l,u,d,col] of [[939,946.6,9.96,limestone],[955.4,966,10.5,limestone],
  [970,993,-8.03,limestone],[998,1020,-8.03,limestone],[1020,1037,-8.03,brick],
  [1042,1067,-8.03,brick],[1068,1078,-8.03,brick]]){
  const count=ceil((u-l)/2.7),step=(u-l)/count,w=step/c
  for(let i=0;i<=count;i++){
   const n=l+step*i,f=at(n,d)
   f.box(0,.79,0,.41,2.95,.41,col)
   f.box(0,2.3,0,.49,.12,.49,cream)
   if(i===count)continue
   const g=at(n+step/2,d),rock=col===brick?'#83573e':'#897760'
   g.box(0,-.04,0,w,.99,.32,rock)
   g.box(0,1.22,0,w,1.61,.21,col)
   g.box(0,2.04,0,w,.109,.32,col===brick?'#783b2d':'#b7a484')
   g.box(0,.46,0,w,.095,.39,cream)
   for(let j=0;j<4;j++)g.box((j-1.5)*w/4,.23,(d>0?-1:1)*.162,.026,.36,.021,'#675946')
  }
 }
 // Thin wrought iron panels follow the verge, with a higher hedge rail to the north.
 art.level('land',165)
 for(const [l,u,d] of [[940,965,-3.31],[966,986,3.3],[992,1013,3.3],[1020,1035,3.3],[1040,1052,3.3]]){
  const count=round((u-l)/1.91),step=(u-l)/count,w=step/c,h=d<0?1.12:.54
  for(let i=0;i<=count;i++){
   const n=l+step*i,[x,y,z]=point(n,d),f=art.place(x,y,z,a)
   f.box(0,h/2,0,.053,h+.26,.053,dark)
   f.part('orb',0,h+.16,0,.094,.11,.094,dark)
   if(i===count)continue
   const dy=point(n+step,d)[1]-y
   for(const v of [.124,h])f.rod(0,v,0,w,dy+v,0,.036,dark)
   if(d>0){
    for(const j of [0,1]){
     f.rod(j*w,.124+j*dy,0,.5*w,h+.5*dy,0,.029,dark)
    }
   }else{
    for(let j=1;j<8;j++)f.box(j*w/8,.58+dy*j/8,0,.029,1.05,.03,dark)
   }
  }
 }
 // Use the actual front edge and the same average terrain datum as the city mesh.
 art.level('land',310)
 for(const [id,i,j] of [[4522,6,4],[4614,2,0]]){
  const [,h,levels,,,ring]=b[id],ys=[]
  for(let k=0;k<ring.length-2;k+=2)ys.push(height(ring[k],ring[k+1]))
  const base=ys.reduce((sum,y)=>sum+y,0)/ys.length
  const top=max(base+h,max(...ys)+1),floor=(top-base)/levels
  const dx=ring[j]-ring[i],dz=ring[j+1]-ring[i+1],w=hypot(dx,dz)
  const f=art.place(ring[i],base,ring[i+1],atan2(dz,dx)).frame(0,0,.022,0)
  f.box(w/2,top-base-.14,.134,w+.25,.24,.32,'#923e30')
  f.box(w/2,top-base-.33,.107,w,.133,.28,cream)
  for(const x of [.24,w-.24])f.box(x,(top-base)/2,.081,.44,top-base,.16,cream)
  for(let k=0;k<levels;k++){
   const y=floor*(k+.5)
   f.box(w/2,k*floor+.09,.082,w,.16,.18,limestone)
   for(let t=0;t<3;t++){
    const u=(t+.5)*w/3
    f.box(u,y,.068,1.93,2.16,.136,cream)
    f.box(u,y,.148,1.67,1.87,.051,'#455964')
    f.box(u,y,.18,.083,1.9,.077,cream)
    f.box(u,y+.5,.18,1.7,.065,.077,cream)
    f.box(u,y-1.05,.207,2.07,.13,.41,limestone)
   }
  }
 }
}
