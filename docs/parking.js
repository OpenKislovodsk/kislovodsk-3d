import {excludedBays} from './conflicts.js?v=9'
import * as T from './three.module.min.js'
import {meetsVehicle,carTop,vehicleContact} from './walkTraffic.js?v=21323'
import {yardAssets} from './yard-assets.js?v=3'
import {showcaseNearby,showcaseRadius} from './bus-yard.js?v=21310'

// A small, always-available car for distant spaces and during GLB streaming.
function silhouette(){
 const p=[],c=[],index=[],paint=new T.Color()
 const cross=[[-2.18,.66,.76],[-1.69,.87,.93],[-1.36,.9,.94],[-.97,1.42,.79],[.47,1.41,.78],[1.22,.86,.91],[1.99,.79,.88],[2.2,.59,.74]]
 function face(a,b,d,e,color){
  const i=p.length/3
  p.push(...a,...b,...d,...e)
  paint.setHex(color)
  for(let j=0;j<4;j++)c.push(paint.r,paint.g,paint.b)
  index.push(i,i+1,i+2,i,i+2,i+3)
 }
 for(let i=1;i<cross.length;i++){
  const [z,h,w]=cross[i-1],[v,t,u]=cross[i]
  face([-w,h,z],[w,h,z],[u,t,v],[-u,t,v],i===3||i===5?0x363e47:0xeeeeee)
  for(const s of [-1,1]){
   const a=Math.min(.85,h),b=Math.min(.85,t)
   face([s*w,h,z],[s*u,t,v],[s*.92,b,v],[s*.92,a,z],0x303945)
   face([s*.92,a,z],[s*.92,b,v],[s*.88,.22,v],[s*.88,.22,z],0xe0e0e0)
  }
 }
 for(const [z,h,w] of [cross[0],cross.at(-1)])
  face([-w,h,z],[w,h,z],[.88,.23,z],[-.88,.23,z],0xd7d7d7)
 for(const side of [-1,1])for(const hub of [-1.38,1.38]){
  const wheel=a=>[side*.939,.34+.34*Math.sin(a),hub+.34*Math.cos(a)]
  for(let j=0;j<8;j++)face([side*.939,.34,hub],wheel(j*Math.PI/4),wheel((j+1)*Math.PI/4),[side*.939,.34,hub],0x16191f)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(p,3))
 g.setAttribute('color',new T.Float32BufferAttribute(c,3))
 g.setIndex(index);g.computeVertexNormals()
 return g
}

// Sanatornaya retaining wall and shared path below Krasnye Kamni.
const showcasePavingHeight=.075
// Contact stations in metres for models with an asymmetric wheelbase or
// unequal tire height in their mesh. Bottom offsets follow each axle.
const showcaseContacts={
 'Bugatti_CHIRON_2018_705cf3261f':[-1.275,1.245,.027,0],
 'farm-tractor':[-1.48,1.16,0,.056],
 'KamAZ-54901':[-6.34,6.87,0,0],
 'Lada-Priora':[-1.242,1.25,0,0],
 'New-Holland-T7':[-3.62,4.40,.020,0],
 'Shacman-X3000':[-3.14,3.32,0,0],
 'street-sweeper':[-1.25,.66,.015,.022],
 'tow-truck':[-1.475,3.375,0,0],
 'tracked-excavator':[-3.25,-.10,0,0],
 'Volga-3110':[-1.38,1.42,0,0],
 'GAZ-24':[-1.4,1.4,0,0]
}

function showcaseSurface(b,ground,dx,dz){
 const [id,length,,width]=b.model,span=length*.32
 const [rear,front,rearBottom,frontBottom]=showcaseContacts[id]??[-span,span,0,0]
 const track=width*.39
 const sample=(along,across)=>ground(b.x+dx*along+dz*across,b.z+dz*along-dx*across)
 const leftRear=sample(rear,-track)-rearBottom,rightRear=sample(rear,track)-rearBottom
 const leftFront=sample(front,-track)-frontBottom,rightFront=sample(front,track)-frontBottom
 const back=(leftRear+rightRear)/2,fore=(leftFront+rightFront)/2
 const grade=(fore-back)/(front-rear),cross=(rightRear-leftRear+rightFront-leftFront)/(4*track)
 b.y=back-grade*rear+showcasePavingHeight+.004
 b.slope=Math.atan(grade);b.cross=cross;b.roll=Math.atan(cross*Math.cos(b.slope))
 return true
}

