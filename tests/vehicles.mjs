import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import * as T from '../docs/three.module.min.js'
import {vehicles,carGeometry,chooseModel} from '../docs/vehicles.js'
import {detailKamazCab} from '../docs/kamaz-cab.js'
import {cars} from '../docs/garage.js'
import {yardAssets,exoticFamily,chineseCars,isChineseCar,yardModels} from '../docs/yard-assets.js'
import {insideFleetYard,inspectionBays} from '../docs/bus-yard.js'
import {traveller} from '../docs/travellers.js'
import {vehicleDetails,vehicleTrim,plateMounts} from '../docs/vehicle-details.js?v=2129'

const root=new URL('../docs/cars/',import.meta.url)
const catalog=JSON.parse(readFileSync(new URL('fleet.json',root)))
const credits=readFileSync(new URL('index.html',root),'utf8')
const files=readdirSync(root).filter(f=>f.endsWith('.glb'))
const garageModels=['GAZ-66.glb','Niva-Sport.glb','GAZ-24.glb']
assert.equal(files.length,145+garageModels.length)
for(const model of garageModels)assert.ok(files.includes(model))
for(const f of files)assert.ok(credits.includes('href="'+f+'"'))
assert.ok(!credits.includes('by-nc'))
const read=url=>Uint8Array.from(readFileSync(url)).buffer
const entries=Object.values(catalog).flat()
const brand=id=>
 /^((?:Aston_Martin|Land_Rover)|[^_-]+)/.exec(id)[1]
