// Roadside details on Krasnogvardeyskaya from the 2025 panoramas.
const trees=[
 [1519.8,-1205.7],[1531.8,-1226.5],[1549.8,-1257.7],[1561.8,-1278.5],
 [1585.8,-1320.3],[1591.8,-1330.9],[1603.8,-1352.1],[1615.8,-1373.3],
 [1621.8,-1383.9],[1633.8,-1405.1],[1645.8,-1426.4],
 [1524.2,-1189.3],[1536.2,-1210.1],[1548.2,-1230.9],[1560.2,-1251.7],
 [1572.2,-1272.5],[1584.2,-1293.3],[1602.2,-1325],[1614.2,-1346.2],
 [1626.2,-1367.4],[1638.2,-1388.6],[1650.2,-1409.8]
]
const angle=-1.05

export function paintKrasnogvardeyskaya(c,fine){
 c.save()
 for(const [x,z,w,d,col] of [
  [1522.1,-1206.4,4.7,1.35,'#b4aa99'],[1533.5,-1225.8,8.4,1.35,'#b0a797'],
  [1552.35,-1266.2,10.4,1.35,'#b4aa99'],[1563.5,-1284.5,7.1,1.7,'#b7ab97'],
  [1528.2,-1196.3,3.3,4.7,'#aaa79d'],[1542.5,-1222.5,4.3,4.9,'#b3aea2'],
  [1573,-1274.1,4.55,4.6,'#afaa9e'],[1608.3,-1336.1,3.9,4.65,'#aaa69b'],
  [1640.25,-1417.3,5.3,2.9,'#a09783']
 ]){
  c.save()
  c.translate(x,z)
  c.rotate(angle)
  c.fillStyle=col
  c.fillRect(-w/2,-d/2,w,d)
  if(fine){
   c.fillStyle='#9e9587'
   for(let i=.55;i<w;i+=.55)c.fillRect(-w/2+i,-d/2,.025,d)
  }
  c.restore()
 }
 c.restore()
}

export function krasnogvardeyskaya(art,height){
 const place=(x,z,a=angle)=>art.place(x,height(x,z),z,a)
 const greens=['#4f743f','#507041','#41673a','#60804a']
 art.level('trees',660)
 for(const [i,[x,z]] of trees.entries()){
  const h=7.7+(i*17%11)*.37,a=place(x,z,i*1.37)
  a.cyl(0,h*.35,0,.32+i%4*.045,h*.7,'#695841')
  for(const side of [-1,1]){
   a.rod(0,h*.4,0,side*1.02,h*.71,.14,.14,'#6d5c46')
   a.part('hedge',side*1.3,h*.71,.15,4.4,h*.48,4.6,greens[(i+(side+1)/2)%4])
  }
  a.part('stone',.02,h*.85,-.08,4.7,h*.41,4.95,greens[(i+1)%4])
 }
 for(const [i,[x,z]] of [[1517.5,-1202.4],[1528.2,-1196.3],[1552.5,-1263.1],[1563.2,-1256.9],
  [1577.2,-1281.2],[1596.5,-1339.9],[1607.2,-1333.9],[1624.5,-1389.4],[1649.2,-1408.1]].entries()){
  const a=place(x,z,i*.8)
  a.part('hedge',0,.47,0,2.2,1.3,1.63,greens[i%4])
  a.part('hedge',.58,.38,.07,1.23,.97,1.22,greens[(i+2)%4])
 }
 art.level('public',375)
 // Inset arched relief, alternating recessed bays and capped brick piers.
 for(const [x,z] of [[1561.2,-1281.3],[1563.0,-1284.45],[1564.8,-1287.6]]){
  const a=place(x,z)
  a.box(0,.20,0,3.77,.43,.39,'#a79073')
  a.box(0,1.04,0,3.64,1.3,.25,'#bca07e')
  a.box(0,1.77,0,3.77,.13,.37,'#9b8269')
  a.box(-1.81,.94,.028,.33,1.86,.37,'#ae9172')
  a.box(-1.81,1.94,.028,.46,.13,.44,'#91785f')
  a.box(0,.89,.133,2.46,.81,.027,'#ac906f')
  const half=1.23
  for(let j=0;j<10;j++){
   const t=j*Math.PI/10,u=(j+1)*Math.PI/10
   a.rod(half*Math.cos(t),1.27+.32*Math.sin(t),.154,half*Math.cos(u),1.27+.32*Math.sin(u),.154,.061,'#967a61')
  }
 }
 // Corrugated panels alternate with access gaps.
 for(const [x,z,w,tone] of [[1533.9,-1206.2,4.8,'#8b8e82'],[1540.8,-1217.2,4.2,'#78887e'],
  [1562.9,-1255.4,5.5,'#728375'],[1578.7,-1283.8,6.2,'#8d9388'],[1613.6,-1346.5,5.3,'#77897e']]){
  const a=place(x,z)
  a.box(0,.72,0,w,1.48,.079,tone)
  for(let t=-w/2+.16;t<w/2;t+=.17)a.box(t,.73,.043,.026,1.45,.031,'#718074')
 }
 // Reused tire planters beside the garden.
 for(const [i,[x,z]] of [[1614.4,-1372.0],[1615.3,-1373.25],[1616.1,-1374.62]].entries()){
  const a=place(x,z)
  a.cyl(0,.105,0,.65,.25,['#6b7758','#8a6756','#77716b'][i])
  a.cyl(0,.234,0,.49,.035,'#635543')
  for(let j=0;j<3;j++){
   a.part('hedge',j*.12-.12,.36,(j%2)*.1,.22,.29,.25,'#527b42')
   a.part('orb',j*.12-.12,.5,(j%2)*.1,.088,.065,.083,j%2?'#ebce63':'#bf8589')
  }
 }
 // Rubble side wall and green garage doors beyond the garden, before Revolution.
 for(const [x,z] of [[1637.2,-1412.2],[1639.0,-1415.35],[1640.8,-1418.5]]){
  const a=place(x,z)
  a.box(0,.38,0,3.66,.83,.34,'#9e8f76')
  for(let j=-3;j<=3;j++)for(let k=0;k<2;k++){
   a.part('stone',j*.48+(k%2)*.12,.19+k*.32,.19,.48,.32,.14,(j+k)%2?'#887b66':'#ab9a7e')
  }
 }
 const doors=place(1642.15,-1421.9)
 for(const x of [-.785,.785]){
  doors.box(x,.87,0,1.53,1.77,.133,'#5d725d')
  doors.box(x,.90,.071,1.52,.085,.044,'#485848')
  doors.box(x*.14,.86,.079,.07,.12,.055,'#b0a890')
 }
 art.level('land')
}
