// The hotel and its restaurant share the frontage on Kurortny Boulevard.
// The rear entrance is placed at the wax museum pin inside the hotel court.
const {PI,cos,sin}=Math
const white='#fdf3d9',cream='#e7c695',brick='#b14a32',glass='#3b4f59',iron='#493129'
const stone='#d4c6ae',slate='#858e92',gold='#d9a859'
export const narzanBuildings=new Set([1537,1538,4403])

export function prepareNarzanBlock(city,atlas,places){
 // Keep the original links, including the older names in search.
 const records=[
  ['spring','Народный источник',-269,48,'sight',32,1.55,.54,4,'Бювет Уличный бювет Нарзанов Нарзанъ'],
  ['s38','Музей восковых фигур',-308,43,'sight',42,1.85,.34,9,'Выставка Курортный бульвар 14А'],
  ['grandHotel','Гранд-Отель',-297,55,'hotel',74,1.36,.37,14,'Гранд Отель Курортный бульвар 14'],
  ['vesna','Ресторан «Весна»',-295,88,'food',55,1.28,.4,17,'Гранд-Отель Весна'],
  ['mim','Миндаль и мята',-294,-18,'food',52,1.42,.47,9,'Мим кафе МИМ Курортный бульвар 12'],
  ['narzanFour','Санаторий «Нарзан» · корпус № 4',-298,1,'spa',62,1.33,.47,9,'Курортный корпус санатория Нарзан'],
 ]
 for(const [code,n,x,z,k,r,a,p,top,alias] of records){
  const existing=atlas.keys.get(code)
  const pin=places.findIndex(([name])=>name===n||code==='vesna'&&name==='Весна'||code==='narzanFour'&&name.includes('Нарзан')&&name.includes('корпус №4'))
  const i=existing?.i??(pin>=0?pin:places.length)
  if(code==='vesna')for(const [j,[title,u,v]] of places.entries()){
   if(j!==i&&title==='Весна'&&Math.hypot(u-x,v-z)<20){
    atlas.hidden.add(j)
    atlas.aliasTo.set(j,i)
   }
  }
  const rec=existing??{code,i}
  Object.assign(rec,{n,x,z,k,r,a,p,top,alias})
  places[i]=[n,x,z,k]
  if(!existing){
   atlas.records.push(rec)
   atlas.index.set(i,rec)
   atlas.keys.set(code,rec)
   atlas.hidden.delete(i)
  }
 }
 const gallery=atlas.keys.get('p0')
 gallery.alias='Выставочный зал Нарзанной галереи Нарзанный источник'
 atlas.keys.get('r0').alias='Санаторий Нарзан Центральный корпус № 1 Курортный бульвар 19'
 city.b[1538][0]='hotel'
}

