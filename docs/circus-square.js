// Local axes along Pobedy towards the north and across it towards the circus.
const angle=Math.atan2(-64,17),c=Math.cos(angle),s=Math.sin(angle)
export function circusPaving(x,z){
 const u=c*(x+84)+s*(z+1505),w=c*(z+1505)-s*(x+84)
 return u>=-2&&u<=88&&w>=10&&w<=64
}
export function paintCircus(ctx){
 ctx.save()
 ctx.translate(-84,-1505)
 ctx.rotate(angle)
 ctx.fillStyle='#c5bcaa'
 ctx.fillRect(2,10,86,54)
 ctx.fillRect(-21,10,24,7)
 ctx.fillRect(-16,-14,126,4)
 ctx.fillRect(78,10,32,3)
 ctx.fillStyle='#b6a188'
 ctx.fillRect(46,13,31,8)
 ctx.fillStyle='#b5afa0'
 ctx.fillRect(62,-26,7,19.6)
 ctx.fillStyle='#ac9d88'
 for(let u=18;u<=87;u+=6)ctx.fillRect(u,10,.36,54)
 for(let w=12;w<64;w+=6)ctx.fillRect(18,w,70,.36)
 ctx.fillStyle='#898884'
 ctx.fillRect(2,14,15,43)
 ctx.fillStyle='#767573'
 ctx.fillRect(-2,6.4,4,54)
 ctx.fillStyle='#d8d6c9'
 for(let w=16;w<=56;w+=2.65)ctx.fillRect(11.8,w,5,.11)
 ctx.restore()
}
export function circusSquare(art,height){
 function at(u,w,b=0){
  const x=-84+c*u-s*w,z=-1505+s*u+c*w
  return art.place(x,height(x,z),z,angle+b)
 }
 art.level('public',650)
 for(let i=0;i<12;i++){
  const p=at(20+i*2.2,14)
  p.box(0,.14,0,2.2,.8,.56,i%2?'#a99a85':'#b2a18c')
  p.box(0,.59,0,2.2,.11,.72,'#ded5be')
 }
 for(let i=0;i<6;i++){
  const p=at(77.5+1.9*i,14)
  p.box(0,.17,0,1.9,.85,.57,'#aa9983')
  p.box(0,.61,0,1.9,.12,.72,'#d6cebb')
 }
 for(let i=0;i<8;i++){
  const p=at(86.8+i*2.5,7.05)
  p.cyl(0,.51,0,.083,1.18,'#485251')
  for(const y of [.18,.96])p.box(1.25,y,0,2.5,.052,.052,'#535f59')
  for(const y of [.18,.96])p.rod(0,y,0,2.5,1.14-y,0,.044,'#535f59')
 }
 const booth=at(37,19.7,Math.PI)
 booth.box(0,1.24,0,10,3.22,3.7,'#eeeae0')
 booth.box(0,2.96,0,10.8,.28,4.8,'#dad8ce')
 for(let i=-4;i<=4;i++){
  booth.box(i,1.65,1.87,.92,1.48,.09,'#466472')
  booth.box(i,.89,2,.99,.08,.37,'#a59f95')
 }
 booth.box(0,2.85,2.39,3,.57,.14,'#eeeae0')
 booth.sign(0,2.85,2.47,2.8,.49,'КАССА','#872b26','#eeeae0',true)
 const steel='#888a88'
 const limit=at(22,7.8,Math.PI/2)
 limit.cyl(0,1.72,0,.074,3.55,steel)
 limit.box(0,2.22,.084,.82,.29,.04,'#afb1af')
 limit.part('cyl',0,2.8,.08,.76,.08,.76,'#b02620',0,0,0,Math.PI/2)
 limit.part('cyl',0,2.8,.13,.63,.04,.63,'#ffffff',0,0,0,Math.PI/2)
 limit.sign(0,2.8,.16,.49,.34,'40','#222','#fff',true)
 // Children crossing warning above the speed limit.
 for(let i=0;i<14;i++){
  const w=.96-i*.066
  limit.box(0,3.29+i*.058,.08,w,.059,.05,'#bd2c25')
  if(i&&w>.2)limit.box(0,3.29+i*.058,.11,w-.19,.059,.02,'#ffdf59')
 }
 for(const [u,k] of [[-.115,.78],[.064,1]]){
  const figure=limit.frame(u,3.38,.139)
  figure.part('orb',0,.36*k,0,.079*k,.079*k,.04,'#222')
  for(const [x,y,a,b] of [[0,.31,.05,.15],[0,.27,-.1,.17],[0,.27,.12,.22],[.05,.15,-.07,0],[.05,.15,.18,.04]])
   figure.rod(x*k,y*k,0,a*k,b*k,0,.04*k,'#222')
 }
 limit.sign(0,2.22,.11,.82,.29,'300 м','#222','#fff',true)
 const park=at(11,8,Math.PI/2)
 park.cyl(0,1.33,0,.071,2.7,steel)
 park.box(0,2.54,.042,.74,.74,.03,'#afb1af')
 park.sign(0,2.54,.06,.72,.72,'P','#fff','#2557a1',true)
 const diamond=at(-8,-7.9,-Math.PI/2)
 diamond.cyl(0,1.36,0,.072,2.8,steel)
 diamond.box(0,2.56,.08,.64,.64,.05,'#fff',0,Math.PI/4)
 diamond.box(0,2.56,.11,.49,.49,.02,'#f4c424',0,Math.PI/4)
 art.level('trees',620)
 for(let i=0;i<8;i++){
  const p=at(48+i*5.05,7.84)
  p.cyl(0,.92,0,.096,1.94,'#705340')
  p.part('orb',0,2.07,0,1.61,1.43,1.61,i%2?'#697536':'#656434')
  for(let j=0;j<6;j++)p.part('hedge',.58*Math.cos(j*1.047),2.1,.58*Math.sin(j*1.047),.58,.73,.58,j%2?'#737638':'#686532')
 }
 for(let u=78;u<89;u+=2.7){
  const p=at(u,15.8)
  p.cyl(0,.94,0,.2,2.1,'#54432d')
  p.part('orb',0,2.06,0,3,2.21,3,'#546429')
 }
 const poplar=at(93,9.18)
 poplar.cyl(0,5.1,0,.5,10.35,'#64523a')
 for(let i=0;i<17;i++){
  const a=i*2.4,r=1.31-i*.065
  poplar.part('hedge',r*Math.sin(a),5.1+i*.86,r*Math.cos(a),2.65-i*.073,5.6,2.65-i*.073,i%2?'#385c2c':'#486a32')
 }
 for(let u=28;u<=43;u+=3){
  const p=at(u,15.6)
  p.cyl(0,.56,0,.14,1.15,'#635239')
  p.part('orb',0,1.31,0,1.96,1.61,1.96,'#53723b')
 }
 for(let w=22;w<=35;w+=3){
  const p=at(7,w)
  p.part('cup',0,.36,0,1.39,.81,1.39,'#ac4432')
  p.part('spire',0,1.7,0,1.17,2.3,1.17,'#335a43')
 }
}
