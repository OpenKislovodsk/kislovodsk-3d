import * as T from './three.module.min.js'
import {inHighlands,inGum,roadAt} from './jily.js?v=37'
import {inElbrus} from './elbrus-places.js?v=4'
import {hillsideFir,hillsideFirMaterial,resortPlantBlocked} from './resort-life.js?v=21323'
import {gardenCrown,gardenMaterial} from './garden-crowns.js?v=8'
import {bladeGeometry,bladeMaterial,bladeFade,bladeWind} from './grass-blades.js?v=21320'

// A single mask of bent, tapered blades serves all three crossing sprays.
// Vary the direction and brightness within the clump, including its base.
function grassMask(){
 const size=256,rgba=new Uint8Array(size*size*4)
 // Keep the colour under transparent samples close to the blade tint.
 for(let i=0;i<rgba.length;i+=4){
  rgba[i]=175
  rgba[i+1]=185
  rgba[i+2]=154
 }
 for(let i=0;i<68;i++){
  // Different rooting heights and curved tips break up the lower edge.
  const root=67+(i*73)%122
  const length=62+(i*43)%185
  const lean=(root-128)*.92+34*Math.sin(i*2.7)
  const light=.68+.17*Math.sin(i*3.7)
  const dry=.5+.5*Math.cos(i*3.24)
  const width=1.6+.72*Math.cos(i*1.7)
  for(let y=0;y<length;y++){
   const t=y/length,x=root+lean*t*t+6*Math.sin(t*4+i)*t
   const radius=width*(1-.94*t)
   const emergence=T.MathUtils.smoothstep(y,12,41+(i*7)%26)
   for(let u=Math.floor(x-radius);u<=x+radius;u++){
    if(u<0||u>=size)continue
    const k=(y*size+u)*4
    const side=(u-x)/radius
    const coverage=Math.round(255*emergence*Math.min(1,radius+.5-Math.abs(u-x)))
    if(coverage<=rgba[k+3])continue
    // A narrow raised fold catches light, with a paler, drier tip.
    const fold=Math.max(0,1-Math.abs(side)*2.8)
    const shade=255*(light+.18*t+.14*fold+.05*side)
    rgba[k]=Math.min(255,shade*(.85+.13*dry+.09*t))
    rgba[k+1]=Math.min(255,shade)
    rgba[k+2]=Math.min(255,shade*(.88-.13*dry))
    rgba[k+3]=coverage
   }
  }
 }
 const map=new T.DataTexture(rgba,size,size)
 map.generateMipmaps=true
 map.magFilter=T.LinearFilter
 map.minFilter=T.LinearMipmapLinearFilter
 map.needsUpdate=true
 return map
}

function grassSprays(){
 const points=[],uv=[],indices=[]
 for(let i=0;i<3;i++){
  const angle=i*Math.PI/3,dx=Math.cos(angle),dz=Math.sin(angle)
  const base=points.length/3
  // The lower half grows almost upright. Bend and stagger the tip so
  // a grazing camera sees staggered tufts instead of rectangular sheets.
  for(const t of [0,.46,1])for(const side of [-.5,.5]){
   const bend=t*t*(i===1?-.31:.24)
   const spread=side*(.64+.39*t)
   const offset=.2*Math.sin(3.2*i+1)
   const tip=t*(1-i*.09)-.1
   points.push(dx*spread-dz*(bend+offset),tip+.09*side*t,dz*spread+dx*(bend+offset))
   uv.push(side+.5,t)
  }
  for(const k of [base,base+2])indices.push(k,k+2,k+1,k+1,k+2,k+3)
 }
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(points,3))
 geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geometry.setIndex(indices)
 geometry.computeVertexNormals()
 return geometry
}

