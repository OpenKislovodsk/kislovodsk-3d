import * as T from './three.module.min.js'
import {bladeGeometry,bladeMaterial} from './grass-blades.js?v=21320'
import {reliefNoise} from './relief-noise.js?v=206'
import {applyBark} from './bark.js?v=1'
import {rockMaterial} from './crags.js?v=16'
import {canopyGeometry,canopyMaterial,treeVariation} from './canopy.js?v=21320'
import {gardenCrown,gardenMaterial,parkShrub} from './garden-crowns.js?v=8'
import {signPlate,signMaterial} from './road-signs.js?v=1'
import {architectureMaterial} from './architecture-material.js?v=5'
import {cityParts} from './tiles.js?v=521'
import {PackedValues} from './packed-values.js?v=2120'
import {dropCanvas} from './memory-diet.js?v=2125'
const {cos,sin,PI,floor,hypot,max,min}=Math
// Keep both ends on the original attachment points. The lower rings form
// buttress roots, while the middle rings bend around the axis of the tree.
function woodGeometry(branch){
 const rings=branch?[0,.5,1]:[0,.07,.15,.47,.76,1]
 const sides=branch?6:10
 const g=new T.CylinderGeometry(.5,.5,1,sides,rings.length-1,true)
 const pos=g.attributes.position,uv=g.attributes.uv
 for(let i=0;i<pos.count;i++){
  const t=rings[Math.round(uv.getY(i)*(rings.length-1))]
  const angle=uv.getX(i)*2*PI
  const root=branch?0:max(0,1-t/.16)
  const bend=sin(t*PI)
  const taper=branch?1.12-.48*t:1.04-.28*t
  const width=taper+.065*sin(3*angle+4*t)+root*(.36+.22*cos(5*angle))
  const x=pos.getX(i)*width+.14*bend
  const z=pos.getZ(i)*width-.08*sin(t*2*PI)
  pos.setXYZ(i,x,t-.5-root*.012,z)
  uv.setY(i,t)
 }
 g.computeVertexNormals()
 return g
}

