// Western Prudnaya. Approximate roadside elevations, cladding and planting.
export function pruWest(art,height,r,p,b,lamps=[]){
 const {atan2,cos,sin,hypot,ceil,PI}=Math
 const a=r[956][2],iron='#48463e',pale='#e8e3d9'
 function point(n,d){
  let i=a.length-2
  while(a[i-2]<n)i-=2
  const t=atan2(a[i-1]-a[i+1],a[i-2]-a[i])
  return [n-d*sin(t),a[i+1]+(n-a[i])*Math.tan(t)+d*cos(t),t]
 }
 function at(n,d){
  const [x,z,t]=point(n,d)
  return art.place(x,height(x,z),z,t)
 }
 art.level('land',400)
 for(const [first,last,d,step] of [[-118,-56,-6.92,3.7],[-40,-32,-6.5,3.16],[8,44,-6.5,3.16],[7,24,6.61,2.27],[30,45,6.18,5.83],[71,106,5.1,7.34],[133,143,7.6,6.12]]){
  for(let n=first;n<last;n+=step){
   const [x,z,t]=point(n,d+.75*sin(n))
   if(lamps.some(([u,v])=>hypot(x-u,z-v)<1.27))continue
   const f=art.place(x,height(x,z),z,t)
   if(n<45)f.part('hedge',0,1.01,0,5.87,3.95+sin(n),3.74,n%3>1?'#598137':'#507232',n)
   if(sin(n*3)>.45||n>=30&&n<45)continue
   const h=8.02+1.83*cos(n)
   f.cyl(0,2.17,0,.37,5.57,'#564738')
   for(let j=-1;j<=1;j++){
    const w=sin(n+j)*1.65
    f.rod(0,2.74,0,1.8*j,h*.71,w,.161,'#5d5145')
    f.part('stone',1.8*j,h-j*j,w,5.58,6.54,6.34,j===0?'#638141':j<0?'#436736':'#55753b',n)
   }
  }
 }
 // The forecourt faces the hill road. Leave the gravel apron free.
 const shop=at(-98,10.33)
 shop.box(0,.89,0,11.65,5.44,6.23,'#e2a17c')
 shop.box(0,-.52,0,11.8,2.27,6.42,'#896d58')
 shop.box(0,3.66,0,11.98,.22,6.68,'#57544e')
 for(let j=-2;j<=2;j++){
  const u=2.09*j
  shop.box(u,1.73,-3.18,1.95,j?1.78:2.66,.144,pale)
  shop.box(u,1.72,-3.28,1.76,j?1.61:2.52,.14,'#42545b')
  shop.box(u,1.72,-3.38,.064,j?1.64:2.52,.063,pale)
 }
 shop.box(0,3.13,-4.13,12.07,.24,2.68,'#423934')
 for(const x of [-5.77,-1.07,1.07,5.77])shop.box(x,1.21,-5.34,.13,3.86,.13,iron)
 art.level('land',245)
 for(const [first,last,d,style] of [[-79,-61,7.77,0],[-38,-31,5.44,1],[-31,-25,5.44,2],[-25,-14,5.44,1],[-14,-8,4.34,1],[-6,0,4.31,1],[58,64,5.12,3],[65,69,4.55,2],[69,92,4.56,3],[92,111,4.68,3],[112,130,7.15,3]]){
  const n=ceil((last-first)/1.91)
  for(let j=0;j<n;j++){
   const l=first+(last-first)*j/n,u=first+(last-first)*(j+1)/n
   const [x,z]=point(l,d),[X,Z]=point(u,d),h=height(x,z),w=hypot(X-x,Z-z)
   const f=art.place(x,h,z,atan2(Z-z,X-x))
   f.box(w/2,-.03,0,w+.04,1.18,.36,'#897962')
   if(!style)continue
   const col=style===3?'#b29e7b':style===1?'#969890':'#588578'
   f.box(w/2,1.14,0,w+.023,1.97,.181,col)
   f.box(w/2,2.11,0,w+.047,.12,.29,style===3?'#968269':iron)
   if(style===3){
    for(let k=0;k<5;k++)f.box(w/2,.63+k*.31,-.097,w,.026,.027,'#887960')
   }else{
    f.box(0,1.08,0,.13,2.43,.21,iron)
    for(let k=1;k<10;k++)f.box(k*w/10,1.31,-.096,.049,1.5,.048,style===2?'#72a396':'#aaa9a1')
   }
  }
 }
 for(let j=-1;j<=1;j++){
  const f=at(-70+j*1.05,5.52),col=j===0?'#39755a':'#94968f'
  f.box(0,.63,0,1.22,1.04,.96,col)
  f.box(0,1.19,0,1.32,.11,1.07,j===0?'#296344':'#bbbcb3')
  for(const s of [-1,1]){
   f.box(s*.39,.63,-.501,.066,.98,.064,col)
   for(const u of [-1,1])f.part('orb',s*.51,.092,u*.36,.154,.21,.211,iron)
  }
 }
 const bench=at(115,-4.77)
 for(const x of [-.93,.93])bench.box(x,.16,0,.118,.583,.51,iron)
 for(const z of [-.2,0,.2])bench.box(0,.49,z,2.36,.094,.17,'#305b9b')
 const stop=at(118,-4.67).frame(0,0,0,PI/2)
 stop.cyl(0,1.24,0,.087,3.24,'#818486')
 stop.box(0,2.62,0,.76,1.09,.09,'#235f99')
 stop.box(0,2.74,.064,.63,.69,.031,pale)
 stop.box(0,2.68,.096,.544,.253,.034,'#282c2d')
 for(let i=-1;i<=1;i++)stop.box(i*.166,2.74,.12,.133,.093,.02,pale)
 for(const x of [-.161,.161])stop.part('orb',x,2.544,.12,.099,.099,.044,'#262729')
 art.level('land')
}
