// Vashkevicha verges and private approaches visible in the 2025 panoramas.
const treeSites=[
 [829.7,-1734.7,8.4],[852.7,-1724.7,9.4],[874.9,-1712.9,8.8],
 [896.9,-1700.2,9.6],[836.3,-1720.3,8.2],[858.3,-1708.7,10.1],
 [880.1,-1696.5,8.9],[913.2,-1677.7,7.7],
 [984.8,-1654.1,9.5,true],[1006.8,-1641.8,8.8,true],
 [1028.8,-1629.4,10.4],[1050.9,-1617,8.7,true],[1072.9,-1604.4,9.8],
 [1094.9,-1591.8,9.5,true],[1116.9,-1579.3,9.4],[1138.9,-1566.7,8.2,true],
 [1160.9,-1554.1,8.8],[968.2,-1650.1,8.7],[1012.2,-1625.5,8.9],
 [1045.1,-1607,8.2],[1067.1,-1594.4,8.8,true],[1089.1,-1581.8,9.9],
 [1111.1,-1569.2,9.3],[1133.1,-1556.6,10.2],[1155.1,-1544,8.1,true],
 [1244.2,-1507.2,7.6],[1258.8,-1484.2,8.2],[1279,-1487.4,9.3],
 [1286.8,-1468.5,9.2],[1307,-1471.8,10.2],[1307.8,-1456.8,8.4],
 [1328,-1460,9.8],[1342,-1452.2,8.7],[1363,-1440.5,10.4],
 [1363.8,-1425.5,9.3],[1377,-1432.6,8.3],[1377.8,-1417.6,9.6],
 [1419.1,-1408.7,8.7],[1426.7,-1389.6,9.8]
]
const shrubSites=[
 [842.2,-1729],[867.2,-1715.7],[891.3,-1702],[901.3,-1696.3],
 [1016.2,-1635.1],[1057.7,-1601],[1082.3,-1597.7],[1100.7,-1576.4],
 [1130.3,-1570.2],[1143.7,-1551.8],[1162.7,-1541],
 [1248.5,-1491.7],[1256.4,-1487.5],[1293.8,-1464.6],[1314,-1467.9],
 [1356,-1444.4],[1370,-1436.5],[1384.8,-1413.7],[1391,-1424.8],
 [1412.7,-1397.8],[1422.8,-1393.8]
]
const aprons=[
 [849.3,-1713.4,4.2,5.5,'gray'],
 [874.2,-1700,3.5,4.9,'plain'],
 [1077.05,-1588.45,3.4,4.7,'light'],
 [1272.1,-1477.3,7.4,6.5,'plain'],
 [1294.4,-1481.9,5.3,6.2,'gray'],
 [1347.1,-1435.4,6,6.4,'brick'],
 [1421.8,-1393.4,5,5.1,'light']
]
const pavers={
 plain:['#a9a090','#a39c90','#aea596'],
 gray:['#a49f96','#9c9890','#b2ada1'],
 brick:['#ad8872','#b19481','#a78677'],
 light:['#bdb4a0','#b1a994','#c5bba3']
}
const angle=.51

