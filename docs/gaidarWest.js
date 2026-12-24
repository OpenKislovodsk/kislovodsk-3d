// Gaidara, from Kislovodskaya to the driveways past Veselaya.
// Planting positions and heights are estimates from the 2025 street views.
const deciduous=[
 [1178.3,-1370.7,7.3],[1191.7,-1352.2,9.1],[1207.3,-1354.1,8.8],
 [1210.7,-1341.3,9.3],[1235.3,-1338.1,9.8],[1239.7,-1324.8,8.7],
 [1260.3,-1323.7,8.2],[1265.7,-1309.9,8.4],[1287.3,-1308.3,9.2],
 [1284.8,-1294.6,8.8],[1300.7,-1289.8,9.6],[1348.6,-1262.1,10.1],
 [1377.4,-1256.3,8.7],[1370.6,-1249.3,9.5],[1387.4,-1250.5,8.3],
 [1388.6,-1238.9,9.8],[1401.4,-1242.3,9.2],[1402.6,-1230.7,8.4]
]
const aprons=[
 [1173.9,-1360.5,3.4,5.8],[1230,-1342.6,3.3,5.8],
 [1382.2,-1243.5,3.1,5.1],[1398.8,-1245.7,3.2,5.1]
]

export function paintGaidarWest(c){
 c.save()
 for(const [x,z,w,l] of aprons){
  c.save()
  c.translate(x,z)
  c.rotate(.52)
  c.fillStyle='#b7afa0'
  c.fillRect(-w/2,-l/2,w,l)
  c.fillStyle='#a89f92'
  for(let v=-l/2+.9;v<l/2;v+=1.45)c.fillRect(-w/2,v,w,.045)
  c.restore()
 }
 c.restore()
}

export function gaidarWest(art,height){
 const at=(x,z,a=0)=>art.place(x,height(x,z),z,a)
 const greens=['#4b6743','#587847','#3d6239']
 art.level('trees',610)
 for(const [i,[x,z,h]] of deciduous.entries()){
  const p=at(x,z,i*1.41)
  p.cyl(0,h*.36-.08,0,.37,h*.73,'#675646')
  for(const side of [-1,1]){
   p.rod(0,h*.4,0,side*1.03,h*.74,side*.51,.16,'#655546')
   p.part('hedge',side*1.36,h*.77,side*.33,4.19,h*.44,4.82,greens[(i+(side+1)/2)%3])
  }
  p.part('stone',.1,h*.9,-.125,4.86,h*.36,4.4,greens[(i+1)%3])
 }
 for(const [i,[x,z]] of [[1171.8,-1354.7],[1174.5,-1353.6],[1229,-1327.1],[1232.2,-1325.7],
  [1256.9,-1312.7],[1349.9,-1257.1],[1396,-1231.6]].entries()){
  at(x,z,i*.87).part('hedge',0,.55,0,2.13,1.3,1.65,greens[i%3])
 }
 art.level('public',410)
 const gate=at(1171.7,-1356.5,.52)
 gate.box(0,.96,0,3.25,1.91,.1,'#4b3930')
 for(const x of [-1.74,1.74])gate.box(x,.99,0,.27,2.11,.24,'#b89f88')
 gate.box(0,1.94,0,3.25,.07,.13,'#543f34')

 const bins=at(1231.9,-1344.9,.52)
 for(const [x,color] of [[-.37,'#546858'],[.38,'#6a6558']]){
  bins.box(x,.39,0,.68,.75,.62,color)
  bins.box(x,.797,0,.72,.09,.67,'#44483c')
  for(const s of [-1,1])bins.part('cyl',x+.21*s,.083,.21,.13,.11,.13,'#42413d',0,Math.PI/2)
 }

 // Low island and edge in front of houses 18 and 23B.
 const island=at(1289.1,-1295.5,.52)
 island.box(0,.095,0,3.16,.18,1.38,'#b8ad92')
 island.box(0,.161,0,2.96,.055,1.17,'#637343')
 for(let i=0;i<7;i++){
  const x=(i-3)*.365,z=(i%2-.5)*.61
  island.cyl(x,.28,z,.028,.25,'#51824b')
  island.part('orb',x,.415,z,.13,.105,.12,i%2?'#77639e':'#8969a2')
 }
 const edge=at(1284.3,-1309.8,.52)
 edge.box(0,.12,0,4.5,.24,.34,'#b7a181')
 edge.box(0,.249,0,4.54,.051,.385,'#c6b396')

 // Panelled brickwork on the northeast corner, set behind the sight triangle.
 const wall=at(1363,-1266.1,.525)
 for(const x of [-3.24,0,3.24]){
  wall.box(x,.81,0,3.22,1.62,.31,'#986149')
  wall.box(x,.84,-.164,2.67,1.27,.035,'#a87758')
  wall.box(x,1.65,0,3.22,.09,.39,'#754d3a')
 }
 for(const x of [-4.86,-1.62,1.62,4.86]){
  wall.box(x,.94,0,.37,1.88,.46,'#925a40')
  wall.box(x,1.9,0,.49,.095,.54,'#825840')
 }
 art.level('land')
}
