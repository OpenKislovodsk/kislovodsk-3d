import {lamp} from './kurortNorth.js?v=2'
import {noStop} from './rebrova.js?v=2'
const {PI,atan2,hypot,ceil}=Math
const iron='#394c48',blue='#295173',chalk='#ebe6d8',stone='#c4a983'
function edges(roads,fn){
 const a=roads[457][2]
 for(let i=0;i<a.length-2;i+=2){
  const x=a[i],z=a[i+1],dx=a[i+2]-x,dz=a[i+3]-z,l=hypot(dx,dz)
  const pos=(u,w)=>[x+(dx*u-dz*w)/l,z+(dz*u+dx*w)/l]
  fn(i/2,pos,l,atan2(dz,dx))
 }
}
export function slopeBays(roads){
 const bays=[]
 edges(roads,(i,pos,l,a)=>{
  if(i<16||i>21)return
  for(let u=4;u<l-3;u+=6.8)bays.push([...pos(u,4.66),PI/2-a,0])
 })
 return bays
}
export function paintSlope(c,roads){
 edges(roads,(i,pos,l,a)=>{
  c.save();c.translate(...pos(0,0));c.rotate(a)
  if(i>=9&&i<=22){
   c.fillStyle='#d6c7af';c.fillRect(-.18,3.25,l+.36,4.86)
   if(i>=16&&i<=21){
    c.fillStyle='#84827e';c.fillRect(-.23,3.25,l+.46,2.63)
   }
  }
  if(i<23||i>=25){
   c.fillStyle='#fff9ed';c.fillRect(0,-.08,l,.16)
  }
  if(i===24){
   c.fillStyle='#dec59f';c.fillRect(-4,3.25,l+8,7.7)
  }
  if(i===25){
   c.beginPath();c.moveTo(11,3)
   for(let j=1;j<=12;j++)c.lineTo(11+j*1.55,j%2?.53:3)
   c.lineWidth=.17;c.strokeStyle='#edb425';c.stroke()
  }
  c.restore()
 })
}
export function vokzalSlope(art,height,roads){
 art.level('land',600)
 const at=(x,z,a=0)=>art.place(x,height(x,z),z,a)
 edges(roads,(i,pos,l,a)=>{
  function rail(w,col){
   const n=ceil(l/2.1),s=l/n
   for(let j=0;j<n;j++){
    const p=at(...pos(j*s,w),a),dy=height(...pos((j+1)*s,w))-height(...pos(j*s,w))
    p.box(0,.49,0,.085,1.13,.085,col)
    for(const y of [.2,.93])p.rod(0,y,0,s,y+dy,0,.062,col)
    for(const y of [.22,.91])p.rod(0,y,0,s,1.13-y+dy,0,.043,col)
   }
  }
  if(i>0&&i<6)rail(-3.72,blue)
  if(i>0&&i<9)rail(3.72,blue)
  if(i===6)for(const side of [-1,1])noStop(at(...pos(7,side*3.98),a+side*PI/2))
  if(i>=9&&i<=21){
   const n=ceil(l/2)
   for(let j=0;j<n;j++){
    const p=at(...pos((j+.5)*l/n,8.05),a)
    p.box(0,.37,0,l/n+.06,1.68,.58,stone)
    p.box(0,1.22,0,l/n+.06,.17,.71,chalk)
    if(!(j%3))p.box(0,.55,0,.62,1.72,.79,'#aa906d')
   }
   for(let u=4;u<l-1;u+=11){
    if(i!==15)lamp(at(...pos(u,6.65),a))
    if(i>=16){
     const p=at(...pos(u,10.9))
     p.cyl(0,1,0,.28,2.8,'#6f5341')
     for(let k=0;k<4;k++)p.part('spire',0,2.3+k*1.36,0,4.3-.69*k,3.7,4.3-.69*k,k%2?'#375a43':'#31503d')
    }
   }
  }
  if(i===23||i===25)rail(-3.67,'#6f7474')
 })
 const rock=at(15,-130,.79)
 for(const [x,y,w,h] of [[0,1.53,3,3.84],[-1.5,.6,1.7,2.25],[1,.73,1.86,2.32]])
  rock.part('orb',x,y,0,w,h,2.35,'#907969')
 rock.frame(0,0,0,PI).sign(0,1.86,1.18,1.74,.52,'ОСКОЛОК СКАЛЫ',chalk,iron)
 const stop=at(-192,-328,PI)
 stop.box(0,2.95,0,10,.23,2.65,iron)
 for(let i=-2;i<=2;i++){
  stop.box(2.25*i,1.4,-1,.14,3.1,.14,iron)
  if(i<2)stop.box(2.25*i+1.125,1.5,-1,2.14,2.61,.08,'#93aeb4')
 }
 stop.box(0,.49,-.51,8,.16,.56,'#875d42')
 for(const s of [-1,1])lamp(at(-192+s*5.6,-329))
 const park=at(-151,-338,1.57)
 park.cyl(0,1.3,0,.07,2.68,iron)
 park.sign(0,2.45,.06,.7,.74,'P',chalk,'#2357a4')
 const kiosk=at(-194,-351)
 kiosk.box(0,1.48,0,7,3.32,4,stone)
 kiosk.box(0,1.7,2,5.5,1.85,.13,'#455a64')
 kiosk.part('mansard',0,3.6,0,7.9,1.38,4.9,'#36854b')
 for(const x of [-186,-182,-178]){
  const p=at(x,-345)
  p.cyl(0,1,0,.25,2.32,'#694c3d')
  p.part('orb',0,2.6,0,3.17,2.9,3.17,'#5b793d')
 }
 for(let x=-169;x<=-150;x+=2)at(x,-329).part('hedge',0,.66,0,2.22,1.43,1.3,'#557742')
 for(let x=-235;x<=-205;x+=5){
  const p=at(x,-329)
  p.cyl(0,.34,0,1,.79,chalk)
  p.part('spire',0,1.64,0,1.04,2.24,1.04,'#48663b')
 }
 for(let x=-389;x<=-341;x+=2){
  const p=at(x,-326+(x+390)*-.027)
  p.box(0,.09,0,2,.25,.32,x%4===-1?chalk:iron)
  p.part('orb',0,.76,1.24,1.93,1.45,1.8,'#578047')
 }
}
