import {terrainSurface} from './clearance.js?v=115'

const {sin,cos,hypot,atan2,PI}=Math
const west=18,east=1401
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n))
function edge(r,id,z){
 const a=r[id][2]
 for(let i=0;i<a.length-2;i+=2){
  const y=a[i+1],v=a[i+3]
  if(y!==v&&z>=Math.min(y,v)&&z<=Math.max(y,v))return a[i]+(a[i+2]-a[i])*(z-y)/(v-y)
 }
 return NaN
}
const trace=(r,id,from,to,offset)=>{
 const out=[]
 for(let z=from;z<to;z+=3)out.push(edge(r,id,z)+offset,z)
 return [...out,edge(r,id,to)+offset,to]
}
const churchCourt=[-1649,2,-1624,-13,-1606,-11,-1599,8,-1597,48,-1603,55,-1621,54,-1638,53,-1642,39]
const overlook=[-1637,63,-1627,52,-1601,56,-1603,76,-1612,92,-1627,89,-1633,79]
const paths=[
 [2.25,[-1649,8,-1644,14,-1640,24,-1637,33,-1637,42,-1631,49,-1622,51,-1603,51]],
 [1.8,[-1633,52,-1630,62,-1623,70,-1614,77,-1605,74,-1603,64,-1615,62,-1629,61]],
 [1.75,[-1641,41,-1641,50,-1638,61,-1633,72,-1627,91,-1625,111]],
 [1.9,[-1615,313,-1621,318,-1641,328,-1676,349,-1705,374,-1724,390,-1750,411,-1768,428]],
 [1.8,[-1560,315,-1551,337,-1554,348,-1564,352,-1576,352]]
]
const clinicLanding=[-1589,315,-1589,322,-1594,329]
const waiting=[[-1640,22,1.55],[-1636,45,.1],[-1623,66,-.35],[-1608,74,1.5]]
const parkingX=[-1575,-1572.15,-1569.3,-1566.45,-1563.6,-1560.75,-1557.9,-1555.05]
export const upperKutBays=()=>parkingX.filter((_,i)=>i!==2&&i!==5&&i!==7).map((x,i)=>[x,343.1,i%2?PI:0,0,'hillside'])
export const upperKutFinishes={
 1511:{wall:'#b6a097',roof:'#964b42'},310:{wall:'#beb2a3',roof:'#8c4b48'},
 296:{wall:'#c5afa3',roof:'#a55245'},301:{wall:'#b8b6a6',roof:'#696760'},
 13833:{wall:'#c6b8a6',roof:'#a15c49'},15192:{wall:'#b5a89a',roof:'#78726b'}
}

export function gradeVardan(x,z,original){
 if(z< -17||z>85||x< -1653||x> -1592)return original
 const nearRoad=-1654.6+(z-8)*.17
 const room=Math.min(x-nearRoad-4,-1596-x,z+15,84-z)
 const k=clamp(room/9,0,1)
 return original+(59.27+z*.077-original)*k*k*(3-2*k)
}

export function upperKutWalks(map){
 const r=map.r.slice(),p=map.p.slice()
 for(const id of [west,east,357,452,596])r[id]=[r[id][0],'',r[id][2]]
 for(const [width,points] of [...paths,[1.55,clinicLanding]])p.push([width,'',points])
 p.push([1.8,'',trace(map.r,east,112,191,4.55)],[1.8,'',trace(map.r,east,218,285,4.65)])
 return {...map,r,p}
}

