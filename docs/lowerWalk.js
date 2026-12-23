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
  bench(site(-263,78+i*5,-PI/2))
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
}
