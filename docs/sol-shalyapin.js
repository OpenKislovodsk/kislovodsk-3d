// Кисловодск, ул. Александра Солженицына. Положение световых проёмов и
// декоративных деталей сверено по фотографиям. Размеры деталей оценочные.
const {PI,atan2,hypot,round}=Math
const stone='#d1bfa7',glass='#3e5158',wood='#603922',zinc='#88999d'
const brick='#c68054',cream='#f1e7cf',terra='#ad5333',iron='#373432'

function sash(p,x,y,w,h,trim,arched=false){
 p.box(x,y,.08,w+.32,h+.26,.2,trim)
 p.box(x,y,.2,w,h,.13,glass,0,0,1)
 if(arched){
  p.part('orb',x,y+h/2,.08,w+.32,w+.32,.21,trim)
  p.part('orb',x,y+h/2,.22,w,w,.15,glass)
 }
 p.box(x,y,.31,.065,h+(arched?w:0),.09,trim)
 p.box(x,y+h*.22,.33,w,.087,.09,trim)
 p.box(x,y-h*.5-.09,.22,w+.44,.14,.48,trim)
}
function gable(p,w,z,y,rise,roof,trim){
 for(const s of [-1,1]){
  const angle=Math.atan2(rise,w/2)
  p.box(s*w/4,y+rise/2,0,hypot(w/2,rise)+.3,.13,z,roof,0,-s*angle)
  for(const a of [-1,1])p.rod(0,y+rise,a*z/2,s*w/2,y,a*z/2,.15,trim)
 }
}
function railing(p,w,y,depth,color){
 p.box(0,y,depth/2,w,.23,depth,cream)
 p.box(0,y+1,depth,w,.1,.12,color)
 const n=round(w/.24)
 for(let i=0;i<=n;i++){
  const x=w*(i/n-.5)
  p.box(x,y+.55,depth,.044,.9,.055,color)
  if(i%3===0)p.rod(x,y+.35,depth,x+.42,y+.89,depth,.05,color)
 }
 for(const s of [-1,1])p.box(s*w/2,y+.58,depth/2,.1,.91,depth,color)
}
function carved(p,w,y,d){
 p.box(0,y,d/2,w,.22,d,zinc)
 p.box(0,y-.16,d/2,w,.09,d,wood)
 p.box(0,y+.32,d,w,.38,.14,wood)
 p.box(0,y+1.13,d,w,.16,.19,wood)
 const n=round(w/.32)
 for(let i=0;i<n;i++){
  const x=w*((i+.5)/n-.5)
  p.box(x,y+.83,d,.13,.56,.12,wood)
  p.box(x,y+.83,d,.22,.22,.13,wood,0,PI/4)
  p.box(x,y-.31,d,.16,.22,.14,wood,0,PI/4)
 }
 for(const s of [-1,1]){
  p.rod(s*w*.42,y-1.18,0,s*w*.42,y-.24,d*.83,.21,wood)
  p.box(s*w/2,y+.62,d/2,.14,1,d,wood)
 }
}
function paved(p,height,x,z,w,d,col){
 const [u,,v]=p.world(x,0,z)
 const y=height(u,v)-p.world(0,0,0)[1]
 const g=p.frame(x,y,z)
 g.box(0,.015,0,w,.12,d,col)
 return g
}