export function paintUpperKut(c,r,real,fine,p){
 const turf=real?'#6f774e':'#96a267',pave=real?'#b8ac95':'#d1c4ad',gravel='#a49a83'
 function polygon(a,color){
  c.beginPath()
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.closePath();c.fillStyle=color;c.fill()
 }
 function line(a,width,color,dash=[]){
  c.beginPath()
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.lineWidth=width;c.strokeStyle=color;c.setLineDash(dash);c.stroke()
 }
 c.save()
 c.lineCap='butt';c.lineJoin='round'
 // The two surveyed lanes stay separate. The original mapped median
 // walks and the gap at the cross street divide the planting into islands.
 for(const [from,to] of [[-24,-3],[17,191],[211,291]]){
  const a=trace(r,west,from,to,4.2),e=trace(r,east,from,to,-4.25)
  for(let i=e.length-2;i>=0;i-=2)a.push(e[i],e[i+1])
  polygon(a,turf);line([...a,...a.slice(0,2)],.29,'#b8b2a4')
 }
 for(const id of [west,east,357,452]){
  const a=r[id][2],width=r[id][0]
  line(a,width+.82,'#a9a295')
  line(a,width+.23,real?'#817971':'#969087')
 }
 // Reopen the carriageway at the divider break and leave the side
 // streets connected to the original road network.
 line(r[596][2],5.5,real?'#817971':'#969087')
 polygon(churchCourt,pave)
 polygon(overlook,pave)
 polygon([-1627,55,-1621,57,-1606,58,-1606,61,-1619,60,-1628,59],turf)
 polygon([-1629,64,-1625,63,-1621,66,-1609,68,-1608,71,-1622,69],turf)
 polygon([-1627,79,-1623,77,-1618,80,-1612,81,-1613,84,-1621,84],turf)
 line([-1651,8,-1643.5,12,-1640.5,19],3.6,'#a89e90')
 for(const [w,a] of [...paths,[1.55,clinicLanding]]){line(a,w+.15,'#aca591');line(a,w,pave)}
 // The opaque turf pass covers the network paths on both islands.
 // Repaint their mapped alignments, including the link to the southern zebra.
 const pathAt=(x,z)=>p.find(([, ,a])=>a[0]===x&&a[1]===z)?.[2]
 for(const [x,z] of [[-1584,301],[-1589,303]]){
  const a=pathAt(x,z)
  if(a)line(a,1.58,pave)
 }
 const north=pathAt(-1626,217)
 if(north)line(north.slice(4,8),1.58,pave)
 for(const [from,to] of [[112,191],[218,285]])line(trace(r,east,from,to,4.55),1.8,pave)
 polygon([-1578,339,-1551.5,339,-1550.3,349.5,-1565,357.5,-1578,355],gravel)
 polygon([-1638,286,-1629,296,-1622,307,-1627,309,-1644,298],gravel)
 if(fine){
  c.save()
  const clip=new Path2D()
  for(let i=0;i<churchCourt.length;i+=2)clip.lineTo(churchCourt[i],churchCourt[i+1])
  clip.closePath();c.clip(clip)
  for(let z=-13;z<56;z+=.59)for(let x=-1650+(Math.round(z/.59)%2)*.29;x< -1596;x+=.59){
   const seed=(Math.imul(Math.floor(x*131),19349663)^Math.imul(Math.floor(z*131),73856093))>>>0
   c.fillStyle=['#c5b798','#b7aa91','#c0b5a0','#a99d87','#a48672','#c8b8a2'][seed%6]
   c.fillRect(x,z,.568,.568)
  }
  c.restore()
  for(const x of [...parkingX.map(v=>v-1.39),-1553.66])line([x,340.55,x,345.55],.092,'#ded8c9')
 }
 for(const radius of [3.75,3.31,2.81]){
  c.beginPath();c.arc(-1638,21,radius,0,2*PI)
  c.strokeStyle=radius===3.31?'#998067':'#d4b995';c.lineWidth=.34;c.stroke()
 }
 c.restore()
}

