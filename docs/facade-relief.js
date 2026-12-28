import * as T from './three.module.min.js'
import {architectureMaterial} from './architecture-material.js?v=5'

// A level floor on a slope needs a taller foundation on the downhill side.
// Sample the perimeter as well as the corners: the street mesh can crest
// partway along a wall. Keep the storey spacing and roof rise intact.
export function hillsideGrade(points,base,height,ground){
 let high=-Infinity,low=Infinity
 for(let i=0;i<points.length;i++){
  const a=points[i],b=points[(i+1)%points.length]
  const steps=Math.ceil(a.distanceTo(b)/3)
  for(let j=0;j<steps;j++){
   const t=j/steps
   const y=ground(a.x+(b.x-a.x)*t,a.y+(b.y-a.y)*t)
   high=Math.max(high,y)
   low=Math.min(low,y)
  }
 }
 // Regional terrain and the city survey can disagree at their boundary.
 // Ignore inconsistent samples rather than lifting a house by several storeys.
 const span=Math.max(high,base)-Math.min(low,base)
 if(!Number.isFinite(span)||span>Math.min(7,height))return {base,low:Infinity}
 if(high-base>.45)base=high+.05
 return {base,low:low-.45}
}

// The wall atlas is still the fallback at distance. A single instance covers
// a whole window, including its reveal, trim, mullion and projecting sill.
function profile(build){
 const box=new T.BoxGeometry()
 const position=[],normal=[],color=[],index=[]
 const vertices=box.attributes.position,faces=box.attributes.normal
 const normalVector=new T.Vector3()
 function strip(x,y,z,w,h,d,tint,fall=0,visible=31,splay=0){
  const shade=new T.Color(tint)
  // The back face is flush with the wall and is never visible.
  for(let side=0;side<5;side++){
   if(!(visible&(1<<side)))continue
   const start=position.length/3
   for(let j=0;j<4;j++){
    const i=side*4+j
    const depth=vertices.getZ(i)
    position.push(x+w*vertices.getX(i)+depth*splay,y+h*vertices.getY(i)-depth*fall,z+d*depth)
    normalVector.fromBufferAttribute(faces,i)
    normalVector.z+=(normalVector.y*fall-normalVector.x*splay)/d
    normal.push(...normalVector.normalize())
    const light=splay!==0&&depth<0?.62:1
    color.push(shade.r*light,shade.g*light,shade.b*light)
   }
   index.push(start,start+2,start+1,start+2,start+3,start+1)
  }
 }
 build(strip)
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(position,3))
 g.setAttribute('normal',new T.Float32BufferAttribute(normal,3))
 g.setAttribute('color',new T.Float32BufferAttribute(color,3))
 g.setIndex(index)
 return g
}

function windowFrame(strip){
 // Each window occupies a 64 × 64 cell. Atlas rows run down from the top.
 const trim='#e5e2d7'
 for(const side of [-1,1]){
  // The opening widens from the glass (34 px) to the outer edge (38 px).
  // The head and sill cover the ends of each reveal.
  strip(side*17.5/64,3/64,.066,3/64,34/64,.132,'#c9c2b5',0,19,side*2/64)
  strip(side*18.5/64,3/64,.141,2/64,34/64,.018,trim,0,19)
 }
 strip(0,21/64,.075,40/64,2/64,.15,trim)
 strip(0,3.5/64,.031,2/64,29/64,.062,trim,0,19)
 strip(0,-15/64,.06,44/64,4/64,.12,'#c8c1b2',0,19)
 // The sloped sill has a folded front edge and a drip groove underneath.
 strip(0,-14/64,.098,46/64,1.5/64,.196,'#ede7da',.012)
 strip(0,-15/64,.19,46/64,1.5/64,.012,'#c7bcab',0,27)
 strip(0,-15.14/64,.163,45/64,.4/64,.013,'#79766e',0,24)
}

