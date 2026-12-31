import {lakeMaterial} from './water-surface.js?v=21323'
import {roundRibbon} from './road-bends.js?v=21320'
import * as T from './three.module.min.js'
import {relief} from './ranges.js?v=21200'
import {mountainTerrain,roadMesh} from './jilyTerrain.js?v=21323'
import {river,bridge} from './mara-terrain.js?v=21323'
import {dombayLine,dombayBridges,arkhyzLine,arkhyzBridges,resortWater,resortLakes,resortStreets,resortLifts} from './resort-data.js?v=4'
import {refineDombay,gradeDombay,allDombayLines} from './dombay-lifts.js?v=21200'
import {arkhyzLines} from './arkhyz-lifts.js?v=1'
import {resortPlaces} from './dombay-places.js?v=21320'
import {buildDombay} from './dombay-scene.js?v=21200'
import {sofiaFalls,sofiaPoint} from './sofia.js?v=21323'
import {resortActivity} from './resort-activity.js?v=21323'
import {dombayActivity} from './dombay-activity.js?v=1'
import {arkhyzActivity} from './arkhyz-activity.js?v=1'
import {resortLife} from './resort-life.js?v=21323'
import {village} from './gum.js?v=21323'

const {hypot,atan2,PI}=Math

// Cubic interpolation on the surveyed 400 m grid. The centre and the
// two one-third positions also serve as the triangle centroids.
const third=[-2/27,21/27,9/27,-1/27]
const half=[-1/16,9/16,9/16,-1/16]
const twoThirds=third.slice().reverse()
function ridgeHeight(grid,key,x,z){
 const left=Math.floor(x/400)*400,north=Math.floor(z/400)*400
 const wx=x-left<200?third:x-left>200?twoThirds:half
 const wz=z-north<200?third:z-north>200?twoThirds:half
 let height=0
 for(let row=0;row<4;row++)for(let col=0;col<4;col++){
  height+=grid.get(key(left+(col-1)*400,north+(row-1)*400))*wz[row]*wx[col]
 }
 return height
}

// For a shallow saddle the centre alone can hide a change in direction
// on either side. Compare both triangulations on the same nine samples.
function preferOtherDiagonal(grid,key,left,north,main){
 const nw=grid.get(key(left,north)),ne=grid.get(key(left+400,north))
 const sw=grid.get(key(left,north+400)),se=grid.get(key(left+400,north+400))
 let diagonal=0,cross=0
 for(let i=2;i<=4;i++)for(let j=2;j<=4;j++){
  const u=i/6,v=j/6
  const target=ridgeHeight(grid,key,left+400*u,north+400*v)
  const a=u<=v?nw*(1-v)+sw*(v-u)+se*u:nw*(1-u)+ne*(u-v)+se*v
  const b=u+v<=1?nw*(1-u-v)+ne*u+sw*v:se*(u+v-1)+ne*(1-v)+sw*(1-u)
  diagonal+=(a-target)**2
  cross+=(b-target)**2
 }
 // Avoid flipping a nearly flat cell over sub-metre differences.
 const gain=(Math.sqrt(diagonal)-Math.sqrt(cross))/3
 return main?gain>3:gain< -3
}

