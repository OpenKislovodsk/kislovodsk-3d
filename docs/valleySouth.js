// Аллея к югу от Долины роз. Интервалы посадок и размеры деталей
// оценены по уличным видам, положение рядов следует осям карты.
import {parallel} from './parkLane.js?v=2'
const {hypot,floor,sin,cos,PI}=Math
function axis(r){
 const a=[]
 for(const i of [925,394,2968]){
  const b=r[i][2]
  for(let j=b.length-(a.length?4:2);j>=0;j-=2)a.push(b[j],b[j+1])
 }
 return a
}
export function valleySouthPath(r){
 const a=parallel(axis(r),6.25)
 // Join the two existing cross paths, along the west side.
 return [1367,578,...a.slice(2,-4),1394.75,816.26]
}
export function paintValleySouth(c,r,real,fine){
 c.save()
 c.lineJoin='round';c.lineCap='butt';c.setLineDash([])
 function line(a,w,col){
  c.beginPath()
  for(let j=0;j<a.length;j+=2)c.lineTo(a[j],a[j+1])
  c.lineWidth=w;c.strokeStyle=col;c.stroke()
 }
 const a=axis(r),sand=valleySouthPath(r)
 line(sand,2.15,'#9a6044')
 line(sand,1.95,real?'#bf7955':'#d5865d')
 line(sand,1.35,real?'#c98660':'#da9064')
 line([1405,768,1404,806],2.25,real?'#a79681':'#bba88e')
 line(a,4.85,'#b6b1a5')
 line(a,4.58,real?'#717174':'#929292')
 line(parallel(a,.66),fine?.11:.16,'#faf6ea')
 if(fine){
  for(const z of [630,693,773,807]){
   const x=point(a,z,1.46)[0]
   c.save();c.translate(x,z)
   for(const s of [-1,1]){
    c.beginPath();c.arc(0,s*.53,.22,0,PI*2);c.strokeStyle='#e7dfd0';c.lineWidth=.047;c.stroke()
   }
   line([0,-.53,.21,-.13,.21,.38,0,.03,0,-.53],.044,'#e7dfd0')
   line([0,.03,.34,-.23],.05,'#e7dfd0')
   line([0,.53,.33,.26],.05,'#e7dfd0')
   c.restore()
  }
 }
 c.restore()
}
// Intersect a parallel with the requested northing.
function point(a,z,d){
 const b=parallel(a,d)
 let j=2
 while(j+2<b.length&&b[j+1]<z)j+=2
 return [b[j-2]+(b[j]-b[j-2])*(z-b[j-1])/(b[j+1]-b[j-1]),z]
}
export function valleySouth(art,height,r,p,b){
 const a=axis(r),silver='#898d8a',iron='#353e42',white='#fcfaf1'
 const ways=[...r,...p,[1.95,'',valleySouthPath(r)]].filter(([,,path])=>
  path.some((x,i)=>!(i%2)&&x>1330&&x<1450&&path[i+1]>540&&path[i+1]<880))
 function clear(x,z,d,row=false){
  for(const [w,,path] of ways)for(let j=2;j<path.length;j+=2){
   const dx=path[j]-path[j-2],dz=path[j+1]-path[j-1],u=x-path[j-2],v=z-path[j-1]
   const t=Math.max(0,Math.min(1,(u*dx+v*dz)/(dx*dx+dz*dz||1)))
   if(hypot(u-t*dx,v-t*dz)<w/2+(row&&(w===1.95||path===r[394][2]||path===r[925][2])?1.39:d))return false
  }
  return true
 }
 function at(x,z,yaw=0){
  const i=floor(x/20)*20,j=floor(z/20)*20,u=(x-i)/20,v=(z-j)/20
  const y=u+v<=1?height(i,j)*(1-u-v)+height(i+20,j)*u+height(i,j+20)*v:
   height(i+20,j+20)*(u+v-1)+height(i+20,j)*(1-v)+height(i,j+20)*(1-u)
  return art.place(x,y,z,yaw)
 }
 art.level('trees',960)
 for(const side of [-1,1]){
  const end=side===1?816:708
  for(let z=side===1?621:589;z<end;z+=3.37){
   const x=point(a,z,side>0?3.75:-4.15)[0]
   if(z>751&&z<771||!clear(x,z,1.94,true))continue
   const f=at(x,z),h=7.96+.55*sin(z),d=2.22+.08*cos(z)
   f.cyl(0,.7,0,.19,2.1,'#624b37')
   f.part('stone',0,h*.43,0,d,h*.78,d,'#284928')
   f.part('hedge',0,h*.67,0,d*.83,h*.66,d*.83,'#345834')
   for(let i=0;i<6;i++){
    const k=z+i*PI/3,dy=i%2*.17
    f.part('hedge',.67*cos(k),h*(.37+dy),.67*sin(k),1.06,h*.62,1.06,
     ['#2e5329','#406433','#30572f'][i%3],k)
   }
  }
 }
 for(const [x,z] of [[1367,590],[1372,600],[1377,609],[1381,615],[1384,607],[1375,614]]){
  if(!clear(x,z,.75))continue
  const f=at(x,z)
  f.cyl(0,5.6,0,.41,11.78,'#835338')
  for(let i=0;i<6;i++){
   const k=z+i*2.4,u=2.22*cos(k),w=2.22*sin(k)
   f.rod(0,5.8+i*.79,0,u,8+i*.74,w,.154,'#825136')
   f.part('stone',u,8.47+i*.74,w,4.56,3.54,4.39,i%2?'#3d5930':'#345336')
  }
 }
 art.level('land',630)
 for(const z of [598,635,668,695,726,752,782,812]){
  const x=point(a,z,-3.13)[0]
  if(!clear(x,z,.41))continue
  const f=at(x,z)
  f.cyl(0,3.21,0,.119,6.92,silver)
  f.cyl(0,.28,0,.21,.83,'#626662')
  f.rod(0,6.51,0,-1.24,6.96,0,.076,silver)
  f.box(-1.35,6.97,0,.79,.14,.27,iron)
  f.box(-1.35,6.89,0,.61,.043,.22,'#ffefc8',0,0,1)
 }
 for(const s of [-1,1]){
  const f=at(...point(a,805,2.79*s))
  for(const u of [-.36,.36]){
   f.cyl(u,.32,0,.073,.92,iron)
   f.cyl(u,.58,0,.077,.11,white)
  }
  f.box(0,.77,0,.78,.082,.081,iron)
  f.box(0,.77,0,.42,.084,.084,white)
 }
 const pier=at(1409,800)
 pier.box(0,1.18,0,.91,2.87,.92,'#ac8269')
 for(let i=0;i<22;i++)for(const w of [-1,1]){
  const f=pier.frame(0,0,0,w<0?0:PI)
  f.box(-.21,.07+i*.12,.47,.46,.108,.06,i%3?'#ad633e':'#bd7548')
  f.box(.25,.07+i*.12,.47,.436,.108,.06,i%2?'#aa5a3c':'#ae6034')
 }
 pier.box(0,2.73,0,1.13,.15,1.14,'#734c3d')
 pier.part('pyr',0,2.9,0,1.13,.21,1.14,'#774637')
 const sign=at(1404.61,817.49,PI-.27)
 sign.cyl(0,1.04,0,.067,2.47,silver)
 for(const [z,d,col] of [[0,.66,white],[.035,.61,'#2459a6']])sign.part('cyl',0,2.23,z,d,.05,d,col,0,0,0,PI/2)
 for(const u of [-.146,.146])for(let i=0;i<12;i++){
  const t=i*PI/6
  sign.rod(u+.079*cos(t),2.19+.079*sin(t),.074,u+.079*cos(t+PI/6),2.19+.079*sin(t+PI/6),.074,.014,white)
 }
 for(const [u,y,v,w] of [[-.146,2.19,-.05,2.31],[-.05,2.31,0,2.19],[0,2.19,-.146,2.19],[0,2.19,.092,2.28],[.092,2.28,-.05,2.28],[.146,2.19,.063,2.35],[.063,2.35,.127,2.35]])sign.rod(u,y,.074,v,w,.074,.017,white)
 const marker=at(1406.5,816.9,PI-.25)
 marker.box(0,1.01,0,.23,2.31,.23,'#755235')
 marker.box(0,1.69,0,.46,1.08,.28,white)
 marker.part('pyr',0,2.3,0,.62,.16,.44,iron)
 marker.sign(0,1.92,.15,.39,.25,'№ 2Б',iron,white,true)
 marker.sign(0,1.53,.15,.31,.33,'↑','#286455',white,true)
 art.level('land')
}
