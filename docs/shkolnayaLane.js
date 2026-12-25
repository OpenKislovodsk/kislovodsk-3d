// Local surfaces for the lane leading north past Shkolnaya Street.
export const schoolLaneId=132

const sidewalks=[[2796,2833],[2846,2889],[2911,2962],[2968,3017]]
const approaches=[
 [2840,2913,-5.05,4.75,'pullIn'],
 [3052,3064,3.65,2.65,'apron'],
 [3104,3123,3.6,2.55,'apron'],
]
const palette={
 real:{road:'#837e75',curb:'#a6a092',walk:'#858278',pullIn:'#a19886',apron:'#99938a'},
 map:{road:'#a19b8f',curb:'#b8b0a2',walk:'#adab9c',pullIn:'#b5a891',apron:'#ada498'},
}

// Distances are projected northings, with positive offsets to the west.
function laneRun(line,from,to,offset=0){
 const run=[]
 for(let i=2;i<line.length;i+=2){
  const x=line[i-2],z=line[i-1],dx=line[i]-x,dz=line[i+1]-z
  const start=Math.max(from,-z),end=Math.min(to,-line[i+1])
  if(start>=end)continue
  const scale=offset/Math.hypot(dx,dz)
  for(const north of [start,end]){
   const u=x+(-north-z)*dx/dz+dz*scale,v=-north-dx*scale
   if(u!==run.at(-2)||v!==run.at(-1))run.push(u,v)
  }
 }
 return run
}

function surfaces(put,road,colors){
 const [width,,line]=road
 for(const [start,end,side,w,kind] of approaches)put(laneRun(line,start,end,side),w,colors[kind])
 for(const [start,end] of sidewalks)put(laneRun(line,start,end,3.65),1.25,colors.walk)
 put(laneRun(line,2781,3020),width+.38,colors.curb)
 put(laneRun(line,3200,3253,2.77),.2,colors.curb)
 put(line,width,colors.road)
}

export function schoolLaneBase(add,road){
 surfaces((line,width,color)=>add(line,color,width),road,palette.map)
}

export function paintSchoolLane(c,road,real,fine){
 c.save()
 c.setLineDash([])
 c.lineCap='butt'
 c.lineJoin='round'
 surfaces((line,width,color)=>{
  const path=new Path2D()
  path.moveTo(line[0],line[1])
  for(let i=2;i<line.length;i+=2)path.lineTo(line[i],line[i+1])
  c.lineWidth=width
  c.strokeStyle=color
  c.stroke(path)
 },road,palette[real?'real':'map'])
 if(fine){
  const points=laneRun(road[2],2792,3257)
  c.fillStyle='#5f5a502e'
  for(let i=2;i<points.length;i+=2){
   const x=points[i-2],z=points[i-1],dx=points[i]-x,dz=points[i+1]-z,l=Math.hypot(dx,dz)
   for(let d=9;d<l-8;d+=15){
    const t=d/l,side=.8*Math.sin(d*.9+i)
    c.beginPath()
    c.ellipse(x+dx*t-dz*side/l,z+dz*t+dx*side/l,.63,.19,Math.atan2(dz,dx)+.2,0,2*Math.PI)
    c.fill()
   }
  }
 }
 c.restore()
}

export function schoolLanePlantings(art,height){
 art.level('trees',380)
 for(const [x,z,h] of [[614.65,-2810,8.4],[630,-2862,9.8],[648,-2927,9.2]]){
  const tree=art.place(x,height(x,z),z)
  tree.cyl(0,h*.33,0,.25,h*.68,'#5e4b3d')
  tree.part('stone',-.46,h*.72,0,h*.49,h*.38,h*.45,'#3c583b')
  tree.part('stone',.67,h*.84,.21,h*.37,h*.31,h*.39,'#3f6040')
  tree.part('stone',-.34,h*.93,-.24,h*.36,h*.25,h*.36,'#4b6744')
 }
 for(const [i,[x,z,h]] of [[665,-2934,1.35],[706,-3073,2.05],[714,-3108,2.2],[724,-3146,2.65],[751,-3203,2.25]].entries()){
  const bush=art.place(x,height(x,z),z,i*.6)
  for(const [u,v] of [[-.47,.1],[.38,.18],[.1,-.38]]){
   bush.part('hedge',u,h*.51,v,h*.82,h,h*.81,i%2?'#527442':'#436737')
   if(i===0)for(const [a,b] of [[-.2,.1],[.18,-.23],[.1,.22]]){
    bush.part('orb',u+a,h*.84,v+b,.16,.12,.15,'#e5ddbe')
   }
  }
 }
 art.level('land')
}