// The outer mountain grid has 400 m cells. Either diagonal can connect
// their four surveyed corners. Use the surrounding samples to choose the
// one that better follows a ridge or gully. Refine the largest residuals.
function alignRidges(geometry){
 const p=geometry.attributes.position,indices=geometry.index.array.slice()
 const grid=new Map(),pairs=new Map(),refinements=[]
 const key=(x,z)=>x*100000+z
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),z=p.getZ(i)
  if(x%400===0&&z%400===0)grid.set(key(x,z),p.getY(i))
 }
 // Keep the high-altitude lift corridors and the waterfall's bed intact.
 const protectedAreas=resortLifts.map(([,,line])=>{
  const [x,z]=line[0],[u,v]=line.at(-1)
  return [Math.min(x,u)-800,Math.min(z,v)-800,Math.max(x,u)+800,Math.max(z,v)+800]
 })
 const [fx,fz]=sofiaPoint
 protectedAreas.push([fx-400,fz-400,fx+400,fz+400])
 for(let i=0;i<indices.length;i+=3){
  let a=indices[i],b=indices[i+1],c=indices[i+2]
  // All mapped roads, rivers and the lake lie below this elevation.
  if(Math.min(p.getY(a),p.getY(b),p.getY(c))<1500)continue
  for(let j=0;j<3;j++){
   const x=p.getX(a),z=p.getZ(a),u=p.getX(b),v=p.getZ(b)
   if(Math.abs(x-u)===400&&Math.abs(z-v)===400&&x%400===0&&z%400===0){
    const id=key(Math.min(x,u),Math.min(z,v))
    const other=pairs.get(id)
    if(!other){pairs.set(id,{offset:i,j,a,b,c});break}
    const d=other.c,left=Math.min(x,u),north=Math.min(z,v)
    if(other.a!==b||other.b!==a||p.getX(c)+p.getX(d)!==x+u||p.getZ(c)+p.getZ(d)!==z+v)break
    if(protectedAreas.some(([l,t,r,s])=>left<=r&&left+400>=l&&north<=s&&north+400>=t))break
    const old=(p.getY(a)+p.getY(b))*.5,alternative=(p.getY(c)+p.getY(d))*.5
    const center=ridgeHeight(grid,key,left+200,north+200)
    if(!Number.isFinite(center))break
    const difference=Math.abs(old-alternative)
    // Leave the midpoint allocation unchanged. Only compare shallow cells
    // where neither possible diagonal would qualify for subdivision.
    const shallow=Math.max(Math.abs(old-center),Math.abs(alternative-center))<30
    const flip=difference>=20?Math.abs(old-center)-Math.abs(alternative-center)>10:
     difference>5&&shallow&&preferOtherDiagonal(grid,key,left,north,(x-left)===(z-north))
    if(flip){
     indices.set([c,a,d],i)
     indices.set([d,b,c],other.offset)
    }
    const h=flip?alternative:old
    const y=T.MathUtils.clamp(center,
     Math.min(p.getY(a),p.getY(b),p.getY(c),p.getY(d)),
     Math.max(p.getY(a),p.getY(b),p.getY(c),p.getY(d)))
    const error=Math.abs(y-h)
    // Compare curvature, not just height error. The diagonal is √2
    // times as long as a grid edge, and midpoint error scales with L².
    const score=error*.5
    if(score<15)break
    const mx=left+200,mz=north+200
    if(protectedAreas.some(([l,t,r,s])=>mx>=l-400&&mx<=r+400&&mz>=t-400&&mz<=s+400))break
    // After a flip the new diagonal closes both triangles.
    refinements.push({first:i+(flip?2:j),second:other.offset+(flip?2:other.j),mx,mz,
     y:T.MathUtils.clamp(y,h-48,h+48),score})
    break
   }
   ;[a,b,c]=[b,c,a]
  }
 }
 refineRidgeEdges(geometry,indices,grid,key,protectedAreas,refinements)
 refineDombay(geometry)
}

