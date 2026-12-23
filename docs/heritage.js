// Dimensions in local metres. The details are interpretations of the sites.
const {sin,cos,PI}=Math
const ivory='#f8ead0',iron='#293a40',water='#70bccc',brass='#d6ab62',stone='#bd9383'
export function narzan(s,height){
 s.level('public',2300)
 const y=height(-239,-8),wall='#e2bd86',roof='#c4c9c6',shadow='#af865a'
 // Long shaft of the key, twin rounded wings and south spring pavilion.
 function wing(x,z,w,d,h){
  const p=s.place(x,z===-57?height(-240,-68):y,z)
  p.box(0,h/2-2,0,w,h+4,d,wall)
  for(const [v,a,b,c] of [[.32,1.12,.4,shadow],[1,.19,.55,ivory],[h-.43,.23,.37,ivory],[h,.34,.65,ivory]])
   p.box(0,v,0,w+a,b,d+a,c)
  p.part('mansard',0,h+1.04,0,w+.74,2.12,d+.74,roof)
  p.box(0,h+2.12,0,w*.67,.16,d*.67,'#a3b4b4')
  // Standing seams, gutters, ventilated ridge and projecting stone corbels.
  for(const side of [-1,1]){
   p.box(side*(w/2+.35),h+.07,0,.16,.13,d+.64,'#8a9190')
   for(let j=-d*.31;j<d*.32;j+=1.62)
    p.rod(side*(w/2+.35),h+.027,j,side*(w*.333),h+2.17,j,.062,'#8b999a')
   for(let j=-d*.46;j<d*.48;j+=1.05)
    p.box(side*(w/2+.09),h-.21,j,.59,.23,.18,ivory)
   for(let j=-w*.31;j<w*.32;j+=1.32)
    p.rod(j,h+.02,side*(d/2+.34),j,h+2.19,side*d*.332,.06,'#8b999a')
  }
  return p
 }
 function bay(p,door=false){
  const pane=door?'#5d4131':'#345362'
  p.box(0,3.27,0,2.84,4.15,.18,pane)
  for(const side of [-1,1]){
   p.box(1.54*side,3.22,.04,.23,4.52,.32,ivory)
   p.box(1.54*side,5.36,.04,.43,.24,.48,ivory)
   for(let i=0;i<8;i++){
    const x=t=>side*1.53*(1-t**1.65),a=i/8,b=a+.125
    p.rod(x(a),5.38+1.69*a,.11,x(b),5.38+1.69*b,.11,.2,ivory)
    if(side>0)p.box(0,5.38+1.69*(a+.0625),0,x(a)+x(b),.23,.15,pane)
   }
   p.rod(0,4.97,.15,side*.82,5.86,.15,.09,ivory)
   p.box(side*.75,3.12,.13,.06,3.75,.08,brass)
  }
  p.box(0,4,.15,.1,5.62,.09,ivory)
  for(const v of [1.15,3.33,5])p.box(0,v,.14,3.09,.11,.09,ivory)
  for(const side of [-1,1]){
   // Tracery and recessed white mullions around the lancets.
   for(const d of [-1,1]){
    p.rod(.67*side,4.98,.17,.67*side+d*.58,5.43,.17,.074,ivory)
    p.rod(.67*side+d*.58,5.43,.17,.67*side,6.07,.17,.074,ivory)
   }
   p.box(side*1.57,1.21,.19,.42,.41,.62,ivory)
   p.box(side*1.57,1.46,.19,.49,.14,.73,ivory)
   p.box(side*.73,2.24,.15,1.34,.067,.09,ivory)
   if(door){
    p.box(side*.72,2.27,.145,1.14,1.72,.11,'#523928')
    p.box(side*.72,3.92,.145,1.14,1.24,.11,'#415b63')
    p.box(side*.11,2.28,.26,.064,.63,.13,brass)
   }
  }
  p.part('orb',0,6.26,.23,.42,.42,.15,ivory)
  p.part('orb',0,6.26,.32,.263,.263,.066,iron)
  if(door)for(let j=0;j<6;j++){
   p.box(0,-.24+j*.09,2.19-j*.36,4.4,.68+.18*j,.412,shadow)
   p.box(0,.113+j*.18,2.19-j*.36,4.45,.073,.438,ivory)
  }
 }
 function turret(p){
  p.box(0,4.45,0,2.26,10.9,2.26,wall)
  for(let h of [1.23,7.84,9.2,9.81])p.box(0,h,0,2.62,.25,2.62,ivory)
  for(let j=0;j<4;j++){
   const q=p.frame(0,0,0,j*PI/2)
   q.box(0,8.48,1.14,.65,1.15,.12,iron)
   q.box(.89,4.9,1.12,.23,7.54,.21,ivory)
  }
  p.part('pyr',0,11.58,0,2.78,3.37,2.78,'#829498')
  for(const i of [-1,1])for(const j of [-1,1]){
   p.box(1.09*i,10.36,1.09*j,.34,1.13,.34,ivory)
   p.part('pyr',1.09*i,11.24,1.09*j,.48,.78,.48,'#879a97')
   p.part('orb',1.09*i,11.64,1.09*j,.115,.166,.115,brass)
  }
  p.cyl(0,13.62,0,.085,1.14,brass)
  p.part('orb',0,14.12,0,.26,.31,.26,brass)
 }
 const hall=wing(-236,-2,14,83,7.6)
 for(let side of [-1,1]){
  for(let i=-8;i<=8;i++){
   if(Math.abs(i)<=1)continue
   const q=hall.frame(7*side,0,i*4.7,-side*PI/2)
   bay(q)
   q.box(2.34,3.96,.23,.46,7.83,.51,wall)
   q.box(2.34,7.99,.23,.58,.28,.71,ivory)
  }
  const gate=wing(-236+side*7,-2,7.5,12,8.15).frame(side*3.75,0,0,-side*PI/2)
  bay(gate,true)
  for(let k of [-1,1])turret(gate.frame(k*5.7,0,0))
  gate.sign(0,7.58,.29,7.78,.79,'НАРЗАННАЯ ГАЛЕРЕЯ',iron,ivory)
 }
 const north=wing(-240,-57,36,29,7.7)
 for(let side of [-1,1]){
  const q=north.frame(side*17,0,0)
  q.cyl(0,2.01,0,27.7,11.31,wall)
  for(const [v,r] of [[1.13,28.01],[7.18,27.99],[7.62,28.27]])q.cyl(0,v,0,r,v===7.62?.41:.22,ivory)
  q.part('spire',0,9.6,0,28.6,3.74,28.6,roof)
  for(let i=-4;i<=4;i++){
   const arc=q.frame(0,0,0,-side*PI/2+i*PI/9)
   bay(arc.frame(0,0,13.77))
   const buttress=arc.frame(0,0,0,PI/18).frame(0,0,13.73)
   buttress.box(0,3.99,0,.54,7.63,.85,wall)
   buttress.box(0,7.8,0,.73,.22,.99,ivory)
   buttress.part('pyr',0,8.34,0,.72,.91,.97,ivory)
   for(let j=-2;j<=2;j++){
    const rail=arc.frame(0,0,0,j*PI/45)
    rail.box(0,8.35,13.91,1.011,.075,.09,iron)
    rail.box(0,7.99,13.91,.058,.76,.064,iron)
   }
  }
  for(const k of [-1,1])turret(north.frame(side*16,0,14*k))
 }
 for(const j of [-3,-2,2,3])bay(north.frame(j*4.45,0,-14.5,PI))
 const portico=north.frame(0,0,-15.31,PI)
 portico.box(0,4.26,0,15.36,9.28,2.04,wall)
 portico.box(0,8.86,0,15.89,.34,2.41,ivory)
 for(const k of [-1,0,1])bay(portico.frame(k*4.21,0,1.09),k===0)
 for(const side of [-1,1])turret(portico.frame(side*7.64,0,.38))
 portico.sign(0,7.95,1.05,10.34,.83,'НАРЗАННАЯ ГАЛЕРЕЯ','#4c463b',ivory)
 for(let i=-22;i<=22;i++){
  portico.box(.32*i,9.43,.98,.047,.91,.052,iron)
  if(i%3===0)portico.part('spire',.32*i,9.99,.98,.126,.34,.126,iron)
 }
 portico.box(0,9.83,.98,14.13,.069,.081,iron)
 const f=wing(-237,45,15,16,8.2)
 for(const k of [-1,1]){
  turret(f.frame(k*7,0,7.73))
  const end=wing(-237+12*k,45,10,5.4,5.81)
  for(let j of [-3,0,3])end.box(j,2.94,2.74,1.93,3.26,.19,iron)
 }
 for(const j of [-4,0,4])bay(f.frame(j,0,8),j===0)
 // Octagonal pool and paired flower beds in the western garden.
 const garden=s.place(-264,height(-264,-9)+.25,-9)
 for(let i=0;i<8;i++){
  const q=garden.frame(0,0,0,i*PI/4)
  q.box(0,.39,5.07,4.58,.92,.53,'#e6d3b5')
  q.box(0,.89,5.07,4.66,.145,.61,ivory)
  q.box(0,.29,0,4.04,.8,9.83,'#3887a5')
  for(let j=0;j<9;j++){
   const h=t=>1+2.12*sin(PI*t)-.23*t
   q.rod(0,h(j/9),j*.46,0,h((j+1)/9),(j+1)*.46,.091,'#bef6f1')
  }
 }
 garden.cyl(0,1.26,0,.89,1.58,ivory)
 garden.part('cup',0,2.13,0,2.08,.58,2.08,ivory)
 for(const dir of [-1,1])for(let i=0;i<10;i++){
  const z=-9+dir*(7+i*1.51),p=s.place(-264,height(-264,z),z)
  p.box(0,.03,0,10,.47,1.52,'#617f42')
  for(let j=-5;j<=5;j++){
   p.part('hedge',j*.84,.34,0,.94,.42,1.34,Math.abs(j)===5?'#315b36':(j+i)%2?'#efb757':'#bd3f53')
  }
 }
}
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

