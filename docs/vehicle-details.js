import * as T from './three.module.min.js'
import {plateGlyphs} from './plate-glyphs.js?v=1'

const {abs,atan2,cos,max,min,sin,PI}=Math
const letters='АВЕКМНОРСТУХ'
const columns=8,rows=17
const chironTiles=8
const regions=[
 ...Array(33).fill('26'),...Array(10).fill('126'),
 ...Array(2).fill(['09','07','15','06','95','05','08','23','93','123','193','61','161','761','30','34','134','01']).flat(),
 '77','97','99','177','197','199','777','797','977','50','90','150','190','750','790',
 '78','98','178','198','66','96','196','74','174','45','72','36','136','31','46',
 '71','62','57','68','76','33','40','52','152','16','716'
]
// Preserve the original 120 ordinary and eight Chiron registrations.
const ikarusTile=128,nivaTile=129
const ordinaryTiles=ikarusTile-chironTiles
export function plateTile(model,rank=0){
 if(model==='Ikarus-280')return ikarusTile
 if(model==='niva'||model==='Niva-Sport')return nivaTile
 const seed=Math.max(0,Math.min(1-Number.EPSILON,rank))
 return model?.startsWith('Bugatti_CHIRON_')?ordinaryTiles+Math.floor(seed*chironTiles):Math.floor(seed*ordinaryTiles)
}
export function plateRegion(tile){
 if(tile===ikarusTile)return '97'
 if(tile===nivaTile)return '09'
 return tile>=ordinaryTiles?(tile%2?'777':'95'):regions[(tile*17)%regions.length]
}

export function plateText(tile){
 if(tile===ikarusTile)return 'А001МР'
 if(tile===nivaTile)return 'Т818АУ'
 const number=String(1+(tile*313+437)%999).padStart(3,'0')
 return letters[tile%12]+number+letters[(tile*7+3)%12]+letters[(tile*11+5)%12]
}

function plateGlyphsFor(ctx){
 const outlines=new Map(Object.entries(plateGlyphs).map(([letter,[width,shape]])=>[letter,[width,new Path2D(shape)]]))
 return (letter,x,baseline,height)=>{
  const [width,path]=outlines.get(letter)
  ctx.save()
  ctx.translate(x-width*height/2000,baseline-height)
  ctx.scale(height/1000,height/1000)
  ctx.fill(path,'evenodd')
  ctx.restore()
 }
}

let atlas
function plateAtlas(){
 if(atlas)return atlas
 const canvas=document.createElement('canvas')
 canvas.width=columns*260;canvas.height=rows*56
 const ctx=canvas.getContext('2d')
 const glyph=plateGlyphsFor(ctx)
 for(let i=0;i<=nivaTile;i++){
  const text=plateText(i)
  const region=plateRegion(i),three=region.length===3
  const main=three?[53,113,167,220,279,334]:[58,121,176,230,294,350]
  const code=three?[403,441,479]:[428,472]
  const divider=three?372:392
  ctx.save()
  ctx.translate(i%columns*260,Math.floor(i/columns)*56)
  ctx.scale(.5,.5)
  ctx.fillStyle='#e8e8e3'
  ctx.beginPath();ctx.roundRect(0,0,520,112,15);ctx.fill()
  ctx.fillStyle='#202122'
  ctx.beginPath();ctx.roundRect(2,2,516,108,13);ctx.fill()
  ctx.fillStyle='#fbfbf6'
  ctx.beginPath();ctx.roundRect(6,6,divider-8,100,9);ctx.roundRect(divider+2,6,512-divider,100,9);ctx.fill()
  ctx.fillStyle='#171919'
  for(const [j,letter] of [...text].entries())glyph(letter,main[j],94,j>=1&&j<=3?76:58)
  for(const [j,digit] of [...region].entries())glyph(digit,code[j],71,58)
  for(const [j,letter] of [...'RUS'].entries())glyph(letter,412+j*18,98,20)
  ctx.fillRect(468,77,37,22)
  for(const [j,color] of ['#fafaf6','#204a9b','#c62636'].entries()){
   ctx.fillStyle=color;ctx.fillRect(469,78+j*7,35,7)
  }
  ctx.restore()
 }
 const tex=new T.CanvasTexture(canvas)
 tex.colorSpace=T.SRGBColorSpace
 tex.anisotropy=8
 atlas=tex
 return tex
}