function meadow(capacity,reach,clock,bladeReach){
 const material=new T.MeshLambertMaterial({map:grassMask(),side:T.DoubleSide,alphaTest:.23})
 material.onBeforeCompile=shader=>{
  shader.uniforms.meadowTime=clock
  shader.uniforms.meadowReach={value:reach}
  shader.uniforms.bladeReach=bladeReach
  shader.vertexShader='varying float bladeCoverage,bladeHeight; uniform float meadowTime,meadowReach,bladeReach; attribute float tuftReach;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   vec3 root=instanceMatrix[3].xyz;
   float farEdge=min(tuftReach,meadowReach);
   float range=distance(root,cameraPosition);
   float fade=1.-smoothstep(.72*farEdge,farEdge,range);
   // At steep viewing angles the thin cards project as straight lines.
   // Let the textured ground take over before the blades become subpixel.
   float aerial=smoothstep(.35,.78,abs(cameraPosition.y-root.y)/max(range,.01));
   float spray=1.-(${bladeFade});
   bladeCoverage=fade*(1.-aerial*smoothstep(25.,77.,range))*spray;
   float tip=max(position.y,0.);
   bladeHeight=tip;
   ${bladeWind}
   transformed.y*=fade*(.45+.55*spray);
   // Shrink the blade width as the grass fades into the ground.
   transformed.xz*=sqrt(fade)*(1.-.29*aerial);
  `)
  // Thin blades are lit from the sky on both faces. A flat card's
  // geometric normal alone makes the reverse side read as a black strip.
  shader.fragmentShader='varying float bladeCoverage,bladeHeight;\n'+shader.fragmentShader.replace('#include <alphatest_fragment>',`
   diffuseColor.a*=bladeCoverage;
   #include <alphatest_fragment>
  `).replace('#include <normal_fragment_begin>',`
   #include <normal_fragment_begin>
   vec3 skyward=normalize(mat3(viewMatrix)*vec3(0.,1.,0.));
   normal=normalize(normal*faceDirection*.32+skyward);
  `).replace('#include <opaque_fragment>',`
   // Darker roots tie each clump to the soil. Thin, sunlit tips
   // transmit a small amount of diffuse light in either direction.
   float exposed=smoothstep(.04,.75,bladeHeight);
   outgoingLight*=mix(.77,1.16,exposed);
   outgoingLight+=reflectedLight.indirectDiffuse*vec3(.17,.24,.1)*exposed;
   #include <opaque_fragment>
  `)
 }
 const geometry=grassSprays()
 const ranges=new T.InstancedBufferAttribute(new Float32Array(capacity),1)
 geometry.setAttribute('tuftReach',ranges.setUsage(T.DynamicDrawUsage))
 const mesh=new T.InstancedMesh(geometry,material,capacity)
 mesh.name='Горные луга'
 mesh.receiveShadow=true
 return mesh
}

function tiltGrass(mesh,dx,dz){
 const m=mesh.instanceMatrix.array,offset=(mesh.count-1)*16
 m[offset+1]=dx*m[offset]+dz*m[offset+2]
 m[offset+9]=dx*m[offset+8]+dz*m[offset+10]
}

// Short shoots fill the gaps between the larger clumps. One bent strip per
// shoot keeps this layer inexpensive even when the camera is at ground level.
function lowGrass(count){
 const positions=[],colours=[],indices=[]
 // Small rosettes share a root area but fan out at different heights.
 // Offset the centres and change the spread so no grid is visible from above.
 const groupSize=7,groups=Math.ceil(count/groupSize)
 for(let i=0;i<count;i++){
  const group=Math.floor(i/groupSize),member=i%groupSize
  const angle=group*2.399963+.35*Math.sin(group*5.24)
  const direction=angle+member*2.4+.32*Math.sin(i*2.63)
  const dx=Math.cos(direction),dz=Math.sin(direction)
  const radius=.5*Math.sqrt((group+.5)/groups)
  const root=.036+.045*(.5+.5*Math.sin(i*1.17))
  const x=Math.cos(angle)*radius+root*dx,z=Math.sin(angle)*radius+root*dz
  const height=.118+.156*(.5+.5*Math.cos(i*3.1))
  const width=.011+.009*(.5+.5*Math.sin(i*1.13))
  const lean=.069+.058*Math.sin(i*2.13)
  const index=positions.length/3
  const midX=x+dx*lean*.32,midZ=z+dz*lean*.32
  positions.push(x-width*dz,-.025,z+width*dx,x+width*dz,-.025,z-width*dx,
   midX-.65*width*dz,height*.54,midZ+.65*width*dx,
   midX+.65*width*dz,height*.54,midZ-.65*width*dx,x+dx*lean,height,z+dz*lean)
  indices.push(index,index+1,index+2,index+1,index+3,index+2,index+2,index+3,index+4)
  const tint=.86+.14*Math.cos(i*4.3)
  for(const light of [.48,.52,.91,.94,1.34])colours.push(tint*light*.86,tint*light,tint*light*.76)
 }
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 geometry.setAttribute('color',new T.Float32BufferAttribute(colours,3))
 geometry.setIndex(indices)
 geometry.computeVertexNormals()
 return geometry
}

function wildflower(){
 const points=[],colors=[],indices=[]
 function vertex(x,y,z,color){
  points.push(x,y,z)
  colors.push(...color)
  return points.length/3-1
 }
 const stalk=[.08,.48,.08],petal=[1,1,.92],heart=[1,.65,.07]
 const center=vertex(.04,.86,0,heart)
 // Two crossed stem strips. The bottom extends below the ground plane.
 for(const [x,z] of [[.03,0],[0,.03]]){
  const a=vertex(-x,-.09,-z,stalk),b=vertex(x,-.09,z,stalk)
  const c=vertex(.04-x*.5,.86,-z*.5,stalk),d=vertex(.04+x*.5,.86,z*.5,stalk)
  indices.push(a,b,c,c,b,d)
 }
 for(let i=0;i<5;i++){
  const angle=i*Math.PI*.4,dx=Math.cos(angle),dz=Math.sin(angle)
  const tip=vertex(.04+.48*dx,.97+.03*Math.sin(i*3),.48*dz,petal)
  const a=vertex(.04+.29*dx-.18*dz,.92,.29*dz+.18*dx,petal)
  const b=vertex(.04+.29*dx+.18*dz,.92,.29*dz-.18*dx,petal)
  indices.push(center,a,b,a,tip,b)
 }
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(points,3))
 geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 geometry.setIndex(indices)
 geometry.computeVertexNormals()
 return geometry
}

// Reuse the same local population as the camera moves. The seed comes
// from the terrain cell, so returning to it restores the same vegetation.
export function slopeLife(scene,height,mobile,treeNearby){
 const side=mobile?13:19,capacity=side*side
 const object=new T.Object3D(),tint=new T.Color()
 const fir=hillsideFir()
 const trees=new T.InstancedMesh(fir,hillsideFirMaterial(),capacity)
 trees.name='Горные ели · склоны'
 // Only the upper faces collect snow. Keep the exposed bark and shaded
 // undersides intact when the season changes without moving the trees.
 const {color,normal,position}=fir.attributes
 const summer=color.array.slice(),snow=new T.Color('#e0e9e8')
 let snowCover=false
 function setSnow(winter){
  if(snowCover===winter)return
  snowCover=winter
  color.array.set(summer)
  if(winter)for(let i=0;i<color.count;i++){
   if(position.getY(i)<.28||normal.getY(i)<.3)continue
   tint.fromBufferAttribute(color,i).lerp(snow,.85*normal.getY(i))
   color.setXYZ(i,tint.r,tint.g,tint.b)
  }
  color.needsUpdate=true
 }
 // Lift the crown above the soil, keeping the forked roots embedded.
 // Low thickets used to lose most of their volume below the hillside.
 const crown=gardenCrown(1).translate(0,.28,0)
 const {position:points,uv}=crown.attributes
 for(let i=0;i<points.count;i++){
  if(uv.getX(i)<.005&&points.getY(i)<.15)points.setY(i,-.1)
 }
 const shrubs=new T.InstancedMesh(crown,gardenMaterial(),capacity*3)
 shrubs.name='Горные кустарники'
 shrubs.receiveShadow=true
 const flowers=new T.InstancedMesh(wildflower(),new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),capacity*4)
 flowers.name='Горные цветы'
 const clock={value:0},reach=mobile?94:154
 const maxReach=mobile?11:17,bladeReach={value:maxReach}
 const grass=meadow(mobile?1150:3400,reach,clock,bladeReach)
 const blades=new T.InstancedMesh(bladeGeometry(mobile?24:36),bladeMaterial(clock,bladeReach),mobile?110:240)
 blades.name='Горные травинки'
 blades.receiveShadow=true
 const lawnReach=mobile?8:12
 const lawnStep=mobile?1:.88
 const lawn=new T.InstancedMesh(lowGrass(mobile?42:70),bladeMaterial(clock,lawnReach),mobile?260:700)
 lawn.name='Низкая трава'
 lawn.receiveShadow=true
 const layers=[trees,shrubs,flowers]
 for(const mesh of [...layers,grass,blades,lawn]){
  mesh.frustumCulled=false
  mesh.visible=false
  mesh.count=0
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
  scene.add(mesh)
 }
 function put(mesh,x,y,z,w,h,color,angle=0,depth=w){
  object.position.set(x,y,z)
  object.scale.set(w,h,depth)
  object.rotation.y=angle
  object.updateMatrix()
  mesh.setMatrixAt(mesh.count,object.matrix)
  mesh.setColorAt(mesh.count++,tint.set(color))
 }
 function update(mesh){
  mesh.visible=mesh.count>0
  for(const attr of [mesh.instanceMatrix,mesh.instanceColor]){
   if(!attr||!mesh.count)continue
   attr.clearUpdateRanges()
   attr.addUpdateRange(0,mesh.count*attr.itemSize)
   attr.needsUpdate=true
  }
 }
 const blocked=(x,z)=>roadAt(x,z,8,true)||resortPlantBlocked(x,z)
 const step=mobile?6.5:6.35,range=reach+12
 const close=mobile?19:29,mid=mobile?36:58
 const tuftReach=grass.geometry.attributes.tuftReach
 const shade=new T.Color(),dry=new T.Color(),green=new T.Color()
 const bushGreen=new T.Color(),bushDry=new T.Color()
 function plantGrass(x,y,z,size,angle,distance,dx,dz){
  if(grass.count>=grass.instanceMatrix.count)return
  tuftReach.setX(grass.count,distance)
  put(grass,x,y,z,1.65*size,.74*size,shade,angle)
  // Align both axes of the clump with the ground tangent. On the uphill
  // side this keeps the blades visible, while the downhill roots stay buried.
  tiltGrass(grass,dx,dz)
 }
 const extent=Math.ceil(range/step)
 // The visible window moves in 12 m increments. Reuse the overlapping
 // cells, including empty ones, instead of testing the same slopes again.
 let cells=new Map()
 function tuft(a,b){
  const seed=Math.imul(a,7717)^Math.imul(b,491)
  const u=step*(a+.43*Math.sin(seed*1.7)),v=step*(b+.43*Math.cos(seed*2.1))
  const patch=.48*Math.sin(u*.27+Math.cos(v*.14))+.32*Math.cos(v*.19-u*.08)+.2*Math.sin(seed)
  if(patch<-.56||blocked(u,v))return null
  const h=height(u,v)
  if(!Number.isFinite(h)||h>1520)return null
  const dx=height(u+1,v)-h,dz=height(u,v+1)-h
  if(!Number.isFinite(dx+dz)||Math.hypot(dx,dz)>.69)return null
  // Dry, exposed ridges carry short straw-coloured grass. Shaded folds
  // support denser green patches. The terrain heights are relative to 880 m.
  const exposure=T.MathUtils.smoothstep(h,900,1520)
  const moisture=T.MathUtils.clamp(.55+.42*patch-.47*dz-.32*exposure,0,1)
  const size=.78+.19*Math.sin(seed*3.2)+.25*moisture
  return {seed,u,v,h,size,moisture,dx,dz}
 }
 // Keep the same plant positions when the camera crosses a cell boundary.
 // Only the newly exposed strip needs terrain and obstacle queries.
 let lawnKey='',lawnCells=new Map()
 function growLawn(x,z,season,altitude){
  const visible=season!=='winter'&&altitude<lawnReach
  lawn.visible=visible&&lawn.count>0
  if(!visible)return
  const i=Math.round(x/lawnStep),j=Math.round(z/lawnStep)
  const key=i+','+j+season
  if(key===lawnKey)return
  lawnKey=key
  lawn.count=0
  const cells=new Map(),limit=lawnReach+1,extent=Math.ceil(limit/lawnStep)
  for(let a=i-extent;a<=i+extent;a++)for(let b=j-extent;b<=j+extent;b++){
   if((a-i)**2+(b-j)**2>(limit/lawnStep)**2)continue
   const cell=a*65536+b
   let plant=lawnCells.get(cell)
   if(plant===undefined){
    const seed=Math.imul(a,7717)^Math.imul(b,491)
    const u=(a+.24*Math.sin(seed*1.31))*lawnStep,v=(b+.24*Math.cos(seed*1.72))*lawnStep
    const patch=.54*Math.sin(u*.41+Math.cos(v*.16))+.46*Math.cos(v*.32-u*.26)
    plant=null
    if(patch>-.82&&!blocked(u,v)){
     const h=height(u,v)
     if(Number.isFinite(h)&&h<1520){
      const dx=2*(height(u+.5,v)-h),dz=2*(height(u,v+.5)-h)
      if(Math.hypot(dx,dz)<.58)plant={u,v,h,dx,dz,seed,patch}
     }
    }
   }
   cells.set(cell,plant)
   if(!plant)continue
   const {u,v,h,dx,dz,seed,patch}=plant
   const damp=T.MathUtils.clamp(.71+.29*patch-.26*dz-.35*T.MathUtils.smoothstep(h,900,1520),0,1)
   const width=lawnStep*(1.09+.18*Math.sin(seed))
   shade.copy(green).lerp(dry,(1-damp)**2).multiplyScalar(.87+.28*damp)
   const growth=.87+.45*damp+.2*Math.sin(seed*1.2)
   put(lawn,u,h,v,width,growth,shade,seed*2.4)
   tiltGrass(lawn,dx,dz)
  }
  lawnCells=cells
  update(lawn)
 }
 let meadowKey=''
 // Keep the detailed ring centred on the camera even between the 12 m
 // meadow updates. Copy the original clumps, including slope and tint,
 // so that neither the roots nor the wind jump when switching levels.
 let bladeKey=''
 const matrix=new T.Matrix4()
 function growBlades(x,y,z){
  const i=Math.round(x/4),j=Math.round(y/4),k=Math.round(z/4)
  const key=i+','+j+','+k
  if(key===bladeKey)return
  bladeKey=key
  const near=[],m=grass.instanceMatrix.array
  for(let n=0;n<grass.count;n++){
   const offset=n*16
   const distance=(m[offset+12]-i*4)**2+(m[offset+13]-j*4)**2+(m[offset+14]-k*4)**2
   if(distance<(maxReach+4)**2)near.push({n,distance})
  }
  near.sort((a,b)=>a.distance-b.distance)
  blades.count=Math.min(near.length,blades.instanceMatrix.count)
  // If the budget fills, finish the fade before the first omitted root.
  // The eye can move at most sqrt(3)*2 m within its current 4 m cell.
  const omitted=near[blades.count]
  bladeReach.value=omitted?Math.min(maxReach,Math.sqrt(omitted.distance)-4):maxReach
  for(let n=0;n<blades.count;n++){
   const source=near[n].n
   grass.getMatrixAt(source,matrix)
   grass.getColorAt(source,tint)
   blades.setMatrixAt(n,matrix)
   blades.setColorAt(n,tint)
  }
  update(blades)
 }
 function growGrass(x,y,z,season,altitude){
  const visible=season!=='winter'&&altitude<reach
  grass.visible=visible&&grass.count>0
  blades.visible=visible&&blades.count>0
  if(!visible)return
  const i=Math.round(x/12),j=Math.round(z/12),k=Math.round(y/12)
  const key=i+','+j+','+k+season
  if(key===meadowKey)return growBlades(x,y,z)
  meadowKey=key
  grass.count=0
  const active=new Map()
  const spring=season==='spring',fall=season==='fall'
  green.set(fall?'#907a37':spring?'#86bc37':'#589c32')
  dry.set(fall?'#c3a05d':spring?'#a9b865':'#a9a34d')
  const first=Math.floor(i*12/step),second=Math.floor(j*12/step)
  const nearby=[]
  for(let a=first-extent;a<=first+extent;a++){
   for(let b=second-extent;b<=second+extent;b++){
    const cell=a*65536+b
    const item=cells.has(cell)?cells.get(cell):tuft(a,b)
    active.set(cell,item)
    if(!item)continue
    const {seed,u,v,h,size,moisture,dx,dz}=item
    const distance=(u-i*12)**2+(v-j*12)**2+(h-k*12)**2
    if(distance>range*range)continue
    shade.copy(green).lerp(dry,(1-moisture)**2)
    plantGrass(u,h,v,size,seed*2.4,reach,dx,dz)
    if(distance<(mid+13)**2)nearby.push({item,distance})
   }
  }
  // Reserve the distant layer first, then fill the foreground with
  // staggered, overlapping shoots. Each shoot has its own ground contact.
  nearby.sort((a,b)=>a.distance-b.distance)
  for(const {item,distance} of nearby){
   const {u,v,h,seed,size,moisture,dx,dz}=item
   const count=distance<(close+13)**2?16+Math.floor(11*moisture):3
   for(let n=0;n<count;n++){
    const angle=seed*2.4+n*2.4
    const radius=.76+.66*Math.sqrt(n)
    const px=u+radius*Math.cos(angle),pz=v+radius*Math.sin(angle)
    if(blocked(px,pz))continue
    const level=height(px,pz)
    if(!Number.isFinite(level)||level>1520||Math.abs(level-h)>.69*radius)continue
    const growth=.86+.2*Math.sin(seed+n*7.3)
    shade.copy(green).lerp(dry,(1-moisture)**2)
    shade.multiplyScalar(.92+.16*Math.cos(n*3.7+seed))
    plantGrass(px,level,pz,size*growth,angle+.36,n<2?mid:close,dx,dz)
   }
  }
  cells=active
  tuftReach.clearUpdateRanges()
  tuftReach.addUpdateRange(0,grass.count)
  tuftReach.needsUpdate=true
  update(grass)
  bladeKey=''
  growBlades(x,y,z)
 }
 let last=''
 return (cam,season,enabled,time=0)=>{
  const {x,z,y}=cam.position
  const local=enabled&&(inHighlands(x,z)||inGum(x,z)||inElbrus(x,z))
  const altitude=local?y-height(x,z):Infinity
  const visible=altitude<1150
  for(const mesh of layers)mesh.visible=visible&&mesh.count>0
  grass.visible=false
  blades.visible=false
  lawn.visible=false
  if(!visible)return
  clock.value=time
  growGrass(x,y,z,season,altitude)
  growLawn(x,z,season,altitude)
  const i=Math.round(x/75),j=Math.round(z/75)
  const key=i+','+j+season
  if(key===last)return
  last=key
  for(const mesh of layers)mesh.count=0
  const winter=season==='winter',fall=season==='fall'
  bushGreen.set(winter?'#788879':fall?'#a87035':season==='spring'?'#56803c':'#4b702f')
  bushDry.set(winter?'#788879':fall?'#cc963c':'#8e8346')
  setSnow(winter)
  for(let a=i-side/2+.5;a<i+side/2;a++){
   for(let b=j-side/2+.5;b<j+side/2;b++){
    const seed=Math.imul(a,7717)^Math.imul(b,491)
    const u=a*75+29*Math.sin(seed*23),v=b*75+29*Math.cos(seed*7)
    if(roadAt(u,v,24,true)||resortPlantBlocked(u,v))continue
    const h=height(u,v)
    if(!Number.isFinite(h)||h>1520)continue
    const dx=height(u+3,v)-height(u-3,v),dz=height(u,v+3)-height(u,v-3)
    if(!Number.isFinite(dx+dz)||Math.hypot(dx,dz)>5.4)continue
    const cover=Math.sin(u*.009+Math.cos(v*.023))+Math.cos(v*.012)
    const size=.55+.45*Math.abs(Math.sin(seed))
    if(h<1230&&cover>.5&&!treeNearby?.(u,v)){
     const green=fall&&seed%3===0?'#f3c68d':winter?'#ffffff':'#dce6d6'
     put(trees,u,h,v,12*size,11.4*size,green,seed*2.4)
    }else{
     // A taller inner bush and two lower, spreading neighbours form a
     // thicket. Stagger their directions instead of lining up three copies.
     const drySlope=T.MathUtils.clamp((h-730)/760+dz*.1,0,1)
     const color=shade.copy(bushGreen).lerp(bushDry,drySlope)
     const angle=seed*2.4,spread=3*size
     put(shrubs,u,h,v,spread,spread*(.8+.14*Math.sin(seed)),color,angle,spread*.83)
     for(const side of [-1,1]){
      const direction=angle+side*(1.16+.28*Math.sin(seed+side))
      const radius=spread*(.64+.16*Math.sin(seed*1.2+side))
      const px=u+radius*Math.sin(direction),pz=v+radius*Math.cos(direction)
      const level=height(px,pz)
      if(Math.abs(level-h)<1.5&&!blocked(px,pz)){
       const scale=spread*(.58+.18*Math.sin(seed+side))
       color.copy(bushGreen).lerp(bushDry,drySlope).multiplyScalar(.89+.14*Math.sin(seed+side))
       put(shrubs,px,level,pz,scale,scale*.82,color,direction,scale*.86)
      }
     }
     if(!winter&&!fall&&Math.hypot(u-x,v-z)<250){
      for(let k=0;k<4;k++){
       const s=u+Math.sin(seed+k)*1.7,t=v+Math.cos(seed+k)*1.7
       const y=height(s,t)
       if(Number.isFinite(y)&&!blocked(s,t))put(flowers,s,y,t,.18,.28+.08*Math.sin(seed+k),k%2?'#ffcd39':'#df96b2',seed+k)
      }
     }
    }
   }
  }
  for(const mesh of layers)update(mesh)
 }
}
