import * as T from './three.module.min.js'
import {peakRadius} from './peak-orbit.js?v=1'

// Regional relief is aligned with the outer DEM grid. Keep the original
// road and railway grades in the corridor and use extra samples on the hills.
export const kmvBounds={x0:-7320,z0:-46100,right:44760,bottom:-2080,step:.8}
export function regionalTerrain(x,z){
 return x>=kmvBounds.x0&&x<=kmvBounds.right&&z>=kmvBounds.z0&&z<=kmvBounds.bottom&&
  (z<=-9000||x>=8000)
}
export const peaks=[
 ['Бештау',24230.69,-22008.07,1401],['Машук',29589.14,-16664.82,993],
 ['Змейка',30052.66,-29717.07,994],['Верблюд',13382.73,-33052.11,885],
 ['Бык',19375.33,-31605.93,817],['Железная',24889.82,-26557.49,853],
 ['Развалка',25103.31,-28144.37,926],['Медовая',23215.45,-26080.51,725],
 ['Острая',22237.13,-24229.49,872],['Кабанка (Тупая)',22749.39,-24862.24,767],
 ['Шелудивая',20089.88,-21655.27,874],['Лысая',39525.9,-21996.17,739],
 ['Юца (Джуца 1-я)',24274.55,-7695.44,973],['Джуца 2-я',21354.95,-2729.33,1191],
 ['Золотой Курган',31120.74,-4725.77,885],['Кинжал',23828,-41030,506],
 ['Кокуртлы',25790,-42848,406],['Дубровка',24556.97,-12321.84,690],
 ['Малый Тау',23880.7,-22956.01,1254],['Козьи Скалы',25487.18,-21510.54,1167],
 ['Лохматая',23278.03,-22372,1080],['Лисий нос',23886.71,-20705.7,1124]
]
export function registerPeaks(places,atlas){
 for(const [name,x,z,height] of peaks){
  const i=places.length,code='kmv-'+i
  const n='Гора '+name,alias=name+' Пятигорье Кавказские Минеральные Воды '+height+' м'
  places.push([n,x,z,'sight',null,alias])
  const {x0,z0,right,bottom}=kmvBounds
  const rec={i,code,n,x,z,k:'sight',alias,top:0,r:height>1000?2350:1450,a:-1.12,p:.56,panorama:true,
   peakRadius:peakRadius(x,z,x0,right,z0,bottom)}
  atlas.index.set(i,rec);atlas.keys.set(code,rec);atlas.records.push(rec)
 }
}

// The vegetation and building footprint layer is derived from OSM polygons.
// Its texture stays under the 3D objects and follows the sloping terrain.
export function regionalCover(land,refresh){
 const {x0,z0,right,bottom}=kmvBounds
 const position=land.geometry.attributes.position
 const uv=new Float32Array(position.count*2)
 for(let i=0;i<position.count;i++){
  uv[i*2]=(position.getX(i)-x0)/(right-x0)
  uv[i*2+1]=1-(position.getZ(i)-z0)/(bottom-z0)
 }
 land.geometry.setAttribute('uv',new T.BufferAttribute(uv,2))
 const texture=new T.TextureLoader().load(new URL('./kmv-cover.png?v=2',import.meta.url).href,refresh)
 texture.colorSpace=T.SRGBColorSpace
 texture.anisotropy=4
 land.material.map=texture
}