function spring(art,height){
 // Open side of the pavilion toward the square. The public water taps are
 // against the rear wall and the two short returns. No central column.
 const p=art.place(-266,height(-266,45.5),45.5,-PI/2)
 art.identify('Бювет «Народный источник»')
 art.level('public',1250)
 p.box(0,.075,-2.48,12.95,.23,5.04,'#6a6760')
 p.box(0,1.49,-4.82,13,3.25,.32,white)
 p.box(0,3.08,-2.45,13.15,.26,5.11,stone)
 p.box(0,3.25,-2.47,13.2,.09,5.15,slate)
 p.box(0,2.88,-.12,10.7,1.16,.46,stone)
 p.box(0,3.48,.06,10.7,.084,.5,'#b6bab5')
 for(const side of [-1,1]){
  const q=p.frame(side*5.9,0,-2.48)
  q.box(0,1.59,0,1.1,3.26,5.01,stone)
  q.box(0,1.67,2.28,1.26,3.74,.83,stone)
  q.box(0,3.94,2.28,1.04,.68,.79,stone)
  q.box(0,4.34,2.28,1.14,.11,.91,'#b4b2a6')
  q.box(0,.33,2.28,1.43,.69,1.01,'#b7aa98')
  for(let j=0;j<8;j++){
   const y=.34+j*.42
   q.box(0,y,2.7,1.26,.018,.016,'#b5a78e')
   q.box(side*.56,y,0,.022,.017,4.93,'#b5a78e')
  }
  const gate=p.frame(side*5.19,0,.07,-PI/2)
  for(let j=0;j<=10;j++){
   const x=j*.25,h=1.24+.62*(1-j/10)**2
   gate.box(x,h/2,0,.043,h,.046,iron)
   if(j%2===0)gate.part('spire',x,h+.12,0,.12,.25,.12,iron)
   if(j)gate.rod(x-.25,1.24+.62*(1-(j-1)/10)**2,0,x,h,0,.048,iron)
  }
  for(const y of [.19,.85])gate.box(1.25,y,0,2.5,.057,.057,iron)
 }
 p.sign(0,2.92,.123,3.48,.64,'НАРЗАНЪ',iron,stone,true)
 for(const z of [-3.05,-1.74])p.box(0,3.04,z,10.4,.05,.14,'#c9bdaa')
 art.level('public',520)
 function drinking(q,span,labels){
  q.box(0,1.21,0,span,2.5,.16,'#f0ece0')
  q.box(0,1.86,.1,span-.34,.95,.09,'#a7b8bb')
  for(const side of [-1,1])q.box(side*(span-.31)/2,1.84,.14,.074,.97,.089,'#906747')
  q.box(0,1.35,.16,span-.23,.085,.21,white)
  for(const y of [1.39,2.33])q.box(0,y,.15,span-.26,.061,.101,'#75563f')
  q.box(0,.64,.29,span-.46,.15,.49,'#454849')
  q.box(0,.72,.29,span-.58,.011,.37,'#242b2e')
  for(let i=0;i<labels.length;i++){
   const x=span*((i+.5)/labels.length-.5)
   q.sign(x,1.17,.121,Math.min(1.34,span/labels.length-.1),.21,labels[i],iron,'#f6e3b6',true)
   q.rod(x,1.01,.09,x,1.01,.37,.065,iron)
   q.rod(x,1.01,.37,x,.91,.37,.059,iron)
   q.box(x,1.079,.24,.16,.049,.07,gold)
   q.rod(x,.57,.34,x,.27,.09,.068,iron)
  }
 }
 drinking(p.frame(0,0,-4.59),7.3,['ОБЩИЙ','ОБЩИЙ','СУЛЬФАТНЫЙ','СУЛЬФАТНЫЙ'])
 for(const side of [-1,1]){
  drinking(p.frame(side*4.41,0,-2.43,side*PI/2),3.97,['ДОЛОМИТНЫЙ'])
  p.box(side*4.93,1.59,-2.43,.87,3.05,4.82,stone)
 }
 for(let j=0;j<10;j++)for(let i=0;i<22;i++){
  const x=i*.42-4.4,z=-.22-j*.42
  p.part('stone',x,.2,z,.32,.045,.3,(i+j)%3?'#d4cdbc':'#918778',i+j)
 }
 // Trimmed planting at the end of the terrace, outside the approach.
 art.level('trees',580)
 for(let i=0;i<14;i++){
  const q=p.frame(-5.85+i*.88,0,-5.48)
  q.part('hedge',0,.54,0,1.25,1.28,1.08,i%2?'#426c38':'#53773f')
  q.part('hedge',0,.86,0,1.03,.62,.96,'#416238')
 }
}

function window(q,w,h,arched=false){
 q.box(0,0,.07,w+.37,h+.27,.2,cream)
 q.box(0,0,.19,w+.11,h+.08,.13,white)
 q.box(0,0,.27,w,h,.09,glass,0,0,1)
 q.box(0,-h/2-.12,.21,w+.5,.16,.47,cream)
 if(arched){
  for(let j=0;j<10;j++){
   const a=PI*j/10,b=a+PI/10,r=w/2
   q.rod(r*cos(a),h/2+r*sin(a),.18,r*cos(b),h/2+r*sin(b),.18,.21,cream)
   const t=(a+b)/2
   q.box(0,h/2+r*sin(t),.25,w*Math.abs(cos(t)),.14,.09,glass,0,0,1)
  }
 }
 q.box(0,0,.32,.065,h,.06,white)
 q.box(0,h*.23,.32,w,.064,.062,white)
}