export function upperKut(art,height,r){
 const ground=(x,z)=>terrainSurface(height,x,z)+.05
 const at=(x,z,yaw=0)=>art.place(x,ground(x,z),z,yaw)
 const world=art.place(0,0,0),iron='#473c37',stone='#bda38e',trim='#d6b495'
 art.level('land',820)
 function rail(a,b,lattice=true){
  const [x,z]=a,[u,v]=b,len=hypot(u-x,v-z),steps=Math.ceil(len/2.65)
  const yaw=atan2(v-z,u-x)
  for(let i=0;i<=steps;i++){
   const j=i/steps,p=x+(u-x)*j,q=z+(v-z)*j,y=ground(p,q),f=at(p,q,yaw)
   f.box(0,.57,0,.21,1.23,.22,stone)
   f.part('pyr',0,1.25,0,.27,.24,.27,trim)
   if(i===steps)continue
   const nx=p+(u-x)/steps,nz=q+(v-z)/steps,ny=ground(nx,nz)
   for(const h of [.21,.98])world.rod(p,y+h,q,nx,ny+h,nz,.048,iron)
   for(let n=1;n<7;n++){
    const a=n/7,b=(n+.58)/7,dx=nx-p,dz=nz-q,dy=ny-y
    world.rod(p+dx*a,y+dy*a+.22,q+dz*a,p+dx*(lattice?b:a),y+dy*(lattice?b:a)+.96,q+dz*(lattice?b:a),.021,iron)
    if(lattice)world.rod(p+dx*b,y+dy*b+.22,q+dz*b,p+dx*a,y+dy*a+.96,q+dz*a,.021,iron)
   }
  }
 }
 for(const [a,b] of [
  [[-1651,-2],[-1647,6]],[[-1644,16],[-1641,34]],[[-1641,34],[-1638,51]],
  [[-1600,10],[-1597,29]],[[-1597,29],[-1597,48]],[[-1597,48],[-1603,58]],
  [[-1603,58],[-1603,74]],[[-1603,74],[-1610,89]],[[-1610,89],[-1626,91]]
 ])rail(a,b)
 function gate(x,z){
  const q=at(x,z,PI/2-.17),wide=1.08,y=2.32
  q.box(-1.24,1.1,0,.45,2.54,.61,stone);q.box(1.24,1.1,0,.45,2.54,.61,stone)
  for(let i=0;i<18;i++){
   const a=i*PI/18,b=(i+1)*PI/18
   q.rod(wide*cos(a),y+.83*sin(a),0,wide*cos(b),y+.83*sin(b),0,.24,trim)
  }
  q.box(0,3.37,0,3.04,.43,.7,stone)
  q.box(0,3.66,0,3.18,.14,.85,'#a18471')
  q.box(0,3.28,-.367,1.11,.24,.037,'#424747')
 }
 gate(-1648.8,7.8);gate(-1646.8,13.3)
 for(const [x,z,yaw] of waiting){
  const f=at(x,z,yaw)
  for(let i=0;i<4;i++)f.box(0,.43,-.21+i*.113,1.83,.058,.106,'#91775c')
  f.seat(0,.459,.025)
  for(let i=0;i<3;i++)f.box(0,.6+i*.105,-.24,1.83,.056,.068,'#91775c')
  for(const u of [-.76,.76]){
   f.box(u,.24,0,.066,.48,.42,iron)
   f.rod(u,.41,-.21,u,.79,-.27,.046,iron)
  }
 }
 for(const [x,z] of [[-1641,23],[-1635,18],[-1638,43],[-1606,50],[-1609,74],[-1629,78],[-1604,36]]){
  const f=at(x,z)
  f.cyl(0,1.19,0,.075,2.65,iron)
  f.box(0,2.7,0,.29,.34,.29,'#d4c8a4',0,0,2)
  f.part('pyr',0,2.95,0,.46,.21,.46,iron)
 }
 function crossStone(x,z,s,yaw){
  const f=at(x,z,yaw),red='#9e5a42',warm='#b87152'
  f.box(0,.16,0,1.77*s,.32,.89*s,stone)
  f.box(0,1.36*s,0,1.02*s,2.2*s,.38,red)
  f.box(0,1.66*s,.207,.75*s,1.46*s,.05,warm)
  f.box(0,1.69*s,.245,.086,1.28*s,.075,red)
  f.box(0,1.88*s,.246,.65*s,.089,.076,red)
  for(let i=0;i<12;i++){
   const a=i*PI/6
   f.box(.349*cos(a)*s,(1.86+.38*sin(a))*s,.248,.081,.085,.05,red)
  }
 }
 crossStone(-1609,71,1.22,PI/2);crossStone(-1615,73,.94,PI/2)
 const spring=at(-1627,56,-.17)
 spring.box(0,.26,0,2.03,.52,1.12,stone)
 spring.box(0,1.19,-.37,1.45,1.76,.53,'#ad745c')
 spring.box(0,.96,-.07,.69,.48,.09,'#765342')
 spring.box(0,.54,.07,.86,.11,.55,'#cac2b5')
 spring.cyl(0,.96,.05,.082,.14,'#b5b7b1')
 // Low retaining terrace walls are kept at the slope edge, away from the path.
 for(const [a,b] of [[[-1626,53],[-1601,56]],[[-1623,64],[-1603,67]],[[-1618,79],[-1607,82]]]){
  const [x,z]=a,[u,v]=b
  const n=Math.ceil(hypot(u-x,v-z)/2)
  for(let i=0;i<n;i++){
   const sx=x+(u-x)*i/n,sz=z+(v-z)*i/n,tx=x+(u-x)*(i+1)/n,tz=z+(v-z)*(i+1)/n
   world.rod(sx,ground(sx,sz)+.05,sz,tx,ground(tx,tz)+.05,tz,.29,stone)
  }
 }
 const play=at(-1616,58)
 play.box(0,.56,0,1.41,.14,1.34,'#98664c')
 for(const x of [-.64,.64])for(const z of [-.54,.54])play.box(x,.93,z,.084,1.91,.084,'#a75a40')
 play.part('pyr',0,1.98,0,1.7,.61,1.55,'#845440')
 play.rod(-.39,.14,1.66,-.39,.63,.58,.08,'#5f6671')
 play.rod(.39,.14,1.66,.39,.63,.58,.08,'#5f6671')
 play.box(0,.38,1.12,.72,.06,1.23,'#bc9d53',0,0,0,.43)
 art.level('trees',860)
 function tree(x,z,size,kind,i){
  const f=at(x,z),bark='#65523e'
  f.cyl(0,size*.23,0,size*.038,size*.46,bark)
  if(kind==='fir'){
   for(let j=0;j<5;j++){
    const w=size*(.57-j*.087)
    f.part('spire',.11*cos(i+j),size*(.34+j*.135),.12*sin(i+j),w,size*.43,w,j%2?'#385c47':'#476953',i+j*.17)
   }
  }else if(kind==='thuja'){
   f.part('hedge',0,size*.52,0,size*.3,size,size*.31,'#526e43',i)
   f.part('spire',0,size*.84,0,size*.21,size*.43,size*.21,'#5c7848')
  }else for(let j=0;j<4;j++){
   const a=i+j*2.4,dx=cos(a)*size*.15,dz=sin(a)*size*.15
   f.rod(0,size*.26,0,dx,size*(.61+j*.035),dz,.09,bark)
   f.part('hedge',dx,size*(.65+j*.057),dz,size*.54,size*.43,size*.51,j%2?'#617a41':'#4d693a',a)
  }
 }
 for(const [i,[x,z,h,k]] of [
  [-1645,26,9,'leaf'],[-1640,35,8,'leaf'],[-1643,10,7.1,'leaf'],[-1637,-4,7.8,'leaf'],
  [-1628,52,8.3,'fir'],[-1619,53,8.8,'fir'],[-1610,55,8.1,'fir'],[-1633,78,9.4,'fir'],
  [-1629,86,8.5,'fir'],[-1605,86,6.2,'fir'],[-1623,81,3.2,'thuja'],[-1620,82,3.7,'thuja'],
  [-1601,261,7.4,'leaf'],[-1598,273,8,'leaf'],[-1586,289,7.3,'leaf'],[-1603,296,7.2,'leaf'],
  [-1640,351,7.8,'leaf'],[-1632,355,6.2,'leaf'],[-1619,351,8.2,'fir'],[-1609,350,7.2,'leaf'],
  [-1667,364,6.4,'leaf'],[-1680,375,6.9,'fir'],[-1692,384,6.6,'leaf'],[-1712,402,7.9,'leaf']
 ].entries())tree(x,z,h,k,i)
 for(const [id,side,from,to,step] of [[west,-1,46,181,14],[west,-1,213,291,12],[west,1,48,185,12],[east,-1,103,188,13],[east,-1,225,285,12],[east,1,225,261,12],[452,-1,422,550,15]]){
  for(let z=from;z<to;z+=step){
   const x=edge(r,id,z)+side*(5.8+sin(z)*.58)
   tree(x,z,6.8+sin(z*.81)*1.4,z%4===0?'fir':'leaf',z)
  }
 }
 // Low clipped planter at the nose of the northern island.
 const planterZ=-12,planterX=(edge(r,west,planterZ)+edge(r,east,planterZ))/2
 const planter=at(planterX,planterZ)
 planter.part('hedge',0,.43,-1.01,3.1,.79,.66,'#4d6537')
 planter.part('hedge',0,.43,1.01,3.1,.79,.66,'#4d6537')
 for(const side of [-1,1])planter.part('hedge',side*1.21,.43,0,.71,.79,2.15,'#526d3b')
 for(let z=88;z<197;z+=2.4){
  const x=edge(r,east,z)-5
  at(x,z).part('hedge',0,.51,0,1.12,.94,2.75,z%4<2?'#53683b':'#587443',.16)
 }
 for(const [x,z,w,d] of [[-1638,21,5.3,5.2],[-1639,26,2.75,1.4],[-1634,18,2.4,1.7],[-1626,69,3.2,2.3],[-1612,72,3.1,1.5]]){
  const f=at(x,z)
  f.part('hedge',0,.12,0,w,.32,d,'#5a5c3b')
  for(let i=0;i<26;i++){
   const a=i*2.4,h=.16+(.2+i%7*.045),r=Math.sqrt((i+.5)/26)*.43
   const u=w*r*cos(a),v=d*r*sin(a)
   f.rod(u,.11,v,u,h-.03,v,.016,'#647449')
   f.part('orb',u,h,v,.13,.14,.13,['#cf5c4e','#b79a54','#ebe0b2'][i%3])
  }
 }
 art.level('land')
}