// The operable casement fills one half of the 64 px window cell. Its
// lower edge sits above the sill. The top tilts outwards, leaving a
// visible gap between the original glass and the face of the moving sash.
function tiltedSash(){
 const g=profile(strip=>{
  const trim='#e6e4da'
  // The opening runs from the centre mullion at 1/64 to the reveal
  // at 15/64. Leave half a pixel of clearance on both sides.
  const width=13/64,post=.022,inside=width-2*post
  for(const side of [-1,1]){
   const x=side*(width-post)/2
   strip(x,.215,.038,post,.43,.056,trim,0,19)
   // Both hinge tabs meet the wall at the lower edge and extend
   // through the back of the sash rail.
   strip(x,.005,-.0196,.024,.01,.0592,'#8b8b80',0,20)
  }
  strip(0,.42,.038,inside,.02,.056,trim,0,20)
  strip(0,.01,.038,inside,.02,.056,trim,0,24)
  strip(0,.215,.025,inside,.39,.012,'#526d7b',0,16)
  strip(-.07,.2,.074,.015,.068,.021,'#d1cfc1',0,16)
 })
 // Work in cell-height units along the wall and metres across the sill.
 // Shear the profile about the lower hinge so that the top opens outwards.
 g.applyMatrix4(new T.Matrix4().set(1,0,0,8/64,0,1,0,-.182,0,.42,1,.045,0,0,0,1))
 return g
}

function glazing(strip){
 // The four lights sit outside the guard. Keep the existing rail visible
 // behind the glass instead of letting the posts cut through the panes.
 const trim='#e6e2d7'
 strip(0,.49,1.122,.8,.98,.012,'#486170',0,16)
 for(const side of [-1,1]){
  const outer=side>0?1:2
  // The end posts carry the head rail right back to the masonry.
  strip(side*.414,.49,.55,.016,.98,1.1,'#547080',0,outer)
  strip(side*.414,.49,.021,.026,.98,.042,trim,0,outer|16)
  strip(side*.414,.49,.55,.026,.026,1.1,trim,0,outer|4)
  strip(side*.414,.985,.55,.026,.03,1.1,trim,0,outer|8)
  strip(side*.412,.49,1.109,.028,.98,.06,trim,0,outer|16)
  strip(side*.2,.49,1.117,.019,.98,.05,trim,0,19)
 }
 strip(0,.49,1.117,.021,.98,.05,trim,0,19)
 strip(0,.985,1.117,.8,.03,.05,trim,0,28)
 strip(0,.49,1.117,.8,.026,.05,trim,0,28)
}

// A shallow loggia projects from the long faces of generic apartment blocks.
// The model uses a bay's width, but its depth and guard height stay in metres.
function balcony(strip){
 const trim='#dedacf',rail='#696f70'
 strip(0,-.07,.57,.85,.16,1.14,'#afa89c')
 strip(0,.42,1.075,.81,.86,.085,'#c9c4b8',0,27)
 strip(0,.92,1.08,.86,.08,.12,rail)
 for(const side of [-1,1]){
  strip(side*.4,.46,.5325,.038,.93,1.065,trim,0,23)
  strip(side*.4,1.2,1.08,.03,.52,.07,rail,0,19)
  strip(side*.2,.48,1.128,.018,.76,.015,'#b0ada3',0,16)
  // Each bracket runs from the wall to the underside of the slab.
  strip(side*.36,-.23,.25,.036,.12,.5,'#827e77',-.18,27)
  strip(side*.2,1.2,1.08,.018,.52,.045,rail,0,19)
 }
 strip(0,1.46,1.08,.84,.05,.07,rail)
 strip(0,1.2,1.08,.024,.52,.055,rail,0,19)
 for(const side of [-1,1]){
  strip(side*.405,1.46,.55,.026,.05,1.1,rail,0,7)
  strip(side*.405,1.21,.0465,.026,.51,.093,rail,0,19)
 }
 // Darken the underside and the narrow return at the wall.
 strip(0,-.14,.55,.82,.034,1.09,'#837c72',0,24)
 strip(0,.12,.056,.83,.26,.112,'#827d73')
}