function grandHotel(art,height){
 // Photo: https://grand-minvody.ru/contacts/
 const datum=height(-288,55)
 const p=art.place(-288,datum,55.5,-PI/2)
 art.identify('Гранд-Отель')
 art.level('hotel',2400)
 p.box(0,4.62,-9,35,13.18,18,brick)
 p.part('mansard',0,12.18,-9,35.56,2.01,18.42,slate)
 for(const v of [3.83,4.24,7.16,7.68,10.98,11.2])p.box(0,v,-9,35.36,.18,18.49,cream)
 p.box(0,.32,-9,35.23,1.03,18.36,'#817c76')
 p.box(0,5.1,.25,6.55,13.93,.67,brick)
 const center=p.frame(0,0,.68)
 center.box(0,11.98,0,6.84,.28,.44,cream)
 center.box(0,12.74,0,6.8,.43,.46,cream)
 center.box(0,12.34,0,6.75,.15,.39,cream)
 for(const s of [-1,1]){
  center.box(2.94*s,6.52,0,.45,11.73,.35,cream)
  center.box(2.95*s,11.31,.12,.73,.29,.48,white)
  center.box(s*1.9,12.04,.24,1.36,.17,.16,white)
 }
 center.part('orb',0,12.7,.11,2.7,2.82,.39,cream)
 center.part('orb',0,12.68,.36,2.23,2.28,.19,brick)
 center.part('orb',0,12.65,.44,1.26,1.23,.16,white)
 for(let i=0;i<12;i++)center.box(.43*cos(i*PI/6),12.66+.43*sin(i*PI/6),.53,.09,.25,.08,gold,0,i*PI/6)
 art.level('hotel',860)
 for(const side of [-1,1]){
  for(let j=0;j<5;j++){
   const x=side*(4.65+2.86*j)
   for(const v of [2.03,5.68,9.22])window(p.frame(x,v,0),1.68,2.31)
   const pier=side*(3.33+j*2.86)
   p.box(pier,5.78,.18,.42,10.69,.35,cream)
   for(const v of [1.07,3.86,7.4,10.7])p.box(pier,v,.2,.69,.24,.42,white)
  }
  p.sign(side*10.3,12.28,.04,11.9,1.5,side===1?'ГРАНД-ОТЕЛЬ':'GRAND HOTEL',gold,'#4e453e')
 }
 for(const x of [-1.74,0,1.74]){
  window(center.frame(x,9.18,0),1.16,1.79,true)
  window(center.frame(x,5.54,0),1.17,1.76,true)
  window(center.frame(x,1.69,0),1.43,2.94,true)
 }
 const porch=p.frame(0,0,2.55)
 porch.box(0,3.72,0,14.64,.24,4.54,cream)
 porch.box(0,4.14,0,14.64,.78,4.54,brick)
 for(const v of [3.84,4.54])porch.box(0,v,0,14.7,.09,4.59,white)
 porch.sign(0,4.17,2.31,5.83,.57,'О Т Е Л Ь',white,brick)
 for(const x of [-6.78,-3.42,3.42,6.78]){
  const [px,,pz]=porch.world(x,0,1.76)
  const ground=height(px,pz)-datum
  porch.cyl(x,(3.68+ground)/2,1.76,.32,3.68-ground,white)
  porch.cyl(x,ground+.19,1.76,.5,.39,cream)
  porch.cyl(x,3.51,1.76,.49,.29,cream)
  porch.part('hedge',x,.48+ground,2.35,.77,.88,.62,'#547542')
 }
 for(let i=-6;i<=6;i++)porch.box(i*1.03,3.61,2.15,.11,.18,.21,white,0,0,1)
 // The museum faces the courtyard behind the hotel, not the shopping arcade.
 art.identify('Музей восковых фигур')
 art.level('public',720)
 const q=art.place(-306,height(-306,43),43,PI/2)
 q.box(0,2.08,.14,5.99,4.18,.38,'#93523f')
 q.box(0,1.54,.38,2.06,3.08,.18,iron)
 q.box(0,1.48,.48,1.72,2.7,.08,glass,0,0,1)
 q.box(0,1.57,.54,.085,2.91,.095,iron)
 q.sign(0,3.64,.37,5.33,.83,'МУЗЕЙ ВОСКОВЫХ ФИГУР',white,'#713e31',true)
 for(const side of [-1,1]){
  q.box(side*1.98,1.67,.41,1.41,2.47,.2,cream)
  q.box(side*1.98,1.67,.55,1.21,2.27,.1,'#312f2e')
  q.part('orb',side*1.98,2.09,.64,.46,.59,.08,'#d5ae7a')
  q.part('cup',side*1.98,1.36,.64,.83,.87,.08,'#9d8361')
 }
}

