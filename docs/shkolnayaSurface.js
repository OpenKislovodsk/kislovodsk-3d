// Only the eastern part of Shkolnaya was compared with the street survey.
export const schoolRoadId=91
const surveyStart=947
// Leave gates and cross-street approaches open between the surveyed stretches.
const northSidewalks=[
 [959,985],[1055,1094],[1120,1161],[1173,1208],[1234,1259],
 [1319,1345],[1375,1404],[1420,1458],[1468,1479],[1631,1652],
]

export function splitSchoolLine(line){
 const end=line.findIndex((x,i)=>i%2===0&&x>surveyStart)
 const z=line[end-1]+(line[end+1]-line[end-1])*(surveyStart-line[end-2])/(line[end]-line[end-2])
 const joint=[surveyStart,z]
 return [line.slice(0,end).concat(joint),joint.concat(line.slice(end))]
}

function northSidewalk(line,start,end){
 const points=[]
 for(let i=2;i<line.length;i+=2){
  const x=line[i-2],z=line[i-1],dx=line[i]-x,dz=line[i+1]-z
  const left=Math.max(start,x),right=Math.min(end,line[i])
  if(left>=right)continue
  const scale=3.65/Math.hypot(dx,dz)
  for(const u of [left,right])points.push(u+dz*scale,z+(u-x)*dz/dx-dx*scale)
 }
 return points
}

const shades={
 real:{road:'#868178',curb:'#a6a196',walk:'#89877d'},
 map:{road:'#a19b8f',curb:'#b8b0a2',walk:'#adab9c'},
}

export function schoolBase(add,road,east){
 const [width]=road
 const {road:asphalt,curb,walk}=shades.map
 for(const [start,end] of northSidewalks)add(northSidewalk(east,start,end),walk,1.22)
 add(east,curb,width+.48)
 add(east,asphalt,width)
}

export function paintSchoolSurface(c,road,east,junctions,real,fine){
 const [width]=road
 const {road:asphalt,curb,walk}=shades[real?'real':'map']
 function stroke(line,w,color){
  const p=new Path2D()
  p.moveTo(line[0],line[1])
  for(let i=2;i<line.length;i+=2)p.lineTo(line[i],line[i+1])
  c.strokeStyle=color
  c.lineWidth=w
  c.stroke(p)
 }
 c.save()
 c.setLineDash([])
 c.lineJoin='round'
 c.lineCap='butt'
 for(const [start,end] of northSidewalks)stroke(northSidewalk(east,start,end),1.22,walk)
 stroke(east,width+.48,curb)
 stroke(east,width,asphalt)
 if(fine){
  c.fillStyle='#625e563a'
  for(let i=2;i<east.length;i+=2){
   const x=east[i-2],z=east[i-1],dx=east[i]-x,dz=east[i+1]-z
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
