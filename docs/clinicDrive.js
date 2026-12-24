// Больничный проезд. Длина пандуса, высоты и границы посадок оценочные.
const {sin,cos,PI,atan2,hypot,ceil}=Math
const iron='#303236',white='#ecebe0',glass='#445760',pipe='#e3ad29'
const park=[-377,598,-349,587.62,-339,574,-333.2,565.92]
const street=[-331,526,-333.8,499]
export function clinicDriveBays(){
 return [528.5,535,541.5].map(z=>[-333.32+(z-535)*.103,z,atan2(1,9.7),0,'hillside'])
}
export function paintClinicDrive(c,r,real,fine){
 c.save();c.lineJoin='round';c.lineCap='butt';c.setLineDash([])
 const asphalt=real?'#747578':'#898d90'
 function line(a,w,col){
  c.beginPath()
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.lineWidth=w;c.strokeStyle=col;c.stroke()
 }
 line(park,3.87,'#aaa698')
 line([-352,575,-350,570,-341,557,-337,549],3.07,'#b6b2a6')
 line([-334.5,525,-332.3,545],2.72,asphalt)
 line([-331,525,-338,512,-338,501],10,asphalt)
 line([-326.3,545,-330.6,499],2.26,'#bdb5a7')
 line(street,4.78,asphalt)
 line(r[486][2].slice(2),4.67,asphalt)
 line([-379,589,-375,588],5.9,asphalt)
 if(fine){
  line([-379.2,595.32,-350.66,584.88,-338,567.75],.14,white)
  line([-377,591.66,-353,582.86],.21,white)
  line([-325.4,545,-329.63,500],.17,white)
  c.setLineDash([1,.75])
  line([-333.52,525,-331.5,545],.1,white)
 }
 c.restore()
}
function clinic(f,height){
 const wall='#aba9a0',base='#8c7767'
 f.box(0,2.11,-5.5,31,9.45,11,wall)
 f.box(0,-.03,0,31,3.2,.19,base)
 f.box(0,6.87,-5.5,31.56,.23,11.56,'#666562')
 f.box(0,7.12,.04,31.45,.42,.27,wall)
 for(let i=-4;i<=4;i++){
  for(const y of [2.84,5.46]){
   const q=f.frame(i*3.36,y,0)
   if(i===-3&&y<3){
    q.box(0,-.15,.08,1.6,2.31,.17,white)
    q.box(0,-.15,.19,1.39,2.12,.08,'#604e45')
    q.box(0,1.16,.74,2.44,.14,1.72,'#715d51')
   }else{
    q.box(0,0,.06,1.45,1.76,.14,white)
    for(const s of [-1,1])q.box(s*.347,0,.14,.624,1.59,.08,glass,0,0,1)
    q.box(0,.44,.19,1.4,.066,.055,white)
    q.box(0,-.91,.14,1.66,.092,.31,white)
   }
  }
 }
 // Две непрерывные линии перил вдоль наклонной площадки.
 const ramp=f.frame(-10.08,1.54,1.25)
 ramp.box(0,-.09,0,2.5,.2,2.58,base)
 const [X,Y,Z]=ramp.world(17.24,0,0)
 const rise=Y-height(X,Z)+.04
 ramp.box(9.24,-rise/2-.09,0,hypot(16,rise),.19,2.5,'#a18d7f',0,-atan2(rise,16))
 for(let i=0;i<=10;i++){
  const x=1.24+i*1.6,y=-rise*i/10
  ramp.box(x,y-1.22,0,.23,2.36,2.33,base)
  for(const s of [-1,1]){
   ramp.cyl(x,y+.48,s*1.2,.06,1.05,iron)
   if(i<10)for(const h of [.43,.98])ramp.rod(x,y+h,s*1.2,x+1.6,y+h-rise/10,s*1.2,.062,iron)
  }
 }
}
export function clinicDrive(art,height){
 const at=(x,z,a=0)=>art.place(x,height(x,z),z,a)
 art.level('land',570)
 for(let i=2;i<park.length;i+=2){
  const x=park[i-2],z=park[i-1],dx=park[i]-x,dz=park[i+1]-z
  const n=ceil(hypot(dx,dz)/3.34),w=hypot(dx,dz)/n
  for(let k=0;k<n;k++){
   const t=k/n,u=x+t*dx,v=z+t*dz
   const f=at(u,v,atan2(dz,dx)),dy=height(u+dx/n,v+dz/n)-height(u,v)
   f.box(w/2,dy/2,.04,w+.03,.59,.34,'#9e927e',0,atan2(dy,w))
   f.box(0,1.01,0,.113,2.16,.113,iron)
   f.part('orb',0,2.14,0,.16,.16,.16,iron)
   for(const h of [.41,1.74,1.95])f.rod(0,h,0,w,h+dy,0,.071,iron)
   for(let j=1;j<10;j++){
    const a=w*j/10,b=dy*j/10
    f.box(a,b+1.21,0,.042,1.71,.043,iron)
    if(j===5)for(const s of [-1,1])for(const d of [-1,1])f.rod(a,b+1+s*.46,0,a+d*w*.19,b+1+d*dy*.19,0,.041,iron)
   }
   f.rod(0,.54,-.23,w,dy+.54,-.23,.131,pipe)
  }
 }
 const cabinet=at(-375,596.52,-.355)
 cabinet.box(0,1.08,0,2.19,1.24,.59,pipe)
 for(const s of [-1,1]){
  cabinet.box(.82*s,.25,0,.09,.85,.09,pipe)
  cabinet.box(.53*s,1.06,-.304,1.02,1.14,.04,'#e9bb42')
  for(let i=0;i<3;i++)cabinet.box(.53*s,1.39+i*.048,-.33,.38,.015,.01,iron)
 }
 for(let i=0;i<12;i++){
  const x=-369+i*1.2,f=at(x,585.46-i*.44,-.351)
  f.box(0,.74,0,1.33,2.62,.085,'#899497')
  f.box(-.61,.95,0,.073,2.33,.13,iron)
  for(let j=-3;j<=3;j++)f.box(j*.16,1.01,.049,.056,2.02,.048,'#a0a9a8')
 }
 const hut=at(-350.8,573.88,-.947)
 hut.box(0,1,0,3.39,3.47,2.57,'#596a64')
 hut.part('pyr',0,3.14,0,4.22,.95,3.28,'#315342')
 for(const s of [-1,1]){
  hut.box(0,1.72,s*1.3,3.12,1.37,.09,glass,0,0,1)
  for(let j=-2;j<=2;j++)hut.box(j*.747,1.74,s*1.36,.06,1.43,.075,white)
  hut.box(s*1.705,1.72,0,.07,1.29,2.29,glass)
 }
 for(let j=0;j<6;j++){
  const f=at(-338.5+j*.37,544-j*3.09)
  for(let k=0;k<3;k++)f.part('hedge',0,.63+k*1.06,0,1.6-k*.34,2.09,1.61-k*.34,k===1?'#3c6441':'#33583a')
 }
 for(const x of [-337,-324]){
  const f=at(x,551)
  f.cyl(0,2.87,0,.34,6.21,'#85837e')
  f.box(0,5.93,0,.53,.22,1.5,iron)
 }
 const tube=at(-337,551)
 for(const s of [-1,1]){
  const z=s*.31
  tube.rod(0,6.26,z,13,6.26,z,.48,'#a8abad')
  for(const x of [0,13]){
   tube.rod(x,6.26,z,x,3.1,z,.48,'#a8abad')
   tube.rod(x,3.1,z,x,3.1,-22+z,.48,'#a8abad')
   for(let i=1;i<=6;i++){
    const v=-i*3.57+z
    tube.cyl(x,1.21,v,.15,3.89,'#8e8174')
    tube.cyl(x,2.87,v,.47,.11,iron)
   }
   tube.cyl(x,1.17,-22+z,.47,4.19,'#a8abad')
  }
  for(let j=0;j<=6;j++)tube.rod(j*2+.44,6.26,z,j*2+.52,6.26,z,.53,'#707377')
 }
 for(let i=0;i<5;i++){
  const f=at(-320-i%2*2.03,555-i*5.22)
  f.cyl(0,3.08,0,.28,6.48,'#eee6d6')
  for(let j=0;j<9;j++)f.box(.079*sin(j),j*.46,.114,.19,.08,.071,iron)
  for(let j=0;j<4;j++){
   const x=cos(j*1.7)*1.36,z=sin(j*1.7)*1.41
   f.rod(0,3,0,x,5.5+j*.52,z,.15,'#e2d7c4')
   f.part('hedge',x,6+j*.62,z,3.4,4.8,3.41,j%2?'#617c42':'#7b924a')
   f.part('hedge',x*1.6,.44,z*1.5,1.6,1.15,1.44,j%2?'#688444':'#446935')
  }
 }
 clinic(at(-322.3,508,1.467),height)
}