function vesna(art,height){
 // Lit restaurant terrace, glazed corner and a low dome over the roof.
 // Photo: https://grand-minvody.ru/
 const datum=height(-288,87)
 const p=art.place(-288,datum,87,-PI/2)
 art.identify('Ресторан «Весна»')
 art.level('hotel',2300)
 // The west wall is straight. The southeast corner returns in a curve.
 p.box(2.1,6,-9,23.8,16.1,18,'#edd8bc')
 p.box(-11.9,6,-13.6,4.2,16.1,8.8,'#edd8bc')
 p.box(-10.4,6.57,-5.2,7.44,16.7,8.7,'#f4dbb8')
 p.box(2.1,14.2,-9,24.38,.45,18.6,slate)
 p.box(-11.9,14.2,-13.6,4.78,.45,9.4,slate)
 for(const y of [3.7,7.46,10.1,14.02]){
  p.box(2.1,y,-9,24.13,.25,18.42,white)
  p.box(-11.9,y,-13.6,4.52,.25,9.22,white)
 }
 const tower=p.frame(-9.84,0,-4.55)
 tower.cyl(0,6.42,0,10.05,17.1,'#eed3aa')
 tower.cyl(0,14.96,0,10.61,.39,cream)
 tower.part('orb',0,15.31,0,6.12,3.52,6.12,'#bac5cc')
 tower.cyl(0,17.62,0,.14,1.96,gold)
 tower.part('orb',0,18.54,0,.44,.52,.44,gold)
 for(const y of [3.64,7.61,10.19,14.51])tower.cyl(0,y,0,10.51,.4,white)
 art.level('hotel',930)
 // Keep glazing off the inside of the building at the circular corner.
 for(let i=-6;i<=0;i++){
  const q=tower.frame(0,0,0,i*PI/12).frame(0,0,5.03)
  for(const [y,h] of [[1.87,3.21],[5.76,3.1],[8.77,1.87],[12.34,2.69]]){
   q.box(0,y,0,1.98,h,.15,glass,0,0,2)
   q.box(-1.01,y,.09,.108,h,.11,white)
   q.box(0,y,.101,.092,h,.08,white)
   q.box(0,y+.53,.12,2.02,.074,.09,white)
  }
 }
 for(const side of [-1,1]){
  const q=side===1?p.frame(2.3,0,0):p.frame(0,0,-18,PI)
  for(let j=side===1?-3:-5;j<=(side===1?4:5);j++){
   const x=j*2.43
   for(const y of [1.86,5.6,8.74,12.07])window(q.frame(x,y,.02),1.68,y===8.74?1.46:2.76)
   q.box(x+1.21,7.31,.19,.19,13.52,.27,cream)
  }
 }
 const end=p.frame(-14,0,-13.6,PI/2)
 for(const x of [-3.15,-1.05,1.05,3.15])for(const y of [1.83,5.73,8.85,12.21])window(end.frame(x,y,0),2,1.87)
 const dining=p.frame(1.9,0,2.07)
 dining.box(0,4.22,0,17.57,.8,4.21,'#bc604c')
 dining.box(0,4.68,0,17.65,.19,4.36,white)
 dining.box(0,7.53,-.06,17.81,.25,4.45,slate)
 for(const v of [4.53,7.36])dining.box(0,v,2.14,17.59,.16,.22,white)
 for(let j=-9;j<=9;j++){
  const x=j*.94
  dining.box(x,6,2.03,.93,2.77,.09,glass,0,0,2)
  dining.box(x+.47,5.92,2.15,.076,2.82,.1,white)
  dining.box(x,6.73,2.14,.95,.096,.085,white)
  dining.rod(x-.46,6.76,2.18,x+.46,7.32,2.18,.056,white)
  dining.rod(x+.46,6.76,2.18,x-.46,7.32,2.18,.056,white)
  if(Math.abs(j)<2)continue
  const [px,,pz]=dining.world(x,0,2.02)
  const base=height(px,pz)-datum
  if(j%3===0)dining.cyl(x,1.95+base/2,2.02,.28,3.9-base,white)
  dining.cyl(x,.46+base,2.16,.13,.94,white)
  dining.part('cup',x,.45+base,2.16,.25,.51,.25,white)
 }
 for(const x of [-5.24,5.24]){
  const [px,,pz]=dining.world(x,0,2.16)
  dining.box(x,.95+height(px,pz)-datum,2.16,7.07,.16,.23,white)
 }
 dining.sign(0,4.25,2.15,5.84,.57,'РЕСТОРАН',white,'#a04838')
 tower.sign(0,15.59,5.11,6.99,1.14,'RESTAURANT',gold,'#534537')
 tower.frame(0,0,0,-PI*.43).sign(0,15.82,5.14,6.65,1.52,'Весна','#ff9989','#754038')
}

