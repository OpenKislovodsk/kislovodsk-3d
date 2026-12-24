// The restaurant complex encloses the east edge of the fountain square.
// The bay runs north–south. Its colonnade opens west towards the fountain.
const {hypot,atan,PI,sin,cos,sqrt}=Math
const limestone='#d8c7ac', trim='#f1e9d4', ivory='#f2ecdd', rust='#a79077'
const glass='#304b4e', iron='#4b5554', roof='#555a5b', paving='#a49781'
export const vysotaFootprints=new Set([2366,17509])

const half=18.2
const curve=u=>1.22+6.45*(u/half)**2
const tangent=u=>atan(12.9*u/(half*half))
function window(p,y,w,h,lit=0){
 p.box(0,y,.018,w,h,.13,glass,0,0,lit)
 for(const x of [-w*.5,0,w*.5])p.box(x,y,.104,.075,h+.12,.102,iron)
 for(const v of [y-h*.5,y+h*.5])p.box(0,v,.11,w+.11,.083,.117,iron)
}
function column(p,height){
 p.box(0,.78,0,1.08,.41,1.04,limestone)
 p.box(0,1.035,0,.88,.135,.88,trim)
 p.part('cup',0,1.20,0,.65,.24,.65,ivory)
 p.cyl(0,(height+1.27)*.5,0,.43,height-1.27,ivory)
 for(let j=0;j<10;j++){
  const a=j*PI/5
  p.rod(.215*cos(a),1.38,.215*sin(a),.204*cos(a),height-.44,.204*sin(a),.032,'#e1d9c6')
 }
 p.cyl(0,height-.26,0,.64,.37,ivory)
 for(let j=0;j<8;j++){
  const a=j*PI/4
  p.part('orb',.26*cos(a),height-.11,.26*sin(a),.24,.30,.24,ivory)
 }
 p.box(0,height+.11,0,.76,.21,.76,trim)
}
function stairs(p,width){
 for(let i=0;i<5;i++){
  const h=.155*(i+1)
  p.box(0,h/2,1.38-i*.301,width,h,.33,paving)
  p.box(0,h+.016,1.50-i*.301,width+.05,.043,.17,trim)
 }
}
function balustrade(p,width){
 p.box(0,.65,0,width,.21,.39,limestone)
 p.box(0,1.48,0,width+.04,.13,.31,trim)
 for(let x=-width/2+.22;x<width/2;x+=.27){
  p.part('cup',x,1.071,0,.145,.49,.145,ivory)
  p.cyl(x,.94,0,.126,.19,trim)
 }
}
function endPier(p){
 p.box(0,4.55,0,1.9,8.18,1.8,limestone)
 for(let j=0;j<17;j++)p.box(0,1+j*.43,.94,1.86,.072,.09,rust)
 for(const [y,w,d] of [[.54,2.1,2.02],[.96,2.2,2.12],[8.19,2.03,1.97],[8.52,2.22,2.12]])
  p.box(0,y,0,w,.24,d,trim)
 const face=p.frame(0,0,.97)
 window(face,3.84,1.26,4.4,1)
 for(let j=0;j<9;j++){
  const y=(j+.5)*.108
  face.box(0,6.04+y,0,sqrt(1-(y/1.06)**2)*1.27,.127,.13,glass)
 }
 for(let j=0;j<11;j++){
  const a=j*PI/11,b=(j+1)*PI/11
  face.rod(.72*cos(a),6.03+1.02*sin(a),.103,.72*cos(b),6.03+1.02*sin(b),.103,.126,ivory)
 }
}

