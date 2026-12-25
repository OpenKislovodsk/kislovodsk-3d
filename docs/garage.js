import {t,speedLimit} from './language.js?v=4'
import {driverPlates} from './vehicle-details.js?v=376'
import * as T from './three.module.min.js'
import {readAsset} from './asset-store.js?v=20'
import {carGeometry} from './vehicles.js?v=377'
import {traveller} from './travellers.js?v=372'
import {animateVehicleWheels,bindVehicleWheels} from './vehicle-wheels.js?v=369'
import {articulateIkarus,bindIkarusWheels,ikarusModel,paintIkarus} from './ikarus.js?v=2'
import {services} from './serviceVehicles.js?v=5'

// Dimensions are taken from the traffic fleet. Limits are game settings in km/h.
export const cars=[
 ['Нива ВАЗ-2121',120,1.31,['niva',3.74,1.58,1.57],'horn-niva'],
 ['ВАЗ-2101',120,1.12,['VAZ-2101',4.07,1.36,1.65],'horn-lada'],
 ['Волга ГАЗ-3110',140,1.16,['Volga-3110',4.87,1.42,1.8],'horn-volga'],
 ['BMW X5',180,1.32,['BMW_X5_2020_e0cb9b7d5f',4.32,1.55,2.02],'horn-bmw'],
 ['Dodge Challenger',200,1.07,['Dodge_CHALLENGER_2018_25a0a63d9c',4.66,1.39,2.02],'horn-dodge'],
 ['Lamborghini Huracán',240,.91,['Lamborghini_HURACAN_2021_196187b593',4.14,1.09,2.02],'horn-lambo'],
 ['УАЗ-452',100,1.8,['UAZ-452',4.37,2.34,1.93],'horn-uaz'],
 ['ГАЗель NEXT',100,1.96,services.bus,'horn-gazelle'],
 ['Икарус-280',80,2.12,ikarusModel,'horn-ikarus']
].map(([label,limit,eye,spec,horn])=>{
 const [key,length,height,width]=spec
 const file=key==='Ikarus-280'?'yard/Ikarus-280':key==='minibus'?'GAZelle-Next':key==='niva'?'Lada-Niva':key
 return {label,limit,eye,spec,horn,key,length,height,width,file}
})

export function drivingModel(car,bytes){
 if(car.key==='niva'&&!bytes){
  const model=traveller('niva')
  driverPlates(model.body,car)
  return model
 }
 const bus=car.key==='Ikarus-280',geometry=carGeometry(bytes)
 if(bus)paintIkarus(geometry)
 const paint=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 const body=new T.Group(),mesh=new T.InstancedMesh(geometry,paint,1)
 // Traffic is authored facing +Z with unit length. Player models face -Z.
 mesh.rotation.y=Math.PI
 mesh.scale.setScalar(car.length)
 body.add(mesh)
 const rearPlate=driverPlates(body,car,geometry)
 const wheels=bus?bindIkarusWheels(geometry):bindVehicleWheels(geometry,car.spec)
 function attribute(name){
  const a=new T.InstancedBufferAttribute(new Float32Array(1),1)
  geometry.setAttribute(name,a)
  return value=>{a.setX(0,value);a.needsUpdate=true}
 }
 const spin=wheels.some(Boolean)?attribute('wheelTravel'):null
 if(spin)animateVehicleWheels(paint)
 const bend=bus?attribute('rearAngle'):null
 if(bus)articulateIkarus(paint)
 let path=0,angle=0
 return {body,paint,animate(dt,turn,phase,slope,travel){
  path+=travel;spin?.(path)
  if(bend){
   angle+=(-turn*Math.min(.68,Math.abs(travel)/Math.max(.001,dt)*.09)-angle)*(1-Math.exp(-dt*3))
   bend(angle)
   rearPlate?.(angle)
  }
 }}
}