// Five pointed petals and a raised centre instead of a solid flower ball.
function shrubFlower(){
 const pos=[],rgb=[]
 for(let i=0;i<5;i++){
  const a=i*2*PI/5,x=cos(a),z=sin(a)
  const tip=[x*.46,.09,z*.46],left=[x*.29-z*.23,.02,z*.29+x*.23]
  const right=[x*.29+z*.23,.02,z*.29-x*.23]
  const mid=[x*.19,-.08,z*.19],centre=[0,.16,0]
  pos.push(0,0,0,...left,...mid,...mid,...left,...tip,...mid,...tip,...right,...mid,...right,0,0,0)
  pos.push(...centre,.087*x,0,.087*z,.087*cos(a+2*PI/5),0,.087*sin(a+2*PI/5))
  for(let n=0;n<12;n++)rgb.push(1,.97,.9)
  for(let n=0;n<3;n++)rgb.push(1,.52,.08)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 g.computeVertexNormals()
 return g
}

function barkMaterial(){
 const material=new T.MeshLambertMaterial()
 material.onBeforeCompile=shader=>{
  shader.uniforms.barkGrain={value:reliefNoise()}
  shader.vertexShader='varying vec2 barkUV;\n'+shader.vertexShader.replace('#include <uv_vertex>',`
   #include <uv_vertex>
   barkUV=uv+vec2(instanceMatrix[3].x,instanceMatrix[3].z)*.03;
  `)
  shader.fragmentShader='varying vec2 barkUV; uniform sampler2D barkGrain;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   float ridges=texture2D(barkGrain,barkUV*vec2(2.,.38)).r;
   float cracks=texture2D(barkGrain,barkUV*vec2(5.,1.4)).r;
   diffuseColor.rgb*=.62+.52*ridges+.24*cracks;
  `)
  applyBark(shader)
 }
 return material
}

// Small architectural parts are batched by neighbourhood, material and level of detail.
export function studio(scene,record,compact=false){
 const geometries={ringRoof:new T.CylinderGeometry(.18,.5,1,16),mansard:new T.CylinderGeometry(.33,.5,1,4).rotateY(PI/4).scale(1.414,1,1.414),box:new T.BoxGeometry(),cyl:new T.CylinderGeometry(.5,.5,1,16),spire:new T.ConeGeometry(.5,1,12),pyr:new T.ConeGeometry(.5,1,4).rotateY(PI/4).scale(1.414,1,1.414),orb:new T.SphereGeometry(.5,12,8),stone:new T.DodecahedronGeometry(.5,0),hedge:new T.IcosahedronGeometry(.5,0),cup:new T.CylinderGeometry(.5,.32,1,16)}
 const batches=new Map(),tmp=new T.Object3D(),materials=new Map(),signs=[],seats=[],roadSigns=[]
 const indoorLayers=new Set(['apart','private','spa','hotel','public'])
 let litIndex=0,label=null
 // Parts repeat a small palette. Parse each paint once.
 const palette=new Map()
 function colour(col){
  if(col?.isColor)return col
  let c=palette.get(col)
  if(!c)palette.set(col,c=new T.Color(col))
  return c
 }
 let layer='land',far=1550
 function level(key,distance=1550){layer=key;far=distance}
 function insert(geo,matrix,col,lit,detail){
   const px=matrix[12],pz=matrix[14],size=geo==='parkShrub'?36:far<=900?465:1180
   if(geo==='shrubFlower'&&!geometries[geo]){
    geometries[geo]=shrubFlower()
    materials.set(geo,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}))
   }
   if(geo==='parkShrub'&&!geometries[geo]){
    geometries.parkShrub=parkShrub(1)
    geometries.shrubMiddle=parkShrub(3)
    if(!compact)geometries.shrubNear=parkShrub(4)
    materials.set(geo,gardenMaterial(true))
   }
   if((geo==='trunk'||geo==='branch')&&!geometries[geo]){
    geometries[geo]=woodGeometry(geo==='branch')
    materials.set(geo,barkMaterial())
   }
   if(geo==='roadSign'){
    if(!geometries[geo]){
     geometries[geo]=signPlate()
     if(!record)materials.set(geo,signMaterial(compact))
    }
    roadSigns.push([px,pz])
   }
   if(geo==='parkGrass'&&!geometries[geo]){
    geometries[geo]=bladeGeometry(compact?8:12)
    materials.set(geo,bladeMaterial({value:0},46))
   }
   if(record)return record.part(geo,geometries[geo],matrix,col,layer,far,lit,detail?.name)
   if(lit&&indoorLayers.has(layer)&&litIndex++%5)lit+=10
   const c=colour(col)
   // Older streets use green dodecahedra for entire crowns. Keep the
   // placement and size, and leave actual stonework and flowers alone.
   if(geo==='stone'&&matrix[5]>2&&c.g>c.r*1.24&&c.g>c.b*1.36)geo='foliage'
   if(geo==='hedge'&&matrix[5]>1.55&&matrix[0]**2+matrix[2]**2>2.25)geo='crown'
   let key=`${geo}/${layer}/${lit}/${far}/${floor(px/size)}/${floor(pz/size)}`
   const finishPart=detail&&!lit&&(geo==='box'||geo==='orb')?detail:null
   if(finishPart)key+='/'+finishPart.name
   if(!batches.has(key))batches.set(key,{geo,layer,far,lit,finishPart,matrices:new PackedValues(Float32Array,compact?1024:256),rgb:new PackedValues(compact?Uint8Array:Float32Array,compact?192:48)})
   let bucket=batches.get(key)
   if(label){
    bucket.labels??=[]
    bucket.labels[bucket.matrices.length/16]=label
   }
   bucket.matrices.append(matrix)
   if(compact)bucket.rgb.push(Math.round(c.r*255),Math.round(c.g*255),Math.round(c.b*255))
   else bucket.rgb.push(c.r,c.g,c.b)
 }
 function place(x,y,z,a=0,scale=1,detail=null){
  let co=cos(a),si=sin(a)
  function world(u,v,w){return [x+(co*u-si*w)*scale,y+v*scale,z+(si*u+co*w)*scale]}
  function part(geo,u,v,w,l,h,d,col,b=0,roll=0,lit=0,tilt=0){
   if(!(l>0&&h>0&&d>0))return
   let [px,py,pz]=world(u,v,w)
   tmp.position.set(px,py,pz);tmp.scale.set(l*scale,h*scale,d*scale);tmp.rotation.set(tilt,-a-b,roll,'YXZ');tmp.updateMatrix()
   insert(geo,tmp.matrix.elements,col,lit,detail)
  }
  const box=(...v)=>part('box',...v),cyl=(u,v,w,d,h,c,glow=0)=>part('cyl',u,v,w,d,h,d,c,0,0,glow)
  function trunk(u,v,w,d,h,c){
   part('trunk',u,v,w,d,h,d,c)
  }
  function branch(x1,y1,z1,x2,y2,z2,w,c){
   const dx=x2-x1,dy=y2-y1,dz=z2-z1
   part('branch',(x1+x2)/2,(y1+y2)/2,(z1+z2)/2,w,hypot(dx,dy,dz)+.015,w,c,
    Math.atan2(dz,dx),-Math.atan2(hypot(dx,dz),dy))
  }
  function rod(x1,y1,z1,x2,y2,z2,w,c,glow=0){
   let dx=x2-x1,dy=y2-y1,dz=z2-z1
   box((x1+x2)/2,(y1+y2)/2,(z1+z2)/2,hypot(dx,dy,dz)+.015,w,w,c,Math.atan2(dz,dx),Math.atan2(dy,hypot(dx,dz)),glow)
  }
  function frame(u,v,w,b=0){return place(...world(u,v,w),a+b,scale,detail)}
  function sign(u,v,w,l,h,text,ink='#61412a',bg='#fff3d4',fit=false,roll=0){
   if(record)return record.sign(layer,far,...world(u,v,w),a,l,h,text,ink,bg)
   const draw=()=>{
    let can=document.createElement('canvas');can.width=fit?Math.round(96*l/h):512;can.height=96
    let c=can.getContext('2d');c.fillStyle=bg;c.fillRect(0,0,can.width,96);c.fillStyle=ink;c.textAlign='center';c.font='600 63px Arial';c.fillText(text,can.width/2,69,can.width*.947)
    let tx=new T.CanvasTexture(can);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=4
    if(!compact)dropCanvas(tx)
    return tx
   }
   const material=new T.MeshBasicMaterial({map:null})
   const m=new T.Mesh(new T.PlaneGeometry(l,h),material)
   m.position.set(...world(u,v,w));m.rotation.set(0,-a,roll,'YXZ');scene.add(m)
   signs.push({m,layer,draw})
  }
  function seat(u,v,w){
   const [x,top,z]=world(u,v,w)
   seats.push({x,z,top,yaw:-a})
  }
  return {part,box,cyl,rod,trunk,branch,frame,world,sign,seat}
 }
 // Reuse the forest geometry for the individually placed boulevard trees.
 function conifer(p,height,seed,detail=false){
  const kind=seed%3?'spruce':'fir'
  const radius=height*((detail?.21:.24)+.035*sin(seed))
  tree(p,kind,height,radius,seed,detail)
 }
 // Planted rows keep the surveyed foot position and the available
 // crown width. Reuse a single mesh per species across street modules.
 function tree(p,kind,height,radius,seed=0,detail=false){
  const near=detail&&!compact
  const key=near?kind+'Near':kind
  geometries[key]??=canopyGeometry(kind,near)
  const [x,,z]=p.world(0,0,0)
  const variation=treeVariation(x,z,seed)
  const aspect=((variation>>>16)&255)/255-.5
  const lean=(variation>>>24)/255-.5
  const width=radius*(1+.16*aspect),depth=radius*(1-.16*aspect)
  const tint=seed%3===0?0xe3ebd6:0xffffff
  p.part(key,0,0,0,width,height,depth,tint,seed*2.4,0,0,lean*.086)
 }
 function avenueTree(p,seed){
  tree(p,seed%3?'ash':'beech',5.2+.32*sin(seed),2.14,seed,true)
 }
 function setWinter(winter){
  geometries.parkGrass?.setDrawRange(0,winter?0:Infinity)
  geometries.shrubFlower?.setDrawRange(0,winter?0:Infinity)
  for(const name of ['parkShrub','shrubMiddle','shrubNear']){
   const geo=geometries[name]
   if(geo)geo.setDrawRange(0,winter?geo.userData.woodCount:Infinity)
  }
  for(const kind of ['ash','beech','birch','ashNear','beechNear','birchNear']){
   const g=geometries[kind]
   if(g)g.setDrawRange(0,winter?g.userData.woodCount:g.attributes.position.count)
  }
 }
 const groups=[]
 function finish(){
  for(let [batch,{geo,layer,far,lit,finishPart,matrices,rgb,labels}] of batches){
   // Let go of each collected batch at once, not after the last one.
   batches.delete(batch)
   // Separate building windows from lamps even if they use the same tint.
   const indoor=indoorLayers.has(layer)
   const tree=!!geometries[geo]?.attributes.leafUV
   const key=tree||geo==='roadSign'||geo==='shrubFlower'||geo==='parkShrub'||geo==='parkGrass'||geo==='trunk'||geo==='branch'||geo.startsWith('outcrop')||geo==='crown'||geo==='foliage'||geo==='hillsideFir'?geo:indoor&&!lit?'walls':indoor?-lit:lit
   if((key==='crown'||key==='foliage')&&!geometries[key]){
    geometries[key]=gardenCrown(key==='foliage'?1:2)
    materials.set(key,gardenMaterial())
   }
   if(tree&&!materials.has(key))materials.set(key,canopyMaterial(geo.startsWith('pine')))
   if(geo.startsWith('outcrop')&&!materials.has(key))materials.set(key,rockMaterial())
   if(!materials.has(key)){
    const surface=new T.MeshLambertMaterial({color:0xffffff,vertexColors:!!geometries[geo].attributes.color})
    materials.set(key,key==='walls'?architectureMaterial(surface):surface)
   }
   let surface=materials.get(key)
   if(finishPart){surface=surface.clone();finishPart(surface,geo)}
   const m=new T.InstancedMesh(geometries[geo],surface,matrices.length/16)
   matrices.take(m.instanceMatrix.array)
   m.instanceColor=new T.InstancedBufferAttribute(rgb.take(),3,compact)
   if(geo==='box'&&indoorLayers.has(layer))m.userData.buildingParts=true
   if(key==='walls')m.userData.roofParts=true
   if(labels)m.userData.labels=labels
   m.castShadow=geo!=='roadSign'&&geo!=='parkGrass'&&geo!=='shrubFlower'&&geo!=='parkShrub'&&(far>900||layer==='trees')&&layer!=='water'&&!lit;m.receiveShadow=true;m.computeBoundingSphere()
   const parts=cityParts(m)
   for(const part of parts){part.userData.staticCity=true;part.matrixAutoUpdate=false;scene.add(part)}
   groups.push({parts,layer,far,bounds:m.boundingSphere,shrub:geo==='parkShrub'})
  }
  batches.clear()
 }
 function update(x,z,d,on,night,buildingLight,late,range=1){
  const show={other:on.houses&&on.other,redEagle:on.redEagle!==false,bronzeEagle:on.bronzeEagle!==false,land:true,water:true,trees:on.trees,lamps:on.lights,apart:on.houses&&on.apart,private:on.houses&&on.private,spa:on.houses&&on.spa,hotel:on.houses&&on.hotel,public:on.houses&&on.public}
  for(let [key,m] of materials)if(typeof key==='number'&&key){
   const warm=Math.abs(key)%10===2
   m.emissive.set(warm?'#ffcd70':'#ffe6b4')
   m.emissiveIntensity=(key<0?buildingLight:night)*(key<-10?1-late:1)*(warm?1.5:.85)
  }
  for(const group of groups){
   const {parts,layer,far,bounds,shrub}=group,{center:c,radius:r}=bounds
   const visible=show[layer]&&d<far*2.7&&hypot(x-c.x,z-c.z)<r+min(far,330+d*1.12)*range
   if(shrub&&visible){
    // Each shrub group covers one 36 m square. Keep the same rooted
    // placements across levels and choose geometry once per group.
    const distance=hypot(x-c.x,z-c.z,d)
    const geometry=distance<45&&!compact?geometries.shrubNear:
     distance<(compact?36:92)?geometries.shrubMiddle:geometries.parkShrub
    for(const m of parts)m.geometry=geometry
   }
   // Most groups keep their state while the camera moves.
   if(group.visible===visible)continue
   group.visible=visible
   for(const m of parts)m.visible=visible
  }
  for(const {m,layer,draw} of signs){
   m.visible=!!show[layer]&&d<585&&hypot(x-m.position.x,z-m.position.z)<390
   if(m.visible===!!m.material.map)continue
   if(m.visible)m.material.map=draw()
   else{
    m.material.map.dispose()
    m.material.map=null
   }
   m.material.needsUpdate=true
  }
 }
 return {place,level,conifer,tree,avenueTree,setWinter,finish,update,insert,seats,roadSigns,identify(name){label=name},
  geometry(name,shape,material){
   geometries[name]=shape
   if(material)materials.set(name,material)
  }
 }
}
