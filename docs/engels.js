// Engels Street from Oktyabrskaya to Kalinina, surveyed in the 2025 panoramas.
const axis=[1021,-2374,1099,-2507,1125,-2545,1157,-2592,1227,-2694,1317,-2818,1321,-2824]
const sidewalkRuns=[
 [1027,1050,-5.4],[1064,1093,-5.6],[1106,1120,-5.6],[1133,1150,-5.8],
 [1164,1184,-5.45],[1189,1220,-5.65],[1234,1259,-5.75],[1262,1280,-5.8],[1284,1314,-5.45],
 [1031,1059,5.65],[1061,1090,5.75],[1106,1121,5.75],[1129,1148,5.75],[1164,1195,5.25],
 [1201,1220,5.3],[1235,1257,5.25],[1264,1290,5.4],[1297,1314,5.55]
]
const boundaries=[
 [1045,1052,-7.3,'sand'],[1058,1068,-7.1,'burgundy'],[1073,1081,-7.3,'burgundy'],
 [1081,1091,-7.3,'sand'],[1105,1117,-7.3,'brick'],[1117,1120,-7.3,'gray'],
 [1134,1147,-7.3,'sand'],[1149,1152,-7.4,'sand'],[1165,1172,-7.25,'sand'],
 [1175,1193,-7.35,'pink'],[1197,1205,-7.35,'brown'],[1209,1219,-7.25,'sand'],
 [1237,1251,-7.45,'brick'],[1260,1269,-8.1,'brown'],[1274,1283,-7.85,'sand'],
 [1286,1295,-7.4,'brown'],[1300,1310,-7.6,'green'],
 [1062,1074,7.55,'gray'],[1080,1092,7.45,'gray'],[1106,1118,7.8,'sand'],
 [1138,1150,7.7,'blueRail'],[1165,1172,7.3,'sand'],[1182,1194,7.35,'gray'],
 [1199,1209,7.3,'brown'],[1211,1220,7.35,'brick'],[1235,1245,7.3,'sand'],
 [1269,1280,7.65,'brick'],[1286,1294,7.6,'green'],[1298,1312,7.5,'sand']
]
const trees=[
 [1041,5.1],[1055,9.4],[1065,10.3],[1076,-5.1],[1086,-4.4],[1092,6.85],
 [1107,-4.35],[1111,4.65],[1122,-4.45],[1129,4.55],[1137,-7.05,'spruce'],
 [1146,-4.35],[1152,9.25],[1165,-4.5],[1170,5.3],[1187,4.75],[1196,-4.6],
 [1206,7.65],[1217,-4.15],[1220,4.8],[1235,-4.4],[1244,4.45],
 [1253,-5.05],[1262,4.45],[1273,-5.05],[1281,4.55],[1291,-6.2,'poplar'],
 [1300,4.4],[1306,-4.5],[1315,5.05]
]
const aprons=[
 [1040,5.8,4.5,4.6],[1054,-5.65,4.5,5.0],[1071,5.45,5.4,5.0],
 [1087,6.1,8.6,5.7],[1110,6.35,6.8,6.1],[1142,-5.6,6.0,5.5],
 [1149,5.2,6.4,4.5],[1177,-5.5,4.9,5.2],[1199,5.1,4.6,4.7],
 [1214,-5,4.8,4.7],[1249,5.25,4.6,4.7],[1268,-5.5,5.7,5.6],
 [1286,5.45,5.5,5.3],[1309,-5.2,4.6,4.7],[1311,5.4,5.6,5.4]
]
const crossingSites=[
 [1150.6,-2596.47,5.5,.610,0],
 [1231.1,-2699.66,5.5,-.942,0],
 [1314,-2827.9,5.5,.509,0]
]
export const engelsCrossings=crossingSites

function atX(x,offset=0){
 let i=0
 while(i+4<axis.length&&x>axis[i+2])i+=2
 const dx=axis[i+2]-axis[i],dz=axis[i+3]-axis[i+1],angle=Math.atan2(dz,dx)
 return [x-offset*Math.sin(angle),axis[i+1]+(x-axis[i])*dz/dx+offset*Math.cos(angle),angle]
}