const passengerNames=[...entries,...chineseCars].map(([id])=>id)
const foreignNames=passengerNames.filter(id=>!/^(VAZ|Lada)-/.test(id))
assert.equal(new Set(foreignNames.map(brand)).size,foreignNames.length)
for(const name of ['VAZ-2101','VAZ-2104','VAZ-2107','Lada-Niva','Lada-Priora']){
 assert.ok(catalog.local.some(([id])=>id===name),name)
}
assert.deepEqual(passengerNames.filter(id=>id.startsWith('Honda_')),['Honda_ACCORD_2020_fea3914433'])
const rebuiltCars=new Set([
 'Lada-Priora','Lamborghini_HURACAN_2021_196187b593','GMC_SIERRA_2020_c276c8a322',
 'Ford_BRONCO_2021_858c4407ac','Chevrolet_MALIBU_2022_55aa80115e','Buick_REGAL_2018_f1543a3060',
 'Porsche_TAYCAN_2020_875072396e','Hyundai_KONA_2022_7d1d7fda8e','Volkswagen_PASSAT_2020_b6c08f2339',
  'Honda_ACCORD_2020_fea3914433','Tesla_MODEL_3_2018_5ef9b845aa',
 'BMW_X5_2020_e0cb9b7d5f','Bugatti_CHIRON_2018_705cf3261f','Lexus_ES_2021_ec3a23f565',
 'Lincoln_CONTINENTAL_2018_52d39390a0','Subaru_BRZ_2018_2d34d10d64','Mitsubishi_MIRAGE_2020_35965c7eb6'
])
const detailBudget={
 Hyundai_KONA_2022_7d1d7fda8e:360000,
 Tesla_MODEL_3_2018_5ef9b845aa:445000,
 Bugatti_CHIRON_2018_705cf3261f:405000,
 Lincoln_CONTINENTAL_2018_52d39390a0:270000,
 Subaru_BRZ_2018_2d34d10d64:250000,
 Porsche_TAYCAN_2020_875072396e:250000,
 Mitsubishi_MIRAGE_2020_35965c7eb6:250000
}
for(const [name,len,h,w] of entries){
 const g=carGeometry(read(new URL(name+'.glb',root)))
 const mounts=plateMounts(g,[name,len,h,w])
 assert.equal(mounts.length,2,name)
 for(const [side,y,z] of mounts)assert.ok(y>0&&side*z>len*.35&&side*z<len*.55,name)
 g.computeBoundingBox()
 const box=g.boundingBox,s=box.getSize(new T.Vector3())
 const limit=detailBudget[name]??(rebuiltCars.has(name)?240000:54000)
 assert.ok(g.index.count<=limit&&g.index.array.every(i=>i<g.attributes.position.count),name)
 if(rebuiltCars.has(name)){
  const colors=g.attributes.color.array
  const grey=colors.filter((v,i)=>i%4===0&&v>240&&colors[i+1]>240&&colors[i+2]>240)
  assert.ok(grey.length<g.attributes.color.count*.55,name)
 }
 assert.ok(g.attributes.normal.array.every(Number.isFinite))
 assert.ok(Math.abs(s.z-1)<.001&&Math.abs(box.min.y)<.001&&Math.abs(s.x*len-w)<.01&&Math.abs(s.y*len-h)<.01,name)
 assert.ok(h<2.5&&w<2.5&&h>.9,name)
}
const ranks=Array.from({length:10000},(_,i)=>chooseModel(catalog,i/10000)[0])
const exotic=ranks.filter(exoticFamily)
assert.equal(exotic.length,30)
assert.equal(ranks.filter(isChineseCar).length,200)
assert.deepEqual(new Set(exotic.map(exoticFamily)),new Set(['Bugatti_CHIRON','Lamborghini_HURACAN']))
assert.equal(new Set(exotic).size,2)
const yardCredits=readFileSync(new URL('yard/index.html',root),'utf8')
for(const [id,[,file,length,height,width]] of Object.entries(yardAssets)){
 const g=carGeometry(read(new URL('yard/'+file+'.glb',root)))
 g.computeBoundingBox()
 const box=g.boundingBox,size=box.getSize(new T.Vector3())
 assert.ok(yardCredits.includes('href="'+file+'.glb"'),id)
 if(id==='New-Holland-T7')assert.ok(g.index.count/3>=9000&&g.index.count/3<=35000,id)
 assert.ok(g.index.array.every(i=>i<g.attributes.position.count),id)
 assert.ok(Math.abs(size.z-1)<.001&&Math.abs(box.min.y)<.001&&Math.abs(size.x*length-width)<.01&&Math.abs(size.y*length-height)<.01,id)
}
const [,kamazFile,kamazLength]=yardAssets['KamAZ-54901']
const kamaz=carGeometry(read(new URL('yard/'+kamazFile+'.glb',root)))
const originalTriangles=kamaz.index.count
const detailed=detailKamazCab(kamaz,kamazLength)
assert.ok(detailed.index.count>originalTriangles)
assert.ok(detailed.attributes.position.array.every(Number.isFinite))
let loads=0
globalThis.fetch=async url=>({ok:true,json:async()=>catalog,arrayBuffer:async()=>{loads++;return read(url)}})
for(const mobile of [true,false]){
 const scene=new T.Group(),cam=new T.PerspectiveCamera(60,1,.1,2000)
 cam.updateMatrixWorld()
 const fleet=vehicles(scene,mobile,m=>m.geometry.setAttribute('carOpacity',new T.InstancedBufferAttribute(new Float32Array(32),1)))
 await fleet.ready
 const bays=inspectionBays(fleet.inspectionModels())
 const used=new Set(bays.map(b=>b.model[0]))
 assert.equal(used.size,bays.length)
 assert.ok(Object.keys(yardAssets).every(id=>used.has(id)))
 assert.ok(passengerNames.every(id=>used.has(id)))
 assert.equal([...used].filter(id=>id.startsWith('KamAZ')).length,2)
 assert.equal([...used].filter(id=>id.startsWith('Honda')).length,1)
 assert.ok(cars.every(car=>used.has(car.key)))
 assert.ok(['taxi','delivery','minibus'].every(id=>used.has(id)))
 for(const bay of bays){
  assert.ok(insideFleetYard(bay.x,bay.z),bay.model[0])
  const yaw=.325,dx=Math.cos(yaw),dz=Math.sin(yaw)
  const extent=b=>b.model[1]>7?[b.model[1],b.model[3]]:[b.model[3],b.model[1]]
  for(const other of bays)if(other!==bay){
   const x=other.x-bay.x,z=other.z-bay.z
   const u=Math.abs(dx*x-dz*z),v=Math.abs(dz*x+dx*z)
   const [w,l]=extent(bay),[W,L]=extent(other)
   assert.ok(u>=(w+W)/2+1.1||v>=(l+L)/2+1.1,bay.model[0]+' / '+other.model[0])
  }
 }
 const frame=async(rank,z=-15)=>{
  fleet.begin(cam)
  const result=fleet.draw({rankModel:rank},cam.position,0,0,z,1,.1,.7)
  fleet.finish()
  await new Promise(done=>setImmediate(done))
  return result
 }
 const before=loads
 await frame(.1,15);await frame(.2,-175)
 assert.equal(loads,before)
 for(const rank of [...Array.from({length:36},(_,i)=>i/36),.954,.959,.968]){
  await frame(rank)
  const model=await frame(rank)
  assert.equal(model[0],chooseModel(catalog,rank)[0])
  assert.ok(scene.children.filter(m=>m.isInstancedMesh).length<=(mobile?10:24))
  const mesh=scene.getObjectByName(model[0])
  assert.ok(mesh.visible&&mesh.count===1)
  assert.ok(Math.abs(mesh.geometry.attributes.carOpacity.getX(0)-.7)<.001)
 }
}
// The same parked car keeps its rim orientation. Movement changes its spin,
 // with the mounted plate remaining fixed on the body.