export function paintVashWest(c,fine){
 c.save()
 // Narrow country-side drainage where the western carriageway is unmarked.
 for(const [color,width] of [['#928d81',.52],['#6f6b63',.16]]){
  c.strokeStyle=color
  c.lineWidth=width
  c.beginPath()
  c.moveTo(841.9,-1728.3)
  c.lineTo(871.9,-1712.4)
  c.lineTo(899.8,-1696.4)
  c.stroke()
 }
 // Grass between the curb and walking strip on the older frontage.
 c.strokeStyle='#67834d'
 c.lineWidth=1.25
 for(const [x,z,u,v] of [[1063.2,-1608.8,1093.8,-1591.3],[1138.7,-1565.2,1167,-1549]]){
  c.beginPath()
  c.moveTo(x,z)
  c.lineTo(u,v)
  c.stroke()
 }
 for(const [x,z,width,depth,style] of aprons){
  const tones=pavers[style]
  c.save()
  c.translate(x,z)
  c.rotate(angle)
  c.fillStyle=tones[0]
  c.fillRect(-width/2,-depth/2,width,depth)
  if(fine&&style!=='plain'){
   const rows=Math.ceil(depth/.46),cols=Math.ceil(width/.52)
   const w=width/cols,d=depth/rows
   for(let row=0;row<rows;row++)for(let col=0;col<cols;col++){
    c.fillStyle=tones[(row*7+col*5)%tones.length]
    c.fillRect(-width/2+col*w+.02,-depth/2+row*d+.02,w-.04,d-.04)
   }
  }
  c.restore()
 }
 c.restore()
}
export function vashWest(art,height){
 const place=(x,z,a=0)=>art.place(x,height(x,z),z,a)
 const foliage=['#426a3d','#537744','#5e7d49','#476f3d']
 art.level('trees',690)
 for(const [i,[x,z,h,birch]] of treeSites.entries()){
  const p=place(x,z,i*1.18),bark=birch?'#dad1b9':'#6b5949'
  const trunk=.32+(i%3)*.05
  p.cyl(0,h*.36,0,trunk,h*.72,bark)
  if(birch)for(let ring=0;ring<5;ring++)p.cyl(0,.55+ring*.43,0,trunk+.008,.03+(ring%3)*.013,'#82766a')
  for(const s of [-1,1]){
   p.rod(0,h*.37,0,s*1.17,h*.72,.19,.15,birch?'#bdb49f':'#69584a')
   p.part('hedge',s*1.32,h*.73,.12+s*.26,4.6,h*.47,4.8,foliage[(i+(s+1)/2)%4])
  }
  p.part('stone',0,h*.89,-.09,5.28,h*.40,5.04,foliage[(i+1)%4])
 }
 for(const [i,[x,z]] of shrubSites.entries()){
  const p=place(x,z,i*1.13)
  p.part('hedge',0,.50,0,1.92,1.26,1.49,foliage[i%4])
  p.part('hedge',.67,.38,-.16,1.23,.95,1.16,foliage[(i+2)%4])
 }
 function wall(points){
  for(let i=1;i<points.length;i++){
   const [x,z]=points[i-1],[u,v]=points[i]
   const y=height(x,z),Y=height(u,v),rise=Y-y,d=Math.hypot(u-x,v-z)
   const frame=art.place((x+u)/2,(y+Y)/2,(z+v)/2,Math.atan2(v-z,u-x))
   const tilt=Math.atan2(rise,d),length=Math.hypot(rise,d)
   frame.part('box',0,.13,0,length+.04,.33,.34,'#988570',0,tilt)
   frame.part('box',0,.83,0,length+.03,1.19,.28,'#c3a180',0,tilt)
   frame.part('box',0,1.46,0,length+.06,.11,.37,'#a08971',0,tilt)
  }
  for(const [x,z] of points){
   const p=place(x,z,angle)
   p.box(0,.8,0,.42,1.6,.44,'#b39474')
   p.box(0,1.62,0,.54,.13,.56,'#8f7964')
  }
 }
 art.level('public',335)
 // Short boundaries with gaps opposite mapped property entrances.
 wall([[996.4,-1646.2],[1000.3,-1644],[1004.15,-1641.8]])
 for(const [x,z,u,v] of [[1052.4,-1615.7,1061.4,-1610.55],[1092,-1580.85,1100.4,-1576.05],[1144.4,-1550.65,1153,-1545.75]]){
  const y=height(x,z),Y=height(u,v),rise=Y-y,d=Math.hypot(u-x,v-z)
  const f=art.place((x+u)/2,(y+Y)/2,(z+v)/2,Math.atan2(v-z,u-x))
  const tilt=Math.atan2(rise,d),length=Math.hypot(d,rise)
  f.part('box',0,.16,0,length+.04,.40,.29,'#aa9a82',0,tilt)
  f.part('box',0,.38,0,length+.04,.08,.37,'#b3a58d',0,tilt)
  for(const h of [.60,1.05])f.rod(-d/2,h-rise/2,0,d/2,h+rise/2,0,.05,'#514d42')
  const posts=Math.ceil(d/.45)
  for(let j=0;j<=posts;j++){
   const t=j/posts-.5
   f.box(d*t,.81+rise*t,0,.034+(j%5===0)*.053,.85,.043,'#5a5548')
  }
 }
 // Leave the side-street throat at x1251 and each garage driveway open.
 wall([[1258.4,-1500.65],[1262.4,-1498.4],[1266.6,-1496.1]])
 wall([[1272.6,-1492.8],[1276.2,-1490.8],[1279.9,-1488.7]])
 art.level('land')
}