// Type 4: a single 190 × 145 mm rear plate. Measured positions are in the
// rider's frame, with the tail along +Z. The same assembly is used in the yard.
const motorcycleMounts={
 'road-motorcycle':{number:'5732',letters:'КМ',region:'26',height:.608,depth:1.049,tilt:-.16},
 'enduro-motorcycle':{number:'1846',letters:'АР',region:'09',height:.817,depth:1.074,tilt:0}
}
const motorcycleTextures=new Map()
function motorcycleTexture(model){
 if(motorcycleTextures.has(model))return motorcycleTextures.get(model)
 const {number,letters,region}=motorcycleMounts[model]
 const canvas=document.createElement('canvas')
 canvas.width=380;canvas.height=290
 const ctx=canvas.getContext('2d'),glyph=plateGlyphsFor(ctx)
 ctx.scale(2,2)
 ctx.fillStyle='#171919'
 ctx.beginPath();ctx.roundRect(0,0,190,145,8);ctx.fill()
 ctx.fillStyle='#fbfbf6'
 ctx.beginPath();ctx.roundRect(3,3,184,139,6);ctx.fill()
 ctx.fillStyle='#171919'
 for(const [i,digit] of [...number].entries())glyph(digit,32+i*42,63,45)
 for(const [i,letter] of [...letters].entries())glyph(letter,33+i*49,126,45)
 ctx.fillRect(109,73,2,69)
 for(const [i,digit] of [...region].entries())glyph(digit,132+i*33,110,35)
 for(const [i,letter] of [...'RUS'].entries())glyph(letter,120+i*10,133,11)
 ctx.fillRect(149,120,32,16)
 for(const [i,color] of ['#fafaf6','#204a9b','#c62636'].entries()){
  ctx.fillStyle=color;ctx.fillRect(150,121+i*4.7,30,4.7)
 }
 const map=new T.CanvasTexture(canvas)
 map.colorSpace=T.SRGBColorSpace
 map.anisotropy=4
 motorcycleTextures.set(model,map)
 return map
}

export function motorcyclePlate(model){
 const mount=motorcycleMounts[model]
 if(!mount||typeof document==='undefined')return
 const {height,depth,tilt}=mount
 const group=new T.Group()
 group.name='Номер мотоцикла · '+model
 const holder=new T.MeshLambertMaterial({color:0x22262a})
 const hardware=new T.MeshLambertMaterial({color:0xa3a8ac})
 const panel=new T.Group()
 panel.position.set(0,height,depth)
 panel.rotation.x=tilt
 group.add(panel)
 const plate=new T.Mesh(new T.PlaneGeometry(.19,.145),new T.MeshLambertMaterial({map:motorcycleTexture(model)}))
 panel.add(plate)
 const backing=new T.Mesh(new T.BoxGeometry(.196,.151,.009),holder)
 backing.position.z=-.005
 panel.add(backing)
 const fastener=new T.CylinderGeometry(.004,.004,.004,8).rotateX(Math.PI/2)
 for(const side of [-1,1]){
  const bolt=new T.Mesh(fastener,hardware)
  bolt.position.set(side*.082,.057,.002)
  panel.add(bolt)
 }
 if(model==='enduro-motorcycle'){
  const stem=new T.Mesh(new T.BoxGeometry(.082,.149,.035),holder)
  stem.position.set(0,.939,1.049)
  group.add(stem)
 }else{
  const stem=new T.Mesh(new T.BoxGeometry(.082,.068,.052),holder)
  stem.position.set(0,.605,1.018)
  group.add(stem)
 }
 return group
}

function alloyFace(){
 const geometry=new T.BufferGeometry(),positions=[],colors=[]
 function triangle(a,b,c,tone){
  positions.push(...a,...b,...c)
  for(let i=0;i<3;i++)colors.push(tone,tone*.99,tone*.97)
 }
 const point=(r,a,z=0)=>[r*cos(a),r*sin(a),z]
 for(let i=0;i<48;i++){
  const a=i*PI/24,b=(i+1)*PI/24
  triangle(point(0,0),point(.97,a),point(.97,b),.042)
  const l=point(.91,a,.014),r=point(.91,b,.014),u=point(1,a,.014),v=point(1,b,.014)
  triangle(l,u,v,.48);triangle(l,v,r,.48)
  triangle(point(0,0,.027),point(.22,a,.025),point(.22,b,.025),.34)
 }
 for(let i=0;i<10;i++){
  const a=i*PI/5
  const l=point(.17,a-.105,.028),r=point(.17,a+.115,.028)
  const tip=point(.94,a+.14,.023),edge=point(.94,a+.23,.017)
  triangle(l,tip,edge,.54);triangle(l,edge,r,.39)
 }
 geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 geometry.computeVertexNormals()
 return geometry
}

