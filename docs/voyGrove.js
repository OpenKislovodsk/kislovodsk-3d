// The unpaved part of Voykova. Heights and planting intervals are estimates.
export function voyGrove(art,height,r,p,b){
 const {sin,cos,atan2,hypot,round}=Math
 const road=r[1425][2]
 // Station zero is the junction with Shevchenko Lane. Positive offsets face south.
 function at(s,d){
  const i=s<0?4:0
  const a=atan2(road[i+1]-road[3],road[i]-road[2])-(s<0?Math.PI:0)
  const x=road[2]+s*cos(a)-d*sin(a),z=road[3]+s*sin(a)+d*cos(a)
  return art.place(x,height(x,z),z,a)
 }
 const bark='#68503b',timber='#79644b',zinc='#a6aaa6'
 const leaves=['#426338','#628345','#577136','#3d653d','#759449']
 const open=s=>Math.abs(s+14)<2.6||Math.abs(s-29)<2.7
 art.level('land',430)
 for(let i=0;i<23;i++){
  const s=-15+i*6.04+sin(i)*1.25
  const f=at(s,7.5+cos(i*4)*1.67),h=6.8+2.15*sin(i*2)
  f.cyl(0,h*.29-.33,0,.33,h*.58+1,bark)
  for(let j=0;j<3;j++){
   const a=j*2.1+i*3,u=cos(a)*1.5,d=sin(a)*1.42,y=h*(.58+.08*j)
   f.rod(0,h*.29,0,u,y,d,.15,bark)
   f.part('stone',u,y+.53,d,4.67,4.85,4.47,leaves[(i+j)%5],a,.18*sin(i+j))
  }
  f.part('stone',0,h+.07,0,4.04,3.92,4.16,leaves[(i+1)%5],i)
 }
 for(let i=0;i<85;i++){
  const s=-17+i*1.62
  if(!open(s)&&Math.abs(s)>3.2){
   const h=1.86+.68*cos(i*4)
   at(s,3.98+.28*sin(i)).part('stone',0,h*.33,0,3.2,h,2.63,leaves[i%5],sin(i)*.3)
  }
 }
 for(const [s,d] of [[-9,-5.3],[15,-4.7],[31,-5.8],[53,-6.8],[66,-8.1],[101,-6.7]]){
  const f=at(s,d)
  f.cyl(0,1.71,0,.24,4.39,bark)
  for(let j=-1;j<2;j++)f.part('stone',1.19*j,4.59+cos(j*2),.55*j,3.64,4.54,3.16,leaves[2+j],j)
 }
 const poplar=at(111,-4.83)
 poplar.cyl(0,3.7,0,.51,8.25,'#887e69')
 for(let j=0;j<8;j++){
  const u=cos(j*2)*.75,d=sin(j*2)*.69,y=5.4+j*1.22
  poplar.rod(0,y-3,0,u,y,d,.13,bark)
  poplar.part('stone',u,y+1,d,2.57,6.31,2.48,leaves[j%5],j)
 }
 for(const s of [7,40,73,106]){
  const f=at(s,2.94)
  f.cyl(0,3.3,0,.22,7.31,timber)
  f.box(0,.89,.18,.24,2.41,.24,'#928e83')
  for(const y of [.5,1.75])f.box(0,y,.08,.29,.075,.49,'#4f5048')
  f.box(0,6.69,0,.11,.12,1.23,'#4f5048')
  for(const d of [-.47,.47])f.cyl(0,6.82,d,.123,.19,'#dbdcd4')
 }
 // A weathered metal fence with separate leaves at the entrances.
 for(const [start,end,d] of [[5,21,-4],[21,25,-4],[25,46,-4],[46,50,-4],[50,83,-4],[83,87,-4],[87,107,-4],[107,119,-4]]){
  const n=round((end-start)/2),step=(end-start)/n,gate=end-start===4
  for(let j=0;j<n;j++){
   const f=at(start+(j+.5)*step,d)
   f.box(0,.74,0,step+.01,2,.09,gate?'#774d40':j%3?zinc:'#a1a6a3')
   f.box(-step/2,.81,.02,.086,2.09,.14,'#646964')
   f.box(0,1.74,.01,step,.045,.141,'#6f7676')
   art.level('land',125)
   for(let k=-3;k<=3;k++)f.box(k*step/7,.77,.055,.042,1.9,.039,gate?'#865347':'#b6bbb8')
   art.level('land',430)
  }
 }
 art.level('land',195)
 for(let i=0;i<139;i++){
  const s=i-18
  for(const d of [-1,1]){
   if(d<0?(Math.abs(s)<5||[23,48,85].some(x=>Math.abs(s-x)<2.3)):open(s)||Math.abs(s)<3.8)continue
   const f=at(s,d*(2.57+.18*sin(i*7+d)))
   f.part('hedge',0,.15,0,1.17,.57+.23*cos(i*3),.71,i%3?'#78883f':'#95a24e',.22*sin(i))
   if(i%4===0)for(let k=-1;k<=1;k++){
    f.rod(k*.13,0,0,k*.22,.57+.12*k,.07,.035,'#929052')
    f.part('hedge',k*.22,.57+.12*k,.07,.13,.11,.12,i%8?'#e4d499':'#dedfc7')
   }
  }
 }
 // Street-facing plaster, timber trims and divided windows on the existing footprints.
 art.level('land',315)
 for(const [id,i,j,n] of [[14614,2,4,3],[4509,10,8,2],[4508,6,4,4]]){
  const a=b[id][5],dx=a[j]-a[i],dz=a[j+1]-a[i+1],w=hypot(dx,dz)
  let base=0
  for(let k=0;k<a.length-2;k+=2)base+=height(a[k],a[k+1])/(a.length/2-1)
  const f=art.place((a[i]+a[j])/2,base,(a[i+1]+a[j+1])/2,atan2(dz,dx))
  f.box(0,1.6,0,w,4.04,.16,id===4509?'#bca47e':'#dcd6bf')
  f.box(0,-.1,.02,w,1.66,.2,'#92836d')
  f.box(0,3.62,.14,w+.34,.21,.44,'#767771')
  for(let k=0;k<n;k++){
   const x=w*((k+.5)/n-.5),trim=id===4509?'#486465':'#eee6d1'
   f.box(x,2,.14,1.37,1.72,.17,trim)
   f.box(x,2,.23,1.13,1.48,.06,'#455459')
   for(const dx of [-.19,.19])f.box(x+dx,2,.28,.048,1.55,.07,trim)
   f.box(x,2.36,.28,1.22,.07,.068,trim)
   for(const y of [1.11,2.89])f.box(x,y,.19,1.55,.11,.34,timber)
  }
 }
 art.level('land')
}
