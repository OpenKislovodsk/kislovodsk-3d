import * as T from './three.module.min.js'
import {interiors,paintCabin,paintHub,paintInstruments} from './cabin-art.js?v=374'

// A dedicated near pass keeps the steering column, glass and controls independent
// of the very long clipping range used by the terrain and the globe.
const focal=500/Math.tan(34*Math.PI/180)
function surface(w,h,scale=1){
 const canvas=document.createElement('canvas')
 canvas.width=w*scale;canvas.height=h*scale
 const c=canvas.getContext('2d')
 c.scale(scale,scale)
 const map=new T.CanvasTexture(canvas)
 map.colorSpace=T.SRGBColorSpace
 map.generateMipmaps=false;map.minFilter=T.LinearFilter
 return {c,map}
}
function assembly(spec){
 const grips=[],root=new T.Group(),materials=new Map(),layers=[]
 function material(color){
  if(!materials.has(color))materials.set(color,new T.MeshLambertMaterial({color}))
  return materials.get(color)
 }
 function mesh(o,geometry,col,x,y,z){
  const m=new T.Mesh(geometry,material(col))
  m.position.set(x,y,z);o.add(m);return m
 }
 function box(o,x,y,z,w,h,d,col){
  return mesh(o,new T.BoxGeometry(w,h,d),col,x,y,z)
 }
 function sphere(o,x,y,z,w,h,d,col){
  return mesh(o,new T.SphereGeometry(1,28,16).scale(w,h,d),col,x,y,z)
 }
 function rod(o,a,b,r,color){
  const start=new T.Vector3(...a),end=new T.Vector3(...b),v=end.clone().sub(start)
  const m=mesh(o,new T.CylinderGeometry(r,r,v.length(),16),color,...start.lerp(end,.5).toArray())
  m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize())
  return m
 }
 function plate(o,points,depth,z,color){
  const shape=new T.Shape(points.map(([x,y])=>new T.Vector2(x,y)))
  const g=new T.ExtrudeGeometry(shape,{depth,bevelSize:4,bevelThickness:4,bevelSegments:3})
  return mesh(o,g,color,0,0,z)
 }
 function layer(x,y,w,h,d,scale=1,o=root){
  const {c,map}=surface(w,h,scale)
  const mat=new T.MeshBasicMaterial({map,transparent:true,alphaTest:.02})
  const m=new T.Mesh(new T.PlaneGeometry(w,h),mat)
  const k=d/focal
  m.scale.setScalar(k);m.position.set((x+w/2-800)*k,(500-y-h/2)*k,-d)
  o.add(m);layers.push(mat)
  c.translate(-x,-y)
  return {c,map,m}
 }
 const art=layer(-650,-400,2900,1600,835)
 paintCabin(art.c,spec)
 // Fine grain and reflected skylight soften the moulded dashboard surfaces.
 const texture=art.c
 texture.save()
 texture.globalCompositeOperation='source-atop'
 const sheen=texture.createLinearGradient(255,633,1260,971)
 sheen.addColorStop(0,'#00000023');sheen.addColorStop(.38,'#b8d5ea18')
 sheen.addColorStop(.74,'#13181d25');sheen.addColorStop(1,'#faf0ce0b')
 texture.fillStyle=sheen;texture.fillRect(-650,605,2900,595)
 const tile=surface(96,96).c
 let seed=381
 for(let i=0;i<96*96;i++){
  seed=(Math.imul(seed,1664525)+1013904223)>>>0
  tile.fillStyle=seed&0x80000000?'#00000012':'#ffffff09'
  tile.fillRect(i%96,Math.floor(i/96),1,1)
 }
 texture.fillStyle=texture.createPattern(tile.canvas,'repeat')
 texture.fillRect(-650,605,2900,595);texture.restore()
 const {style:s,rim:r,accent}=spec
 const instruments=s==='jet'?layer(485,400,630,650,828,1.2):layer(485,646,630,380,828,1.4)
 const rubber='#181a1d',chrome='#b2babd',ink='#101216'
 // Recessed vents with separate slats, frame, thumb slider and shadow gap.
 function airOutlet(x,y,w,h){
  const k=835/focal
  const group=new T.Group()
  root.add(group)
  group.position.set((x+w/2-800)*k,(500-y-h/2)*k,-835)
  group.scale.setScalar(k)
  const dark='#111619',rim='#474e52',silver='#a7b0b4'
  box(group,0,0,2,w-4,h-4,4,dark)
  for(const side of [-1,1]){
   box(group,0,side*(h/2-4),5,w-8,3,6,rim)
   box(group,side*(w/2-5),0,5,3,h-7,6,rim)
  }
  for(let i=1;i<=5;i++){
   const cy=(i/6-.5)*(h-6)
   box(group,0,cy,7,w-14,3,8,'#343a3f').rotation.x=-.32
   box(group,0,cy+1.2,11,w-14,1,1,'#596168')
  }
  box(group,0,0,13,w*.21,8,7,silver)
  for(let i=-2;i<=2;i++)box(group,i*4,0,17,1,5,1,'#4b5254')
 }
 if(s==='gazelle')for(const x of [1104,1428]){
  const k=835/focal
  const vent=new T.Group()
  root.add(vent)
  vent.position.set((x-800)*k,(500-756)*k,-832)
  vent.scale.setScalar(k)
  mesh(vent,new T.TorusGeometry(47,4,10,40),chrome,0,0,0)
  for(let i=-4;i<=4;i++){
   const h=i*9
   box(vent,0,h,3,2*Math.sqrt(42*42-h*h),3,5,'#4c5357')
  }
  box(vent,0,0,7,22,8,6,chrome)
 }
 if(s==='niva')for(const x of [1099,1238])airOutlet(x,736,127,68)
 if(s==='bmw'){
  for(const x of [1077,1260])airOutlet(x,805,180,54)
 }
 if(s==='dodge'){
  for(const x of [1066,1396])airOutlet(x,714,30,149)
 }
 if(s==='lambo')for(const x of [1118,1259])airOutlet(x,691,96,65)
 if(['classic','bmw','dodge','lambo'].includes(s)){
  airOutlet(301,739,150,78)
  airOutlet(1511,735,160,79)
 }
 const control=new T.Group(),column=new T.Group()
 root.add(column);column.add(control)
 const bus=s==='bus',jet=s==='jet',heli=s==='heli',truck=s==='gaz66'
 if(jet||heli){
  column.position.set(heli?34:0,heli?-285:-278,-525)
  column.scale.setScalar(.68)
  rod(control,[0,-210,-24],[0,-72,0],16,'#42464a')
  sphere(control,0,-108,0,25,79,22,ink)
  box(control,0,-46,0,61,72,48,rubber)
  sphere(control,0,-13,0,32,14,24,rubber)
  sphere(control,-14,-32,23,9,10,5,'#bc4230')
  sphere(control,11,-46,25,10,11,7,'#65686c')
  for(let i=0;i<5;i++)box(control,-6,-83-i*12,18,33,3,7,'#35383a')
  if(heli){
   rod(control,[0,-182,0],[-260,-243,4],15,ink)
   const second=control.clone()
   second.position.set(-625,0,0);column.add(second)
   box(column,-303,-190,-96,148,135,167,'#313e44')
   for(const x of [-326,-276])rod(column,[x,-147,-64],[x,-19,-132],8,chrome)
   for(const x of [-326,-276])box(column,x,-19,-132,32,25,32,ink)
  }
 }else{
  const veteran=['classic','uaz','bus','volga'].includes(s),sport=s==='lambo',classic=s==='classic'
  const k=535/focal
  column.position.set(0,(500-spec.hub)*k,-535);column.scale.setScalar(k)
  column.rotation.x=truck?-.67:bus?-.83:s==='uaz'?-.53:classic?-.27:-.28
  const rimWidth=truck?10:bus?10:veteran?11:sport?21:19
  const points=[]
  for(let i=0;i<100;i++){
   const a=i/100*2*Math.PI
   points.push(new T.Vector3(r*Math.cos(a),r*Math.max(sport?-.81:-1,Math.sin(a)),0))
  }
  const path=new T.CatmullRomCurve3(points,true)
  mesh(control,new T.TubeGeometry(path,100,rimWidth,16,true),classic?'#24211f':rubber,0,0,0)
  if(sport||s==='dodge'||s==='bmw'){
   mesh(control,new T.TorusGeometry(r,rimWidth+1,12,10,.085),accent,0,0,0).rotation.z=Math.PI/2-.043
   for(const d of [-1,1]){
    sphere(control,d*(r-10),22,0,24,66,21,rubber)
    box(column,d*(r-41),25,-54,18,80,12,'#666b6e').rotation.z=d*.18
   }
  }
  // Bind the palms to the rotating rim, with elbows anchored toward the seat.
  const flesh='#d59a73',sleeve='#275673'
  for(const d of [-1,1]){
   const palm=new T.Group()
   palm.position.set(d*r*.935,r*.354,0)
   palm.rotation.z=d*.36
   control.add(palm)
   sphere(palm,0,0,rimWidth+10,46,61,24,flesh)
   for(let i=0;i<4;i++){
    const y=38-i*23
    rod(palm,[d*13,y,rimWidth+20],[d*(rimWidth+21),y,0],11,flesh)
    rod(palm,[d*(rimWidth+21),y,0],[d*9,y,-rimWidth-6],10,flesh)
   }
   rod(palm,[-d*21,-6,rimWidth+26],[-d*34,42,rimWidth+4],17,flesh)
   const arm=rod(column,[0,0,0],[0,1,0],44,sleeve)
   const wrist=new T.Vector3(),elbow=new T.Vector3(d*(r+96),-204,306)
   const up=new T.Vector3(0,1,0)
   arm.frustumCulled=false
   grips.push(()=>{
    wrist.copy(palm.position).applyQuaternion(control.quaternion).add(control.position)
    wrist.z+=48
    arm.position.copy(elbow).lerp(wrist,.5)
    wrist.sub(elbow);arm.scale.y=wrist.length()+12
    arm.quaternion.setFromUnitVectors(up,wrist.normalize())
   })
  }
  // Stalks stay on the column as the rim rotates.
  if(bus){
   rod(column,[0,0,-40],[0,0,-380],36,'#252728')
   rod(column,[0,0,-22],[0,0,-97],47,'#1c1d1d')
   rod(column,[-8,0,-66],[-164,48,-81],6,ink)
   rod(column,[-157,45,-80],[-204,62,-87],10,rubber)
  }
  for(const d of bus?[]:truck?[-1]:[-1,1]){
   rod(column,[0,0,-84],[d*(r+34),53,-74],7,ink)
   rod(column,[d*r,48,-75],[d*(r+49),55,-74],12,rubber)
   for(let j=0;j<3;j++)box(column,d*(r+18+j*6),51,-62,2,9,2,chrome)
  }
  if(bus){
   // Early Ikarus 280: two spokes and a low, padded horn bar.
   for(const d of [-1,1]){
    plate(control,[[d*40,-18],[d*(r-5),-8],[d*(r-5),8],[d*40,4]],12,-14,rubber)
    rod(control,[d*62,-4,3],[d*(r-12),4,3],2,'#484a49')
   }
   plate(control,[[-100,6],[-87,20],[87,20],[100,6],[94,-16],[79,-25],[-79,-25],[-94,-16]],17,0,ink)
   sphere(control,0,-2,14,83,21,10,'#181919')
  }else if(truck){
   rod(column,[0,0,-36],[0,0,-380],28,'#252827')
   for(const angle of [Math.PI/2,Math.PI*7/6,Math.PI*11/6]){
    const d=new T.Group()
    d.rotation.z=angle;control.add(d)
    plate(d,[[0,-19],[r-8,-11],[r-8,11],[0,19]],12,-7,rubber)
    rod(d,[58,0,8],[r-17,0,8],2,'#494b47')
   }
   sphere(control,0,0,6,48,48,25,ink)
  }else if(veteran){
   for(const d of [-1,1]){
    const height=s==='volga'?0:classic?6:s==='uaz'?60:33
    const width=classic?10:17
    plate(control,[[0,-width],[d*(r-7),height-width*.42],[d*(r-7),height+width*.42],[0,width]],13,-10,rubber)
    if(classic)rod(control,[d*55,4,9],[d*(r-20),height+1,8],3,chrome)
   }
   if(s==='uaz')rod(control,[0,0,0],[0,-r,0],15,rubber)
   sphere(control,0,0,6,52,52,23,ink)
   if(classic)mesh(control,new T.TorusGeometry(50,4,8,56),chrome,0,0,16)
   if(s==='volga'){
    mesh(control,new T.TorusGeometry(r*.76,3,8,80),chrome,0,0,15)
    for(const d of [-1,1])rod(control,[d*49,0,15],[d*r*.76,0,15],4,chrome)
   }
  }else if(s==='niva'){
   mesh(control,new T.TorusGeometry(r,20,14,8,.063),accent,0,0,0).rotation.z=Math.PI/2-.031
   for(const d of [-1,1]){
    plate(control,[[d*64,35],[d*181,31],[d*188,-37],[d*63,-33]],19,-12,ink)
    box(control,d*136,0,12,100,57,12,'#232628')
    for(let i=0;i<3;i++){
     box(control,d*(108+26*i),14,20,15,8,4,'#777e82')
     box(control,d*(108+26*i),-15,20,18,8,4,'#4b5156')
    }
    box(control,d*136,0,21,68,4,4,chrome)
    rod(control,[d*54,-43,0],[d*43,-r+10,0],16,ink)
    rod(control,[d*38,-81,14],[d*29,-r+19,14],3,chrome)
   }
   sphere(control,0,0,0,86,86,33,rubber)
   mesh(control,new T.TorusGeometry(76,1.7,7,54),ink,0,0,16)
  }else{
   const four=spec.spokes===4
   for(const d of [-1,1]){
    plate(control,[[d*54,42],[d*(r-12),28],[d*(r-10),-7],[d*68,-46]],16,-12,rubber)
    if(four)rod(control,[d*54,-45,0],[d*146,-151,0],18,rubber)
    if(s!=='volga'){
     plate(control,[[d*85,33],[d*156,23],[d*153,-10],[d*82,-25]],6,7,ink)
     for(let j=0;j<3;j++)box(control,d*(102+j*19),9,18,10,3,3,chrome)
     box(control,d*123,-6,19,38,5,4,'#53575a')
    }
    rod(control,[d*81,-35,7],[d*172,-9,7],4,sport?accent:chrome)
   }
   if(!four){
    plate(control,[[-56,-35],[56,-35],[18,-r*.84],[-18,-r*.84]],16,-8,rubber)
    for(const d of [-1,1])rod(control,[d*53,-51,12],[d*17,-r*.82,12],6,sport?accent:chrome)
   }
   if(sport){
    box(control,0,-122,13,49,41,12,'#892119')
    box(control,0,-121,21,29,24,6,'#d43a2e')
   }
   if(s==='bmw')sphere(control,0,0,0,89,85,32,rubber)
   else plate(control,[[-86,48],[-68,68],[68,68],[86,48],[76,-41],[46,-76],[-46,-76],[-78,-42]],24,-2,rubber)
  }
  if(!bus){
   const badge=layer(0,0,200,200,1,1,control)
   badge.m.position.set(0,0,35)
   badge.m.scale.setScalar(s==='niva'?.46:s==='dodge'?.68:classic?.345:.37)
   paintHub(badge.c,spec)
  }
  if(bus){
   // Floor-mounted selector to the driver's right, with a rubber gaiter.
   rod(root,[392,-672,-531],[373,-462,-559],10,'#383a39')
   rod(root,[373,-462,-559],[400,-328,-608],8,'#555856')
   for(let i=0;i<4;i++)sphere(root,392-i*2,-594+i*15,-541-i*2,49-i*7,14,46-i*7,rubber)
   sphere(root,400,-322,-609,25,24,25,'#222321')
   sphere(root,400,-308,-600,16,7,12,'#363735')
  }else if(classic||s==='uaz'||s==='niva'||s==='volga'){
   const shift=s==='uaz'?393:324
   rod(root,[shift+19,-464,-621],[shift,-340,-637],8,chrome)
   sphere(root,shift,-338,-637,25,23,26,ink)
   sphere(root,shift,-326,-624,15,7,10,'#3f4245')
  }
 }
 // Side windows, seat backs and the aisle are only drawn when the driver looks around.
 const surround=new T.Group()
 root.add(surround)
 const passenger=bus||s==='gazelle',air=jet||heli
 const width=air?890:bus?1480:truck?1320:1140,back=truck?825:bus?3450:passenger?2660:air?815:1630
 const ceiling=bus?640:jet?836:535
 const fabric=truck?'#664432':bus?'#5c6872':s==='classic'?'#79442b':s==='uaz'?'#53583e':s==='bmw'?'#714a39':s==='volga'?'#5b3025':'#26292f'
 const post=bus?'#e6e1d4':air?'#3b484c':spec.trim
 const front=-896
 box(root,0,-1030,-859,3500,590,18,ink)
 box(surround,0,-810,(back+front)/2,width*2,60,back-front,ink)
 if(!jet)box(surround,0,ceiling,(back+front)/2,width*2,32,back-front,air?rubber:'#605f59')
 else{
  // Curved canopy frames leave the sky visible overhead.
  for(const z of [0,565])mesh(surround,new T.TorusGeometry(872,23,8,36,Math.PI),ink,0,0,z)
 }
 for(const d of [-1,1]){
  const x=d*width
  box(surround,x,-509,(back+front)/2,64,638,back-front,post)
  box(surround,x,-190,(back+front)/2,84,38,back-front,ink)
  box(surround,x,ceiling-48,(back+front)/2,66,114,back-front,rubber)
  for(const z of [front,330,back])box(surround,x,121,z,70,ceiling+630,94,rubber)
  if(air){
   box(surround,d*688,-437,-26,375,465,1040,spec.trim)
   for(let i=0;i<6;i++)box(surround,d*683,-190,-382+i*136,229,32,94,ink)
   for(let i=0;i<4;i++)sphere(surround,d*657,-152,125+i*47,17,28,15,i===1?'#cb5135':chrome)
  }else if(!bus||d<0){
   box(surround,x-d*61,-376,-181,114,74,482,ink)
   box(surround,x-d*65,-259,-284,50,26,166,chrome)
   if(truck||['uaz','classic','niva'].includes(s)){
    rod(surround,[x-d*54,-440,-433],[x-d*119,-514,-492],16,chrome)
    sphere(surround,x-d*124,-514,-492,32,25,25,rubber)
   }
  }
 }
 function seat(x,z){
  if(bus){
   const vinyl='#733a2c',trim='#b18b68',steel='#aea9a1'
   const backrest=box(surround,x,-355,z,412,432,68,vinyl)
   backrest.rotation.x=.09
   box(surround,x,-598,z-170,423,79,409,vinyl)
   box(surround,x,-563,z-180,402,15,395,'#875341')
   for(const side of [-1,1]){
    const u=x+side*184
    rod(surround,[u,-805,z-272],[u,-640,z-272],13,steel)
    rod(surround,[u,-805,z],[u,-636,z],13,steel)
    rod(surround,[u,-286,z+34],[u,-119,z+34],13,steel)
    rod(surround,[u,-126,z+34],[u,-126,z-31],13,steel)
    rod(surround,[u,-541,z-50],[u,-151,z-16],4,trim)
   }
   rod(surround,[x-184,-119,z+34],[x+184,-119,z+34],13,steel)
   for(let i=0;i<4;i++)box(surround,x,-490+78*i,z-48+7*i,352,4,8,'#512d23')
   return
  }
  const cloth=fabric
  box(surround,x,-601,z-158,438,97,414,cloth)
  box(surround,x,-319,z,443,551,94,cloth).rotation.x=.1
  for(const d of [-1,1]){
   sphere(surround,x+d*197,-316,z-50,45,272,74,cloth)
   if(s==='niva'){
    const stripe='#ba2228'
    rod(surround,[x+d*153,-553,z-92],[x+d*126,-81,z-42],13,stripe)
    box(surround,x+d*144,-549,z-158,25,12,398,stripe)
   }
   rod(surround,[x+d*74,-91,z],[x+d*74,59,z],8,chrome)
  }
  for(let i=0;i<5;i++)box(surround,x,-154-68*i,z-53-i*7,304,6,9,ink)
  sphere(surround,x,59,z,182,115,74,cloth)
 }
 if(bus){
  // Ribbed floor, rubber entry treads and the service panels around the driver.
  box(surround,0,-778,1240,2900,10,4160,'#514e45')
  for(const x of [-537,537])box(surround,x,-770,1540,19,9,3290,'#aba391')
  for(const x of [-391,-286,-175,-62,62,175,286,391])
   box(surround,x,-770,1380,9,7,3650,'#343632')
  for(const x of [-1034,1034]){
   box(surround,x,605,1320,730,42,4120,'#e5dfcd')
   for(const z of [-377,602,1581,2560]){
    box(surround,x,571,z,284,30,545,'#3a3e3b')
    box(surround,x,551,z,246,16,512,'#fff3cd')
   }
   for(const z of [260,1120,1980,2840]){
    box(surround,Math.sign(x)*1440,294,z,48,550,56,'#dee0d5')
    box(surround,Math.sign(x)*1432,330,z+420,28,21,797,'#a6a29a')
   }
  }
  for(const x of [-264,-28,195]){
   const pedal=box(surround,x,-695,-695,x===195?74:119,163,25,'#282a29')
   pedal.rotation.x=-.66
   rod(surround,[x,-770,-565],[x,-652,-710],13,'#5d605b')
  }
  box(surround,-450,-683,-609,312,170,145,'#4b4e48')
  for(let i=0;i<6;i++)box(surround,-450,-622-i*21,-533,288,8,12,'#242525')
  // The driver's partition has a pale lower panel and a glazed upper half.
  box(surround,436,-490,-214,35,620,914,'#d1c9b7')
  for(const z of [-670,242])box(surround,436,214,z,42,782,38,'#d7d1c2')
  for(const y of [-174,596])box(surround,436,y,-214,46,38,948,'#c9c6bd')
  box(surround,436,183,-214,27,26,912,'#ceccbe')
  rod(surround,[400,-68,154],[400,59,154],10,'#676a63')
  for(const x of [820,1310])rod(surround,[x,-775,246],[x,ceiling,246],16,post)
  for(const z of [-578,-104,370]){
   box(surround,1422,-417,z,56,616,452,'#b08338')
   box(surround,1410,280,z,39,24,458,'#dcb46a')
   box(surround,1410,176,z+224,36,757,36,'#343837')
  }
  for(const z of [690,1600,2510]){
   for(const d of [-1,1]){
    seat(d*964,z)

    rod(surround,[d*655,-810,z],[d*655,ceiling,z],14,post)
    rod(surround,[d*655,164,z],[d*1180,164,z],14,post)
    box(surround,d*width,140,z,68,894,61,rubber)
   }
  }
  for(const d of [-1,1])rod(surround,[d*655,413,255],[d*655,413,back],18,post)
  box(surround,0,179,back,2530,172,80,rubber)
  for(const x of [-633,633])rod(surround,[x,409,3020],[x,407,back],19,post)
  for(const z of [910,1820,2730])for(const d of [-1,1]){
   rod(surround,[d*655,409,z],[d*655,267,z],11,'#e2dbcb')
   mesh(surround,new T.TorusGeometry(55,8,8,22),rubber,d*655,211,z)
  }
 }else if(truck){
  // Engine cover between the two seats. The selector is behind the driver's right shoulder.
  seat(941,248)
  const cover='#3f4234'
  box(surround,450,-501,-211,468,570,1020,cover)
  box(surround,450,-211,-205,479,24,1022,'#5a5849')
  for(const x of [265,636])box(surround,x,-196,-209,12,7,940,'#74715c')
  for(const z of [-577,115])box(surround,450,-196,z,424,8,41,'#32322c')
  rod(surround,[408,-212,262],[348,-140,322],12,ink)
  rod(surround,[348,-140,322],[345,-77,325],10,chrome)
  sphere(surround,345,-67,325,26,27,26,rubber)
  for(const x of [306,396]){
   rod(surround,[x,-753,-232],[x,-400,-308],10,chrome)
   sphere(surround,x,-399,-308,24,24,24,ink)
  }
  for(const x of [-224,0,172]){
   const pedal=box(surround,x,-695,-693,x===172?67:108,153,25,rubber)
   pedal.rotation.x=-.66
   rod(surround,[x,-770,-556],[x,-646,-710],12,'#5d605b')
  }
 }else if(air){
  if(heli)seat(-625,145)
  box(surround,0,0,back,width*2,1600,86,rubber)
  if(jet)for(const d of [-1,1])rod(surround,[d*255,-120,459],[d*315,412,588],53,'#646b55')
 }else{
  seat(728,199)
  if(s==='niva'){
   box(surround,360,-521,-195,224,255,1010,ink)
   box(surround,360,-354,166,219,101,476,'#313437')
   for(const d of [-1,1])box(surround,360+d*98,-301,166,3,3,437,'#bf3735')
  }
  for(const d of [-1,1])seat(d*555,back-298)
 }
 box(surround,0,-462,back,width*2,720,75,post)
 box(surround,0,ceiling-40,back,width*2,120,75,rubber)
 // A low-resolution, throttled rear view shares the existing renderer and world.
 let mirror,mirrorEye,aisle,aisleEye,insideMirror,lastMirror=-Infinity
 if(!jet&&!heli){
  const [x,y,w,h]=truck?[213,205,74,162]:bus?[188,242,79,169]:[(['classic','uaz','niva'].includes(s)?1110:1150)-112,96,224,59]
  mirror=new T.WebGLRenderTarget(bus||truck?96:320,bus||truck?224:96)
  mirrorEye=new T.PerspectiveCamera(bus||truck?36:26,w/h,.6,1600)
  const d=820,k=d/focal
  const face=new T.Mesh(new T.PlaneGeometry(w*k,h*k),new T.MeshBasicMaterial({map:mirror.texture,transparent:true,color:0xd9e6ef}))
  // Reverse the texture rather than the camera pose.
  const uv=face.geometry.attributes.uv
  for(let i=0;i<uv.count;i++)uv.setX(i,1-uv.getX(i))
  face.position.set((x+w/2-800)*k,(500-y-h/2)*k,-d)
  face.renderOrder=2;root.add(face)
  layers.push(face.material)
  if(bus){
   aisle=new T.WebGLRenderTarget(384,102)
   aisleEye=new T.PerspectiveCamera(46,224/59,10,3950)
   aisleEye.position.set(535,318,-348);aisleEye.rotation.set(-.19,Math.PI-.12,0,'YXZ')
   insideMirror=new T.Mesh(new T.PlaneGeometry(224*k,59*k),new T.MeshBasicMaterial({map:aisle.texture,transparent:true}))
   insideMirror.position.set(425*k,329*k,-d);insideMirror.renderOrder=2
   root.add(insideMirror);layers.push(insideMirror.material)
  }
 }
 function reflect(gl,world,cam,state,scene){
  const now=performance.now()
  if(!mirror||now-lastMirror<(state.speed>1?260:900)||state.opacity<.85)return
  lastMirror=now
  mirrorEye.position.copy(cam.position)
  if(bus||truck){
   // The exterior mirror sits outside the driver's window, facing the left flank.
   const offset=truck?.8:1.48
   mirrorEye.position.x-=offset*Math.cos(state.yaw)
   mirrorEye.position.z+=offset*Math.sin(state.yaw)
   mirrorEye.position.y+=.46
  }
  mirrorEye.rotation.set(-.065-state.slope,state.yaw+Math.PI+(bus||truck?.1:0),0,'YXZ')
  const target=gl.getRenderTarget()
  try{
   gl.setRenderTarget(mirror);gl.render(world,mirrorEye)
   if(bus){
    surround.visible=true;insideMirror.visible=false
    scene.background=new T.Color(0x899aa3)
    gl.setRenderTarget(aisle);gl.render(scene,aisleEye)
   }
  }finally{
   if(bus){insideMirror.visible=true;scene.background=null}
   gl.setRenderTarget(target)
  }
 }
 return {
  root,control,layers,materials,instruments,reflect,surround,grips,
  dispose(){
   root.traverse(o=>o.geometry?.dispose())
   for(const m of layers){if(!m.map.isRenderTargetTexture)m.map.dispose();m.dispose()}
   mirror?.dispose();aisle?.dispose()
   for(const m of materials.values())m.dispose()
  }
 }
}

