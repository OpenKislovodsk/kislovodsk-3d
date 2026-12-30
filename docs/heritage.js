export {narzan} from './narzan-gallery.js?v=2'
// Dimensions in local metres. The details are interpretations of the sites.
const {sin,cos,PI}=Math
const ivory='#f8ead0',iron='#293a40',water='#70bccc',brass='#d6ab62',stone='#bd9383'
export function smallCascade(s,height){
 s.level('public',1300)
 const at=(t,x=0)=>{
  const a=.295,u=645+t*sin(a)+x*cos(a),z=-262-t*cos(a)+x*sin(a)
  return s.place(u,height(u,z),z,a)
 }
 for(let i=-28;i<=28;i++){
  const p=at(i)
  p.box(0,-.23,0,14,1.13,1.03,i%4?'#b98976':'#dfba9d')
  for(let k of [-1,1]){
   p.box(k*6.94,.38,0,.32,.54,1.02,ivory)
   if(i%3===0){
    p.cyl(k*6.94,1,0,.27,1.02,ivory)
    p.part('orb',k*6.94,1.55,0,.37,.38,.37,ivory)
   }
   p.box(k*6.94,1.37,0,.26,.14,1.13,ivory)
   if(i>=-9&&i<=18){
    p.box(3.22*k,.43,0,3.51,.27,1.02,'#c2b7a6')
    p.box(1.24*k,.54,0,.29,.63,1.04,stone)
    p.box(0,.52,0,2.29,.14,1.02,'#3479aa')
   }
  }
 }
 for(const t of [-23,-12,1,13,24])for(const k of [-1,1]){
  const p=at(t,5.7*k)
  p.cyl(0,2.04,0,.13,3.76,iron);p.cyl(0,.78,0,.29,.88,iron)
  for(let j=-1;j<=1;j++){
   const h=j?3.59:4.15
   p.rod(0,3.08,0,j*.59,h,0,.085,iron)
   p.part('cup',j*.59,h+.17,0,.32,.43,.32,'#fff6d6',0,0,1)
   p.part('spire',j*.59,h+.46,0,.43,.19,.43,iron)
  }
  const b=at(t+2,5.81*k).frame(0,0,0,k*PI/2)
  for(let j=0;j<5;j++){
   b.box(0,.87,.113*j,2.28,.08,.104,'#995339')
   b.box(0,.99+.12*j,-.084,2.28,.1,.09,'#ad6647')
  }
  for(const x of [-.88,.88])b.box(x,.61,.16,.11,.61,.6,iron)
 }
 const plaza=at(-19)
 for(let ring of [0,1,2])for(let j=0;j<(ring?12:1);j++){
  const a=j*PI/6,p=plaza.frame(1.18*ring*cos(a),.42,1.18*ring*sin(a))
  const h=ring?1.6-.39*ring+.26*sin(j):3.32
  p.cyl(0,.04,0,.23,.08,iron);p.cyl(0,h/2,0,.082,h,'#c0e9ec')
  p.part('orb',0,h,0,.19,.34,.19,water)
 }
 for(const t of [-8,3,17]){
  const p=at(t)
  p.cyl(0,.54,0,4,.84,stone);p.cyl(0,.98,0,3.61,.11,water)
  for(let j=0;j<11;j++)p.cyl(.48*sin(2*j),1.84,.48*cos(2*j),.07,2.13+sin(j),ivory)
 }
 const clock=at(-11,-3.6)
 clock.cyl(0,2,0,.15,3.8,iron)
 clock.box(0,4.04,0,1.46,1.59,.4,iron)
 clock.part('cyl',0,4.04,.24,1.27,.1,1.27,ivory,0,0,0,PI/2)
 for(let i=0;i<12;i++)clock.box(.52*sin(i*PI/6),4.04+.52*cos(i*PI/6),.31,.043,.11,.03,iron,0,-i*PI/6)
 clock.rod(0,4.04,.32,-.34,4.26,.32,.056,iron);clock.rod(0,4.04,.33,.17,4.46,.33,.05,iron)
 const r=at(25)
 r.cyl(0,.23,0,7.6,.87,ivory)
 for(let i=0;i<8;i++){
  const q=r.frame(0,0,0,i*PI/4)
  q.cyl(0,2.5,3.21,.37,4.06,ivory)
  for(let h of [.84,4.42])q.cyl(0,h,3.21,.66,.37,ivory)
 }
 r.cyl(0,4.76,0,7.36,.5,ivory)
 r.part('orb',0,4.93,0,7.41,2.84,7.41,'#557873')
 for(let i=0;i<8;i++)for(let j=0;j<8;j++)r.box((i-3.5)*.56,.693,(j-3.5)*.56,.56,.05,.56,(i+j)%2?iron:ivory)
}

