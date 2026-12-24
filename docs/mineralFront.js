// Garden boundaries, small garages and roadside trees on Mineralnaya, surveyed in 2025.
const barriers=[
 [1443,1453,9.55,'charcoal'],[1458,1469,10.35,'charcoal'],
 [1489,1519,5.85,'blue'],[1522,1536,6.05,'blue'],
 [1527,1542,-5.95,'brown'],[1557,1572,-5.4,'brown']
]
const deciduous=[
 [1386,-6.35],[1393,-8.05],[1401,-7.55,'split'],[1411,-8.75],[1424,-7.4],
 [1435,-9.25],[1453,-11.0,'split'],[1464,-12.4],[1481,-7.3],[1494,-8.1],
 [1505,-8.45],[1516,-9.2],[1539,-8.15],[1559,-7.9],[1568,-8.5],
 [1391,7.2],[1399,8.65],[1408,7.1],[1418,8.95],[1430,6.95],[1441,8.4],
 [1450,12.95],[1473,10.5],[1490,7.95],[1501,8.75,'split'],[1517,9.55],[1536,9.2],[1565,7.85,'split']
]
const shades={
 charcoal:['#555c59','#737973'],blue:['#697982','#879697'],brown:['#674740','#8b5a4e']
}
const parking=[
 [1467.49,-1708.74],[1461.93,-1712],[1456.36,-1715.27],[1450.8,-1718.54],
 [1473.2,-1718.46],[1467.64,-1721.73],[1462.07,-1725],[1456.51,-1728.26]
]

function point(roads,x,offset){
 const path=roads[186][2]
 let i=0
 while(i+4<path.length&&x<path[i+2])i+=2
 const dx=path[i]-path[i+2],dz=path[i+1]-path[i+3],a=Math.atan2(dz,dx)
 return [x-offset*Math.sin(a),path[i+3]+(x-path[i+2])*dz/dx+offset*Math.cos(a),a]
}

function clearance(map){
 const lines=[],buildings=[]
 function add(path,width){
  for(let i=2;i<path.length;i+=2){
   const x=path[i-2],z=path[i-1],u=path[i],v=path[i+1]
   if(Math.max(x,u)<1376||Math.min(x,u)>1585||Math.max(z,v)<-1790||Math.min(z,v)>-1626)continue
   const dx=u-x,dz=v-z,den=dx*dx+dz*dz
   if(den)lines.push({x,z,dx,dz,den,width})
  }
 }
 for(const [width,,axis] of [...map.r,...map.p])add(axis,width/2+.22)
 for(const [,path] of map.b){
  let west=Infinity,east=-Infinity,north=Infinity,south=-Infinity
  for(let i=0;i<path.length;i+=2){
   west=Math.min(west,path[i])
   east=Math.max(east,path[i])
   north=Math.min(north,path[i+1])
   south=Math.max(south,path[i+1])
  }
  if(east<1376||west>1585||south<-1790||north>-1626)continue
  buildings.push({west,east,north,south,path})
  add(path,.16)
 }
 return (x,z,radius)=>{
  if(parking.some(([u,v])=>Math.hypot(x-u,z-v)<2.45+radius))return false
  for(const {west,east,north,south,path} of buildings){
   if(x<west||x>east||z<north||z>south)continue
   let inside=false
   for(let i=2;i<path.length;i+=2){
    const u=path[i-2],v=path[i-1],w=path[i+1]
    if((v>z)!==(w>z)&&x<u+(z-v)*(path[i]-u)/(w-v))inside=!inside
   }
   if(inside)return false
  }
  return lines.every(({x:u,z:v,dx,dz,den,width})=>{
   const t=Math.max(0,Math.min(1,((x-u)*dx+(z-v)*dz)/den))
   return Math.hypot(x-u-t*dx,z-v-t*dz)>=width+radius
  })
 }
}

