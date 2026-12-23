// Двор у Мира, 10А. Ось портика общая с bank в miraMiddle.
// Границы клумб, орнаменты и размеры деталей приблизительные.
const ivory='#f8f1df',rose='#be8c7f',iron='#353235',slate='#757970'
const walk=(u,v)=>[-429-u+.1*v,359+.1*u+v]
export function paintGarden(c,r,real,fine){
 c.save()
 c.lineJoin='round';c.lineCap='butt';c.setLineDash([])
 function stroke(a,w,color){
  c.beginPath()
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.lineWidth=w;c.strokeStyle=color;c.stroke()
 }
 stroke(r[1604][2],3.5,real?'#81817c':'#93918b')
 stroke([-427,390,-428,393,-443,395],3.5,'#c7b499')
 stroke(r[1605][2],3.5,'#bda88d')
 stroke([...walk(1,0),...walk(30,0)],5.36,'#ddcfb9')
 stroke([...walk(1,0),...walk(30,0)],4.91,'#b6a58f')
 if(fine){
  // Две диагональные сетки швов, без наложения на тротуар проспекта.
  for(const side of [-1,1]){
   for(let i=0;i<=40;i++){
    const u=3.5+i*.6
    const start=walk(u-2.4,side*2.4),end=walk(u+2.4,-side*2.4)
    if(i%2)stroke([...start,...end],.38,side===1?'#b6aa97':'#bdb19f')
    stroke([...start,...end],.032,'#8a8177')
   }
  }
 }
 c.restore()
}
function portico(f){
 f.box(0,2.18,-2.9,15.98,7.42,5.24,'#dfbd76')
 f.box(0,.03,.445,16.06,1.74,.24,'#817e75')
 f.box(0,.93,.45,16.14,.13,.36,ivory)
 f.box(0,6.08,-2.45,16.4,.37,5.56,ivory)
 f.part('mansard',0,7.43,-3.55,16.66,2.43,7.9,slate)
 for(const u of [-6,-3,3,6]){
  const g=f.frame(u,6.31,-.49)
  g.box(0,1,-.82,1.63,2.02,1.82,'#e3c176')
  g.box(0,1,.1,1.32,1.89,.18,ivory)
  g.box(0,1,.21,.99,1.61,.09,'#485362')
  g.box(0,1,.27,.081,1.61,.06,ivory)
  g.box(0,1.39,.27,1,.081,.06,ivory)
  g.box(0,.09,.16,1.56,.16,.42,ivory)
  for(const s of [-1,1]){
   g.box(s*.45,2.21,-.81,1.16,.17,2.4,slate,0,-s*.5)
   g.rod(0,2.49,.41,s*.95,1.97,.41,.14,ivory)
  }
  g.part('pyr',0,2.21,-.7,1.77,.57,1.89,'#dbb76d')
 }
 for(const s of [-1,1]){
  for(const y of [.74,1.56])f.box(s*3,y,2.85,2.9,.13,.22,ivory)
  for(let i=0;i<10;i++){
   const x=s*(1.82+i*.265)
   f.cyl(x,1.13,2.85,.083,.8,ivory)
   f.part('cup',x,1.05,2.85,.165,.34,.165,ivory)
  }
 }
}
function railing(f,n,step=2.65){
 for(let i=0;i<=n;i++){
  const x=i*step
  f.box(x,.87,0,.43,2.7,.45,rose)
  f.box(x,2.2,0,.58,.15,.58,'#d6ad98')
  f.part('pyr',x,2.37,0,.56,.22,.56,rose)
  if(!i)continue
  const g=f.frame(x-step/2,0,0)
  g.box(0,.03,0,step,.92,.36,rose)
  for(const h of [.54,1.95])g.box(0,h,0,step,.07,.078,iron)
  for(let j=-4;j<=4;j++)g.box(j*(step-.42)/10,1.28,0,.036,1.49,.045,iron)
  for(const side of [-1,1])for(const up of [-1,1])
   g.rod(0,1.25+up*.45,.04,side*(step-.41)/3,1.25,.04,.046,iron)
 }
}
function gardenGate(f){
 for(const s of [-1,1]){
  f.box(s*1.03,1.35,0,.55,3.28,.69,rose)
  for(const y of [.35,1.19,2.59,2.95])f.box(s*1.03,y,0,.64,.13,.76,'#d7a99b')
  f.box(s*1.03,3.06,0,.71,.14,.86,rose)
  f.rod(0,3.61,0,s*1.32,3.05,0,.31,rose)
 }
 const point=t=>[Math.cos(t)*.79,2.32+.62*Math.sin(t),0]
 for(let j=0;j<12;j++)f.rod(...point(j*Math.PI/12),...point((j+1)*Math.PI/12),.27,rose)
 f.sign(0,3.21,.19,.81,.37,'10А',ivory,'#2263a8')
 f.box(0,2.36,0,1.7,.19,.28,rose)
 // Калитка открыта во двор.
 const leaf=f.frame(-.76,0,0,-Math.PI/2)
 for(const h of [.14,1.69,1.96])leaf.box(.73,h,0,1.49,.08,.07,iron)
 for(let j=0;j<10;j++)leaf.box(j*.16,1.07,0,.044,1.92,.045,iron)
}
function seat(f){
 for(const s of [-1,1]){
  for(const z of [-.24,.24])f.box(s*.87,.2,z,.07,.6,.08,iron)
  f.box(s*.87,.79,-.24,.07,.77,.08,iron)
  f.box(0,.92+s*.22,-.24,1.83,.07,.08,iron)
  for(let j=0;j<8;j++)f.rod(-.87+j*.216,.92+s*.2,-.24,-.65+j*.216,.92-s*.2,-.24,.033,iron)
 }
 for(let j=-2;j<=2;j++)f.box(0,.48,j*.118,1.95,.075,.106,'#704f3a')
 f.cyl(1.49,.28,0,.09,.64,iron)
 f.cyl(1.49,.67,0,.44,.57,'#28614a')
 f.cyl(1.49,.96,0,.36,.04,iron)
 f.box(1.49,1.11,0,.5,.11,.51,'#29634d',0,0,0,.24)
}
export function mirGarden(art,height,r,p,b){
 const at=(x,z,a=0)=>art.place(x,height(x,z),z,a)
 art.level('land',520)
 portico(at(-431.31,376,-1.66))
 railing(at(-430.96,362.55,1.48),3,2.54)
 railing(at(-428.92,381.9,1.47),2,2.23)
 gardenGate(at(-427.46,393.4,-1.67))
 railing(at(-427.28,395,1.47),2,2.22)
 art.level('land',360)
 for(const side of [-1,1]){
  const angle=(side>0?Math.PI:0)-Math.atan(.1)
  for(const u of [6.7,15.2,23.7])seat(at(...walk(u,side*2.39),angle))
  for(const u of [3.6,12,20.5,28]){
   const f=at(...walk(u,side*2.38))
   f.cyl(0,.2,0,.55,.43,ivory)
   f.part('cup',0,.65,0,.88,.51,.88,ivory)
   f.cyl(0,.92,0,.93,.1,ivory)
   f.part('hedge',0,1.02,0,.78,.39,.78,'#497334')
  }
  for(let i=0;i<15;i++){
   const f=at(...walk(2.8+i*1.84,side*3.21),angle)
   f.box(0,.25,0,1.88,.66,.66,'#3a592a')
  }
 }
 railing(at(...walk(2.4,-6.98),Math.PI-Math.atan(.1)),8,2.65)
 for(let i=0;i<9;i++){
  const f=at(...walk(2.8+2.68*i,-5.32))
  f.cyl(0,.64,0,.22,1.48,'#594232')
  if(i%3){
   f.part('orb',0,3.05,0,1.49,5.77,1.49,'#315631')
   f.part('spire',0,5.61,0,1.01,2.96,1.01,'#355a34')
  }else{
   for(let j=0;j<5;j++)f.part('spire',0,1.61+j*.77,0,2.66-.39*j,2.32,2.66-.39*j,j%2?'#3b6047':'#365843')
  }
 }
}
