import * as T from './three.module.min.js'
import {loadTourists,hikerModel} from './characters.js?v=21323'
import {traveller} from './travellers.js?v=2129'
import {gathering} from './seasonal-details.js?v=21323'
import {offset} from './dombay-lifts.js?v=21200'
import {roadAt} from './jily.js?v=37'
import {resortLakes,resortHouses,resortTrees} from './resort-data.js?v=4'
import {resortRivers,resortOutline} from './resort-roads.js?v=5'
import {carriageway} from './crosswalks.js?v=2125'
import {groundWalls} from './ground-walls.js?v=216'

const timber='#71452d',metal='#363d46',warm='#fff4c5'
const {hypot,cos,sin,PI}=Math
const valleys=[[-115649,37454],[-87867,67643],[-78455,51432],[-123580,39536],[-124484,38737]]

function terrace(art,station){
 const {x,z,angle,y,line,end}=station
 const f=art.place(x,y,z,angle)
 art.level('public',1250)
 const upper=end&&line.id!=='D1'
 for(const side of [-1,1]){
  const v=side*9.85
  f.box(-1,-.16,v,18,.32,3.7,timber)
  for(let k=-9;k<8;k++){
   f.box(k+.5,-.014,v,.97,.035,3.68,k%2?'#caa481':'#b69d79')
   if(k%3===0)f.box(k,.54,side*11.63,.1,1.08,.1,metal)
  }
  f.box(-1,1.08,side*11.63,18,.09,.12,timber)
  f.box(-1,.54,side*11.63,18,.07,.07,metal)
  for(const u of [-8,6]){
   f.cyl(u,1.65,side*11.44,.12,3.3,metal)
   f.cyl(u,3.28,side*11.44,.4,.35,warm,2)
   f.cyl(u,3.47,side*11.44,.48,.09,metal)
  }
  if(!upper){
   for(let i=0;i<6;i++){
    const u=-5+i*.48
    f.box(u,.94,side*10.85,.14,1.84,.08,['#d13129','#f0c450','#42929d'][i%3],0,0,0,side*.22)
   }
   f.box(-3.8,.6,side*10.91,3,.13,.4,timber)
  }
 }
 if(upper){
  for(const u of [-5,3]){
   const bench=f.frame(u,0,-10.4)
   bench.box(0,.46,0,2.2,.09,.54,timber)
   bench.box(0,.74,.25,2.2,.42,.07,timber)
   for(const side of [-1,1])bench.box(side*.84,.23,0,.08,.46,.48,metal)
  }
 }
 if(!line.region&&end&&line.id!=='D3'){
  // Terrace service windows and tables on the first and second landings.
  const shop=f.frame(-5,0,-6.25,PI)
  shop.box(0,1.45,0,5.8,2.9,2.4,timber)
  shop.box(0,1.62,1.23,4.9,1.34,.12,'#47585f',0,0,2)
  shop.box(0,.98,1.4,5.26,.15,.62,'#bea279')
  shop.sign(0,2.65,1.31,4.65,.53,line.id==='D1'?'ШАШЛЫК · ЧАЙ':'КАФЕ · МЕЧТА',warm,'#833e2c')
  for(const u of [1,5]){
   f.cyl(u,.39,-6.65,.12,.78,metal)
   f.cyl(u,.79,-6.65,1.3,.1,timber)
   for(const side of [-1,1])f.box(u+side*.9,.42,-6.65,.44,.84,.45,'#936538')
  }
 }
}

