// Three wings, stepped terraces and the gallery along the inner court.
// Ground plan: city.b 2260. The storeys and details follow the photographs
// in https://raduga-kurort.ru/foto/ . The hill rises toward the north.
const {cos,sin,PI,atan2,hypot,ceil}=Math
const ivory='#fff6e6',peach='#d69673',cream='#f0d6ac',sand='#bc9873'
const glass='#476579',wood='#774033',stone='#8a7867',iron='#54453c'
const copper='#8c5543',roof='#796054',gold='#dea037'

// Generated gardens must leave the roofs, the court and the gallery free.
export function radugaClear(x,z){
 const u=(x-265)*cos(.225)+(z+716)*sin(.225)
 const v=(z+716)*cos(.225)-(x-265)*sin(.225)
 return (u>-31&&u<26&&v>-37&&v<37)||(u>=26&&u<74&&v>-29&&v< -9)
}

function window(f,width,height,lit){
 f.box(0,0,.04,width,height,.13,ivory)
 f.box(0,0,.128,width-.12,height-.12,.07,glass,0,0,lit?1:0)
 for(const x of [-width/6,width/6])f.box(x,0,.18,.055,height,.05,ivory)
 f.box(0,height*.21,.18,width,.06,.05,ivory)
 f.box(0,-height*.5,.17,width+.13,.09,.27,ivory)
}

function railing(f,width,z,h=.92){
 for(const y of [.12,h])f.box(0,y,z,width,.06,.07,iron)
 const n=ceil(width/.25)
 for(let i=0;i<=n;i++)f.box((i/n-.5)*width,h*.5,z,.036,h,.045,iron)
}

function wing(o,w,d,h,color){
 o.box(0,h*.5-2.5,0,w,h+5,d,color)
 o.box(0,.4,0,w+.2,.9,d+.21,sand)
 o.box(0,h,0,w+.42,.37,d+.56,ivory)
 o.box(0,h+.25,0,w+.72,.17,d+.76,roof)
 for(const side of [-1,1]){
  const f=o.frame(0,h+.4,side*d/2,side===1?0:PI)
  f.box(0,.58,0,w+.28,.063,.053,iron)
  for(let i=0;i<=ceil(w/2);i++)f.box((i/ceil(w/2)-.5)*w,.3,0,.055,.61,.05,iron)
 }
}

function entrance(p){
 // Entrance canopy, stone piers and the clock above the eastern balconies.
 const f=p.frame(1,0,28.12)
 f.box(0,5.55,.12,11.35,11.3,.27,cream)
 for(const k of [-1,1]){
  for(let j=0;j<2;j++){
   const o=f.frame(k*(2.02+j*3.04),0,0)
   o.box(0,1.82,3.28,.8,3.64,.8,'#705951')
   for(const h of [.17,3.49])o.box(0,h,3.28,.91,.28,.91,ivory)
   o.box(0,2.14,3.72,.09,.63,.09,'#46342f')
   o.part('orb',0,2.19,3.78,.16,.42,.16,'#fff2c7',0,0,1)
  }
  const planter=f.frame(k*3.47,0,2.81)
  planter.box(0,.31,0,.95,.62,.93,sand)
  planter.part('hedge',0,1.18,0,.73,1.63,.8,'#71923c')
 }
 f.box(0,3.64,1.85,12.9,.59,4.45,cream)
 for(const h of [3.37,3.94])f.box(0,h,1.85,13.19,.16,4.58,ivory)
 f.box(0,1.6,.31,9.94,3.1,.33,'#73492a')
 for(let i=-3;i<=3;i++)f.box(i*1.34,1.6,.49,1.21,2.8,.09,glass,0,0,1)
 for(let i=-2;i<3;i++)f.box(i*.53,1.44,.55,.073,2.84,.1,wood)
 f.box(0,1.64,.57,2.55,.11,.09,wood)
 for(let i=0;i<6;i++)for(const y of [5.58,9.48]){
  const q=f.frame((i-2.5)*1.74,y,.19)
  window(q,1.51,2.78,true)
  q.box(-.85,0,.25,.26,3,.2,ivory)
 }
 f.box(0,7.39,.49,11.53,.28,.82,ivory)
 f.sign(-.65,7.89,.97,7.46,1.41,'Радуга','#44448c','#f7e0ae')
 for(let j=0;j<3;j++)f.rod(-3.8+j*.21,7.23+j*.07,.95,4.94,7.8+j*.14,.95,.09,j===1?'#484691':gold)
 f.sign(0,11.15,.52,10.02,.78,'С А Н А Т О Р И Й','#394076',ivory)
 const dial=f.frame(13,8.43,.34)
 dial.box(0,0,0,2.19,2.14,.51,gold)
 dial.box(0,0,.32,1.77,1.77,.21,ivory)
 for(let i=0;i<12;i++)dial.box(.71*cos(i*PI/6),.71*sin(i*PI/6),.49,.063,.06,.1,iron)
 dial.rod(0,0,.53,-.34,.42,.53,.06,iron)
 dial.rod(0,0,.53,.36,.2,.53,.06,iron)
}

