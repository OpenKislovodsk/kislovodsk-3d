import * as T from './three.module.min.js'
import {plateGlyphs} from './plate-glyphs.js?v=1'

const {abs,atan2,cos,max,min,sin,PI}=Math
const letters='АВЕКМНОРСТУХ'
const columns=8,rows=16
const chironTiles=8
const regions=[
 ...Array(33).fill('26'),...Array(10).fill('126'),
 ...Array(2).fill(['09','07','15','06','95','05','08','23','93','123','193','61','161','761','30','34','134','01']).flat(),
 '77','97','99','177','197','199','777','797','977','50','90','150','190','750','790',
 '78','98','178','198','66','96','196','74','174','45','72','36','136','31','46',
 '71','62','57','68','76','33','40','52','152','16','716'
]
const ordinaryTiles=columns*rows-chironTiles
export function plateTile(model,rank=0){
 const seed=Math.max(0,Math.min(1-Number.EPSILON,rank))
 return model?.startsWith('Bugatti_CHIRON_')?ordinaryTiles+Math.floor(seed*chironTiles):Math.floor(seed*ordinaryTiles)
}
export function plateRegion(tile){
 return tile>=ordinaryTiles?(tile%2?'777':'95'):regions[(tile*17)%regions.length]
}

function plateAtlas(){
 const canvas=document.createElement('canvas')
 canvas.width=columns*260;canvas.height=rows*56
 const ctx=canvas.getContext('2d')
 const outlines=new Map(Object.entries(plateGlyphs).map(([letter,[width,shape]])=>[letter,[width,new Path2D(shape)]]))
 function glyph(letter,x,baseline,height){
  const [width,path]=outlines.get(letter)
  ctx.save()
  ctx.translate(x-width*height/2000,baseline-height)
  ctx.scale(height/1000,height/1000)
  ctx.fill(path,'evenodd')
  ctx.restore()
 }
 for(let i=0;i<columns*rows;i++){
  const number=String(1+(i*313+437)%999).padStart(3,'0')
  const text=letters[i%12]+number+letters[(i*7+3)%12]+letters[(i*11+5)%12]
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
 return tex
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
 const [name,length,bodyHeight,width]=model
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
 const mesh=new T.Mesh(geometry,new T.MeshBasicMaterial({side:T.DoubleSide})),ray=new T.Raycaster()
 const end=[]
 for(const side of [-1,1]){
  const y=name==='minibus'||name==='delivery'?.52:max(.35,min(.58,bodyHeight*.34))
  let depth=0
  ray.ray.direction.set(0,0,-side)
  for(const x of [-.25,-.125,0,.125,.25])for(const offset of [-.054,0,.054]){
   ray.ray.origin.set(x/length,(y+offset)/length,side)
   const hit=ray.intersectObject(mesh,false)[0]
   if(hit)depth=max(depth,hit.point.z*length*side)
  }
  end.push([side,y,side*(max(depth,length*.36)+.022)])
 }
 const commercial=name==='minibus'||name==='delivery'
 const headY=commercial?1.88:bodyHeight*.765,driverX=width*.215
 ray.ray.origin.set(driverX/length,headY/length,1)
 ray.ray.direction.set(0,0,-1)
 const windshield=ray.intersectObject(mesh,false)[0]
 mesh.material.dispose()
 const driver=windshield?[driverX,headY,windshield.point.z*length-.26]:null
 return {wheels,end,driver}
}

export function driverGlazing(material,model){
 const [,length,height,width]=model
 const old=material.onBeforeCompile
 material.onBeforeCompile=shader=>{
  old.call(material,shader)
  shader.uniforms.carCabin={value:new T.Vector2(width/length,height/length)}
  shader.vertexShader='attribute float cabinVisible; varying vec3 cabinPoint; varying float cabinDraw;\n'+shader.vertexShader
   .replace('#include <begin_vertex>','#include <begin_vertex>\ncabinPoint=position;cabinDraw=cabinVisible;')
  shader.fragmentShader='varying vec3 cabinPoint; varying float cabinDraw; uniform vec2 carCabin;\n'+shader.fragmentShader
   .replace('#include <color_fragment>',`#include <color_fragment>
    vec3 paint=diffuseColor.rgb;
    vec2 glassPos=cabinPoint.xy/carCabin;
    bool windowTone=paint.b>paint.r*.98 && paint.g>paint.r*.9 && max(max(paint.r,paint.g),paint.b)<.55;
    if(cabinDraw>.5 && windowTone && cabinPoint.z>.035 && cabinPoint.z<.43 &&
       abs(glassPos.x)<.47 && glassPos.y>.56 && glassPos.y<.94){
      diffuseColor.rgb=paint*.66+vec3(.033,.043,.055);
      diffuseColor.a*=.50;
    }`)
 }
 material.customProgramCacheKey=()=> 'car-cabin-and-fade-v2'
}

function seatedDriver(){
 const pieces=[
  [.0,-.26,-.07,.42,.52,.27,0x465467],
  [.0,-.063,-.006,.12,.15,.12,0xad795f],
  [.0,.035,0,.196,.239,.189,0xc99879],
  [.0,.095,-.023,.203,.13,.179,0x413329],
  [.0,.032,.091,.043,.051,.045,0xbf8c70],
  [-.147,-.22,.15,.12,.16,.35,0x465467],
  [.147,-.22,.15,.12,.16,.35,0x465467],
  [-.144,-.22,.31,.104,.078,.108,0xc99879],
  [.144,-.22,.31,.104,.078,.108,0xc99879]
 ]
 const primitive=new T.SphereGeometry(.5,10,7)
 const pos=primitive.attributes.position,vertices=[],colours=[],indices=[]
 const paint=new T.Color()
 for(const [x,y,z,w,h,d,color] of pieces){
  const start=vertices.length/3
  paint.setHex(color)
  for(let i=0;i<pos.count;i++){
   vertices.push(x+pos.getX(i)*w,y+pos.getY(i)*h,z+pos.getZ(i)*d)
   colours.push(paint.r,paint.g,paint.b)
  }
  for(const i of primitive.index.array)indices.push(start+i)
 }
 primitive.dispose()
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 geometry.setAttribute('color',new T.Float32BufferAttribute(colours,3))
 geometry.setIndex(indices);geometry.computeVertexNormals()
 return geometry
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
 const occupants=batch(seatedDriver(),new T.MeshLambertMaterial({vertexColors:true}))
 const plateGeometry=new T.PlaneGeometry(.52,.112)
 const plateCell=new T.InstancedBufferAttribute(new Float32Array(capacity*2),2)
 plateGeometry.setAttribute('plateCell',plateCell)
 const license=new T.MeshLambertMaterial({map:plateAtlas(),alphaTest:.42,polygonOffset:true,polygonOffsetFactor:-1})
 license.onBeforeCompile=shader=>{
  shader.vertexShader='attribute vec2 plateCell;\n'+shader.vertexShader
   .replace('#include <uv_vertex>','#include <uv_vertex>\nvMapUv=(vMapUv+plateCell)/vec2(8.0,16.0);')
 }
 const plates=batch(plateGeometry,license)
 const world=new T.Matrix4(),local=new T.Matrix4(),axis=new T.Euler(0,0,0,'YXZ')
 function push(mesh,x,y,z,yaw,roll,scale){
  if(mesh.count>=capacity)return
  dummy.position.set(x,y,z);dummy.rotation.set(0,yaw,roll,'YXZ')
  dummy.scale.set(scale,scale,scale);dummy.updateMatrix()
  local.multiplyMatrices(world,dummy.matrix)
  mesh.setMatrixAt(mesh.count++,local)
 }
 function draw(car,x,y,z,yaw,slope,trim,eye,alpha,model){
  if(alpha<.7||(x-eye.x)**2+(z-eye.z)**2>52**2)return
  world.makeRotationFromEuler(axis.set(-slope,yaw,car.roll||0,'YXZ')).setPosition(x,y,z)
  for(const [u,h,v,r,side] of car.parked&&trim.authoredRims?[]:trim.wheels){
   const phase=(car.wheelTravel||0)/(r/.69)
   push(rims,u,h,v,side*PI/2,side*phase,r)
  }
  if((x-eye.x)**2+(z-eye.z)**2>38**2)return false
  const hasDriver=!!trim.driver&&!car.parked&&occupants.count<capacity
  if(hasDriver)push(occupants,...trim.driver,0,0,1)
  const tile=plateTile(model,car.rankModel)
  for(const [side,h,v] of trim.end){
   if(plates.count>=capacity)break
   plateCell.setXY(plates.count,tile%columns,rows-1-Math.floor(tile/columns))
   push(plates,0,h,v,side<0?PI:0,0,1)
  }
  return hasDriver
 }
 function finish(){
  for(const mesh of [rims,plates,occupants]){
   mesh.visible=mesh.count>0
   if(mesh.count) mesh.instanceMatrix.needsUpdate=true
  }
  if(plates.count)plateCell.needsUpdate=true
 }
 return {begin(){rims.count=plates.count=occupants.count=0},draw,finish}
}