const sample=catalog.local[0]
const body=carGeometry(read(new URL(sample[0]+'.glb',root)))
const trim=vehicleTrim(body,sample)
assert.equal(trim.wheels.length,4)
assert.ok(trim.wheels.flat().every(Number.isFinite))
globalThis.Path2D=class{}
globalThis.document={createElement:()=>({getContext:()=>({
 save(){},restore(){},translate(){},scale(){},beginPath(){},roundRect(){},fill(){},fillRect(){}
})})}
for(const spec of yardModels){
 const [name,length]=spec
 const geometry=carGeometry(read(new URL('yard/'+yardAssets[name][1]+'.glb',root)))
 const mounts=plateMounts(geometry,spec)
 assert.equal(mounts.length,name==='mountain-bicycle'||name==='electric-kick-scooter'?0:name.endsWith('-motorcycle')?1:2,name)
 for(const [side,y,z] of mounts){
  assert.ok(y>0&&side*z>length*.35&&side*z<length*.55,name)
 }
}
const rootNode=new T.Group()
const decorations=vehicleDetails(rootNode)
const [rims,plates]=rootNode.children[0].children
assert.equal(rootNode.children[0].children.length,2)
const matrix=new T.Matrix4()
const transforms=wheelTravel=>{
 decorations.begin()
 decorations.draw({wheelTravel,rankModel:.5},0,0,2,0,0,trim,{x:0,z:0},1)
 decorations.finish()
 assert.equal(rims.count,4)
 assert.equal(plates.count,2)
 rims.getMatrixAt(0,matrix)
 const rim=matrix.toArray()
 plates.getMatrixAt(0,matrix)
 return [rim,matrix.toArray()]
}
const [rim0,plate0]=transforms(0),[rim1,plate1]=transforms(.25)
assert.notDeepEqual(rim0,rim1)
assert.deepEqual(plate0,plate1)
assert.deepEqual(transforms(.25)[0],rim1)
// Both bikes have a two-line rear plate, with no car-sized plate behind it.
// The scooter and bicycle never receive a registration or a holder.
const twoWheelers=yardModels.filter(([name])=>name.endsWith('-motorcycle')||name==='electric-kick-scooter'||name==='mountain-bicycle')
for(const spec of twoWheelers){
 const [name,length]=spec
 const geometry=carGeometry(read(new URL('yard/'+yardAssets[name][1]+'.glb',root)))
 const end=plateMounts(geometry,spec)
 decorations.begin()
 decorations.draw({parked:true},0,0,0,0,0,{end,wheels:[]},{x:0,z:0},1,name)
 decorations.finish()
 rootNode.updateMatrixWorld()
 assert.equal(plates.count,0,name)
 const assembly=rootNode.getObjectByName('Номер мотоцикла · '+name)
 if(!name.endsWith('-motorcycle')){
  assert.equal(assembly,undefined)
  continue
 }
 const panel=assembly.children[0]
 const plate=panel.children.find(child=>child.material?.map)
 assert.equal(plate.geometry.parameters.width,.19)
 assert.equal(plate.geometry.parameters.height,.145)
 assert.equal(plate.material.map.image.width/plate.material.map.image.height,190/145)
 const center=plate.getWorldPosition(new T.Vector3())
 assert.ok(Math.abs(center.y-end[0][1])<.0001&&Math.abs(center.z-end[0][2])<.0001)
 const ray=new T.Raycaster(new T.Vector3(0,center.y,-2),new T.Vector3(0,0,1))
 assert.ok(ray.intersectObject(plate).length>0)
 if(name==='enduro-motorcycle'){
  const {body}=traveller('moto',geometry.scale(length,length,length).rotateY(Math.PI))
  const attached=body.getObjectByName(assembly.name)
  assert.ok(attached)
  const face=attached.children[0].children.find(child=>child.material?.map)
  assert.equal(face.material.map,plate.material.map)
  assert.ok(Math.abs(face.getWorldPosition(new T.Vector3()).z+center.z)<.0001)
 }
}
decorations.begin()
assert.equal(rootNode.getObjectByName('Номер мотоцикла · enduro-motorcycle').parent.visible,false)
delete globalThis.document
delete globalThis.Path2D
console.log('Fleet and gallery GLBs, exotic spawn share, walking clearance, model visibility and cache limits passed')
