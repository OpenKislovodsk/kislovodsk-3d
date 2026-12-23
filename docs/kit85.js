// Проспект Победы, 85. Центр закруглённого угла контура 2511.
// Ось u вдоль проспекта на север, w поперёк в сторону дороги.
const x=266,z=-2905,yaw=-1.32
const {PI,sin,cos}=Math
const silver='#d3d3ce',rim='#eae9e0',steel='#8e9698',ink='#273337',blue='#205899',red='#cf432e'

export function paintKit85(c){
 c.save()
 c.translate(x,z)
 c.rotate(yaw)
 c.fillStyle='#aaa49b'
 c.fillRect(-34.5,-28,19,29)
 c.fillRect(-30,-2,6,10)
 c.fillStyle='#c4b7a3'
 c.fillRect(-17,-23.4,18.4,29.6)
 c.fillRect(-16,5.75,52.6,2.14)
 c.fillStyle='#aca08d'
 for(let j=-22;j<6;j++)c.fillRect(-17,j,12,.04)
 c.fillStyle='#f4efe3'
 for(const [u,n] of [[-34.2,8],[-24.5,7]]){
  for(let j=0;j<=n;j++)c.fillRect(u,-26.13+j*2.86,4.9,.14)
 }
 c.restore()
}

export function kit85(art,height){
 art.identify('ТЦ «КИТ» · проспект Победы, 85')
 art.level('public',1200)
 const base=height(x-1,z+6),p=art.place(x,base,z,yaw)
 function ground(u,w,b=0){
  const [X,,Z]=p.world(u,0,w)
  return art.place(X,height(X,Z),Z,yaw+b)
 }
 // The tapered rear wall follows the angle of Naberezhnaya.
 function block(u,w,l,d){
  p.box(u,6.6,w,l,17.2,d,silver)
  p.box(u,15.24,w,l,.12,d,'#898f8f')
 }
 block(18,.15,36,12)
 block(6.5,-13.2,23,15)
 block(12.46,-22.4,12.18,3.8)
 for(let i=0;i<18;i++){
  const edge=-19.3+i
  block(18.5+i,(edge-5.72)/2,1.04,Math.max(.5,-5.72-edge))
 }
 const rear=p.frame(27,0,-11.05,PI+.80)
 rear.box(0,6.6,0,24.82,17.2,.78,silver)
 for(const [face,span] of [[rear,23.8],[p.frame(36,0,2,-PI/2),7.65],[p.frame(12,0,-24.27,PI),11.8]]){
  for(let j=0;j<4;j++){
   face.box(0,2.34+j*3.29,.43,span,1.89,.11,'#424f58')
   for(let u=-span/2;u<=span/2;u+=1.67)face.box(u,2.34+j*3.29,.51,.078,1.91,.07,silver)
  }
 }
 // Curtain wall with separate horizontal transoms on each level.
 function curtain(f,width,k){
  for(let i=0;i<4;i++){
   const y=2.16+3.29*i
   f.box(0,y,0,width,2.93,.12,(i+k)%3?'#354552':'#394d5e',0,0,i===0?1:0)
   f.box(0,y,.076,width,.061,.064,rim)
   f.box(0,y+1.63,0,width,.38,.19,silver)
  }
  f.box(-width/2,7.05,.085,.075,13.2,.11,rim)
  if(k%4===0)f.box(0,7.03,.09,.31,13.42,.16,silver)
  f.box(0,14.49,0,width,1.41,.22,silver)
  f.box(0,15.2,0,width,.09,.3,steel)
  f.box(0,-.1,0,width,1.45,.18,'#643f39')
 }
 for(let i=0;i<24;i++)curtain(p.frame(i*1.5+.75,0,6.23),1.505,i)
 for(let i=0;i<10;i++)curtain(p.frame(-5.14,0,-20+i*1.5,PI/2),1.505,i)
 p.cyl(0,6.76,0,12,17.3,silver)
 p.cyl(0,15.43,0,11.89,.12,'#899194')
 for(let i=0;i<12;i++){
  const a=(i+.5)*PI/16
  curtain(p.frame(-6.12*sin(a),0,6.12*cos(a),a),1.225,i+2)
 }
 const corner=p.frame(0,0,0,1.08)
 corner.box(0,14.55,6.12,6.96,1.68,.41,silver)
 corner.sign(0,14.55,6.34,6.74,1.54,'ФИТНЕС',red,silver,true)
 for(const u of [-1.64,0,1.64])corner.cyl(u,16.21,4,.078,1.95,steel)
 corner.box(0,16.94,4,5.03,.085,.13,steel)
 for(const [i,ch] of [...'КИТ'].entries()){
  corner.box((i-1)*1.61,17.53,4,1.59,1.73,.09,steel)
  corner.sign((i-1)*1.61,17.53,4.06,1.58,1.72,ch,i===1?red:blue,silver,true)
 }
 art.level('public',570)
 for(let i=0;i<5;i++)corner.box(0,-.47+i*.14,7.56-i*.14,5.67,1.26,3.42-i*.28,'#bba997')
 for(const side of [-1,1]){
  for(const w of [7.97,9.2])corner.cyl(side*2.68,1.54-(w-7.97)*.46,w,.065,1.23,steel)
  corner.rod(side*2.68,2.17,7.94,side*2.68,1.54,9.31,.072,rim)
  corner.box(side*.69,2.25,6.35,1.36,2.9,.17,steel)
  corner.box(side*.69,2.25,6.46,1.24,2.76,.07,'#263541')
  corner.cyl(side*.16,2.12,6.55,.048,.62,rim)
 }
 corner.box(0,4.02,6.29,5.71,.82,.43,ink)
 corner.sign(0,4.02,6.52,5.52,.81,'КИТ    АПТЕКА',rim,ink,true)
 const awning=p.frame(-5.2,0,-13.85,PI/2)
 awning.box(0,3.29,1.77,13.92,.22,3.77,ink,0,0,0,.12)
 for(let i=-6;i<=6;i+=3)awning.cyl(i,1.18,3.47,.086,3.6,steel)
 for(let i=-6;i<6;i++){
  awning.rod(i,1.25,3.48,i+1,1.25,3.48,.06,rim)
  awning.rod(i,.34,3.48,i+1,1.25,3.48,.046,rim)
  awning.rod(i,1.25,3.48,i+1,.34,3.48,.046,rim)
 }
 const pylon=ground(-19,3.2,PI/2)
 pylon.box(0,2.54,0,1.93,5.29,.38,steel)
 for(const [i,t] of ['КИТ','ФИТНЕС','АПТЕКА','ОДЕЖДА','СУПЕРМАРКЕТ'].entries()){
  pylon.box(0,4.66-i*.83,.21,1.82,.78,.11,rim)
  pylon.sign(0,4.66-i*.83,.273,1.8,.76,t,i%2?red:blue,rim,true)
 }
 const park=ground(-17,-8,PI/2)
 park.cyl(0,1.33,0,.097,2.99,steel)
 park.box(0,2.61,.06,.87,.87,.1,rim)
 park.sign(0,2.61,.12,.78,.78,'P','#fff',blue,true)
 art.identify(null)
}
