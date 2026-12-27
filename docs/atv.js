import {enduro,levers} from './enduro.js?v=2751'
import * as T from './three.module.min.js'
import {sculpt} from './sculpt.js?v=2721'

const {sin,cos,PI}=Math
function speedometer(bar,moto){
 const canvas=document.createElement('canvas')
 canvas.width=384;canvas.height=144
 const ctx=canvas.getContext('2d')
 if(!ctx?.fillText)return
 const texture=new T.CanvasTexture(canvas)
 texture.colorSpace=T.SRGBColorSpace
 const face=new T.Mesh(new T.PlaneGeometry(.226,.093),new T.MeshBasicMaterial({map:texture}))
 face.position.set(0,.063,.029)
 face.rotation.x=-.49
 bar.add(face)
 let last
 return (speed,back)=>{
  const v=Math.round(speed),key=back?-v:v
  if(last===key)return
  last=key
  ctx.fillStyle='#0c1920';ctx.fillRect(0,0,384,144)
  for(let i=0;i<30;i++){
   ctx.fillStyle=i>v/3?'#273b40':i>23?'#ff7338':'#81edd9'
   ctx.fillRect(12+i*12,12,9,13)
  }
  ctx.fillStyle='#ffae48';ctx.font='bold 54px monospace'
  ctx.fillText(v?back?'R':'D':'N',19,89)
  ctx.font='bold 25px monospace';ctx.fillText(moto?'250':'4×4',16,126)
  ctx.fillStyle='#dafafa';ctx.font='italic bold 109px monospace'
  ctx.fillText(String(v).padStart(2,'0'),93,124)
  ctx.font='bold 28px monospace';ctx.fillText('KM/H',261,118)
  ctx.fillStyle='#86c6b8';ctx.fillText(moto?'ENDURO':'ATV',261,67)
  texture.needsUpdate=true
 }
}
const black=0x171c22,rubber=0x24272b,iron=0x454c54,steel=0xa7b0b6,alloy=0xd4d8dc,
 amber=0xff7814,copper=0xc3410b,red=0xc81c18,navy=0x19354b,ice=0xd8f7ff