// Drape fixed showcase contact shadows over the same triangulated terrain
// as the asphalt. A single draw call covers all loaded vehicles.
function showcaseShadows(group,bays,ground){
 const size=32,pixels=new Uint8Array(size*size*4)
 for(let j=0;j<size;j++)for(let i=0;i<size;i++){
  const u=(i+.5)*2/size-1,v=(j+.5)*2/size-1
  const alpha=1-T.MathUtils.smoothstep(u**4+v**4,.21,.99)
  pixels.set([255,255,255,Math.round(255*alpha)],4*(j*size+i))
 }
 const texture=new T.DataTexture(pixels,size,size)
 texture.minFilter=texture.magFilter=T.LinearFilter
 texture.needsUpdate=true
 const geometry=new T.BufferGeometry(),positions=[],uv=[],faces=new Map()
 let indexCount=0
 for(const bay of bays){
  const {x,z,yaw,model:[,length,,width]}=bay
  const rows=Math.max(2,Math.ceil(length/1.4)),columns=4,stride=columns+1
  const start=positions.length/3,indices=[]
  const sin=Math.sin(yaw),cos=Math.cos(yaw)
  for(let j=0;j<=rows;j++)for(let i=0;i<=columns;i++){
   const s=i/columns,t=j/rows
   const across=(s-.5)*(width+.43),along=(t-.5)*(length+.38)
   const u=x+across*cos+along*sin,v=z-across*sin+along*cos
   positions.push(u,ground(u,v)+showcasePavingHeight+.008,v);uv.push(s,t)
   if(i<columns&&j<rows){
    const a=start+j*stride+i
    indices.push(a,a+stride,a+1,a+1,a+stride,a+stride+1)
   }
  }
  faces.set(bay,indices)
  indexCount+=indices.length
 }
 geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 const index=new T.BufferAttribute(new Uint16Array(indexCount),1).setUsage(T.DynamicDrawUsage)
 geometry.setIndex(index)
 const material=new T.MeshBasicMaterial({
  map:texture,color:0x161a20,transparent:true,opacity:.52,depthWrite:false,
  polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2
 })
 const mesh=new T.Mesh(geometry,material)
 mesh.name='Автоколонна · контактные тени'
 mesh.frustumCulled=false;mesh.visible=false;mesh.renderOrder=-1;group.add(mesh)
 let previous=[]
 return {
  update(visible){
   if(visible.length===previous.length&&visible.every((bay,i)=>bay===previous[i]))return
   previous=visible
   let count=0
   for(const bay of visible){
    const indices=faces.get(bay)
    index.array.set(indices,count)
    count+=indices.length
   }
   geometry.setDrawRange(0,count)
   mesh.visible=count>0
   if(count){
    index.clearUpdateRanges();index.addUpdateRange(0,count);index.needsUpdate=true
   }
  },
  dispose(){group.remove(mesh);geometry.dispose();material.dispose();texture.dispose()}
 }
}

export const replacedBay=i=>i>=1657&&i<=1669|| // Walking route above Rose Valley
 i>=995&&i<=997|| // Sidewalk approach to the Kislovodskaya bridge over the Belaya
 i>=2444&&i<=2460||i>=3168&&i<=3174||
 i>=4671&&i<=4677||
 i>=2720&&i<=2726||i>=3217&&i<=3220||i>=3228&&i<=3240||
 i>=1626&&i<=1638||
 i>=582&&i<=585||i>=2013&&i<=2026||i===2367||i===2368||i===4866||
 i===192||i>=3396&&i<=3408||i>=4109&&i<=4114||
 i>=1618&&i<=1620||i===4572||i===4573||i===4602||i===5282||i===5283||
 i===1621||i>=2034&&i<=2062||i===4101||i===4102||i>=4595&&i<=4601||
 i>=159&&i<=163||i>=3959&&i<=3965||i>=1570&&i<=1572||i>=1709&&i<=1715||i>=1696&&i<=1706||i>=2797&&i<=2814||
 i>=1755&&i<=1757||i===1824||i===1825||i===3734||i===3735||
 i>=1523&&i<=1533||i>=1639&&i<=1641||i>=5112&&i<=5114||i>=5357&&i<=5378||
 i>=376&&i<=390||i===2376||i>=5636&&i<=5638||i>=2377&&i<=2403||i>=4021&&i<=4031||i>=3&&i<=20||i>=104&&i<=125||i===4107||i===4108||i===4930||i===4931||i===235||i===236||i>=265&&i<=270||i>=4195&&i<=4201||i>=1026&&i<=1039||i>=5688&&i<=5691