function pedestrianPaths(){
 const paths=sidewalkRuns.map(([lo,hi,offset])=>{
  const line=axis.filter((v,i)=>i%2===0&&v>lo&&v<hi)
  return [1.25,'',[lo,...line,hi].flatMap(x=>atX(x,offset).slice(0,2))]
 })
 for(const side of [-1,1])for(const arm of [-1,1]){
  const a=.61
  const line=[[arm*25,side*5.05],[arm*7.1,side*5.05],[arm*5.1,side*6.7],[arm*5.1,side*9.6]]
   .flatMap(([u,v])=>[1157+u*Math.cos(a)-v*Math.sin(a),-2592+u*Math.sin(a)+v*Math.cos(a)])
  paths.push([1.25,'',line])
 }
 return paths
}
const walks=pedestrianPaths()
export function engelsWalks(map){return {...map,p:[...map.p,...walks]}}

function clearance(map){
 const edges=[],buildings=[]
 function add(path,gap){
  for(let i=2;i<path.length;i+=2){
   const x=path[i-2],z=path[i-1],dx=path[i]-x,dz=path[i+1]-z,length=dx*dx+dz*dz
   if(length)edges.push({x,z,dx,dz,length,gap})
  }
 }
 function local(path){
  for(let i=0;i<path.length;i+=2)if(path[i]>985&&path[i]<1365&&path[i+1]>-2860&&path[i+1]<-2320)return true
  return false
 }
 for(const [w,,line] of [...map.r,...map.p,...walks])if(local(line))add(line,w/2+.23)
 for(const [,path] of map.b)if(local(path)){
  buildings.push(path)
  add(path,.15)
 }
 return (x,z,r)=>!buildings.some(path=>{
  let inside=false
  for(let i=2;i<path.length;i+=2){
   const u=path[i-2],v=path[i-1],q=path[i+1]
   if((v>z)!==(q>z)&&x<u+(z-v)*(path[i]-u)/(q-v))inside=!inside
  }
  return inside
 })&&edges.every(({x:u,z:v,dx,dz,length,gap})=>{
  const t=Math.max(0,Math.min(1,((x-u)*dx+(z-v)*dz)/length))
  return Math.hypot(x-u-t*dx,z-v-t*dz)>=gap+r
 })
}

const materials={
 sand:['#b7aa91','#c5b69e'],brick:['#a8a69a','#bbb9a9'],pink:['#ac9186','#bba297'],
 burgundy:['#653d36','#805045'],brown:['#55483e','#6a584c'],gray:['#8e9694','#a0a6a2'],
 green:['#45604b','#57705a'],blueRail:['#365c78','#4f7290']
}