// Keep the terrain visible at any altitude, with small clusters of 3D
// buildings and tree crowns only around the current viewpoint.
export function regionalObjects(scene,terrain,bytes){
 const data=new Uint16Array(bytes)
 const cells=new Map(),step=1800
 const shapes=[new T.IcosahedronGeometry(.5,0),new T.BoxGeometry()]
 const material=new T.MeshLambertMaterial()
 const palette=[0x38522f,0x456335,0x537242,0x405e39,0xb5a28c,0xbfb3a0,0xc5bca8,0xa18d83]
 const matrix=new T.Matrix4(),color=new T.Color()
 for(let i=0;i<data.length;i+=5){
  const x=kmvBounds.x0+2*data[i],z=kmvBounds.z0+2*data[i+1]
  if(Math.hypot(x-29550,z+35230)<410||Math.hypot(x-28665,z+34789)<150)continue
  const type=data[i+4]===4?1:0,key=[Math.floor(x/step),Math.floor(z/step),type].join('/')
  if(!cells.has(key))cells.set(key,{type,rows:[]})
  cells.get(key).rows.push([x,z,data[i+2],data[i+3],data[i+4]])
 }
 const meshes=[]
 for(const {type,rows} of cells.values()){
  const mesh=new T.InstancedMesh(shapes[type],material,rows.length)
  let n=0
  for(const [x,z,w,h,tint] of rows){
   const y=terrain.surface(x,z,true)
   if(!Number.isFinite(y))continue
   matrix.makeScale(w,h+2,type?w*.72:w)
   matrix.setPosition(x,y+h*.5-.5,z)
   mesh.setMatrixAt(n,matrix)
   mesh.setColorAt(n,color.set(palette[tint+type*(n%4)]))
   n++
  }
  if(!n)continue
  mesh.count=n
  mesh.computeBoundingSphere()
  mesh.name=type?'Кварталы КМВ':'Леса КМВ'
  mesh.visible=false
  meshes.push(mesh);scene.add(mesh)
 }
 return (eye,on)=>{
  for(const m of meshes){
   const {center,radius}=m.boundingSphere
   const active=m.geometry===shapes[0]?on.trees:on.houses
   m.visible=active&&eye.distanceToSquared(center)<(radius+4350)**2
  }
 }
}

// Light background traffic on the regional roads outside the playable route.
// The same positions feed the low-poly vehicles and the aerial markers.
export function regionalTraffic(group,routes,airCars){
 const mesh=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshLambertMaterial(),routes.length*4)
 mesh.name='Транспорт КМВ';mesh.frustumCulled=false;mesh.count=0
 group.add(mesh)
 const matrix=new T.Matrix4(),color=new T.Color(),size=new T.Vector3(1.78,1.48,4.28)
 const palette=[0xe1e4e4,0x355578,0xb24531,0x484449,0xa9a79c]
 const lights=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial(),routes.length*16)
 lights.name='Огни транспорта КМВ';lights.frustumCulled=false;lights.count=0
 group.add(lights)
 const lens=new T.Vector3(.26,.12,.09)
 function update(time,eye,flow,night=0){
  mesh.count=lights.count=0
  if(!flow)return
  for(const [i,route] of routes.entries()){
   const count=Math.min(4,Math.ceil(route.length*flow/550))
   for(let j=0;j<count;j++){
    const progress=(time*.54+11*i+j*(route.length-1)/count)%(route.length-1)
    const k=Math.floor(progress),t=progress-k
    const [x,z,h]=route[k],[u,v,y]=route[k+1]
    const dx=u-x,dz=v-z,length=Math.hypot(dx,dz)
    const a=x+t*dx-dz/length*1.55,b=z+t*dz+dx/length*1.55
    const altitude=h+(y-h)*t-880
    if(!Number.isFinite(altitude)||!length)continue
    const distance=Math.hypot(a-eye.x,altitude-eye.y,b-eye.z)
    const tint=palette[(i+j)%palette.length]
    if(distance>440){
     if(distance<6500)airCars.add(a,altitude+1.4,b,tint)
     continue
    }
    matrix.makeRotationY(Math.atan2(dx,dz)).scale(size)
    matrix.setPosition(a,altitude+.85,b)
    mesh.setColorAt(mesh.count,color.set(tint))
    mesh.setMatrixAt(mesh.count++,matrix)
    if(night>.15)for(const end of [-1,1])for(const side of [-1,1]){
     matrix.makeRotationY(Math.atan2(dx,dz)).scale(lens)
     matrix.setPosition(a+(dx*end*2.16+dz*side*.62)/length,altitude+.75,b+(dz*end*2.16-dx*side*.62)/length)
     lights.setColorAt(lights.count,color.set(end===1?0xfff4bc:0xf92412))
     lights.setMatrixAt(lights.count++,matrix)
    }
   }
  }
  if(mesh.count)mesh.instanceMatrix.needsUpdate=mesh.instanceColor.needsUpdate=true
  if(lights.count)lights.instanceMatrix.needsUpdate=lights.instanceColor.needsUpdate=true
 }
 return {update}
}
