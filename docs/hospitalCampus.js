import * as T from './three.module.min.js'
import {terrainSurface} from './clearance.js?v=2125'

const {PI,cos,sin,hypot,atan2}=Math
// Outlines are estimated from the orthophoto. North is negative Z.
const courts=[
 {x:-1654,z:395,w:52,d:49,cw:20,cd:20,floors:5,h:17.1},
 {x:-1654,z:463,w:51,d:49,cw:19,cd:19,floors:5,h:17.7},
 {x:-1588,z:439,w:55,d:50,cw:22,cd:22,floors:5,h:18.0},
 {x:-1523,z:463,w:51,d:49,cw:20,cd:20,floors:5,h:17.7},
 {x:-1588,z:508,w:50,d:51,cw:19,cd:20,floors:5,h:17.1}
]
const bridges=[
 {x:-1623,z:455,w:16,d:8,floors:2,h:7.2,mode:'link'},
 {x:-1556,z:454,w:16,d:8,floors:2,h:7.2,mode:'link'},
 {x:-1589,z:474,w:8,d:22,floors:2,h:7.2,mode:'link'}
]
const eastWing={x:-1520,z:510,w:67,d:34,floors:4,h:15.2,mode:'modern'}
const tail={x:-1537,z:534.5,w:33,d:15,floors:4,h:15.2,mode:'modern',datum:eastWing}
const ancillary=[
 {id:1407,x:-1757.5,z:453.5,w:13,d:31,floors:2,h:7.3,mode:'service'},
 {id:1388,x:-1726.5,z:469,w:21,d:12,floors:1,h:4.4,mode:'service'},
 {id:1422,x:-1702,z:487.5,w:26,d:25,floors:1,h:4.6,mode:'service'},
 {x:-1594,z:350,w:12,d:8,floors:1,h:3.5,mode:'service'}
]
const paths=[
 [2.2,[-1618,320,-1604,317,-1601,331,-1601,354,-1601,366,-1596,377,-1595,404,-1595,411]],
 [1.8,[-1622,385,-1621,402,-1621,421,-1619,430,-1618,449]],
 [2.15,[-1623,428,-1648,428,-1677,425,-1685,433,-1686,451,-1686,473,-1684,492]],
 [2.3,[-1479,464,-1478,482,-1476,500,-1475,522,-1488,536]],
 [2.4,[-1560,471,-1556,471,-1556,487,-1549,488,-1530,488,-1506,490]],
 [2.15,[-1617,477,-1619,496,-1619,520,-1619,540,-1608,541,-1586,541,-1564,537]],
 [2.2,[-1559,507,-1558,519,-1558,544,-1553,550,-1530,549,-1498,548]],
 [1.7,[-1741,438,-1721,437,-1702,438,-1695,453,-1695,469]]
]
const drives=[
 [5.8,[-1652,358,-1620,358,-1590,359,-1565,360,-1541,382,-1506,412,-1480,436,-1477,455,-1476,492,-1473,508,-1474,531,-1498,551,-1557,551,-1619,550]],
 [5.0,[-1620,358,-1643,371,-1683,375,-1690,389,-1689,412,-1690,435,-1691,481,-1684,500]],
 [4.8,[-1689,423,-1665,425,-1624,425,-1617,420]],
 [5.0,[-1684,500,-1651,496,-1624,494,-1624,526,-1625,552]],
 [4.9,[-1476,492,-1501,492,-1549,490,-1557,481,-1557,472]]
]
const parking=[
 [-1572,351.7,7,2.95,0],[-1556,362,6,2.85,PI/2],[-1668,368,6,2.86,0],[-1701,451,7,2.82,PI/2],
 [-1720,451,5,2.88,-PI/2],[-1491,450,5,2.85,PI/2],[-1486,473,5,2.84,PI/2],[-1604,545,7,2.9,0]
]
const slots=(p)=>Array.from({length:p[2]},(_,i)=>{
 const [x,z,n,step,yaw]=p,d=(i-(n-1)/2)*step
 return [x+d*cos(yaw),z-d*sin(yaw),yaw]
})
export const hospitalBays=()=>parking.flatMap(p=>slots(p).filter((_,i)=>i%4!==2).map(([x,z,yaw])=>[x,z,yaw,0,'hillside']))