// A 400 m edge can bridge the crest of a ridge even with the best
// diagonal. Split only where both incident faces are eligible. One shared
// vertex keeps the triangles watertight, including at a change of detail.
function refineRidgeEdges(geometry,indices,grid,key,protectedAreas,refinements){
 const p=geometry.attributes.position,colors=geometry.attributes.color
 const candidates=new Map(),splits=new Map(),positions=[],tints=[]
 function split(first,second,mx,y,mz){
  const a=indices[first],b=indices[second],mid=p.count+positions.length/3
  positions.push(mx,y,mz)
  for(let k=0;k<3;k++)tints.push((colors.array[3*a+k]+colors.array[3*b+k])*.5)
  splits.set(first,mid)
  splits.set(second,mid)
 }
 for(let i=0;i<indices.length;i+=3){
  if(Math.min(p.getY(indices[i]),p.getY(indices[i+1]),p.getY(indices[i+2]))<1500)continue
  for(let j=0;j<3;j++){
   const a=indices[i+j],b=indices[i+(j+1)%3]
   const x=p.getX(a),z=p.getZ(a),u=p.getX(b),v=p.getZ(b)
   const dx=u-x,dz=v-z
   if(x%400||z%400||u%400||v%400||Math.abs(dx)+Math.abs(dz)!==400)continue
   const prev=grid.get(key(x-dx,z-dz)),next=grid.get(key(u+dx,v+dz))
   const h=(p.getY(a)+p.getY(b))*.5
   const correction=(2*h-prev-next)/16
   if(!Number.isFinite(correction)||Math.abs(correction)<15)continue
   const mx=(x+u)*.5,mz=(z+v)*.5
   if(protectedAreas.some(([l,t,r,s])=>mx>=l-400&&mx<=r+400&&mz>=t-400&&mz<=s+400))continue
   const edge=key(mx,mz),other=candidates.get(edge)
   if(!other){candidates.set(edge,{at:i+j,a,b});continue}
   if(other.a!==b||other.b!==a)continue
   // Bounded cubic midpoint, using one extra sample beyond each end.
   // Limit extrapolation near sharp changes in slope and never exceed
   // the local survey envelope.
   const limit=Math.min(48,14+.35*Math.abs(p.getY(a)-p.getY(b)))
   const y=T.MathUtils.clamp(h+T.MathUtils.clamp(correction,-limit,limit),
    Math.min(prev,next,p.getY(a),p.getY(b)),Math.max(prev,next,p.getY(a),p.getY(b)))
   if(Math.abs(y-h)<10)continue
   refinements.push({first:other.at,second:i+j,mx,mz,y,score:Math.abs(y-h)})
  }
 }
 // Allocate the shared budget before adding any vertices. Otherwise
 // shallow edges can crowd out much sharper bends across the diagonals.
 const budget=Math.floor(p.count*.02)
 if(refinements.length>budget)refinements.sort((a,b)=>b.score-a.score)
 for(const {first,second,mx,y,mz} of refinements.slice(0,budget))split(first,second,mx,y,mz)
 if(!positions.length){
  geometry.setIndex(new T.BufferAttribute(indices,1))
  return
 }
 const next=new Uint32Array(indices.length+splits.size*3)
 let offset=0
 for(let i=0;i<indices.length;i+=3){
  const ab=splits.get(i),bc=splits.get(i+1),ca=splits.get(i+2)
  if(!ab&&!bc&&!ca){
   next[offset++]=indices[i];next[offset++]=indices[i+1];next[offset++]=indices[i+2]
   continue
  }
  if(ab&&bc&&ca){
   const a=indices[i],b=indices[i+1],c=indices[i+2]
   next.set([a,ab,ca,ab,b,bc,ca,bc,c,ab,bc,ca],offset)
   offset+=12
   continue
  }
  // Rotate the triangle so that the last edge is intact.
  const start=ab&&!ca?0:bc&&!ab?1:2
  const a=indices[i+start],b=indices[i+(start+1)%3],c=indices[i+(start+2)%3]
  const first=splits.get(i+start),second=splits.get(i+(start+1)%3)
  if(second){
   // Both possible diagonals cross at the original triangle's centroid.
   // Choose the one that follows the surrounding survey more closely.
   const x=(p.getX(a)+p.getX(b)+p.getX(c))/3,z=(p.getZ(a)+p.getZ(b)+p.getZ(c))/3
   const target=ridgeHeight(grid,key,x,z)
   const old=(2*positions[3*(first-p.count)+1]+p.getY(c))/3
   const alternative=(2*positions[3*(second-p.count)+1]+p.getY(a))/3
   if(Math.abs(old-target)-Math.abs(alternative-target)>5){
    next.set([a,first,second,first,b,second,a,second,c],offset)
   }else{
    next.set([a,first,c,first,b,second,first,second,c],offset)
   }
   offset+=9
  }else{
   next.set([a,first,c,first,b,c],offset)
   offset+=6
  }
 }
 for(const [name,extra] of [['position',positions],['color',tints]]){
  const old=geometry.attributes[name].array
  const values=new Float32Array(old.length+extra.length)
  values.set(old);values.set(extra,old.length)
  geometry.setAttribute(name,new T.BufferAttribute(values,3))
 }
 geometry.setIndex(new T.BufferAttribute(next,1))
}

