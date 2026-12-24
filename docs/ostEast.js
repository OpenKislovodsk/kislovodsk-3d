// Островского, от торгового ряда до улицы Андрея Губина.
// Размеры витрин, ступеней и гаражей приблизительные. Знаки у Губина
// и угловой магазин уже входят в mira.js и gubMiddle.js.
export function ostEast(art,height,r,p,b){
 const {atan2,cos,sin,hypot}=Math
 const pale='#efe9dd',steel='#747778',ink='#343b3d',pane='#536775',brick='#b64b38'
 function at(x,z,t){return art.place(x,height(x,z),z,t)}
 function side(x,d){
  const a=r[1967][2]
  let j=2
  while(j<a.length-2&&a[j]<x)j+=2
  const dx=a[j]-a[j-2],dz=a[j+1]-a[j-1],t=atan2(dz,dx)
  return at(x-sin(t)*d,a[j+1]+(x-a[j])*dz/dx+cos(t)*d,t)
 }
 function front(id,i,j){
  const a=b[id][5],dx=a[j]-a[i],dz=a[j+1]-a[i+1]
  let base=0
  for(let k=0;k<a.length-2;k+=2)base+=height(a[k],a[k+1])
  return art.place((a[i]+a[j])/2,base/(a.length/2-1),(a[i+1]+a[j+1])/2,atan2(dz,dx))
 }
 function windows(o,w,n,v,h,trim){
  const pitch=w/n
  o.box(0,v,.079,w+.09,h+.12,.17,trim)
  for(let j=0;j<n;j++){
   const x=(j-(n-1)/2)*pitch
   o.box(x,v,.173,pitch-.09,h-.08,.07,j%2?pane:'#546468')
   o.box(x,v+.29*h,.226,pitch,.053,.041,trim)
  }
  o.box(0,v-h/2,.17,w+.22,.087,.39,trim)
 }
 function steps(o,w,d,h){
  o.box(0,h-.43,d/2,w+.26,.86,d,'#989083')
  const tread=d<1?.176:.265
  for(let i=0;i<4;i++)o.box(0,h-.49-.125*i,d+(.5+i)*tread,w,.72,tread+.003,'#b5afa2')
  for(const s of [-1,1]){
   const x=s*(w-.12)/2
   for(let i=0;i<=2;i++)o.cyl(x,h+.41-.23*i,d+i*1.86*tread,.055,1.09,steel)
   o.rod(x,h+.94,d,x,h+.49,d+3.89*tread,.067,steel)
  }
 }
 art.level('land',395)
 const bazaar=front(4079,2,0)
 windows(bazaar,16.21,13,1.94,2.22,pale)
 bazaar.box(0,3.57,.16,16.95,.93,.42,'#cc6744')
 bazaar.sign(0,3.58,.386,6.6,.72,'НАРОДНЫЙ',pale,'#cc6744',true)
 bazaar.box(0,.18,.11,16.83,1.2,.37,'#9d8362')
 steps(bazaar.frame(3.8,0,0),2.42,.59,.79)
 // Side access ramp, on the same raised landing.
 bazaar.box(-.54,.38,.61,6.43,.19,.78,'#9a958d',0,.099)
 for(const d of [.25,.98]){
  bazaar.rod(-3.69,1.05,d,2.58,1.68,d,.048,steel)
  for(let i=0;i<=5;i++)bazaar.cyl(-3.68+i*1.25,.58+.125*i,d,.047,.99,steel)
 }
 for(const [id,i,j,w] of [[3250,2,0,17],[3251,2,0,14],[4077,2,0,8.7]]){
  const o=front(id,i,j)
  windows(o,w,Math.round(w/1.44),1.78,2.35,ink)
  o.box(0,3.24,.17,w+.19,.62,.39,'#755b4e')
  for(let k=-1;k<=1;k++){
   o.box(k*w/3,2.99,.73,w/3-.12,.12,1.28,brick,0,0,0,.24)
   o.box(k*w/3,2.72,1.32,w/3-.12,.22,.08,brick)
  }
  o.box(0,.21,.47,2.67,.53,.99,'#aaa599')
  o.box(0,.02,1.15,2.73,.49,.38,'#b7afa4')
 }
 const shop=front(2374,18,0)
 windows(shop,5.34,4,1.88,2.12,pale)
 shop.box(0,3.06,.28,7.7,.54,.59,'#263e75')
 shop.sign(0,3.06,.589,3.52,.52,'АПРЕЛЬ',pale,'#263e75',true)
 shop.box(-2.34,3.06,.6,.115,.38,.038,'#e46748')
 shop.box(-2.34,3.06,.6,.37,.115,.041,'#e46748')
 steps(shop,3.97,1.06,.73)
 for(let i=1;i<5;i++){
  const y=i*3.18
  shop.box(0,y+.13,.59,4.73,.24,1.23,'#b8b4aa')
  shop.box(0,y+.69,.58,4.59,.96,1.21,pale)
  shop.box(0,y+2.02,.62,4.52,1.71,1.07,pane)
  for(let k=-3;k<=3;k++)shop.box(.75*k,y+2,1.18,.068,1.78,.07,pale)
  shop.box(0,y+2.41,1.18,4.56,.073,.071,pale)
  shop.box(0,y+2.96,.54,4.69,.16,1.18,'#b0b0a8')
 }
 const salon=front(4075,2,0)
 windows(salon,10.54,8,1.65,2.19,'#655144')
 salon.sign(0,3.26,.15,7,.64,'САЛОН КРАСОТЫ','#a5382b','#d2ae73',true)
 for(let j=-2;j<=2;j++)windows(salon.frame(2.71*j,0,0),1.98,2,4.95,1.85,'#715445')
 const garage=front(4076,0,2)
 for(const x of [-2.15,2.15]){
  garage.box(x,1.31,.13,3.95,2.66,.28,'#806153')
  for(let j=-6;j<=6;j++)garage.box(x+j*.29,1.32,.29,.036,2.57,.044,'#9d7767')
  garage.box(x,1.31,.31,.06,2.62,.04,ink)
 }
 const stair=side(-661,6.02)
 function rise(i){
  const [x,y,z]=stair.world(0,0,i*.362)
  return height(x,z)-y
 }
 for(let i=0;i<9;i++){
  const h=rise(i)
  stair.box(0,h-.22,i*.362,2.04,.68,.362,'#a39c86')
  for(const s of [-1,1]){
   if(i%2===0)stair.cyl(s,.51+h,i*.362,.063,1.17,'#218496')
   if(i<8)stair.rod(s,.99+h,i*.362,s,.99+rise(i+1),(i+1)*.362,.074,'#2798ad')
  }
 }
 for(let x=-640;x<=-600;x+=2){
  const f=side(x,-7.16)
  f.box(0,.64,0,3.1,2.38,.24,'#938e83')
  f.box(0,1.86,0,3.11,.11,.34,'#b4ac9f')
  f.box(-1.52,.74,0,.21,2.52,.37,'#867f76')
 }
 const g=side(-630,7.95)
 g.box(0,.82,2.25,4.9,3.52,4.48,'#826654')
 g.box(0,2.64,1.84,5.39,.18,5.87,'#984f3b',0,0,0,.034)
 for(const x of [-1,1])g.box(x,1.1,-.07,1.95,2.48,.13,'#613f36')
 const block=front(235,6,4)
 block.box(0,1.47,.09,13.22,3.42,.19,'#a7b1ad')
 for(let j=-1;j<=1;j++)for(let k=0;k<3;k++)windows(block.frame(j*3.73,0,0),1.94,2,1.82+3.22*k,1.73,pale)
}
