import {airportBase,airportPoint} from './airport.js?v=7'

// Public paths along the new terminal and the old arrivals hall.
const paths=[
 [[74,-19],[113,-19],[158,-19],[176,-22]],
 [[60,-14],[36,-14],[8,-14],[-35,-14],[-60,-20],[-104,-23],[-175,-30],[-209,-35]],
 [[46,-16],[46,-6],[46,2],[46,10]],
 [[102,-20],[102,-8],[102,3],[102,10]],
 [[153,-18],[153,-8],[153,3],[153,10]],
 [[-36,-13],[-22,-29],[0,-29],[12,-36],[21,-42]]
]
export function terminalPaths(map){
 const walks=paths.map(path=>[3.2,'',path.flatMap(([u,v])=>airportPoint(u,v)),{
  terminal:true,spacing:12,ground:()=>airportBase+.2
 }])
 return {...map,p:[...map.p,...walks]}
}

export function airportSquare(art){
 const [x,z]=airportPoint(0,0)
 const plaza=art.place(x,airportBase,z,Math.atan2(116,181))
 const pavement='#c6c9c6',edge='#e5e4df',navy='#284c68'
 art.level('land',2100)
 art.identify('Привокзальная площадь · Минеральные Воды')
 plaza.box(-36,.03,-24,512,.34,43,pavement)
 for(const u of [-236,-168,-120,-80,-50,5,26,194]){
  plaza.box(u,.22,-7,12,.16,4.5,'#728a55')
  plaza.box(u,.29,-9.2,12,.15,.14,edge)
  for(let j=-4;j<=4;j++)plaza.part('hedge',u+j,.55,-7,.99,.62,1.12,'#577341')
 }
 const bust=plaza.frame(-32,0,-37)
 bust.box(0,.36,0,3.6,.33,3.6,'#aaaba6')
 bust.box(0,1.26,0,1.32,1.86,1.24,'#595653')
 bust.sign(0,1.32,.64,1.05,.32,'М. Ю. ЛЕРМОНТОВ','#ded4b7','#595653')
 bust.part('stone',0,2.36,0,1.15,.64,.82,'#48413a')
 bust.part('orb',0,2.95,0,.55,.77,.56,'#534839')
 bust.part('orb',0,3.15,-.04,.67,.52,.65,'#3b3430')
 for(const side of [-1,1]){
  bust.part('stone',side*.31,2.12,0,.5,.6,.72,'#584a41')
  bust.box(side*.11,2.49,.35,.23,.42,.16,'#453a35',0,0,side*.44)
 }
 const memorial=plaza.frame(-18,0,-37)
 memorial.box(0,.28,0,3.6,.24,2.2,'#b1aeaa')
 memorial.part('stone',0,.97,0,2.78,1.7,1.83,'#82847e')
 memorial.sign(0,1.16,.88,1.76,.66,'МОСКВА — КАВМИНВОДЫ','#e8dfbd','#545452')
 fountain(plaza.frame(-227,.2,-24))
 wing(plaza.frame(80,.2,-22.5))
 springs(plaza.frame(127,.2,-22.5))
 for(const u of [62,167]){
  const tap=plaza.frame(u,0,-26)
  tap.box(0,.7,0,.54,1.02,.45,'#a7bec4')
  tap.box(0,1.23,0,.61,.15,.52,'#3c505e')
  tap.box(0,1.43,-.14,.54,.32,.13,'#dae3e1')
  tap.cyl(0,1.38,.09,.09,.14,navy)
  tap.sign(0,.9,.24,.49,.2,'ВОДА','#fff',navy)
 }
 for(const u of [46,102,153]){
  plaza.box(u,.11,6,4,.24,30,pavement)
  for(let n=0;n<7;n++)plaza.box(u,.245,10+n*1.4,3.9,.025,.68,edge)
 }
 for(const u of [36,64,87,123,139,170,192]){
  plaza.box(u,.22,-10,13,.21,6,'#8e9d69')
  for(const side of [-1,1]){
   plaza.box(u,.3,-10+side*3,13,.21,.16,edge)
   for(let j=-5;j<=5;j++)plaza.part('hedge',u+j,.62,-10+side*1.8,.93,.64,.8,j%2?'#8079a7':'#98839d')
  }
  for(let i=-1;i<=1;i++){
   const a=u+i*4
   plaza.cyl(a,1.61,-10,.24,2.72,'#725137')
   plaza.part('hedge',a,3.69,-10,3.1,3.18,3.1,'#385c43')
   plaza.part('hedge',a,4.36,-10,2.4,2.32,2.5,'#4d754e')
  }
 }
 for(const u of [34,74,116,145,174]){
  const bench=plaza.frame(u,0,-24)
  for(const side of [-1,1])bench.box(side*.9,.47,0,.1,.56,.51,'#404e53')
  for(let j=0;j<5;j++)bench.box(0,.69,(j-2)*.11,2.2,.08,.1,'#b68252')
  bench.box(0,.94,-.24,2.2,.38,.09,'#b68252')
  bench.seat(0,.72,0)
  plaza.cyl(u+2,.66,-24,.45,.84,'#364852')
 }
 for(const u of [52,109,161,192]){
  plaza.box(u,2.2,-21,.23,4,.22,navy)
  plaza.box(u,4.16,-21,2.6,.13,1.1,'#59666c')
  plaza.box(u,4.06,-21,2.39,.1,.95,'#fef4ca',0,0,1)
 }
 for(const [a,b] of [[-36,-16],[0,-14],[19,-14],[50,-14],[90,-14],[120,-14],[160,-14]]){
  plaza.box(a,.26,b,14,.1,.24,'#c1a455')
 }
 art.level('public',1600)
 art.identify('Парковка · Аэропорт Минеральные Воды')
 for(const [u,v,title] of [[-7,13,'P1'],[196,24,'P2']]){
  const f=plaza.frame(u,0,v)
  f.box(0,1.3,0,.16,2.6,.14,navy)
  f.sign(0,2.65,.11,1.65,1.37,title,'#fcfcf7',navy)
  f.box(0,.78,1.4,.64,1.49,.67,'#516374')
  f.box(0,1.23,1.75,.45,.36,.05,'#83c4d4')
 }
 for(const [a,b] of [[16,60],[104,133]])plaza.box((a+b)/2,-.1,53.5,b-a,.6,33,'#595e61')
 for(const [u,w] of [[38,44],[118.5,29]]){
  plaza.box(u,.19,33,w,.1,8,'#56585a')
  for(const side of [-1,1])plaza.box(u+side*(w/2-.45),.27,33,.16,.03,8,edge)
 }
 for(const u of [16,60,104,133]){
  plaza.box(u,.28,52,.14,.18,32,edge)
 }
 for(const [a,b] of [[16,60],[104,133]])for(let u=a+2;u<b;u+=2.7){
  for(const v of [40,63])plaza.box(u,.23,v,.1,.04,5.4,edge)
 }
 art.identify(null)
}

