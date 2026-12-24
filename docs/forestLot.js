// Стоянка в конце лесного проезда. Размеры кармана и заполнение рядов
// ориентировочны. Середина нижнего ряда оставлена для въезда.
const {sin,cos,atan2,PI}=Math
const angle=atan2(-31,107),along=atan2(-18,57)
function point(u,v){
 return [2604+u*cos(angle)-v*sin(angle),2314.5+u*sin(angle)+v*cos(angle)]
}
export function forestBays(){
 const rows=[]
 for(let i=0;i<6;i++){
  const u=1.84+3.05*i
  rows.push([...point(u,3.45),-angle+(i===2?PI:0),2,'hillside'])
  if(i!==2&&i!==3)rows.push([...point(u,13.03),-angle+(i===1?0:PI),2,'hillside'])
 }
 for(const x of [2558,2565,2572,2579,2586,2595]){
  rows.push([x,2352-(x-2549)*18/57-4.87,-PI/2-along,0,'hillside'])
 }
 return rows
}
export function paintForestLot(c,r,real,fine){
 c.save()
 c.translate(2604,2314.5)
 c.rotate(angle)
 c.fillStyle=real?'#716e68':'#98948e'
 c.fillRect(0,0,18.95,16.1)
 c.fillRect(6.15,15.91,6.75,4.7)
 c.fillStyle=real?'#aeaaa0':'#d4ccb9'
 c.fillRect(-.17,0,.17,16.1)
 c.fillRect(18.95,0,.17,16.1)
 for(const x of [0,12.9])c.fillRect(x,16.1,6.05,.18)
 if(fine){
  c.fillStyle='#50453032'
  for(let i=0;i<6;i++){
   for(const d of [-.78,.78]){
    c.fillRect(1.71+i*3.05+d,1.3,.25,4.4)
    if(i!==2&&i!==3)c.fillRect(1.71+i*3.05+d,10.95,.25,4.4)
   }
  }
 }
 c.restore()
 c.save()
 c.translate(2549,2352)
 c.rotate(along)
 c.fillStyle=real?'#7c776f':'#a29d93'
 c.fillRect(5,-6.36,46,3.6)
 c.fillStyle=real?'#b6ada0':'#d6c7b9'
 c.fillRect(5,-6.54,46,.18)
 c.restore()
}
export function forestLot(art,height,r,p,b,trees){
 const steel='#81888a',light='#d7d7ce',black='#292d30'
 function at(u,v,turn=0){
  const [x,z]=point(u,v)
  return art.place(x,height(x,z),z,angle+turn)
 }
 art.level('land',460)
 // Stepped panels follow the slope, with a fine open grille above.
 const w=18.95/8
 for(let i=0;i<=8;i++){
  const q=at(i*w,0)
  q.box(0,.91,0,.134,2.34,.147,steel)
  q.box(0,2.11,0,.17,.082,.17,light)
  if(i===8)break
  const panel=at((i+.5)*w,0)
  panel.box(0,.54,0,w,1.84,.106,'#acaead')
  for(const y of [.13,1.43,2.01])panel.box(0,y,0,w,.078,.137,light)
  art.level('land',170)
  for(let j=-6;j<=6;j++)panel.box(w*j/14,1.72,0,.032,.55,.048,steel)
  art.level('land',460)
 }
 const lamp=at(-.8,10)
 lamp.cyl(0,2.37,0,.128,5.01,black)
 lamp.cyl(0,.29,0,.238,.88,black)
 lamp.box(0,4.76,0,.084,.082,3.64,black)
 for(const s of [-1,1]){
  lamp.box(0,4.8,1.62*s,.3,.13,.89,black)
  lamp.box(0,4.72,1.62*s,.24,.042,.77,'#f8f3de')
 }
 const post=at(-.54,14.92)
 post.cyl(0,1.34,0,.074,2.94,steel)
 for(const [d,z,color] of [[.82,0,'#bb342d'],[.685,.032,'#285698']])
  post.part('cyl',0,2.45,z,d,.047,d,color,0,0,0,PI/2)
 post.box(0,2.45,.067,.079,.701,.032,'#bb342d',0,PI/4)
 post.box(0,1.79,0,.8,.37,.046,light)
 for(const y of [1.73,1.84])post.box(0,y,.03,.48,.043,.018,steel)
 art.level('trees',770)
 for(const v of [2.1,4.9,7.7]){
  const q=at(-1.98,v)
  q.cyl(0,.65,0,.19,1.57,'#56412d')
  for(let k=0;k<6;k++){
   const d=2.19-k*.23
   q.part('hedge',0,1.36+k*1.05,0,d,2.82,d,k%2?'#47612f':'#3d592c',v+k)
  }
 }
 for(let i=0;i<5;i++){
  const q=at(i*4.5,-14.2-(i%2)*1.6)
  q.cyl(0,1.34,0,.33,3.28,'#534530')
  for(let j=0;j<7;j++){
   const radius=5.42-.65*j
   q.part('spire',0,2.59+1.11*j+sin(i)*.57,0,radius,3.5,radius,j%2?'#365e49':'#2f5145',i+j)
  }
 }
 art.level('land')
}
