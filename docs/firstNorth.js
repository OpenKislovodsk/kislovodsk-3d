// Северный въезд на Первомайский. Пропорции фасадов оценочные.
// Контуры из city.b[17] и city.b[3660], локальная лицевая сторона +Z.
const {PI,sin,cos,hypot,atan2}=Math
const stucco='#e19272',trim='#fff7e9',glass='#3a4855',stone='#b79a80',roof='#477964'
function facade(o,x,z,u,v){
 return o.frame((x+u)/2,0,(z+v)/2,atan2(v-z,u-x))
}
function sash(o,w,h,arch=false){
 o.box(0,h/2,0,w+.24,h+.16,.25,trim)
 o.box(0,h/2,.14,w,h,.092,glass,0,0,1)
 o.box(0,h*.76,.2,w,.065,.08,trim)
 o.box(0,h*.38,.2,.075,h*.76,.08,trim)
 o.box(0,-.062,.08,w+.45,.16,.44,trim)
 if(!arch)return
 const r=w/2+.025
 for(let j=0;j<10;j++){
  const a=PI*j/10,b=a+PI/10
  o.rod(r*cos(a),h+r*sin(a),.12,r*cos(b),h+r*sin(b),.12,.15,trim)
  if(j>0&&j%2===0)o.rod(0,h,.075,r*cos(a),h+r*sin(a),.075,.052,'#f3ad89')
 }
 o.box(0,h+r,.13,.21,.31,.21,trim)
}
function column(p){
 p.box(0,.26,0,1,.52,1,stone)
 p.cyl(0,4.28,0,.7,7.67,trim)
 for(const [y,d,h] of [[.53,.93,.16],[.68,.81,.14],[7.52,.78,.12],[7.88,.91,.18],[8.15,1.05,.11]])
  p.cyl(0,y,0,d,h,trim)
 for(let i=0;i<8;i++){
  const a=i*PI/4
  p.part('orb',.399*cos(a),7.84,.399*sin(a),.25,.43,.25,trim)
 }
 p.box(0,8.28,0,1.13,.2,1.13,trim)
}
function friends(o){
 // Taper the shell from the broad rear wall to the narrow portico.
 for(let i=0;i<18;i++){
  const t=(i+.5)/18
  o.box(.5*t,3,-.5-17*t,7.89+9*t,11.8,.98,stucco)
 }
 const walls=[[-4,-.5,4,.5],[4,.5,9,-17.5],[9,-17.5,-8,-17.5],[-8,-17.5,-4,-.5]]
 for(const [i,[x,z,u,v]] of walls.entries()){
  const f=facade(o,x,z,u,v),w=hypot(u-x,v-z)
  f.box(0,3.55,-.27,w,10.8,.67,stucco)
  f.box(0,-.66,-.21,w+.09,2.19,.72,stone)
  for(const [y,h,d] of [[.47,.15,.4],[4.42,.16,.46],[4.66,.06,.36],[8.29,.2,.53],[8.68,.45,.56],[9.03,.23,.89],[9.27,.19,1.13]])
   f.box(0,y,0,w+.32,h,d,trim)
  const n=i?5:3
  for(let j=0;j<n;j++){
   const offset=(j-(n-1)/2)*(i?2.88:2.47)
   const door=i<2&&j===(n-1)/2
   sash(f.frame(offset,door?.53:.99,.09),door?1.99:1.53,door?2.86:2.41)
   sash(f.frame(offset,5.08,.09),1.45,2.21,j%2===0)
   f.part('cyl',offset,8.67,.304,.25,.07,.25,stucco,0,0,0,PI/2)
  }
  if(i<2){
   for(let k=0;k<7;k++)f.box(0,.44-k*.19,.59+k*.29,i?3.03:5.87,.23,.32,'#bba289')
   if(i===1){
    f.sign(0,3.92,.29,2.89,.8,'Friends',trim,'#302d35')
    for(const s of [-1,1]){
     column(f.frame(s*8.18,0,.57))
     column(f.frame(s*7.2,0,.57))
    }
   }else{
    for(const a of [-3.63,-1.3,1.3,3.63])column(f.frame(a,0,1.11))
    f.box(0,8.59,.72,8.82,.57,1.95,trim)
    f.box(0,9.12,.78,9.13,.43,2.1,trim)
    f.sign(0,9.91,1.91,8.47,1.04,'РЫБА   МЯСО','#f2c466','#336154')
   }
  }
 }
 // Hipped metal roof. Each strip spans from the common ridge to
 // a different point on the eave of the tapered building.
 const ridge='#365c4c'
 for(const side of [-1,1]){
  const eave=t=>[.5*t+side*(4.62+4.55*t),9.33,.94-19*t]
  for(let j=0;j<32;j++){
   const t=(j+.5)/32,[x,y,z]=eave(t)
   const top=Math.max(-13.4,Math.min(-3.42,z))
   const dx=x-.25,dz=z-top
   const d=hypot(dx,dz)
   o.box((x+.25)/2,10.42,(z+top)/2,hypot(d,2.18)+.12,.22,.81,roof,atan2(dz,dx),atan2(-2.18,d))
   if(j%3===0)o.rod(.25,11.62,top,x,y+.13,z,.056,ridge)
  }
 }
 for(const [z,top,w] of [[.94,-3.42,4.62],[-18.06,-13.4,9.17]]){
  for(let i=-16;i<=16;i++){
   const x=.25+w*i/16,dz=z-top,dx=x-.25,d=hypot(dx,dz)
   o.box((x+.25)/2,10.42,(z+top)/2,hypot(d,2.18)+.11,.19,.71,roof,atan2(dz,dx),atan2(-2.18,d))
  }
 }
 o.box(.25,11.6,-8.41,.32,.18,10.32,ridge)
}
function mazal(o){
 const edges=[[-1.5,10,4.5,10],[4.5,10,4.5,-10],[4.5,-10,-1.5,-9],[-1.5,-9,-3.61,-8.12],[-3.61,-8.12,-4.5,-6],[-4.5,-6,-4.5,7],[-4.5,7,-3.61,9.12],[-3.61,9.12,-1.5,10]]
 const wall='#eee8de',metal='#878c90'
 o.box(1.3,2.42,0,6.4,6.82,18.14,wall)
 o.box(-3,2.42,.5,2.68,6.82,13.25,wall)
 o.box(1.45,6.01,0,8.5,.37,21.4,metal)
 o.box(-3.1,6.01,.5,4.66,.37,15.08,metal)
 for(const z of [-6,7]){
  o.cyl(-1.5,2.42,z,5.95,6.82,wall)
  o.cyl(-1.5,6.01,z,8.44,.37,metal)
 }
 for(const [i,[x,z,u,v]] of edges.entries()){
  const w=hypot(u-x,v-z),p=facade(o,x,z,u,v)
  p.box(0,2.42,-.31,w+.07,6.82,.67,wall)
  p.box(0,.13,.04,w+.08,.53,.27,'#aea18d')
  p.box(0,5.86,.56,w+.91,.38,1.55,metal)
  p.box(0,5.71,1.29,w+.99,.11,.13,trim)
  const n=Math.max(1,Math.round(w/2.21))
  for(let j=0;j<n;j++){
   const a=(j+.5-n/2)*w/n
   sash(p.frame(a,.32,.145),w/n-.31,2.76)
   sash(p.frame(a,4.36,.145),.96,.96)
  }
  if(i===5){
   p.sign(0,3.73,.29,8.58,.94,'МАЗАЛЬ ТОФ','#45382f',wall)
   for(let k=0;k<3;k++)p.box(0,.22-k*.14,.46+k*.36,6.6,.16,.42,stone)
  }
 }
 for(const x of [-1,1]){
  o.cyl(x,2.4,11,.07,5.43,metal)
  for(const [i,c] of [trim,'#285494','#c13936'].entries())o.box(x+.69,4.88-.31*i,11,1.41,.31,.05,c)
 }
}
export function firstNorth(art,height){
 const at=(x,z)=>art.place(x,height(x,z),z)
 art.level('public',1100)
 friends(art.place(-352,height(-348,-734),-734.5))
 mazal(at(-309.5,-723))
 art.level('land',560)
 for(let i=0;i<6;i++){
  const p=at(-312+1.24*i,-739)
  p.part('cup',0,.48,0,1.26,1.08,1.26,'#bca879')
  p.cyl(0,1,0,1.19,.12,'#846649')
  p.part('spire',0,2.36,0,1.17,3.22,1.17,'#376744')
  p.part('orb',0,1.55,0,1.08,1.39,1.08,'#346042')
 }
 for(const [x,z] of [[-304,-745],[-302,-758],[-308,-709]]){
  const p=at(x,z)
  p.cyl(0,2.5,0,.59,5.62,'#776048')
  for(let j=0;j<10;j++){
   const a=j*PI/5,u=2.77*sin(a),v=2.77*cos(a),y=6+.65*sin(4*a)
   p.rod(0,3,0,u,y,v,.24,'#6a5942')
   p.part('orb',u,y,v,4,4.87,4,j%2?'#638045':'#53733e')
   p.part('orb',1.48*u,y-2,1.48*v,1.42,5+sin(a),1.58,'#6a8848')
  }
 }
}