// 1.36 m wheelbase, independent knuckles, deep chevron lugs.
export function atv(k,moto=false){
 const {root,joint,rod,box,oval,add}=k,{loft,ring,tube}=sculpt(k)
 const chassis=joint(root,0,0,0),wheelSet=[],hands=[]
 root.userData.wheels=wheelSet
 if(moto)enduro(k,chassis,wheelSet)
 else{
  for(const s of [-1,1])for(const end of [-1,1]){
   const front=end<0,z=end*.68,x=.49*s
   const fork=joint(root,x,.35,z),hub=joint(fork,0,0,0)
   wheelSet.push({fork,hub,front,s})
   const width=front?.236:.272
   const tyre=new T.LatheGeometry([
    [.185,-.47],[.239,-.51],[.293,-.46],[.321,-.36],[.328,-.23],
    [.328,.23],[.321,.36],[.293,.46],[.239,.51],[.185,.47],[.185,-.47]
   ].map(([r,u])=>new T.Vector2(r,width*u)),96).rotateZ(PI/2)
   add(hub,tyre,rubber,0,0,0)
   for(let i=0;i<32;i++)for(const d of [-1,1]){
    const a=PI*(i+(d===1?.4:0))/16
    for(const [u,h,l] of [[.205,.338,.046],[.425,.309,.051]]){
     const g=new T.BoxGeometry(width*(u<.3?.5:.23),.026,l)
     g.rotateY(d*.43).rotateZ(u<.3?0:-d*.85).translate(width*d*u,h,0).rotateX(a)
     add(hub,g,black,0,0,0)
    }
   }
   // Ventilated disc, caliper and bead-lock fasteners.
   const inside=-s*width*.38
   ring(hub,steel,inside,0,0,.127,.019,'x',72,12)
   box(fork,red,inside-s*.02,.062,.105,.054,.127,.068,-.45)
   for(let i=0;i<24;i++){
    const a=PI*i/12
    rod(hub,black,[inside,.127*cos(a),.127*sin(a)],[inside-s*.021,.127*cos(a),.127*sin(a)],.006)
    const u=s*width*.495
    rod(hub,alloy,[u,.181*cos(a),.181*sin(a)],[u+s*.014,.181*cos(a),.181*sin(a)],.007)
   }
   for(const d of [-1,1]){
    ring(hub,black,width*d*.498,0,0,.222,.005,'x',80)
    ring(hub,iron,width*d*.48,0,0,.26,.003,'x',80)
    for(let i=0;i<32;i++){
     const a=PI*i/16
     const g=new T.BoxGeometry(.016,.052,.034)
     g.rotateY(-d*.33).rotateZ(d*.38).translate(width*d*.446,.284,0).rotateX(a)
     add(hub,g,rubber,0,0,0)
    }
   }
   const face=s*width*.48
   rod(hub,iron,[-.09,0,0],[.09,0,0],.184)
   ring(hub,black,face,0,0,.203,.009)
   ring(hub,amber,face,0,0,.18,.012,'x',80,12)
   ring(hub,steel,face,0,0,.161,.008,'x',80,12)
   rod(hub,black,[0,0,0],[face+s*.018,0,0],.061)
   for(let i=0;i<8;i++){
    const a=i*PI/4
    for(const d of [-1,1])rod(hub,steel,[face,.045*cos(a),.045*sin(a)],[face,.157*cos(a+d*.22),.157*sin(a+d*.22)],.014,.009)
    rod(hub,alloy,[face,.043*cos(a),.043*sin(a)],[face+s*.02,.043*cos(a),.043*sin(a)],.007)
    for(let j=0;j<2;j++)box(hub,steel,face+s*.011,.18*cos(a+j*.393),.18*sin(a+j*.393),.009,.012,.012)
   }
   for(const h of [.3,.41])for(const d of [-1,1])
    rod(root,iron,[s*.115,h,z+d*.195],[x*.86,h-.008,z],.022)
   rod(root,steel,[0,.35,z],[x,.35,z],.031)
   for(const u of [.15,.34])rod(root,black,[s*u,.35,z],[s*(u+.04),.35,z],.052)
   rod(root,alloy,[s*.35,.31,z],[s*.21,.744,z],.026)
   const coil=Array.from({length:101},(_,i)=>{
    const a=i*PI/5
    return [s*(.333-.0011*i)+.055*cos(a),.37+i*.0033+.017*s*cos(a),z+.055*sin(a)]
   })
   tube(root,amber,coil,.009,160,12)
   // Moulded fender, arch trim and footwell splash guards.
   const profile=[[.21,.48,.162],[.33,.704,.216],[.57,.82,.238],[.87,.811,.22],[1.04,.706,.176]]
   const arch=profile.map(([u,h,w])=>[s*.411,h,u*end,w,.041])
   loft(chassis,amber,arch,20,3)
   loft(chassis,black,arch.map(([x,y,z,w])=>[x,y-.046,z,w+.015,.027]),20,3)
   tube(chassis,copper,arch.map(([x,y,z,w])=>[x+s*w*.96,y,z]),.009)
   box(chassis,black,s*.39,.463,end*.274,.36,.19,.05,end*.27)
  }
  // Backbone, twin cylinders, coolant plumbing and heat shields.
  box(chassis,iron,0,.34,0,.51,.092,1.58)
  box(chassis,black,0,.52,0,.45,.37,1.75)
  loft(chassis,amber,[[0,.63,-1.06,.22,.07],[0,.75,-.85,.374,.143],[0,.803,-.48,.315,.17],[0,.82,-.26,.235,.168],[0,.715,.06,.196,.1],[0,.704,.62,.34,.134],[0,.727,.98,.323,.064]])
  loft(chassis,black,[[0,.937,-.33,.108,.053],[0,.868,-.15,.159,.079],[0,.844,.104,.218,.088],[0,.88,.406,.248,.108],[0,.91,.64,.222,.08],[0,.875,.694,.173,.027]])
  for(const s of [-1,1]){
   const path=(points,c,r,steps)=>tube(chassis,c,points.map(([x,y,z])=>[x*s,y,z]),r,steps)
   path([[.11,.97,-.33],[.169,.91,-.15],[.21,.888,.1],[.239,.923,.4],[.213,.938,.63]],iron,.005)
   path([[.31,.72,-.74],[.245,.49,-.35],[.25,.331,0],[.247,.42,.4],[.35,.76,.76]],iron,.032)
   path([[.263,.635,.06],[.292,.473,.2],[.285,.5,.5],[.246,.6,.77]],steel,.032)
   box(chassis,black,s*.421,.347,0,.382,.059,.578)
   for(let j=-5;j<=5;j++)box(chassis,iron,s*.434,.383,j*.044,.325,.013,.018)
   for(let i=0;i<9;i++)box(chassis,steel,s*.252,.49+i*.019,.035,.088,.009,.221)
   rod(chassis,iron,[s*.241,.493,-.123],[s*.294,.493,-.123],.11)
   ring(chassis,steel,s*.295,.493,-.123,.091,.005)
   for(const e of [-1,1]){
    for(let i=0;i<6;i++)box(chassis,iron,s*.372,.733-i*.022,e*(.4+i*.017),.07,.009,.201,-e*.41)
    path([[.136,.84,.57*e],[.45,.848,.65*e],[.502,.89,.938*e],[.432,.897,1.01*e],[0,.897,1.01*e]],black,.022,30)
    for(let i=0;i<5;i++)rod(chassis,black,[s*(.09+.08*i),.845,e*.619],[s*(.09+.08*i),.89,e*.996],.013)
    rod(chassis,iron,[0,.852,e*.67],[s*.46,.852,e*.67],.018)
    rod(chassis,iron,[0,.875,e*.863],[s*.495,.875,e*.863],.015)
    path([[0,.36,1.026*e],[.304,.41,1.051*e],[.508,.563,1.053*e],[.458,.63,1.06*e],[.244,.61,1.09*e],[0,.63,1.11*e]],iron,.026)
    rod(chassis,steel,[s*.25,.609,e*1.08],[s*.186,.364,e*1.03],.019)
   }
   box(chassis,black,s*.348,.694,-.988,.303,.135,.11,.14,s*-.2)
   for(let i=0;i<2;i++){
    const x=s*(.288+i*.125)
    ring(chassis,alloy,x,.696,-1.05+i*.02,.05,.009,'z')
    oval(chassis,ice,x,.696,-1.055+i*.02,.047,.046,.017)
   }
   box(chassis,red,s*.347,.669,.992,.21,.062,.047,0,s*.14)
   for(let i=0;i<6;i++)box(chassis,0xff6742,s*(.269+i*.027),.673,1.02-i*.004,.015,.04,.008)
  }
  for(let i=-5;i<=5;i++)box(chassis,black,i*.033,.64,-1.036,.016,.205,.068)
  box(chassis,iron,0,.456,-1.065,.284,.121,.09)
  ring(chassis,red,0,.396,-1.14,.043,.012,'z')
  for(let i=0;i<8;i++)rod(chassis,steel,[-.101,.463+i*.005,-1.117],[.101,.463+i*.005,-1.117],.003)
  rod(chassis,steel,[.191,.571,.579],[.191,.642,1.075],.081)
  rod(chassis,black,[.191,.642,1.074],[.191,.646,1.088],.064)

 }
 const bar=joint(chassis,0,1.08,-.42),driver=joint(chassis,0,.924,.094)
 if(moto)levers(k,bar)
 root.userData.rider=driver
 rod(chassis,iron,[0,.79,-.56],[0,1.1,-.42],.047)
 box(bar,black,0,.044,-.047,.298,.16,.135,-.49)
 box(bar,0x446074,0,.059,.022,.23,.095,.009,-.49)
 for(let i=0;i<5;i++)oval(bar,i===1?0x59fb99:iron,(i-2)*.033,.12,-.008,.009,.009,.009)
 // Jacket, knee armour and full-face helmet.
 oval(driver,black,0,.05,.024,.198,.136,.177)
 loft(driver,navy,[[0,.045,.02,.165,.136],[0,.226,-.006,.189,.124],[0,.463,-.072,.232,.137],[0,.532,-.092,.194,.121],[0,.558,-.107,.11,.08]])
 oval(driver,black,0,.65,-.119,.09,.16,.092)
 oval(driver,amber,0,.729,-.143,.161,.177,.181)
 for(const d of [-1,1]){
  tube(driver,black,[[d*.133,.686,-.163],[d*.124,.678,-.047],[0,.681,.022]],.016)
  tube(driver,navy,[[d*.101,.821,-.245],[d*.078,.873,-.157],[d*.06,.84,-.032],[d*.044,.719,.035]],.018)
  for(let i=0;i<3;i++)box(driver,black,d*.043,.724+i*.016,.035,.071,.008,.014)
  if(moto)continue
  box(chassis,black,d*.349,.718,1.025,.239,.088,.026)
  for(let j=0;j<7;j++)box(chassis,j===6?amber:red,d*(.253+j*.032),.718,1.042,.027,.049,.015)
 }
 oval(driver,black,0,.721,-.212,.163,.115,.134)
 oval(driver,0x355468,0,.736,-.228,.16,.084,.133)
 box(driver,black,0,.846,-.282,.326,.022,.243,.12)
 box(driver,amber,0,.62,-.284,.219,.061,.099,.18)
 for(const s of [-1,1]){
  rod(driver,black,[.101*s,.034,.022],[s*(moto?.183:.269),-.186,-.274],.116,.082)
  oval(driver,iron,s*(moto?.183:.269),-.18,-.265,.088,.104,.094)
  rod(driver,black,[s*(moto?.183:.269),-.186,-.274],[s*(moto?.187:.35),-.487,.023],.085,.06)
  box(driver,black,s*(moto?.187:.353),-.486,-.043,.144,.101,.268)
  tube(driver,amber,[[s*.21,.48,-.114],[s*.19,.39,.01],[s*.12,.338,.095],[0,.337,.11]],.021)
  rod(driver,navy,[s*.179,.462,-.066],[s*.302,.299,-.196],.083,.076)
  oval(driver,black,s*.302,.299,-.196,.08,.08,.08)
  tube(bar,steel,[[0,0,0],[s*.153,.008,.013],[s*.24,.094,.069],[s*.46,.094,.117]],.016)
  rod(bar,black,[s*.284,.094,.08],[s*.47,.094,.12],.028)
  for(let i=0;i<19;i++)ring(bar,iron,s*(.291+i*.009),.094,.083+i*.002,.028,.002,'x',28,8)
  box(bar,iron,s*.27,.092,.068,.046,.078,.073)
  box(bar,s>0?red:amber,s*.27,.105,.106,.026,.021,.012)
  tube(bar,black,[[s*.272,.097,.055],[s*.37,.096,-.015],[s*.485,.105,-.027],[s*.518,.15,.057]],.026)
  tube(bar,black,[[s*.276,.077,.055],[s*.182,.017,-.096],[s*.032,-.174,-.038]],.007)
  const hand=joint(bar,s*.38,.1,.104)
  oval(hand,black,0,.024,.013,.067,.05,.064)
  for(let j=0;j<4;j++)oval(hand,(j===0?amber:iron),(j-1.5)*.026,.018,-.033,.016,.034,.039)
  oval(hand,rubber,-s*.05,-.009,.025,.025,.032,.048)
  const arm=joint(chassis,0,0,0)
  rod(arm,navy,[0,0,0],[0,0,.85],.073,.052)
  rod(arm,black,[0,0,.81],[0,0,.97],.056)
  rod(arm,amber,[0,0,.74],[0,0,.79],.06)
  hands.push({arm,hand,s})
 }
 const end=new T.Vector3(),forward=new T.Vector3(0,0,1)
 let spin=0,meter,reverse=false
 root.userData.readout=speed=>{
  meter??=speedometer(bar,moto)
  meter?.(speed,reverse)
 }
 animate(0,0,0,0,0,0)
 return animate
 function animate(dt,turn,phase,pitch,travel,speed=0){
  if(Math.abs(travel)>.0001)reverse=travel<0
  spin=(spin-travel/.35)%(2*PI)
  bar.rotation.y=turn*.47
  for(const {fork,hub,front,s} of wheelSet){
   if(front)fork.rotation.y=turn*(.47+.065*s*turn)
   hub.rotation.x=spin
  }
  const motion=Math.min(1,speed/28)
  chassis.position.y=.008*motion*sin(phase*3)
  chassis.rotation.z=turn*.036*motion
  driver.rotation.z=turn*.17*motion
  for(const {arm,hand,s} of hands){
   arm.position.set(s*.302,.299,-.196).applyQuaternion(driver.quaternion).add(driver.position)
   if(moto&&!driver.visible)arm.position.set(s*.405,1.235,.355)
   end.copy(hand.position).applyQuaternion(bar.quaternion).add(bar.position).sub(arm.position)
   arm.scale.z=end.length()
   arm.quaternion.setFromUnitVectors(forward,end.normalize())
  }
 }
}
