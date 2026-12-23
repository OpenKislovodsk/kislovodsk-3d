// Verge trees and courtyard approaches observed beside eastern Gaidara in 2025.
const broadleafSites=[
 [1433.6,-1224.1],[1444.6,-1217.7],[1455.6,-1211.3],[1477.6,-1198.5],
 [1430.4,-1214.1],[1441.4,-1207.7],[1452.4,-1201.6],[1474.4,-1188.5],
 [1529.5,-1157.7],[1540.5,-1151.6],[1551.5,-1145.5],[1584.5,-1127.1],
 [1609.5,-1124.8],[1631.5,-1112.6],[1653.5,-1100.3],
 [1606.5,-1114.8],[1628.5,-1102.5],[1639.5,-1096.4],[1650.5,-1090.3]
]
const birchSites=[[1532.5,-1167.7],[1543.5,-1161.6],[1554.5,-1155.5],
 [1565.5,-1149.4],[1576.5,-1143.2],[1587.5,-1137.1]]
const shrubSites=[
 [1428.6,-1215.6],[1444.6,-1206.3],[1460.6,-1197],[1484.6,-1183],
 [1516.7,-1165.3],[1540.7,-1151.9],[1564.7,-1138.6],[1580.7,-1129.6],
 [1628.7,-1102.9],[1644.7,-1094],[1660.7,-1085.1],[1676.7,-1076.1]
]

export function gaidarEast(art,height){
 const place=(x,z,angle=0)=>art.place(x,height(x,z),z,angle)
 function tree(x,z,i,birch){
  const p=place(x,z,i*.83)
  const h=birch?9.2+i%3*.54:8.4+(i*13%7)*.52
  const bark=birch?'#d6cfc1':'#685749'
  p.cyl(0,h*.34,0,birch?.32:.48,h*.68,bark)
  if(birch)for(let j=0;j<5;j++){
   p.cyl(0,.55+j*.37,0,.326,.035+(j%3)*.018,'#79716a')
  }
  for(const s of [-1,1]){
   p.rod(0,h*.28,0,s*1.16,h*.64,.11,.16,bark)
   p.part('hedge',s*1.36,h*.67,0,4.4,h*.45,4.3,s<0?'#476e3a':'#577945')
  }
  p.part('stone',0,h*.81,.09,5.18,h*.43,4.85,birch?'#64874c':'#4d713f')
 }
 art.level('trees',680)
 broadleafSites.forEach(([x,z],i)=>tree(x,z,i,false))
 birchSites.forEach(([x,z],i)=>tree(x,z,i,true))
 const pine=place(1675.5,-1088)
 pine.cyl(0,2.07,0,.18,4.14,'#655648')
 for(let i=0;i<6;i++){
  const w=2.63-i*.32
  pine.part('spire',0,1.06+i*.55,0,w,1.68,w,i%2?'#436748':'#36553d')
 }
 for(const [i,[x,z]] of shrubSites.entries()){
  const p=place(x,z,i*.93)
  p.part('hedge',0,.54,0,2.21,1.25,1.78,i%2?'#4e7340':'#426538')
  p.part('hedge',.56,.44,-.11,1.34,1.05,1.29,'#60804b')
 }

 art.level('public',280)
 function edge(x,z,u,v,h,color,course){
  const run=Math.hypot(u-x,v-z),a=height(x,z),b=height(u,v),rise=b-a
  const p=art.place((x+u)/2,(a+b)/2,(z+v)/2,Math.atan2(v-z,u-x))
  const pitch=Math.atan2(rise,run),span=Math.hypot(run,rise)
  p.part('box',0,h*.44,0,span+.02,h+.08,.24,color,0,pitch)
  p.part('box',0,h-.012,0,span+.03,.075,.31,course,0,pitch)
 }
 // Planting lip at the crossroad and short ramp edges, clear of the gate openings.
 edge(1518.6,-1162.9,1524.8,-1159.8,.19,'#a99d8c','#bbb09d')
 edge(1616,-1109.1,1613.1,-1103.9,.32,'#6f5849','#a4856e')
 edge(1625,-1105.7,1622.1,-1100.5,.40,'#7b5146','#a3826f')
 edge(1653,-1088.1,1650.1,-1082.9,.39,'#78594c','#b08e74')
 art.level('land')
}

// Courtyard pavers follow the same height field as the road texture.
export function paintGaidarEast(c){
 c.save()
 c.translate(1570,-1135)
 c.rotate(-.79)
 c.fillStyle='#a59b87'
 c.fillRect(-2.4,-1.45,4.8,2.9)
 c.restore()
 c.save()
 c.translate(1681,-1086)
 c.rotate(.5)
 c.fillStyle='#a79c87'
 c.fillRect(-2.1,-1.2,4.2,2.4)
 for(let row=0;row<6;row++){
  for(let col=0;col<9;col++){
   c.fillStyle=['#b0a187','#948778','#a59278'][(row*5+col)%3]
   c.fillRect(-2.02+col*.445+(row%2)*.07,-1.13+row*.38,.38,.32)
  }
 }
 c.restore()
}
