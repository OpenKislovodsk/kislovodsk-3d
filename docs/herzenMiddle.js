// Approximate street furniture and garden boundaries, based on the 2025 views.
const {PI,cos,sin,atan2,hypot,ceil}=Math
const stone='#b99872',iron='#353430',green='#244338',leaf=['#42692f','#597d3c','#466f34','#688540']
function linden(p,i,side){
 const bark='#4a4034',h=4.4+.78*sin(i*5)
 p.cyl(0,h*.45,0,.48+.13*sin(i),h*1.2,bark)
 for(let j=0;j<4;j++){
  const a=i+j*PI/2,x=cos(a)*2,z=sin(a)*1.86-side*1.26,y=h+3.5+.73*j
  p.rod(0,h-.8,0,x*.63,y-2,z*.78,.21,bark)
  p.part('hedge',x,y,z,6.9,6+sin(i+j),7.2,leaf[(i+j)%4],a)
 }
}
function lantern(p){
 p.cyl(0,.27,0,.31,.68,green)
 p.cyl(0,1.86,0,.11,3.79,green)
 for(const s of [-1,0,1]){
  const y=s?3.33:3.8
  if(s){
   p.rod(0,2.94,0,s*.57,y,0,.08,green)
   p.rod(0,3.37,0,s*.44,3.22,0,.05,green)
  }
  p.part('cup',s*.57,y+.22,0,.35,.45,.35,'#ffefd2',0,0,1)
  p.part('spire',s*.57,y+.52,0,.5,.2,.5,green)
 }
}
function october(art,height){
 // Use the same mean foundation height and three floors as catalog villa 1805.
 const corners=[[610,-86],[601,-89],[609,-114],[654,-101],[647,-76],[630,-80],[635,-97],[615,-103]]
 const y=corners.reduce((s,[x,z])=>s+height(x,z),0)/corners.length
 const p=art.place(631.5,y,-107.5,PI+atan2(13,45))
 const white='#fff6e5',wall='#f2d795',slate='#484a5a'
 art.level('hotel',830)
 art.identify('Пансионат «Октябрь»')
 p.box(0,10.49,-.05,47,.38,.96,white)
 p.part('mansard',0,11.88,-3.65,46.9,2.96,8.21,slate)
 for(let i=-5;i<=5;i++){
  const x=i*4.24
  p.box(x,11.58,-.58,2.5,2.25,1.84,wall)
  p.box(x,11.6,.39,1.58,1.84,.2,white)
  p.box(x,11.6,.51,1.24,1.52,.12,'#3d4b5a',0,0,1)
  p.box(x,11.6,.61,.085,1.52,.07,white)
  p.part('pyr',x,13,-.53,2.99,1.02,2.46,white)
  for(const s of [-1,1])p.box(x+s,11.57,.39,.19,2.07,.23,white)
 }
 for(const x of [-20.7,20.7]){
  p.box(x,5.24,.43,4.2,11.08,.81,wall)
  for(const s of [-1,1])p.box(x+s*1.88,5.28,.88,.37,10.73,.29,white)
  for(const h of [2.1,5.45,8.79]){
   p.box(x,h,.91,2,2.45,.22,white)
   p.box(x,h,1.06,1.61,2.07,.15,'#425261',0,0,1)
   p.box(x,h,1.17,.11,2.07,.07,white)
   p.box(x,h+.53,1.17,1.6,.1,.07,white)
  }
  for(let j=0;j<12;j++){
   const a=PI*j/12,b=PI*(j+1)/12
   p.rod(x+1.95*cos(a),10.57+1.95*sin(a),1,x+1.95*cos(b),10.57+1.95*sin(b),1,.34,white)
  }
 }
 art.identify(null)
}
export function herzenMiddle(art,height,roads){
 october(art,height)
 const a=roads[783][2]
 function edge(x,d,turn=0){
  let j=0
  while(j+4<a.length&&a[j+2]>x)j+=2
  const slope=(a[j+3]-a[j+1])/(a[j+2]-a[j])
  const z=a[j+1]+(x-a[j])*slope+d*hypot(1,slope)
  return art.place(x,height(x,z),z,Math.atan(slope)+turn)
 }
 art.level('land',650)
 function fence(from,to,d,solid=false){
  const n=ceil((to-from)/3.6),step=(to-from)/n,w=step*1.035
  for(let i=0;i<n;i++){
   const p=edge(from+step*(i+.5),d)
   const h=solid?1.84:d>0?.76:.33
   p.box(0,h/2-.37,0,w+.04,h+.74,.44,stone)
   p.box(0,h,0,w+.06,.12,.53,'#d8c197')
   if(solid){
    p.part('hedge',0,h+.68,1.07,w*1.6,2.46,2.58,leaf[i%4])
    continue
   }
   if(d>0)p.box(-w/2,1,0,.32,2.33,.37,stone)
   else p.cyl(-w/2,1,0,.115,2.43,iron)
   for(const y of [h+.15,1.85])p.box(0,y,0,w+.04,.07,.07,iron)
   for(let k=0;k<10;k++)p.box((k-4.5)*w/10,1+h/2,0,.044,2-h,.044,iron)
  }
 }
 fence(611,744,-10.6)
 fence(752,765,-10.6)
 fence(775,808,-10.6)
 fence(614,664,5.2,true)
 fence(674,800,10)
 for(const x of [744,752]){
  const p=edge(x,-10.6)
  p.box(0,1.03,0,.52,2.6,.54,stone)
  p.box(0,2.32,0,.68,.16,.68,'#e1d7bc')
  p.part('orb',0,2.63,0,.48,.48,.48,'#fff3d5')
 }
 const gate=edge(668,6,PI)
 for(const s of [-1,1]){
  gate.cyl(s*4,.64,0,.11,1.6,iron)
  const wing=gate.frame(s*4,0,0,-s*1.42)
  for(const h of [.25,1.23])wing.box(s*1.58,h,0,3.19,.066,.05,iron)
  for(let j=0;j<=8;j++)wing.box(s*j*.39,.73,0,.056,1.23,.057,iron)
 }
 const plaque=edge(662,4.85,PI)
 plaque.box(0,1.32,0,.12,2.95,.1,iron)
 plaque.sign(0,2.52,.12,3,.46,'ПАНСИОНАТ','#804327','#f2daa5')
 plaque.sign(0,2.01,.12,3,.58,'Октябрь','#963631','#f2daa5')
 const rail=edge(666,5.2,-PI/2)
 for(let j=0;j<5;j++)rail.cyl(-j*1.55,.37+j*.22,0,.066,1.13,'#efcc43')
 rail.rod(0,.93,0,-6.2,1.81,0,.075,'#efcc43')
 for(const x of [642,666,690,715,739,762,786,803])lantern(edge(x,-8.96))
 art.level('land',900)
 for(let i=0;i<22;i++){
  const x=640+i*8
  if(x!==744&&x!==752&&x!==768)linden(edge(x,-4.45),i,-1)
  if(x>674&&x<800)linden(edge(x+2.6,4.45),i+7,1)
 }
 art.level('land')
}