function sanatoriumDetails(art,height){
 // Facade additions to the existing two blocks. The shopfront and balcony
 // are on the east elevation of the resort block, by the boulevard.
 art.identify('Миндаль и мята · МИМ кафе')
 art.level('spa',750)
 const p=art.place(-287,height(-287,1),1,-PI/2)
 const terrace=p.frame(-11,0,0)
 for(const side of [-1,1]){
  const q=terrace.frame(side*10.8,0,1.23)
  q.cyl(0,1.84,0,.144,3.7,iron)
  q.cyl(0,.28,0,.27,.53,cream)
  q.rod(0,2.88,0,-side*.73,3.77,0,.08,iron)
 }
 for(let i=-4;i<=4;i++){
  const u=i*2.28
  terrace.box(u,3.51,1.46,2.27,.12,1.67,'#886c51',0,0,0,.25)
  terrace.box(u,3.27,2.26,2.27,.31,.16,'#7a5f46')
  terrace.rod(u-.82,3.03,2.25,u+.82,3.03,2.25,.056,cream)
  terrace.box(u,2.91,2.19,.16,.18,.17,white,0,0,2)
  const b=terrace.frame(u,4.21,1.48)
  b.box(0,0,0,1.97,.33,.43,'#8e6043')
  for(let k=-3;k<=3;k++){
   b.part('hedge',k*.26,.27,0,.4,.49,.45,k%2?'#5d783e':'#48703d')
   b.part('orb',k*.27,.48,.16,.14,.21,.19,k%2?'#efd7ae':'#d97769')
  }
 }
 for(const u of [-7.25,7.25]){
  const q=terrace.frame(u,0,.3)
  q.box(0,1.6,0,1.85,3.02,.15,iron)
  q.box(0,1.6,.12,1.6,2.8,.1,glass,0,0,2)
  q.box(0,1.59,.2,.09,2.79,.06,cream)
  q.box(.13,1.4,.27,.052,.45,.086,gold)
 }
 art.identify('Санаторий «Нарзан» · корпус № 4')
 for(const x of [-24,-17,-4,9,17,24]){
  const q=p.frame(x,0,.05)
  for(let i=0;i<4;i++){
   const v=8.15+i*.3
   q.box(0,v,0,1.15-.09*i,.27,.53,i%2?white:cream)
  }
  q.box(0,9.33,0,1.22,.13,.65,slate)
 }
 const main=art.place(-209,height(-210,-94),-94)
 art.identify('Санаторий «Нарзан»')
 const goldWall='#efbc81'
 for(const x of [-12.25,12.25]){
  const q=main.frame(x,0,.37)
  q.box(0,11.62,0,3.15,14.2,.82,goldWall)
  for(const y of [4.55,11.31,14.91,18.53])q.box(0,y,.31,3.3,.2,.47,white)
  for(const y of [5.94,9.49,13.04,16.59]){
   window(q.frame(0,y,.38),1.49,1.93,y>12)
   if(y<10)continue
   q.box(0,y-1.3,.98,2.74,.24,1.47,white)
   for(let j=-6;j<=6;j++)q.box(j*.195,y-.83,1.63,.036,.89,.051,iron)
   q.box(0,y-.38,1.63,2.47,.063,.086,iron)
  }
  for(let j=0;j<8;j++){
   const t=PI*j/8,b=t+PI/8
   q.rod(1.74*cos(t),18.77+.71*sin(t),.51,1.74*cos(b),18.77+.71*sin(b),.51,.23,white)
  }
 }
}

export function narzanBlock(art,height){
 spring(art,height)
 grandHotel(art,height)
 vesna(art,height)
 sanatoriumDetails(art,height)
 art.identify(null)
 art.level('land')
}
