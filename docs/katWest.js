// Street fronts and walled gardens on the southern run of Katykhina.
// Wall heights and additional storeys are estimates from street views.
// The developer's site plan shows a three-level garage with a sports
// terrace in the gap between the five blocks. Footprint is approximate.
function pechorinCourt(art,height){
 const x=-2322,z=1877,base=height(x,z)
 const p=art.place(x,base,z,-.38)
 const stone='#d7d5ce',steel='#52606a',shade='#303e46'
 art.level('public',1050)
 art.identify('ЖК «Печорин» · паркинг')
 p.box(0,3.3,0,26,13.2,24,stone)
 for(let side=0;side<4;side++){
  const w=side%2?24:26
  const wall=p.frame(0,0,0,side*Math.PI/2).frame(0,0,side%2?13:12)
  for(let j=0;j<3;j++){
   const y=1.56+j*3.3
   wall.box(0,y,.09,w-.8,2.14,.21,shade)
   for(let k=-3;k<=3;k++)wall.box(k*w/7,y,.24,.38,2.4,.42,stone)
   wall.box(0,y+1.28,.37,w,.41,.95,stone)
  }
  wall.box(0,10.82,0,w+.12,1.58,.29,steel)
  for(let k=-6;k<=6;k++)wall.box(k*w/13,11.93,.02,.12,2,.12,steel)
  wall.box(0,12.9,.02,w,.14,.14,steel)
 }
 p.box(0,10,0,26.3,.35,24.3,'#acb2ac')
 p.box(-3.25,10.21,0,16,.08,19,'#55836f')
 for(const s of [-1,1]){
  p.box(-3.25,10.27,s*9.2,15.65,.04,.11,'#faf5e5')
  p.box(-3.25+s*7.7,10.27,0,.11,.04,18.4,'#faf5e5')
  p.box(-3.25,11.62,s*8.8,.15,2.8,.15,steel)
  p.box(-3.25,12.86,s*8.64,1.7,.97,.09,stone)
 }
 p.box(-3.25,10.27,0,15.52,.04,.11,'#faf5e5')
 for(const z of [-6,5]){
  p.box(8,10.93,z,4.1,.21,2.25,'#537184')
  p.box(8,11.2,z,4.1,.36,.08,steel)
  for(const side of [-1,1])p.box(8+side*1.58,10.51,z,.19,.9,1.54,steel)
 }
 for(const [x,z] of [[-2351,1938],[-2341,1956],[-2330,1972],[-2294,1982],[-2279,1988],[-2202,1970]]){
  const f=art.place(x,height(x,z),z)
  f.cyl(0,1.41,0,.17,2.82,'#756347')
  f.part('hedge',0,3.36,0,2.85,3.12,2.86,'#547340')
  f.part('hedge',0,4.64,0,1.5,2.25,1.76,'#628152')
 }
 art.identify(null)
}

