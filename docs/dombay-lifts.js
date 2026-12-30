import * as T from './three.module.min.js'
import {resortLifts,resortWater} from './resort-data.js?v=4'

const {hypot,atan2,cos,sin,min,max,abs,PI}=Math
const levels=[1590,2277,3008,3200]
const smooth=t=>t*t*(3-2*t)
const clamp=t=>min(1,max(0,t))

// The two terminals at each transfer are separate buildings on the OSM axes.
export function dombayLines(){
 return ['D1','D2','D3'].map((id,i)=>{
  const [,kind,points]=resortLifts.find(([name])=>name.split(' ')[0]===id)
  const [x,z]=points[0],[u,v]=points.at(-1)
  const length=hypot(u-x,v-z),angle=atan2(v-z,u-x)
  const line={id,i,kind,length,angle,x,z,dx:cos(angle),dz:sin(angle),capacity:[8,6,4][i]}
  line.ends=[0,1].map(end=>({
   x:end?u:x,z:end?v:z,level:levels[i+end],line,end,
   direction:end?-1:1,angle:angle+end*PI
  }))
  return line
 })
}

// The original chairlifts and the reversible cable car use their own
// stations, rather than the gates of the three newer lines.
export function allDombayLines(height){
 const lines=dombayLines()
 for(const [id,title,capacity,speed,color] of [
  ['B1','Маятниковая',24,5,'#b74031'],
  ['A1','Кресельная · 1-я очередь',2,1.6,'#cf9533'],
  ['A3','Кресельная · 3-я очередь',2,1.6,'#cf9533']
 ]){
  const [,kind,points]=resortLifts.find(([name])=>name.split(' ')[0]===id)
  const [x,z]=points[0],[u,v]=points.at(-1)
  const length=hypot(u-x,v-z),angle=atan2(v-z,u-x)
  const line={id,title,capacity,speed,color,region:'dombay',i:lines.length,kind,length,angle,x,z,dx:cos(angle),dz:sin(angle)}
  line.ends=[0,1].map(end=>{
   const a=end?u:x,b=end?v:z
   return {x:a,z:b,level:Math.round(height(a,b)+880),line,end,direction:end?-1:1,angle:angle+end*PI}
  })
  lines.push(line)
 }
 const a=lines[4].ends[1],b=lines[5].ends[0]
 a.next=b;b.next=a
 return lines
}

export function offset(origin,along,side){
 const c=cos(origin.angle),s=sin(origin.angle)
 return {x:origin.x+c*along-s*side,z:origin.z+s*along+c*side}
}