export function mineralFront(art,height,map){
 const clear=clearance(map),roads=map.r
 function at(x,offset,radius,turn=0){
  const [u,z,a]=point(roads,x,offset)
  if(clear(u,z,radius))return art.place(u,height(u,z),z,a+turn)
 }
 art.level('public',280)
 for(const [start,end,offset,kind] of barriers){
  const [sheet,raised]=shades[kind],face=-Math.sign(offset)
  const count=Math.ceil((end-start)/1.45),step=(end-start)/count
  for(let i=0;i<count;i++){
   const t=start+i*step,[x0,z0]=point(roads,t,offset),[x1,z1]=point(roads,t+step,offset)
   const x=(x0+x1)/2,z=(z0+z1)/2,run=Math.hypot(x1-x0,z1-z0)
   if(!clear(x,z,run/2+.10))continue
   const y0=height(x0,z0),y1=height(x1,z1),rise=y1-y0,a=Math.atan2(z1-z0,x1-x0)
   const p=art.place(x,(y0+y1)/2,z,a),span=Math.hypot(run,rise),tilt=Math.atan2(rise,run)
   const h=kind==='brown'?1.83:1.64
   p.part('box',0,h*.49,0,span+.022,h+.11,.083,sheet,0,tilt)
   p.part('box',0,h,0,span+.037,.057,.111,raised,0,tilt)
   for(let j=0;j<7;j++){
    const q=(j+.5)/7-.5
    p.box(q*run,h*.50+q*rise,face*.050,.028,h*.89,.023,raised)
   }
  }
 }
 const gate=at(1455.8,11.15,2.22)
 if(gate){
  for(const side of [-1,1]){
   gate.box(side*.84,1.0,0,1.64,2.04,.11,'#634638')
   gate.box(side*1.82,1.10,0,.17,2.23,.22,'#575750')
   gate.box(side*1.73,2.21,-.28,.072,.10,1.40,'#515750')
   gate.box(side*.11,.96,-.071,.056,.044,.038,'#acab9f')
  }
  const width=3.84,rise=.51,panels=12
  for(let j=0;j<panels;j++){
   const a=1.1*(j/panels*2-1),b=1.1*((j+1)/panels*2-1)
   const x0=Math.sin(a)*width*.56,x1=Math.sin(b)*width*.56,y0=2.22+rise*Math.cos(a),y1=2.22+rise*Math.cos(b)
   gate.part('box',(x0+x1)/2,(y0+y1)/2,-.3,Math.hypot(x1-x0,y1-y0)+.012,.052,1.66,'#b3bbb2',0,Math.atan2(y1-y0,x1-x0))
  }
 }
 for(const [x,offset] of [[1540,6.65],[1543,6.7],[1560,8.8]]){
  const p=at(x,offset,2.04)
  if(!p)continue
  p.box(0,1.01,.61,3.18,2.15,2.17,'#8f9189')
  p.box(0,2.13,.61,3.29,.117,2.29,'#717873')
  p.box(0,1.02,-.515,2.76,1.81,.08,'#757c79')
  for(let i=-5;i<=5;i++)p.box(i*.243,1.02,-.563,.029,1.74,.019,'#89918a')
 }
 art.level('trees',535)
 for(const [i,[x,offset,type]] of deciduous.entries()){
  const split=type==='split',p=at(x,offset,2.5,i*.69)
  if(!p)continue
  const h=7.75+i*7%10*.53,bark=split?'#766b56':'#605343'
  p.cyl(0,h*.25,0,split?.56:.39,h*.51,bark)
  for(const side of [-1,1]){
   p.rod(0,h*(split?.17:.39),0,side*(split?1.59:.87),h*.69,.41,split?.25:.133,bark)
   p.part('hedge',side*(split?1.40:1.05),h*.71,.26,3.47,h*.48,3.87,side<0?'#4b6e3b':'#5f8147')
  }
  p.part('stone',.11,h*.87,-.19,4.45,h*.38,4.4,'#547343')
 }
 for(const [start,end,offset,blooms] of [
  [1383,1425,5.84],[1391,1430,-5.35],[1446,1468,9.10,true],[1469,1499,-5.31],
  [1499,1528,-5.25],[1530,1540,-5.14],[1562,1572,-5.25]
 ]){
  for(let x=start,i=0;x<=end;x+=2.20,i++){
   const p=at(x,offset+(i%3-1)*.28,1.05,i*.81)
   if(!p)continue
   p.part('hedge',0,.52,0,2.36,1.20+i%3*.14,1.71,i%2?'#57793f':'#486f40')
   if(blooms){
    for(let j=0;j<4;j++)p.part('orb',(j-1.5)*.34,.83+j%2*.10,-.47+j%3*.27,.15,.136,.13,j%2?'#d8b4b2':'#d3c7ab')
   }
  }
 }
 art.level('land')
}
