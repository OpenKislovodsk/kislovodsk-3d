// Kirova between Shirokaya and 8 Marta. Positive offsets face east.
const {cos,sin,hypot,atan2,PI}=Math
const roads=[1109,1110]
function at(r,n,d){
 const south=n<1367,a=r[south?1109:1110][2]
 let j=2
 while(j<a.length-2&&(south?-a[j+1]>n:-a[j+1]<n))j+=2
 const dx=a[j]-a[j-2],dz=a[j+1]-a[j-1],t=atan2(-1,-dx/dz)
 return [a[j]-(n+a[j+1])*dx/dz-d*sin(t),-n+d*cos(t),t]
}
export const kirWall={
 2544:'#e7d5b0',2756:'#eee0b9',4637:'#e5bd9b',4638:'#e8cfad',2703:'#cdc6b8',
 2753:'#eee9dd',4641:'#f0dba8',4642:'#edd6a9',3732:'#d4c6af',
 2526:'#c4a46d',2636:'#e4d6bc',3794:'#e5dab9',3793:'#e2d5b6',2672:'#c6a16c',
 3797:'#d1aa73',2617:'#c8a368',2575:'#d5bfa3',2593:'#cdb698',2538:'#d4bb9c',
 2535:'#dfceb6',2559:'#d9c5a7',2582:'#e3d9c3',2613:'#d2c2ad',2621:'#deccb5'
}
export const kirRoof={
 2544:'#5b5654',2756:'#88503d',4637:'#a0523a',4638:'#8c4c34',2753:'#898681',
 2703:'#7c7771',2526:'#747474',2636:'#737171',3794:'#706761',3793:'#767475',
 2672:'#994f38',3797:'#797473',2575:'#97624f',2593:'#896a5c',2538:'#93634e',
 2535:'#76615a',2559:'#777a76',2582:'#6b7477'
}
export function prepareKir(city,map){
 // The sidewalk formerly crossed the spur beyond the marked crossing.
 const a=map.p[904][2],i=a.indexOf(-1755)
 if(i>0&&a[i-1]===299)a.splice(i-1,2,287.5,-1759,286.81,-1764.14,291.19,-1768.08,294,-1770)

 for(const [id,h,f] of [[2753,30,9],[2544,4.85,1],[2636,3.85,1]]){
  city.b[id][1]=h;city.b[id][2]=f
 }
}
const bays=[1198,1205,1212,1219,1226,1233,1240,1272,1279,1286,1293,1300,1521,1528]
export function kirBays(r){
 return bays.map(n=>{
  const [x,z,t]=at(r,n,n<1367?-4.66:-4.41)
  return [x,z,-PI/2-t,0,'hillside']
 })
}
function strip(r,a,b,d){
 const path=[]
 for(let i=a;i<=b;i++)path.push(...at(r,i,d).slice(0,2))
 return path
}
const walks=r=>[
 [271,-1605,...strip(r,1611,1693,-9),278,-1699],
 [278,-1699,...strip(r,1705,1788,-8.53)],
 [286.53,-1699,299,-1704],
 [289,-1423,286,-1417,285,-1407,282,-1400]
]
export function kirWalks(map){
 const r=map.r.slice(),p=map.p.slice()
 for(const i of roads)r[i]=[r[i][0],'',r[i][2]]
 for(const a of walks(r))p.push([1.55,'',a])
 return {...map,r,p}
}
export function paintKir(c,r,real,fine,p){
 c.save();c.lineJoin='round';c.lineCap='butt'
 function line(a,w,col,dash=[]){
  c.beginPath();c.setLineDash(dash)
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.strokeStyle=col;c.lineWidth=w;c.stroke()
 }
 const asphalt=real?'#858079':'#95908a'
 for(const a of walks(r))line(a,1.6,'#aea696')
 line(p[904][2].slice(0,12),1.95,'#b3a48f')
 line(p[904][2].slice(14,20),2.07,'#bfa990')
 line(strip(r,1405,1419,5.96),5.98,'#b5a793')
 for(const [u,v,d] of [[1193,1244,-4.6],[1267,1304,-4.6],[1517,1532,-4.18]]){
  line(strip(r,u,v,d),3.41,'#a39b8e')
  line(strip(r,u,v,d),3.06,asphalt)
 }
 for(const i of roads){
  const [w,,a]=r[i]
  line(a,w+.68,'#b3ac9f')
  line(a,w+.18,asphalt)
 }
 if(fine){
  line(strip(r,1167,1184,0),.12,'#e0ddd3')
  line(strip(r,1185,1250,0),.115,'#d5d2c9',[3.44,5.83])
  for(const n of [1272,1292,1454,1512,1638,1670,1715]){
   line(strip(r,n,n+3,1.27*sin(n)),.64,'#76736e')
  }
 }
 c.restore()
}
export function kirStreet(art,height,r,p,b){
 art.level('land',335)
 for(const [n,d] of [[1175,4.03],[1169,-4.07],[1422,4.2],[1428,-4.1]]){
  const [x,z,t]=at(r,n,d)
  const f=art.place(x,height(x,z),z,t+(d<0?-PI/2:PI/2))
  f.cyl(0,1.16,0,.081,2.99,'#737770')
  f.box(0,2.21,0,1.02,1.02,.075,'#d5db48')
  f.box(0,2.21,.047,.82,.82,.049,'#245292')
  for(let j=0;j<=14;j++)f.box(0,2.54-.046*j,.078,.057+.045*j,.05,.029,'#fffdf6')
  f.part('orb',.05,2.33,.107,.094,.094,.052,'#1e2527')
  f.rod(.042,2.27,.106,-.018,2.106,.106,.057,'#1e2527')
  for(const s of [-1,1]){
   f.rod(-.018,2.11,.107,s*.113,1.984,.107,.042,'#1e2527')
   f.rod(.018,2.2,.107,s*.102,2.14,.107,.035,'#1e2527')
  }
 }
 // Test each tree against footways, kerbs, side streets and building footprints.
 const edges=[],homes=[]
 function add(a,w){
  for(let i=2;i<a.length;i+=2){
   const x=a[i-2],z=a[i-1],u=a[i],v=a[i+1]
   if(Math.max(z,v)<-1830||Math.min(z,v)>-1140||Math.max(x,u)<155||Math.min(x,u)>331)continue
   edges.push([x,z,u-x,v-z,w])
  }
 }
 for(const [w,,a] of [...r,...p])add(a,w/2)
 for(const a of walks(r))add(a,.7)
 for(const h of b){
  const a=h[5]
  if(a[0]<55||a[0]>456||a[1]<-1950||a[1]>-1040)continue
  homes.push(a);add(a,1.55)
 }
 const bays=kirBays(r),plants=[]
 function clear(x,z,gap){
  for(const [u,v,dx,dz,w] of edges){
   const t=Math.max(0,Math.min(1,((x-u)*dx+(z-v)*dz)/(dx*dx+dz*dz||1)))
   if(hypot(x-u-t*dx,z-v-t*dz)<w+gap)return false
  }
  for(const [u,v] of bays)if(hypot(x-u,z-v)<3.25+gap)return false
  for(const [u,v] of plants)if(hypot(x-u,z-v)<gap+1.38)return false
  for(const a of homes){
   let inside=false
   for(let i=2;i<a.length;i+=2){
    if((a[i-1]>z)!=(a[i+1]>z)&&x<a[i]+(a[i-2]-a[i])*(z-a[i+1])/(a[i-1]-a[i+1]))inside=!inside
   }
   if(inside)return false
  }
  plants.push([x,z])
  return true
 }
 art.level('trees',565)
 const colors=['#567639','#385e30','#668540','#456833','#728b45','#43663a']
 for(const s of [-1,1])for(let n=1184;n<1786;n+=3){
  if(s>0&&n>=1396&&n<1429||s<0&&n>=1304&&n<1352)continue
  if(Math.abs(n-1699)<6||Math.abs(n-1425)<6||Math.abs(n-1584)<4||Math.abs(n-1640)<4)continue
  const tree=n%9===5+(s<0?3:0)
  if(!tree&&(n<1290||n>1590&&s>0))continue
  const distances=s<0&&n>1470?[6,11,18,21]:n<1255&&s>0?[8.5,10.7]:[6.15,8,11.55]
  for(const dist of distances){
   if(s<0&&n>1746&&dist<8||s<0&&n>=1368&&n<1446&&dist>=10||s>0&&n>1650&&n<1699&&dist<10)continue
   const [x,z,t]=at(r,n,s*(dist+.59*cos(n)))
   if(hypot(x-289,z+1766.11)<6.7||!clear(x,z,tree?.78:1.2))continue
   const f=art.place(x,height(x,z),z,t),k=Math.floor(n/3)%6
   if(!tree){
    f.part('stone',0,.58,0,2.8,1.8+.42*sin(n),1.84,colors[k],n)
    break
   }
   const tall=n>1310&&n<1440||n%7===2
   const birch=!tall&&s<0&&n>1440&&n<1580
   const h=(tall?10.9:7.6)+1.42*cos(n*11)
   f.cyl(0,h*.34,0,.43,h*.78,birch?'#dfdacd':'#614f3c')
   if(birch)for(let i=0;i<7;i++)f.box(0,.51+i*.51,0,.43,.07,.44,'#615951',i)
   for(let i=0;i<4;i++){
    const a=i*1.57+n,u=cos(a)*(tall?.53:1.72),v=sin(a)*(tall?.53:1.72)
    f.rod(0,h*.39,0,u,h-.76,v,.17,birch?'#d3d0c2':'#625344')
    const w=tall?2.78:5.32+.71*sin(i+n)
    f.part('stone',u,h+.79*sin(a*3),v,w,tall?12.8:6.69,w,colors[(k+i%2)%6],a)
   }
   break
  }
 }
}
