// West Vashkevicha verges and private approaches visible in the 2025 panoramas.
const treeSites=[
 [1244.2,-1507.2,7.6],[1258.8,-1484.2,8.2],[1279,-1487.4,9.3],
 [1286.8,-1468.5,9.2],[1307,-1471.8,10.2],[1307.8,-1456.8,8.4],
 [1328,-1460,9.8],[1342,-1452.2,8.7],[1363,-1440.5,10.4],
 [1363.8,-1425.5,9.3],[1377,-1432.6,8.3],[1377.8,-1417.6,9.6],
 [1419.1,-1408.7,8.7],[1426.7,-1389.6,9.8]
]
const shrubSites=[
 [1248.5,-1491.7],[1256.4,-1487.5],[1293.8,-1464.6],[1314,-1467.9],
 [1356,-1444.4],[1370,-1436.5],[1384.8,-1413.7],[1391,-1424.8],
 [1412.7,-1397.8],[1422.8,-1393.8]
]
const aprons=[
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
 for(const [i,[x,z,h]] of treeSites.entries()){
  const p=place(x,z,i*1.18)
  p.cyl(0,h*.36,0,.32+(i%3)*.05,h*.72,'#6b5949')
  for(const s of [-1,1]){
   p.rod(0,h*.37,0,s*1.17,h*.72,.19,.15,'#69584a')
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
 // Leave the side-street throat at x1251 and each garage driveway open.
 wall([[1258.4,-1500.65],[1262.4,-1498.4],[1266.6,-1496.1]])
 wall([[1272.6,-1492.8],[1276.2,-1490.8],[1279.9,-1488.7]])
 art.level('land')
}