// One entrance replaces a ground-floor window cell. Keep the canopy
// and the jambs in metres, independent of the height of the storey.
function entrance(strip){
 const trim='#d6ccbb',metal='#4d5857'
 // Omit the faces hidden by the landing, the jambs and the roof.
 strip(0,1.13,.08,2.32,2.44,.16,trim,.01,19)
 strip(0,1.06,.17,1.70,2.12,.035,'#384342',0,16)
 strip(0,1.68,.191,1.50,.62,.018,'#637c87',0,16)
 strip(0,1.34,.21,1.70,.055,.085,metal,0,28)
 strip(.35,1.06,.21,.04,2.12,.085,metal,0,23)
 // The pull has two short fixings and a clear gap behind the grip.
 const handle='#c7c4b9'
 for(const y of [.89,1.17])strip(.22,y,.235,.038,.03,.10,handle,0,15)
 strip(.22,1.03,.28,.038,.31,.03,handle)
 for(const side of [-1,1]){
  // The jamb ends inside the roof. The diagonal brace runs up from
  // the jamb to the underside of the side rail, clear of the door.
  strip(side*.91,1.16,.16,.13,2.34,.21,'#9e9585',.015,19)
  strip(side*.91,2.02,.5,.045,.055,1,metal,-.42,15)
  strip(side*.91,2.275,.57,.06,.06,1.14,metal,.08,11)
 }
 strip(0,2.36,.57,2.32,.12,1.14,'#626e70',.08,15)
 strip(0,2.295,1.14,2.32,.18,.04,'#394749')
}

// The landing and lower tread share the measured rise. Their buried
// sides extend past the local grade so no daylight shows below the steps.
function steps(strip){
 strip(0,-1,.53,2.32,2,1.06,'#aca89e')
 strip(0,-1.25,1.21,2.32,1.5,.30,'#918d84')
}

function cornice(strip){
 strip(0,-.17,.053,1,.17,.106,'#cac0ac',0,27)
 strip(0,-.06,.109,1,.12,.218,'#ece4d4')
}

function plinth(strip){
 // The underside stays buried, and the coping covers the top of the band.
 strip(0,-.13,.038,1,.66,.076,'#9e978c',0,19)
 strip(0,.22,.052,1,.06,.104,'#c6bcb0',.028)
}

// The opening sits on the building datum, independent of the slope
// below it. The projecting sill is separate from the ground-level coping.
function cellar(strip){
 const stone='#bcb6aa'
 strip(0,0,.019,1.06,.42,.038,'#404e55',0,16)
 for(const side of [-1,1]){
  strip(side*.53,0,.048,.075,.46,.096,stone,0,19,side*.034)
  strip(side*.21,0,.061,.025,.39,.06,'#7e827f',0,19)
 }
 strip(0,.225,.053,1.14,.068,.106,stone,0,24)
 strip(0,-.23,.068,1.17,.067,.136,stone,.025,23)
 strip(0,.015,.062,1.02,.025,.056,'#7e827f',0,16)
}

function downpipe(){
 // The socket reaches the crown even on the tallest eligible wall.
 // Heights are fractions of the wall height. The diameter stays in metres.
 const section=[[0,.064],[.022,.048],[.97,.048],[1,.061]]
 const points=[],indices=[]
 for(const [y,r] of section){
  for(let i=0;i<6;i++){
   const a=i*Math.PI/3
   points.push(r*Math.cos(a),y,.15+r*Math.sin(a))
  }
 }
 for(let k=1;k<section.length;k++){
  for(let i=0;i<6;i++){
   const a=(k-1)*6+i,b=(k-1)*6+(i+1)%6
   indices.push(a,a+6,b,b,a+6,b+6)
  }
 }
 // The wall ties span the gap between plaster and pipe. Their outer
 // ends sit inside the shaft, leaving four exposed faces each.
 const ties=profile(strip=>{
  for(const y of [.25,.5,.75])strip(0,y,.075,.06,.006,.15,'#62696b',0,15)
 })
 const start=points.length/3
 points.push(...ties.attributes.position.array)
 for(const index of ties.index.array)indices.push(start+index)
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(points,3))
 g.setIndex(indices)
 g.computeVertexNormals()
 const tint=new T.Color('#7d8384')
 const colors=[]
 for(let i=0;i<start;i++)colors.push(tint.r,tint.g,tint.b)
 colors.push(...ties.attributes.color.array)
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 return g
}