export function gradeHospital(x,z,original){
 if(x< -1760||x> -1472||z<365||z>585)return original
 const edge=Math.min(x+1760,-1472-x,z-365,585-z)
 const k=Math.max(0,Math.min(1,edge/22))
 const datum=97.5+(z-377)*.077+(x+1630)*.005
 return original+(datum-original)*k*k*(3-2*k)*.78
}

export function prepareHospitalPaths(map){
 map.p.push(...paths.map(([w,points])=>[w,'',points]))
}

export function registerHospitalCampus(city,atlas,rec){
 const blocks=[]
 function footprint(s,l,r,n,f){
  const {floors,h,mode}=s,modern=mode==='modern'
  const entry=['public',h,floors,'model',rec.n,[l,n,l,f,r,f,r,n,l,n]]
  const id=s.id??city.b.length
  city.b[id]=entry
  atlas.facades.set(id,{rec,clinic:true,campus:s,wall:modern?'dddacf':mode==='link'?'bcb8ac':'aaa28c',roof:modern?'626b73':'7a8793'})
  return id
 }
 for(const s of courts){
  const {x,z,w,d,cw,cd}=s,l=x-w/2,r=x+w/2,n=z-d/2,f=z+d/2
  const id=footprint(s,l,r,n,z-cd/2)
  footprint(s,l,r,z+cd/2,f)
  footprint(s,l,x-cw/2,z-cd/2,z+cd/2)
  footprint(s,x+cw/2,r,z-cd/2,z+cd/2)
  blocks.push([s,id])
 }
 for(const s of [...bridges,eastWing,tail,...ancillary]){
  const {x,z,w,d}=s
  footprint(s,x-w/2,x+w/2,z-d/2,z+d/2)
 }
 return blocks
}

export function paintHospital(c,real,fine){
 c.save()
 c.lineCap='round';c.lineJoin='round';c.setLineDash([])
 function line(a,w,color){
  c.beginPath()
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.lineWidth=w;c.strokeStyle=color;c.stroke()
 }
 const tar=real?'#777873':'#92908a',foot=real?'#b2ab9b':'#c4bbab'
 for(const [w,a] of drives){line(a,w+.74,'#aaa59a');line(a,w,tar)}
 for(const [w,a] of paths){line(a,w+.16,'#958f83');line(a,w,foot)}
 for(const [x,z,n,step,yaw] of parking){
  c.save();c.translate(x,z);c.rotate(-yaw)
  c.fillStyle=tar;c.fillRect(-n*step/2-.35,-2.85,n*step+.7,5.7)
  if(fine)for(let i=0;i<=n;i++){
   c.fillStyle='#d7d1c2';c.fillRect((i-n/2)*step-.05,-2.56,.1,5.07)
  }
  c.restore()
 }
 for(const {x,z,cw,cd} of courts){
  c.fillStyle='#8c925e';c.fillRect(x-cw/2,z-cd/2,cw,cd)
  line([x-cw/2,z,x+cw/2,z],1.25,foot)
  line([x,z-cd/2,x,z+cd/2],1.25,foot)
 }
 c.fillStyle=tar;c.fillRect(-1486.7,500,11.2,26.5)
 c.fillStyle=foot;c.fillRect(-1486.2,496.8,7.1,18.4)
 if(fine){
  c.setLineDash([1.3,1.2])
  line([-1482.4,501,-1482.4,526],.13,'#d7d1bf')
 }
 c.restore()
}

function roofMesh(s,id,height){
 const {x,z,w,d,cw,cd,h}=s
 const y=height(x,z)+h+.13,vertices=[],rgb=[]
 const ring=(a,b,v)=>[[x-a/2,v,z-b/2],[x+a/2,v,z-b/2],[x+a/2,v,z+b/2],[x-a/2,v,z+b/2]]
 const outer=ring(w+.62,d+.62,y),crest=ring((w+cw)*.5,(d+cd)*.5,y+3.5),inner=ring(cw-.55,cd-.55,y-.05)
 const shades=['#8998a5','#75838c','#aab4bc','#82929d','#aab6bc','#9ba8b0','#8898a3','#9faab2']
 for(let k=0;k<2;k++)for(let i=0;i<4;i++){
  const a=k?crest:outer,b=k?inner:crest,j=(i+1)%4
  const color=new T.Color(shades[k*4+i])
  for(const v of [a[i],b[i],a[j],a[j],b[i],b[j]]){
   vertices.push(...v);rgb.push(color.r,color.g,color.b)
  }
 }
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 geometry.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 geometry.computeVertexNormals();geometry.computeBoundingSphere()
 const mesh=new T.Mesh(geometry,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}))
 mesh.name='Городская больница · крыша вокруг двора'
 mesh.userData={k:'public',ids:Array(vertices.length/9).fill(id),roofs:[]}
 mesh.castShadow=mesh.receiveShadow=true
 return mesh
}

