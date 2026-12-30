// The hotel and its restaurant share the frontage on Kurortny Boulevard.
// The rear entrance is placed at the wax museum pin inside the hotel court.
import {raised} from './raised-letters.js?v=1'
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

// Окно в кремовом наличнике, над третьим этажом узкая фрамуга.
function hotelWindow(q,w,h,arched){
 q.box(0,0,.06,w+.42,h+.36,.2,honey)
 q.box(0,0,.17,w+.1,h+.1,.1,white)
 q.box(0,0,.23,w,h,.06,glass,0,0,1)
 q.box(0,-h/2-.2,.18,w+.62,.17,.38,honey)
 q.box(0,0,.28,.07,h,.05,white)
 if(arched){
  const r=w/2+.1
  for(let j=0;j<8;j++){
   const a=PI*j/8,b=a+PI/8
   q.rod(r*cos(a),h/2+r*sin(a),.15,r*cos(b),h/2+r*sin(b),.15,.22,honey)
  }
  for(let j=0;j<5;j++)q.box(0,h/2+(j+.5)*w/10,.2,w*Math.sqrt(1-((j+.5)/5)**2),w/10+.01,.1,glass,0,0,1)
  q.box(0,h/2+w/2+.2,.24,.2,.3,.16,honey)
 }else q.box(0,h/2+.24,.17,w+.6,.15,.34,honey)
}
const terracotta='#dc6040',honey='#ecd6a0',granite='#6f7478'
function grandHotel(art,height){
 // Photos: https://grand-hotel-kislovodsk.ru/contacts/
 // https://commons.wikimedia.org/wiki/Category:Grand_Hotel,_Kislovodsk
 const datum=height(-288,55)
 const p=art.place(-288,datum,55.5,-PI/2)
 art.identify('Гранд-Отель')
 art.level('hotel',2400)
 p.box(0,4.62,-9,35,13.18,18,terracotta)
 // Плоская кровля за тонким карнизом.
 p.box(0,11.3,-9,35.5,.34,18.5,honey)
 p.box(0,11.55,-9,35.8,.2,18.8,white)
 p.box(0,11.69,-9,35.3,.12,18.3,'#7d8487')
 p.box(0,.18,-9,35.2,1.6,18.24,granite)
 for(const v of [3.86,7.42])p.box(0,v,-9,35.3,.3,18.36,honey)
 for(const v of [4.35,7.95,10.72])p.box(0,v,-9,35.14,.13,18.18,honey)
 // Северный угловой выступ выше остального фасада.
 const corner=p.frame(13.9,0,.3)
 corner.box(0,5.7,-.1,7.3,11.6,.6,terracotta)
 corner.box(0,.18,0,7.4,1.6,.55,granite)
 corner.box(0,11.75,-.3,7.7,.5,1.4,honey)
 corner.box(0,12.05,-.3,7.95,.16,1.6,white)
 // Узкий средний ризалит с аттиком и медальоном.
 const center=p.frame(0,0,.62)
 center.box(0,6.1,-.3,6.4,12.6,.8,terracotta)
 center.box(0,12.1,-.35,6.7,.24,1.3,honey)
 center.box(0,12.27,-.35,6.95,.12,1.5,white)
 center.box(0,13,-.4,5.2,1.4,1,terracotta)
 for(const s of [-1,1]){
  center.box(s*2.45,13,-.38,.55,1.5,1.12,honey)
  center.box(s*2.15,13.75,-.38,1.3,.16,1.2,white)
  for(const u of [2.95,2.05])center.box(s*u,6.7,.14,.34,10.6,.24,honey)
 }
 center.part('cyl',0,13.35,-.36,3.1,1,3.1,honey,0,0,0,PI/2)
 center.part('cyl',0,13.35,-.32,2.6,1.05,2.6,terracotta,0,0,0,PI/2)
 for(let i=0;i<12;i++){
  const a=i*PI/12,b=a+PI/12
  center.rod(1.6*cos(a),13.6+1.6*sin(a),-.2,1.6*cos(b),13.6+1.6*sin(b),-.2,.2,white)
 }
 center.part('cyl',0,13.4,.12,1.5,.2,1.5,honey,0,0,0,PI/2)
 center.part('cyl',0,13.4,.2,1.18,.16,1.18,terracotta,0,0,0,PI/2)
 // Подкова на медальоне.
 for(let i=0;i<8;i++){
  const a=-.7+i*.57,b=a+.57
  center.rod(.36*cos(a),13.4+.36*sin(a),.33,.36*cos(b),13.4+.36*sin(b),.33,.12,gold)
 }
 art.level('hotel',860)
 for(const x of [-1.25,0,1.25])for(const y of [5.6,9.15])hotelWindow(center.frame(x,y,.1),.78,1.5,true)
 for(const v of [4.75,7.7,11.1])center.box(0,v,.14,4.1,.16,.2,honey)
 // Филёнки каждого этажа обрамлены тягами, пилястры парные.
 for(let j=0;j<6;j++)for(const side of [-1,1]){
  const x=side*(4.42+2.26*j),end=side===1&&j>2,q=p.frame(x,0,end?.55:0)
  for(const y of [2.2,5.78,9.35])hotelWindow(q.frame(0,y,.02),1.06,end&&y===5.78?1.5:1.72,end&&y<9)
  for(const v of [4.62,8.12])q.box(0,v,.1,1.7,.12,.14,honey)
  const pier=q.frame(side*1.13,0,0)
  pier.box(0,6.3,.1,.34,9.8,.26,honey)
  for(const v of [4.1,7.66,11.02])pier.box(0,v,.14,.56,.34,.36,honey)
 }
 p.box(-3.3,6.3,.1,.34,9.8,.26,honey)
 p.box(3.3,6.3,.1,.34,9.8,.26,honey)
 // Объёмные буквы стоят на краю кровли.
 for(const [x,name] of [[-10.3,'ГРАНД-ОТЕЛЬ'],[6.75,'GRAND-HOTEL']]){
  const w=raised(p,name,x,12.05,.12,x<0?1.15:.66,x<0?.17:.13,'#d6ac4c',{first:1.45,gap:.36,lit:1})
  for(let i=0;i<=5;i++)p.box(x+w*(i/5-.5),11.85,.05,.06,.5,.06,iron)
  p.box(x,12,.05,w,.06,.06,iron)
 }
 // Тыльная сторона и северный торец.
 const rear=p.frame(0,0,-18,PI),north=p.frame(17.5,0,-9,-PI/2)
 for(let j=-6;j<=6;j++)for(const y of [2.2,5.78,9.35])if(j||y>3)hotelWindow(rear.frame(j*2.6,y,0),1.06,1.72)
 for(const x of [-8,-4.8,-1.6,1.6,4.8,8])north.box(x,6.3,.05,.6,9.8,.3,honey)
 // Навес на парных колоннах, над входом решётка с позолотой и четыре звезды.
 const porch=p.frame(0,0,2.55)
 porch.box(0,3.66,0,14.6,.2,4.5,honey)
 porch.box(0,4.1,0,14.5,.74,4.4,terracotta)
 porch.box(0,4.52,0,14.8,.14,4.7,honey)
 porch.box(3.6,4.3,2.1,5.2,1.1,.5,terracotta)
 for(let i=0;i<8;i++){
  const a=.55+i*.254,b=a+.254,r=2.95
  porch.rod(3.6+r*cos(a),2.62+r*sin(a),2.2,3.6+r*cos(b),2.62+r*sin(b),2.2,.22,honey)
 }
 for(let j=0;j<16;j++){
  const u=(j-7.5)*.31,top=2.62+Math.sqrt(2.85**2-u*u)
  if(top>4.1)porch.box(3.6+u,(top+4)/2,2.14,.32,top-4,.3,terracotta)
 }
 porch.box(3.6,4.66,2.32,3.7,.62,.08,'#8a7440')
 for(let i=0;i<9;i++){
  const u=3.6+(i-4)*.42
  porch.rod(u-.2,4.4,2.39,u+.2,4.94,2.39,.05,gold)
  porch.rod(u+.2,4.4,2.39,u-.2,4.94,2.39,.05,gold)
 }
 for(let i=0;i<4;i++)porch.part('stone',3+i*.4,4.1,2.4,.24,.24,.1,'#f0c14b')
 raised(porch,'ОТЕЛЬ',-2.7,3.93,2.27,.42,.08,white,{gap:.8,first:1.2})
 // Застеклённый вход под навесом.
 const [dx,,dz]=p.world(0,0,1.3),door=p.frame(0,height(dx,dz)-datum,.75)
 door.box(0,1.5,.02,4.5,3.2,.16,honey)
 for(let j=0;j<4;j++){
  const u=(j-1.5)*1.04
  door.box(u,1.35,.12,.94,2.7,.1,'#5a3a2a')
  door.box(u,1.55,.18,.72,2,.06,glass,0,0,2)
 }
 door.box(0,2.82,.16,4.2,.36,.1,glass,0,0,2)
 door.box(0,.06,.8,5,.18,1.7,'#b9b3a6')
 for(const x of [-6.8,-6.1,.9,1.6,5.6,6.3]){
  const [px,,pz]=porch.world(x,0,1.76)
  const ground=height(px,pz)-datum
  porch.cyl(x,(3.6+ground)/2,1.76,.34,3.6-ground,white)
  porch.box(x,ground+.2,1.76,.52,.44,.52,honey)
  porch.cyl(x,3.46,1.76,.46,.16,white)
 }
 for(let i=-13;i<=13;i++)porch.box(i*.53,3.48,2.2,.04,.2+.08*(i%3),.04,white,0,0,1)
 // Балюстрада по сторонам входа, вазоны и фонари.
 for(const [x,w] of [[-4,3.6],[4,2.6]]){
  const [px,,pz]=porch.world(x,0,1.76),g=height(px,pz)-datum
  porch.box(x,g+.95,1.76,w,.13,.3,white)
  porch.box(x,g+.16,1.76,w,.2,.32,white)
  for(let i=0;i<w/.3;i++)porch.part('cup',x-w/2+.15+i*.3,g+.55,1.76,.17,.68,.17,white)
 }
 for(const x of [-8,8.4,-12.2,-15.6,12]){
  const [px,,pz]=p.world(x,0,1.3),g=height(px,pz)-datum
  p.part('spire',x,g+1,1.3,.95,2.1,.95,'#3f6a3b')
 }
 for(const x of [-7.6,7.7]){
  const [px,,pz]=p.world(x,0,4.4),q=p.frame(x,height(px,pz)-datum,4.4)
  q.cyl(0,1.6,0,.11,3.2,iron)
  q.cyl(0,.25,0,.3,.5,iron)
  for(const s of [-1,1]){
   q.rod(0,2.8,0,s*.4,3.1,0,.06,iron)
   q.box(s*.4,3.35,0,.26,.42,.26,'#fff1c4',0,0,2)
   q.part('pyr',s*.4,3.66,0,.36,.22,.36,iron)
  }
 }
 // Навес торговой галереи у левого крыла.
 const [ax,,az]=p.world(-13.8,0,2.2),ag=height(ax,az)-datum
 const awning=p.frame(-13.8,ag,0)
 awning.box(0,3.2,1.2,4.2,.8,2.3,'#b83227')
 awning.box(0,3.66,1.2,4.4,.12,2.5,honey)
 awning.sign(0,3.2,2.37,3.9,.62,'ТОРГОВАЯ ГАЛЕРЕЯ',white,'#b83227',true)
 for(const s of [-1,1])awning.cyl(s*1.9,1.4,2.1,.24,2.8,white)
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
}

export function narzanBlock(art,height){
 spring(art,height)
 grandHotel(art,height)
 vesna(art,height)
 sanatoriumDetails(art,height)
 art.identify(null)
 art.level('land')
}
