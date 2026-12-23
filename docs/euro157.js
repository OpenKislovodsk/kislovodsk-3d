// Frontage origins at the south end of each building. +u runs north.
const mall=[639,-4306,36.4],april=[633,-4285,21.6],health=[626,-4258,20.9],
 press=[631,-4279,4.3],cake=[622,-4243,11.4]
const yaw=Math.atan2(-35,10),silver='#cecdca',glass='#384856',white='#f6f4e9',
 blue='#264889',pink='#cd6683',russet='#854537',steel='#9a9da4'

export function paintEuro157(c){
 c.save()
 c.translate(622,-4243);c.rotate(yaw)
 c.fillStyle='#c1a28d'
 c.fillRect(-4,-5,105,8.4)
 for(let i=0;i<100;i+=2){
  c.fillStyle='#dbc1aa'
  c.fillRect(i,-.12,1.96,3.2)
 }
 c.restore()
}

function door(p,u,y){
 p.box(u,y+1.3,.21,2.33,2.6,.18,silver)
 for(const s of [-1,1]){
  p.box(u+s*.55,y+1.3,.32,1.01,2.41,.08,'#233541')
  p.cyl(u+s*.13,y+1.08,.4,.045,.62,white)
 }
 p.box(u,y+2.65,.6,2.84,.11,1.4,steel)
}

function centre(p,height){
 const length=mall[2]
 p.box(length/2,5,-4.63,length,14,9.26,'#dddcd6')
 p.box(length/2,12.13,-4.63,length+.26,.27,9.57,'#aba8a3')
 p.box(length/2,12.28,-4.63,length-.41,.16,8.95,'#878d8e')
 for(const x of [7,24,30]){
  p.box(x,12.74,-4,2.9,.9,1.8,silver)
  for(let j=0;j<4;j++)p.box(x,12.47+j*.16,-3.09,2.4,.067,.05,steel)
 }
 // Raised street entrance, recessed window bands and aluminium cladding.
 p.box(18.2,.07,.72,36.4,2.98,1.6,russet)
 p.box(18.2,1.57,.76,36.4,.08,1.66,'#cbc1b4')
 for(let i=0;i<18;i++){
  const x=1.2+i*2
  p.box(x,3.08,.09,1.96,2.99,.16,glass,0,0,1)
  p.box(x,3.89,.21,2,.063,.07,silver)
  for(const [y,h] of [[6.44,1.95],[10.15,2.37]]){
   p.box(x,y,.08,1.94,h,.15,'#586a73',0,0,2)
   p.box(x,y-.21,.194,2,.074,.08,silver)
  }
 }
 for(const h of [4.87,7.62,8.23,8.83,11.64])p.box(18.2,h,.29,36.5,.57,.62,'#e1e1dd')
 for(const x of [1,14,25,35.4]){
  p.box(x,8.07,.45,1.92,7.86,.42,white)
  for(let i=0;i<8;i++)p.box(x,4.64+i,.67,1.89,.019,.032,steel)
 }
 p.sign(18,11.9,.86,14,1.24,'ЕВРОПЕЙСКИЙ','#be3524',white,true)
 p.sign(9,4.88,.72,4.24,1.12,'t2',white,'#222',true)
 p.sign(29,4.88,.72,6.23,1.14,'Fix Price','#92cc38','#18468a',true)
 for(const x of [9,29]){
  door(p,x,1.59)
  const [wx,wy,wz]=p.world(x,1.6,3.26),rise=wy-height(wx,wz)
  const count=Math.max(4,Math.ceil(rise/.19))
  for(let i=0;i<count;i++)
   p.box(x,1.6-rise*(i+.5)/count-.16,1.54+(i+.5)*1.77/count,3.19,.34,1.8/count,'#c2b6a2')
  for(const s of [-1,1]){
   p.cyl(x+s*1.5,2.06,1.55,.065,1.04,steel)
   p.cyl(x+s*1.5,2.06-rise,3.29,.065,1.04,steel)
   p.rod(x+s*1.5,2.58,1.55,x+s*1.5,2.58-rise,3.29,.069,silver)
  }
 }
 for(const [u,v] of [[0,7.5],[10.5,27.5],[30.5,36.4]]){
  const n=Math.ceil((v-u)/2)
  for(let j=0;j<=n;j++)p.cyl(u+(v-u)*j/n,2.07,1.5,.057,1.02,steel)
  for(const h of [1.85,2.22,2.58])p.box((u+v)/2,h,1.5,v-u,.046,.045,silver)
 }
 // South-facing dark glass gable above the single-storey pharmacy.
 const g=p.frame(0,0,-4.63,Math.PI/2)
 g.box(0,6.09,.16,9.3,12.3,.34,'#2a3845')
 for(let j=-3;j<=3;j++)g.box(j*1.48,6,.36,.068,12.4,.08,silver)
 for(const y of [4.2,6.35,8.5,10.65])g.box(0,y,.37,9.24,.067,.092,silver)
 g.box(0,11.55,.38,9.31,1.77,.24,'#e6e5df')
 g.sign(0,11.55,.52,9.12,1.55,'ЕВРОПЕЙСКИЙ','#bb3329','#e6e5df',true)
}

function shops(p,length,name,color){
 p.box(length/2,1.21,-3.88,length,5.5,7.76,'#cec2aa')
 p.box(length/2,4,-3.67,length+.16,.21,8.62,'#928a82')
 const n=Math.round(length/3)
 for(let i=0;i<n;i++){
  const x=length*(i+.5)/n
  p.box(x,1.51,.03,length/n-.26,2.43,.11,white)
  p.box(x,1.51,.11,length/n-.46,2.25,.08,glass,0,0,2)
  p.box(x,1.51,.17,.057,2.22,.06,white)
 }
 if(n>1)door(p,length/2,.04)
 p.box(length/2,3.47,.36,length,1.15,.65,color)
 p.sign(length/2,3.47,.71,Math.min(12,length-.18),1.1,name,white,color,true)
 if(color===blue){
  for(const w of [0,1]){
   p.box(1.26,3.5,.75+w*.04,w?.52:1.52,w?1.52:.52,.07,'#66b952')
  }
 }
}
export function euro157(art,height){
 art.level('public',990)
 const place=([x,z])=>art.place(x,height(x,z),z,yaw)
 art.identify('ТЦ «Европейский»')
 centre(place(mall),height)
 for(const [site,name,color] of [[april,'АПТЕКА   Апрель',blue],[press,'ПРЕССА','#515a59'],[health,'Городская здравница',blue],[cake,'ТОРТЫ',pink]]){
  art.identify(name)
  const p=place(site)
  shops(p,site[2],name,color)
  if(site===cake){
   const q=p.frame(0,0,-3.85,Math.PI/2)
   q.box(0,1.64,.06,5.54,2.6,.13,glass)
   for(let i=-2;i<=2;i++)q.box(i*1.26,1.64,.17,.08,2.63,.09,silver)
   q.box(0,3.52,.18,7.76,1.12,.33,pink)
   q.sign(0,3.52,.39,7.59,1.04,'ТОРТЫ',white,pink,true)
   p.sign(5.7,4.53,.39,8.47,1.21,'КОНДИТЕРЪ','#943f57','#ffedef',true)
  }
 }
 art.identify(null)
}