export function cranes(s,height){
 s.level('land',1550)
 const p=s.place(-341,height(-341,688),688,-.25),granite='#903e34',grey='#bab8af',bronze='#514438'
 p.box(0,-.77,0,21,1.98,22,'#bfb4a5')
 for(let i=0;i<4;i++)p.box(0,.3+i*.17,0,10-i*.4,.23,8-i*.45,granite)
 for(let k of [-1,1]){
  p.box(k*.63,6.45,0,1.09,11.36,1.7,grey,0,.046*k)
  p.rod(k*1.23,.94,.89,k*.74,12.1,.89,.14,ivory)
 }
 for(let i=-1;i<=1;i++){
  const bird=p.frame(i*1.7,13.6-1.25*Math.abs(i),.37*i,-.58)
  bird.part('orb',0,0,0,.44,.46,1.62,ivory)
  bird.rod(0,.08,.45,0,.59,1.55,.16,ivory)
  bird.part('orb',0,.61,1.57,.22,.24,.39,ivory)
  bird.rod(0,.59,1.67,0,.57,2.11,.093,ivory)
  for(let k of [-1,1]){
   bird.rod(k*.09,-.11,-.59,k*.13,-.19,-1.62,.076,bronze)
   bird.part('orb',k*.66,.45,0,1.72,.18,.93,ivory,0,k*.67)
   for(let a=0;a<7;a++)bird.part('orb',k*(1.4+.067*a),1.13+.052*a,-.59+.12*a,1.25,.11,.18,ivory,.19*k,.63*k)
  }
 }
 const woman=p.frame(0,.91,1.44)
 woman.part('cup',0,1.22,0,1.47,2.49,1.19,bronze,0,0,0,PI)
 woman.part('orb',0,2.47,0,1.07,1.04,.92,bronze)
 woman.part('orb',0,3,.09,.72,.92,.87,bronze,0,0,0,.31)
 for(let k of [-1,1]){
  woman.rod(k*.49,2.54,.04,k*.68,1.72,.41,.29,bronze)
  woman.rod(k*.68,1.72,.41,k*.08,2.29,.61,.25,bronze)
  for(let j=0;j<6;j++)woman.rod(k*j*.081,1.89,.42,k*j*.117,.12,.62,.09,'#685748')
  const wall=p.frame(k*5.21,0,-6.32,k*.17)
  wall.box(0,1.44,0,9.76,3.04,.6,granite)
  for(let j=-3;j<=3;j++){
   wall.box(j*1.34,1.55,.34,1.23,2.24,.1,iron)
   for(let r=0;r<10;r++)wall.box(j*1.34,2.41-.18*r,.41,.89,.025,.02,grey)
   if(j%2===0){
    wall.box(j*1.34,.91,1.58,.79,1.51,.68,granite)
    wall.part('orb',j*1.34,1.81,1.58,.81,.51,.43,bronze)
    wall.part('orb',j*1.34,2.21,1.58,.39,.53,.43,bronze)
   }
  }
 }
 p.cyl(0,.28,6.61,3.23,.26,iron)
 for(let i=0;i<5;i++){
  const f=p.frame(0,.47,6.61,i*2*PI/5)
  f.part('pyr',0,0,.56,.71,.14,1.71,brass)
  f.part('spire',.13*sin(i),.34,.13*cos(i),.31,.61+.38*cos(i),'#f98a21',0,.24*sin(i),2)
 }
}