export function vysota(art,height){
 const x=-167.2,z=-277.1,y=height(x-6,z)+.06
 const p=art.place(x,y,z,PI/2)
 art.identify('Высота 5642')
 art.level('public',1700)
 const tail=-18.9
 const roofDepth=17
 p.box(0,2.74,tail+3.6,40.5,9.06,7.4,limestone)
 p.box(0,7.31,tail+3.85,40.7,.27,7.85,roof)
 // Slices preserve a curved edge over the terrace and a flat service roof.
 const n=30
 for(let i=0;i<n;i++){
  const a=-half+2*half*i/n,b=-half+2*half*(i+1)/n,u=(a+b)/2,v=curve(u),angle=tangent(u),span=hypot(b-a,curve(b)-curve(a))
  const front=p.frame(u,0,v,angle)
  const depth=roofDepth+v-1
  p.box(u,8.37,v-depth/2,2*half/n+.034,.27,depth,roof)
  p.box(u,1.55,(-12+v-3.07)*.5,2*half/n+.017,5.1,12+v-3.07,limestone)
  p.box(u,4.42,(-12+v-3.07)*.5,2*half/n+.017,.64,12+v-3.07,limestone)
  p.box(u,7.9,(-12+v-3.07)*.5,2*half/n+.017,.67,12+v-3.07,limestone)
  for(const [y,h,d,s] of [[7.91,.18,.41,.14],[8.13,.27,.57,.18],[8.39,.18,.83,.22],[8.56,.10,.94,.26]])
   front.box(0,y,s,span+.047,h,d,ivory)
  front.box(0,.32,-1.76,span+.081,.62,4.4,paving)
 }
 for(let j=-6;j<=6;j++){
  const u=j*2.52,v=curve(u)-2.82,a=tangent(u)
  const bay=p.frame(u,0,v,a)
  window(bay,2.35,2.35,2.62,1)
  window(bay,6.17,2.43,2.51)
  bay.box(-1.14,3.95,.1,.29,1.18,.22,limestone)
  bay.box(-1.14,6.11,.21,.136,2.69,.17,trim)
 }
 p.frame(0,0,curve(0)-2.91).sign(0,4.67,0,1.98,.77,'5642 ВЫСОТА','#fcf4d9','#32443d',true)
 for(const [u,label] of [[-7.7,'РЕСТОРАН'],[7.7,'RESTAURANT']])
  p.frame(u,0,curve(u)-2.89,tangent(u)).sign(0,4.56,0,3.64,.39,label,'#352d23',limestone,true)

 for(const u of [-13.46,-8.05,-2.69,2.69,8.05,13.46])
  column(p.frame(u,0,curve(u)+.2,tangent(u)),7.79)
 for(const side of [-1,1]){
  const u=side*17.95
  endPier(p.frame(u,0,curve(u)-.27,tangent(u)*.35))
  const flag=p.frame(u-side*.71,0,curve(u)+.54,side*.24)
  flag.rod(0,7.53,0,0,8.74,.95,.054,iron)
  for(const [j,color] of ['#f4f1e5','#396d9f','#ad4b45'].entries())
   flag.box(side*.43,8.62-j*.19,.92-j*.069,.87,.19,.048,color,0,-side*.15)
  for(const t of [3.28,8.98,14.75]){
   const q=p.frame(side*t,0,curve(t)+.17,tangent(side*t))
   if(t===8.98)stairs(q,5.14)
   else{
    balustrade(q,t===3.28?4.23:3.58)
    for(let j=-2;j<=2;j++){
     q.part('cup',j*.57,.89,-.34,.44,.31,.42,'#916f5d')
     for(const d of [-.10,.13])
      q.part('hedge',j*.57+d,1.23,-.34,.37,.45,.41,j%2?'#a93346':'#bb424e')
    }
   }
  }
 }
 stairs(p.frame(0,0,curve(0)+.37),3.08)

 // North and south pavilion volumes and their low curved glass verandas
 // are independent of the taller main colonnade.
 for(const [side,title] of [[-1,'БУРГЕРНАЯ'],[1,'БУЛОЧНАЯ']]){
  const q=p.frame(side*26,0,-5.38)
  art.identify(side<0?'Высота 5642 · Бургерная':'Высота 5642 · Булочная')
  q.box(0,2.0,-5.8,14.7,5.25,12.4,limestone)
  q.box(0,4.79,-5.7,15.04,.38,12.63,roof)
  q.box(0,4.5,.5,14.99,.20,.60,trim)
  for(let i=-2;i<=2;i++)window(q.frame(i*2.65,0,.65),2.28,2.25,2.81,1)
  q.sign(0,4.08,.64,4.25,.42,title,'#3b3328',limestone,true)

  const v=p.frame(side*29.2,0,-.57)
  const canopy=u=>3.28-1.53*(u/7.8)**2
  for(let i=0;i<16;i++){
   const u=(i-7.5)*.94,w=canopy(u)
   const section=v.frame(u,0,w,atan(-3.06*u/(7.8*7.8)))
   section.box(0,4.11,-2.04,1.06,.21,4.1,roof)
   section.box(0,4.03,.045,1.05,.17,.46,ivory)
   section.box(0,.335,-2.04,1.04,.65,4.09,paving)
   section.box(0,2.17,-.13,.94,3.46,.075,'#526867')
   if(i%3===0){
    section.box(0,2.24,.04,.22,3.49,.24,trim)
    section.box(0,.615,.04,.51,.31,.45,limestone)
   }
  }
  stairs(v.frame(0,0,3.25),4.1)
  for(const u of [-4.8,4.8]){
   const table=v.frame(u,0,1.48)
   table.cyl(0,1.67,0,.073,2.1,iron)
   table.cyl(0,1.32,0,.86,.09,'#71574c')
   table.part('pyr',0,2.78,0,2.05,.46,2.05,ivory,PI/4)
   for(const d of [-.69,.69]){
    table.box(d,.95,0,.39,.08,.36,'#73625a')
    table.box(d*1.19,1.17,0,.07,.48,.38,'#73625a')
   }
  }
 }
 art.identify('Высота 5642')
 for(const [u,v] of [[-12,-13],[3,-12],[11.2,-10.4]]){
  const eq=p.frame(u,8.62,v)
  eq.box(0,.39,0,2.33,.75,2.98,'#686e70')
  for(let i=0;i<7;i++)eq.box(0,.31+i*.064,1.50,2.2,.021,.036,'#4b5254')
 }
 art.identify(null)
}