// Дом Гориных, улица А. Солженицына, 3. Входной объём и башня под шпилем.
// https://www.goslitmuz.ru/museums/informatsionno-kulturnyy-tsentr-muzey-a-i-solzhenitsyna-v-kislovodske/
function museum(art,height,row){
 const p=art.place(336,height(336,-117.5),-117.5,atan2(-13,11))
 const dark='#492d23',timber='#774731'
 p.box(0,1.81,-2.4,16.6,6.25,11.6,brick)
 p.box(0,6.83,-2.4,16.6,3.82,11.6,timber)
 p.box(4.35,3.73,5.71,6.3,10.1,4.62,brick)
 p.box(4.35,10.52,5.71,6.1,3.62,4.6,dark)
 p.part('mansard',0,9.76,-2.4,17.46,2.4,12.42,zinc)
 p.part('mansard',4.35,14.41,5.71,6.94,4.34,5.5,zinc)
 p.part('pyr',4.35,17.1,5.71,4.84,1.43,3.83,zinc)
 p.cyl(4.35,18.68,5.71,.09,2.47,iron)
 for(let i=0;i<4;i++){
  const side=p.frame(0,0,-2.4,i*PI/2)
  const width=i%2?11.6:16.6
  const q=side.frame(0,0,i%2?8.3:5.8)
  q.box(0,.15,0,width,1.03,.24,stone)
  q.box(0,4.86,.08,width+.15,.15,.34,zinc)
  q.box(0,8.71,.07,width+.34,.24,.48,dark)
  const n=i%2?4:6
  for(let j=0;j<n;j++){
   const x=(j+.5)*width/n-width/2
   if(!i&&x>0)continue
   sash(q,x,2.68,1.28,2.22,wood)
   sash(q,x,6.96,1.48,2.4,wood)
   q.box(x,4.34,.13,1.9,.18,.25,'#a15d3a')
  }
  for(let j=0;j<12;j++)q.box(0,5.14+j*.28,.086,width,.055,.12,wood)
  for(const s of [-1,1])q.cyl(s*(width/2-.17),4.48,.25,.14,8.92,zinc)
  if(i===3){
   carved(q,5.4,4.67,1.52)
   for(const s of [-1,1])q.box(s*2.54,6.81,1.48,.21,4.18,.23,wood)
   gable(q.frame(0,0,.76),6.38,2.3,8.82,1.25,zinc,wood)
  }
  const t=p.frame(4.35,0,5.71,i*PI/2).frame(0,0,i%2?3.15:2.31)
  if(i!==2){
   t.box(0,.18,0,i%2?4.62:6.3,1.03,.2,stone)
   t.box(0,4.92,.12,i%2?4.72:6.4,.16,.31,zinc)
   if(i)sash(t,0,2.57,1.34,2.12,wood)
   sash(t,0,6.41,1.98,1.91,dark,true)
   carved(t,3.69,8.82,1.27)
   sash(t,0,10.68,1.36,1.82,dark)
   gable(t.frame(0,0,.16),3.26,1.21,11.84,1.37,zinc,dark)
   t.cyl(0,13.76,.66,.074,1.18,iron)
  }
  for(const s of [-1,1])for(let j=0;j<16;j++)
   t.box(s*(i%2?2.05:2.93),.89+j*.48,.11,.52,.41,.22,'#b8744c')
 }
 const entry=p.frame(4.35,0,8.02)
 entry.box(0,1.78,1.38,3.84,3.51,2.74,dark)
 entry.box(0,1.68,2.79,2.15,2.82,.17,wood)
 entry.box(0,1.68,2.92,.07,2.78,.09,dark)
 for(const s of [-1,1]){
  entry.box(s*1.66,2.12,2.77,.24,3.31,.26,timber)
  const side=entry.frame(s*1.93,0,1.34,s*PI/2)
  side.box(0,2,.11,2.02,2.13,.21,glass)
  for(let k=-2;k<=2;k++){
   side.rod(-1,1.7+k*.34,.24,1,2.3+k*.34,.24,.06,wood)
   side.rod(1,1.7+k*.34,.24,-1,2.3+k*.34,.24,.06,wood)
  }
 }
 gable(entry.frame(0,0,1.36),4.76,3.23,3.59,.94,zinc,wood)
 const [ex,,ez]=entry.world(0,0,4.2)
 const foot=height(ex,ez)-p.world(0,0,0)[1]
 for(let i=0;i<4;i++){
  const y=foot+.16*(4-i)
  entry.box(0,(y+foot)/2,2.93+i*.31,4.61,y-foot,.33,stone)
 }
 entry.box(0,foot+.14,1.37,3.92,.55,2.76,stone)
 p.sign(-4.6,1.53,3.62,2.28,.63,'Музей А. И. Солженицына',cream,'#564639',true)
 const yard=paved(p,height,-2,6.37,6.4,5.12,'#bcae93')
 yard.box(0,.12,0,4.64,.21,3.48,stone)
 yard.box(0,.23,0,4.35,.06,3.21,'#766044')
 for(const s of [-1,1])yard.box(s*2.05,.35,0,.23,.22,3.23,stone)
 for(const [x,w] of [[-3.4,12],[9.05,3.5]]){
  const fence=paved(p,height,x,13.64,w,.29,stone)
  fence.box(0,.19,0,w,.37,.3,stone)
  fence.box(0,1.52,0,w,.06,.06,iron)
  for(let j=0;j<=round(w/.2);j++){
   const u=j*.2-w/2
   fence.box(u,.94,0,.045,1.17,.05,iron)
   if(j%9===0)fence.box(u,1,0,.125,1.79,.13,iron)
  }
 }
 row[1]=19.9
 row[2]=2
 row[3]='model'
}

