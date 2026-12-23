// Уличная сторона корпуса стадиона на Победы, 14А.
// Положение совпадает с lodge в landmarks.js и моделью olympic.glb.
const orange='#ea7b2a',saffron='#f5c55f',cream='#f6dda8',blue='#849ca8'
const glass='#344954',frame='#e3e7e6',steel='#808e94',stone='#928d82'

export function sport14(art,height){
 art.identify('Спортивный корпус на проспекте Победы, 14А')
 art.level('public',1800)
 const base=height(210,-2274)+.45
 const stadium=art.place(210,base,-2274,-1.305)
 const wall=stadium.frame(31,0,-67,Math.PI)
 const pitch=143/39
 wall.box(0,.94,.06,143,12.54,.18,'#566975')
 wall.box(0,7.22,.21,143.2,.21,.64,steel)
 wall.box(0,-2.77,.25,143.2,2,.44,stone)
 const sequence=[orange,orange,saffron,cream,blue,blue,cream,saffron,orange,blue,blue,cream]
 for(let i=-19;i<=19;i++){
  const f=wall.frame(i*pitch,0,0)
  const color=sequence[(i+19)%sequence.length]
  f.box(0,2.67,.19,pitch-.035,8.89,.21,color)
  for(let j=0;j<3;j++){
   if(!j&&Math.abs(i-3)<=1)continue
   const y=-.29+2.92*j
   f.box(0,y,.31,2.58,2.06,.13,frame)
   f.box(0,y,.4,2.42,1.91,.08,glass,0,0,1)
   f.box(0,y-1.04,.43,2.76,.105,.4,frame)
   f.box(0,y+.52,.45,2.44,.046,.04,frame)
   for(const u of [-.41,.41])f.box(u,y,.45,.057,1.94,.047,frame)
  }
 }
 for(const s of [-1,1]){
  const end=wall.frame(s*71.5,0,-6,s*-Math.PI/2)
  for(let i=0;i<4;i++)end.box(i*3-4.5,2.66,.115,2.96,8.98,.27,[blue,orange,cream,saffron][i])
 }
 const entry=wall.frame(3*pitch,0,0)
 entry.box(0,.1,.38,10.9,3.76,.33,blue)
 entry.box(0,.12,.62,7.95,2.78,.21,glass)
 for(let i=-3;i<=3;i++)entry.box(i*1.3,.13,.76,.073,2.78,.083,frame)
 for(const u of [-1.16,-.16,.16,1.16])entry.cyl(u,-.09,.844,.058,.68,steel)
 entry.box(0,1.12,.77,7.92,.08,.09,frame)
 entry.box(0,1.9,1.93,11,.36,3.61,steel)
 entry.box(0,1.89,3.77,11.08,.41,.11,orange)
 const top=-1.25,landing=3.44,end=8.65
 const [x,,z]=entry.world(0,0,end)
 const drop=base+top-height(x,z)
 const steps=Math.max(1,Math.round(drop/.16)),rise=drop/steps,run=(end-landing)/steps
 entry.box(0,top-1.9,landing/2,10.4,3.8,landing,stone)
 entry.box(0,top-.07,landing/2,10.54,.14,landing,frame)
 for(let i=0;i<steps;i++){
  const y=top-i*rise,z=landing+(i+.5)*run
  entry.box(0,y-1,z,10.4,2,run+.008,stone)
  entry.box(0,y-.032,z,10.48,.065,run+.02,'#d4ccbd')
 }
 for(const u of [-4.97,0,4.97]){
  if(u){
   entry.cyl(u,.23,3,.27,3.06,frame)
   entry.rod(u,top+.98,.6,u,top+.98,landing,.066,steel)
  }
  for(let j=0;j<=5;j++){
   entry.cyl(u,top-j*drop/5+.423,landing+j*(end-landing)/5,.07,1.15,steel)
  }
  for(const h of [.52,.98])entry.rod(u,top+h,landing,u,top+h-drop,end,.066,steel)
 }
 art.identify(null)
}
