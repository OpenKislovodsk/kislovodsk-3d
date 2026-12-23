// Ермолова у Кольцова. Детали дополняют фасады kolFront.
// Габариты навеса, декор и рисунок кладки приблизительные.
const {PI,atan2,cos,sin}=Math
const cafeAngle=atan2(5,8),hotelAngle=atan2(13,19)
const cream='#f7ebd7',wood='#603a2b',tile='#704432',steel='#36373b'
export function paintErmGate(c,r,real,fine){
 c.save();c.lineCap='butt';c.lineJoin='round';c.setLineDash([])
 function line(a,w,color){
  c.beginPath()
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.lineWidth=w;c.strokeStyle=color;c.stroke()
 }
 const stone=real?'#b7a996':'#c1b6a7'
 line([-487,587,-476,594],6.6,stone)
 line([-515,611,-496,624],6.87,stone)
 if(fine)for(let i=0;i<40;i++){
  const x=-515+i*.47,z=611+i*.47*13/19
  line([x-1.9,z+2.78,x+1.9,z-2.78],.034,'#918576')
 }
 for(const i of [2730,1640]){
  const [w,,a]=r[i]
  line(a,w+.4,'#d7c9b7')
  line(a,w,real?'#797875':'#989692')
 }
 c.restore()
}
function brickHouse(g){
 const yellow='#e2be83',red='#ac6245'
 g.box(0,1.56,.27,9.43,4.26,.64,yellow)
 g.box(0,.12,.59,9.51,.72,.18,'#ad8562')
 for(let j=0;j<13;j++){
  const w=9.43*(1-j/13)
  g.box(0,3.77+j*.18,.27,w,.19,.64,j%4===0?red:yellow)
 }
 for(let i=0;i<12;i++){
  const y=.58+.25*i
  g.box(0,y,.592,9.43,i%4===0?.14:.024,.028,i%4===0?red:'#c99d6c')
 }
 for(const s of [-1,1]){
  g.rod(0,6.13,.63,s*5.08,3.56,.63,.26,tile)
  g.rod(0,5.87,.61,s*4.78,3.48,.61,.099,wood)
  g.box(s*2.4,4.91,-3.24,5.66,.18,7.92,tile,0,-s*.467)
  for(let j=0;j<6;j++)g.box(s*4.41,.73+j*.5,.62,.61,.22,.11,red)
 }
 for(const x of [-2.27,0,2.27]){
  g.box(x,1.99,.65,1.63,1.84,.13,wood)
  for(const s of [-1,1]){
   g.box(x+s*.364,1.99,.73,.68,1.64,.06,'#75503c')
   for(const v of [1.37,2.59])g.box(x+s*.364,v,.77,.68,.084,.048,wood)
  }
  g.box(x,1.03,.73,1.85,.14,.39,'#b47856')
 }
 g.box(0,4.69,.66,1.08,1.25,.14,wood)
 g.box(0,4.69,.76,.84,1.04,.08,'#3a4245')
 g.box(0,4.69,.81,.07,1.06,.06,wood)
}
function terrace(g,at){
 g.box(0,2.99,0,5.32,.24,3.99,wood,0,0,0,.11)
 for(let i=-9;i<=9;i++)g.box(i*.28,3.13,0,.039,.068,4.04,'#90634b',0,0,0,.11)
 for(const x of [-2.39,0,2.39])for(const s of [-1,1]){
  const top=3.01-.18*s
  g.box(x,top/2-.35,1.65*s,.17,top+.7,.17,wood)
  g.rod(x,2.08,1.65*s,x,2.83,.91*s,.112,wood)
 }
 for(const x of [-1.17,1.17]){
  const [tx,,tz]=g.world(x,0,0),table=at(tx,tz,cafeAngle)
  table.cyl(0,.41,0,.14,.96,steel)
  table.cyl(0,.84,0,1.14,.12,'#976539')
  for(const z of [-.88,.88]){
   const [cx,,cz]=g.world(x,0,z),seat=at(cx,cz,cafeAngle)
   seat.box(0,.46,0,.51,.09,.51,wood)
   for(const s of [-1,1])seat.box(s*.19,.17,0,.065,.56,.38,wood)
  }
 }
}
function entrance(f){
 const glass='#496679',trim='#bcb7ab'
 f.box(0,1.56,.37,5.15,3.82,.26,glass)
 for(const u of [-2.47,-1.3,0,1.3,2.47])f.box(u,1.56,.46,.084,3.73,.08,trim)
 f.box(0,2.56,.46,5.16,.07,.09,trim)
 f.box(0,3.31,2.19,10.32,.46,4.42,'#dcc79f')
 f.box(0,3.6,2.19,10.57,.15,4.63,cream)
 for(const u of [-4.55,-1.88,1.88,4.55]){
  f.cyl(u,1.18,3.68,.37,3.95,cream)
  for(const y of [.17,2.93])f.cyl(u,y,3.68,.53,.28,'#d6c1a5')
 }
 f.sign(0,3.34,4.43,4.18,.4,'АМИРА ПАРК',steel,'#dcc79f')
}
export function ermGate(art,height,r,p,b){
 const at=(x,z,a=0)=>art.place(x,height(x,z),z,a)
 art.level('land',520)
 const g=at(-483,587.5,cafeAngle)
 brickHouse(g)
 for(const u of [-3.1,0,3.1]){
  const [x,,z]=g.world(u,0,1.74),seat=at(x,z,cafeAngle)
  for(const s of [-1,1]){
   seat.box(s*.89,.22,0,.19,.62,.54,cream)
   seat.box(s*.89,.73,-.24,.093,.59,.098,wood)
  }
  for(let i=-1;i<=1;i++)seat.box(0,.53,i*.17,2.45,.08,.15,'#a16134')
  for(const y of [.78,.96])seat.box(0,y,-.19,2.45,.14,.069,'#a16134')
 }
 const [x,,z]=g.world(7.46,0,.84)
 terrace(at(x,z,cafeAngle),at)
 const post=at(-487.18,595.19,cafeAngle-PI/2)
 post.cyl(0,1.72,0,.071,3.65,'#808486')
 for(const [d,depth,col] of [[.66,.04,cream],[.52,.073,'#fdbe32']])post.box(0,3.53,depth,d,d,.044,col,0,PI/4)
 post.box(0,2.52,0,.89,.89,.072,'#ddda49')
 post.box(0,2.52,.06,.68,.68,.063,'#335699')
 for(let i=0;i<9;i++)post.box(0,2.28+i*.057,.1,.58-i*.065,.06,.027,cream)
 post.cyl(0,2.62,.14,.091,.11,steel)
 for(const s of [-1,1])post.rod(0,2.57,.14,s*.1,2.36,.14,.042,steel)
 let base=0
 const a=b[3430][5]
 for(let i=0;i<a.length-2;i+=2)base+=height(a[i],a[i+1])
 base/=a.length/2-1
 entrance(art.place(-507.5,base,620.5,hotelAngle+PI))
 const corner=art.place(-497,base,628,-PI*.75)
 corner.box(0,6.87,.16,2.81,15.12,.45,'#526f82')
 for(let i=-1;i<=1;i++)corner.box(i*1.36,6.87,.43,.082,15.13,.1,'#c2c0b3')
 for(let i=0;i<=8;i++)corner.box(0,i*1.8,.44,2.81,.086,.11,'#dfdace')
 art.level('land')
}
