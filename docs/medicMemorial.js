// Сквер на Курортном бульваре. Фасад обращён к восточной аллее.
// https://fotokto.ru/photo/view/8314958.html
import {terrainSurface} from './clearance.js?v=2125'
import {bench,lamp} from './kurortNorth.js?v=5'
const {PI,cos,sin}=Math
const stone='#85817e',dark='#373837',bronze='#353c3c',fold='#454b49'
const x=-295,z=-393

function sister(p){
 p.box(0,.12,0,1.15,.24,.8,dark)
 p.part('cup',0,1.22,0,1.02,1.92,.66,bronze,0,0,0,PI)
 for(let i=0;i<14;i++){
  const a=i*PI/7
  p.rod(.285*sin(a),2.1,.19*cos(a),.48*sin(a),.33,.32*cos(a),.053,i%2?bronze:fold)
 }
 p.part('cup',0,2.39,0,.7,.66,.48,fold)
 p.box(0,2.06,.02,.58,.09,.45,bronze)
 p.part('orb',0,2.99,-.045,.41,.57,.43,bronze)
 p.part('orb',0,2.96,.12,.29,.4,.22,fold)
 p.part('orb',0,2.99,.23,.057,.082,.072,bronze)
 p.box(0,2.9,.215,.105,.02,.018,bronze)
 for(const s of [-1,1]){
  p.box(s*.07,3.035,.217,.073,.018,.035,dark,0,s*.11)
  p.rod(s*.16,3.12,.03,s*.42,2.56,.1,.152,bronze)
  p.rod(s*.12,3.17,-.14,s*.44,2.54,-.11,.23,fold)
  p.rod(s*.33,2.57,.02,s*.405,2.25,.15,.2,bronze)
  p.rod(s*.4,2.27,.15,-s*.04,1.99,.31,.145,fold)
  p.part('orb',-s*.055,1.99,.32,.18,.16,.133,bronze)
  for(let i=0;i<4;i++)p.rod(-.06+s*.043*i,2.04,.38,-.08+s*.04*i,1.94,.365,.026,fold)
 }
 p.part('cup',0,2.68,-.12,.52,.42,.39,bronze)
 p.box(0,2.57,0,.94,.09,.49,dark)
}

export function medicMemorial(art,height){
 const y=terrainSurface(height,x,z)
 const p=art.place(x,y,z,-PI/2)
 art.level('land',680)
 art.identify('Медикам-героям Великой Отечественной войны')
 p.cyl(0,.035,0,6.6,.27,'#b18f7b')
 p.cyl(0,.195,0,6.24,.12,'#c69e87')
 const o=p.frame(0,.25,-.65)
 // Каменный свод с открытым просветом креста, без накладного символа.
 for(let i=0;i<30;i++){
  const a=(i+.5)*PI/30
  o.box(1.38*cos(a),5.36+1.38*sin(a),0,.154,.32,1.12,stone,0,a+PI/2)
  o.box(1.19*cos(a),5.36+1.19*sin(a),-.25,.14,.14,.63,'#706d6a',0,a+PI/2)
 }
 for(const s of [-1,1]){
  o.box(s*1.39,2.68,0,.31,5.36,1.12,stone)
  for(const [low,high,gap] of [[0,3.18,.035],[3.18,4.82,.15],[4.82,5.1,.52],[5.1,5.36,.15]]){
   const w=1.24-gap
   o.box(s*(gap+w/2),(high+low)/2,-.34,w,high-low,.44,'#74706d')
  }
  for(let i=0;i<10;i++)o.box(s*1.39,(i+1)*.49,.563,.31,.012,.012,'#686663')
 }
 o.box(0,5.53,-.34,2.45,.34,.44,'#74706d')
 for(let i=0;i<8;i++){
  const w=2*Math.sqrt(1.24**2-((i+1)*.11+.33)**2)
  o.box(0,5.745+i*.11,-.34,w,.115,.44,'#74706d')
 }
 const inscription='МЕДИКАМ-ГЕРОЯМ ВЕЛИКОЙ ОТЕЧЕСТВЕННОЙ ВОЙНЫ 1941–1945'
 for(const [i,c] of [...inscription].entries()){
  if(c===' ')continue
  const u=(i+.5)*.153
  const a=Math.max(0,Math.min(PI,(u-1.78)/1.39))
  const v=u<1.78?u-1.78:Math.min(0,1.78+PI*1.39-u)
  o.sign(-1.39*cos(a),5.36+1.39*sin(a)+v,.574,.148,.194,c,'#252423',stone,true,PI/2-a)
 }
 sister(p.frame(0,.25,.65))
 art.identify(null)
 art.level('land',480)
 for(const side of [-1,1]){
  for(const d of [9,22]){
   const u=side*7.55
   const [px,,pz]=p.world(u,0,d)
   lamp(art.place(px,terrainSurface(height,px,pz),pz))
   const [bx,,bz]=p.world(u-side*1.6,0,d+2)
   bench(art.place(bx,terrainSurface(height,bx,bz),bz,side<0?0:PI))
  }
  for(const d of [5,18]){
   const [px,,pz]=p.world(side*5.5,0,d)
   const pot=art.place(px,terrainSurface(height,px,pz),pz)
   pot.box(0,.28,0,1.42,.58,.85,'#9c8a7d')
   pot.box(0,.57,0,1.53,.09,.96,'#bbaaa1')
   for(let i=-2;i<=2;i++)pot.part('hedge',i*.23,.73,0,.44,.36,.61,'#5b7836')
   for(let i=-2;i<=2;i++)pot.part('orb',i*.22,.88,.05,.21,.15,.23,'#fff2d6')
  }
 }
 art.level('trees',650)
 for(const side of [-1,1])for(let i=0;i<9;i++){
  const [px,,pz]=p.world(side*(8.8+.6*sin(i)),0,6+i*2.6)
  const bush=art.place(px,terrainSurface(height,px,pz),pz)
  bush.part('hedge',0,.43,0,2.7,1.14,2.4,i%2?'#426333':'#58753b')
 }
 art.level('land')
}

export function paintMemorial(c){
 c.save()
 c.translate(x,z)
 c.rotate(-PI/2)
 c.fillStyle='#788f46'
 c.fillRect(-21,-15,42,47)
 c.fillStyle='#b6977a'
 c.beginPath()
 c.arc(0,0,15.5,0,2*PI)
 c.fill()
 c.fillStyle='#78934f'
 c.beginPath()
 c.arc(0,0,13.6,0,2*PI)
 c.fill()
 c.fillStyle='#c4a28c'
 c.fillRect(-7.6,-4,15.2,35)
 c.fillStyle='#d6c8b3'
 c.fillRect(-9,27,18,5)
 const t=c.getTransform?.()
 if(t&&Math.hypot(t.a,t.b)>6){
  c.fillStyle='#80594755'
  for(let i=0;i<135;i++){
   const v=i*.23-4
   c.fillRect(-7.55,v,15.1,.015)
   for(let j=0;j<32;j++)c.fillRect(-7.55+(j+i%2*.5)*.47,v,.014,.23)
  }
 }
 c.restore()
}
