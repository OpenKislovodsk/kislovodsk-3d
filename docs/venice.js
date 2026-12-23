// North end of Kurortny Boulevard. Dimensions approximate the street views.
// All facades face local +Z. The rear wings follow the mapped courtyard.
const cream='#eee2cb',trim='#c7b49d',glass='#344757',wood='#53352b',roof='#83594b'
const half=Math.PI/2
function mass(p,width,depth,h,tone,cap=roof){
 p.box(0,h/2-1,-depth/2,width,h+2,depth,tone)
 p.box(0,.12,-depth/2,width+.15,1,depth+.15,'#937865')
 p.box(0,h-.2,-depth/2,width+.35,.38,depth+.35,cream)
 p.box(0,h+.04,-depth/2,width+.56,.16,depth+.56,trim)
 p.part('mansard',0,h+.92,-depth/2,width+.26,1.75,depth+.26,cap)
}
function side(p,count,spacing){
 for(let i=0;i<count;i++)for(const y of [2.2,6.35]){
  const x=(i-(count-1)/2)*spacing
  p.box(x,y,.035,1.65,2.4,.12,cream)
  p.box(x,y,.11,1.37,2.1,.05,glass,0,0,1)
  p.box(x,y,.16,.065,2.1,.07,cream)
  p.box(x,y-1.15,.14,1.8,.19,.3,trim)
 }
}
function arched(p,x,base,r,h){
 const y=base+h
 p.box(x,base+h/2,.08,2*r,h,.15,glass,0,0,1)
 p.part('cyl',x,y,.08,2*r,.15,2*r,glass,0,0,1,half)
 for(const s of [-1,1]){
  p.box(x+s*(r+.095),base+h/2,.14,.19,h,.23,cream)
  p.box(x+s*r*.37,base+h/2,.19,.072,h,.07,cream)
  p.rod(x+s*r*.37,y,.19,x+s*r*.73,y+r*.67,.19,.079,cream)
 }
 for(let i=0;i<12;i++){
  const a=i*Math.PI/12,b=(i+1)*Math.PI/12
  p.rod(x+(r+.07)*Math.cos(a),y+(r+.07)*Math.sin(a),.14,x+(r+.07)*Math.cos(b),y+(r+.07)*Math.sin(b),.14,.19,cream)
 }
 p.box(x,y+r+.1,.21,.32,.34,.23,trim)
 p.rod(x,y,.19,x,y+r,.19,.073,cream)
 for(const f of [0,.35,.7,1])p.box(x,base+h*f,.19,2*r,.083,.09,cream)
 p.box(x,base-.11,.16,2*r+.57,.22,.39,trim)
}
function shops(p,w,count,label){
 const step=w/count
 p.box(0,1.88,.12,w,3.8,.26,wood)
 for(let i=0;i<count;i++){
  const x=(i-(count-1)/2)*step
  p.box(x,1.83,.28,step-.2,3.2,.09,glass,0,0,2)
  p.box(x,2.83,.34,step-.2,.12,.095,wood)
  p.box(x,1.83,.34,.07,3.2,.1,wood)
 }
 p.box(0,3.76,.39,w,.62,.33,wood)
 p.box(0,3.36,.9,w,.16,1.87,'#533e35',0,0,0,.14)
 p.sign(0,3.77,.568,Math.min(w-.3,5.5),.58,label,cream,wood,true)
 for(const x of [-w/2+.2,w/2-.2]){
  p.cyl(x,1.5,1.64,.13,3.5,cream)
  p.box(x,.15,1.64,.34,.72,.34,wood)
  p.box(x,3.12,1.64,.29,.18,.29,cream)
 }
}
function peak(p,x,y,wall){
 p.box(x,y-.05,.07,2.8,2.8,.48,wall,0,Math.PI/4)
 for(const s of [-1,1]){
  p.rod(x,y+1.93,.35,x+s*2.13,y-.2,.35,.25,trim)
  p.rod(x,y+1.72,.39,x+s*1.91,y-.19,.39,.11,cream)
 }
}
function arcade(p,width,wall,label,clock){
 mass(p,width,18,10.65,wall,'#ae805b')
 const step=width/5
 shops(p,width,10,label)
 for(let i=-2;i<=2;i++){
  const x=i*step
  if(Math.abs(i)===1){
   const q=p.frame(x,0,0)
   q.box(0,7.39,.42,step-.45,6.36,.93,wall)
   q.box(0,10.5,.43,step-.24,.28,1.25,cream)
   q.part('pyr',0,11.44,-.65,step-.12,1.64,3.86,'#c19769')
   arched(q.frame(0,0,.9),0,4.64,1.12,4.03)
  }else arched(p,x,4.58,1.32,i===0?3.75:4.13)
  for(const s of [-1,1]){
   p.box(x+s*(step/2-.18),7.29,.24,.3,6.4,.39,trim)
   p.box(x+s*(step/2-.18),7.29,.46,.17,6.4,.08,cream)
  }
 }
 peak(p,0,10.63,wall)
 if(clock){
  p.part('cyl',0,10.69,.44,1.62,.17,1.62,wood,0,0,0,half)
  p.part('cyl',0,10.69,.54,1.39,.06,1.39,cream,0,0,0,half)
  for(let i=0;i<12;i++)p.cyl(.58*Math.cos(i*Math.PI/6),10.69+.58*Math.sin(i*Math.PI/6),.59,.076,.085,wood)
  p.rod(0,10.69,.61,-.32,10.94,.61,.08,wood)
  p.rod(0,10.69,.61,.36,11.08,.61,.057,wood)
 }
}
export function venice(art,height){
 art.level('public',1250)
 art.identify('Венеция · Курортный бульвар')
 const base=art.place(-274.55,height(-275,-497),-497,-half-.051)
 const north=base.frame(15,0,0)
 mass(north,34,19,10.07,'#d99b84')
 shops(north,33.8,14,'ВЕНЕЦИЯ')
 for(let i=-4;i<=4;i++)arched(north,i*3.65,4.81,1.1,3.04)
 for(let i=-1;i<=1;i++)peak(north,i*11,10.07,'#d99b84')
 side(north.frame(17,0,-9.5,half),5,3.52)
 const west=base.frame(11,0,-18.97)
 mass(west,23,14,9.11,'#d7a188')
 side(west.frame(0,0,-14,Math.PI),6,3.6)
 side(west.frame(-11.5,0,-7,-half),4,3)
 side(west.frame(11.5,0,-7,half),4,3)
 mass(base.frame(27,0,-18),12,7.4,9.6,'#d8a686')
 mass(base.frame(-10.71,0,-17.97),22.03,3.31,9.2,'#d8a686')
 // Recess between the two buildings, above the passage.
 base.box(-5,8.27,-9,6.04,2.57,17.5,'#c0a282')
 base.box(-5,9.64,-9,6.08,.26,17.84,roof)
 for(const x of [-7.65,-2.35])base.box(x,3,-.76,.54,8,.69,cream)
 art.identify('Курортный бульвар · торговая галерея')
 const south=base.frame(-20,0,0)
 arcade(south,24,'#e7bf97','EKONIKA',true)
 south.sign(8.46,3.78,.57,5.9,.58,'БАРАШКА',cream,wood,true)
 side(south.frame(-12,0,-9,-half),5,3.4)
 side(south.frame(-7,0,-18,Math.PI),2,3.85)
 side(south.frame(12,0,-9,half),5,3.4)
 side(north.frame(-17,0,-9.5,-half),5,3.4)
 art.identify('Курортный бульвар, 3')
 const east=art.place(-243.5,height(-243,-537),-537,half-.061)
 mass(east,16,16,7.35,'#f2dfc2','#654741')
 side(east.frame(0,0,-16,Math.PI),4,3.7)
 for(const s of [-1,1])side(east.frame(s*8,0,-8,s*half),4,3.65)
 for(let i=-2;i<=2;i++)arched(east,i*3.04,.94,.91,4.67)
 for(let i=-1;i<=1;i++)east.part('box',i*4,8.61,-1.12,1.82,.08,1.38,'#7891a0',0,0,0,.76)
 // No. 5 already has the catalogue facade. Add the roof name and rail.
 art.identify('Старый дворик')
 const yard=art.place(-243,height(-243,-512),-512,half)
 yard.box(0,7.49,.32,11,.96,.13,wood)
 yard.sign(0,7.5,.39,10.95,.92,'СТАРЫЙ ДВОРИК','#ffdc84',wood,true)
 for(let i=-7;i<=7;i++)yard.box(i,7.15,.25,.063,1.08,.065,wood)
 yard.box(0,7.67,.25,14.12,.07,.07,wood)
 art.identify('Кофейный дом')
 const cafe=art.place(-240,height(-240,-463),-463,half)
 mass(cafe,8,21,7.19,'#d4b1a5','#654843')
 shops(cafe,7.91,4,'КОФЕЙНЫЙ ДОМ')
 side(cafe.frame(4,0,-10.5,half),6,3.13)
 side(cafe.frame(-4,0,-10.5,-half),6,3.13)
 for(let i=-1;i<=1;i++)arched(cafe,i*2.48,4.38,.68,1.37)
 peak(cafe,0,7.15,'#d4b1a5')
 art.identify(null)
}
