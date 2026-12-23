// Нижняя поперечная аллея Долины роз. Габариты тележки, орнамент,
// шаг посадок и расположение фонарей приблизительные.
const {PI,sin,cos,atan2}=Math
function site(r,x,offset){
 const a=r[70][2]
 let i=0
 while(i+4<a.length&&a[i+2]<x)i+=2
 const m=(a[i+3]-a[i+1])/(a[i+2]-a[i]),t=Math.atan(m)
 return [x-offset*sin(t),a[i+1]+(x-a[i])*m+offset*cos(t),t]
}
export function paintRoseKiosk(c,r,real,fine){
 const [x,z,t]=site(r,1419,2.55)
 c.save()
 c.translate(x,z);c.rotate(t)
 c.fillStyle=real?'#8c877b':'#b3ab9d'
 c.fillRect(-5.4,0,10.8,6.4)
 if(fine){
  const tones=['#a09b90','#ada799','#a9a498','#b1a99f']
  for(let j=0;j<32;j++)for(let i=0;i<27;i++){
   const u=-5.4+i*.4+(j%2)*.2
   c.fillStyle=tones[(j*7+i*i+Math.floor(i/3))%4]
   c.fillRect(u,j*.2,Math.min(.384,5.38-u),.184)
  }
 }
 c.restore()
}
function cart(art,height,r){
 const [x,z,t]=site(r,1419,5.65)
 const white='#fff8eb',gold='#be853b',brass='#97642e',silver='#aeb4b4',cream='#f7ead2'
 // A level stone plinth takes up the slope below the wheels.
 const base=height(x,z)+.38
 const {box,cyl,rod,part,sign}=art.place(x,base,z,t+PI)
 box(0,-.42,0,4.85,.78,2.54,'#908e84')
 box(0,-.044,0,4.94,.085,2.61,'#ccc7b8')
 for(let i=0;i<3;i++)box(-.13,-.48-i*.144,1.44+i*.29,4.53,.66,.31,'#bbb5a8')
 box(0,.615,0,4.08,.9,1.26,white)
 box(0,1.112,0,4.26,.094,1.43,brass)
 box(0,1.167,0,4.25,.039,1.42,white)
 for(const s of [-1,1]){
  box(0,.21,s*.642,4.12,.069,.052,gold)
  box(0,1.006,s*.642,4.12,.042,.052,gold)
  for(const w of [-.6,.6])cyl(s*1.982,1.74,w,.071,1.54,silver)
  for(const v of [-.71,.71]){
   const u=s*1.552
   for(let j=0;j<24;j++){
    const a=j*PI/12,b=(j+1)*PI/12
    rod(u+.439*cos(a),.46+.439*sin(a),v,u+.439*cos(b),.46+.439*sin(b),v,.047,gold)
    if(!(j%2))rod(u,.46,v,u+.418*cos(a),.46+.418*sin(a),v,.026,gold)
   }
   part('cyl',u,.46,v,.163,.156,.163,brass,0,0,0,PI/2)
  }
 }
 sign(0,.755,.644,2.21,.368,'МОРОЖЕНОЕ','#a4221d',white)
 sign(0,.48,.644,1.83,.195,'ПРОХЛАДНЫЕ НАПИТКИ','#a4221d',white,true)
 box(0,1.735,-.608,3.98,1.14,.049,'#bebcb1')
 for(let i=0;i<9;i++)box(0,1.26+.12*i,-.578,3.95,.017,.012,silver)
 box(0,1.44,-.39,3.9,.05,.37,cream)
 for(let i=0;i<12;i++){
  const u=i*.28-1.53
  cyl(u,1.59,-.38,.103,.25,i%2?'#558e90':'#979b62')
  cyl(u,1.74,-.38,.059,.069,i%3?gold:'#3a9379')
 }
 box(-1.45,1.316,.19,.67,.25,.54,'#4e5558')
 box(-1.45,1.49,.23,.52,.21,.09,'#303c40')
 part('mansard',0,2.508,0,4.68,.405,2.124,white)
 box(0,2.31,0,4.72,.062,2.15,cream)
 const stripes=['#be3730','#f6cc41','#388753']
 for(const side of [-1,1]){
  for(let i=0;i<16;i++){
   const u=(i-7.5)*.294,color=stripes[i%3]
   box(u,2.23,side*1.063,.293,.163,.032,color)
   part('cyl',u,2.154,side*1.063,.292,.034,.292,color,0,0,0,PI/2)
  }
  for(let i=0;i<7;i++){
   const w=(i-3)*.299,color=stripes[(i+1)%3]
   box(side*2.343,2.23,w,.032,.163,.299,color)
   part('cyl',side*2.343,2.154,w,.298,.034,.298,color,0,PI/2)
  }
 }
}
function lamp(f){
 const dark='#313539'
 f.cyl(0,1.961,0,.108,4.41,dark)
 f.cyl(0,.22,0,.244,.84,dark)
 for(const y of [.62,.715,3.42,3.73,4.06])f.cyl(0,y,0,.171,.078,dark)
 for(const d of [-1,1]){
  f.rod(0,3.68,0,d*.41,4.067,0,.053,dark)
  for(let j=0;j<10;j++){
   const a=j*.24,b=a+.24
   f.rod(d*(.42+.28*cos(a)),3.865+.28*sin(a),0,d*(.42+.28*cos(b)),3.865+.28*sin(b),0,.044,dark)
  }
  f.rod(.7*d,3.87,0,.7*d,3.74,0,.052,dark)
  f.cyl(.7*d,3.744,0,.197,.083,dark)
  f.part('orb',.7*d,3.517,0,.461,.461,.461,'#fff2c9',0,0,1)
 }
}
export function roseKiosk(art,height,r,p,b){
 art.level('land',640)
 cart(art,height,r)
 for(const x of [1394,1415,1443,1467,1492,1514,1541]){
  const [u,v,t]=site(r,x,3.66)
  lamp(art.place(u,height(u,v),v,t))
 }
 art.level('trees',950)
 // Leave the longitudinal walk through the roses and the two eastern paths open.
 for(let x=1380;x<=1533;x+=6){
  if(x>=1416&&x<=1439||x>=1518)continue
  const [u,v]=site(r,x,-4.13),f=art.place(u,height(u,v),v)
  f.cyl(0,.59,0,.167,1.66,'#534732')
  for(let j=0;j<3;j++){
   const w=1.32-.145*j
   f.part('stone',0,1.67+j*1.077,0,w,3.04+.29*sin(x),w,['#2b502c','#365d31','#416834'][j])
  }
 }
 for(const [u,v] of [[1406,588],[1411,593],[1427,589],[1423,594],[1404,599],[1415,602]]){
  const f=art.place(u,height(u,v),v),H=8+sin(u)
  f.cyl(0,H/2-.1,0,.415,H+.72,'#865435')
  for(let j=0;j<6;j++){
   const a=j*2.399+u,x=2*cos(a),z=2*sin(a),y=H+j*.6
   f.rod(0,H-2,0,x,y,z,.15,'#765035')
   f.part('hedge',x,y+.47,z,4.6,2.85,4.42,j%2?'#315536':'#456644')
  }
 }
 art.level('land')
}