// The imported cars are packed as one mesh. Locate the lower tyre arcs
// once per model to mount a rotating rim without altering the source GLB.
export function vehicleTrim(geometry,model){
 const [name,length,,width]=model
 const position=geometry.attributes.position,wheels=[]
 for(const side of [-1,1])for(const axle of [-1,1]){
  const tyre=[]
  for(let i=0;i<position.count;i++){
   const x=position.getX(i)*length,y=position.getY(i)*length,z=position.getZ(i)*length
   if(x*side>width*.30&&y<.17&&y>=-.015&&z*axle>length*.13&&abs(z)<length*.45)tyre.push([abs(x),z])
  }
  tyre.sort((a,b)=>a[1]-b[1])
  const n=tyre.length,lo=tyre[Math.floor(n*.05)]?.[1],hi=tyre[Math.floor(n*.95)]?.[1]
  const commercial=name==='minibus'||name==='delivery'
  const hub=Number.isFinite(lo)&&hi-lo>.1?(lo+hi)/2:axle*length*.3
  const radius=commercial?.388:max(.27,min(.4,(hi-lo||.5)*.62))
  const sides=tyre.filter(a=>abs(a[1]-hub)<radius).map(a=>a[0]).sort((a,b)=>a-b)
  const edge=sides.at(-1)??width*.48
  wheels.push([side*(edge+.016),radius,hub,radius*.69,side])
 }
 return {wheels,end:plateMounts(geometry,model)}
}

const plateHeights={'Lada-Priora':[.77,.42],'Volga-3110':[.77,.46],'GAZ-24':[.591,.282],BMW_X5_2020_e0cb9b7d5f:[.89,.422]}
export function plateMounts(geometry,[name,length,bodyHeight],heights){
 if(name==='mountain-bicycle'||name==='electric-kick-scooter')return []
 if(motorcycleMounts[name]){
  const {height,depth}=motorcycleMounts[name]
  return [[-1,height,-depth]]
 }
 const end=[],probes=[]
 for(const side of [-1,1]){
  const mount=heights||plateHeights[name]
  const y=mount?mount[side===1?1:0]:name==='GAZ-66'?(side<0?.831:.803):name==='niva'?(side<0?.728:.49):name==='Ikarus-280'?(side<0?.94:.73):name==='minibus'||name==='delivery'?.52:max(.35,min(.58,bodyHeight*.34))
  probes.push({side,y,mount,depth:0,points:[-.25,-.125,0,.125,.25].flatMap(x=>[-.054,0,.054].map(dy=>[x/length,(y+dy)/length]))})
 }
 // The outermost surface behind the plate. One pass over the triangles: a ray
 // cast per point used to stall the map for up to a second on a detailed car.
 const p=geometry.attributes.position.array,index=geometry.index.array
 for(let i=0;i<index.length;i+=3){
  const a=index[i]*3,b=index[i+1]*3,c=index[i+2]*3
  const ax=p[a],ay=p[a+1],bx=p[b],by=p[b+1],cx=p[c],cy=p[c+1]
  const x0=min(ax,bx,cx),x1=max(ax,bx,cx),y0=min(ay,by,cy),y1=max(ay,by,cy)
  if(x0>.26/length||x1<-.26/length)continue
  const det=(bx-ax)*(cy-ay)-(by-ay)*(cx-ax)
  if(!det)continue
  for(const probe of probes){
   if(y0>(probe.y+.055)/length||y1<(probe.y-.055)/length)continue
   for(const [x,y] of probe.points){
    if(x<x0||x>x1||y<y0||y>y1)continue
    const u=((x-ax)*(cy-ay)-(y-ay)*(cx-ax))/det,v=((bx-ax)*(y-ay)-(by-ay)*(x-ax))/det
    if(u<0||v<0||u+v>1)continue
    const z=p[a+2]+u*(p[b+2]-p[a+2])+v*(p[c+2]-p[a+2])
    probe.depth=max(probe.depth,z*length*probe.side)
   }
  }
 }
 for(const {side,y,mount,depth} of probes)end.push([side,y,side*(max(depth,length*.36)+(mount?.007:.022))])
 return end
}

