import * as T from './three.module.min.js'
import sites from './frontages.js?v=1'
const {sin,cos,hypot,ceil,atan2}=Math
const sheet=[0x6f3b35,0x365644,0x575c60,0x5d3931,0x566655]
const board=[0x966444,0xac7b52,0x86563b,0xb78b61]
const brick=[0xb98862,0x965f49,0xbca487]
const metal=0x2d3437,stone=0xd6c4a4,cap=0x72695e

// Gate origin lies on the street frontage. Local +Z points into the lot.
// Draw the leaves folded inward and follow the slope of each fence bay.
export function frontage(row,ground,detail,box){
 const [id,type,x,z,angle,left,right]=row,resort=type===3
 const dx=cos(angle),dz=sin(angle),gap=resort?3.8:2.15
 const stonework=resort?stone:brick[id%brick.length]
 const h=resort?2.03:type===1?1.29:1.71
 const base=(s,t=0)=>ground(x+s*dx-t*dz,z+s*dz+t*dx)
 function part(s,y,t,w,H,d,color,slope=0){
  box(x+s*dx-t*dz,y,z+s*dz+t*dx,w,H,d,color,angle,slope)
 }
 function pier(s,y,gate){
  const w=gate?(resort?.66:.39):resort?.34:type===1?.14:.25
  const top=h+(gate?(resort?.7:.28):.14)
  part(s,y+top/2-.11,0,w,top+.22,w,gate||type!==1?stonework:board[id%4])
  if(detail||gate)part(s,y+top+.04,0,w+.11,.12,w+.11,cap)
  if(gate&&detail){
   part(s,y+.16,0,w+.105,.36,w+.105,cap)
   part(s,y+top-.125,0,w+.082,.085,w+.082,stonework)
   if(resort){
    part(s,y+top+.2,0,.26,.27,.26,metal)
    part(s,y+top+.46,0,.27,.32,.27,0xffefbb)
    part(s,y+top+.64,0,.39,.09,.39,metal)
   }
   const rise=base(s,1.65)-y,tilt=atan2(rise,1.65)
   for(const v of [.28,h-.14])box(x+s*dx-.84*dz,y+rise/2+v,z+s*dz+.84*dx,hypot(1.68,rise),.084,.082,metal,angle+Math.PI/2,tilt)
   for(let j=1;j<=8;j++){
    const t=j*.2
    part(s,base(s,t)+h/2+.08,t,.055,h-.13,.042,metal)
   }
  }
 }
 for(const side of [-1,1]){
  // The south end of the clinic fence stops before the new parking bays.
  const run=(side<0?(id===1758?11:left):right)-gap,count=ceil(run/(resort?3.2:2.65))
  const step=run/count
  let a=side*gap,ya=base(a)
  pier(a,ya,true)
  for(let j=1;j<=count;j++){
   const b=side*(gap+j*step),yb=base(b),s=(a+b)*.5,y=(ya+yb)*.5
   const length=hypot(step,yb-ya),roll=atan2(side*(yb-ya),step)
   pier(b,yb,false)
   if(type===0){
    const color=sheet[id%sheet.length]
    part(s,y+h*.5,0,length,h,.106,color,roll)
    if(detail){
     for(let k=1;k<10;k++)part(a+(b-a)*k/10,ya+(yb-ya)*k/10+h*.5,-.058,.042,h,.032,color)
     part(s,y+h,0,length,.064,.157,metal,roll)
    }
   }else if(type===1){
    for(const v of [.3,1.02])part(s,y+v,0,length,.108,.07,board[id%4],roll)
    const n=ceil(step/(detail?.154:.48))
    for(let k=0;k<n;k++){
     const f=(k+.5)/n
     part(a+(b-a)*f,ya+(yb-ya)*f+h/2,-.062,step/n*.8,h-.07,.059,board[(id+k)%4])
    }
   }else{
    const plinth=resort?.41:.85
    part(s,y+plinth*.5-.073,0,length,plinth+.16,.226,stonework,roll)
    part(s,y+plinth+.04,0,length,.082,.256,cap,roll)
    for(const v of [plinth+.19,h-.19])part(s,y+v,0,length,.065,.065,metal,roll)
    const n=ceil(step/(detail?.181:.56))
    for(let k=1;k<n;k++){
     const f=k/n,extra=resort?.18*sin(f*Math.PI):0
     part(a+(b-a)*f,ya+(yb-ya)*f+(h+plinth+extra)/2,0,.046,h-plinth+extra,.046,metal)
     if(detail&&resort&&k%2)part(a+(b-a)*f,ya+(yb-ya)*f+h+extra,0,.072,.115,.072,0xb29b68)
    }
   }
   a=b;ya=yb
  }
 }
}

