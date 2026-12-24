// Metres along Pobedy and across it. The shop fronts face east.
const angle=-1.317,pi=Math.PI
const ivory='#eee5d1',steel='#636867',pine='#345043',glass='#495b60'
export function paintStop(c){
 c.save()
 c.translate(-36,-1687)
 c.rotate(angle)
 c.fillStyle='#c6bba6'
 c.fillRect(-8.6,-17.4,46,11)
 c.fillRect(-8.5,-26,36,9)
 c.fillRect(36,-12.5,50,3.4)
 c.fillStyle='#918e86'
 c.fillRect(37,-9.1,48,2.7)
 c.fillStyle='#c6bba3'
 c.fillRect(-22,9.8,130,3)
 c.fillStyle='#b4a78e'
 for(let u=-8;u<37;u+=2)c.fillRect(u,-16,.06,9.6)
 for(let w=-16;w< -6.5;w+=2)c.fillRect(-8,w,45,.065)
 // Yellow bus-stop marking, set inside the western curb.
 c.beginPath()
 c.moveTo(-1,-6.03)
 for(let i=0;i<18;i++)c.lineTo(.8+1.8*i,i%2?-6.03:-4.52)
 c.strokeStyle='#edc351'
 c.lineWidth=.17
 c.stroke()
 c.fillStyle='#608268'
 c.fillRect(-34,-54,16,28)
 c.strokeStyle='#efead9'
 c.lineWidth=.11
 c.strokeRect(-33.5,-53.5,15,27)
 c.beginPath()
 c.arc(-26,-40,1.8,0,2*pi)
 c.stroke()
 c.fillRect(-33.5,-40,15,.11)
 for(const w of [-53.5,-32.3])c.strokeRect(-28.45,w,4.9,5.8)
 c.restore()
}

