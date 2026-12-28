import {lakeRunName,onLakeEastRun} from './old-lake-rim.js?v=1'

// West bank, in map metres. The supplied aerial view was registered to
// junctions on Pryamaya and Ozyornaya and to the existing promenade.
export const lakeScience=[-2349,-1525]
export const lakeWorkout=[-2351,-1405]
export const solarCourt=[-2352,-1501]
export const lakeParking=[-2446,-1472]
const entry=[-2381,-1461]
const northSquare=[-2372,-1614]
const turnoff=[-2490.186,-1476]
const parkingOutline=[-2457,-1497,-2436,-1497,-2434,-1495,-2434,-1446,-2436,-1444,
 -2456,-1444,-2458,-1446,-2458,-1494]
const bayRows=[[-2454,-1493,-1478],[-2454,-1463,-1448],[-2438,-1493,-1448]]
export const oldLakeBays=bayRows.flatMap(([x,start,end])=>{
 const stalls=[]
 for(let z=start;z<=end;z+=3)if((z-start)%9!==3)stalls.push([x,z,x<lakeParking[0]?Math.PI/2:-Math.PI/2,0,'hillside'])
 return stalls
})
export const playPads=[
 [-2346,-1659,8.2,10,'#906d82'],
 [-2346,-1578,8.5,9.5,'#aa6352'],
 [-2345,-1554,9.2,9,'#537b85'],
 [...lakeScience,10.8,11.4,'#a97177'],
 [...solarCourt,9.2,9.5,'#645a87'],
 [-2352,-1441,9.8,10.6,'#768b68'],
 [...lakeWorkout,9.4,11.3,'#9b6155']
]
export const lakeCourts=[
 [-2351,-1342,19.5,24, 'ball'],
 [-2350,-1310,19,28,'sand'],
 [-2353,-1275,19,25,'small']
]
// The marked alignment runs on the road side of the quiet garden path.
// At either end it meets existing paths 2934 and 2935 around the water.
export const oldLakeRun=[4.1,lakeRunName,[
 -2323,-1725,-2330,-1713,-2345,-1686,-2352,-1676,-2356,-1660,-2362,-1647,
 -2383,-1638,-2385,-1627,-2386,-1610,-2390,-1598,-2395,-1591,-2401,-1576,
 -2410,-1564,-2421,-1554,-2427,-1538,-2432,-1526,-2431,-1505,-2427,-1494,
 -2426,-1474,-2425,-1447,-2417,-1438,-2400,-1422,-2388,-1414,-2380,-1406,-2369,-1394,
 -2365,-1383,-2365,-1369,-2371,-1348,-2372,-1329,-2370,-1312,
 -2375,-1285,-2372,-1265,-2366,-1248,-2356,-1235,-2341,-1235
]]
function trackX(z){
 const line=oldLakeRun[2]
 let i=2
 while(i<line.length-2&&line[i+1]<z)i+=2
 return line[i-2]+(line[i]-line[i-2])*(z-line[i-1])/(line[i+1]-line[i-1])
}
export const lakeGardenWalks=[
 [3.1,'',[-2349,-1695,-2364,-1668,-2370,-1641,-2372,-1614,-2370,-1589,-2373,-1560,
  -2375,-1533,-2376,-1508,-2379,-1482,...entry,-2380,-1433,-2377,-1402]],
 [2.4,'',[-2372,-1614,-2355,-1614,-2326,-1610]],
 [3.1,'',[-2434,-1463,-2428,-1463,-2418,-1462]],
 [2,'',[-2371,-1568,-2358,-1568,-2334,-1567,-2326,-1564]],
 [2,'',[-2376,-1511,-2361,-1512,-2341,-1517,-2328,-1517]],
 [2.15,'',[trackX(-1402),-1402,-2377,-1402,-2360,-1403,-2335,-1404]],
 ...lakeCourts.map(([x,z,w])=>[1.9,'',[trackX(z),z,x-w/2+.4,z]]),
 [3.2,'',[-2349,-1695,-2340,-1711,-2323,-1717]]
]
const edgeStrip=[-2325,-1717,-2325,-1668,-2326,-1605,-2326,-1561,-2331,-1471,
 -2331,-1459,-2332,-1447,-2335,-1390,-2335,-1375,-2338,-1310,-2341,-1245]