// One small cutout shared by the fixed forest and the moving slope layer.
// Reserve an opaque corner for the trunk and leave gaps between shoots.
let needles
function firNeedles(){
 if(needles)return needles
 const w=256,h=128,data=new Uint8Array(w*h*4)
 function stroke(x,y,u,v,r,tone){
  const dx=u-x,dy=v-y,steps=Math.ceil(hypot(dx,dy))
  for(let i=0;i<=steps;i++){
   const t=i/steps,a=x+dx*t,b=y+dy*t
   const radius=r*(1-.52*t)
   for(let j=Math.max(0,Math.floor(b-radius));j<=Math.min(h-1,b+radius);j++){
    for(let k=Math.max(0,Math.floor(a-radius));k<=Math.min(w-1,a+radius);k++){
     if((k-a)**2+(j-b)**2>radius**2)continue
     const p=(j*w+k)*4
     data[p]=data[p+1]=data[p+2]=tone
     data[p+3]=255
    }
   }
  }
 }
 for(let i=0;i<16;i++)for(const side of [-1,1]){
  const t=(i+.5)/16,x=16+192*t,y=64+5*sin(t*PI)
  const length=(1-.67*t)*(53+9*cos(i*2.13+side))
  const dx=length*(.78+.28*sin(i*2.84+side)),dy=side*length
  stroke(x,y,x+dx,y+dy,3,146)
  for(let j=0;j<14;j++){
   const f=j/14,u=x+dx*f,v=y+dy*f
   const reach=(8+4*sin(i+j*1.91))*(1-.38*f)
   const lift=(j%2?1:-1)*side*reach
   stroke(u,v,u+reach*1.22,v+lift,3.2,178+Math.round(48*f+22*cos(j+i)))
  }
 }
 stroke(13,64,122,69,3,132)
 stroke(122,69,246,64,2,163)
 for(let i=0;i<22;i++){
  const x=20+10*i,y=64+5*sin((x-16)*PI/192)
  const side=i%2?1:-1
  stroke(x,y,x+14,y+side*12,3,183+3*i)
 }
 // The trunk samples only the opaque corner. Uneven vertical ridges
 // continue across its rings instead of stretching the needle mask.
 for(let y=0;y<16;y++)for(let x=0;x<16;x++){
  const k=4*(y*w+x)
  const tone=206+29*sin(x*2.7+.3*cos(y))+17*cos(x*.8+y*.34)
  data[k]=data[k+1]=data[k+2]=tone
  data[k+3]=255
 }
 // Avoid dark fringes when transparent pixels mix into distant mip levels.
 for(let i=0;i<data.length;i+=4)if(!data[i+3])data[i]=data[i+1]=data[i+2]=186
 needles=new T.DataTexture(data,w,h)
 needles.generateMipmaps=true
 needles.minFilter=T.LinearMipmapLinearFilter
 needles.magFilter=T.LinearFilter
 needles.needsUpdate=true
 return needles
}