export function createParking(group,mobile,lights,crossings,extraBays=[],reserved=()=>false){
 const limit=mobile?155:300,radius=mobile?205:338,cells=new Map(),rentals=[]
 const matrix=new T.Matrix4(),rotation=new T.Euler(),color=new T.Color()
 const clip=new T.Frustum(),sphere=new T.Sphere(new T.Vector3(),3.3)
 const palette=[0xf0ebe3,0xb2b6b5,0x344656,0x36393c,0x9d3532,0xe0e1ec]
 function instances(geometry,name,capacity,options){
  const m=new T.InstancedMesh(geometry,new T.MeshLambertMaterial(options),capacity)
  m.name=name;m.frustumCulled=false;m.count=0;m.instanceMatrix.setUsage(T.DynamicDrawUsage)
  group.add(m)
  return m
 }
 const fallback=instances(silhouette(),'Стоянка · кузова',limit,{vertexColors:true,side:T.DoubleSide,flatShading:true})
 const paint=instances(new T.BoxGeometry(),'Стоянка · карманы и разметка',4*limit,{})
 const unit=new T.Vector3(1,1,1)
 function put(m,x,y,z,yaw,slope,w,h,l,tint,roll=0){
  matrix.makeRotationFromEuler(rotation.set(-slope,yaw,roll,'YXZ')).scale(unit.set(w,h,l)).setPosition(x,y,z)
  m.setMatrixAt(m.count,matrix)
  m.setColorAt(m.count++,color.setHex(tint))
 }
 const key=(x,z)=>Math.floor(x/80)*1024+Math.floor(z/80)
 const nearby=[],showcase=[]
 let contactShadows
 const ready=fetch(new URL('./parking.json?v=2',import.meta.url)).then(response=>{
  if(!response.ok)throw Error(response.status)
  return response.json()
 }).then(rows=>{
  for(const [i,[x,z,yaw,kind,profile]] of rows.concat(extraBays).entries()){
   // Chained bollards and trees occupy these former generated bays.
   if(x>=412&&x<=517&&Math.abs(z+55+(x-401)*76/116)<11||x>871&&x<892&&z>-48&&z<-40)continue
   // Keep the Semashko pergolas and the spruce fence at Kavkaz clear.
   if(i>=2420&&i<=2429||i>=5627&&i<=5630)continue
   // Stopani's retaining walls, planted sidewalk and the Uritsky fence.
   if(i>=2568&&i<=2583||i===2597||i>=5631&&i<=5635)continue
   // The unsurfaced upper lane has garage entrances in place of these bays.
   // Keep the new planted verges, signposts and longitudinal bays clear.
   if(replacedBay(i))continue
   if(i>=1783&&i<=1789)continue
   if(reserved(x,z)||excludedBays.has(i)||x===-25.07&&z===-111.75)continue
   const k=key(x,z)
   if(!cells.has(k))cells.set(k,[])
   // One fixed appearance and heading per bay, irrespective of day/night.
   const random=i*0.61803398875%1
   const rankModel=random*.92
   cells.get(k).push({x,z,yaw,kind,hillside:profile==='hillside'&&i>=rows.length,surveyed:i>=rows.length,rankModel,parked:true,tint:palette[i%palette.length]})
  }
 }).catch(error=>console.warn('Стоянки недоступны',error))
 function fillInspection(bays){
  if(contactShadows&&bays.some(b=>b.showcase)){contactShadows.dispose();contactShadows=null}
  for(const [i,bay] of bays.entries()){
   const k=key(bay.x,bay.z)
   if(!cells.has(k))cells.set(k,[])
   const placed={...bay,tint:palette[i%palette.length],rankModel:i*.61803398875%1}
   cells.get(k).push(placed)
   if(placed.showcase)showcase.push(placed)
   if(placed.rental)rentals.push(placed)
  }
 }
 function surface(b,terrain,overBridge){
  const {x,z,yaw}=b,dx=Math.sin(yaw),dz=Math.cos(yaw)
  if(b.showcase)return showcaseSurface(b,terrain.ground,dx,dz)
  if(!b.inspection&&(overBridge(x,z)||crossings.some(([u,v])=>(x-u)**2+(z-v)**2<65)))return false
  if(!b.inspection)for(const [u,v] of lights)if((x-u)**2+(z-v)**2<8.6)return false
  const y=terrain.ground(x,z)
  const grade=(terrain.ground(x+2*dx,z+2*dz)-terrain.ground(x-2*dx,z-2*dz))*.25
  // The surveyed perpendicular row on Uritsky pitches downhill.
  // Keep checking the contact patch against the fitted plane below.
  const garden=b.surveyed&&x>=222&&x<=274&&z<-534&&z>-538
  // Fit both axes on surveyed hillside bays. Roll is local to the
  // pitched car, so project the cross slope onto that rotated plane.
  const cross=b.hillside||b.inspection?(terrain.ground(x+dz,z-dx)-terrain.ground(x-dz,z+dx))*.5:0
  if(!b.inspection&&Math.hypot(grade,cross)>(b.hillside ? .22 : garden ? .17 : .1))return false
  if(!b.inspection)for(const f of [-2.5,0,2.5])for(const s of [-1,0,1]){
   const u=x+f*dx+s*dz,v=z+f*dz-s*dx
   // The flight grid includes tree crowns and the bounding boxes of
   // rotated hotel walls. The surveyed bays have separate footprint tests.
   if((!b.surveyed&&terrain.blocked(u,v))||Math.abs(terrain.ground(u,v)-y-grade*f-cross*s)>.099)return false
  }
  b.y=y+(b.inspection?.104:.071);b.slope=Math.atan(grade)
  b.cross=cross;b.roll=Math.atan(cross*Math.cos(b.slope))
  return true
 }
 function update(camera,terrain,overBridge,draw,airCars,debris=[]){
  paint.count=fallback.count=nearby.length=0
  const eye=camera.position
  clip.setFromProjectionMatrix(matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
  const scanRadius=showcaseNearby(eye.x,eye.z)?Math.max(radius,showcaseRadius):radius
  if(eye.y-terrain.ground(eye.x,eye.z)<scanRadius){
   const n=Math.ceil(scanRadius/80),center=key(eye.x,eye.z)
   for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++){
    const bays=cells.get(center+i*1024+j)
    if(!bays)continue
    for(const b of bays){
     if(b.rental?.taken)continue
     const bayRadius=b.showcase?showcaseRadius:radius
     if((b.x-eye.x)**2+(b.z-eye.z)**2>bayRadius*bayRadius)continue
     b.valid??=surface(b,terrain,overBridge)
     if(!b.valid)continue
     sphere.center.set(b.x,b.y+(b.model?.[2]??1.48)/2,b.z)
     sphere.radius=b.inspection?Math.max(3.3,b.model[1]*.55):3.3
     b.d=sphere.center.distanceToSquared(eye)
     if(b.d<bayRadius*bayRadius&&clip.intersectsSphere(sphere))nearby.push(b)
    }
   }
  }
  if(nearby.length>limit)nearby.sort((a,b)=>a.d-b.d)
  // Airport rental bays are surveyed and can be projected without scanning
  // or loading the entire city's parking supply at cruising altitude.
  if(airCars)for(const b of rentals){
   if(b.displaced||b.rental.taken||nearby.includes(b)||Math.hypot(b.x-eye.x,b.z-eye.z)>6500)continue
   b.valid??=surface(b,terrain,overBridge)
   if(b.valid)airCars.add(b.x,b.y+1.5,b.z,b.tint??0xe8e3da)
  }
  const shadowBays=[]
  for(let i=0;i<Math.min(limit,nearby.length);i++){
   const b=nearby[i],{x,y,z,yaw,slope,kind}=b
   const model=!b.displaced&&draw(b,eye,x,y,z,yaw,slope,1)
   const useFallback=!b.displaced&&!model&&!yardAssets[b.model?.[0]]
   if(b.showcase&&(model||useFallback))shadowBays.push(b)
   if(useFallback){
    const w=b.inspection?b.model[3]/1.93:1,h=b.inspection?b.model[2]/1.42:1,l=b.inspection?b.model[1]/4.38:1
    put(fallback,x,y,z,yaw,slope,w,h,l,b.tint,b.roll)
   }
   if(b.inspection)continue
   if(!b.surveyed)put(paint,x,y-.098,z,yaw,slope,kind?2.86:2.75,.176,kind?5.68:6.27,kind?0x807f7d:0x707377)
   if(kind&&b.d<150*150)for(const side of [-1,1]){
    const offset=side*1.388
    put(paint,x+Math.cos(yaw)*offset,y+b.cross*offset,z-Math.sin(yaw)*offset,yaw,slope,.065,.014,5.24,0xe5dfcf,b.roll)
   }
   if(!b.displaced)put(paint,x,y-.003,z,yaw,slope,1.82,.018,4.11,0x49494a,b.roll)
  }
  for(const b of debris){
   const {x,y,z,yaw,slope,half,w,height,scale}=b
   if((x-eye.x)**2+(z-eye.z)**2>radius*radius)continue
   if(!draw(b,eye,x,y,z,yaw,slope,1)&&fallback.count<limit){
    put(fallback,x,y,z,yaw,slope,w/.95,scale*height/1.42,half/2.19,b.tint,b.roll)
   }
   if(paint.count<paint.instanceMatrix.count)
    put(paint,x,terrain.ground(x,z)+.006,z,yaw,slope,w*1.82,.012,half*1.83,0x434342)
  }
  if(shadowBays.length&&!contactShadows)contactShadows=showcaseShadows(group,showcase,terrain.ground)
  contactShadows?.update(shadowBays)
  for(const m of [paint,fallback]){
   m.visible=m.count>0
   if(m.visible)for(const a of [m.instanceMatrix,m.instanceColor]){
    a.clearUpdateRanges();a.addUpdateRange(0,m.count*a.itemSize);a.needsUpdate=true
   }
  }
 }
 function topAt(x,z,y,terrain,overBridge,footprint,radius,vehicle,hit){
  const center=key(x,z)
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
   for(const b of cells.get(center+i*1024+j)||[]){
    if(b.displaced||b.rental?.taken||hit&&b.inspection)continue
    const reach=(b.inspection?b.model[1]/2+1.5:4)+(vehicle?vehicle.half+vehicle.w:0)
    if((x-b.x)**2+(z-b.z)**2>reach*reach)continue
    b.valid??=surface(b,terrain,overBridge)
    if(!b.valid||!vehicle&&Math.abs(y-b.y)>1.65)continue
    const [half,w,height=1.5]=footprint(b)
    const pose={x:b.x,z:b.z,y:b.y,slope:b.slope,dx:Math.sin(b.yaw),dz:Math.cos(b.yaw),half,w}
    if(hit){hit(pose,b,[half,w,height]);continue}
    if(vehicle?vehicleContact(vehicle,pose,terrain.ground):meetsVehicle(x,z,pose,radius))return b.y+carTop(x,z,pose,height)
   }
  }
  return null
 }
 function vehicleBlocked(p,terrain,overBridge,footprint){
  return topAt(p.x,p.z,p.y,terrain,overBridge,footprint,0,p)!=null
 }
 function takeHits(p,terrain,overBridge,footprint,hit){
  topAt(p.x,p.z,p.y,terrain,overBridge,footprint,0,p,hit)
 }
 return {update,ready,topAt,vehicleBlocked,fillInspection,takeHits}
}