// Render one still per card with the map's WebGL context, never a second animation loop.
export function preview(gl,model,canvas){
 model.body.updateMatrixWorld(true)
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,.5,-.5,.1,100)
 const light=new T.DirectionalLight(0xfff6e5,2.3)
 light.position.set(-4,7,-4)
 scene.add(model.body,new T.HemisphereLight(0xffffff,0xdfd7ca,2),light)
 camera.position.set(6,2.9,-4.8);camera.lookAt(0,0,0);camera.updateMatrixWorld()
 const bounds=new T.Box3()
 model.body.traverse(o=>{
  if(!o.isMesh)return
  o.geometry.computeBoundingBox()
  bounds.union(o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld))
 })
 const centre=bounds.getCenter(new T.Vector3())
 camera.position.normalize().multiplyScalar(36).add(centre)
 camera.lookAt(centre);camera.updateMatrixWorld()
 bounds.applyMatrix4(camera.matrixWorldInverse)
 const size=bounds.getSize(new T.Vector3())
 camera.zoom=.93/Math.max(size.y,size.x/2)
 camera.updateProjectionMatrix()
 const w=canvas.width,h=canvas.height,buffer=new Uint8Array(w*h*4)
 const target=new T.WebGLRenderTarget(w,h,{samples:4,colorSpace:T.SRGBColorSpace})
 const prior=gl.getRenderTarget(),clear=gl.getClearColor(new T.Color()),alpha=gl.getClearAlpha()
 try{
  gl.setRenderTarget(target);gl.setClearColor(0,0);gl.render(scene,camera)
  gl.readRenderTargetPixels(target,0,0,w,h,buffer)
 }finally{
  gl.setRenderTarget(prior);gl.setClearColor(clear,alpha);target.dispose();scene.remove(model.body)
 }
 const ctx=canvas.getContext('2d'),image=ctx.createImageData(w,h)
 for(let i=0;i<h;i++)image.data.set(buffer.subarray(i*w*4,(i+1)*w*4),(h-1-i)*w*4)
 ctx.putImageData(image,0,0)
}

export function garage(gl,$){
 const grid=$('#carGrid'),models=new Map()
 let selected=cars[0]
 const buttons=cars.map(car=>{
  const b=document.createElement('button'),canvas=document.createElement('canvas')
  canvas.width=360;canvas.height=180;canvas.setAttribute('aria-hidden','true')
  const name=document.createElement('span'),info=document.createElement('small')
  name.textContent=t(car.label);info.textContent=t('Загрузка…')
  b.append(canvas,name,info);b.type='button';b.disabled=true
  b.dataset.car=car.key;b.setAttribute('aria-pressed','false')
  grid.append(b)
  async function load(){
   if(models.has(car)||b.dataset.loading)return
   b.dataset.loading='true';b.disabled=true
   info.textContent=t('Загрузка…')
   try{
    const bytes=await readAsset(new URL('./cars/'+car.file+'.glb?v=12',import.meta.url))
    const model=drivingModel(car,bytes)
    model.body.updateMatrixWorld(true)
    preview(gl,model,canvas)
    models.set(car,model);info.textContent=speedLimit(car.limit)
   }catch(error){
    info.textContent=t('Загрузить ещё раз');console.warn(car.label,error)
   }finally{delete b.dataset.loading;b.disabled=false}
  }
  b.onclick=e=>{
   if(!models.has(car)){e.stopPropagation();load();return}
   selected=car
  }
  return {b,load}
 })
 return {
  async select(car){
   const button=buttons[cars.indexOf(car)]
   if(!button)return false
   await button.load()
   if(!models.has(car))return false
   selected=car
   return true
  },
  get car(){return selected},
  get model(){return models.get(selected)},
  show(){for(const {load} of buttons)load()},
  mark(active){
   $('#chooseCar').setAttribute('aria-pressed',String(active))
   $('#carLabel').textContent=t(active?selected.label:'Автомобиль')
   buttons.forEach(({b},i)=>b.setAttribute('aria-pressed',String(active&&cars[i]===selected)))
  }
 }
}
