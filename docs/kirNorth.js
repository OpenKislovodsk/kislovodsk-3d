// Северная часть Кирова, от домов 64–68 до поворота на 8 Марта.
// Детали фасадов и высота подпорной стенки приблизительные.
export function kirNorth(art,height,r,p,b){
 const {atan2,cos,sin,hypot,PI,round,ceil}=Math
 const place=(x,z,t)=>art.place(x,height(x,z),z,t)
 const pale='#eeece0',metal='#858884',ink='#323939',pipe='#c69a4d'
 art.level('land',430)

 // The long faces are directed south. Follow the original floor grid and
 // vary the exposed depth of the grey plinth with the local grade.
 for(const [id,i,j] of [[2575,2,0],[2593,4,2],[2538,4,2],[2559,2,0],[2559,14,12],[2582,4,0]]){
  const [,h,levels,,,a]=b[id],x=a[i],z=a[i+1],dx=a[j]-x,dz=a[j+1]-z
  const w=hypot(dx,dz),cols=round(w/3.6),step=w/cols,dy=h/levels
  let y=0
  for(let k=0;k<a.length-2;k+=2)y+=height(a[k],a[k+1])
  y/=a.length/2-1
  const f=art.place(x,y,z,atan2(dz,dx))
  f.box(w/2,h-.17,.1,w,.22,.33,'#c9c3b5')
  f.box(w/2,.52,.11,w,.14,.26,'#b6b5ad')
  for(let k=0;k<cols;k++){
   const u=(k+.5)*step,[xx,,zz]=f.world(u,0,.1)
   const bottom=Math.min(.1,height(xx,zz)-y-.55)
   f.box(u,(bottom+.5)/2,.076,step,.5-bottom,.2,'#a09f9b')
   for(let m=0;m<levels;m++){
    const v=(m+.53)*dy
    f.box(u,v,.049,1.86,1.78,.125,pale)
    f.box(u,v,.123,1.64,1.59,.054,(k+m)%3?'#52616a':'#71808a')
    f.box(u+.22,v,.163,.074,1.61,.054,pale)
    f.box(u,v+.42,.163,1.68,.066,.054,pale)
    f.box(u,v-.9,.12,1.99,.1,.34,'#dbd8c9')
   }
  }
  if(id===2593||id===2538||id===2575){
   f.rod(.35,.74,.32,w-.35,.74,.32,.091,pipe)
   for(const u of [.35,w-.35]){
    f.rod(u,.74,.32,u,2.38,.32,.093,pipe)
    f.rod(u,2.38,.32,u,2.38,0,.09,pipe)
   }
   for(let u=1;u<w;u+=3.8)f.box(u,.71,.22,.05,.07,.32,ink)
  }
  for(const u of [.24,w-.24]){
   f.cyl(u,h*.54,.21,.116,h*.88,'#837e75')
   f.rod(u,h*.1,.21,u,h*.1-.13,.44,.117,metal)
  }
 }

 // Crosswalk signs face each approaching lane, with a second pair on the spur.
 for(const [x,z,t,gap] of [[282.32,-1699,-1.598,4.06],[289,-1766.11,.838,2.53]]){
  for(const s of [-1,1]){
   const d=s*gap,v=s*2.37
   const a=place(x-d*sin(t)-v*cos(t),z+d*cos(t)-v*sin(t),t+s*PI/2)
   a.cyl(0,1.12,0,.073,3.15,metal)
   a.box(0,2.31,0,1.05,1.05,.085,'#d8de40')
   a.box(0,2.31,.052,.86,.86,.033,'#1f5396')
   for(let k=0;k<15;k++)a.box(0,2.65-k*.047,.082,.056+.048*k,.05,.028,pale)
   a.part('orb',.055,2.433,.11,.096,.096,.04,ink)
   a.rod(.033,2.384,.11,-.016,2.226,.11,.06,ink)
   for(const j of [-1,1]){
    a.rod(-.016,2.228,.11,j*.139,2.08,.11,.044,ink)
    a.rod(.018,2.33,.11,j*.122,2.236,.11,.04,ink)
   }
  }
 }
 const limit=place(289.72,-1586,-.031)
 limit.cyl(0,1.6,0,.072,3.76,metal)
 for(const [v,col,fill] of [[2.42,'#bd332a',pale],[3.29,'#aa3732','#315889']]){
  limit.part('orb',0,v,.059,.806,.806,.105,col)
  limit.part('orb',0,v,.11,.673,.673,.046,fill)
 }
 limit.sign(0,2.42,.14,.48,.401,'40',ink,pale)
 limit.rod(-.25,3.54,.14,.25,3.04,.14,.076,'#bd4232')
 for(let j=-2;j<=2;j++){
  const u=j*.041
  limit.rod(-.24+u,3.05-u,.2,.24+u,3.53-u,.2,.022,'#434546')
 }

 const cabinet=place(289.94,-1640,PI/2)
 cabinet.box(0,.03,0,1.41,.61,.68,'#888278')
 cabinet.box(0,1.24,0,1.29,1.91,.59,'#a7aaa2')
 cabinet.box(0,2.21,0,1.39,.075,.67,'#727970')
 for(const s of [-1,1]){
  cabinet.box(s*.317,1.24,.303,.604,1.83,.039,'#bfc2b8')
  cabinet.box(s*.077,1.16,.344,.056,.158,.045,ink)
  for(let i=0;i<4;i++)cabinet.box(s*.32,.51+i*.055,.327,.39,.024,.036,'#686e65')
 }

 // Staggered stone courses follow the last bend and the slope.
 for(const [x,z,u,v] of [[276.2,-1749,275.51,-1775],[275.51,-1775,274.12,-1788]]){
  const l=hypot(u-x,v-z),n=ceil(l/1.23),step=l/n
  for(let i=0;i<n;i++){
   const a=(i+.5)/n,g=place(x+a*(u-x),z+a*(v-z),atan2(v-z,u-x))
   g.box(0,.18,0,step+.018,1.34,.52,'#746d5d')
   for(let k=0;k<3;k++)for(let s of [-1,1]){
    g.box(s*step/4,.12+.274*k,-.26,step/2-.018,.253,.086,(k+i+s)%3?'#958876':'#a09682')
   }
   g.box(0,.89,0,step+.021,.125,.69,'#b2a890')
  }
 }

 art.level('trees',470)
 for(const [x,z,u,v] of [[274,-1455,275,-1485],[274,-1503,273,-1558],[290,-1676,290,-1694],[290,-1702,290,-1705],[294,-1711,294,-1732]]){
  const l=hypot(u-x,v-z),n=ceil(l/1.55)
  for(let i=0;i<n;i++){
   const a=(i+.5)/n,g=place(x+a*(u-x),z+a*(v-z),atan2(v-z,u-x))
   g.box(0,.24,0,l/n+.035,.94,1.06,'#49642f')
   g.part('hedge',0,.59,0,2.31,1.02,1.34,i%2?'#5c7939':'#537035',.04*sin(i))
  }
 }
}