export function engels(art,height,map){
 const clear=clearance(map)
 function place(x,z,angle=0){return art.place(x,height(x,z),z,angle)}
 function verge(x,offset,r,rotation){
  const [u,z,a]=atX(x,offset)
  if(clear(u,z,r))return place(u,z,a+rotation)
 }
 art.level('trees',575)
 for(const [i,[x,offset,kind]] of trees.entries()){
  const p=verge(x,offset,.53,i*.77)||verge(x,offset+Math.sign(offset)*2.15,.55,i*.77)
  if(!p)continue
  const h=(kind==='poplar'?12.4:kind==='spruce'?10:7.5)+i%7*.52,bark='#645544'
  p.cyl(0,h*.365,0,.42,h*.73,bark)
  if(i%3===0)p.cyl(0,.48,0,.449,.98,'#c7bfaa')
  if(kind==='spruce'||kind==='poplar'){
   const pine=kind==='spruce',base=pine?4.6:3.28
   for(let k=0;k<5;k++){
    const w=base-k*.48
    p.part(pine?'spire':'hedge',0,h*(.43+k*.119),0,w,h*.39,w*.94,k%2?'#4d7146':'#3e623e',k*.36)
   }
  }else{
   for(const side of [-1,1]){
    p.rod(0,h*.37,0,side*1.1,h*.7,.33,.16,bark)
    p.part('hedge',side*1.38,h*.73,side*.3,4.31,h*.45,4.64,side<0?'#4c713c':'#608344')
   }
   p.part('stone',.16,h*.89,.07,4.9,h*.39,4.57,'#547745')
  }
 }
 for(let x=1042,i=0;x<1317;x+=4.1,i++)for(const side of [-1,1]){
  if((i+side)%3===0||[1099,1157,1227,1321].some(u=>Math.abs(x-u)<8))continue
  if(side===1&&[[1058,1079],[1135,1154],[1187,1207]].some(([a,b])=>x>=a&&x<=b))continue
  const p=verge(x,side*(4.25+i%4*.48),1.09,i*.79)
  if(p)p.part('hedge',0,.48,0,1.68,.99+i%4*.18,1.35,i%3?'#577640':'#446637')
 }

 art.level('public',320)
 function fence([lo,hi,offset,style],sideRoad){
  const count=Math.ceil((hi-lo)/2.0),step=(hi-lo)/count
  const [color,trim]=materials[style],rail=style==='blueRail',metal=['green','gray','brown','burgundy'].includes(style)
  const align=sideRoad??atX
  for(let k=0;k<count;k++){
   const x=lo+(k+.5)*step,[u,z,a]=align(x,offset)
   if(!clear(u,z,.88))continue
   const p=place(u,z,a),h=rail?1.5:metal?1.65:1.45
   const [x0,z0]=align(x-step/2,offset),[x1,z1]=align(x+step/2,offset)
   const len=Math.hypot(x1-x0,z1-z0),slope=Math.atan2(height(x1,z1)-height(x0,z0),len)
   if(rail){
    p.part('box',0,.11,0,len+.03,.37,.29,'#8b9088',0,slope)
    for(const y of [.35,1.46])p.part('box',0,y,0,len+.02,.047,.054,color,0,slope)
    for(let j=0;j<11;j++)p.box(len*(j/11-.48),.92,0,.043,1.17,.048,color)
    p.box(-len*.47,.88,0,.07,1.63,.076,trim)
   }else if(metal){
    p.part('box',0,.74,0,len+.025,h,.09,color,0,slope)
    for(let j=0;j<13;j++)p.box(len*(j/13-.46),.75,.05,.04,h-.11,.031,j%2?trim:color)
   }else{
    p.part('box',0,.58,0,len+.026,h+.1,.38,color,0,slope)
    p.part('box',0,h-.05,0,len+.03,.11,.49,style==='sand'?'#956757':trim,0,slope)
    if(style==='brick')for(let j=0;j<6;j++)p.box(0,.12+j*.21,.196,len*.99,.024,.018,'#8c8679')
    if(k%2===0)p.box(-len*.43,.75,0,.27,1.53,.54,trim)
   }
  }
 }
 for(const row of boundaries)fence(row)
 const angle=.61
 const kh=(x,z)=>[1157+x*Math.cos(angle)-z*Math.sin(angle),-2592+x*Math.sin(angle)+z*Math.cos(angle),angle]
 fence([-22,-7,-5.5,'sand'],kh)
 fence([-27,-9,6.15,'brick'],kh)
 fence([9,23,-5.25,'sand'],kh)
 fence([9,27,5.7,'blueRail'],kh)

 function sign(x,z,facing,kind){
  const p=place(x,z,facing)
  p.cyl(0,1.11,0,.068,2.22,'#888b85')
  if(kind==='priority'){
   p.box(0,2.11,0,.60,.60,.06,'#eeeade',0,Math.PI/4)
   p.box(0,2.11,.038,.44,.44,.03,'#e3b32c',0,Math.PI/4)
  }else if(kind==='yield'){
   for(let j=0;j<16;j++){
    const i=j+.5,y=1.82+i*.038
    p.box(0,y,0,i*.046,.04,.058,'#9e322b')
    if(j>4&&j<14)p.box(0,y,.036,(i-4)*.046,.041,.039,'#f4eee5')
   }
  }else{
   if(kind==='cross')p.box(0,2.13,0,.73,.73,.06,'#cfdf40')
   p.box(0,2.13,.041,.57,.57,.043,'#245180')
   for(let i=0;i<13;i++)p.box(0,2.34-i*.032,.074,.036+i*.042,.033,.029,'#f1eee5')
   if(kind==='cross'){
    p.part('orb',.019,2.245,.10,.071,.079,.028,'#263138')
    p.rod(.014,2.205,.105,-.032,2.10,.105,.032,'#263138')
    p.rod(-.032,2.1,.105,-.098,1.99,.105,.032,'#263138')
    p.rod(-.032,2.10,.105,.085,2.018,.105,.032,'#263138')
    p.rod(.014,2.181,.105,.084,2.12,.105,.029,'#263138')
   }else p.part('orb',0,2.01,.10,.29,.089,.031,'#263138')
  }
 }
 for(const [x,z,a,type] of [
  [1159.3,-2585.5,.60,'priority'],[1154.1,-2599.6,-2.54,'priority'],
  [1147.2,-2594.7,2.18,'yield'],[1166.1,-2591.4,-.96,'yield'],
  [1148.1,-2591.4,2.18,'cross'],[1153.4,-2601.35,-.96,'cross'],
  [1170.5,-2587.3,-.96,'hump'],[1229.1,-2685.6,.60,'priority'],
  [1227.2,-2703.65,.61,'cross'],[1234.8,-2698.0,-2.53,'cross'],
  [1317.7,-2814.9,.63,'yield'],[1313.1,-2823.5,2.08,'cross'],[1316.1,-2832.85,-1.06,'cross']
 ])sign(x,z,a,type)
 for(const [x,z,a] of [[1148.9,-2590.5,-.97],[1165,-2593.45,-.96],[1226,-2684,-.95],[1305,-2809,-.94]]){
  const p=place(x,z,a)
  p.cyl(0,3.51,0,.167,7.18,'#959185')
  p.cyl(0,.87,0,.192,1.74,'#a39d90')
  p.rod(-.42,6.88,0,.41,6.88,0,.069,'#5f615b')
  for(const side of [-1,1])p.cyl(side*.35,6.99,0,.068,.19,'#656e59')
 }
 art.level('land')
}

