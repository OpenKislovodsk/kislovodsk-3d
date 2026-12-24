// The school approach and surveyed residential blocks share a narrow roadway.
export const schoolRoadId=91
export const schoolZebra=[778,-2988.93,5.5,.4366,1]
// Leave gates and cross-street approaches open between the surveyed stretches.
const sidewalkRuns=[
 [3.65,516,544],[3.65,566,606],[3.65,612,679],[3.65,689,744],
 [3.65,752,867],[3.65,894,937],
 [-3.65,506,668],[-3.65,691,746],[-3.65,752,866],
 [3.65,959,985],[3.65,1055,1094],[3.65,1120,1161],[3.65,1173,1208],
 [3.65,1234,1259],[3.65,1319,1345],[3.65,1375,1404],[3.65,1420,1458],
 [3.65,1468,1479],[3.65,1631,1652],
]

function roadsideRun(line,start,end,offset){
 const points=[]
 for(let i=2;i<line.length;i+=2){
  const x=line[i-2],z=line[i-1],dx=line[i]-x,dz=line[i+1]-z
  const left=Math.max(start,x),right=Math.min(end,line[i])
  if(left>=right)continue
  const scale=offset/Math.hypot(dx,dz)
  for(const u of [left,right])points.push(u+dz*scale,z+(u-x)*dz/dx-dx*scale)
 }
 return points
}

const shades={
 real:{road:'#868178',curb:'#a6a196',walk:'#89877d'},
 map:{road:'#a19b8f',curb:'#b8b0a2',walk:'#adab9c'},
}

export function schoolBase(add,road){
 const [width,,line]=road
 const {road:asphalt,curb,walk}=shades.map
 for(const [offset,start,end] of sidewalkRuns)add(roadsideRun(line,start,end,offset),walk,1.22)
 add(line,curb,width+.48)
 add(line,asphalt,width)
}

export function paintSchoolSurface(c,road,junctions,real,fine){
 const [width,,line]=road
 const {road:asphalt,curb,walk}=shades[real?'real':'map']
 function stroke(points,w,color){
  const p=new Path2D()
  p.moveTo(points[0],points[1])
  for(let i=2;i<points.length;i+=2)p.lineTo(points[i],points[i+1])
  c.strokeStyle=color
  c.lineWidth=w
  c.stroke(p)
 }
 c.save()
 c.setLineDash([])
 c.lineJoin='round'
 c.lineCap='butt'
 for(const [offset,start,end] of sidewalkRuns)stroke(roadsideRun(line,start,end,offset),1.22,walk)
 stroke(line,width+.48,curb)
 stroke(line,width,asphalt)
 if(fine){
  // Retain the faint remnants of the centre marking by the school ramps.
  stroke(roadsideRun(line,582,609,0),.11,'#b9b3a354')
  c.fillStyle='#625e563a'
  for(let i=2;i<line.length;i+=2){
   const x=line[i-2],z=line[i-1],dx=line[i]-x,dz=line[i+1]-z
   const len=Math.hypot(dx,dz),angle=Math.atan2(dz,dx)
   for(let t=8;t<len-8;t+=18){
    const offset=.85*Math.sin(.56*t+i)
    const u=x+(dx*t-dz*offset)/len,v=z+(dz*t+dx*offset)/len
    if(junctions.some(n=>Math.abs(n.x-u)<7&&Math.abs(n.z-v)<7))continue
    c.beginPath()
    c.ellipse(u,v,.42+Math.abs(offset)*.45,.15,angle,0,2*Math.PI)
    c.fill()
   }
  }
 }
 c.restore()
}

// Keep the grass verge between No. 103 and the road, as seen in the survey.
export function setBackSchoolHouse(buildings){
 const house=buildings[13135]
 if(house?.[4]!=='Школьная улица 103'||house[5].join()!=='1706,-2359,1714,-2354,1709,-2347,1701,-2352,1706,-2359')return
 house[5]=house[5].map((coord,i)=>coord+(i%2===0?1.2:-1.7))
}
