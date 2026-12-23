// Тоннель у «Луча». Высоты и отделка приблизительные, уклон следует рельефу.
export function luchTunnel(art,height,r,p,b){
 const {atan2,hypot,cos,sin,PI}=Math
 const stone='#bdac8e',cap='#d4c6ad',base='#686254',seam='#908368',bar='#302c26'
 const [x,z,X,Z]=r[1085][2],angle=atan2(Z-z,X-x),L=hypot(X-x,Z-z)
 const at=(s,d=0)=>height(x+cos(angle)*s-sin(angle)*d,z+sin(angle)*s+cos(angle)*d)
 const f=art.place(x,0,z,angle)
 art.level('land',520)
 // Lay each section on the grade between neighbouring ribs.
 const bays=9,step=L/bays
 function rail(g,s,t,u,v){
  for(const [i,h] of [[s,u],[(s+t)/2,(u+v)/2]]){
   g.cyl(i,h+.36,1.84,.055,1.12,'#e4dac2')
  }
  g.rod(s,u+.9,1.84,t,v+.9,1.84,.066,'#ab3a2f')
 }
 for(let j=0;j<bays;j++){
  const s=j*step,t=s+step,u=at(s),v=at(t),m=(s+t)/2,h=(u+v)/2
  const w=hypot(step,v-u),a=atan2(v-u,step)
  function slab(y,d,dy,dz,col){
   f.box(m,h+y,d,w+.035,dy,dz,col,0,a)
  }
  for(const side of [-1,1]){
   const d=.7+side*3.13
   slab(2.11,d,6.64,.61,j%2?'#ae9e82':stone)
   slab(.19,d,1.38,.64,base)
   for(let k=1;k<8;k++)slab(.89+k*.51,d,.021,.622,seam)
   slab(5.58,d,.37,.79,cap)
   slab(5.94,d,.43,.75,'#896e51')
   for(let k=0;k<3;k++){
    const n=(k+.5)/3
    f.part('hedge',s+step*n,u+(v-u)*n+6.32,d,1.81,1.33+.33*sin(m+k),1.39,k===1?'#43612c':'#577838')
   }
  }
  slab(5.13,.7,.43,6.95,'#918575')
  slab(5.49,.7,.31,6.07,'#6c883c')
  rail(f,s,t,at(s,1.84),at(t,1.84))
 }
 for(let j=0;j<=bays;j++){
  const s=j*step,h=at(s),end=j===0||j===bays
  for(const d of [-2.23,3.63]){
   f.box(s,h+2,d,.54,5.17,.52,stone)
   f.box(s,h+.28,d,.59,1.29,.56,base)
   f.box(s,h+4.4,d,.67,.21,.62,cap)
  }
  f.box(s,h+4.76,.7,.57,.51,6.81,stone)
  if(!end)continue
  const a=j===0?-1:1
  f.box(s,h+5.24,.7,.66,.79,6.97,stone)
  for(let i=-5;i<=5;i++)f.box(s+.338*a,h+5.26,.7+i*.589,.03,.71,.572,cap)
  f.box(s,h+5.72,.7,.78,.18,7.11,cap)
  for(let k=-15;k<=15;k++){
   const d=.7+k*.215
   f.box(s,h+6.26,d,.05,1.13,.05,bar)
   if(k%3===0)f.part('spire',s,h+6.94,d,.1,.24,.1,bar)
  }
  for(const y of [6,6.69])f.box(s,h+y,.7,.068,.072,6.61,bar)
 }
 // Flared approaches, leaving a gap at the pedestrian entrance.
 function approach(ax,az,bx,bz,count,entry){
  const a=atan2(bz-az,bx-ax),l=hypot(bz-az,bx-ax)/count
  const g=art.place(ax,0,az,a)
  const terrain=(s,d)=>height(ax+cos(a)*s-sin(a)*d,az+sin(a)*s+cos(a)*d)
  for(let i=0;i<count;i++){
   const s=l*i,t=s+l,m=s+l/2
   if(!entry||i>=2&&i<count-1)rail(g,s,t,terrain(s,1.84),terrain(t,1.84))
   for(const sign of [-1,1]){
    if(entry&&sign===1&&(i<3||i===count-1))continue
    const d=.7+sign*3.13-(entry&&sign<0?.39:0)
    const h=terrain(m,d),u=terrain(s,d),v=terrain(t,d),w=hypot(l,v-u)
    const slope=atan2(v-u,l),rise=1.3+4.06*(entry?(i+1)/count:1-i/count)
    g.box(m,h+(rise-1)/2,d,l+.12,rise+1,.58,stone)
    g.box(m,h+.13,d,w+.11,1,.64,base,0,slope)
    g.box(m,h+rise,d,l+.11,.14,.73,cap)
    for(let k=.8;k<rise-.1;k+=.47)g.box(m,h+k,d,l,.021,.61,seam)
    g.box(m,h+rise+.5,d,.065,1.15,.065,bar)
    for(const y of [.24,.89])g.box(m,h+rise+y,d,l+.08,.043,.054,bar)
    for(let k=-3;k<=3;k++)g.box(m+k*l/7,h+rise+.54,d,.033,.88,.036,bar)
   }
  }
 }
 approach(169,66.55,x,z,10,true)
 approach(X,Z,110,116,8,false)
 // Height warning pictogram. No inferred numerical restriction.
 const g=f.frame(-5.3,at(-5.3,3.24),3.24,PI/2)
 g.cyl(0,1.43,0,.078,3.17,'#777770')
 g.cyl(0,3,0,.094,.47,bar)
 for(const [diam,d,color] of [[.81,.061,'#a53224'],[.68,.11,'#eee7d8']])
  g.part('cyl',0,3,d,diam,.065,diam,color,0,0,0,PI/2)
 for(const k of [-1,1]){
  g.box(0,3+.22*k,.151,.31,.031,.018,bar)
  g.box(0,3+.13*k,.151,.034,.17,.017,bar)
  for(const j of [-1,1])g.rod(.072*j,3+.14*k,.151,0,3+.055*k,.151,.026,bar)
 }
}
