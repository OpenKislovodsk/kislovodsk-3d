// Yermolova upstream from Kabardinskaya. Heights and setbacks are approximate.
export function erNorth(art,height,r,p,b){
 const {atan2,sin,cos,PI,hypot,ceil}=Math
 const a=r[166][2],iron='#46463e',ivory='#f7ecdb',slate='#747878',glass='#435667',teal='#377b74'
 function at(x,d){
  let i=2
  while(a[i]>x)i+=2
  const dx=a[i]-a[i-2],dz=a[i+1]-a[i-1],t=atan2(dz,dx)
  const u=x-d*sin(t),v=a[i+1]+(x-a[i])*dz/dx+d*cos(t)
  return art.place(u,height(u,v),v,t+(d>0?PI:0))
 }
 art.level('land',385)
 for(const [id,i,j,n,col] of [
  [6194,0,6,2,'#a99c7f'],[6190,0,6,1,'#b2a58b'],[6189,0,6,1,'#b8aea0'],
  [6187,0,6,3,'#c5b59f'],[6186,0,6,2,'#888680'],[16609,6,4,4,'#e0af96'],
  [6180,6,4,5,'#dcaa90'],[3587,4,2,2,'#d1b27d'],[3588,6,4,3,'#d1b27d'],[6178,4,2,2,'#dec89d']
 ]){
  const [,h,f,,,g]=b[id],dx=g[j]-g[i],dz=g[j+1]-g[i+1],w=hypot(dx,dz)
  let y=0
  for(let k=0;k<g.length-2;k+=2)y+=height(g[k],g[k+1])
  const o=art.place(g[i]+dx/2,y/(g.length/2-1),g[i+1]+dz/2,atan2(dz,dx))
  const shell=id===6186
  o.box(0,h/2-.3,.05,w,h+.6,.082,col)
  o.box(0,-.51,.08,w,2.24,.13,'#85776a')
  o.box(0,.63,.12,w,.103,.19,'#c5b9a9')
  o.box(0,h-.18,.14,w,.22,.32,shell?slate:ivory)
  if(shell){
   for(let row=0;row<6;row++){
    const count=8+row%2,s=w/count
    for(let j=0;j<count;j++)o.box(s*(j+.5)-w/2,.45-.31*row,.17,s-.024,.282,.12+.065*sin(j+row),['#9d8979','#a59882','#7c7266','#837c71'][(j+row)%4])
   }
   for(const u of [-1,0,1])o.box(u*(w/2-.17),h/2,.148,.33,h,.26,'#97948c')
   for(let j=0;j<f;j++){
    const v=j*h/f
    o.box(0,v+.8,.17,w,.23,.29,'#a9a69f')
    for(const u of [-1,1]){
     o.box(u*w/4,v+2.05,.12,w/2-.58,2.34,.08,'#494641')
     o.box(u*w/4,v+2.12,.17,w/2-.78,2.19,.04,'#292825')
    }
   }
   continue
  }
  if(id===6190||id===6189){
   for(const s of [-1,1]){
    const u=1.45*s
    o.box(u,1.47,.15,2.88,2.96,.17,id===6190?'#887360':'#7e868a')
    for(let j=-6;j<=6;j++)o.box(u+j*.219,1.44,.249,.041,2.86,.036,id===6190?'#756557':'#939a9c')
    o.box(s*.22,1.27,.28,.075,.32,.075,iron)
   }
   o.box(0,3.05,.32,6.23,.12,.72,slate)
   continue
  }
  for(let j=0;j<n;j++)for(let l=0;l<f;l++){
   const u=((j+.5)/n-.5)*w,v=h*(l+.54)/f,trim=id===16609?'#89634b':ivory
   o.box(u,v,.13,1.46,1.79,.105,trim)
   o.box(u,v,.19,1.28,1.61,.046,glass)
   o.box(u,v,.234,.067,1.64,.056,trim)
   o.box(u,v+.39,.235,1.31,.06,.052,trim)
   o.box(u,v-.92,.21,1.59,.094,.31,ivory)
  }
  if(id===6194){
   o.box(0,.88,.72,w-.2,.18,1.3,'#a49e92')
   o.box(0,1.37,1.29,w-.18,.86,.115,teal)
   o.box(0,1.8,1.29,w-.1,.07,.16,ivory)
   for(const s of [-1,1])o.box(s*(w/2-.16),1.37,.72,.11,.86,1.3,teal)
   for(let j=-9;j<=9;j++)o.box(j*.306,1.37,1.36,.044,.83,.038,'#61958b')
  }
 }
 for(const [lo,hi,d,style] of [
  [-738,-734,-4.02,'mesh'],[-744,-739,-5.14,'tin'],[-748,-744,-4.98,'mesh'],
  [-741,-738,4.93,'gate'],[-748,-741,4.93,'gate'],[-765,-756,-5.86,'tin'],
  [-789,-780,-6.17,'stone'],[-838,-803,-7.28,'mesh'],[-883,-867,-6.4,'stone'],
  [-937,-900,-5.37,'stone'],[-952,-946,-5.55,'stone']
 ]){
  const count=ceil((hi-lo)/1.02)
  for(let j=0;j<count;j++){
   const x=lo+(hi-lo)*(j+.5)/count,o=at(x,d),q=o.world(1,0,0)
   const w=(hi-lo)/count/Math.abs(q[0]-o.world(0,0,0)[0])+.018
   if(style==='stone'){
    o.box(0,-.12,0,w,1.06,.33,'#958671')
    for(let k=0;k<3;k++)for(const s of [-1,1])o.box(s*w*.25,.307-.253*k,.16,w*.5-.019,.233,.13,'#afa58e')
    o.box(0,.44,0,w,.091,.46,'#c3b9a3')
   }else if(style==='mesh'){
    o.cyl(-w/2,.51,0,.054,1.47,iron)
    for(const h of [.18,1.09])o.box(0,h,0,w,.04,.04,iron)
    for(let k=0;k<4;k++){
     const u=-w/2+w*k/4
     o.rod(u,.19,0,u+w/4,1.09,0,.017,'#807d68')
     o.rod(u,1.09,0,u+w/4,.19,0,.017,iron)
    }
   }else{
    const gate=style==='gate'
    o.box(0,.76,0,w,2.48,.14,gate?'#bda989':'#8f9695')
    o.box(0,2.04,0,w,.113,.31,gate?'#8a7866':slate)
    for(let k=0;k<7;k++)o.box(((k+.5)/7-.5)*w,.94,.084,.041,2.08,.056,gate?'#af9c7d':'#b5babb')
   }
  }
 }
 const leaves=['#466137','#5f793b','#66834b','#395b31']
 for(const [lo,hi,d] of [[-761,-750,5.82],[-788,-765,7.45],[-859,-807,6.63],[-881,-870,7.64],[-903,-842,-6.09],[-938,-913,6.01],[-974,-970,5.98]]){
  for(let x=lo;x<hi;x+=1.78){
   const o=at(x,d+.13*sin(7*x))
   o.part('stone',0,.69,0,2.7,1.97+.57*cos(x),lo===-938?1.13:2.13,leaves[Math.abs(Math.floor(x))%4],x)
  }
 }
 for(const [x,d] of [[-741,6.56],[-746,5.83],[-757,6.5],[-770,8.41],[-787,6.88],[-811,10.12],[-819,8.2],[-843,9.33],[-855,7.34],[-873,8.37],[-875,-8.87],[-892,-7.22],[-915,-7.04],[-922,-8.22],[-933,-7.07],[-927,6.74],[-952,6.27],[-963,5.76]]){
  const o=at(x,d),birch=x< -905&&d<0,h=6.78+1.22*sin(x)
  o.cyl(0,h*.39,0,birch?.24:.39,h*.82,birch?'#dbdad2':'#665443')
  if(birch)for(let j=1;j<9;j++)o.cyl(0,j*.41,0,.25,.067,'#443f39')
  for(let j=0;j<4;j++){
   const t=x+1.59*j,u=1.32*cos(t),v=1.23*sin(t)
   o.rod(0,h*.48,0,u,h-.68,v,.129,'#705e4b')
   o.part('stone',u,h+.68*cos(t),v,birch?3.35:4.64,5.21,4.21,leaves[j],t)
  }
 }
}