export function driverCabin(){
 const scene=new T.Scene(),eye=new T.PerspectiveCamera(68,1,1,4000)
 const sky=new T.HemisphereLight(0xfffaf0,0x8995a8,1.9),sun=new T.DirectionalLight(0xfff8e6,2.1)
 sun.position.set(-4,7,3);scene.add(sky,sun)
 let current,model,lastSample,previousLight
 return function draw(gl,cam,state,night,world){
  const {key,turn,opacity}=state
  if(current!==key){
   if(model){scene.remove(model.root);model.dispose()}
   model=assembly(interiors[key]);current=key
   scene.add(model.root);lastSample=previousLight=null
  }
  const flight=key==='plane'||key==='drone'
  const {root,control,layers,materials,instruments}=model
  const relative=state.orientation.clone().invert().multiply(cam.quaternion)
  model.reflect(gl,world,cam,state,scene)
  model.surround.visible=Math.abs(relative.w)<.994||cam.aspect>2.25
  eye.quaternion.copy(relative)
  eye.aspect=cam.aspect;eye.fov=cam.fov;eye.updateProjectionMatrix()
  // Keep the dials in frame in portrait as well as on wide desktops.
  const scale=Math.min(1,cam.aspect*1.35)
  root.scale.set(scale,scale,1)
  root.position.y=35*(1-scale)
  if(flight)control.rotation.set(-state.slope,0,turn*-.24)
  else control.rotation.z=turn*(key==='Ikarus-280'?1.55:1.04)
  for(const move of model.grips)move()
  const sample=[Math.round(state.speed),state.reverse]
  if(key==='GAZ-24')sample.push(Math.floor((state.trip??0)/100),Math.floor(Date.now()/60000))
  if(flight||interiors[key].style==='bmw')sample.push(Math.round(state.yaw*57.3))
  if(flight)sample.push(Math.round(state.alt),Math.round(state.bank*100),Math.round(state.slope*100))
  const reading=sample.join()
  if(lastSample!==reading){
   instruments.c.clearRect(460,400,680,650)
   paintInstruments(instruments.c,interiors[key],state)
   instruments.map.needsUpdate=true;lastSample=reading
  }
  for(const m of layers)m.opacity=opacity
  if(previousLight!==night){
   layers[0].color.setScalar(1-.68*night)
   sky.intensity=1.9-1.24*night;sun.intensity=2.1-1.63*night;previousLight=night
  }
  for(const m of materials.values()){
   m.transparent=opacity<.99;m.opacity=opacity
  }
  const auto=gl.autoClear;gl.autoClear=false
  try{gl.clearDepth();gl.render(scene,eye)}finally{gl.autoClear=auto}
 }
}
