// Павильон за оградой на Ходжаева. Очертания и размеры оценены с улицы.
const white='#f8f2e6',green='#36746d',glass='#466575',clay='#bd735c'
const tile='#ac5840',ridge='#cd7960',wood='#68483c',ochre='#e6ca90'
const {PI,sin,cos}=Math

function glazing(f,w,h,n){
 f.box(0,0,0,w,h,.11,glass,0,0,1)
 for(const y of [-h/2,h*.22,h/2])f.box(0,y,.076,w+.1,.084,.105,white)
 for(let i=0;i<=n;i++)f.box(w*(i/n-.5),0,.07,i%2?.05:.105,h,.103,white)
 f.box(0,-h/2-.08,.06,w+.24,.11,.29,white)
}

function pavilion(art,height){
 const x=195,z=-558
 const g=art.place(x,height(x,z)+.81,z,-.066)
 art.level('public',1250)
 g.box(0,-.85,0,19.8,1.7,8.6,green)
 g.box(0,-.05,0,20,.14,8.78,'#dbd3bd')
 g.box(0,1.48,0,8.9,2.94,6.6,'#f1d3b1')
 g.box(0,.33,0,8.98,.66,6.7,green)
 g.part('mansard',0,3.74,0,10.1,1.7,7.78,tile)
 g.box(0,2.88,0,10.08,.15,7.78,wood)
 g.cyl(0,5.09,0,5.14,2.77,clay)
 g.cyl(0,6.39,0,5.47,.24,white)
 g.part('spire',0,8.15,0,6.08,3.48,6.08,tile)
 for(const s of [-1,1]){
  const wing=g.frame(s*7.26,0,0)
  wing.box(0,2.65,0,5.86,.19,7.51,wood)
  wing.part('pyr',0,3.53,0,6.22,1.65,7.9,tile)
  wing.box(0,2.69,0,6.23,.1,7.91,ridge)
  for(const u of [-2.47,2.47])for(const v of [-3.25,3.25]){
   wing.box(u,1.32,v,.17,2.64,.17,wood)
   wing.box(u,.29,v,.33,.56,.33,white)
   wing.rod(u,2,v,u*.76,2.59,v,.103,wood)
   wing.rod(u,2,v,u,2.59,v*.82,.103,wood)
  }
 }
 art.level('public',620)
 // Окулюсы ставим на грани шестнадцатигранного барабана.
 for(let i=0;i<8;i++){
  const a=PI/16+i*PI/4
  const f=g.frame(-2.52*sin(a),5.37,2.52*cos(a),a)
  f.part('cyl',0,0,.03,.58,.14,.58,white,0,0,0,PI/2)
  f.part('cyl',0,0,.11,.38,.048,.38,glass,0,0,1,PI/2)
  f.box(0,0,.146,.032,.38,.038,white)
  f.box(0,0,.146,.38,.032,.038,white)
 }
 for(let i=0;i<12;i++){
  const a=PI*i/6
  g.rod(3.04*sin(a),6.41,3.04*cos(a),0,9.89,0,.069,ridge)
 }
 g.cyl(0,9.93,0,.09,.45,wood)
 g.part('orb',0,10.17,0,.22,.22,.22,'#c49355')
 for(const s of [-1,1]){
  const side=g.frame(0,0,0,s>0?0:PI)
  side.box(0,2.88,3.36,9.45,.18,.26,white)
  for(const k of [-1,1])glazing(side.frame(k*2.56,1.69,3.35),2.73,1.83,4)
  glazing(side.frame(0,1.29,3.36),1.89,2.32,2)
  side.box(0,.055,3.48,2.17,.12,.38,'#d4cabe')
  const end=g.frame(0,0,0,s*PI/2)
  glazing(end.frame(0,1.69,4.51),5.53,1.83,8)
  for(const k of [-1,1]){
   const u=7.26*s
   g.rod(5.05*s,2.89,k*3.89,3.333*s,4.59,k*2.567,.085,ridge)
   g.rod(u,4.36,0,u+3.11*k,2.72,3.95,.088,ridge)
   g.rod(u,4.36,0,u+3.11*k,2.72,-3.95,.088,ridge)
  }
 }
 for(let i=0;i<3;i++)g.box(0,-.32-i*.098,4.52+i*.33,3.22,.5,.355,'#c7bfae')
}

export function villaTower(art,height,r,p,b){
 pavilion(art,height)
 const [,h,,,,a]=b[1663]
 // Повторяем отметку карниза основного объёма из scene.js.
 const y=(height(a[0],a[1])+height(a[2],a[3])+height(a[4],a[5])+height(a[6],a[7]))/4+h
 const dx=a[6]-a[0],dz=a[7]-a[1],w=Math.hypot(dx,dz)
 const f=art.place((a[0]+a[6])/2,y,(a[1]+a[7])/2,Math.atan2(dz,dx))
 art.level('public',850)
 f.box(0,-2.7,.05,w,5.4,.147,ochre)
 f.box(0,-4.26,.115,w+.06,2.55,.156,green)
 f.box(0,-.16,.17,w+.58,.19,.48,white)
 f.box(0,-2.97,.18,w+.12,.12,.24,white)
 for(let i=-2;i<=2;i++){
  const u=i*w/5
  glazing(f.frame(u,-1.71,.18),w/5-.55,2.17,6)
  for(const s of [-1,1])f.box(u+s*(w/10-.11),-2,.16,.18,3.71,.19,white)
 }
 art.level('land')
}
