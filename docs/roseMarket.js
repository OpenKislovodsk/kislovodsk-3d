// Northern end of Rozy Lyuksemburg, approximate street fronts from 2025 views.
export function roseMarket(art,h,roads){
 art.level('land',520)
 const cream='#e0d3ad',iron='#383635',blue='#345c88',white='#ebe6d7'
 function front(x,z,u,v,outline){
  const base=outline?outline.reduce((s,[a,b])=>s+h(a,b),0)/outline.length:h((x+u)/2,(z+v)/2)
  return art.place((x+u)/2,base,(z+v)/2,Math.atan2(v-z,u-x))
 }
 const a=roads[61][2]
 function at(z,side){
  let j=0
  while(a[j+3]<z)j+=2
  const m=(a[j+2]-a[j])/(a[j+3]-a[j+1]),x=a[j]+m*(z-a[j+1])+side*Math.hypot(1,m)
  return art.place(x,h(x,z),z,Math.atan2(1,m))
 }
 // Stone verge, clipped hedge and a second irregular row of broadleaf trees.
 for(let z=-902;z<-692;z+=2){
  const p=at(z,4.25)
  p.box(0,.14,0,2.07,.57,.46,'#998677')
  p.box(0,.46,0,2.08,.12,.55,'#c3b4a1')
  p.part('hedge',0,.86,-.2,3.22,1.16,1.34,z%6?'#486431':'#54713c')
 }
 for(let i=0;i<44;i++){
  const z=-903+4.7*i,p=at(z,i%2?11+i%4:6.6+i%3)
  p.cyl(0,2.5,0,.38,5.4,'#574738')
  for(let j=-1;j<=1;j++){
   p.rod(0,2.4,0,j*1.5,5,j*.75,.18,'#594938')
   p.part('hedge',j*1.6,6+i%3-Math.abs(j)*1.6,j*.9,5.2,6.7,5.5,['#537438','#39572f','#496831'][(i+1+j)%3])
  }
 }
 for(let z=-868;z<-805;z+=3){
  const p=at(z,-5.45)
  p.box(0,.88,0,3.2,2.26,.24,'#aaa397')
  p.box(1.5,1,0,.22,2.45,.41,'#8b857b')
  p.part('hedge',0,2.1,.12,4.4,1.23,1.3,'#436137')
  p.part('hedge',.84,1.62,.19,.9,1.71,.61,'#52733d')
 }
 for(let z=-794;z<-742;z+=2){
  const p=at(z,-5.75)
  if(z<-787){
   p.box(0,1,0,2.09,2.3,.18,'#527863')
   p.box(-1,1,.1,.1,2.42,.1,iron)
  }else{
   p.box(0,.62,0,2.16,1.69,.52,'#968575')
   p.box(0,1.48,0,2.23,.12,.62,'#b8ad9d')
  }
 }
 for(const z of [-784,-770,-758,-751]){
  const p=at(z,-8.4)
  p.cyl(0,2,0,.33,4.4,'#685446')
  for(let k=0;k<5;k++)p.part('spire',0,2.7+k*1.2,0,4.5-.64*k,3.9,4.5-.64*k,k%2?'#415f47':'#315446')
 }
 // Water utility on the west side, behind the vehicle entrance.
 const water=front(-985,-712,-999,-737,[[-999,-737],[-985,-712],[-972,-687],[-983,-685],[-995,-707],[-1004,-724],[-1021,-717],[-1025,-726]])
 water.box(0,1.43,0,28.4,5.2,.48,cream)
 water.box(0,.13,.22,28.5,1.1,.19,'#94795a')
 water.box(0,4.15,-1.63,28.9,.19,4.8,blue,0,0,0,.19)
 for(let i=-11;i<=11;i+=3.6){
  water.box(i,2,.27,1.47,1.92,.13,white)
  water.box(i,2,.36,1.29,1.71,.08,'#57636a')
  for(let k=-2;k<=2;k++)water.box(i+.24*k,2,.43,.046,1.84,.06,iron)
 }
 for(const x of [-3,2,7]){
  water.box(x,3.27,.51,.87,.54,.55,'#c4c2b8')
  water.part('cyl',x,3.27,.82,.4,.08,.4,'#797a78',0,0,0,Math.PI/2)
 }
 water.sign(11,2.85,.55,3.5,.73,'Водоканал',white,blue)
 const gate=front(-999,-737,-1001,-743)
 gate.box(0,4.2,-2,6.6,.24,5.6,blue)
 for(const s of [-3,3])gate.box(s,2,0,.26,4.4,.29,iron)
 for(let k=-14;k<=14;k++)gate.box(k*.2,1.22,0,.046,2.52,.06,iron)
 for(const y of [.3,2.1])gate.box(0,y,0,6,.06,.08,iron)
 // Stairway follows the slope between Krupskoy and the main street.
 for(let j=0;j<20;j++){
  const x=-965.8-j*.31,z=-918+j*.3
  art.place(x,h(x,z),z,-.77).box(0,.07,0,.46,.39,1.58,'#b8afa2')
 }
 const brick=front(-996,-902,-1002,-909)
 brick.box(0,1.25,0,9.1,4.5,.43,'#aa6046')
 for(const x of [-3,0,3])brick.box(x,2,.23,1.78,1.95,.16,'#394955')
 // Shop glazing follows the footprint bends rather than the road centreline.
 const market=[[-948,-925],[-928,-994],[-919,-991],[-938,-928],[-937,-928],[-928,-895],[-939,-892]]
 function shop(p,l,t,frame,glass){
  p.box(0,t/2-.82,0,l,t+1.47,.49,frame)
  p.box(0,t/2,.29,l-.2,t-.4,.13,glass)
  const n=Math.round(l/1.39)
  for(let i=0;i<=n;i++)p.box(l*(i/n-.5),t/2,.39,.087,t,.12,frame)
  for(let y=.3;y<t;y+=1.66)p.box(0,y,.39,l,.086,.12,frame)
 }
 const m=front(-928,-994,-948,-925,market)
 shop(m,71.6,7.55,white,'#71838a')
 for(const y of [3.4,7.56])m.box(0,y,.66,71.7,.21,1.38,'#814e41',0,0,0,.29)
 for(const x of [-24,-16,-8,0,8])m.box(x,8.47,0,.106,2.25,.1,iron)
 m.sign(-8,8.95,.13,34,2.16,'ТК   Ц Е Н Т Р А Л Ь Н Ы Й','#b22f2a',white)
 m.sign(-14,4.12,.49,8,.82,'ПРОДУКТЫ',white,'#72506e')
 shop(front(-948,-925,-939,-892,market),33.9,7.6,iron,'#486679')
 const premier=[[-961,-976],[-959,-966],[-965,-946],[-974,-949],[-969,-964]]
 const p=front(-959,-966,-961,-976,premier)
 shop(p,10.1,10.1,iron,'#405a70')
 shop(front(-965,-946,-959,-966,premier),20.7,10.1,iron,'#536e7b')
 p.sign(0,3.37,.52,4.8,.92,'К А Ф Е','#9f3026',cream)
}
