// Три галереи соединяют лестницы по обе стороны развязки у Чапаева.
const hub=[614,-4080],west=[579,-4088],south=[617,-4049],east=[641,-4092]
const flights=[[west,[573,-4069]],[west,[586,-4115]],[south,[596,-4050]],[east,[629,-4117]]]
const terracotta='#ba5535',beam='#b96941',iron='#6a5146',pearl='#dedace'
const {hypot,atan2,PI,cos,sin}=Math
function smokedGlass(m){
 m.transparent=true
 m.opacity=.72
 m.depthWrite=false
}
export function paintOver151(c){
 c.save()
 c.fillStyle='#b8aa97'
 for(const [a,b] of flights){
  c.save()
  c.translate(...b)
  c.rotate(atan2(a[1]-b[1],a[0]-b[0]))
  c.fillRect(-1.15,-1.6,4.4,3.2)
  c.restore()
 }
 c.restore()
}

export function over151(art,height){
 const y=height(590,-4086)+6.55
 const spans=[]
 art.identify('Надземный переход у улицы Чапаева')
 art.level('land',1200)
 function landing(point,angle,center=false){
  const [x,z]=point,p=art.place(x,y,z,angle)
  for(const dx of [-1.36,1.36]){
   const [u,,v]=p.world(dx,0,0),h=y-height(u,v)
   p.cyl(dx,-h/2,0,.96,h+.76,pearl)
   p.cyl(dx,-h+.1,0,1.17,.52,'#a7a395')
   p.cyl(dx,-.47,0,1.23,.46,'#c3bdae')
  }
  p.box(0,-.55,0,4.14,.47,1.42,'#c7c4b7')
  const w=center?4.7:3.92
  p.box(0,-.19,0,w,.38,w,beam)
  p.box(0,2.59,0,w+.21,.14,w+.21,terracotta)
  for(const side of [-1,1]){
   p.cyl(side*1.42,1.32,1.4,.12,2.67,iron)
   p.cyl(side*1.42,1.32,-1.4,.12,2.67,iron)
  }
  if(!center){
   p.box(0,1.18,-1.68,3.84,2.51,.09,'#603e36')
   p.box(0,.35,-1.75,3.86,.65,.1,beam)
  }
 }
 landing(hub,0,true)
 landing(west,-1.30)
 landing(south,PI)
 landing(east,1.14)
 function section(p,glass,start,end,top,bottom){
  const run=end-start,delta=bottom-top,l=hypot(run,delta),a=atan2(delta,run)
  const u=(start+end)/2,v=(top+bottom)/2
  p.box(u,v-.195,0,l+.075,.38,3.21,beam,0,a)
  p.box(u,v-.39,0,l+.04,.11,3.06,'#817263',0,a)
  if(delta){
   const steps=Math.ceil(-delta/.17)
   for(let i=0;i<steps;i++)p.box(start+(i+.5)*run/steps,top+delta*i/steps-.06,0,run/steps+.02,.14,2.94,'#b8afa5')
  }
  p.box(u,v+2.55,0,l+.09,.14,3.53,terracotta,0,a)
  const n=Math.ceil(run/1.65)
  for(let i=0;i<=n;i++){
   const h=top+delta*i/n,x=start+run*i/n
   p.box(x,h+2.64,0,.058,.064,3.6,'#ce714c')
   for(const s of [-1,1])p.box(x,h+1.26,1.54*s,.069,2.55,.1,'#b08b70')
  }
  for(const s of [-1,1]){
   p.box(u,v+.17,1.54*s,l+.08,.49,.13,beam,0,a)
   glass.box(u,v+1.46,1.529*s,l+.04,2.1,.054,'#583a36',0,a)
   for(const h of [.43,1.04,1.62,2.42])p.box(u,v+h,1.568*s,l+.04,.05,.065,iron,0,a)
   p.rod(start,top+.94,s*1.38,end,bottom+.94,s*1.38,.06,pearl)
  }
 }
 function span(a,b,stairs){
  const dx=b[0]-a[0],dz=b[1]-a[1],l=hypot(dx,dz),angle=atan2(dz,dx)
  const p=art.place(a[0],y,a[1],angle),g=art.place(a[0],y,a[1],angle,1,smokedGlass)
  if(!stairs){
   section(p,g,1.62,l-1.54,0,0)
   spans.push({points:[a,b],y})
   return
  }
  const drop=y-height(...b)-.07,run=(l-4.2)/3
  for(let i=0;i<3;i++){
   const u=1.8+i*(run+1.2),h=-drop*(i+1)/3
   section(p,g,u,u+run,-drop*i/3,h)
   if(i===2)break
   section(p,g,u+run,u+run+1.2,h,h)
   const x=u+run+.6,[wx,,wz]=p.world(x,0,0),leg=y+h-height(wx,wz)
   p.cyl(x,h-leg/2,0,.72,leg+.36,pearl)
  }
 }
 for(const end of [west,south,east])span(hub,end,false)
 for(const [a,b] of flights)span(a,b,true)
 art.identify(null)
 art.level('trees',530)
 for(let i=0;i<14;i++){
  const a=i*PI/7,x=614+cos(a)*4.6,z=-4080+sin(a)*4
  art.place(x,height(x,z),z).part('stone',0,.56,0,2.87,1.66,2.82,'#456134')
 }
 // The north edge borders a driveway, so the flowers follow only the southern arc.
 for(let i=0;i<60;i++){
  const a=.16+i*.039,x=615+cos(a)*12.8,z=-4080+sin(a)*12.1
  const p=art.place(x,height(x,z),z,a)
  p.part('hedge',0,.08,0,1.16,.4,.82,'#637033')
  for(let j=-1;j<=1;j++)p.part('orb',j*.32,.27,.09*sin(i+j),.37,.23,.4,['#f5cd36','#fff4d7','#aa3433'][Math.floor(i/10)%3])
 }
 return spans
}
