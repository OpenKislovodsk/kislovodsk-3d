// Берёзовская выше моста. Отделка и высота оград ориентировочны.
// Положение домов по контурам, интервалы оград по оси дороги.
export function birchHomes(art,height,r,p,b,trees){
 const {atan2,cos,sin,hypot,PI}=Math
 const trim='#f5f1e7',iron='#4d4643',glass='#536673',cap='#c3b49f',cherry='#94374e'
 function windowFrame(q,u,y){
  q.box(u,y,.187,1.34,1.69,.118,trim)
  for(const s of [-1,1])q.box(u+s*.309,y,.256,.568,1.52,.05,glass)
  q.box(u,y+.34,.295,1.25,.054,.04,trim)
  q.box(u,y-.86,.222,1.51,.11,.37,trim)
 }
 function home(id,i,j,color,count){
  const [,h,levels,,,a]=b[id],dx=a[j]-a[i],dz=a[j+1]-a[i+1],width=hypot(dx,dz)
  const ground=[]
  for(let k=0;k<a.length-2;k+=2)ground.push(height(a[k],a[k+1]))
  const base=ground.reduce((l,v)=>l+v,0)/ground.length
  const top=Math.max(h,Math.max(...ground)+1-base),bottom=Math.min(...ground)-base-.47
  const q=art.place(a[i]+dx/2,base,a[i+1]+dz/2,atan2(dz,dx))
  art.level('land',680)
  q.box(0,(top+bottom)/2,.067,width,top-bottom,.174,color)
  const sill=id===7894?1.03:.57
  q.box(0,(sill+bottom)/2,.111,width,sill-bottom,.174,'#897462')
  q.box(0,sill,.157,width+.06,.095,.157,cap)
  q.box(0,top-.12,.163,width+.16,.19,.31,trim)
  if(id===7896){
   q.box(0,top*.75,.1,width,top*.5-.32,.143,'#dedbcc')
   q.box(0,top*.5,.18,width+.08,.17,.18,cap)
   art.level('land',180)
   for(let row=0;row<16;row++){
    const y=top*.5+.19+row*.184
    q.box(0,y,.18,width,.015,.024,'#aea899')
    for(let k=0;k<12;k++)q.box((k-5.75+(row%2)*.5)*width/12,y+.09,.18,.016,.17,.025,'#aea899')
   }
  }
  if(id===7895){
   const half=width/2,peak=2.08
   for(let k=0;k<18;k++){
    q.box(0,top+.115*k,.078,width*(1-k/18),.13,.19,trim)
    q.box(0,top+.115*k,-3.89,width*(1-k/18),.13,.12,cherry)
   }
   // Extend the existing hipped roof over the projection of the gable.
   const pitch=atan2(peak+.13,half+.34)
   for(const s of [-1,1]){
    q.box(s*(half+.34)*.5,top+(peak-.13)*.5,-1.78,
     hypot(half+.34,peak+.13)+.06,.116,4.43,cherry,0,-s*pitch)
    q.rod(0,top+peak,.18,(half+.34)*s,top-.13,.18,.167,cherry)
    q.rod(0,top+peak-.16,.285,(half+.24)*s,top-.22,.285,.085,trim)
    q.box(s*.44,top+.74,.204,.53,.87,.081,iron)
    q.box(s*.44,top+.74,.252,.39,.78,.044,glass)
   }
  }
  art.level('land',355)
  for(let j=0;j<levels;j++)for(let k=0;k<count;k++){
   const u=width*((k+.5)/count-.5),y=top*(j+.57)/levels
   windowFrame(q,u,y)
   if(id===7894){
    q.box(u,.49,.227,.82,.42,.1,iron)
    q.box(u,.49,.292,.7,.31,.053,glass)
    q.box(u,.49,.33,.045,.34,.044,trim)
    q.box(u,y+.95,.21,1.63,.1,.235,trim)
   }
  }
 }
 home(7894,4,2,'#afa394',3)
 home(7895,4,2,'#eee7d8',3)
 home(7896,4,2,'#8f897b',2)
 home(16435,6,0,'#eee9e0',4)

 const road=r[1488][2]
 function site(i,u,d){
  const t=atan2(road[i+3]-road[i+1],road[i+2]-road[i])
  const x=road[i]+u*cos(t)-d*sin(t),z=road[i+1]+u*sin(t)+d*cos(t)
  return art.place(x,height(x,z),z,t)
 }
 function panels(i,start,end,d,stone){
  const n=Math.ceil((end-start)/2.36),w=(end-start)/n
  for(let j=0;j<n;j++){
   const q=site(i,start+(j+.5)*w,d)
   art.level('land',505)
   q.box(0,.69,0,w+.02,2.16,stone?.29:.083,stone?'#988770':'#247566')
   q.box(0,1.79,0,w+.032,.077,stone?.35:.104,stone?cap:'#337f69')
   art.level('land',210)
   if(stone){
    for(let k=0;k<6;k++){
     const blocks=(j+k)%2+3,s=w/blocks
     for(let l=0;l<blocks;l++)
      q.box((l+.5)*s-w/2,.095+k*.296,-Math.sign(d)*.143,s-.024,.274,.073,
       ['#b8a589','#bda887','#a99780','#cab893'][(j+k*3+l)%4])
    }
   }else{
    for(let k=0;k<13;k++)q.box(w*((k+.5)/13-.5),.79,.054,.036,1.95,.048,'#2d685a')
    q.box(-w/2,.78,0,.089,2.16,.127,iron)
   }
  }
 }
 panels(2,1.8,31,-4.16,false)
 panels(2,31,38,-4.16,true)
 panels(2,45,57,-4.16,true)
 panels(2,70,74,4.54,true)
 panels(4,.1,21.3,4.54,true)
 // Low metal gate below the white house.
 art.level('land',435)
 const low=site(2,59,-4.16)
 for(const s of [-1,1]){
  low.box(s*1.96,.61,0,.156,1.95,.156,iron)
  low.box(s*.969,.59,0,1.9,1.41,.11,'#8b8b84')
  for(let j=0;j<7;j++)low.box(s*(j+.5)*.27,.6,.061,.034,1.35,.042,'#706f69')
 }
 // Recessed garage on the uphill side of the bend.
 const g=site(2,65.67,4.55).frame(0,0,0,PI)
 g.box(0,1.65,-2.52,6.23,4.6,5.03,'#857465')
 for(const s of [-1,1]){
  g.box(s*1.393,1.1,.086,2.73,2.8,.137,'#5084a0')
  g.box(s*2.88,1.02,.092,.21,3.19,.38,'#988674')
  for(let k=0;k<8;k++)g.box(s*(k+.5)*.34,1.125,.178,.046,2.72,.053,'#467792')
  g.box(.177*s,1.18,.21,.064,.36,.071,iron)
 }
 g.box(0,2.63,.17,6.46,.19,1.39,'#b3aea1')
 g.box(0,3.12,.75,6.22,.86,.082,'#837f73')
 for(const y of [2.79,3.61,4.89])g.box(0,y,.75,6.36,.069,.094,iron)
 for(let j=-3;j<=3;j++)g.box(j*1.02,3.83,.75,.066,2.24,.082,iron)
 for(const s of [-1,1]){
  g.box(s*2.96,4.36,-4.8,.116,1.19,.116,iron)
  g.rod(s*2.96,4.87,-4.8,s*2.96,4.87,.75,.09,iron)
 }
 g.box(0,4.97,-2.13,6.7,.15,6.27,'#675b50')
 art.level('land')
}