export function fences(scene,mobile){
 const budget=mobile?5800:14800
 const mesh=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshLambertMaterial(),budget)
 mesh.name='Ворота и ограды'
 mesh.frustumCulled=false;mesh.receiveShadow=true;mesh.visible=false;mesh.count=0
 const helper=new T.Object3D(),tint=new T.Color()
 mesh.setColorAt(0,tint)
 mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
 mesh.instanceColor.setUsage(T.DynamicDrawUsage)
 scene.add(mesh)
 function box(x,y,z,w,h,d,color,angle,slope){
  if(mesh.count>=budget)return
  helper.position.set(x,y,z);helper.scale.set(w,h,d)
  helper.rotation.set(0,-angle,slope,'YXZ');helper.updateMatrix()
  mesh.setMatrixAt(mesh.count,helper.matrix)
  mesh.setColorAt(mesh.count++,tint.setHex(color))
 }
 let last=new T.Vector3(Infinity,Infinity,Infinity),layers
 return (eye,on,ground,viewRange)=>{
  const current=[on.houses,on.spa,on.private,viewRange].join()
  if(layers===current&&last.distanceToSquared(eye)<16**2)return
  last.copy(eye);layers=current;mesh.count=0;mesh.visible=false
  const radius=(mobile?176:270)*Math.max(.53,viewRange)
  if(!on.houses||eye.y-ground(eye.x,eye.z)>radius)return
  const near=[]
  for(const row of sites){
   if([6343,16631,16570,16593,16594].includes(row[0]))continue // Kabardinskaya
   if(row[0]===7901||row[0]===7906)continue // Berezovskaya
   if(row[0]===1752)continue // Park cafe
   if([4228,12911,12914].includes(row[0]))continue // Surveyed corner of Engels and Khasanovskaya
   // Telmana and the lane to Krupskoy.
   if([3605,7248,7249,7252,7253,7254,16213,16215,7156].includes(row[0]))continue
   // Replaced by detailed walls on Krupskoy.
   if([7305,16187,16189,16190,3611,7150,7151,7155,7281,7287,16179,16186,16177].includes(row[0]))continue
   // Surveyed walls on Rubina and Uchitelskaya.
   if([8052,8055,8056,8067,8069,8070,16270,16271,16272,7643,8047,8049,16232,5381,7635,7638,7639].includes(row[0]))continue
   // Custom walls and gates on Suvorova and Kubanskaya.
   if([7326,15709,7329,12487,15700,15702,15705].includes(row[0]))continue // Lineynaya
   if([1254,1272,4076].includes(row[0]))continue // Ostrovskogo
   if(row[0]===2617||row[0]===2636)continue // Northern Kirova
   if([12283,12267,12271,15985,15986,12272,16002,16001].includes(row[0]))continue // Heroes of Medicine
   if([15586,15594,2390,15592,2384,2385,2388,2389,2391,1271,263].includes(row[0]))continue // 40 Let Oktyabrya
   if([6180,6181,6182,6185,6187,6189,6193,16609,16612,16613,6175,16614,6135,6131,14954,6165,6166,6167,6168,16615,16616,16617,16618,16619,16620].includes(row[0]))continue // Upper Yermolova
   if([5426,7826,16353,16354,1428,1436,1440,1441,1445,1447,1453,1459,1461,1472,1477,1482,1484,1486,1490,1493,16440,1283,1305,1449,1479,7886,16454].includes(row[0]))continue // Lomonosova
   if([2686,3646,6216,6218,6219,6220,6222,6262,6263,6268,6269,6270,8000,8001,8002,12531,16559,16586,16587,16588,6272,6274,6276,6287,6315,16554,6223,6226,6228,6229,6230,6233,6282,6324,6325,6327,6331,16567,3626].includes(row[0]))continue // Podgornaya and Artyoma
   if([4519,4522,4614,14470,4524,4525,14472,14473,14474,4508,4510,14613].includes(row[0]))continue // Voykova
   if([8658,8659,8683,8689,8721,8725,8726,8783,8737,8738,8740,8744,8749,8754,8779,8784,16798].includes(row[0]))continue // Prudnaya
   if([8817,8565,8641].includes(row[0]))continue // Olkhovskaya
   if([8830,8834].includes(row[0]))continue // Piketny
   if([1723,1729,1735,2830,8839,8836,16757,16758,16759,16760,16761].includes(row[0]))continue // Profinterna
   if([2584,11744,2900,2901,2905,2908,2909,4545,4548,4552,4587].includes(row[0]))continue // Zhukovskogo
   if([11184,11185,14494,11168,11179,4527,4528,4512,11202,11203,11204].includes(row[0]))continue // Klubnaya and Dekabristov
   if(row[0]===4292)continue // Kuibysheva yield sign and exit
   if([7739,7816,17663,7776,7777].includes(row[0]))continue
   // The surveyed garden wall across from City Centre replaces these gates.
   if([1530,1532,1574,1524,1534,1632,3827,3826,10662,10663,14579,1779,2807,15217,15218,3730,14530,14531,14532].includes(row[0])||row[0]===14840||row[0]===14841)continue
   const [,type,x,z]=row
   if(!(type===3?on.spa:on.private))continue
   const d=(eye.x-x)**2+(eye.z-z)**2
   if(d<radius*radius)near.push([d,row])
  }
  near.sort((a,b)=>a[0]-b[0])
  for(const [d,row] of near){
   const count=mesh.count
   frontage(row,ground,d<(mobile?68:111)**2,box)
   if(mesh.count>=budget){mesh.count=count;break}
  }
  mesh.visible=mesh.count>0
  for(const attr of [mesh.instanceMatrix,mesh.instanceColor]){
   attr.clearUpdateRanges();attr.addUpdateRange(0,mesh.count*attr.itemSize);attr.needsUpdate=true
  }
 }
}