// The 25 m survey has bed samples at the bends, but a ridge can cut
// across the water between them. Refine the affected reach on the same
// shared edges as the lift platforms. Distances are measured to segments.
const [,width,riverLine]=resortWater.find(([name])=>name==='Домбай-Ульген')
const channel=riverLine.filter(([x,z])=>x> -87580&&x< -87430&&z>67850&&z<68130)
const bankWidth=width/2
function bedDistance(x,z){
 if(abs(x+87502)>=120||abs(z-68002)>=180)return Infinity
 let distance=Infinity
 for(let i=1;i<channel.length;i++){
  const [a,b]=channel[i-1],[u,v]=channel[i],dx=u-a,dz=v-b
  const t=clamp(((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz))
  distance=min(distance,hypot(x-a-t*dx,z-b-t*dz))
 }
 return distance
}

// Split long edges near the terminals and the channel before the height
// lookup is built. Neighbours share each midpoint to keep the mesh closed.
export function refineDombay(geometry){
 const stations=resortLifts.flatMap(([,,points])=>[points[0],points.at(-1)].map(([x,z])=>({x,z})))
 const pos=Array.from(geometry.attributes.position.array)
 const colors=Array.from(geometry.attributes.color.array)
 const source=geometry.index.array
 const edges=new Map()
 const key=(a,b)=>min(a,b)*4294967296+max(a,b)
 // Only faces inside the graded areas can split. Keep the rest aside, so
 // the large terrain index is not copied again in every round.
 const inside=[]
 for(let v=0;v<pos.length/3;v++){
  const x=pos[3*v],z=pos[3*v+2]
  inside.push(abs(x+85800)<=3800&&abs(z-67650)<=1250||stations.some(s=>abs(x-s.x)<780&&abs(z-s.z)<780))
 }
 let triangles=[],kept=0
 const rest=new Uint32Array(source.length)
 for(let i=0;i<source.length;i+=3){
  const a=source[i],b=source[i+1],c=source[i+2]
  if(inside[a]||inside[b]||inside[c])triangles.push(a,b,c)
  else{rest[kept++]=a;rest[kept++]=b;rest[kept++]=c}
 }
 for(let round=0;round<8;round++){
  edges.clear()
  for(let i=0;i<triangles.length;i+=3){
   const a=triangles[i],b=triangles[i+1],c=triangles[i+2]
   const x=(pos[3*a]+pos[3*b]+pos[3*c])/3,z=(pos[3*a+2]+pos[3*b+2]+pos[3*c+2])/3
   if((abs(x+85800)>3400||abs(z-67650)>850)&&!stations.some(a=>abs(x-a.x)<380&&abs(z-a.z)<380))continue
   const width=max(hypot(pos[3*a]-x,pos[3*a+2]-z),hypot(pos[3*b]-x,pos[3*b+2]-z),hypot(pos[3*c]-x,pos[3*c+2]-z))
   const river=width>6.5&&bedDistance(x,z)<width+.5
   if(!river&&(width<5||!stations.some(s=>hypot(x-s.x,z-s.z)<width+95)))continue
   for(const [u,v] of [[a,b],[b,c],[c,a]]){
    const k=key(u,v)
    if(edges.has(k))continue
    edges.set(k,pos.length/3)
    for(let j=0;j<3;j++){
     pos.push((pos[3*u+j]+pos[3*v+j])/2)
     colors.push((colors[3*u+j]+colors[3*v+j])/2)
    }
   }
  }
  if(!edges.size)break
  const next=[]
  for(let i=0;i<triangles.length;i+=3){
   let a=triangles[i],b=triangles[i+1],c=triangles[i+2]
   let ab=edges.get(key(a,b)),bc=edges.get(key(b,c)),ca=edges.get(key(c,a))
   if(!ab&&!bc&&!ca){next.push(a,b,c);continue}
   if(ab&&bc&&ca){
    next.push(a,ab,ca,b,bc,ab,c,ca,bc,ab,bc,ca)
    continue
   }
   // Rotate the face until its first edge is split and its last is intact.
   while(!ab||ca){[a,b,c]=[b,c,a];[ab,bc,ca]=[bc,ca,ab]}
   if(bc)next.push(a,ab,c,ab,bc,c,ab,b,bc)
   else next.push(a,ab,c,ab,b,c)
  }
  triangles=next
 }
 geometry.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 geometry.deleteAttribute('normal')
 const index=new Uint32Array(kept+triangles.length)
 index.set(rest.subarray(0,kept));index.set(triangles,kept)
 geometry.setIndex(new T.BufferAttribute(index,1))
}

// Match the station survey locally, fading back to the existing DEM on the
// surrounding slopes. Both the renderer and the ground queries use this buffer.
export function gradeDombay(terrain){
 const ends=dombayLines().flatMap(line=>line.ends)
 const stations=ends.map(({x,z,level})=>({x,z,delta:level-880-terrain.surface(x,z,true)}))
 const p=terrain.geometry.attributes.position
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),z=p.getZ(i)
  if(x< -88500||x> -82700||abs(z-67650)>850)continue
  const distance=bedDistance(x,z)
  if(distance<16){
   // This reach has a constant surveyed water level. Keep the bed below
   // the ribbon and blend the banks back into the original valley sides.
   const level=channel[0][2]-880
   const bank=level-.35+max(0,distance-bankWidth)*1.2
   const blend=smooth(clamp((distance-4)/12))
   const y=p.getY(i)
   p.setY(i,T.MathUtils.lerp(min(y,bank),y,blend))
  }
  let sum=0,weights=0
  for(const s of stations){
   const d=hypot(x-s.x,z-s.z)
   if(d>=700)continue
   const w=(1-smooth(clamp((d-60)/640)))/max(5,d)**2
   sum+=w*s.delta
   weights+=w
  }
  // Keep the existing access road at the valley station on its surveyed bed.
  const fade=smooth(clamp((x+87860)/24))
  const factor=1-fade*(1-smooth(clamp((x+87500)/350)))
  if(!weights)continue
  let y=p.getY(i)+factor*sum/max(weights,1/700**2)
  for(const a of ends){
   const d=hypot(x-a.x,z-a.z)
   const radius=a.level===1590?10:35
   if(d>radius+48)continue
   const t=smooth(clamp((d-radius)/48))
   y=(a.level-880)*(1-t)+y*t
  }
  p.setY(i,y)
 }
 // Fit each additional terminal to its local terrain. Some of the old
 // stations are cut into steep slopes, with a ten-metre rise across a gate.
 const extra=resortLifts.filter(([name])=>!name.startsWith('D')).flatMap(([,,points])=>[points[0],points.at(-1)])
 for(const [x,z] of extra){
  const y=terrain.surface(x,z,true)
  for(let i=0;i<p.count;i++){
   const dx=x-p.getX(i),dz=z-p.getZ(i)
   if(abs(dx)>45||abs(dz)>45)continue
   const w=smooth(clamp((hypot(dx,dz)-17)/28))
   p.setY(i,y*(1-w)+p.getY(i)*w)
  }
 }
 terrain.geometry.computeVertexNormals()
}