// Круглый фонтан перед прежним аэровокзалом: гранитное кольцо, водяной столб и дуги струй.
function fountain(f){
 const {cos,sin,PI}=Math,stone='#aeb0ac',water='#7f9c83',foam='#e9f3f5'
 f.cyl(0,.3,0,15.4,.6,'#8d8f8b')
 f.cyl(0,.62,0,13.6,.06,water)
 for(let i=0;i<40;i++){
  const q=f.frame(0,0,0,i*PI/20)
  q.box(0,.5,7.35,1.18,.86,.8,stone)
  q.box(0,.96,7.35,1.24,.12,1,'#c6c7c2')
  if(i%2)continue
  for(let k=0;k<4;k++)q.rod(0,.8+1.1*sin(k*PI/4),6.8-k*.6,0,.8+1.1*sin((k+1)*PI/4),6.2-k*.6,.05,foam)
 }
 for(const [y,w,h] of [[1.1,.9,1],[2.2,.6,1.8],[3.6,.36,1.6]])f.part('orb',0,y,0,w,h*1.3,w,foam)
 for(let i=0;i<10;i++){
  const a=i*PI/5
  f.rod(.2*cos(a),2.6,.2*sin(a),.8*cos(a),.7,.8*sin(a),.06,foam)
 }
}
// Серебристое крыло у входа в новый терминал.
function wing(f){
 f.part('stone',0,.4,0,2.6,1,1.8,'#8d8a83')
 for(let i=0;i<13;i++){
  const a=.95+i*.07,l=6.6-i*.38
  f.rod(.3-i*.05,.8+i*.18,0,.3-i*.05-l*Math.cos(a),.8+i*.18+l*Math.sin(a),(i%2)*.12,.26,i%2?'#d5dadb':'#eef1f1')
 }
 f.rod(.9,.8,.1,-1.3,4.2,.1,.5,'#f3f5f5')
}
// Композиция с зеркальными шарами и спиралью источника.
function springs(f){
 const {cos,sin,PI}=Math,mirror='#c5d3da',gold='#c9a56a'
 f.cyl(0,.2,0,5.4,.4,'#b9b4a8')
 f.box(-.9,2.3,0,1.3,4.2,.34,gold,0,.06)
 for(let i=0;i<44;i++){
  const a=i*.3,b=a+.3,r=2-i*.022,y=.5+i*.075
  f.rod(r*cos(a),y,r*sin(a),r*cos(b),y+.075,r*sin(b),.2,mirror)
 }
 for(const [x,z,h,d] of [[.4,.3,5.4,1.1],[1.4,-.3,4.5,.9],[-.3,-.6,6.3,.8],[1.9,.4,3.4,.7],[.9,-.8,3.9,.6]]){
  f.cyl(x,h/2,z,.12,h,mirror)
  f.part('orb',x,h,z,d,d,d,mirror)
 }
}