function residence(p){
 // The central bay of the uphill lodging wing has six storeys; the
 // stepped wings keep their own eave levels and broad white loggias.
 for(const [a,b,d,depth,floors] of [[-30,-12,-19,16,4],[-12,10,-19,14,6],[10,19,-19,12,4]]){
  const w=b-a,h=floors*3.06,o=p.frame((a+b)/2,0,d)
  wing(o,w,depth,h,peach)
  const n=Math.round(w/3.6),pitch=w/n
  for(let i=0;i<n;i++){
   const x=(i+.5)*pitch-w/2
   for(let j=0;j<floors;j++){
    const y=j*3.06
    window(o.frame(x,y+1.61,-depth/2,PI),pitch*.67,2.08,(i+2*j)%4===0)
    const q=o.frame(x,y,depth/2)
    window(q.frame(0,1.58,0),pitch*.73,2.41,(i+j)%3===1)
    if(!j||j===floors-1&&floors===6)continue
    const wide=floors===6&&j>1?1.02:1.52
    q.box(0,.05,wide*.5,pitch+.03,.2,wide+.13,ivory)
    if(floors===6){
     railing(q,pitch,wide)
     if(j>1)for(const side of [-1,1])q.box(side*pitch*.29,.24,wide,.19,.42,.31,sand)
    }else{
     q.box(0,.53,wide,pitch,.74,.15,ivory)
     q.box(0,.96,wide,pitch,.09,.19,iron)
     q.box(pitch/2,1.43,wide/2,.17,2.85,wide,cream)
    }
   }
  }
 }
}

function gallery(p){
 // The upper gallery spans a passage at ground level. Pairs of columns
 // support the overhang, with an open space between the two rows.
 const f=p.frame(14.7,0,-7)
 const length=17,width=8.7
 f.box(0,4.62,0,width,.36,length,ivory)
 f.box(0,8.59,0,width+.4,.22,length+.49,roof)
 for(let i=0;i<13;i++)f.box(0,4.33,-length/2+i*length/12,width,.32,.24,ivory)
 for(const side of [-1,1]){
  const q=f.frame(side*width/2,0,0,-side*PI/2)
  for(let i=0;i<6;i++){
   const x=(i-2.5)*length/6
   q.box(x,6.57,0,length/6+.02,3.63,.24,'#d99b4c')
   q.box(x,6.55,.18,2.28,2.72,.09,'#6e5743',0,0,i%3===0?1:0)
   q.box(x,6.55,.23,.09,2.73,.07,wood)
   q.box(x,7.18,.23,2.28,.08,.08,wood)
   q.box(x,8.36,.56,2.86,.15,1.21,copper)
  }
  railing(q.frame(0,4.78,0),length,.66)
  for(const z of [-5.8,0,5.8])for(const d of [-.41,.41]){
   const c=q.frame(z+d,0,-.91)
   c.cyl(0,2.13,0,.59,4.26,ivory)
   c.cyl(0,.54,0,.69,1.1,sand)
   c.cyl(0,4.22,0,.81,.29,cream)
   c.box(0,4.39,0,.85,.11,.87,ivory)
  }
 }
}