export function resortTerrain(bytes){
 const terrain=mountainTerrain(bytes,{x0:-136000,z0:-5200,step:1.25,right:-56000,bottom:75600,refine:alignRidges})
 // The original grid cut around Mara leaves one diagonal face short of
 // the rectangular join. Close it using its measured corner vertices.
 const g=terrain.geometry,p=g.attributes.position
 const corners=[[-56000,6800],[-56200,7000],[-56000,7200]]
 const ids=corners.map(([x,z])=>{
  for(let i=0;i<p.count;i++)if(p.getX(i)===x&&p.getZ(i)===z)return i
 })
 if(ids.every(Number.isInteger)){
  const source=g.index.array,indices=new Uint32Array(source.length+3)
  indices.set(source)
  indices.set(ids,source.length)
  g.setIndex(new T.BufferAttribute(indices,1))
 }
 gradeDombay(terrain)
 for(const [,water,outline] of resortLakes)gradeShore(g,water-880,outline)
 return terrain
}

// The DEM samples nearby hills at some shoreline vertices. Bring those
// vertices down to the mapped waterline, blending only the adjacent bank.
function gradeShore(geometry,level,outline){
 const points=geometry.getAttribute('position')
 const xs=outline.map(p=>p[0]),zs=outline.map(p=>p[1])
 const margin=24,left=Math.min(...xs)-margin,right=Math.max(...xs)+margin
 const north=Math.min(...zs)-margin,south=Math.max(...zs)+margin
 for(let i=0;i<points.count;i++){
  const x=points.getX(i),z=points.getZ(i)
  if(x<left||x>right||z<north||z>south)continue
  let inside=false,dist=Infinity
  for(let j=1;j<outline.length;j++){
   const [a,b]=outline[j-1],[u,v]=outline[j],dx=u-a,dz=v-b
   const t=T.MathUtils.clamp(((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz),0,1)
   dist=Math.min(dist,hypot(x-a-t*dx,z-b-t*dz))
   if((b>z)!==(v>z)&&x<a+dx*(z-b)/dz)inside=!inside
  }
  const blend=inside?0:T.MathUtils.smoothstep(dist,2,margin)
  const y=points.getY(i)
  points.setY(i,T.MathUtils.lerp(Math.min(level-.45,y),y,blend))
 }
 geometry.computeVertexNormals()
}

function highway(road,art,surveyed,bridges,name,signs){
 // Roadside objects are indexed by the surveyed vertices.
 const line=[],onBridge=i=>bridges.some(([a,b])=>i>=a&&i<=b)
 const smooth=roundRibbon(surveyed,6.8,{keep:onBridge,apex:line})
 const edge='#b1a589',asphalt='#54585b',white='#f1eddc'
 const strips=[[-7.7,-2.1],[-4.6,-.36],[-3.65,.14],[-3.25,.16],[-3.12,.16],[-3,.16],
  [3,.16],[3.12,.16],[3.25,.16],[3.65,.14],[4.6,-.36],[7.7,-2.1]]
 const colors=[edge,edge,edge,white,white,asphalt,asphalt,white,white,edge,edge,edge]
 for(let i=0;i<smooth.length-1;i+=250){
  const p=smooth.slice(i,i+251)
  for(const mesh of [roadMesh(p,strips,colors,undefined,false,true),roadMesh(p,[[-.065,.18],[.065,.18]],[white,white],undefined,false,true)]){
   mesh.name=name
   road.add(mesh)
  }
 }
 art.level('land',1350)
 for(const [a,b] of bridges)bridge(art,a,b,line)
 for(let i=50;i<line.length;i+=5){
  if(bridges.some(([a,b])=>i>=a-2&&i<=b+2))continue
  const [x,z,h]=line[i],[u,v]=line[i+1]??line[i-1]
  const f=art.place(x,h-880,z,atan2(v-z,u-x))
  for(const side of [-1,1]){
   f.box(0,.38,side*4.4,.14,.78,.16,'#f2eee1')
   f.box(0,.66,side*4.4,.16,.16,.17,'#494d4f')
   f.box(0,.66,side*4.4,.18,.065,.19,side===1?'#d54c3c':'#eee')
  }
 }
 for(const [i,title] of signs){
  const [x,z,h]=line[i],[u,v]=line[i+1]
  const f=art.place(x,h-880,z,atan2(v-z,u-x)).frame(0,0,6.8,PI/2)
  const w=Math.max(3.6,title.length*.34)
  for(const side of [-1,1])f.cyl(side*w*.4,1.45,0,.1,3,'#92979a')
  f.box(0,2.75,0,w,1,.14,'#ddd')
  f.sign(0,2.75,.08,w-.12,.9,title,'#fff','#2e5d86',true)
 }
}

// Each river cross section has a centre, two water edges and two bank
// toes. The constant 70 cm drop in the shared ribbon is enough on level
// ground, but can leave an open side several metres above a valley floor.
// Seat the toes independently on the surveyed bed. A flat source profile
// over a descending valley must not create a wall of suspended water.
export function resortRiver(group,terrain,name,width,line){
 const profile=[]
 function level(x,z,h){
  // Sample the same coordinates that the Float32 mesh will render.
  const bed=terrain.surface(Math.fround(x),Math.fround(z),true)
  if(!Number.isFinite(bed))return h
  // The source sometimes repeats one elevation along a descending valley.
  return 880+T.MathUtils.clamp(h-880,bed,bed+.4)
 }
 function segment(a,b,depth){
  // A valley edge can cross a segment well away from its midpoint.
  // Split at the largest local error, ignoring major survey conflicts.
  let split,largest=.1
  if(depth<4)for(const t of [.25,.5,.75]){
   const x=T.MathUtils.lerp(a[0],b[0],t),z=T.MathUtils.lerp(a[1],b[1],t)
   const h=T.MathUtils.lerp(a[2],b[2],t),y=level(x,z,h)
   const error=Math.abs(y-h)
   if(error>largest&&error<3){
    split=[x,z,y]
    largest=error
   }
  }
  if(split){
   segment(a,split,depth+1)
   segment(split,b,depth+1)
  }else profile.push(b)
 }
 // Streams meander: widen the turns well beyond those of a road.
 for(const [x,z,h] of roundRibbon(line,width,{reach:40,drift:.55})){
  const point=[x,z,level(x,z,h)]
  if(profile.length)segment(profile.at(-1),point,0)
  else profile.push(point)
 }
 river(group,name,width,profile)
 const geometry=group.children.at(-1).geometry
 const p=geometry.attributes.position
 for(let i=0;i<p.count;i+=5){
  for(const bank of [i,i+4]){
   const ground=terrain.surface(p.getX(bank),p.getZ(bank),true)
   if(Number.isFinite(ground)&&p.getY(bank)>ground-.14)p.setY(bank,ground-.14)
  }
 }
 // A 22 m segment may cross several triangles of the valley mesh. Keep
 // the outer edge buried through those transitions as well as at the ends.
 for(let i=5;i<p.count;i+=5){
  for(const b of [i,i+4]){
   const a=b-5
   const y=p.getY(a),v=p.getY(b)
   let excess=0
   for(const t of [.25,.5,.75]){
    const x=T.MathUtils.lerp(p.getX(a),p.getX(b),t)
    const z=T.MathUtils.lerp(p.getZ(a),p.getZ(b),t)
    const ground=terrain.surface(x,z,true)
    if(Number.isFinite(ground))excess=Math.max(excess,T.MathUtils.lerp(y,v,t)-ground+.14)
   }
   if(excess>0){
    p.setY(a,y-excess)
    p.setY(b,v-excess)
   }
  }
 }
 geometry.computeVertexNormals()
}

function resortLake(road,name,y,outline){
 const mesh=new T.BufferGeometry()
 mesh.setAttribute('position',new T.Float32BufferAttribute(outline.flatMap(([x,z])=>[x,y-880,z]),3))
 mesh.setIndex(T.ShapeUtils.triangulateShape(outline.map(([x,z])=>new T.Vector2(x,z)),[]).flat())
 mesh.computeVertexNormals()
 const lake=new T.Mesh(mesh,lakeMaterial())
 lake.name=name
 road.add(lake)
}

function park(art,height){
 art.identify('Тебердинский национальный парк')
 art.level('public',1500)
 const x=-78845,z=50654
 const f=art.place(x,height(x,z),z,.11)
 for(const side of [-1,1]){
  f.box(side*5,2.2,0,.57,4.7,.62,'#65492d')
  f.box(side*10,1.1,0,9,2.25,.34,'#745440')
  for(let i=0;i<9;i++)f.box(side*(6+i),1.15,0,.2,2.38,.48,'#c0a27a')
 }
 f.box(0,4.39,0,11.1,1.45,.5,'#564539')
 f.sign(0,4.39,.26,10.45,1.12,'ТЕБЕРДИНСКИЙ НАЦИОНАЛЬНЫЙ ПАРК','#eee6c4','#3e5845')
 f.sign(0,4.39,-.26,10.45,1.12,'ТЕБЕРДИНСКИЙ НАЦИОНАЛЬНЫЙ ПАРК','#eee6c4','#3e5845')
 for(const side of [-1,1])f.box(0,5.27,side*.67,12,.25,1.48,'#315541',0,0,0,side*.32)
 art.identify(null)
}

export function buildResorts(scene,art,terrain,height,hasMara=true){
 // The higher-resolution Mara survey owns this shared rectangle.
 const material=relief(scene,hasMara?[[-70000,7000,-56000,18000]]:[])
 const land=new T.Mesh(terrain.geometry,material),road=new T.Group()
 land.name='Теберда · Домбай · Архыз'
 scene.add(land,road)
 for(const [name,width,line] of resortWater)resortRiver(road,terrain,name,width,line)
 for(const [name,y,outline] of resortLakes)resortLake(road,name,y,outline)
 for(const [name,width,line] of resortStreets){
  const w=width/2
  const mesh=roadMesh(roundRibbon(line,width),[[-w-.55,-.33],[-w,.12],[w,.12],[w+.55,-.33]],['#999482','#59595a','#59595a','#999482'],undefined,false,true)
  mesh.name=name
  road.add(mesh)
 }
 highway(road,art,dombayLine,dombayBridges,'А-155 · Дорога на Домбай',[
  [1140,'НОВАЯ ТЕБЕРДА'],[1550,'НИЖНЯЯ ТЕБЕРДА'],[3040,'ВЕРХНЯЯ ТЕБЕРДА'],[3940,'ТЕБЕРДА'],
  [4263,'НАЦИОНАЛЬНЫЙ ПАРК →'],[6300,'ДОМБАЙ']])
 highway(road,art,arkhyzLine,arkhyzBridges,'Дорога на Архыз',[
  [1541,'ЗЕЛЕНЧУКСКАЯ →'],[2902,'КАРДОНИКСКАЯ'],[3978,'ЗЕЛЕНЧУКСКАЯ'],[6284,'НИЖНИЙ АРХЫЗ'],
  [8715,'АРХЫЗ'],[9760,'РОМАНТИК'],[9910,'ЛУННАЯ ПОЛЯНА']])
 const dombay=buildDombay(art,road,height,allDombayLines(height))
 const arkhyz=buildDombay(art,road,height,arkhyzLines(height))
 const network=(x)=>x< -100000?arkhyz:dombay
 const lifts={
  ends:[...dombay.ends,...arkhyz.ends],
  near:(x,z,limit)=>network(x).near(x,z,limit),
  platform:(x,z)=>network(x).platform(x,z),
  update:(t,ride,external,x)=>network(x).update(t,ride,external)
 }
 village(art,height,resortPlaces(art,height,lifts.ends))
 park(art,height)
 const life=resortLife(art,road,height,lifts.ends)
 const activity=resortActivity(road,height,[
  ...dombayActivity(height),...arkhyzActivity(height)
 ])
 const falls=sofiaFalls(road,height)
 return {land,road,activity,groves:life.groves,treeNearby:life.treeNearby,update(time,cam,enabled,day,season){
  life.update(time,cam,enabled,day,season)
  falls(time,cam,season,day)
 },lifts,lakes:resortLakes.map(([, ,ring])=>ring.flat())}
}
