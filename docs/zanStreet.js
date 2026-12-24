// Tsandera Drive. The school and park frontages share a marked carriageway.
// The narrower return through the courtyards has no centre line.
const {cos,sin,atan2,hypot,PI}=Math
export const zanWall={128:"#d7c9b7",2378:"#d5c5b2",2379:"#d6c4b3",2380:"#ddcfb8",2381:"#d8cebe",2382:"#d9c6ae",2375:"#d6b476",2376:"#c2aa87",2377:"#c9b28c",2396:"#dfd7bc",2397:"#dccfb5",2398:"#ddd2bb",2399:"#d6b26e",2383:'#c3b49e',1810:'#d5bca5'}
export const zanRoof={2383:'#777977',1810:'#827870'}
const roads=[1987,588,2001,382]
function at(r,x,d){
 const a=r[2001][2]
 let j=2
 while(j<a.length-2&&a[j]>x)j+=2
 const dx=a[j]-a[j-2],dz=a[j+1]-a[j-1],t=atan2(dz,dx)
 return [x-d*sin(t),a[j+1]+(x-a[j])*dz/dx+d*cos(t),t]
}
const row=[888,895,902,920,927,934,941,958,976,983,990,997,1004,1018,1025,1032,1039,1058,1065,1072,1079,1097,1104]
const forecourt=[-1644,-1640.6,-1637.2,-1633.8,-1630.4]
export function zanBays(r){
 const bays=row.map(n=>{
  const [x,z,t]=at(r,-n,4.65)
  return [x,z,PI/2-t]
 })
 for(const z of forecourt)bays.push([-1122.6,z,PI/2])
 for(const x of [-974,-981,-988,-995])bays.push([x,-1721+(x+960)*.065,PI/2-.065])
 return bays.map(a=>[...a,0,'hillside'])
}
export function prepareZan(map){
 // Route the footway around the inside of the bend instead of cutting
 // across the road. Keep the shared footway junctions snapped.
 const a=map.r[382][2],p=map.p
 const normal=j=>{
  const dx=a[j+2]-a[j],dz=a[j+3]-a[j+1],l=hypot(dx,dz)
  return [-dz/l,dx/l]
 }
 const path=[-796,-1504]
 for(let i=a.length-4;i>=8;i-=2){
  const [x,z]=normal(i-2),[u,v]=normal(i),f=3.81/(1+x*u+z*v)
  const X=a[i]+f*(x+u),Z=a[i+1]+f*(z+v)
  path.push(X,Z)
  if(a[i]===-892)p[1279][2].splice(0,2,X,Z)
  if(a[i]===-960){
   const h=normal(i-2)
   const j=[-987+3.81*h[0],-1716-27*4/62+3.81*h[1]]
   path.push(...j)
   p[1282][2].splice(0,2,...j)
  }
 }
 path.push(-1080,-1720)
 p[1281][2]=path
}
export function zanWalks(map){
 const r=map.r.slice()
 for(const i of roads)r[i]=[r[i][0],'',r[i][2]]
 return {...map,r}
}
export function paintZan(c,r,real,fine,p){
 c.save();c.setLineDash([]);c.lineJoin='round';c.lineCap='butt'
 function line(a,w,col,dash=[]){
  c.beginPath();c.setLineDash(dash)
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.strokeStyle=col;c.lineWidth=w;c.stroke()
 }
 const road=real?'#817d76':'#918d83'
 for(const a of [p[840][2].slice(22),p[916][2].slice(0,18),p[1690][2],p[577][2].slice(0,16),p[1689][2].slice(0,8)]){
  line(a,2.65,'#c9bdab');line(a,2.27,'#b39a83')
  if(fine)line(a,2.22,'#c3aa91',[.14,.51])
 }
 // Drape the memorial plaza over the slope and join the approach.
 line([-1117,-1550,-1121,-1543],2.16,'#bdad96')
 line([-1129.5,-1545.5,-1117.5,-1539.5],10.06,'#927669')
 line([-1129.25,-1545.375,-1117.75,-1539.625],9.58,'#bda18e')
 if(fine)line([-1129.25,-1545.375,-1117.75,-1539.625],9.52,'#c6ac99',[.67,.055])
 line(p[1281][2],1.81,'#a8a093')
 line(p[1283][2],1.88,'#928e85')
 line([-1125,-1649,-1125,-1626],11.76,road)
 line([-1251,-1656,-1232,-1666],4.1,'#aaa49a')
 line([-1000,-1722.6,-969,-1720.6],3.1,'#938f85')
 for(const n of row)line([n-3.18,n+3.18].flatMap(m=>at(r,-m,4.55).slice(0,2)),3.1,road)
 for(const i of roads){
  const a=r[i][2],w=r[i][0]
  line(a,w+.44,'#bcb4a5');line(a,w,road)
 }
 if(!fine)return c.restore()
 line(r[1987][2].slice(2),.133,'#eee9db')
 line(r[588][2].slice(0,16),.13,'#eee9db')
 const a=r[2001][2]
 line(a.slice(4,14),.127,'#eee9db')
 line(a.slice(12,26),.127,'#eee9db',[3,5])
 line(a.slice(24,30),.127,'#eee9db')
 for(const [x,z] of [[-1109,-1680],[-1021,-1720],[-965,-1716],[-904,-1711],[-899,-1711],[-1068,-1722]])
  line([x-1,z,x+1,z],.84,'#6e6a64')
 c.restore()
}
export function zanStreet(art,height,r,p,b){
 // Test each tree against footways, kerbs, side streets and building footprints.
 const edges=[],homes=[]
 function add(a,w){
  for(let i=2;i<a.length;i+=2){
   const x=a[i-2],z=a[i-1],u=a[i],v=a[i+1]
   if(Math.max(z,v)<-1770||Math.min(z,v)>-1410||Math.max(x,u)<-1160||Math.min(x,u)>-750)continue
   edges.push([x,z,u-x,v-z,w])
  }
 }
 for(const [w,,a] of [...r,...p])add(a,w/2)
 for(const h of b){
  const a=h[5]
  if(a[0]<-1270||a[0]>-690||a[1]<-1850||a[1]>-1380)continue
  homes.push(a);add(a,1.55)
 }
 // School fence, retaining walls, court mesh and garage in zanCourt.
 add([-1129,-1665,-1098,-1715],1)
 add([-1092,-1729,-1084,-1729],1.95)
 add([-1058,-1714,-912,-1703],1)
 add([-877,-1679,-896,-1646],1.84)
 add([-901,-1592,-904,-1587],2.8)
 add([-856,-1574,-838,-1548,-829,-1536],1.3)
 add([-818,-1523,-805,-1516],1)
 const bays=zanBays(r),plants=[]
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
 const a=r[382][2]
 let n=0
 for(let j=2;j<a.length;j+=2){
  const dx=a[j]-a[j-2],dz=a[j+1]-a[j-1],len=hypot(dx,dz),t=atan2(dz,dx)
  for(let u=2;u<len;u+=2,n++)for(const s of [-1,1]){
   const tree=(n+s)%4===0
   for(const d of [5.9,8.2,10.5,12.4]){
    const x=a[j-2]+(dx*u-s*d*dz)/len,z=a[j-1]+(dz*u+s*d*dx)/len
    if(x>-804||x<-1117||x>-894&&z<-1690||!clear(x,z,tree?.81:1.1))continue
    const f=art.place(x,height(x,z),z,t),k=(n+s+6)%6
    if(!tree){
     f.part('stone',0,.56,0,2.53,1.72+.34*sin(n),1.61,colors[k],n)
     break
    }
    const tall=n%23===0
    const h=(tall?9.4:6.3)+1.38*cos(n*7)
    f.cyl(0,h*.34,0,.4,h*.78,'#61503e')
    for(let i=0;i<4;i++){
     const a=i*1.57+n,u=cos(a)*(tall?.43:1.61),v=sin(a)*(tall?.43:1.61)
     f.rod(0,h*.39,0,u,h-.76,v,.17,'#625344')
     const w=tall?2.66:4.59+.52*sin(i+n)
     f.part('stone',u,h+.79*sin(a*3),v,w,tall?10.8:5.69,w,colors[(k+i%2)%6],a)
    }
    break
   }
  }
 }
}
