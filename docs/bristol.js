// The two street fronts use the east edges of the existing footprints.
// Leave the irregular rear wings, roof and collision meshes to buildings().
const stone='#f3e5c9',cream='#fff6df',trim='#643f35',glass='#394352',gold='#be903f'
const pi=Math.PI
function arch(p,x,y,z,r,depth){
 for(let i=0;i<14;i++){
  const a=pi*(i+.5)/14
  p.box(x+r*Math.cos(a),y+r*Math.sin(a),z,r*.24,.19,depth,cream,0,a+pi/2)
 }
}
function pane(p,x,y,z,w,h){
 p.box(x,y,z,w+.2,h+.2,.16,trim)
 p.box(x,y,z+.09,w,h,.06,glass,0,0,1)
 p.box(x,y,z+.15,.076,h,.08,trim)
 p.box(x,y+h*.23,z+.15,w,.08,.08,trim)
 p.box(x,y-h/2-.1,z+.09,w+.37,.15,.32,cream)
}
function turret(p,x,y,r){
 p.cyl(x,y/2,0,2*r,y,stone)
 for(const h of [4.3,7.95,y])p.cyl(x,h,0,2*r+.35,.24,trim)
 for(let i=-2;i<=2;i++){
  const a=i*.56
  const bay=p.frame(x+Math.sin(a)*r,0,Math.cos(a)*r,-a)
  for(const h of [6.1,9.75])pane(bay,0,h,.01,r*.42,2.4)
 }
 p.part('orb',x,y+.16,0,r*2.04,4.9,r*2.04,'#463438')
 for(let i=-2;i<=2;i++){
  const a=i*.72
  p.box(x+Math.sin(a)*r*.94,y+1,Math.cos(a)*r*.94,.67,.67,.15,'#7998ac',-a,pi/4)
 }
 p.cyl(x,y+3,0,.12,1.75,gold)
 p.part('orb',x,y+2.85,0,.62,.62,.62,gold)
 p.part('spire',x,y+4,0,.26,1.7,.26,trim)
}
export function hotelFront(art,id,base){
 const bristol=id===3138
 const p=bristol?art.place(-285,base,-964.5,Math.atan2(-31,12)):art.place(-297,base,-931.5,Math.atan2(-27,10))
 const width=bristol?33.25:28.8,h=bristol?15.1:11.8
 art.level(bristol?'hotel':'public',1250)
 art.identify(bristol?'МИРРОС Ле Бристоль':'проспект Победы, 9')
 p.box(0,h/2-.8,0,width,h+1.6,.42,stone)
 for(const y of [4.25,7.9,11.55,h]){
  p.box(0,y,.21,width+.16,.21,.55,trim)
  p.box(0,y+.2,.21,width+.23,.19,.69,cream)
 }
 for(const s of [-1,1])turret(p,s*(width/2-3),11.8,2.86)
 if(bristol){
  for(const s of [-1,1]){
   for(let j=0;j<3;j++){
    const x=s*(4.25+j*2.95)
    for(const y of [6,9.65,13.25]){
     pane(p,x,y,.28,1.54,2.36)
     arch(p,x,y+.65,.43,.85,.25)
    }
   }
   for(const x of [4.6,9.1,13.6]){
    pane(p,s*x,1.94,3,3.85,3.67)
    p.box(s*x,3.37,4,4.26,.16,2.5,'#ead7ba',0,0,0,.32)
    for(let j=-5;j<=5;j++)p.box(s*x+j*.38,3.47,4,.11,.04,2.5,'#a78167',0,0,0,.32)
    const b=s*(x+2.16)
    p.cyl(b,-.37,4.5,.94,2.19,trim)
    p.part('spire',b,1.53,4.5,1.42,2.44,1.42,'#486237')
   }
  }
  p.box(0,1.02,1.43,width,5.66,3.14,trim)
  p.box(0,8.2,.9,5.9,17.2,1.25,stone)
  p.box(0,16.78,.5,6.4,.44,3,trim)
  for(let i=-1;i<=1;i++)pane(p,i*1.55,8.27,1.63,1.45,7.2)
  p.sign(0,13.63,1.56,5,1.14,'Le Bristol','#896020',stone)
  p.sign(0,15.19,1.56,3,.67,'ОТЕЛЬ',trim,stone)
  pane(p,0,1.92,3.12,3.56,3.55)
  p.box(0,4,3.62,5.5,.19,2.5,trim)
 }else{
  for(let j=-4;j<=4;j++){
   const x=j*3.12,top=10.3+3.6*Math.cos(j*pi/9)
   pane(p,x,1.91,2.94,2.84,3.7)
   if(Math.abs(j)<3){
    pane(p,x,(top+4.4)/2,.36,3.01,top-4.4)
    p.box(x,8.15,.54,3.1,.15,.11,trim)
   }
   arch(p,x,2.47,4.05,1.55,.69)
  }
  for(let i=0;i<=9;i++){
   const x=(i-4.5)*3.12
   p.cyl(x,1.25,4.05,.57,2.58,cream)
   for(const y of [.18,2.46])p.box(x,y,4.05,.87,.32,.86,stone)
  }
  for(let i=0;i<=30;i++){
   const x=i*.52-7.8,y=10.3+3.6*Math.cos(x*pi/15.6)
   p.box(x,(y+9)/2,.66,.54,y-9,.06,glass)
   if(i%3===0)p.box(x,(y+9)/2,.72,.1,y-9,.1,trim)
   p.box(x,y,.1,.66,.45,1.35,cream,0,Math.atan(-.725*Math.sin(x*pi/15.6)))
  }
  p.box(0,1.54,1.42,width-.12,4.67,2.95,trim)
  p.box(0,4.18,2.2,width,.38,4.7,cream)
  for(let i=0;i<=80;i++)p.cyl((i-40)*.35,4.86,4.29,.135,.97,cream)
  p.box(0,5.34,4.29,width,.16,.34,stone)
  p.box(0,-.94,3.6,width,1.88,1.9,stone)
  for(let i=0;i<5;i++)p.box(0,-.91-i*.063,4.59+.27*i,width,1.82-i*.126,.33,trim)
 }
 art.identify(null)
}
