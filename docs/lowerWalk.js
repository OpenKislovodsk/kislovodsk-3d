import {bench,lamp} from './kurortNorth.js?v=5'
const {PI,cos,sin,abs}=Math
export function walkClear(x,z){
 return (abs(x+283)<16&&abs(z+263)<55)||((z< -105&&z> -323||z< -350&&z> -450)&&abs(x+237-.04*z)<16)||
  (x> -289&&x< -270&&z<24&&z>=-104)||(x> -280&&x< -206&&z< -72&&z>=-105)||
  (x> -235&&x< -170&&z< -261&&z> -291)
}
// The square is paved across its full width. A single OSM centreline
// cannot represent the cross traffic between the two wings of the gallery.
export function centreWalks(map){
 const r=map.r.slice(),p=map.p.slice()
 if(p[469]?.[2].join(',')==='-65,-307,-74,-266')p[469]=[0,'',p[469][2]]
 const promenade=(line,width,spacing)=>p.push([width,'',line,{spacing}])
 for(const id of [159,2961]){
  if(r[id]?.[1]==='улица Карла Маркса')r[id]=[0,'',r[id][2]]
 }
 const avenue=map.r[159]?.[2]
 if(avenue)promenade(avenue.slice(0,-2),4.1,13)
 // From the north arcade to the side door, following the open paving
 // between the stalls, the single row of benches and the entrance steps.
 promenade([-274,-91,-256,-89,-236,-87,-212,-86],3.8,10)
 promenade([-255,-102,-253,-95,-250,-85,-250,-78],3.1,12)
 promenade([-231,-102,-233,-92,-232,-80,-220,-78],3.4,13)
 promenade([-281,-81,-268,-82,-249,-82,-234,-81,-220,-77],3.5,15)
 // Western walk beside the frog fountain, then the approach to the
 // drinking pavilion. Its central flower beds are kept clear.
 promenade([-280,-67,-279,-40,-278,-13,-278,17,-280,33],3.2,16)
 promenade([-276,35,-262,35,-261,44],2.8,12)
 promenade([-273,57,-254,57,-248,63,-226,63,-220,57,-209,57],3.4,14)
 promenade([-276,116,-276,138,-274,148,-274,156,-272,167],3.1,16)
 promenade([-257,154,-239,160,-218,176,-201,170],3.2,17)
 return {...map,p,r}
}
export function paintLowerWalk(c,roads,fine){
 c.save()
 const rose='#c49688',cream='#e4d1b4'
 function rect(x,z,w,h,color){c.fillStyle=color;c.fillRect(x,z,w,h)}
 rect(-237,-302,65,46,rose)
 rect(-309,-112,36,25,rose)
 rect(-272,-282,12,38,cream)
 rect(-239,-355,22,13,rose)
 rect(-269,-350,32,8,cream)
 rect(-266,-332,32,10,cream)
 // The pedestrian street has a continuous tiled surface from the
 // square up to the station, with a broad cream strip at the kerbs.
 const line=roads?.[159]?.[2]
 if(line){
  c.save()
  c.lineCap='butt';c.lineJoin='round'
  c.beginPath()
  for(let i=0;i<line.length;i+=2)c.lineTo(line[i],line[i+1])
  for(const [w,color] of [[8.1,cream],[7.3,'#c5b8a6'],[4.5,'#d7c7ae']]){
   c.lineWidth=w;c.strokeStyle=color;c.stroke()
  }
  if(fine){
   c.lineWidth=6.98;c.setLineDash([.042,.54]);c.strokeStyle='#927f6e80';c.stroke()
   c.setLineDash([])
   for(let i=2;i<line.length;i+=2){
    const x=line[i-2],z=line[i-1],dx=line[i]-x,dz=line[i+1]-z
    const len=Math.hypot(dx,dz)
    c.save();c.translate(x,z);c.rotate(Math.atan2(dz,dx))
    for(let j=-8;j<=8;j++)rect(0,j*.4,len,.024,'#927f6e78')
    c.restore()
   }
  }
  c.restore()
 }
 // Плитка на Пятачке: серо-розовые секции разделяют светлые поперечные полосы.
 rect(-289,-105,84,33,'#c29e96')
 if(fine){
  for(let j=0;j<137;j++){
   const v=-105+j*.24
   rect(-289,v,84,.015,'#745f5949')
   for(let u=-289+(j%2)*.24;u< -205;u+=.48)rect(u,v,.015,.24,'#745f5949')
  }
 }
 rect(-289,-75,19,99,'#c29e96')
 for(let i=0;i<7;i++)rect(-288,-104+4.96*i,82,.43,cream)
 for(let i=0;i<10;i++)rect(-286+8.8*i,-105,.51,33,cream)
 // Роза ветров в светлом квадрате на оси бульвара.
 c.save()
 c.translate(-239,-93.5)
 rect(-2.7,-2.7,5.4,5.4,'#dfc5ad')
 for(let i=0;i<8;i++){
  const radius=i%2?1.62:2.45
  for(const s of [-1,1]){
   c.beginPath()
   c.moveTo(0,0);c.lineTo(s*.39,.86);c.lineTo(0,radius)
   c.fillStyle=s<0?'#9a7770':'#c09a89';c.fill()
  }
  c.rotate(PI/4)
 }
 c.beginPath();c.arc(0,0,.39,0,2*PI);c.fillStyle=cream;c.fill()
 c.restore()
 for(const [x,z] of [[-243,-88],[-242,-90],[-242,-99]]){
  c.beginPath();c.arc(x,z,.34,0,2*PI);c.fillStyle='#766661';c.fill()
  c.strokeStyle='#a69184';c.lineWidth=.05;c.stroke()
 }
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
