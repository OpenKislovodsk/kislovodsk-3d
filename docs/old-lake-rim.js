// East-side alignment traced from the annotated map, with the original
// georeferenced path along the dam. Coordinates are map metres (east, south).
export const upperLakeEntry=[-2017,-1419]
export const lakeRopePark=[-2056,-1387]
export const lakeRunName='Бего-велосипедная дорожка · Старое озеро'
export const lakeCulvertIn=[-2204,-1216]
export const lakeCulvertOut=[-1988,-1527]
export const lakeWaterIntake=[-2217,-1248]
const eastBend=[
 -2000,-1541,-2004,-1531,-2012,-1523,-2022,-1519,-2029,-1510,-2037,-1504,
 -2046,-1500,-2051,-1493,-2054,-1482,-2057,-1473,-2063,-1465,-2071,-1462,
 -2068,-1451,-2067,-1439,-2063,-1428,-2062,-1418,-2066,-1407,-2077,-1401,
 -2088,-1398,-2094,-1393,-2096,-1388
]
// Rejoin the surveyed outside path down to the southern end of the lake.
const southBend=[
 -2103,-1380,-2111,-1368,-2120,-1356,-2136,-1327,-2144,-1310,-2156,-1289,
 -2168,-1264,-2182,-1242,-2192,-1228,-2204,-1218,-2214,-1217,-2231,-1219,
 -2252,-1220,-2276,-1218,-2302,-1215,-2317,-1219,-2331,-1227,-2341,-1235
]
export function makeLakeCircuit(west,north){
 const line=[...west]
 for(let i=southBend.length-4;i>=0;i-=2)line.push(southBend[i],southBend[i+1])
 for(let i=eastBend.length-2;i>=0;i-=2)line.push(eastBend[i],eastBend[i+1])
 for(let i=north.length-4;i>=0;i-=2)line.push(north[i],north[i+1])
 // Small fillets take the points off the sharp survey joins. The path
 // remains a single closed polygonal centreline for routing and painting.
 const smooth=[],n=line.length-2
 for(let i=0;i<n;i+=2){
  const x=line[i],z=line[i+1],previous=(i+n-2)%n,next=(i+2)%n
  const inset=j=>{
   const dx=line[j]-x,dz=line[j+1]-z,f=Math.min(.27,2.4/(Math.hypot(dx,dz)||1))
   return [x+f*dx,z+f*dz]
  }
  const [a,b]=inset(previous),[u,v]=inset(next)
  for(let j=0;j<=4;j++){
   const t=j/4,s=1-t
   smooth.push(s*s*a+2*s*t*x+t*t*u,s*s*b+2*s*t*z+t*t*v)
  }
 }
 smooth.push(...smooth.slice(0,2))
 return [4.1,lakeRunName,smooth]
}

// OpenStreetMap ways 1532401181 / 1532401182 are the culvert. Keep
// the open 1532401183 / 1532401180 downstream, and the river upstream.
export function prepareLakeWater(map){
 map.w=map.w.filter(([name,line])=>name!=='Аликоновка'||!(
  line[0]===lakeCulvertIn[0]&&line[1]===lakeCulvertIn[1]||
  line[0]===-2001&&line[1]===-1517
 ))
}

export function onLakeEastRun(x,z,r=3.2){
 if(x< -2344||x> -1978||z< -1551||z> -1208)return false
 for(const line of [eastBend,southBend]){
  for(let i=2;i<line.length;i+=2){
   const a=line[i-2],b=line[i-1],dx=line[i]-a,dz=line[i+1]-b
   const t=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz)))
   if(Math.hypot(x-a-dx*t,z-b-dz*t)<r)return true
  }
 }
 return false
}