export function redStones(s,height){
 s.level('land',1650)
 // Eroded ledges, including a smaller western outcrop with the relief.
 const layers=['#8d4736','#aa5942','#bd6a48','#a8553b','#bf7150','#c18058']
 function outcrop(x,z,r,h){
  const o=s.place(x,height(x,z),z,-2.66)
  for(let j=0;j<9;j++){
   const a=j*2.4,dx=j?cos(a)*r*.74:0,dz=j?sin(a)*r*.66:0
   const top=h*(j?.46+.29*sin(4.1*j):1),w=r*(j?.79:1.42)
   for(let i=0;i<11;i++){
    let scale=(1.16-.48*(i/10)**3)*(1+.073*sin(i*2.2+j))
    o.part('stone',dx+.11*cos(i),top*(i-.9)/10,dz+.22*sin(i*.49),w*scale,top*.39+.38,w*scale*.9,layers[(i+j)%6],a+.037*i,.09*sin(j))
   }
  }
  for(let i=0;i<46;i++){
   const a=2.4*i,t=r*(1.1+.48*sin(i)),u=x+t*cos(a),w=z+t*sin(a)
   s.place(u,height(u,w),w).part('stone',0,.12,0,.56+i%4*.22,.48+.18*(i%3),.87,layers[i%6],i)
  }
  return o
 }
 const q=outcrop(714,275,6.3,6.52).frame(0,7.17,0)
 const bronze='#3e3631'
 q.part('orb',0,.75,0,.78,1.46,.88,bronze,0,0,0,.32)
 q.part('orb',0,1.41,.35,.47,.55,.57,bronze)
 q.rod(0,1.41,.51,.07,1.32,.91,.15,'#937752')
 for(let k of [-1,1]){
  q.rod(.11*k,.4,0,.31*k,.14,.31,.13,bronze)
  q.part('orb',1.1*k,1.54,0,2.44,.43,1,bronze,-.13*k,.54*k)
  for(let j=0;j<10;j++){
   const a=.68-.037*j
   q.part('orb',k*(1.76+.049*j),1.96-.032*j,.36-.098*j,1.68,.14,.18,'#483c30',-.12*k,k*a)
  }
 }
 for(let i=0;i<21;i++)q.rod(-1.05+i*.1,.025,.29*cos(i*.38),-.95+i*.1,.025,.29*cos((i+1)*.38),.127,bronze)
 const p=outcrop(683,241,5.21,5.39).frame(0,2.89,3.32)
 p.part('orb',0,.34,0,1.79,2.14,1.07,'#58473f')
 p.part('orb',0,-.83,0,3.28,1.2,1.18,'#514239')
 p.part('orb',-.23,.31,.46,.89,1.36,.44,'#94705a')
 p.box(.97,-1.74,.45,2.38,.88,.21,iron)
 for(let j=0;j<4;j++)p.box(.97,-1.49-j*.14,.57,1.96-j*.13,.036,.032,brass)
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