export function drawHospitalCampus(scene,art,height,blocks){
 const {round}=Math,glass='#536772',white='#d9d9cf',plinth='#bfb6a4'
 const ground=(x,z)=>terrainSurface(height,x,z)+.05
 const at=(x,z,angle=0)=>art.place(x,ground(x,z),z,angle)
 function edges(a,x,z,w,d,inner=false){
  const turn=inner?PI:0
  return [[x,z-d/2,w,PI+turn],[x+w/2,z,d,-PI/2+turn],[x,z+d/2,w,turn],[x-w/2,z,d,PI/2+turn]]
   .map(([u,v,L,yaw])=>[a(u,v,yaw),L])
 }
 function details(s,inside=false){
  const {x,z,w,d,cw,cd,h,floors,mode}=s,modern=mode==='modern'
  const datum=s.datum??s,y=height(datum.x,datum.z),fixed=(u,v,a)=>art.place(u,y,v,a)
  const step=(h-.45)/floors
  for(const [f,L] of edges(fixed,x,z,inside?cw:w,inside?cd:d,inside)){
   const n=Math.max(2,round(L/(modern?3.24:3.67))),m=L/n
   f.box(0,.42,.10,L,1.05,.23,modern?'#797773':plinth)
   f.box(0,h-.15,.10,L+.17,.24,.29,modern?'#806960':'#697f8c')
   for(let i=0;i<n;i++){
    const u=(i+.5)*m-L/2
    if(i>0&&i<n-1)f.box(u-m/2,h*.5,.14,.12,h-.68,.23,modern?'#92776a':'#9d9d93')
    for(let j=0;j<floors;j++){
     const y=step*(j+.53)+.20
     const wide=m*(modern?.79:.62),high=step*(modern?.64:.49)
     f.box(u,y,.14,wide+.22,high+.14,.25,white)
     f.box(u,y,.3,wide,high,.087,(i+j)%4===0?'#637b87':glass,0,0,(i+2*j)%5===0?-2:0)
     f.box(u,y,.354,.065,high,.039,white)
     f.box(u,y-high/2-.06,.229,wide+.25,.1,.32,white)
     if(j===0&&!modern&&!inside)for(let v=-2;v<=2;v++)f.box(u+v*wide*.17,y,.397,.021,high,.04,'#626762')
    }
   }
   for(let i=1;i<floors;i++)f.box(0,i*step+.42,.167,L+.2,.11,.18,modern?'#a58c7d':'#b9af98')
  }
 }
 const roofs=[]
 art.level('public',1200)
 for(const [s,id] of blocks){
  const roof=roofMesh(s,id,height)
  scene.add(roof);roofs.push(roof)
  details(s)
  details(s,true)
  const a=art.place(s.x,height(s.x,s.z)+s.h,s.z)
  for(const side of [-1,1]){
   a.box(side*s.w*.35,1.95,s.d*.23,.68,1.29,.78,'#a5a39a')
   a.box(side*s.w*.35,2.64,s.d*.23,.94,.13,1.07,'#747e84')
  }
 }
 for(const s of [...bridges,eastWing,tail,...ancillary])details(s)
 const entrance=at(-1486.32,511,-PI/2)
 entrance.box(-7,1.63,.28,5.52,3.25,.75,'#3c4850')
 entrance.box(-7,3.57,2.0,6.65,.26,4.25,'#9d393b')
 entrance.sign(-7,3.55,4.22,6.28,.24,'ВЪЕЗД В ПРИЁМНОЕ ОТДЕЛЕНИЕ','#fff6ee','#9d393b')
 entrance.box(2.35,1.61,1.18,8.06,3.25,2.3,'#ece7d9')
 for(let i=0;i<6;i++)entrance.box(-.91+i*1.29,1.5,2.36,1.17,2.50,.1,glass,0,0,2)
 entrance.box(2.35,3.29,1.8,8.84,.28,3.7,'#4b5081')
 entrance.sign(2.35,3.31,3.67,8.58,.24,'ПРИЁМНОЕ ОТДЕЛЕНИЕ · СЛУЖБА ЗДОРОВЬЯ','#fff8ec','#4b5081')
 for(const x of [-1.67,6.38])entrance.box(x,1.53,3.34,.17,3.10,.17,'#77797c')
 const [startX,startY,startZ]=entrance.world(6.38,.18,2.4)
 const [endX,,endZ]=entrance.world(12.2,0,2.4)
 const endY=ground(endX,endZ)+.06
 const ramp=art.place(startX,startY,startZ,-PI/2)
 const run=5.82,rise=endY-startY
 ramp.box(run/2,rise/2-.068,0,hypot(run,rise),.15,1.92,'#b8b4a9',0,atan2(rise,run))
 for(const side of [-1,1]){
  const v=side*.92
  ramp.rod(0,.88,v,run,rise+.88,v,.064,'#626b6e')
  for(const x of [0,run/2,run])ramp.rod(x,rise*x/run,v,x,rise*x/run+.88,v,.063,'#626b6e')
 }
 const machinery=art.place(eastWing.x,height(eastWing.x,eastWing.z)+eastWing.h,eastWing.z)
 for(const [x,z,w,d] of [[-22,-8,3.7,2],[-12,-4,3.4,2.4],[0,8,4.3,2.6],[12,-7,4,2.7],[21,6,3,2.1]]){
  machinery.box(x,.51,z,w,1.02,d,'#919c9e')
  machinery.box(x,1.07,z,w+.14,.12,d+.16,'#c5c9c3')
 }

 const corner=at(-1608.9,321.8,PI)
 corner.box(0,2.18,.10,12.8,.24,.62,'#f1e7d8')
 for(const u of [-4.3,0,4.3]){
  corner.box(u,1.2,.14,3.62,1.91,.28,'#4d5a60')
  corner.box(u,1.24,.3,.092,1.83,.09,white)
 }
 corner.sign(0,2.49,.39,6.35,.44,'АПТЕКА','#356337','#efeadb')
 art.level('land',800)
 function fence(a,b){
  const [x,z]=a,[u,v]=b,L=hypot(u-x,v-z),n=Math.ceil(L/2.3)
  for(let i=0;i<n;i++){
   const t=i/n,s=(i+1)/n
   const px=x+(u-x)*t,pz=z+(v-z)*t,tx=x+(u-x)*s,tz=z+(v-z)*s
   const h=ground(tx,tz)-ground(px,pz),f=at(px,pz,atan2(tz-pz,tx-px))
   f.box(0,.69,0,.097,1.5,.096,'#c4c7bc')
   for(const y of [.18,1.3])f.rod(0,y,0,L/n,y+h,0,.048,'#a6aaa1')
   for(let j=1;j<9;j++)f.box(j/9*L/n,.74+h*j/9,0,.032,1.16,.035,'#bcbfb6')
  }
 }
 for(const [a,b] of [[[ -1739,388],[-1698,358]],[[-1698,358],[-1659,334]],[[-1470,537],[-1506,566]],[[-1512,567],[-1625,570]]])fence(a,b)
 for(const [x,z] of [[-1613,363],[-1591,376],[-1601,406],[-1622,417],[-1684,429],[-1483,452],[-1475,489],[-1479,531],[-1549,550],[-1617,536]]){
  const f=at(x,z)
  f.cyl(0,2.41,0,.122,4.94,'#555c5b')
  f.box(.16,4.92,0,.66,.10,.28,'#434c51')
  f.box(.18,4.85,0,.47,.052,.215,'#e3d5a9',0,0,2)
 }
 art.level('trees',950)
 for(const [i,[x,z]] of [[-1618,381],[-1605,390],[-1592,384],[-1577,378],[-1567,387],[-1558,400],[-1547,404],
  [-1529,407],[-1517,415],[-1683,399],[-1697,415],[-1708,411],[-1729,419],[-1652,503],[-1647,522],[-1659,528],
  [-1641,542],[-1552,505],[-1501,542],[-1594,560],[-1571,558],[-1587,505],[-1654,463],[-1522,463]].entries()){
  const a=at(x,z),h=6.6+1.4*sin(i*1.69)
  a.cyl(0,h*.29,0,.27,h*.6,'#69543e')
  for(let j=0;j<4;j++){
   const t=i+j*2.4
   a.part('hedge',cos(t)*1.1,h*(.65+j*.075),sin(t)*1.1,h*.59,h*.52,h*.61,j%2?'#516b44':'#61784a',t)
  }
 }
 art.level('land')
 return roofs
}
