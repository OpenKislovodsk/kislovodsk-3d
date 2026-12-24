// Урицкого, 1. Вид от решётки санатория. Размеры деталей и шаг окон
// оценены по перспективе. Карнизы привязаны к высоте корпусов в scene.
export function villaWest(art,height,r,p,b){
 const {atan2,hypot,PI,sin,cos}=Math
 const white='#fcf9ef',stone='#b79b72',glass='#456072',cream='#f2dda7'
 function facade(id,i,n){
  const [,h,levels,,,a]=b[id],x=a[i],z=a[i+1],dx=a[i+2]-x,dz=a[i+3]-z
  const w=hypot(dx,dz),pitch=w/n,step=h/levels
  let base=0
  for(let j=0;j<a.length-2;j+=2)base+=height(a[j],a[j+1])/(a.length/2-1)
  const f=art.place(x,base,z,atan2(dz,dx)),{box,part,rod}=f
  const gallery=id===2292
  art.level('hotel',1250)
  box(w/2,h/2-.9,.015,w,h+1.8,.12,gallery?cream:'#f3f0e8')
  if(!gallery){
   box(w/2,step-.62,.08,w,2*step+1.24,.07,stone)
   box(w/2,2*step,.145,w,.19,.21,'#e6d4b8')
   box(w/2,.32,.135,w,.4,.12,'#90806b')
  }
  box(w/2,h-.13,.12,w+.14,.24,.47,white)
  box(w/2,h+.06,.08,w+.2,.15,.7,gallery?'#a96242':'#9d523b')
  for(let k=0;k<levels;k++){
   const floor=k*step
   // Со стороны проезда грунт поднимается почти на пол-этажа к востоку.
   const raised=k===0&&(gallery||i!==10)
   const y=raised?(gallery?2.36:2.59):floor+(gallery?1.53:2.06)
   const v=raised?(gallery?1.65:1.36):(gallery?2.61:1.89)
   if(gallery&&k){
    box(w/2,floor,1,w+.12,.24,2.17,white)
    box(w/2,floor+.57,1.96,w+.08,.97,.16,'#eee9dc')
    box(w/2,floor+1.08,1.96,w+.14,.1,.26,white)
    box(w/2,floor+.21,2.05,w,.085,.045,'#cabb9d')
    if(i===6||i===12){
     const end=i===6?.1:w-.1
     box(end,floor+.56,.98,.15,.96,1.92,'#eee9dc')
     box(end,floor+1.08,.98,.21,.1,1.92,white)
    }
   }
   for(let j=0;j<n;j++){
    const u=(j+.5)*pitch,l=gallery?1.98:1.37
    box(u,y,.167,l+.22,v+.22,.13,white)
    box(u,y,.245,l,v,.065,glass,0,0,1)
    art.level('hotel',530)
    box(u,y,.29,.067,v,.05,white)
    box(u,y+.25*v,.29,l,.07,.05,white)
    if(!gallery)box(u,y-v/2-.1,.26,l+.38,.13,.42,white)
    art.level('hotel',1250)
   }
  }
  if(gallery){
   box(w/2,h-.04,1.18,w+.12,.18,2.18,white)
   box(w/2,h+.12,1.07,w+.14,.14,2.44,'#a96242')
   for(let j=0;j<=n;j++)box(.11+(w-.22)*j/n,h/2-.65,1.8,.24,h+1.3,.24,white)
   if(i===10){
    // Закруглённый внешний угол соединяет галереи двух фасадов.
    for(let k=1;k<=levels;k++){
     const y=k*step
     f.cyl(w,y+.012,0,4.11,.19,white)
     if(k===levels){
      f.cyl(w,y+.126,0,4.29,.13,'#a96242')
      break
     }
     for(let j=0;j<8;j++){
      const a=(j+.5)*(atan2(11,-3)-atan2(2,6))/8
      box(w+1.96*sin(a),y+.56,1.96*cos(a),.42,.97,.16,'#eee9dc',-a)
      box(w+1.96*sin(a),y+1.075,1.96*cos(a),.43,.1,.26,white,-a)
     }
    }
   }
   if(i===8){
    // Над выступом центральной секции проходит лучковый фронтон.
    const cx=w/2,N=20
    for(let j=0;j<N;j++){
     const a=PI*j/N,d=a+PI/N
     const x1=cx+4.2*cos(a),x2=cx+4.2*cos(d)
     const y=2.54*sin(a+PI/(2*N))
     box((x1+x2)/2,h+.15+y/2,1.18,x1-x2+.01,y,1.98,cream)
     rod(x1,h+.16+2.54*sin(a),2.22,x2,h+.16+2.54*sin(d),2.22,.22,white)
    }
    box(cx,h+.84,2.18,4.8,1.25,.12,white)
    for(let j=-2;j<=2;j++)box(cx+j*.91,h+.84,2.26,.82,1.03,.05,glass)
   }
  }else{
   if(i===14||i===20){
    for(let j=1;j<n;j+=2){
     const u=j*pitch
     box(u,h+.49,-1.92,1.66,1.29,2.42,white)
     part('pyr',u,h+1.52,-1.92,2.22,.92,2.84,'#994e3b')
     box(u,h+.7,-.68,1.1,.7,.07,glass)
     box(u,h+.7,-.635,.07,.71,.07,white)
    }
   }
   if(i===14||i===18){
    art.level('trees',850)
    const count=Math.ceil(w/1.35),length=(w-.52)/count
    for(let j=0;j<count;j++){
     const u=.26+(j+.5)*length,[px,,pz]=f.world(u,0,2.36)
     const y=height(px,pz)-base
     box(u,y+.45,2.36,length+.04,1.48,1.16,j%2?'#546c33':'#4b662f')
     part('hedge',u,y+1.13,2.36,length*1.54,.53,1.37,'#668039')
    }
   }
  }
 }
 for(const [i,n] of [[10,3],[14,8],[18,2],[20,3]])facade(2291,i,n)
 for(const [i,n] of [[6,2],[8,5],[10,2],[12,3]])facade(2292,i,n)
 art.level('land')
}