function terrace(p,height){
 // Court with the square stone fountain, small chairs and trimmed trees.
 const [x,,z]=p.world(-4,0,-1)
 const water=p.frame(-4,height(x,z)-p.world(0,0,0)[1]+.17,-1)
 water.box(0,.21,0,5.56,.42,5.56,stone)
 water.box(0,.43,0,5.22,.06,5.22,'#4e9da7')
 for(const k of [-1,1]){
  water.box(k*2.65,.69,0,.29,.57,5.57,sand)
  water.box(0,.69,k*2.65,5.57,.57,.29,sand)
  for(const j of [-1,1])water.cyl(k*2.49,.68,j*2.49,1.2,.61,stone)
 }
 for(let i=0;i<9;i++){
  const a=i*PI/4,r=i===8?0:1.38,y=i===8?3.4:1.19+.29*(i%2)
  const u=cos(a)*r,v=sin(a)*r
  water.cyl(u,.51,v,.17,.18,iron)
  water.cyl(u,.59+y/2,v,.055,y,'#cae7ea')
  water.part('orb',u,.55+y,v,.13,.16,.15,'#d5ece9')
 }
 for(const [u,v] of [[-14,-6],[-14,1],[-13,6],[-13,11],[2,-7],[6,-7],[7,10],[-8,13]]){
  const [x,,z]=p.world(u,0,v)
  const f=p.frame(u,height(x,z)-p.world(0,0,0)[1],v)
  f.cyl(0,.97,0,.18,1.95,wood)
  f.part('hedge',0,3.12,0,1.91,5.49,2.11,'#48683b')
  f.part('hedge',0,3.55,0,1.44,4.66,1.77,'#678539')
  f.box(0,.15,0,2.02,.34,1.96,'#61763c')
 }
}