export function liftNetwork(height,lines=dombayLines()){
 const ends=lines.flatMap(line=>line.ends)
 for(const station of ends){
  const {line,end,x,z}=station
  station.y=station.level-880+.24
  station.entry={...offset(station,-5,5.6),yaw:-PI/2-station.angle-.4}
  station.gate=offset(station,0,4)
  if(!line.region){
   const next=ends[line.i*2+end+(end?1:-1)]
   if(next&&!next.line.region)station.next=next
  }
 }
 const walks=[]
 for(const a of ends){
  if(!a.end||!a.next)continue
  const b=a.next,dx=b.entry.x-a.entry.x,dz=b.entry.z-a.entry.z
  const length=hypot(dx,dz),count=Math.ceil(length/3)
  const path={...a.entry,angle:atan2(dz,dx),length,heights:[]}
  for(let i=0;i<=count;i++){
   const t=i/count
   const y=height(path.x+dx*t,path.z+dz*t)
   const blend=smooth(clamp(min(t,1-t)*length/12))
   path.heights.push((a.y*(1-t)+b.y*t)*(1-blend)+(y+.23)*blend)
  }
  walks.push(path)
 }
 function platform(x,z){
  for(const a of ends){
   const dx=x-a.x,dz=z-a.z
   if(abs(dx)>15||abs(dz)>15)continue
   const u=dx*cos(a.angle)+dz*sin(a.angle),v=dz*cos(a.angle)-dx*sin(a.angle)
   if(u>=-10&&u<=8&&abs(v)<=11.65)return a.y
  }
  for(const path of walks){
   const dx=x-path.x,dz=z-path.z,c=cos(path.angle),s=sin(path.angle)
   const u=dx*c+dz*s
   if(u<0||u>path.length||abs(dz*c-dx*s)>1.55)continue
   const i=u/path.length*(path.heights.length-1),k=min(Math.floor(i),path.heights.length-2)
   return path.heights[k]+(path.heights[k+1]-path.heights[k])*(i-k)
  }
 }
 for(const line of lines){
  const {length,ends:[bottom,top]}=line
  const count=Math.ceil((length-24)/85)
  line.poles=[{s:0,y:bottom.y+5.6}]
  for(let i=0;i<=count;i++){
   const s=12+(length-24)*i/count
   const {x,z}=offset(line,s,0)
   line.poles.push({s,y:height(x,z)+10})
  }
  line.poles.push({s:length,y:top.y+5.6})
  // Raise the adjacent supports together wherever a ridge crosses a span.
  for(let i=1;i<line.poles.length;i++){
   const a=line.poles[i-1],b=line.poles[i]
   let lift=0
   const steps=Math.ceil((b.s-a.s)/3)
   for(let k=1;k<steps;k++){
    const t=k/steps,s=a.s+(b.s-a.s)*t
    for(const side of [-2.65,2.65]){
     const {x,z}=offset(line,s,side)
     const ground=platform(x,z)??height(x,z)
     const clearance=5.5+smooth(clamp((min(s,length-s)-7)/14))*3
     lift=max(lift,ground+clearance-a.y*(1-t)-b.y*t+4*t*(1-t)*min(1.2,(b.s-a.s)/90))
    }
   }
   if(i>1)a.y+=lift
   if(i<line.poles.length-1)b.y+=lift
  }
 }
 function near(x,z,limit){
  let nearest
  for(const a of ends){
   const d=hypot(x-a.x,z-a.z)
   if(d<=limit){limit=d;nearest=a}
  }
  return nearest
 }
 return {lines,ends,walks,platform,near}
}

export function cablePoint(line,s,side){
 const {poles}=line
 let i=1
 while(i<poles.length-1&&poles[i].s<s)i++
 const a=poles[i-1],b=poles[i],t=(s-a.s)/(b.s-a.s)
 const y=a.y+(b.y-a.y)*t-4*t*(1-t)*min(1.2,(b.s-a.s)/90)
 return {...offset(line,s,side*2.65),y}
}

export function liftTrip(station,distance=0){
 const {line,direction}=station
 let travelled=distance
 return {
  station,arrival:line.ends[1-station.end],
  get distance(){return travelled},
  get lineRemaining(){return line.length-travelled},
  get done(){return travelled===line.length},
  get position(){return cablePoint(line,direction===1?travelled:line.length-travelled,direction)},
  advance(dt,rate){
   const gap=min(travelled,line.length-travelled)
   const speed=1.4+((line.speed??[5,4.8,1.6][line.i])-1.4)*smooth(clamp(gap/16))
   travelled=min(line.length,travelled+max(0,dt)*rate*speed)
  }
 }
}