function stroke(c,path,width,color){
 c.beginPath()
 for(let i=0;i<path.length;i+=2)c.lineTo(path[i],path[i+1])
 c.lineWidth=width
 c.strokeStyle=color
 c.stroke()
}

export function paintEngels(c,real,fine){
 c.save()
 c.lineCap='butt'
 c.lineJoin='round'
 for(const [width,,path] of walks){
  stroke(c,path,width+.28,real?'#817b6d':'#b5aa94')
  stroke(c,path,width,real?'#9c968a':'#c3baaa')
 }
 for(const [x,offset,width,depth] of aprons){
  const [u,z,a]=atX(x,offset)
  c.save()
  c.translate(u,z)
  c.rotate(a)
  c.fillStyle=real?'#9d998d':'#b7ae9e'
  c.fillRect(-width/2,-depth/2,width,depth)
  if(fine){
   c.fillStyle='#726e6050'
   for(let s=-width/2+1.18;s<width/2;s+=1.18)c.fillRect(s,-depth/2,.034,depth)
  }
  c.restore()
 }
 const across=[1163,-2588.15,1239,-2539.34]
 stroke(c,across,.115,real?'#c0bdb0':'#e7e3d6')
 c.save()
 c.translate(1166.6,-2585.82)
 c.rotate(.57)
 c.fillStyle='#625f58'
 c.fillRect(-.81,-2.68,1.62,5.36)
 for(let i=0;i<12;i++){
  c.fillStyle=i%2?'#aaa299':'#d0c3a4'
  c.fillRect(i%2?-.48:0,-2.52+i*.44,.46,.4)
 }
 c.restore()
 if(fine){
  for(const [x,z,r] of [[1158.8,-2591.6,.34],[1157.4,-2586.5,.29],[1240,-2709,.29],[1311,-2810.5,.27]]){
   c.beginPath();c.arc(x,z,r,0,Math.PI*2)
   c.fillStyle='#56534b';c.fill()
   c.strokeStyle='#777264';c.lineWidth=.055;c.stroke()
  }
 }
 c.restore()
}