// Пансионат, дом 4. Низкий красный цоколь, две открытые стороны с балконами,
// сплошное остекление над входом во двор и круглый цветник перед фасадом.
// https://zabota.travel/russia/kavminvody/kislovodsk/pansionat-shalyapin
// https://www.kurort26.ru/sanatorium/kislovodsk/shaljapin/gallery/
function hotel(art,height,row){
 const p=art.place(422.5,height(422.5,-143.5),-143.5,atan2(7,11))
 const roof='#514641',base='#843e29'
 p.box(0,3.82,-9,13.04,11.55,18,cream)
 p.box(.97,3.82,-19.96,11.09,11.55,3.94,cream)
 p.part('mansard',0,10.51,-10.8,14.04,2.2,22.9,roof)
 p.box(-3.22,10.43,-3.65,4.91,3.31,4.91,cream)
 p.part('mansard',-3.22,12.91,-3.65,6.13,2.18,6.13,roof)
 p.part('spire',-3.22,14.25,-3.65,1.31,1.36,1.31,roof)
 p.cyl(-3.22,15.16,-3.65,.07,1.73,iron)
 for(const [x,z,a,w,front] of [[0,0,0,13,true],[6.52,-11,PI/2,22,false],[1,-22,PI,11,false],[-6.52,-9,-PI/2,18,false]]){
  const q=p.frame(x,0,z,a)
  q.box(0,.37,.09,w,4.67,.27,base)
  for(const y of [2.38,3.5,5.24,5.77,7.58,9.28])
   q.box(0,y,.08,w+.12,y===5.77?.34:.17,.19,terra)
  q.box(0,9.63,.14,w+.58,.29,.7,roof)
  const n=front?5:round(w/3.36),pitch=w/n
  for(let i=0;i<n;i++){
   const x=(i+.5)*pitch-w/2
   const door=front&&i===1
   if(door){
    q.box(x,1.69,.12,1.47,3.41,.2,iron)
    q.box(x,2.85,.25,1.3,.83,.11,glass)
    q.box(x,1.36,.25,.08,2.47,.16,wood)
    q.sign(x+.91,1.98,.23,.32,.36,'4',iron,cream)
    for(let k=0;k<3;k++)q.box(x,.07*(3-k),.44+k*.29,2.1,.14*(3-k),.31,stone)
   }else sash(q,x,1.28,1.15,1.39,base)
   for(const y of [3.98,7.41]){
    if(front&&i>1){
     q.box(x,y,.23,pitch-.12,2.96,.45,glass)
     q.box(x,y+.76,.48,pitch-.13,.07,.08,cream)
     q.box(x,y,.48,.06,2.94,.08,cream)
     q.box(x-pitch/2,y,.25,.14,3.15,.53,cream)
     q.box(x,y-1.44,.5,pitch,.09,.08,cream)
     for(let j=-5;j<=5;j++)q.box(x+j*.19,y-1.16,.52,.034,.5,.056,cream)
     for(const s of [-1,1])q.rod(x,y-.74,.53,x+s*1.12,y-1.1,.53,.047,cream)
    }else{
     if(door&&y<5)continue
     sash(q,x,y,1.17,1.84,wood,y>5)
     q.box(x,y+1.2,.13,1.61,.19,.29,terra)
     q.box(x,y+1.45,.16,.23,.43,.28,terra)
     if(!front&&i%2===0)railing(q.frame(x,0,0),2.28,y-1.12,1.13,iron)
    }
   }
  }
  for(const s of [-1,1]){
   q.box(s*(w/2-.22),5.99,.14,.45,7.08,.29,cream)
   q.cyl(s*(w/2-.23),4.21,.34,.11,9.1,iron)
  }
 }
 for(const s of [-1,1]){
  const pane=p.frame(-3.22,0,-3.65,s*PI/2)
  sash(pane.frame(0,0,2.46),0,11.16,1.45,1.38,wood)
 }
 railing(p.frame(-3.22,0,-1.19),4.69,9.61,1.56,iron)
 p.sign(2.78,10.49,.48,7.64,1.24,'ШАЛЯПИНЪ','#744343',cream,true)
 for(let x=-8;x<=8;x+=4){
  for(let z=2;z<=18;z+=4)paved(p,height,x,z,4,4,'#d7cec0')
 }
 const flower=paved(p,height,2.46,11.33,5.27,5.25,'#d7cec0')
 flower.cyl(0,.19,0,5.05,.37,stone)
 flower.cyl(0,.38,0,4.7,.09,'#455e2f')
 for(let i=0;i<16;i++){
  const q=flower.frame(0,0,0,i*PI/8)
  q.part('hedge',0,.51,1.6,.86,.36,1.29,i%4<2?'#be4337':'#e7dca5')
  q.rod(0,.5,0,.13,1.43,.56,.067,'#324729')
 }
 flower.part('orb',0,1.55,0,.36,.78,.35,cream)
 for(const [x,z,a] of [[-6.1,9,PI/2],[3.8,16.6,PI],[6.97,6.91,-PI/2]]){
  const bench=paved(p,height,x,z,2,.99,'#d7cec0').frame(0,0,0,a)
  for(const s of [-1,1])bench.box(s*.79,.25,0,.09,.5,.55,iron)
  for(let k=0;k<4;k++){
   bench.box(0,.51,.16-k*.11,2.03,.06,.094,wood)
   bench.box(0,.66+k*.13,-.25,2.03,.09,.065,wood)
  }
  bench.seat(0,.55,0)
 }
 for(const [x,z] of [[-8.8,4.6],[-7.7,16.1],[8.51,12.66]]){
  const lamp=paved(p,height,x,z,.4,.4,stone)
  lamp.cyl(0,1.36,0,.1,2.75,iron)
  lamp.part('orb',0,2.95,0,.5,.52,.5,cream,0,0,2)
 }
 for(const [x,z] of [[-9,2.46],[-8.78,12],[9.12,17]]){
  const g=paved(p,height,x,z,2.74,2.6,'#7d8055')
  g.cyl(0,1.16,0,.27,2.34,wood)
  for(let k=0;k<4;k++)g.part('spire',0,3.88+k*1.47,0,4.12-k*.77,4.25,4.12-k*.77,'#315949')
 }
 row[1]=16
 row[2]=3
 row[3]='model'
}
export function solShalyapin(art,id,row,height){
 art.level(id===1694?'public':'hotel',1250)
 art.identify(row[4])
 if(id===1694)museum(art,height,row)
 else if(id===1797)hotel(art,height,row)
}
