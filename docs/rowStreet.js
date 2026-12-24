// Вокзальная. Границы площадки и высота трубы приблизительные.
export function rowBays(){
 return [-351,-358].map(z=>[-353.37,z,0,0,'hillside'])
}
export function paintRow(c,r,real,fine){
 c.save();c.lineJoin='round';c.lineCap='butt';c.setLineDash([])
 function line(a,w,col){
  c.beginPath()
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.lineWidth=w;c.strokeStyle=col;c.stroke()
 }
 const asphalt=real?'#747678':'#8c8b88'
 line([-515,-289,-504,-289],10,'#ada193')
 line([-340,-317,-333,-317],8,'#c4ae91')
 line([-377,-341,-350,-341],8.8,'#baa996')
 line([-353.25,-347,-353.37,-362],2.56,asphalt)
 line([-568.8,-33,-565.6,-51],2.8,asphalt)
 for(const i of [3182,3174,2768,1439,770,494]){
  const a=r[i][2]
  line(i===494?a.slice(6):i===770?a.slice(6):a,3.5,asphalt)
 }
 if(fine){
  c.setLineDash([1,.78])
  line([-352.18,-347,-352.18,-362],.105,'#dedcce')
 }
 c.restore()
}
export function rowStreet(art,height){
 const at=(x,z,a=0)=>art.place(x,height(x,z),z,a)
 const iron='#292d30',brass='#c7a15d',wood='#875335'
 art.level('land',310)
 for(const s of [-1,1]){
  const f=at(-343+2.52*s,-321,Math.PI/2)
  f.box(0,1.22,0,.33,2.68,.33,'#bd9a72')
  f.box(0,2.62,0,.45,.14,.45,'#eee1c0')
  for(const h of [.19,1.64,1.96])f.box(-1.18,h,0,2.34,.07,.09,iron)
  for(let i=1;i<=15;i++){
   f.box(-i*.155,1.13,0,.04,1.92,.04,iron)
   f.part('spire',-i*.155,2.16,0,.1,.2,.1,brass)
  }
  if(s===1)f.box(-1.3,1.33,0,.88,.42,.11,'#e9bd36')
 }
 for(const z of [-319,-315]){
  const f=at(-336.5,z)
  f.cyl(0,1.29,0,.075,2.58,wood)
  f.part('spire',0,2.59,0,3.6,.81,3.6,'#f9e5b9')
  f.cyl(0,.81,0,1.25,.095,wood)
  for(let i=0;i<4;i++){
   const g=f.frame(0,0,0,i*Math.PI/2)
   g.box(0,.48,1,.47,.07,.47,wood)
   for(const x of [-.19,.19])for(const k of [.81,1.19])g.box(x,.24,k,.04,.48,.04,iron)
   g.box(0,.75,1.21,.47,.46,.05,wood)
  }
 }
 for(let i=0;i<9;i++){
  const f=at(-332.65,-321+i)
  f.box(0,.55,0,.075,1.25,.075,iron)
  if(i<8)for(const y of [.28,1])f.box(0,y,.5,.05,.05,1,iron)
 }
 const f=at(-333,-320)
 const rise=height(-315,-320)-height(-333,-320)
 f.rod(0,1.16,0,18,1.16+rise,0,.52,'#aaaeb0')
 for(const i of [0,18]){
  const y=1.16+rise*i/18
  f.cyl(i,y-.8,0,.52,1.6,'#aaaeb0')
  f.part('orb',i,y,0,.53,.53,.53,'#aaaeb0')
 }
 for(let i=0;i<=18;i+=3)f.rod(i-.07,1.16+rise*i/18,0,i+.07,1.16+rise*i/18,0,.59,'#71777b')
}