export const engelsFrontStyle={
 11514:{wall:'#b95842',roof:'#765952',height:4.05,flat:true},
 12911:{wall:'#aea389',roof:'#965248',height:3.65},
 13289:{wall:'#c6b285',roof:'#9f8e76',height:7.85,flat:true,kind:'public'}
}

// The existing footprints remain the building shells. Replace only the street-facing finishes.
export function engelsFront(art,id,path,base,top){
 const corner=id===12911,shop=id===11514
 const edges=corner?[[3,2],[2,1]]:shop?[[3,2],[2,1]]:[[0,1],[1,2],[2,3],[3,4],[4,5]]
 art.level('public',420)
 const faces=new Set()
 for(const [i,j] of edges){
  const x=path[2*i],z=path[2*i+1],u=path[2*j],v=path[2*j+1],w=Math.hypot(u-x,v-z)
  if(!w)continue
  const h=top-base,normal=Math.atan2(v-z,u-x)
  // Use the side away from the footprint interior.
  let cx=0,cz=0
  for(let k=0;k<path.length-2;k+=2){cx+=path[k];cz+=path[k+1]}
  cx/=path.length/2-1;cz/=path.length/2-1
  const mx=(x+u)/2,mz=(z+v)/2
  const outward=(cx-mx)*-Math.sin(normal)+(cz-mz)*Math.cos(normal)<0
  const f=art.place(mx,base,mz,outward?normal:normal+Math.PI)
  const main=engelsFrontStyle[id].wall,cream=corner?'#e2dfd2':'#e0d4b4'
  f.box(0,h*.49,.049,w,h-.04,.102,main)
  f.box(0,.2,.105,w,.42,.15,corner?'#928875':'#7f715f')
  if(shop){
   f.box(0,h-.38,.19,w,.63,.38,'#873f30')
   f.box(0,h-.93,.39,w,.13,.76,'#b48873')
   const n=Math.max(2,Math.floor(w/2.0))
   for(let k=0;k<n;k++){
    const x=w*((k+.5)/n-.5)
    f.box(x,1.68,.11,w/n-.21,2.61,.10,'#463b32')
    f.box(x,1.69,.176,w/n-.40,2.36,.05,'#53626a')
    f.box(x,1.65,.222,.042,2.45,.051,'#493b32')
   }
  }else{
   const tall=!corner,band=tall?'#b18b76':cream
   f.box(0,h-.37,.12,w+.035,tall?.51:.23,.21,band)
   if(tall){
    f.box(0,3.43,.16,w+.08,.23,.30,cream)
    f.box(0,3.67,.13,w+.04,.33,.23,band)
   }
   const count=Math.max(1,Math.floor(w/(corner?2.28:2.65)))
   for(let k=0;k<count;k++){
    const x=w*((k+.5)/count-.5),y=corner?1.90:5.37
    f.box(x,y,.14,1.52,corner?1.69:1.57,.14,cream)
    f.box(x,y,.223,1.24,corner?1.38:1.28,.055,'#597082')
    f.box(x,y,.256,.066,1.35,.048,cream)
    if(corner)f.box(x,y+.16,.255,1.26,.06,.051,cream)
   }
   if(corner)for(const side of [-1,1])f.box(side*(w/2-.14),h*.46,.145,.22,h*.9,.19,cream)
  }
  faces.add(Math.min(i,j))
 }
 art.level('land')
 return faces
}