export function hillsideFirMaterial(){
 const material=new T.MeshLambertMaterial({vertexColors:true,map:firNeedles(),side:T.DoubleSide,alphaTest:.27})
 material.userData.crown=true
 material.onBeforeCompile=shader=>{
  // Asymmetry is stable at a given tree position, including after a
  // change of season. Keep the stem and each shoot's attachment fixed.
  shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   #ifdef USE_INSTANCING
    vec2 site=instanceMatrix[3].xz;
    vec2 sway=fract(site*vec2(.253,.347)+site.yx*.113)-.5;
    float reach=smoothstep(.025,.18,length(position.xz));
    transformed.y+=.37*dot(position.xz,sway)*reach;
    transformed.xz+=sway*.035*reach;
   #endif
  `)
  shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_begin>',`
   #include <normal_fragment_begin>
   if(vMapUv.x>.0625){
    // The two sides of a thin spray should share a crown highlight.
    vec3 skyward=mat3(viewMatrix)*vec3(0.,1.,0.);
    normal=normalize(normal*faceDirection+skyward*.56);
   }
  `)
 }
 return material
}

// The stem, laterals and hanging sprays share one mesh. Each tier has
// a leading branch and three smaller sprays rooted along its length.
export function hillsideFir(){
 const points=[],colours=[],indices=[],uv=[]
 function point(x,y,z,tint,u,v){
  const index=points.length/3
  points.push(x,y,z)
  tint.toArray(colours,colours.length)
  uv.push(u,v)
  return index
 }
 const sides=6
 const rings=[[-.08,.023,'#47382b'],[.22,.013,'#69503a'],[.96,.004,'#816647']]
 // The broad, uneven root collar narrows before the first live branches.
 for(const [ring,[y,r,tint]] of rings.entries()){
  const bark=new T.Color(tint)
  for(let i=0;i<sides;i++){
   const angle=i*2*PI/sides
   const radius=r*(1+.14*sin(i*3.6+ring))
   point(radius*cos(angle),y,radius*sin(angle),bark,(2+i*2)/256,(2+ring*5)/128)
   if(!ring)continue
   const a=(ring-1)*sides+i,b=(ring-1)*sides+(i+1)%sides
   indices.push(a,a+sides,b,b,a+sides,b+sides)
  }
 }
 const count=26
 for(let i=0;i<count;i++){
  const t=i/(count-1),angle=i*2.4+.24*sin(i*1.7)
  const y=.30+.62*t+.023*sin(i*3.7)*(1-t)
  const reach=(.23-.176*t)*(1+.17*cos(i*2.1))
  const drop=(.075+.025*sin(i*2.3))*(1-.55*t)
  for(const side of [0,-1,1,2]){
   const hanging=side===2
   const along=side===0?0:hanging?.49:.24+.09*sin(i*1.4+side)
   const rootX=along*reach*cos(angle),rootZ=along*reach*sin(angle)
   const root=y-along*drop
   const a=angle+(hanging?.18:side*(.95+.26*sin(i*1.9+side)))
   const length=reach*(hanging?.49:side===0?1:.62+.14*cos(i*2.8+side))
   const width=length*(hanging?.48:.45)
   const tip=root-drop*(hanging?.87:side===0?1:.45+.31*sin(i+side))
   const pitch=hanging?1.38:.45*sin(i*2.37+side)
   const dx=cos(a),dz=sin(a)
   const sx=-dz*width*cos(pitch),sz=dx*width*cos(pitch),sy=width*sin(pitch)
   const light=.83+.29*t+.15*sin(i*1.62+side)
   const branch=new T.Color(hanging?'#315241':'#4a7853').multiplyScalar(light)
   const inner=branch.clone().multiplyScalar(.7)
   const k=points.length/3
   for(const sign of [-1,1]){
    const v=(sign+1)*.5
    point(rootX+sign*sx,root+sign*sy,rootZ+sign*sz,inner,.05,v)
    point(rootX+dx*length+sign*sx*.74,tip+sign*sy*.74,rootZ+dz*length+sign*sz*.74,branch,1,v)
   }
   indices.push(k,k+2,k+1,k+1,k+2,k+3)
  }
 }
 // A short upward spray closes the top of the leader.
 const tip=new T.Color('#61865c')
 for(const a of [0,PI/2]){
  const k=points.length/3
  for(const side of [-1,1]){
   const x=.031*side*cos(a),z=.031*side*sin(a)
   point(x,.88,z,tip,.05,(side+1)*.5)
   point(x*.56,1,z*.56,tip,1,(side+1)*.5)
  }
  indices.push(k,k+2,k+1,k+1,k+2,k+3)
 }
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(points,3))
 geometry.setAttribute('color',new T.Float32BufferAttribute(colours,3))
 geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geometry.setIndex(indices)
 geometry.computeVertexNormals()
 return geometry
}

// Keep the vegetation on the banks and lower slopes. The ridges above
// the tree line get exposed stone, with the same height lookup as the terrain.
function hillside(art,height,x,z,radius,count,rocks,reserveTree){
 art.level(rocks?'land':'trees',2400)
 for(let n=0;n<count;n++){
  const a=n*2.39996,r=radius*Math.sqrt((n+.5)/count)
  const u=x+cos(a)*r,v=z+sin(a)*r
  const y=height(u,v)
  if(!Number.isFinite(y)||roadAt(u,v,12,true)||resortPlantBlocked(u,v)||(!rocks&&y>1230))continue
  const f=art.place(u,y,v,a)
  const size=.7+.32*sin(n*13.24)
  if(rocks){
   f.part('stone',0,0,0,size*4,size*2.4,size*3,n%3?'#737476':'#86847f')
   continue
  }
  if(r<110)continue
  // Clumps form on the gentler, sheltered parts of the slope. The
  // isolated trees on open ground keep the existing surveyed spacing.
  const slope=hypot(height(u+2,v)-height(u-2,v),height(u,v+2)-height(u,v-2))/4
  if(!Number.isFinite(slope)||slope>1.15)continue
  const shelter=sin(u*.032+cos(v*.021))+cos(v*.042-u*.016)
  const cluster=slope<.66&&shelter>-.2?2+Math.floor(3*(.5+.5*sin(n*4.2))):0
  for(let i=0;i<=cluster;i++){
   const turn=a+2.4*i,dist=i?5.6+2.4*i:0
   const px=u+cos(turn)*dist,pz=v+sin(turn)*dist
   if(i&&(roadAt(px,pz,12,true)||resortPlantBlocked(px,pz)))continue
   const level=i?height(px,pz):y
   if(!Number.isFinite(level)||level>1230||Math.abs(level-y)>dist*.62)continue
   if(!reserveTree(px,pz))continue
   const h=(7+size*9)*(i?.68+.19*sin(n+turn):1),spread=.86+.21*sin(n*3.46+i)
   const tree=i?art.place(px,level,pz,turn):f
   tree.part('hillsideFir',0,0,0,h*spread,h,h*(1.9-spread),(n+i)%3?'#ebf3ef':'#d9e2dc',0,0,0,.04*sin(n+i))
  }
 }
}

// Both the permanent forest and the camera-relative vegetation must
// stay out of the water. Share one index, including a two-metre bank.
const outlines=resortHouses.map(house=>{
 const outline=resortOutline(house)
 return [...outline,outline[0],outline[1]]
})
const buildings=groundWalls([],outlines,undefined,3).footprint
const lake=groundWalls([],resortLakes.map(([, ,ring])=>[...ring.flat(),...ring[0]]),undefined,5).footprint
const river=carriageway({r:resortRivers.map(([name,width,axis])=>[width,name,axis])},2)
export const resortPlantBlocked=(x,z)=>buildings(x,z)||lake(x,z)||river(x,z)

export function resortLife(art,road,height,stations){
 art.geometry('hillsideFir',hillsideFir(),hillsideFirMaterial())
 for(const station of stations){
  terrace(art,station)
  if(station.level>2200)hillside(art,height,station.x,station.z,180,85,true)
 }
 // A crown cannot share a trunk position with a mapped tree or another
 // generated tree. Use a local grid so dense stands stay inexpensive.
 const trees=new Map()
 function treeNearby(x,z){
  const i=Math.floor(x/5),j=Math.floor(z/5)
  for(let u=i-1;u<=i+1;u++)for(let v=j-1;v<=j+1;v++){
   const close=trees.get(u*65536+v)
   if(close?.some(([a,b])=>hypot(x-a,z-b)<5))return true
  }
  return false
 }
 function reserveTree(x,z){
  if(treeNearby(x,z))return false
  const key=Math.floor(x/5)*65536+Math.floor(z/5)
  if(!trees.has(key))trees.set(key,[])
  trees.get(key).push([x,z])
  return true
 }
 for(const [x,z] of resortTrees)if(!resortPlantBlocked(x,z))reserveTree(x,z)
 const groves=[]
 for(const [x,z] of valleys){
  hillside(art,height,x,z,560,390,false,reserveTree)
  // Scatter continuous stands beyond the isolated specimen trees. The
  // normal canopy renderer handles their detail, shadows and winter LOD.
  for(let i=-44;i<=44;i++)for(let j=-44;j<=44;j++){
   const seed=Math.imul(i,7717)^Math.imul(j,491)
   const u=x+18*i+7*sin(seed*2.31),v=z+18*j+7*cos(seed*1.91)
   const r=hypot(u-x,v-z)
   if(r<125||r>780||resortPlantBlocked(u,v)||roadAt(u,v,14,true))continue
   const y=height(u,v)
   if(!Number.isFinite(y)||y>1210)continue
   const dx=(height(u+3,v)-height(u-3,v))/6,dz=(height(u,v+3)-height(u,v-3))/6
   const slope=hypot(dx,dz)
   if(!Number.isFinite(slope)||slope>.92)continue
   const cover=sin(u*.027+cos(v*.018))+cos(v*.043-u*.017)+.32*sin(seed)
   if(cover+.8*slope-.4*dz<.54+Math.max(0,(r-640)/160))continue
   if(stations.some(s=>{
    const {line}=s,px=u-line.x,pz=v-line.z
    const along=px*line.dx+pz*line.dz
    return hypot(u-s.x,v-s.z)<48||along>0&&along<line.length&&Math.abs(px*line.dz-pz*line.dx)<25
   }))continue
   if(reserveTree(u,v))groves.push(u,v)
  }
 }
 const group=new T.Group()
 group.name='Гости горных курортов'
 road.add(group)
 const people=[],games=new Map()
 let tourist,requested=false
 const paths=stations.map(s=>({...s,along:3,side:6.54,span:3.4}))
 paths.push({x:-115649,z:37454,y:height(-115649,37454),angle:1.34,along:0,side:6.3,span:5})
 paths.push({x:-78454,z:51569,y:height(-78454,51569),angle:0,along:0,side:3.5,span:4})
 let last=0
 function update(time,cam,enabled,day,season){
  const dt=Math.min(.1,time-last)
  last=time
  group.visible=enabled&&day>.08
  if(!group.visible)return
  let count=0,nearest=null,distance=90
  if(!requested&&typeof Image!=='undefined'&&paths.some(p=>hypot(p.x-cam.position.x,p.z-cam.position.z)<250)){
   requested=true
   loadTourists().then(list=>{
    if(!list.length)return
    tourist=list
    for(const person of people)group.remove(person.body)
    people.length=0
   })
  }
  for(const game of games.values())game.group.visible=false
  for(const path of paths){
   const d=hypot(cam.position.x-path.x,cam.position.z-path.z)
   if(d>165)continue
   if(path.line&&d<distance){nearest=path;distance=d}
   for(let i=0;i<5;i++){
    if(count>=12)break
    if(!people[count]){
     const actor=tourist?hikerModel(tourist[count%tourist.length]):traveller('walk',undefined,count)
     actor.body.scale.setScalar(.92+count%3*.045)
     group.add(actor.body)
     people.push(actor)
    }
    const person=people[count++]
    const phase=time*.24+i*1.75
    const walking=i<3
    const along=walking?path.along+sin(phase)*path.span:1.2+i*.85
    const side=i===0?-path.side:path.side+(i%2)*.52
    const p=offset(path,along,side)
    person.body.visible=true
    person.body.position.set(p.x,path.line?path.y:height(p.x,p.z),p.z)
    person.body.rotation.y=-path.angle+(walking?cos(phase)>0?-PI/2:PI/2:0)
    person.animate(dt,0,walking?time*5+i:0,0,walking?Math.abs(cos(phase))*path.span*.24*dt:0,3)
   }
  }
  for(let i=count;i<people.length;i++)people[i].body.visible=false
  if(nearest&&day>.34&&(season==='winter'||season==='summer')){
   if(!games.has(season)){
    const game=gathering(season==='winter')
    games.set(season,game)
    group.add(game.group)
   }
   const game=games.get(season)
   const p=offset(nearest,1,9.45)
   game.group.visible=true
   game.group.position.set(p.x,nearest.y+.02,p.z)
   game.group.rotation.y=-nearest.angle
   game.animate(time)
  }
 }
 return {update,treeNearby,groves}
}
