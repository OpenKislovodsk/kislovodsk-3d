// West frontage of the approach to the circle. Local +Z faces the avenue.
const {PI,atan2,hypot,ceil}=Math
const stone='#bfb6a5',white='#eeeae1',blue='#174388',metal='#a9b1b3'
const glass='#38505b',dark='#464440',peach='#db9c82',ochre='#e1b777',red='#c3362d'
function windowBay(p,w,h,door=false){
 p.box(0,h/2,.065,w+.19,h+.14,.22,white)
 p.box(0,h/2,.19,w,h,.09,glass,0,0,1)
 p.box(0,h-.62,.26,w,.07,.08,white)
 const n=door?4:3
 for(let i=1;i<n;i++)p.box(w*(i/n-.5),h/2,.27,.065,h,.085,white)
 if(door)for(const s of [-1,1]){
  p.box(s*.14,1.09,.32,.046,.63,.066,metal)
  p.box(s*w*.126,.22,.26,w*.233,.42,.065,metal)
 }
}
function stairs(p,w,h){
 const n=ceil(h/.165),step=h/n,len=n*.315
 p.box(0,h/2-1,.77,w,h+2,1.54,dark)
 for(let i=0;i<n;i++){
  const y=h-(i+1)*step,z=1.54+.315*(i+.5)
  p.box(0,y/2-1,z,w,y+2,.33,dark)
  p.box(0,y,z,w+.05,.048,.36,'#968c81')
 }
 for(const s of [-1,1]){
  const x=s*(w/2-.11)
  for(const [z,y] of [[.3,h],[1.54,h],[1.54+len/2,h/2],[1.54+len,0]])p.cyl(x,y+.44,z,.061,1,metal)
  for(const y of [.46,.91]){
   p.rod(x,h+y,.3,x,h+y,1.54,.056,metal)
   p.rod(x,h+y,1.54,x,y,1.54+len,.056,metal)
  }
 }
}
function bank(p){
 // Taper the roof and rear elevation away from the service lane.
 const ring=[[-14.7,0],[16.5,0],[23.5,-3.4],[28.2,-6.3],[-2,-15.5],[-14.7,0]]
 for(let i=1;i<ring.length;i++){
  const [u,w]=ring[i-1],[v,z]=ring[i],len=hypot(v-u,z-w)
  const q=p.frame((u+v)/2,0,(w+z)/2,atan2(z-w,v-u))
  q.box(0,1.65,-.28,len+.24,7.9,.56,stone)
  q.box(0,5.59,0,len+.66,.36,1.12,white)
  q.box(0,.09,0,len+.1,.51,.18,'#777573')
 }
 for(let u=-14.45;u<28;u+=.5){
  const front=u<=16.5?0:-(u-16.5)*.53
  const back=u< -2?-(u+14.7)*15.5/12.7:-15.5+(u+2)*9.2/30.2
  p.box(u,5.17,(back+front)/2,.501,.45,front-back,'#8c8c85')
 }
 for(let j=0;j<10;j++)p.box(.9,.55+.4*j,.008,31,.021,.02,'#948e86')
 for(let j=0;j<8;j++){
  const x=-12.55+j*3.86,door=j===3||j===6
  windowBay(p.frame(x,door?.37:1.12,0),door?3.2:2.77,door?3.01:2.25,door)
  if(door)stairs(p.frame(x,-.25,0),3.58,.62)
 }
 p.box(.9,4.47,.76,31.85,1.11,1.84,white)
 p.box(-4.7,4.47,1.72,20.5,1.06,.12,blue)
 p.sign(-5.5,4.47,1.8,8.4,1.04,'ВТБ     БАНК',white,blue)
 p.sign(10.58,4.47,1.72,9.76,1.05,'Пятёрочка',red,white)
 p.cyl(7.6,6.05,-4,4.52,1.26,'#a6a591')
 p.cyl(7.6,6.72,-4,4.8,.15,'#878471')
}
function shops(p){
 p.box(0,2,-11,45,9.7,22,peach)
 p.box(0,6.92,-11,45.4,.29,22.4,'#a88968')
 p.box(0,7.04,-11,44.8,.19,21.8,'#82776a')
 p.box(0,.02,0,45,2,.44,'#916f59')
 p.box(0,6.19,.13,45.2,1.29,.77,ochre)
 p.box(0,5.51,.16,45.4,.13,.92,'#ffe0ab')
 for(let j=0;j<=10;j++){
  const x=-22.25+j*4.45
  p.box(x,2.46,.27,.56,6.29,.72,ochre)
  p.box(x,5.32,.3,.73,.38,.86,'#ecc892')
  p.box(x,.32,.31,.71,1.55,.88,'#af8870')
 }
 const signs=[['РАЙ СЕРЕБРА',blue],['МОИ ДОКУМЕНТЫ','#84372d'],['Marmeland','#a64d66'],['','#327779'],['','#694439']]
 for(let j=0;j<10;j++){
  const door=j%2===1,idx=Math.floor(j/2),x=4.45*(j-4.5)
  const q=p.frame(x,0,0)
  windowBay(q.frame(0,1.04,.06),3.59,3.02,door)
  if(door)stairs(q,3.28,1.04)
  if(door){
   const [text,bg]=signs[idx]
   q.box(-2.22,4.75,.48,8.46,1.14,.64,bg)
   if(text)q.sign(-2.22,4.75,.825,7.71,1.01,text,white,bg)
   else for(let k=-3;k<=3;k++)q.part('orb',-2.22+k*.76,4.75,.82,.49,.49,.11,k%2?white:ochre)
  }
 }
}
function jeweller(p){
 p.box(0,1.18,-5.6,8.3,6.46,11.2,'#caac8c')
 p.box(0,4.41,-5.6,8.82,.34,11.72,'#e9cc98')
 p.box(0,4.61,-5.6,8.38,.12,11.32,'#836d5a')
 for(const x of [-2.57,0,2.57])windowBay(p.frame(x,.29,0),2.21,2.67,!x)
 stairs(p,2.55,.29)
 p.box(0,3.52,.26,8.6,.96,.84,'#473835')
 p.sign(0,3.52,.7,7.84,.91,'ЗОЛОТОЙ РАЙ','#f1d694','#473835')
 for(const sign of [-1,1])for(const u of [2.2,5.6,9])
  windowBay(p.frame(sign*4.15,.82,-u,-sign*PI/2),2.85,2.37)
}
function department(p){
 const cream='#e4d1ab',brown='#724737',black='#272526'
 p.box(0,5.13,-10,54.5,16.64,20,cream)
 p.box(0,13.46,-10,55.09,.42,20.57,white)
 p.box(0,13.71,-10,54.8,.16,20.3,'#978570')
 for(const x of [-18,-10,9,19]){
  p.box(x,14.09,-12,3.25,.78,3.7,'#b1b1aa')
  p.box(x,14.54,-12,3.54,.22,3.91,metal)
 }
 for(const wing of [-1,1]){
  const q=p.frame(wing*27.25,0,-10,-wing*PI/2)
  for(const y of [2,6.4,10.6])for(const u of [-6,-2,2,6])
   windowBay(q.frame(u,y,0),3.26,2.53)
 }
 p.box(0,1.44,.07,54.52,1.17,.52,brown)
 for(let j=0;j<18;j++){
  const x=(j-8.5)*3,q=p.frame(x,0,0)
  windowBay(q.frame(0,1.54,.2),2.7,3.09,j%3===1)
  for(const y of [6.38,9.82]){
   q.box(0,y+1.34,.09,2.82,2.72,.25,glass,0,0,1)
   q.box(0,y+1.34,.24,.057,2.72,.09,metal)
   q.box(0,y+1.91,.26,2.77,.071,.09,metal)
  }
 }
 for(let i=-9;i<=9;i++)p.box(i*3,9.43,.4,.285,7.27,.94,brown)
 for(const y of [6,9.43,12.91])p.box(0,y,.22,54.76,.28,.91,cream)
 p.box(0,4.95,1,54.88,.43,2.8,black)
 p.box(0,5.32,2.34,54.86,1.05,.29,black)
 for(const [x,n,bg] of [[-18.12,'МегаФон','#147749'],[0,'Muse Coffee',black],[18.12,"O’STIN",black]])
  p.sign(x,5.31,2.52,13.8,1.02,n,white,bg)
 p.box(0,6.54,1.09,17,1.51,.33,cream)
 p.sign(0,6.54,1.28,16.85,1.49,'УНИВЕРМАГ',red,cream)
 p.sign(0,13.76,.84,20.61,1.29,'В ТЕМЕ   ФИТНЕС ЦЕНТР',brown,white)
 // Raised pavement and granite retaining wall on the sloping eastern frontage.
 p.box(0,-.31,2.41,54.5,3.59,4.82,'#ad9d89')
 p.box(0,1.42,2.41,54.7,.22,4.94,'#dcc9ad')
 for(let i=-13;i<=13;i++)p.box(i*2,1.94,4.73,.07,.99,.07,black)
 for(const y of [1.75,2.41])p.box(0,y,4.73,52,.07,.07,black)
 for(let i=-13;i<13;i++)for(const y of [1.75,2.41])p.rod(i*2,y,4.73,i*2+2,4.16-y,4.73,.033,black)
 for(const side of [-1,1])stairs(p.frame(27.25*side,0,2.46,-side*PI/2),4.46,1.53)
}
function gate(p){
 p.box(0,.52,0,.44,1.26,.45,dark)
 p.box(0,1.13,0,.46,.11,.46,metal)
 p.box(2.14,.94,0,4.28,.12,.12,white)
 for(let i=0;i<8;i++)p.box(.39+i*.51,.94,0,.23,.13,.13,red)
 p.cyl(0,1.82,.42,.066,3.77,metal)
 p.part('cyl',0,3.34,.47,.79,.095,.79,white,0,0,0,PI/2)
 p.part('cyl',0,3.34,.54,.73,.075,.73,red,0,0,0,PI/2)
 p.box(0,3.34,.59,.52,.145,.026,white)
}
export function firstWest(art,height){
 art.level('public',970)
 const at=(x,z,a)=>art.place(x,height(x,z),z,a)
 art.identify('Первомайский проспект, 31')
 bank(at(-366,-685,atan2(-32,-8)))
 art.identify('Первомайский проспект, 29')
 shops(at(-369,-645,atan2(-42,16)))
 gate(at(-358,-665.66,atan2(-4.3,1.5)))
 art.identify('Золотой рай')
 jeweller(at(-381,-612,atan2(-8,2)))
 art.identify('tsum')
 department(at(-391,-576,atan2(-52,16)))
 art.identify(null)
}
