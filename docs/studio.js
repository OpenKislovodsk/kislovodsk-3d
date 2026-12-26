import * as T from './three.module.min.js'
import {cityParts} from './tiles.js?v=521'
import {PackedValues} from './packed-values.js?v=1'
const {cos,sin,PI,floor,hypot,max,min}=Math
// Small architectural parts are batched by neighbourhood, material and level of detail.
export function studio(scene,record,compact=false){
 const geometries={ringRoof:new T.CylinderGeometry(.18,.5,1,16),mansard:new T.CylinderGeometry(.33,.5,1,4).rotateY(PI/4).scale(1.414,1,1.414),box:new T.BoxGeometry(),cyl:new T.CylinderGeometry(.5,.5,1,16),spire:new T.ConeGeometry(.5,1,12),pyr:new T.ConeGeometry(.5,1,4).rotateY(PI/4).scale(1.414,1,1.414),orb:new T.SphereGeometry(.5,12,8),stone:new T.DodecahedronGeometry(.5,0),hedge:new T.IcosahedronGeometry(.5,0),cup:new T.CylinderGeometry(.5,.32,1,16)}
 const batches=new Map(),tmp=new T.Object3D(),materials=new Map(),signs=[],seats=[]
 const indoorLayers=new Set(['apart','private','spa','hotel','public'])
 let litIndex=0,label=null
 let layer='land',far=1550
 function level(key,distance=1550){layer=key;far=distance}
 function insert(geo,matrix,col,lit,detail){
   const px=matrix[12],pz=matrix[14],size=far<=900?465:1180
   if(record)return record.part(geo,geometries[geo],matrix,col,layer,far,lit,detail?.name)
   if(lit&&indoorLayers.has(layer)&&litIndex++%5)lit+=10
   let key=[geo,layer,lit,far,floor(px/size),floor(pz/size)].join('/')
   const finishPart=detail&&!lit&&(geo==='box'||geo==='orb')?detail:null
   if(finishPart)key+='/'+finishPart.name
   if(!batches.has(key))batches.set(key,{geo,layer,far,lit,finishPart,matrices:compact?new PackedValues(Float32Array,1024):[],rgb:compact?new PackedValues(Uint8Array,192):[]})
   let bucket=batches.get(key)
   if(label){
    bucket.labels??=[]
    bucket.labels[bucket.matrices.length/16]=label
   }
   bucket.matrices.push(...matrix)
   const c=new T.Color(col)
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
    return tx
   }
   const material=new T.MeshBasicMaterial({map:compact?null:draw()})
   const m=new T.Mesh(new T.PlaneGeometry(l,h),material)
   m.position.set(...world(u,v,w));m.rotation.set(0,-a,roll,'YXZ');scene.add(m)
   signs.push({m,layer,draw:compact?draw:null})
  }
  function seat(u,v,w){
   const [x,top,z]=world(u,v,w)
   seats.push({x,z,top,yaw:-a})
  }
  return {part,box,cyl,rod,frame,world,sign,seat}
 }
 const groups=[]
 function finish(){
  for(let {geo,layer,far,lit,finishPart,matrices,rgb,labels} of batches.values()){
   // Separate building windows from lamps even if they use the same tint.
   const indoor=indoorLayers.has(layer)
   const key=indoor?-lit:lit
   if(!materials.has(key))materials.set(key,new T.MeshLambertMaterial({color:0xffffff}))
   let surface=materials.get(key)
   if(finishPart){surface=surface.clone();finishPart(surface,geo)}
   const m=new T.InstancedMesh(geometries[geo],surface,matrices.length/16)
   if(compact){
    matrices.take(m.instanceMatrix.array)
    m.instanceColor=new T.InstancedBufferAttribute(rgb.take(),3,true)
   }else{
    m.instanceMatrix.array.set(matrices)
    m.instanceColor=new T.InstancedBufferAttribute(new Float32Array(rgb),3)
   }
   if(geo==='box'&&indoorLayers.has(layer))m.userData.buildingParts=true
   if(labels)m.userData.labels=labels
   m.castShadow=far>900&&layer!=='water'&&!lit;m.receiveShadow=true;m.computeBoundingSphere()
   const parts=cityParts(m)
   for(const part of parts){part.userData.staticCity=true;part.matrixAutoUpdate=false;scene.add(part)}
   groups.push({parts,layer,far,bounds:m.boundingSphere})
  }
  batches.clear()
 }
 function update(x,z,d,on,night,buildingLight,late,range=1){
  const show={other:on.houses&&on.other,redEagle:on.redEagle!==false,bronzeEagle:on.bronzeEagle!==false,land:true,water:true,trees:on.trees,lamps:on.lights,apart:on.houses&&on.apart,private:on.houses&&on.private,spa:on.houses&&on.spa,hotel:on.houses&&on.hotel,public:on.houses&&on.public}
  for(let [key,m] of materials)if(key){
   const warm=Math.abs(key)%10===2
   m.emissive.set(warm?'#ffcd70':'#ffe6b4')
   m.emissiveIntensity=(key<0?buildingLight:night)*(key<-10?1-late:1)*(warm?1.5:.85)
  }
  for(let {parts,layer,far,bounds} of groups){
   let {center:c,radius:r}=bounds
   const visible=show[layer]&&d<far*2.7&&hypot(x-c.x,z-c.z)<r+min(far,330+d*1.12)*range
   for(const m of parts)m.visible=visible
  }
  for(const {m,layer,draw} of signs){
   m.visible=!!show[layer]&&d<585&&hypot(x-m.position.x,z-m.position.z)<390
   if(!draw||m.visible===!!m.material.map)continue
   if(m.visible)m.material.map=draw()
   else{
    m.material.map.dispose()
    m.material.map=null
   }
   m.material.needsUpdate=true
  }
 }
 return {place,level,finish,update,insert,seats,identify(name){label=name},
  geometry(name,shape){geometries[name]=shape}
 }
}