function pavilion(p){
 // Glazed end bays wrap around the rounded corners under a ribbed fascia.
 const bronze='#947852',sill='#c8a26e'
 p.box(0,1.22,-.2,18.1,4.32,8.1,glass)
 p.box(0,3.96,0,18.3,1.28,10.71,ivory)
 p.box(0,4.63,0,18.36,.12,10.78,steel)
 for(const side of [-1,1]){
  const cap=p.frame(9*side,0,0,side===1?-pi/2:pi/2)
  cap.cyl(0,1.19,0,8.4,4.28,glass)
  cap.cyl(0,3.97,0,10.68,1.26,ivory)
  cap.cyl(0,4.618,0,10.74,.12,steel)
  for(let i=-5;i<=5;i++){
   const f=cap.frame(0,0,0,i*pi/11)
   f.box(0,1.57,4.21,1.22,3.54,.095,i%3?'#425760':'#526362')
   f.box(0,.18,4.28,1.21,1.04,.07,sill)
   f.box(-.59,1.46,4.29,.079,3.79,.09,ivory)
   for(const y of [.7,2.42,3.27])f.box(0,y,4.29,1.26,.073,.08,ivory)
   f.box(0,3.96,5.31,1.54,1.25,.13,ivory)
   for(const k of [-.6,0,.6])f.box(k,3.97,5.39,.029,1.22,.026,'#c7c2af')
  }
 }
 for(let i=-7;i<=7;i++){
  const f=p.frame(i*1.2,0,4.17)
  const door=i===-5||i===2
  f.box(0,1.51,0,1.19,3.59,.11,i%2?'#34474e':'#44585b')
  f.box(-.59,1.41,.11,.082,3.83,.14,ivory)
  f.box(0,2.43,.12,1.23,.08,.11,ivory)
  if(door){
   f.box(.38,1.34,.22,.055,.56,.061,bronze)
   f.box(0,.12,.37,1.43,.42,.81,bronze)
  }else f.box(0,.07,.08,1.2,1.1,.08,sill)
  for(const k of [-.42,0,.42])f.box(k,3.96,1.2,.021,1.22,.03,'#c3bca5')
 }
 p.box(0,3.36,5.3,18.3,.1,.19,bronze)
 p.box(0,4.62,5.34,18.3,.085,.18,ivory)
 p.sign(-4.9,3.97,5.42,5.47,1.13,'ЦВЕТЫ',ivory,'#3b3330',true)
 p.sign(5.27,3.97,5.42,3.96,.93,'ART GIROS','#6b3023',ivory,true)
 const flower=p.frame(-8.55,4.58,5.56)
 flower.part('cyl',0,0,0,1.53,.25,1.53,ivory,0,0,0,pi/2)
 for(let i=0;i<8;i++)flower.part('orb',.22*Math.cos(i*pi/4),.22*Math.sin(i*pi/4),.15,.43,.4,.11,i%2?'#c55271':'#e58693')
 flower.part('orb',0,0,.23,.39,.39,.12,'#b23f65')
 const cafe=p.frame(9.25,3.86,5.35,-.36)
 cafe.sign(0,0,.36,2.18,.61,'КОФЕ','#402921',ivory,true)
 p.box(6.68,1.16,4.64,4.05,.13,.85,bronze)
 for(const x of [5.03,8.34])p.rod(x,.48,4.25,x,1.09,4.98,.066,steel)
 for(const x of [-2.71,.02]){
  const seat=p.frame(x,0,5)
  for(const k of [-.92,.92])seat.box(k,.18,0,.12,.74,.52,steel)
  for(let j=0;j<4;j++){
   seat.box(0,.56,-.2+j*.13,2.38,.084,.109,pine)
   seat.box(0,.72+j*.126,-.28,2.38,.097,.068,pine)
  }
 }
}
export function pobedy37(art,height){
 const base=art.place(-36,0,-1687,angle)
 function at(u,w,turn=0){
  const [x,,z]=base.world(u,0,w)
  return art.place(x,height(x,z),z,angle+turn)
 }
 art.level('public',880)
 art.identify('Цветочный павильон · проспект Победы, 37/1')
 pavilion(at(13.4,-20.8))
 art.identify(null)
 art.level('public',430)
 const pole=at(31.4,-7.27,-pi/2)
 pole.cyl(0,1.59,0,.07,3.38,steel)
 pole.box(0,2.96,0,.79,1.11,.074,'#2874a8')
 for(const face of [pole,pole.frame(0,0,0,pi)]){
  face.box(0,3.12,.048,.65,.64,.033,ivory)
  face.box(0,3.13,.083,.53,.22,.037,'#24323b')
  for(let k=-1;k<=1;k++)face.box(k*.15,3.16,.11,.124,.071,.025,ivory)
  for(const k of [-1,1])face.part('cyl',k*.157,3,.097,.087,.044,.087,steel,0,0,0,pi/2)
 }
 const info=at(1,-7.54)
 for(const x of [-.41,.41])info.cyl(x,1.19,0,.064,2.48,pine)
 info.box(0,1.34,0,.85,1.84,.078,pine)
 info.box(0,1.28,.05,.72,1.23,.041,ivory)
 for(let j=0;j<8;j++)info.box(0,1.71-j*.11,.078,.59,.025,.018,steel)
 info.sign(0,2.08,.078,.72,.29,'А',ivory,'#246450',true)
 for(let i=0;i<4;i++){
  const bike=at(28.2+i*.63,-7.88,.96)
  for(const x of [-.48,.48])bike.part('cyl',x,.129,0,.25,.086,.25,'#282933',0,0,0,pi/2)
  bike.box(0,.17,0,1.01,.084,.18,steel)
  bike.rod(.48,.12,0,.27,1.21,0,.072,'#64428b')
  bike.box(.27,1.21,0,.061,.067,.52,'#35343b')
 }
 const access=at(-8,-12.7)
 access.cyl(0,1.37,0,.066,2.93,steel)
 for(const [z,r,col] of [[.06,.77,'#bd3025'],[.11,.65,'#fff']])access.part('cyl',0,2.66,z,r,.06,r,col,0,0,0,pi/2)
 const gate=at(-6.7,-42)
 gate.box(0,.49,0,.29,1.11,.33,steel)
 gate.box(0,2.43,0,.072,3.37,.072,ivory)
 for(let i=0;i<5;i++)gate.box(0,1.25+i*.6,.041,.075,.26,.018,'#b53529')
 // Netting and two backboards in the court west of the driveway.
 for(const side of [-1,1]){
  const hoop=at(-26,-40+side*12.8,side>0?pi:0)
  hoop.cyl(0,1.45,-.57,.13,3.36,pine)
  hoop.rod(0,2.54,-.57,0,3.58,0,.11,pine)
  hoop.box(0,3.49,0,1.82,1.07,.092,ivory)
  for(let j=0;j<12;j++){
   const a=j*pi/6,b=a+pi/6
   hoop.rod(.23*Math.sin(a),3.05,.31+.23*Math.cos(a),.23*Math.sin(b),3.05,.31+.23*Math.cos(b),.039,'#c6482a')
  }
  for(const [u,w,n,a] of [[-34,-40+side*14,4,0],[-26+side*8,-54,7,pi/2]]){
   for(let i=0;i<n;i++){
    const p=at(u+i*4*Math.cos(a),w+i*4*Math.sin(a),a)
    const [x,y,z]=p.world(4,0,0),rise=height(x,z)-y
    p.cyl(0,2.47,0,.09,5.29,pine)
    for(let j=0;j<=10;j++)p.rod(0,j*.5,0,4,j*.5+rise,0,j===10?.045:.019,pine)
    for(let j=1;j<8;j++)p.box(j*.5,2.5+rise*j/8,0,.019,5,.019,pine)
   }
  }
 }
 const sign=at(-16,-7.69,-pi/2)
 sign.cyl(0,1.6,0,.11,3.6,steel)
 for(const [z,r,col] of [[.09,.84,'#be3024'],[.15,.71,'#fff']])sign.part('cyl',0,2.77,z,r,.08,r,col,0,0,0,pi/2)
 sign.sign(0,2.77,.2,.52,.36,'40','#202124','#fff',true)
 for(let i=0;i<53;i++){
  const p=at(-20+i*2.4,6.94)
  const [x,y,z]=p.world(2.4,0,0),dy=height(x,z)-y
  p.box(0,.45,0,.091,1.22,.091,steel)
  for(const h of [.14,.87,1])p.rod(0,h,0,2.4,h+dy,0,.044,steel)
  for(const h of [.14,.87])p.rod(0,h,0,2.4,1.01-h+dy,0,.032,steel)
 }
 // The arched bandstand faces the music school lawn.
 const shell=at(29,-32,-pi/2)
 shell.box(0,-.25,0,10,1.2,5.6,'#a08266')
 for(let j=0;j<24;j++){
  const a=(j+.5)*pi/24
  shell.box(4.8*Math.cos(a),.37+4.8*Math.sin(a),0,.69,.19,5.4,'#aa6a3e',0,a+pi/2)
  shell.box(4.8*Math.cos(a),.37+4.8*Math.sin(a),2.73,.69,.25,.13,steel,0,a+pi/2)
  const h=4.8*Math.sqrt(1-((j-11.5)/12)**2)
  shell.box((j-11.5)*.4,.35+h/2,-2.61,.41,h,.11,'#cb9250')
 }
 art.level('trees',780)
 for(let j=0;j<8;j++){
  const p=at(33+j*4.75,-14.5)
  p.cyl(0,1.46,0,.18,3.4,'#6d5538')
  for(let k=0;k<3;k++)p.part('hedge',0,1.12+k,0,1.59-.29*k,2.36,1.53-.29*k,k%2?'#395735':'#426331')
 }
 for(const u of [69,74,81]){
  const p=at(u,-17.4)
  p.cyl(0,3.57,0,.36,7.69,'#e6e3d8')
  for(let k=0;k<13;k++)p.cyl(0,.39+k*.5,0,.371,.074,'#48433a')
  for(let j=0;j<11;j++){
   const x=Math.sin(j*2.4)*2.52,z=Math.cos(j*2.4)*2.52
   p.rod(0,3.2,0,x,7+j%3,z,.12,'#999489')
   p.part('hedge',x,6.8+j%3,z,3.12,5.89,3.19,j%2?'#59753b':'#749144')
  }
 }
 for(let i=0;i<40;i++){
  const p=at(-20+i*3.2,14.55)
  p.part('hedge',0,.74,0,4.75,2.1,3.07,i%3?'#4d7034':'#406331')
  if(i%3)continue
  p.cyl(0,3.15,4.7,.49,6.87,'#624e39')
  for(let j=0;j<6;j++){
   const a=j*pi/3
   p.part('hedge',2.52*Math.cos(a),6.42+j%3,4.7+2.52*Math.sin(a),6.88,7.59,6.36,j%2?'#476734':'#597937')
  }
 }
}