const cellSize=96
const cell=(x,z)=>Math.floor(x/cellSize)*4096+Math.floor(z/cellSize)
const layers=['private','apart','public','other','hotel','spa']

export function facadeRelief(scene,compact=false,ground,road){
 const cells=new Map()
 const material=new T.MeshLambertMaterial({vertexColors:true})
 const glassMaterial=architectureMaterial(new T.MeshLambertMaterial({vertexColors:true}))
 function batch(geometry,capacity,surface=material){
  const mesh=new T.InstancedMesh(geometry,surface,capacity)
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
  mesh.count=0
  mesh.frustumCulled=false
  mesh.receiveShadow=true
  scene.add(mesh)
  return mesh
 }
 const frames=batch(profile(windowFrame),compact?360:1080)
 const eaves=batch(profile(cornice),compact?150:400)
 const bases=batch(profile(plinth),compact?36:104)
 const drains=batch(downpipe(),compact?36:104)
 const balconies=batch(profile(balcony),compact?48:148)
 balconies.castShadow=true
 const sashes=batch(tiltedSash(),compact?24:72,glassMaterial)
 const glass=batch(profile(glazing),compact?18:52,glassMaterial)
 const doors=batch(profile(entrance),compact?18:64)
 const stairs=batch(profile(steps),doors.instanceMatrix.count)
 doors.castShadow=true
 const cellars=batch(profile(cellar),compact?8:24,glassMaterial)
 // The thin stone sill runs along the floor datum, above the sloping coping.
 const ledges=batch(profile(strip=>strip(0,-.035,.052,1,.07,.104,'#c5bfb2',.014,20)),compact?30:64)
 const meshes=[frames,eaves,bases,drains,balconies,sashes,glass,doors,stairs,cellars,ledges]
 const frontsByBuilding=new Map()
 const streetRange=compact?42:72
 const radius=compact?160:260,windowRange=compact?98:155
 const frustum=new T.Frustum(),projection=new T.Matrix4(),last=new T.Matrix4()
 const sphere=new T.Sphere(),matrix=new T.Matrix4(),walls=[]
 let previous=-1,building=-1,side=1,previousRoads=false

 function add(id,kind,points,edge,base,top,floors,bays){
  // The city mesh cuts openings through these buildings. A trim across
  // the entire edge would close a passage under the upper floors.
  if(id===1655||id===3572||id===2684&&edge>=5&&edge<=11&&edge!==8)return
  if(!bays||floors<1||kind==='other'&&floors<2)return
  if(id!==building){
   building=id
   side=T.ShapeUtils.area(points)>0?-1:1
  }
  const p=points[edge],q=points[(edge+1)%points.length]
  const x=(p.x+q.x)/2,z=(p.y+q.y)/2,length=p.distanceTo(q)
  if(!length)return
  const dx=side*(q.x-p.x)/length,dz=side*(q.y-p.y)/length
  const key=cell(x,z)
  if(!cells.has(key))cells.set(key,[])
  const apartments=kind==='apart'&&floors>=4&&bays>=5&&length/bays>2.65
  cells.get(key).push({x,z,dx,dz,length,base,top,floors,bays,kind,apartments,id,custom:false})
 }

 // Several street modules add their own projections after the city shell.
 // Reserve their walls once, before the first camera update.
 function reserveFronts(){
  const fronts=new Map()
  for(const group of cells.values())for(const wall of group){
   if(wall.kind!=='apart'||wall.floors<4)continue
   const {x,z,dx,dz,length}=wall
   const span=length/2
   for(let u=x-Math.abs(dx)*span-4;u<=x+Math.abs(dx)*span+4+cellSize;u+=cellSize){
    for(let v=z-Math.abs(dz)*span-4;v<=z+Math.abs(dz)*span+4+cellSize;v+=cellSize){
     const key=cell(u,v)
     if(!fronts.has(key))fronts.set(key,[])
     fronts.get(key).push(wall)
    }
   }
  }
  for(const mesh of scene.children){
   if(!mesh.userData.staticCity||!mesh.isInstancedMesh||mesh.geometry.type!=='BoxGeometry')continue
   const m=mesh.instanceMatrix.array
   for(let i=0;i<mesh.count*16;i+=16){
    const x=m[i+12],y=m[i+13],z=m[i+14]
    const group=fronts.get(cell(x,z))
    if(!group)continue
    for(const wall of group){
     if(y<wall.base-.5||y>wall.top+.5)continue
     const {dx,dz,length}=wall
     const along=(x-wall.x)*dx+(z-wall.z)*dz
     const offset=(z-wall.z)*dx-(x-wall.x)*dz
     if(Math.abs(along)>length*.5||offset<-.14||offset>2.1)continue
     const depth=Math.abs(m[i+2]*dx-m[i]*dz)+Math.abs(m[i+10]*dx-m[i+8]*dz)
     // A broad slab, glazed bay or wall screen occupies the balcony space.
     const projection=offset+depth*.5
     const lowFixture=y<wall.base+2.8&&projection>.1&&depth>.1
     if(lowFixture||(projection>.5&&depth>.18)){
      wall.apartments=false
      wall.custom=true
      // Only omit the windows that intersect a fixture. Keep the rest
      // of the elevation detailed, including the floors above an entrance.
      const span=(Math.abs(m[i]*dx+m[i+2]*dz)+Math.abs(m[i+4]*dx+m[i+6]*dz)+
       Math.abs(m[i+8]*dx+m[i+10]*dz))*.5
      const halfHeight=(Math.abs(m[i+1])+Math.abs(m[i+5])+Math.abs(m[i+9]))*.5
      const width=length/wall.bays,height=(wall.top-wall.base)/wall.floors
      const centre=(along+length*.5)/width-.5,extent=span/width+.36
      const first=Math.max(0,Math.ceil(centre-extent)),last=Math.min(wall.bays-1,Math.floor(centre+extent))
      const low=Math.max(0,Math.ceil((y-halfHeight-wall.base)/height-.85))
      const high=Math.min(wall.floors-1,Math.floor((y+halfHeight-wall.base)/height-.23))
      wall.covered??=new Set()
      for(let j=first;j<=last;j++)for(let k=low;k<=high;k++)wall.covered.add(j*wall.floors+k)
     }
    }
   }
  }
  // Use a single long elevation per block. A corner or a rear wall
  // should not get a second row of doors when the camera turns.
  for(const group of cells.values())for(const wall of group){
   if(!wall.apartments||wall.length/wall.bays<3.25||wall.length/wall.bays>4||
      (wall.top-wall.base)/wall.floors<2.85)continue
   if(!frontsByBuilding.has(wall.id))frontsByBuilding.set(wall.id,{faces:[]})
   frontsByBuilding.get(wall.id).faces.push(wall)
  }
 }

 function place(mesh,wall,x,y,z,width,height,rise=0){
  const {dx,dz}=wall
  matrix.set(dx*width,0,-dz,x,rise,height,0,y,dz*width,0,dx,z,0,0,0,1)
  mesh.setMatrixAt(mesh.count++,matrix)
 }

 // Sample the actual triangulated surface only when an edge first comes
 // into view. The same samples can be reused throughout the walk.
 function foundation(wall){
  const {x,z,dx,dz,length,base,top,floors,bays}=wall
  const count=Math.ceil(length),step=length/count
  const samples=[]
  // Never cover the bottom of the first window on the uphill side.
  const limit=base+(top-base)*.15/floors-.26
  for(let i=0;i<=count;i++){
   const offset=i*step-length/2
   const u=x+offset*dx,v=z+offset*dz
   // The carriageway index already includes a shoulder. Test the outer
   // face as well, including the outlet of the pipe, not just the centre.
   if(road?.(u,v)||road?.(u-.22*dz,v+.22*dx))return []
   const grade=ground?ground(u-.08*dz,v+.08*dx):base
   if(!Number.isFinite(grade))return []
   samples.push(grade)
  }
  // Keep one strip on a straight grade. Break it at changes of slope so
  // the cap follows the ground and the lower edge stays embedded.
  const strips=[]
  let start=0
  function addStrip(end){
   // Cut the strip where the real grade reaches the sill clearance.
   // Clamping sample heights would create a false horizontal ledge.
   const a=samples[start],b=samples[end]
   if(Math.min(a,b)<limit){
    const l=a>limit?(limit-a)/(b-a):0
    const r=b>limit?(limit-a)/(b-a):1
    strips.push({
     offset:(start+(l+r)*(end-start)*.5)*step-length/2,
     width:(r-l)*(end-start)*step,
     y:(Math.min(a,limit)+Math.min(b,limit))*.5,
     rise:Math.min(b,limit)-Math.min(a,limit)
    })
   }
   start=end
  }
  for(let end=1;end<=count;end++){
   // Keep the base clear of author-placed doors and other fixtures.
   if(wall.covered){
    const first=Math.floor((end-1)*bays/count)
    const last=Math.ceil(end*bays/count)-1
    if(wall.covered.has(first*floors)||wall.covered.has(last*floors)){
     if(start<end-1)addStrip(end-1)
     start=end
     continue
    }
   }
   if(end===start+1)continue
   const pitch=(samples[end]-samples[start])/(end-start)
   for(let i=start+1;i<end;i++){
    if(Math.abs(samples[i]-samples[start]-pitch*(i-start))<=.07)continue
    addStrip(end-1)
    break
   }
  }
  if(start<count)addStrip(count)
  return strips
 }

 function cellarSite(wall,u,v){
  const {dx,dz,base}=wall
  // Require a clear margin above the coping along the full sill.
  for(const along of [-.59,0,.59])for(const depth of [.04,.14]){
   const x=u+along*dx-depth*dz,z=v+along*dz+depth*dx
   if(road?.(x,z)||!(ground(x,z)<=base-1.02))return false
  }
  return true
 }

 function entryFront(wall){
  const group=frontsByBuilding.get(wall.id)
  if(!group)return false
  if(group.preferred===undefined){
   const candidates=group.faces
   // Prefer a long facade with street access. Resolve equal lengths
   // by position, independently of the order of the footprint points.
   for(const face of candidates){
    const {x,z,dx,dz,length}=face
    const street=[4,8,12].some(depth=>road?.(x-depth*dz,z+depth*dx))
    face.score=length*(street?1.2:1)
   }
   candidates.sort((a,b)=>b.score-a.score||b.z-a.z||b.x-a.x)
   group.preferred=null
   for(const face of candidates){
    const {x,z,dx,dz,length,bays,id}=face
    face.foundation??=foundation(face)
    if(!face.foundation.length)continue
    const count=Math.max(1,Math.round(length/19))
    for(let k=0;k<count;k++){
     const centre=Math.floor((k+.5)*bays/count)
     const j=(centre+id)%3===1?centre-1:centre
     const offset=(j+.5-bays/2)*length/bays
     const site=entrySite(face,x+dx*offset,z+dz*offset)
     if(!site)continue
     face.sites??=[]
     face.sites[j]=site
     group.preferred=face
    }
    if(group.preferred)break
   }
  }
  return group.preferred===wall
 }

 function entrySite(wall,u,v){
  const {dx,dz,base}=wall
  let low=Infinity,high=-Infinity
  // Include both corners of the outer step and the surface under the
  // canopy. A road can run parallel to the wall beyond the plinth.
  for(const along of [-1.16,0,1.16])for(const depth of [.1,.75,1.36]){
   const x=u+along*dx-depth*dz,z=v+along*dz+depth*dx
   if(road?.(x,z))return null
   const level=ground?ground(x,z):base
   if(!Number.isFinite(level))return null
   low=Math.min(low,level)
   high=Math.max(high,level)
  }
  const y=Math.max(base+.19,high+.12)
  const rise=y-low
  // Both risers share the rise equally. A steep approach can otherwise
  // bury the lower tread even if the landing clears the terrain.
  if(high-low>.16||rise>.4||y>base+.31||y-rise*.5<=high)return null
  return {y,rise}
 }

 function update(camera,on){
  camera.updateMatrixWorld()
  projection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
  let mask=0
  if(on.houses)for(let i=0;i<layers.length;i++)if(on[layers[i]])mask|=1<<i
  const roadsReady=!road||road(camera.position.x,camera.position.z)!==undefined
  if(previous===mask&&last.equals(projection)&&roadsReady===previousRoads)return
  previousRoads=roadsReady
  previous=mask
  last.copy(projection)
  for(const mesh of meshes)mesh.count=0
  if(!mask)return
  walls.length=0
  frustum.setFromProjectionMatrix(projection)
  const eye=camera.position
  for(let x=eye.x-radius;x<=eye.x+radius+cellSize;x+=cellSize){
   for(let z=eye.z-radius;z<=eye.z+radius+cellSize;z+=cellSize){
    const group=cells.get(cell(x,z))
    if(!group)continue
    for(const wall of group){
     if(!on[wall.kind])continue
     const {x,z,dx,dz,base,top,length}=wall
     // Only the exposed face of the wall needs trim.
     if((eye.z-z)*dx-(eye.x-x)*dz<-.25)continue
     sphere.center.set(x,(base+top)/2,z)
     sphere.radius=Math.hypot(length,top-base)*.5+.3
     const distance=eye.distanceTo(sphere.center)-sphere.radius
     if(distance>radius||!frustum.intersectsSphere(sphere))continue
     wall.distance=distance
     walls.push(wall)
    }
   }
  }
  walls.sort((a,b)=>a.distance-b.distance)
  for(const wall of walls){
   const {x,z,dx,dz,base,top,length,floors,bays,kind,distance}=wall
   if(eaves.count>=eaves.instanceMatrix.count)break
   place(eaves,wall,x,top,z,length+.2,1)
   if(roadsReady&&distance<=streetRange&&bases.count<bases.instanceMatrix.count){
    wall.foundation??=foundation(wall)
    for(const {offset,width,y,rise} of wall.foundation){
     if(bases.count===bases.instanceMatrix.count)break
     place(bases,wall,x+dx*offset,y,z+dz*offset,width,1,rise)
    }
    // Add a level drip edge only on fully exposed walls. Keep it out
    // of entrances, shallow foundations and the downpipe at the corner.
    if(ground&&!wall.custom&&(kind==='private'||kind==='apart')&&length>1.2&&
       ledges.count<ledges.instanceMatrix.count&&wall.foundation.length){
     const exposed=wall.foundation.every(s=>s.y+Math.abs(s.rise)*.5<base-.92)
     if(exposed)place(ledges,wall,x,base,z,length-.84,1)
    }
    // Keep the pipe inside the space between the corner and the first jamb.
    if(wall.foundation.length&&length/bays>=2.6&&top-base<=15&&
       !wall.covered?.has(0)&&!wall.covered?.has(floors-1)){
     const offset=.23-length/2,u=x+dx*offset,v=z+dz*offset
     const y=ground?ground(u-.15*dz,v+.15*dx):base
     if(Number.isFinite(y)&&top-y>.3)place(drains,wall,u,y,v,1,top-y)
    }
   }
   if(distance>windowRange)continue
   const width=length/bays,height=(top-base)/floors
   const sites=roadsReady&&distance<=streetRange&&wall.apartments&&wall.foundation?.length&&entryFront(wall)
    ?wall.sites:null
   for(let j=0;j<bays;j++){
    const offset=(j+.5-bays/2)*width
    const loggia=wall.apartments&&(j+wall.id)%3===1&&j>0&&j<bays-1
    const u=x+offset*dx,v=z+offset*dz
    let hasDoor=false
    const site=sites?.[j]
    if(site&&doors.count<doors.instanceMatrix.count){
     sphere.center.set(u,base+1.2,v)
     sphere.radius=2.3
     if(frustum.intersectsSphere(sphere)&&eye.distanceTo(sphere.center)<streetRange){
      place(doors,wall,u,site.y,v,1,1)
      place(stairs,wall,u,site.y,v,1,site.rise)
      hasDoor=true
     }
    }
    if(roadsReady&&ground&&wall.apartments&&wall.foundation?.length&&!site&&
       cellars.count<cellars.instanceMatrix.count&&distance<=streetRange){
     sphere.center.set(u,base-.42,v)
     sphere.radius=.68
     if(frustum.intersectsSphere(sphere)&&eye.distanceTo(sphere.center)<streetRange){
      wall.cellars??=[]
      wall.cellars[j]??=cellarSite(wall,u,v)
      if(wall.cellars[j])place(cellars,wall,u,base-.42,v,1,1)
     }
    }
    if(loggia&&distance<windowRange*.95&&balconies.count<balconies.instanceMatrix.count&&
       !road?.(u-1.12*dz,v+1.12*dx)){
     for(let i=1;i<floors;i++){
      if(balconies.count===balconies.instanceMatrix.count)break
      sphere.center.set(u,base+i*height,v)
      sphere.radius=width*.5+1.6
      if(!frustum.intersectsSphere(sphere))continue
      place(balconies,wall,u,sphere.center.y,v,width,1)
      if(glass.count<glass.instanceMatrix.count&&height>=2.7&&(i+j+wall.id)%4!==0&&
         eye.distanceTo(sphere.center)<windowRange*.7){
       place(glass,wall,u,sphere.center.y+.96,v,width,height-.96)
      }
     }
    }
    for(let i=hasDoor?1:0;i<floors;i++){
     if(frames.count>=frames.instanceMatrix.count)break
     if(wall.covered?.has(j*floors+i))continue
     const y=base+(i+.5)*height
     sphere.center.set(x+offset*dx,y,z+offset*dz)
     sphere.radius=Math.hypot(width,height)*.5
     if(eye.distanceTo(sphere.center)>windowRange||!frustum.intersectsSphere(sphere))continue
     place(frames,wall,sphere.center.x,y,sphere.center.z,width,height)
     if(kind==='apart'&&floors>=4&&!wall.custom&&!loggia&&i>0&&(i*5+j*3+wall.id)%7===0&&
        sashes.count<sashes.instanceMatrix.count&&eye.distanceTo(sphere.center)<streetRange){
      place(sashes,wall,u,y,v,width,height)
     }
    }
   }
  }
  for(const mesh of meshes)if(mesh.count){
   mesh.instanceMatrix.clearUpdateRanges()
   mesh.instanceMatrix.addUpdateRange(0,mesh.count*16)
   mesh.instanceMatrix.needsUpdate=true
  }
 }
 // Resolve the same entrances used by the detail layer, independent of
 // the first camera position. Call only after the road index is ready.
 function entrances(){
  const result=[]
  for(const group of frontsByBuilding.values()){
   entryFront(group.faces[0])
   const face=group.preferred
   if(!face)continue
   const {x,z,dx,dz,length,bays}=face
   for(let j=0;j<bays;j++){
    if(!face.sites?.[j])continue
    const offset=(j+.5-bays/2)*length/bays
    result.push({x:x+dx*offset,z:z+dz*offset,dx,dz})
   }
  }
  return result
 }
 return {add,reserveFronts,update,entrances}
}