const walkway=[-2429,-1463,...entry,-2331,-1459]
const {sin,cos,hypot,PI}=Math

export function prepareOldLakeAccess(map){
 const pry=[...map.r[298][2]]
 const i=pry.findIndex((x,k)=>k%2===0&&x===-2504&&pry[k+1]===-1454)
 if(i>=0)pry.splice(i+2,0,...turnoff)
 map.r[298][2]=pry
 map.r.push([5.8,'',[...turnoff,-2479,-1472,-2471,-1468,-2458,-1470,...lakeParking]])
 map.r.push([5.4,'',[-2446,-1491,...lakeParking,-2446,-1450]])
}
function smooth(a,b,n){
 const t=Math.max(0,Math.min(1,(n-a)/(b-a)))
 return t*t*(3-2*t)
}

export function oldLakeGrade(x,z,y){
 if(x<=-2378||x>=-2322||z<=-1680||z>=-1240)return y
 // The aerial view shows level play pads cut into the west bank.
 // The terrace meets the original hill and shoreline on either side.
 const level=-74.65-3.1*smooth(-1495,-1260,z)
 const weight=(1-smooth(10,28,Math.abs(x+2350)))*smooth(-1680,-1660,z)*(1-smooth(-1250,-1240,z))
 return y+(level-y)*weight
}

export const oldLakeTrees=Array.from({length:35},(_,i)=>{
 const z=-1680+i*12.3+2.5*sin(i*3.1)
 const x=(i%3===0?-2389:-2364)+3.6*sin(i*1.35)
 return [x,z,12.5+i%5*1.24,410+i*13]
}).filter(([x,z])=>!oldLakeTreeClear(x,z))

function ellipse(x,z,r,s,phase=0){
 return Array.from({length:40},(_,i)=>{
  const a=i*PI/20,n=1+phase*(.45*sin(3*a)+.55*cos(5*a))
  return [x+r*n*cos(a),z+s*n*sin(a)]
 }).flat()
}
function rect(x,z,w,h){
 return [x-w/2,z-h/2,x+w/2,z-h/2,x+w/2,z+h/2,x-w/2,z+h/2]
}