// Glass is part of the baked colour mesh. The bakes use a handful of dark
// blue glass tones, always at least twice as blue as red. Tell them from the
// paint once on load and keep the answer in the otherwise unused vertex alpha.
// Judging the tone per pixel used to blacken every blue, grey or green car
// from the waistline up, bonnet, pillars and roof included.
const navyPaint={Lincoln_CONTINENTAL_2018_52d39390a0:[[9,18,31],[58,13,17]]}
// This source mesh has its windscreen and rear window painted over. Restore
// them as [z low, z high, half widths, heights] in metres, low edge first.
const paintedPanes={Porsche_TAYCAN_2020_875072396e:[[.99,.36,.64,.52,.9,1.21],[-1.72,-1.08,.6,.5,1.0,1.18]]}
export function markGlazing(geometry,[name,length,height]){
 const {position,color,lampPart}=geometry.attributes,n=color.count,size=color.itemSize
 const scale=color.normalized?1:255
 const rgba=new Uint8Array(n*4),repaint=navyPaint[name]
 let glass=0
 for(let i=0;i<n;i++){
  let r=color.array[i*size]*scale,g=color.array[i*size+1]*scale,b=color.array[i*size+2]*scale
  if(repaint&&max(abs(r-repaint[0][0]),abs(g-repaint[0][1]),abs(b-repaint[0][2]))<1.5)[r,g,b]=repaint[1]
  const level=position.getY(i)*length/height,z=position.getZ(i)
  // Overexposed shards in the scanned grille and bumpers of the estate.
  if(name==='Mercedes-Benz_E-Class_2018_da7dc289ae'&&abs(z)>.4&&min(r,g,b)>150)r=g=b=46
  const dark=b>8.5&&b<44&&b>=r*1.95&&g>r*1.3&&b>g*1.15
  // The bodies built for this map label their panes themselves.
  const pane=lampPart?lampPart.getX(i)===3:level>.5&&level<.985&&(dark||name==='Lexus_ES_2021_ec3a23f565'&&level>.68&&max(r,g,b)<1.5)
  if(pane)glass++
  rgba.set([Math.round(r),Math.round(g),Math.round(b),pane?0:255],i*4)
 }
 geometry.setAttribute('color',new T.BufferAttribute(rgba,4,true))
 return glass
}

// Keep the entire body opaque, window faces included. Only the fade animation
// may lower opacity. Reflect the sky without exposing the cabin.
export function tintGlazing(material,model){
 const [name,length,height]=model
 const old=material.onBeforeCompile,panes=paintedPanes[name]
 const restore=(panes||[]).map(p=>{
  const [z0,z1,w0,w1,y0,y1]=p.map(v=>(v/length).toFixed(5))
  return `{float t=(cabinPoint.z-(${z0}))/(${z1}-(${z0}));
   if(t>0.&&t<1.&&abs(cabinPoint.x)<mix(${w0},${w1},t)&&cabinPoint.y>mix(${y0},${y1},t)-.018)pane=true;}`
 }).join('\n')
 material.onBeforeCompile=shader=>{
  old.call(material,shader)
  shader.uniforms.carHeight={value:height/length}
  if(panes){
   shader.vertexShader='varying vec3 cabinPoint;\n'+shader.vertexShader
    .replace('#include <begin_vertex>','#include <begin_vertex>\ncabinPoint=position;')
   shader.fragmentShader='varying vec3 cabinPoint;\n'+shader.fragmentShader
  }
  shader.vertexShader='varying float glassLevel; uniform float carHeight;\n'+shader.vertexShader
   .replace('#include <begin_vertex>','#include <begin_vertex>\nglassLevel=position.y/carHeight;')
  shader.fragmentShader='varying float glassLevel;\n'+shader.fragmentShader
   .replace('#include <color_fragment>',`#include <color_fragment>
    bool pane=vColor.a<.5;
    ${restore}
    if(pane){
      float sky=clamp((glassLevel-.5)*2.2,0.,1.);
      diffuseColor.rgb=mix(vec3(.012,.022,.032),vec3(.046,.082,.108),sky*sky);
    }
    diffuseColor.a=1.0;`)
 }
 material.customProgramCacheKey=()=>'car-marked-glass-v1'+(panes?name:'')
}

// A garage vehicle has its own local frame, facing -Z instead of +Z.
export function driverPlates(body,car,geometry){
 if(typeof document==='undefined')return
 const mounts={
  BMW_X5_2020_e0cb9b7d5f:[.98,.46],
  Dodge_CHALLENGER_2018_25a0a63d9c:[.51,.49],
  Lamborghini_HURACAN_2021_196187b593:[.55,.29],
  'GAZ-24':[.57,.328],
  'UAZ-452':[.63,.62],
  'VAZ-2101':[.53,.49]
 }
 const end=geometry?plateMounts(geometry,car.spec,geometry.attributes.lampPart&&mounts[car.key]):[[-1,.68,-1.885],[1,.68,1.905]]
 const tile=plateTile(car.key,(car.length*.37)%1)
 const plane=new T.PlaneGeometry(.52,.112),uv=plane.attributes.uv
 for(let i=0;i<uv.count;i++)uv.setXY(i,(uv.getX(i)+tile%columns)/columns,(uv.getY(i)+rows-1-Math.floor(tile/columns))/rows)
 const material=new T.MeshLambertMaterial({map:plateAtlas(),alphaTest:.42,polygonOffset:true,polygonOffsetFactor:-1})
 let rearPlate
 for(const [side,y,z] of end){
  const plate=new T.Mesh(plane,material)
  plate.position.set(0,y,-z)
  plate.rotation.y=side>0?PI:0
  body.add(plate)
  if(side<0&&car.key==='Ikarus-280'){
   const pivot=car.length*.094
   rearPlate=angle=>{
    plate.rotation.y=-angle
    plate.position.x=(z+pivot)*sin(angle)
    plate.position.z=pivot-(z+pivot)*cos(angle)
   }
  }
 }
 return rearPlate
}

