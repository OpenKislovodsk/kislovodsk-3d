// Между Набережной и проспектом Победы. Ось u направлена к Зеркальному переулку.
const angle=Math.atan2(-52,14),pi=Math.PI
const black='#29282a',glass='#31444c',white='#efece3',olive='#bbb383',steel='#737878'
export function paintCafe77(c){
 c.save()
 c.translate(211,-2633)
 c.rotate(angle)
 c.beginPath()
 c.moveTo(9,-13.12)
 c.lineTo(17,-13.47)
 c.lineTo(51,-13.47)
 c.lineTo(51,-6.52)
 c.lineTo(9,-6.52)
 c.closePath()
 c.clip()
 c.fillStyle='#bfb29c'
 c.fillRect(9,-13.47,42,6.95)
 c.fillStyle='#a69983'
 for(let i=10;i<51;i++)c.fillRect(i,-13.47,.035,6.95)
 for(let j=1;j<7;j++)c.fillRect(9,-13.47+j,42,.035)
 c.fillStyle='#e3d6b9'
 c.fillRect(10,-7.33,22,.35)
 c.restore()
}

export function cafe77(art,height){
 const axis=art.place(211,0,-2633,angle)
 function at(u,w,b=0){
  const [x,,z]=axis.world(u,0,w)
  return art.place(x,height(x,z),z,angle+b)
 }
 art.level('public',620)
 art.identify('Остановка на проспекте Победы, 77')
 // Shop shutters run behind the waiting area. The columns are beyond the footpath.
 for(let i=0;i<6;i++){
  const p=at(12+3.7*i,-12.47)
  p.box(0,1.36,.53,3.7,3.69,1.89,'#dbd6ca')
  p.box(0,1.56,1.49,3.46,2.89,.07,steel)
  p.box(0,1.57,1.54,3.3,2.75,.05,white)
  for(let j=0;j<18;j++)p.box(0,.28+.15*j,1.57,3.3,.017,.014,'#b6b6ac')
  p.box(0,.14,1.56,3.45,.31,.12,steel)
  p.box(-1.77,1.68,2.17,.14,3.81,.14,'#635948')
 }
 const roof=at(21.22,-11.04).frame(0,.21,0)
 for(let i=0;i<6;i++)roof.box(-10.99+3.7*i,2.96,1.25,.13,.16,2.77,steel)
 roof.box(0,3.13,.36,22.73,.26,5.31,white)
 roof.box(0,3.61,.36,22.69,.77,5.27,olive)
 roof.box(0,4.04,.36,22.81,.115,5.38,steel)
 for(let i=-54;i<=54;i++)roof.box(i*.207,3.61,3.012,.034,.77,.052,'#aba375')
 for(let i=-1;i<=1;i++)roof.box(i*6.3,2.99,1.46,1.46,.065,.23,'#ffffdd',0,0,.3)
 for(const u of [17.6,21.3,25]){
  const p=at(u,-10.47)
  for(const x of [-1.23,1.23])p.box(x,.27,0,.12,.6,.5,black)
  for(let i=0;i<4;i++)p.box(0,.56,.18-.13*i,3.15,.066,.11,'#8b613c')
 }
 const sign=at(32.8,-7.03,-pi/2)
 sign.cyl(0,1.51,0,.075,3.21,steel)
 sign.box(0,2.71,.052,.76,1.02,.07,'#2163b6')
 sign.box(0,2.8,.1,.62,.66,.04,white)
 sign.box(0,2.79,.13,.54,.245,.028,black)
 for(let i=-2;i<=2;i++)sign.box(i*.098,2.83,.15,.078,.091,.019,white)
 for(const x of [-.16,.16])sign.part('cyl',x,2.66,.14,.084,.038,.084,black,0,0,0,pi/2)
 // Northern end, building 14799. Glazed café with a recessed door.
 art.identify('DAVAi COFFEE')
 const shop=at(37.57,-12.25)
 shop.box(0,1.5,0,9,3.84,4.1,black)
 shop.box(0,3.59,0,9.19,.61,4.32,black)
 shop.box(0,3.92,0,9.28,.095,4.44,steel)
 for(const j of [-1,0,1,2]){
  const face=shop.frame(0,0,0,j*pi/2)
  const n=j%2?3:6,d=j%2?4.5:2.05,s=j%2?1.29:1.44
  for(let k=0;k<n;k++){
   const x=(k-(n-1)/2)*s
   face.box(x,1.74,d+.018,s-.075,2.92,.035,glass)
   face.box(x,2.33,d+.043,s,.08,.04,black)
   face.box(x,1.1,d+.047,s,.05,.045,black)
  }
 }
 shop.sign(1,3.58,2.18,5.3,.54,'DAVAi COFFEE',white,black,true)
 shop.box(-2.76,1.25,2.16,.04,.51,.08,'#cdcac3')
 const deck=at(44.72,-12.17)
 deck.box(0,.08,0,5.32,.43,4.11,'#87735c')
 deck.box(0,3.27,0,5.48,.15,4.82,'#c7bba4')
 for(const w of [-1.98,1.98]){
  deck.box(2.54,1.66,w,.105,3.35,.105,black)
  for(let i=0;i<3;i++){
   const x=-2.59+i*1.7
   deck.box(x,.78,w,.09,1.12,.09,black)
   for(const h of [.39,1.27]){
    deck.box(x+.85,h,w,1.71,.071,.069,black)
    deck.rod(x,h,w,x+1.7,1.66-h,w,.06,black)
   }
  }
 }
 for(const w of [-1.23,1.23]){
  deck.cyl(0,.63,w,.075,.76,black)
  deck.cyl(0,1.04,w,.89,.08,'#967350')
  for(const x of [-1,1]){
   deck.cyl(x,.49,w,.095,.53,black)
   deck.cyl(x,.76,w,.55,.06,'#a38864')
  }
 }
 art.identify(null)
 // Lattice distribution pole at the corner, behind the walk.
 const tower=at(48.92,-12.09),rust='#785344'
 tower.box(0,.17,0,1.26,.68,1.26,'#958a78')
 for(const a of [0,pi/2,pi,-pi/2]){
  const side=tower.frame(0,0,0,a)
  side.box(-.42,6.43,.42,.092,12.94,.092,rust)
  for(let j=0;j<14;j++){
   const y=.45+j*.88
   side.rod(-.42,y,.42,.42,y+.88,.42,.049,rust)
   side.rod(.42,y,.42,-.42,y+.88,.42,.049,rust)
  }
 }
 for(const h of [7.83,9.72,11.61]){
  tower.box(0,h,0,3.8,.13,.17,rust)
  for(const x of [-1.74,1.74]){
   tower.rod(0,h-.8,0,x,h,0,.062,rust)
   for(let i=0;i<4;i++)tower.cyl(x,h+.1+i*.085,0,.23,.061,'#a6aa9a')
  }
 }
}