export function paintOldLakePark(add,run=oldLakeRun){
 const neutral='#c1b6a1',joint='#928f83',lime='#7a8a67',chalk='#ece0d0'
 add(parkingOutline.map((n,i)=>n+(i%2?(n-lakeParking[1])*.055:(n-lakeParking[0])*.045)),'#b0a89a')
 add(parkingOutline,'#858481')
 for(const [x,start,end] of bayRows){
  const edge=x<lakeParking[0]?-1:1
  for(let z=start-1.5;z<=end+1.5;z+=3)add([x-edge*2.52,z,x+edge*2.52,z],'#eee6d0',.13)
  add([x+edge*2.52,start-1.5,x+edge*2.52,end+1.5],'#eee6d0',.13)
 }
 add([-2359,-1681,-2333,-1686,-2331,-1620,-2339,-1609,-2334,-1572,
  -2338,-1472,-2350,-1473,-2365,-1491,-2365,-1568,-2357,-1602,-2360,-1637],lime)
 for(const [w,,line] of lakeGardenWalks){
  add(line,joint,w+.35);add(line,neutral,w)
 }
 add(walkway,joint,13.3);add(walkway,'#cec6b5',12.15)
 for(let x=-2425;x< -2334;x+=2.9){
  const z=-1463+(x+2429)*4/98
  add([x,z-5.8,x-.25,z+5.8],'#aaa79d',.15)
 }
 for(const side of [-1,1])for(const offset of [2.15,4.2]){
  add([-2427,-1463+offset*side,-2333,-1459+offset*side],'#aaa79d',.14)
 }
 for(const [x,z,r] of [[...entry,10.8],[...northSquare,9]]){
  add(ellipse(x,z,r,r),joint)
  add(ellipse(x,z,r-.55,r-.55),'#d0c7b6')
  add(ellipse(x,z,r-1.6,r-1.6),'#b2a794')
  add(ellipse(x,z,r-1.95,r-1.95),'#d9d2c2')
 }
 const [x,z]=entry
 const heart=Array.from({length:64},(_,i)=>{
  const a=i*PI/32
  const v=13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a)
  return [x+.42*v,z+.42*16*sin(a)**3]
 }).flat()
 add(heart,'#77747a')
 for(const [x,z,rx,rz,col] of playPads){
  add(ellipse(x,z,rx+.45,rz+.45,.1),'#9d9688')
  add(ellipse(x,z,rx,rz,.1),col)
  const secondary=col==='#aa6352'||col==='#a86658'?'#d19071':'#6d8d85'
  add(ellipse(x-rx*.26,z-rz*.36,rx*.57,rz*.48,.18),secondary)
 }
 for(const r of [2.4,3.8,5.25,6.6,7.8]){
  const orbit=ellipse(...solarCourt,r,r)
  add([...orbit,...orbit.slice(0,2)],chalk,.12)
 }
 add(ellipse(...solarCourt,1.52,1.52),'#d0a457')
 for(const [x,z,w,h,kind] of lakeCourts){
  add(rect(x,z,w+1.6,h+1.6),'#b5aea0')
  add(rect(x,z,w,h),kind==='ball'?'#93625f':kind==='sand'?'#d7c6a4':'#68795f')
  const inner=rect(x,z,w-2.6,h-3)
  add([...inner,...inner.slice(0,2)],chalk,.14)
  add([x-w/2+1.3,z,x+w/2-1.3,z],chalk,.14)
  if(kind!=='sand'){
   const circle=ellipse(x,z,2,2)
   add([...circle,...circle.slice(0,2)],chalk,.14)
   for(const s of [-1,1]){
    const far=z+s*(h/2-1.5),line=far-s*3.55
    add([x-3.1,far,x-3.1,line,x+3.1,line,x+3.1,far],chalk,.14)
   }
  }
 }
 // The beach promenade stays distinct from the running circuit.
 const waterSide=edgeStrip.map((n,j)=>j%2?n:n+1.15)
 add(edgeStrip,'#b3a896',6.9)
 add(waterSide,'#789071',3.65)
 const [trackWidth,,track]=run
 add(track,'#9b8a7c',trackWidth+.58)
 add(track,'#aa5852',trackWidth)
 add(track,'#d7cdb5',.12,true)
 const crossingX=trackX(-1463)
 for(let z=-1465.25;z<=-1460.7;z+=.75){
  const x=trackX(z)
  add([x-1.77,z,x+1.77,z],'#f0e2c9',.23)
 }
 add([crossingX-8.8,-1463,crossingX-2.25,-1463],'#cec6b5',2.55)
}

export function oldLakeTreeClear(x,z){
 if(onLakeEastRun(x,z))return true
 if(x>=-2493&&x<=-2432&&z>=-1499&&z<=-1442)return true
 if(x< -2437||x> -2319||z< -1730||z> -1231)return false
 if(playPads.some(([u,v,rx,rz])=>hypot((x-u)/(rx-1.35),(z-v)/(rz-1.2))<.91))return true
 if(lakeCourts.some(([u,v,w,h])=>Math.abs(x-u)<w/2+1&&Math.abs(z-v)<h/2+1))return true
 if(hypot(x-entry[0],z-entry[1])<10||hypot(x-northSquare[0],z-northSquare[1])<9)return true
 if(x< -2330&&Math.abs(z-(-1463+(x+2429)*4/98))<6.2)return true
 for(const [w,,line] of [...lakeGardenWalks,oldLakeRun,[7,'',edgeStrip]]){
  for(let i=2;i<line.length;i+=2){
   const a=line[i-2],b=line[i-1],dx=line[i]-a,dz=line[i+1]-b
   const t=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz)))
   if(hypot(x-a-dx*t,z-b-dz*t)<w/2+.5)return true
  }
 }
 return false
}
