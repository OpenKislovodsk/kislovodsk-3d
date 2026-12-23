import {bench,lamp} from './kurortNorth.js?v=2'
const {PI,cos,sin,abs}=Math
export function walkClear(x,z){
 return (abs(x+283)<16&&abs(z+263)<55)||((z< -105&&z> -323||z< -350&&z> -450)&&abs(x+237-.04*z)<16)||
  (x> -289&&x< -270&&z<24&&z>=-104)||(x> -280&&x< -206&&z< -72&&z>=-105)||
  (x> -235&&x< -170&&z< -261&&z> -291)
}
export function paintLowerWalk(c){
 c.save()
 const rose='#c49688',cream='#e4d1b4'
 function rect(x,z,w,h,color){c.fillStyle=color;c.fillRect(x,z,w,h)}
 rect(-237,-302,65,46,rose)
 rect(-309,-112,36,25,rose)
 rect(-272,-282,12,38,cream)
 rect(-239,-355,22,13,rose)
 rect(-269,-350,32,8,cream)
 rect(-266,-332,32,10,cream)
 rect(-289,-105,84,33,rose)
 rect(-289,-75,19,99,rose)
 for(let i=0;i<7;i++)rect(-288,-104+4.96*i,82,.43,cream)
 for(let i=0;i<10;i++)rect(-286+8.8*i,-105,.51,33,cream)
 for(let i=0;i<=15;i++)for(let j=0;j<3;j++){
  c.save()
  c.translate(-286+j*6,-70+i*6)
  c.rotate(PI/4)
  rect(-4.25,-.22,8.5,.44,cream)
  rect(-.22,-4.25,.44,8.5,cream)
  rect(-.5,-.5,1,1,'#746560')
  c.restore()
 }
 rect(-272,-43,8,67,'#64914a')
 c.restore()
}
export function lowerWalk(art,height){
 const site=(x,n,a=0)=>art.place(x,height(x,-n),-n,a)
 art.level('land',720)
 art.identify('Пятачок')
 for(let i=0;i<5;i++){
  bench(site(-271,4+i*8,PI/2))
  lamp(site(-271,8+i*8))
  for(const x of [-263,-212])bench(site(x,78+i*5,x===-263?-PI/2:PI/2))
 }
 for(let j=0;j<16;j++){
  const a=(j-7.5)*.15,p=site(-257-15*cos(a),57+15*sin(a),a)
  p.box(0,-.15,0,1.6,.58,2.47,'#668939')
  p.box(-.81,-.12,0,.18,.59,2.39,'#c7ad88')
 }
 // Upper timber gallery above the north entrance.
 art.level('public',700)
 art.identify('Нарзанная галерея')
 const p=art.place(-240,height(-240,-68),-74.6,PI),white='#fff5df'
 p.box(0,4.44,-.51,13.1,.38,1.93,white)
 for(let i=-1;i<=1;i++){
  const q=p.frame(i*4.2,0,.38),top=i?7.88:8.38
  for(const s of [-1,1]){
   q.box(s*2.01,5.63,0,.19,2.45,.28,white)
   for(let j=0;j<5;j++){
    const u=t=>s*2*(1-(t/5)**1.75),v=t=>6.77+(top-6.77)*t/5
    q.rod(u(j),v(j),0,u(j+1),v(j+1),0,.17,white)
   }
   q.rod(0,4.64,0,1.93*s,5.53,0,.12,white)
   q.rod(0,5.53,0,1.93*s,4.64,0,.12,white)
  }
  q.box(0,5.55,0,4.2,.15,.2,white)
 }
 for(let j=-7;j<=7;j++)p.box(j,9.26,-1.3,.59,.58,.53,'#e7c391')
 art.level('land',650)
 for(const [x,n] of [[-273,67],[-241,400]]){
  art.identify('Мороженое')
  const q=site(x,n,PI/2)
  q.box(0,.58,0,1.88,1.06,.91,'#49836b')
  q.box(0,1.12,0,1.97,.11,1,white)
  q.cyl(0,1.86,0,.074,1.62,'#574839')
  q.part('spire',0,2.75,0,3.63,.82,3.63,white)
  for(let i=0;i<16;i++)q.part('orb',1.71*cos(i*PI/8),2.32,1.71*sin(i*PI/8),.68,.32,.68,white)
 }
 for(const [x,n,name] of [[-233.44,236,'СУВЕНИРЫ'],[-241,424,'ЭКСКУРСИИ']]){
  art.identify(name)
  const q=site(x,n,PI/2)
  q.box(0,1.19,0,3.1,2.59,1.91,'#915e39')
  q.box(0,1.54,.97,2.89,1.15,.07,'#34494c')
  for(let i=-2;i<=2;i++)q.box(i*.68,1.54,1.02,.07,1.24,.07,'#bd945e')
  q.sign(0,2.31,1.04,2.91,.34,name,white,'#34574b')
  q.part('pyr',0,3,0,3.81,1.13,2.51,'#34574b')
 }
 art.identify(null)
 baths(art,height)
}
// Approximate massing from the alley. The main facade faces east.
function baths(art,height){
 art.identify('Главные нарзанные ванны')
 art.level('public',1800)
 const o=art.place(-273,height(-273,-263),-263,-PI/2)
 const wall='#d9ab67',trim='#fff0d1',glass='#3a515c'
 o.box(0,2.1,-10,99,17,20,wall)
 o.part('mansard',0,11.7,-10,100,2.54,21,'#84908a')
 for(const h of [1,5.72,10.47])o.box(0,h,0,99.5,.41,.68,trim)
 for(let j=-12;j<=12;j++){
  const p=o.frame(j*4,0,0)
  if(abs(j)<3)continue
  for(const h of [3.36,7.77]){
   p.box(0,h,.07,1.85,2.93,.18,glass)
   p.box(0,h,.2,.095,3,.12,trim)
   p.box(0,h+.75,.2,1.9,.1,.12,trim)
   for(const k of [-1,1]){
    p.box(k,h,.18,.18,3.2,.28,trim)
    p.rod(k,h+1.52,.21,0,h+2.12,.21,.2,trim)
   }
  }
  p.box(0,10.96,0,1.48,.64,.45,trim)
 }
 for(const s of [-1,1]){
  const p=o.frame(s*9,0,.35)
  p.box(0,5,0,3.96,15,4,wall)
  for(const h of [1,6,11,12.5])p.box(0,h,0,4.52,.42,4.52,trim)
  for(const x of [-1.7,1.7]){
   p.box(x,6.5,2,.46,12,.51,trim)
   for(const z of [-1.7,1.7])p.part('spire',x,14,z,.85,3,.85,trim)
  }
  p.part('pyr',0,15,0,3.2,5,3.2,trim)
  p.cyl(0,17.91,0,.13,1.45,'#95734d')
 }
 for(let i=0;i<7;i++)o.box(0,-.4+i*.09,2.2,13,1.13+i*.18,5.1-i*.62,trim)
 for(const x of [-4,0,4]){
  o.box(x,4,.17,3.53,5.8,.44,glass)
  for(const k of [-1,1]){
   o.cyl(x+k*1.83,4,.71,.32,6,trim)
   o.rod(x+k*1.83,6.91,.71,x,8.8,.71,.37,trim)
  }
 }
 o.sign(0,9.72,.61,13,.88,'ГЛАВНЫЕ НАРЗАННЫЕ ВАННЫ','#604029',trim)
 art.identify(null)
}