export function katWest(art,height,r,p,b){
 pechorinCourt(art,height)
 const {hypot,atan2,PI,ceil,round}=Math
 const a=r[454][2],ivory='#ece3ce',sand='#d7b983',glass='#51606a',iron='#514e4b',rock='#978674'
 art.level('land',485)
 function at(x,z,t){return art.place(x,height(x,z),z,t)}
 function point(i,s,d){
  const j=i*2,dx=a[j+2]-a[j],dz=a[j+3]-a[j+1],L=hypot(dx,dz)
  return at(a[j]+(s*dx-d*dz)/L,a[j+1]+(s*dz+d*dx)/L,atan2(dz,dx))
 }
 function house(id,i,j,color,roof,upper=false){
  const edge=b[id][5],dx=edge[j]-edge[i],dz=edge[j+1]-edge[i+1],L=hypot(dx,dz)
  const f=at(edge[i]+dx/2,edge[i+1]+dz/2,atan2(dz,dx))
  const N=upper?2:b[id][2],H=upper?6.8:b[id][1],n=round(L/3.25)
  if(upper)f.box(0,4.92,-6.41,L,3.76,12.83,color)
  f.box(0,H*.45,.01,L,H*1.11,.24,color)
  f.box(0,.04,.17,L,1.42,.2,rock)
  f.box(0,H-.23,.15,L+.16,.21,.37,ivory)
  if(roof){
   const D=upper?12.8:8
   f.part('mansard',0,H+1.15,-D/2,L+.62,2.59,D+.65,roof)
   f.box(0,H+.04,.18,L+.41,.17,.52,roof)
   if(id===1367){
    f.part('pyr',0,H+1.23,-.3,4.25,2.55,3.66,roof)
    f.box(0,H+.62,.46,2.61,1.6,1.14,color)
    f.box(0,H+.64,1.07,1.53,1.25,.14,glass)
    f.box(0,H+.64,1.16,.082,1.26,.07,ivory)
   }
  }
  for(let l=0;l<N;l++)for(let j=0;j<n;j++){
   const x=L*((j+.5)/n-.5),y=H*(l+.57)/N
   f.box(x,y,.19,1.78,1.82,.14,ivory)
   f.box(x,y,.28,1.56,1.61,.092,glass)
   f.box(x,y,.35,.07,1.62,.065,ivory)
   f.box(x,y+.37,.36,1.58,.066,.06,ivory)
   f.box(x,y-.92,.26,1.94,.1,.46,'#d9d2c2')
   if(id===1367&&l===0){
    f.box(x,y+1.22,.84,L/n,.09,1.88,'#626b68',0,0,0,.13)
    f.cyl(x-L/n/2,1.41,1.58,.09,3.21,iron)
   }
  }
 }
 house(1367,2,0,'#d2af86','#476657')
 house(16394,2,0,ivory)
 house(16393,2,0,'#e6d3b9')
 house(5404,0,6,ivory)
 house(5405,0,6,sand,'#918575',true)
 house(16392,0,6,'#e1c7a1')
 house(16391,0,6,'#da9572')
 house(1416,2,0,'#dd9a74')
 house(1380,2,0,ivory)
 house(1378,2,0,ivory)
 house(1395,2,0,sand)
 house(1370,2,0,'#c8a565','#897367')
 house(1400,2,0,'#cfa96d','#76645e')
 house(1420,2,0,'#d0ac73','#73635b')
 house(1289,2,0,'#998e7e')
 house(1285,2,0,'#ac9e8c')
 house(1301,2,0,'#d7c5aa')
 function wall(i,start,end,d,col,kind='',H=1.89){
  const n=kind==='gate'?1:ceil((end-start)/2.82),w=(end-start)/n
  for(let k=0;k<n;k++){
   const f=point(i,start+w*(k+.5),d)
   f.box(-w/2,H*.41,0,.18,H+.72,.22,kind==='mesh'?iron:col)
   if(kind==='mesh'){
    for(const y of [.18,H])f.box(0,y,0,w,.05,.063,iron)
    for(let j=0;j<7;j++){
     const x=w*((j+.5)/7-.5)
     for(const sign of [-1,1])f.rod(x-sign*w/14,.18,0,x+sign*w/14,H,0,.021,iron)
    }
   }else if(kind==='gate'){
    for(const s of [-1,1]){
     f.box(s*w/4,H*.45,0,w/2-.04,H+.18,.15,col)
     for(let j=1;j<7;j++)f.box(s*j*w/14,H*.45,0,.028,H+.18,.18,iron)
    }
   }else{
    f.box(0,H*.32,0,w+.03,H*1.36,.28,col)
    f.box(0,H,0,w+.09,.11,.37,'#877c71')
    if(kind==='stone')for(let j=0;j<H/.36;j++){
     f.box(0,.36*j,0,w,.02,.286,'#726554')
     for(let l=-1;l<2;l++)f.box((l+(j%2)*.39)*w/3,.36*j+.17,0,.02,.34,.29,'#726554')
    }
   }
  }
 }
 wall(11,1,10,-7.34,iron,'mesh',1.49)
 wall(11,1,21,7.21,rock,'stone',1.21)
 wall(10,55,76,7.12,'#c7ae91','stone',1.17)
 wall(10,19,62,-7.18,iron,'mesh',1.84)
 wall(9,0,34,-7.58,iron,'mesh',1.84)
 wall(9,2,21,7.42,ivory)
 wall(8,2,50,-7.75,'#707b69','mesh')
 wall(8,4,21,7.43,ivory)
 wall(8,21,25,7.43,'#457960','gate')
 wall(8,25,52,7.43,ivory)
 wall(7,7,18,7.6,ivory)
 wall(5,1,15,7.91,rock,'stone',.88)
 wall(5,18,32,7.91,rock,'stone',.88)
 const stairs=point(5,16.5,7.88)
 for(let j=0;j<5;j++)stairs.box(0,.089*j,j*.34,2.96,.185*(j+1),.36,'#cab795')
 wall(5,2,14,-7.46,ivory)
 wall(5,14,18,-7.46,'#853d32','gate')
 wall(5,18,33,-7.46,ivory)
 wall(3,10,48,-7.42,'#aca79d')
 wall(2,2,39,-7.46,'#958677','stone',1.34)
 wall(1,7,12,-7.32,'#6c4440','gate',2.09)
 const shop=point(1,18,13.87).frame(0,0,0,PI)
 shop.box(0,1.37,-2.73,10.1,4.36,5.63,'#f2eee3')
 shop.box(0,3.52,-2.68,10.52,.24,6.22,'#676d6c')
 shop.box(0,1.53,.15,8.47,2.23,.15,glass)
 for(let i=-4;i<=4;i++)shop.box(i*1.04,1.53,.27,.085,2.26,.11,ivory)
 shop.box(0,3.04,.48,8.73,.59,1.24,'#225e98')
 art.level('land')
}

