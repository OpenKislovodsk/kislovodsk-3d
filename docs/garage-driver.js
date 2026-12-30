import * as T from './three.module.min.js'
import {seatedDriver} from './driver.js?v=21200'
import {cabinGlass,surface} from './vehicle-gloss.js?v=1'

// The bodies mark their panes. Draw those with real glass, so the driver and
// the saloon are visible, and leave the shared traffic meshes untouched.
export function garageDriver(car,body,geometry,length){
 const seat={niva:.075,'VAZ-2101':-.21,'GAZ-24':-.16,'UAZ-452':-1.2,
  'GAZ-66':-1.6,minibus:-1.14,'Ikarus-280':-7.26}
 const z=seat[car.key]??.008
 const y=Math.min(car.eye,car.height-.185),x=-car.width*.225
 const {lampPart}=geometry.attributes,index=geometry.index.array
 const bus=car.key==='Ikarus-280'
 const shell=[],windows=[]
 if(lampPart)for(let i=0;i<index.length;i+=3){
  (lampPart.getX(index[i])===surface.glass?windows:shell).push(index[i],index[i+1],index[i+2])
 }
 if(windows.length){
  geometry.setIndex(shell)
  const g=new T.BufferGeometry()
  for(const name of ['position','normal'])g.setAttribute(name,geometry.attributes[name])
  g.setIndex(windows)
  // The rear half of a bus swings together with its windows.
  const pane=bus?new T.InstancedMesh(g,cabinGlass(),1):new T.Mesh(g,cabinGlass())
  if(bus)g.setAttribute('rearAngle',geometry.attributes.rearAngle)
  pane.rotation.y=Math.PI;pane.scale.setScalar(length)
  pane.name='Стёкла кабины';body.add(pane)
 }
 return seatedDriver(body,x,y,z)
}
