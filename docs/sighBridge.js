// Footpath 469 runs from the fairground to the Philharmonic, above Vokzalnaya.
const {cos,sin,atan2,hypot,PI,ceil,max}=Math
const iron='#4a5155',steel='#777f82',sand='#bc986e',cap='#e0c59c',tread='#b69e82'
export function sighBridge(art,height,roads){
 const path=roads[457][2],j=path.findIndex((v,k)=>!(k%2)&&v===-58&&path[k+1]===-281)
 if(j<0)throw Error('Vokzalnaya alignment changed')
 const x0=-65,z0=-307,dx=-9,dz=41,len=hypot(dx,dz)
 const u=path[j+2]-path[j],v=path[j+3]-path[j+1]
 const t=((path[j]-x0)*v-(path[j+1]-z0)*u)/(dx*v-dz*u)
 const x=x0+t*dx,z=z0+t*dz,a=atan2(dz,dx)
 const ground=(l,w=0)=>height(x+cos(a)*l-sin(a)*w,z+sin(a)*l+cos(a)*w)
 const y=max(...[-4,-2,0,2,4].map(l=>ground(l)))+6.55
 const p=art.place(x,y,z,a),span=8.3
 art.identify('Мостик вздохов')
 art.level('land',1200)
 p.box(0,-.17,0,2*span,.27,3.2,iron)
 for(let i=-23;i<=23;i++)p.box(i*.351,-.046,0,.344,.09,3.12,tread)
 function fence(m,from,to,h1,h2,w){
  for(const h of [.14,1.04,1.15])m.rod(from,h1+h,w,to,h2+h,w,h===1.15?.083:.047,iron)
  const n=ceil((to-from)/.15)
  for(let k=0;k<=n;k++){
   const f=k/n
   m.box(from+(to-from)*f,h1+(h2-h1)*f+.59,w,k%8?.026:.063,1.11,.044,iron)
  }
 }
 for(const s of [-1,1]){
  const w=1.44*s
  fence(p,-span,span,0,0,w)
  p.box(0,-1.18,w,16.66,.16,.17,iron)
  for(let i=0;i<12;i++){
   const l=-span+i*span/6,r=l+span/6
   p.box(l,-.76,w,.082,.94,.09,steel)
   p.rod(l,-1.18,w,r,-.27,w,.08,steel)
   p.rod(l,-.27,w,r,-1.18,w,.08,steel)
   if(s===1)p.box(l,-1.09,0,.082,.1,2.95,iron)
   p.rod(l,-1.06,-w,r,-1.06,w,.064,iron)
  }
 }
 for(const s of [-1,1]){
  const m=p.frame(0,0,0,s===1?0:PI),end=s===1?(1-t)*len:t*len
  const rise=y-ground(s*end),n=max(1,ceil(rise/.18)),run=(end-span)/n
  // Each flight ends at its original path vertex, even on sloping terrain.
  for(let i=0;i<n;i++){
   const l=span+(i+.5)*run,top=-(i+1)*rise/n,base=ground(s*l)-y-.37
   m.box(l,(base+top)/2,0,run+.009,top-base,3.02,sand)
   m.box(l,top-.035,0,run+.028,.07,3.1,cap)
  }
  for(const side of [-1,1]){
   fence(m,span,end,0,-rise,side*1.44)
   const g=ground(s*7,side*1.68)-y,rows=ceil((-3.64-g+.42)/.36)
   for(let i=0;i<rows;i++){
    const size=1.56+.063*i
    m.box(7,-3.82-i*.36,side*1.68,size,.349,size,i%2?sand:'#c6a377')
   }
   m.box(7,-3.58,side*1.68,1.98,.32,1.98,cap)
   for(const d of [-1,1]){
    const l=7+d*.43
    m.rod(l,-3.48,side*2.04,l,-1.16,side*1.42,.15,iron)
    m.rod(l,-3.48,side*2.04,7-d*.43,-1.16,side*1.42,.085,steel)
   }
   m.rod(7,-3.47,side*2.04,7,-1.16,-side*1.42,.105,steel)
   m.box(7,-1.19,side*1.42,1.6,.18,.5,iron)
   m.cyl(7.93,1.25,side*1.44,.085,2.53,iron)
   m.part('cup',7.93,2.65,side*1.44,.4,.53,.4,'#fff0c2',0,0,1)
   m.part('pyr',7.93,3.03,side*1.44,.56,.28,.56,iron)
  }
 }
 art.identify(null)
 art.level('trees',1020)
 // Keep trunks outside the road, parking, stairs and the platform building.
 for(const [tx,tz] of [[-21,-248],[-24,-255],[-35,-261],[-46,-266],[-53,-270],[-62,-269],[-84,-276],[-93,-280],[-103,-284],[-90,-319],[-82,-310],[-79,-299],[-62,-302],[-57,-295],[-48,-297],[-23,-280],[-12,-270]]){
  const q=art.place(tx,height(tx,tz),tz),h=9.8+2.17*sin(tx)
  q.cyl(0,h*.36,0,.41,h*.74,'#6d5141')
  if(tx%3){
   for(let k=0;k<5;k++){
    const w=(6-k*.91)*h/10
    q.part('spire',0,h*(.41+k*.134),0,w,h*.39,w,k%2?'#2f5945':'#37654d')
   }
  }else for(let k=0;k<5;k++){
   const b=2.41*k
   q.part('hedge',1.88*cos(b),h*.63+.62*k,1.88*sin(b),5.1,5.62,5.26,k%2?'#4e7037':'#608143')
  }
 }
 return {points:[-8.12,8.12].map(l=>[x+l*cos(a),z+l*sin(a)]),y}
}