export function katWestVerge(art,height,roads){
 const [,name,path]=roads[2373]
 if(name!=='улица Катыхина'||path[0]!==-2156||path[1]!==1731)return
 const edges=[]
 let length=0
 for(let i=2;i<path.length;i+=2){
  const x=path[i-2],z=path[i-1],dx=path[i]-x,dz=path[i+1]-z
  const span=Math.hypot(dx,dz)
  if(!span)continue
  edges.push({x,z,dx:dx/span,dz:dz/span,span,start:length})
  length+=span
 }
 function place(along,offset){
  const e=edges.find(({start,span})=>along<=start+span)
  const s=along-e.start,x=e.x+e.dx*s-e.dz*offset,z=e.z+e.dz*s+e.dx*offset
  return art.place(x,height(x,z),z,Math.atan2(e.dz,e.dx))
 }
 art.level('trees',450)
 // Keep the crossings and accesses clear. Along the western slope the
 // shrubs sit close to the road, with a more open verge by the parking.
 for(const [start,end,offset] of [[23,118,-4.7],[121,161,-5.1],[194,226,-5.8],
  [233,259,-11.8],[278,313,-9.2]]){
  for(let s=start;s<=end;s+=2.8){
   const shrub=place(s,offset+.4*Math.sin(s*.8))
   shrub.part('hedge',0,.67,0,3.3,1.45+.62*Math.sin(s*.73),2.8,
    Math.cos(s*.5)>.2?'#4a6731':'#37582e')
  }
 }
 for(const [s,d,h] of [[28,-6.5,10.9],[48,-7.9,9.6],[64,-6.7,11.7],[82,-8.2,10.5],
  [104,-7.1,12.3],[124,-7.5,10.4],[147,-6.9,11.3],[156,-8.4,8.6],[209,-10.7,9.8],
  [219,-8.8,10.3],[240,-8.8,9.8],[251,-10.3,11.2],[291,-11,8.7],[305,-12.2,10.1]]){
  const tree=place(s,d)
  tree.cyl(0,h*.35,0,.36,h*.74,'#64584a')
  tree.part('orb',0,h*.77,0,5.6,h*.54,5.5,'#496c38')
  tree.part('orb',.95,h*.65,-.85,4.0,h*.37,4.1,'#5d7a3e')
 }
 // The narrow crowns on the housing side are visible between the buildings.
 for(const [s,d,h] of [[50,6.4,13.1],[70,7.3,15.0],[92,6.5,14.3]]){
  const poplar=place(s,d)
  poplar.cyl(0,h*.34,0,.34,h*.72,'#726c60')
  poplar.part('orb',0,h*.68,0,2.75,h*.67,2.53,'#567343')
  poplar.part('orb',.34,h*.82,-.13,1.75,h*.35,1.79,'#67864b')
 }
 art.level('land',430)
 const stop=place(146.5,5.9)
 const frame='#80564b',roof='#795b50',steel='#646463'
 stop.box(0,.09,0,3.25,.23,1.52,'#b6ac99')
 for(const x of [-1.37,1.37])for(const z of [-.59,.59])stop.box(x,1.22,z,.065,2.36,.071,frame)
 stop.box(0,2.39,0,3.15,.105,1.58,roof,0,0,0,.045)
 stop.box(0,1.37,.60,2.8,1.66,.048,'#909890')
 for(const x of [-.89,0,.89])stop.box(x,1.37,.57,.048,1.68,.052,frame)
 stop.box(0,.57,.40,2.31,.085,.38,'#8c7667')
 for(const x of [-.9,.9])stop.box(x,.33,.42,.066,.47,.06,steel)
 const board=stop.frame(.14,0,-.63,Math.PI)
 board.box(0,2.45,.053,.37,.48,.062,'#316395')
 board.box(0,2.50,.09,.245,.154,.019,'#eae7dc')
 board.box(0,2.50,.102,.171,.075,.013,'#394550')
 // Centered on the crossing at (-1983, 1683); sign faces point upstream.
 for(const side of [-1,1]){
  const sign=place(185+side*1.1,side*3.68).frame(0,0,0,side*Math.PI/2)
  sign.cyl(0,1.27,0,.072,2.57,'#82837b')
  sign.box(0,2.27,0,.71,.71,.045,'#d6d845')
  sign.box(0,2.27,.027,.575,.575,.032,'#315a90')
  for(let k=0;k<11;k++)sign.box(0,2.47-k*.033,.049,.022+k*.036,.036,.015,'#e8e7dc')
  sign.part('orb',.039,2.333,.063,.065,.067,.025,'#2d3436')
  sign.rod(.018,2.293,.064,-.033,2.215,.064,.031,'#2d3436')
  sign.rod(-.031,2.219,.064,-.074,2.153,.064,.023,'#2d3436')
  sign.rod(-.031,2.219,.064,.050,2.161,.064,.023,'#2d3436')
  for(let k=-1;k<=1;k++)sign.box(k*.087,2.129,.062,.039,.016,.011,'#424849')
 }
 art.level('land')
}