export function vehicleDetails(parent){
 if(typeof document==='undefined')return
 const holder=new T.Group(),capacity=480,dummy=new T.Object3D()
 parent.add(holder)
 function batch(geometry,material){
  const mesh=new T.InstancedMesh(geometry,material,capacity)
  mesh.count=0;mesh.frustumCulled=false
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
  holder.add(mesh)
  return mesh
 }
 const rims=batch(alloyFace(),new T.MeshLambertMaterial({vertexColors:true}))
 const plateGeometry=new T.PlaneGeometry(.52,.112)
 const plateCell=new T.InstancedBufferAttribute(new Float32Array(capacity*2),2)
 plateGeometry.setAttribute('plateCell',plateCell)
 const license=new T.MeshLambertMaterial({map:plateAtlas(),alphaTest:.42,polygonOffset:true,polygonOffsetFactor:-1})
 license.onBeforeCompile=shader=>{
  shader.vertexShader='attribute vec2 plateCell;\n'+shader.vertexShader
   .replace('#include <uv_vertex>',`#include <uv_vertex>\nvMapUv=(vMapUv+plateCell)/vec2(${columns}.0,${rows}.0);`)
 }
 const plates=batch(plateGeometry,license)
 const bikes=new Map()
 const world=new T.Matrix4(),local=new T.Matrix4(),axis=new T.Euler(0,0,0,'YXZ')
 function push(mesh,x,y,z,yaw,roll,scale){
  if(mesh.count>=capacity)return
  dummy.position.set(x,y,z);dummy.rotation.set(0,yaw,roll,'YXZ')
  dummy.scale.set(scale,scale,scale);dummy.updateMatrix()
  local.multiplyMatrices(world,dummy.matrix)
  mesh.setMatrixAt(mesh.count++,local)
 }
 function draw(car,x,y,z,yaw,slope,trim,eye,alpha,model,roll=car.roll||0){
  if(alpha<.7||(x-eye.x)**2+(z-eye.z)**2>65**2)return
  world.makeRotationFromEuler(axis.set(-slope,yaw,roll,'YXZ')).setPosition(x,y,z)
  for(const [u,h,v,r,side] of car.parked&&trim.authoredRims?[]:trim.wheels){
   const phase=(car.wheelTravel||0)/(r/.69)
   push(rims,u,h,v,side*PI/2,side*phase,r)
  }
  if(motorcycleMounts[model]){
   if(!bikes.has(model)){
    const plate=motorcyclePlate(model)
    plate.rotation.y=PI
    const mount=new T.Group()
    mount.matrixAutoUpdate=false
    mount.add(plate)
    holder.add(mount)
    bikes.set(model,mount)
   }
   const mount=bikes.get(model)
   mount.matrix.copy(world)
   mount.matrixWorldNeedsUpdate=true
   mount.visible=true
   return
  }
  const tile=plateTile(model,car.rankModel)
  for(const [side,h,v] of trim.end){
   if(plates.count>=capacity)break
   plateCell.setXY(plates.count,tile%columns,rows-1-Math.floor(tile/columns))
   const angle=side<0&&model==='Ikarus-280'?car.rearAngle||0:0
   const pivot=angle?car.model[1]*.094:0
   push(plates,(v+pivot)*sin(angle),h,(v+pivot)*cos(angle)-pivot,
    (side<0?PI:0)-angle,0,1)
  }
 }
 function finish(){
  for(const mesh of [rims,plates]){
   mesh.visible=mesh.count>0
   if(mesh.count) mesh.instanceMatrix.needsUpdate=true
  }
  if(plates.count)plateCell.needsUpdate=true
 }
 return {begin(){
  rims.count=plates.count=0
  for(const mount of bikes.values())mount.visible=false
 },draw,finish}
}