export function raduga(art,height,name='Радуга'){
 art.level('spa',1600)
 art.identify(name)
 const p=art.place(265,height(265,-716),-716,.225)
 const hall=p.frame(5,0,15)
 wing(hall,30,26,11.25,cream)
 for(let i=0;i<3;i++)for(let j=0;j<8;j++){
  const x=(j-3.5)*3.7,y=1.88+i*3.54
  window(hall.frame(x,y,-13,PI),2.91,2.69,i%2)
  if(x<2.8)continue
  if(x>6.9&&x<17.7&&i<2)window(hall.frame(x,y,13),2.92,2.61,(i+j)%3===1)
 }
 for(const side of [-1,1])for(let i=0;i<3;i++){
  const f=hall.frame(side*15,1.88+3.54*i,0,-side*PI/2)
  for(let j=-3;j<=3;j++)window(f.frame(3.41*j,0,0),2.41,2.57,j%2)
 }
 for(const y of [3.64,7.18]){
  const q=hall.frame(10.15,y,13)
  q.box(0,0,1.17,9.6,.28,2.43,ivory)
  railing(q,9.6,2.18)
 }
 entrance(p)
 const step=p.frame(1,0,31.5)
 const [sx,sy,sz]=step.world(0,0,3)
 const drop=sy-height(sx,sz)
 for(let j=0;j<9;j++){
  const top=(1-j/9)*drop
  step.box(0,-drop+top/2,.32*j,11.28,top,.35,sand)
  step.box(0,-drop+top+.033,.32*j,11.28,.075,.34,ivory)
 }
 step.box(0,-.4,-1.71,11.28,.9,3.74,sand)
 residence(p)
 gallery(p)
 const club=p.frame(45,height(313,-726)-p.world(0,0,0)[1],-20)
 wing(club,54,12,8.81,'#e4ac83')
 for(let j=-6;j<=6;j++){
  const f=club.frame(j*4,6.38,6)
  window(f,3.37,2.96,j%2)
  window(f.frame(0,-3.98,0),2.24,2.68,j%3===0)
  window(club.frame(j*4,6.38,-6,PI),3.37,2.96,j%2)
 }
 const end=club.frame(15,0,5.91)
 for(let j=0;j<12;j++){
  const a=(j+.5)*PI/12-PI/2
  const q=end.frame(9*sin(a),0,9*cos(a),-a)
  q.box(0,4.23,0,2.44,9,.84,'#e5bd90')
  for(const y of [2.35,6.28])window(q.frame(0,y,.47),1.76,2.72,j%4===0)
 }
 end.cyl(0,8.83,0,18.36,.44,roof)
 for(let j=0;j<24;j++){
  const a=(j+.5)*PI/24-PI/2
  const q=end.frame(9*sin(a),0,9*cos(a),-a)
  q.box(0,9.33,0,1.22,.08,.15,iron)
  q.box(0,9.13,0,.065,.52,.089,iron)
 }
 const service=p.frame(22,1,-48)
 wing(service,8.9,19.1,11.24,'#cca184')
 for(let i=0;i<4;i++)for(const side of [-1,1]){
  const f=service.frame(side*4.49,1.58+2.73*i,0,-side*PI/2)
  for(let j=-2;j<=2;j++)window(f.frame(j*3.64,0,0),2.61,2.11,j%2)
 }
 const corridor=p.frame(15.8,3,-31)
 corridor.box(0,0,0,5.3,4.6,17.18,cream)
 for(const side of [-1,1]){
  const f=corridor.frame(side*2.65,0,0,-side*PI/2)
  for(let j=-2;j<=2;j++)window(f.frame(j*3.35,.37,0),2.81,2.49,j%3===0)
 }
 const west=p.frame(-21,0,5)
 wing(west,12,32,7.38,'#dfa681')
 for(let i=-4;i<=4;i++)for(const h of [1.81,5.14]){
  for(const side of [-1,1])window(west.frame(side*6,h,i*3.42,-side*PI/2),2.34,2.31,i%3===0)
 }
 terrace(p,height)
 // The fence runs along the street, with a recessed gate and kiosk.
 const along=p.frame(0,0,36.5)
 for(let j=-12;j<=12;j++){
  if(Math.abs(j)<=1||j===2)continue
  const x=j*2.46,[u,,v]=along.world(x,0,0),b=art.place(u,height(u,v),v,.225)
  b.box(0,.18,0,2.5,.43,.28,sand)
  b.box(0,.83,0,.29,1.76,.34,stone)
  b.box(0,1.65,0,.41,.19,.47,roof)
  railing(b.frame(1.16,.37,0),2.12,0,1.03)
 }
 // Stone court paths, linked to the gate and the sculpture garden.
 for(const [x,z,X,Z,width] of [[1,34.5,1,36.5,7.12],[1,36.5,3,43,6.2],[-9,-9,8,-9,3.65],[-13,-5,9,-5,3.2],
  [8,-9,8,9,3.75],[-8,-5,-8,1,3.36],[-12,-6,-12,22,3.91],[-15,23,-15,34,3.24]]){
  const n=ceil(hypot(X-x,Z-z)/1.16)
  for(let j=0;j<n;j++){
   const u=x+(X-x)*(j+.5)/n,v=z+(Z-z)*(j+.5)/n
   const [a,,b]=p.world(u,0,v)
   const f=art.place(a,height(a,b)+.06,b,.225+atan2(Z-z,X-x))
   f.box(0,-.027,0,hypot(X-x,Z-z)/n+.09,.14,width,j%2?'#d5b597':'#c5a98a')
   for(const k of [-1,1])f.box(0,.056,k*(width/2-.12),hypot(X-x,Z-z)/n+.06,.04,.12,ivory)
  }
 }
 for(const [x,z,h] of [[-13,32,9.2],[-9,32,11.7],[20,33,9.5],[25,31,9.9]]){
  const [u,,v]=p.world(x,0,z)
  const tree=art.place(u,height(u,v),v)
  tree.cyl(0,h*.33,0,.33,h*.72,'#614832')
  for(let j=0;j<6;j++)tree.part('spire',0,h*(.37+j*.104),0,h*(.5-.064*j),h*.35,h*(.46-.052*j),j%2?'#315b49':'#43664a')
 }
 for(const side of [-1,1]){
  const [x,,z]=along.world(1+side*4.2,0,0)
  const f=art.place(x,height(x,z),z,.225)
  f.box(0,.92,0,.68,1.84,.69,stone)
  f.box(0,1.91,0,.92,.18,.95,sand)
  f.part('orb',0,2.19,0,.49,.49,.49,ivory,0,0,1)
 }
 const [u,,v]=along.world(8.7,0,-2.58)
 const booth=art.place(u,height(u,v),v,.225)
 booth.box(0,1.36,0,3.02,2.77,2.73,cream)
 booth.part('mansard',0,3.01,0,3.77,.81,3.56,'#345a43')
 for(const side of [-1,1])window(booth.frame(0,1.81,side*1.37,side===1?0:PI),2.26,1.32,true)
 art.identify(null)
}
