// Мира, 5 и 7. Восстановлены видимые со стороны улицы части фасадов.
// Глубина стоянки, размеры лоджий и цвет кладки приблизительные.
const {PI,atan2}=Math
export const clinicColors={1714:'#d4c691',2287:'#deb685',3578:'#dfbc7d',3597:'#e0bc75'}
export function clinicBays(){
 const slots=[]
 for(const z of [538,548])for(let x=-352;x<=-342;x+=3.28)slots.push([x,z,0,0,'hillside'])
 return slots
}
export function paintClinicCourt(c,r,real,fine){
 c.save();c.lineCap='butt';c.lineJoin='round';c.setLineDash([])
 function line(a,w,col){
  c.beginPath()
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.strokeStyle=col;c.lineWidth=w;c.stroke()
 }
 const tar=real?'#797879':'#8b8a88'
 line([-398,547,-374,544],5.55,tar)
 line([-388,551,-385,579],4.1,'#beb1a1')
 line([-390,541,-376,539],4.1,'#b8afa3')
 line([-354,543,-340,543],18,tar)
 line([-354,551,-341,551],3.3,tar)
 line([-348,551,-348,560,-342,566],4.8,tar)
 line([-356,543,-351,543],4.3,tar)
 line([-383,583,-372,582],5.8,tar)
 line([-461,535,-468,529],4.2,tar)
 line([-470,546,-476,541],4.5,tar)
 if(fine){
  for(let i=0;i<=4;i++){
   const x=-353.64+i*3.28
   for(const z of [535.4,545.55])line([x,z,x,z+5.1],.092,'#d9d6c6')
  }
  for(let i=0;i<13;i++){
   const z=551+i*2.15,x=-390+(z-551)*.112
   line([x,z,x+3.8,z-.42],.045,'#998f7d')
  }
 }
 c.restore()
}
export function clinicCourt(art,height){
 const at=(x,z,a=0)=>art.place(x,height(x,z),z,a)
 const cream='#f4e6cb',metal='#414041',glass='#556975',ochre='#d2a777'
 art.level('land',510)
 function windowBay(f,y,w,h){
  f.box(0,y,.18,w+.26,h+.22,.19,cream)
  f.box(0,y,.3,w,h,.1,glass,0,0,1)
  for(const u of [-1,1])f.box(u*w/6,y,.37,.06,h,.05,cream)
  f.box(0,y+h*.2,.37,w,.065,.056,cream)
  f.box(0,y-h/2-.09,.25,w+.32,.13,.53,cream)
 }
 // Сохраняем сквозной проход перед фасадом дома 7.
 for(let j=0;j<10;j++){
  const z=551.45+2.87*j,x=-387+(z-550)*.105,f=at(x,z,atan2(1,.105))
  f.box(0,2.75,0,2.93,7.72,.21,'#dbb381')
  for(const y of [.25,3.43,6.55])f.box(0,y,.14,2.91,.18,.36,y===.25?'#93775e':ochre)
  windowBay(f,5.07,1.56,1.97)
  if(j===5||j===6){
   f.box(0,1.46,.19,1.86,2.94,.27,'#886850')
   f.box(0,1.44,.36,1.51,2.73,.1,j===5?'#646869':glass)
   for(const u of [-1,1])f.box(u*1.07,1.51,.36,.25,3.1,.41,'#bf926f')
   f.box(0,2.26,.46,1.52,.095,.07,cream)
  }else windowBay(f,1.71,2.04,2.44)
  if(j===7){
   f.sign(0,3.21,.55,4.35,.81,'ЛОТОС','#37762d','#e2d0a9')
   f.sign(0,2.65,.56,3.66,.4,'СЕТЬ АПТЕК',metal,cream)
  }
  if(j>=8)for(let k=0;k<9;k++)f.box(0,.087+k*.182,.74,2.86,.17,.13,'#895438')
  if(j===2||j===8){
   f.box(-1.04,4.31,.5,.81,.58,.45,'#d3cdc0')
   for(let i=0;i<5;i++)f.box(-1.04,4.14+i*.08,.74,.62,.025,.03,'#7e817f')
  }
 }
 // Повторяющиеся секции остеклённых лоджий дома 5.
 for(let j=0;j<6;j++){
  const z=499+j*7.08,x=-380+(z-483)*7/59,f=at(x,z,atan2(59,7))
  f.box(0,1.23,.04,6.94,4.13,.24,'#827869')
  for(let k=-1;k<=1;k++)windowBay(f.frame(k*2.07,0,0),1.73,1.84,2.16)
  for(let k=0;k<4;k++){
   const y=4.95+k*3
   windowBay(f.frame(1.95,0,0),y,1.41,1.64)
   const g=f.frame(-1.24,y,0)
   g.box(0,-.9,.45,3.65,1.07,1.12,'#e5dfce')
   g.box(0,.97,.52,3.74,.17,1.13,cream)
   g.box(0,.29,.94,3.57,1.26,.12,j%2?glass:'#73818a')
   for(let i=-2;i<=2;i++)g.box(i*.87,.28,1.02,.071,1.29,.08,cream)
  }
 }
 for(const z of [536,541])for(let i=0;i<6;i++){
  const f=at(-389+i*1.53,z-i*.16)
  f.part('hedge',0,.31,0,2,.97,1.47,i%2?'#68913d':'#587835')
 }
 for(let i=0;i<6;i++){
  const f=at(-395+i*1.71,544.1-i*.19)
  f.cyl(0,.41,0,.11,.91,'#e4b036')
  f.cyl(0,.72,0,.12,.11,cream)
 }
 // Сетчатая ограда между парковкой и больничным проездом.
 for(let i=0;i<7;i++){
  const f=at(-339.6,534+i*2.74,PI/2)
  f.box(0,.86,0,.095,1.92,.095,metal)
  for(const y of [.14,1.69])f.box(1.37,y,0,2.76,.065,.08,metal)
  for(let k=0;k<7;k++){
   const u=k*.39
   f.rod(u,.14,0,u+.39,1.69,0,.023,metal)
   f.rod(u,1.69,0,u+.39,.14,0,.023,metal)
  }
 }
 const gate=at(-475,542,.68)
 for(const side of [-1,1]){
  gate.box(0,1.22,side*1.11,.16,2.61,2.19,'#743f31')
  gate.box(0,1.34,side*2.29,.43,3.19,.43,'#b89369')
 }
 for(const [x,z] of [[-467,534],[-470,538],[-478,548]]){
  const f=at(x,z)
  f.cyl(0,2.31,0,.36,5.09,'#635342')
  f.cyl(0,.56,0,.38,1.34,'#ded6be')
  for(let i=0;i<4;i++)f.part('hedge',Math.sin(i*1.61)*1.3,4.8+i*.51,Math.cos(i*1.61)*1.3,4.51,4.85,4.33,i%2?'#567639':'#486935')
 }
}
