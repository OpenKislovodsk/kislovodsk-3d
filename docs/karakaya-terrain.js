import * as T from './three.module.min.js'
import {fallPath,upper,lower,malka} from './karakaya-data.js?v=1'
import {fallName,fallPoint} from './karakaya.js?v=1'

const {sin,cos,hypot,ceil}=Math
const [x0,z0]=fallPoint
const base=lower[0][2]-880,drop=upper.at(-1)[2]-lower[0][2]
const rock=new T.Color('#736e63'),wet=new T.Color('#3c3836'),moss=new T.Color('#627640')

// The two sides of the cleft have different profiles. On the south side
// the fractured rock turns back into a hollow above the plunge pool.
function cliffs(terrain){
 const pixels=new Uint8Array(256*256*4)
 for(let i=0;i<256*256;i++){
  const x=i%256,y=Math.floor(i/256)
  const u=x+.8*sin(y*.09)+.4*cos(y*.3)
  const grain=sin(12*x+91*y)*26+sin(32*x-84*y)*14
  const shade=164+grain+30*sin(u*.73)+27*cos(u*.36)+17*sin(u*1.35+y*.14)
  pixels.set([shade,shade,shade,255],i*4)
 }
 const map=new T.DataTexture(pixels,256,256)
 map.wrapS=map.wrapT=T.RepeatWrapping
 map.magFilter=T.LinearFilter
 map.minFilter=T.LinearMipmapLinearFilter
 map.generateMipmaps=true
 map.needsUpdate=true
 const uv=[]
 const vertices=[],colors=[],index=[]
 const tone=new T.Color()
 for(const side of [-1,1]){
  const start=vertices.length/3
  for(let i=0;i<=84;i++){
   const x=i-44
   const rim=54+9*sin(i*.052+side)+4*cos(i*.13)+1.8*sin(i*.43)+cos(i*3.9)
   const end=Math.min(1,i/(side>0?38:25),(84-i)/16)
   for(let j=0;j<=50;j++){
    const t=j/50
    const y=-5+t*rim*end*(side>0?.86:1.15)
    const hollow=side>0?9*Math.exp(-((x+5)**2+(y-23)**2)/105):0
    const strata=1.2*sin(i*.94+sin(j*.14))+.65*cos(i*2.6+j*.18)+.4*sin(i*7+j*.91)
    const bank=5.4+Math.abs(x)*.24+6*t*t+(side>0?6:0)+strata+hollow+Math.max(0,-x-16)*.25
    const z=x>0?-x*.28:x*.25
    const v=z0+z+side*bank
    vertices.push(x0+x,base+y,v)
    uv.push((x+.1*strata)/9,y/13)
    const shade=1.12+.3*cos(i*.8)+.17*sin(i*8+j*7)
    tone.copy(rock).lerp(wet,Math.max(0,1-t*1.6)).lerp(moss,Math.max(0,sin(i*.37+j*.06)*.5-.19))
    tone.multiplyScalar(shade).toArray(colors,colors.length)
    const p=start+i*51+j
    if(i&&j)index.push(p-52,p-51,p,p-52,p,p-1)
   }
  }
  // Fold each crest back into the hillside instead of leaving an open edge.
  for(let i=0;i<=84;i++){
   const p=start+i*51+50
   const x=vertices[p*3],z=vertices[p*3+2]
   let prev=p
   for(let j=1;j<=12;j++){
    const v=z+side*j*3.7
    const height=terrain.surface(x,v,true)
    const y=vertices[p*3+1]
    const a=j/12
    const id=vertices.length/3
    vertices.push(x,y+(height-y)*a+sin(a*Math.PI)*(4*cos(i*.23+j*.73)+3*sin(i*.54)+.75*cos(i*5+j*4))-a*1.2,v)
    uv.push((x-x0)/9,(y-base+4*j)/13)
    tone.copy(rock).lerp(moss,a*.66).multiplyScalar(.95+.13*cos(i*3+j)).toArray(colors,colors.length)
    if(i){
     const q=j===1?prev-51:prev-12
     index.push(q,prev,id,q,id,id-12)
    }
    prev=id
   }
  }
 }
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geometry.setIndex(index)
 geometry.computeVertexNormals()
 return new T.Mesh(geometry,new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true,map,flatShading:true}))
}

function cascade(){
 const pixels=new Uint8Array(128*256*4)
 for(let j=0;j<256;j++)for(let i=0;i<128;i++){
  const u=i+3*sin(j*.073)+2*cos(j*.15+i*.07)
  const a=.61+.14*sin(u*.49)+.09*sin(u*.25)+.12*cos(u*.69+j*.22)+.09*cos(i*.12+j*.5)
  const grain=.89+.11*sin(i*93+j*113)
  const value=255*grain*Math.min(1,a+.26)
  pixels.set([value,value*.98,value*.95,255*Math.min(1,a+.5)],(j*128+i)*4)
 }
 const map=new T.DataTexture(pixels,128,256)
 map.wrapT=T.RepeatWrapping
 map.magFilter=T.LinearFilter
 map.minFilter=T.LinearFilter
 map.needsUpdate=true
 const geometry=new T.PlaneGeometry(1,1,32,48)
 const {position,uv}=geometry.attributes
 for(let i=0;i<position.count;i++){
  const u=uv.getX(i)-.5,t=1-uv.getY(i)
  const width=4.7+t*4.6+sin(t*11)*.5+sin(t*32)*.13
  const x=.7-5.2*Math.sqrt(t)-2.5*t+.72*cos(13*u+3*t)+.24*sin(60*u+6*t)
  position.setXYZ(i,x0+x,base+drop*(1-t)+.12,z0+u*width-x*.22+.5*sin(7*t)+.29*sin(14*u+13*t))
  uv.setY(i,(1-t)*1.65)
 }
 const water=new T.Mesh(geometry,new T.MeshBasicMaterial({map,side:T.DoubleSide,transparent:true,depthWrite:false}))
 const spray=new T.BufferGeometry()
 const mist=new Float32Array(1120*3)
 spray.setAttribute('position',new T.BufferAttribute(mist,3))
 const dot=new Uint8Array(32*32*4)
 for(let i=0;i<1024;i++){
  const r=hypot(i%32-15.5,Math.floor(i/32)-15.5)/16
  dot.set([255,255,255,255*Math.max(0,1-r*r)**2],4*i)
 }
 const mistMap=new T.DataTexture(dot,32,32)
 mistMap.needsUpdate=true
 const dust=new T.Points(spray,new T.PointsMaterial({map:mistMap,color:0xf5f4ee,size:1.65,transparent:true,opacity:.18,depthWrite:false}))
 dust.frustumCulled=false
 function update(time){
  map.offset.y=time*1.25
  for(let i=0;i<mist.length;i+=3){
   const t=(i*.173+time*.53)%1
   const radius=1.4+t*8
   mist[i]=x0-4+radius*cos(i*38)-t*5
   mist[i+1]=base+.45+sin(t*Math.PI)*(2+5*Math.abs(sin(i*27)))+2*sin(i*2.1)
   mist[i+2]=z0+radius*sin(i*38)
  }
  spray.attributes.position.needsUpdate=true
 }
 update(0)
 return {water,dust,update}
}

function scree(terrain){
 const stone=new T.DodecahedronGeometry(1,0)
 const debris=new T.InstancedMesh(stone,new T.MeshLambertMaterial({flatShading:true}),280)
 const transform=new T.Object3D(),color=new T.Color()
 for(let i=0;i<debris.count;i++){
  const x=x0-8-40*(.5+.5*sin(i*37.71+i*.23))
  const z=z0+4.4*cos(i*54.31)+(i%2?-1:1)*(8.4+10*sin(i*47))
  const y=terrain.surface(x,z,true)
  const size=.14+.46*(.5+.5*sin(i*24.7))**3
  transform.position.set(x,y,z)
  transform.rotation.set(i*3.1,i*.43,i*1.17)
  transform.scale.set(size*1.5,size*.68,size)
  transform.updateMatrix()
  debris.setMatrixAt(i,transform.matrix)
  debris.setColorAt(i,color.set(i%3?'#797367':'#a39786').multiplyScalar(.8+.23*sin(i)))
 }
 return debris
}

export function buildKarakaya(road,terrain,roadMesh){
 const path=[]
 for(let i=1;i<fallPath.length;i++){
  const [a,b]=fallPath[i-1],[u,v]=fallPath[i],n=ceil(hypot(a-u,b-v)/1.5)
  for(let j=0;j<n;j++){
   const x=a+(u-a)*j/n,z=b+(v-b)*j/n
   path.push([x,z,terrain.surface(x,z,true)+880])
  }
 }
 const [x,z]=fallPath.at(-1)
 path.push([x,z,terrain.surface(x,z,true)+880])
 const trail=roadMesh(path,[[-.7,.03],[0,.1],[.7,.03]],['#9d8d74','#b7a586','#9d8d74'])
 trail.name='Тропа к Каракая-Су'
 road.add(trail)
 const group=new T.Group()
 const currents=[]
 const {water,dust,update}=cascade()
 group.name=fallName
 for(const axis of [upper,lower,malka]){
  const w=axis===malka?4:axis===upper?2.3:2.7
  const stream=roadMesh(axis,[[-w-.45,-.3],[-w,.08],[0,.11],[w,.08],[w+.45,-.3]],
   ['#87776c','#b4ae9e','#96938a','#c0b7a8','#867565'])
  stream.name=axis===malka?'Малка':'Каракая-Су'
  const uv=[],pos=stream.geometry.attributes.position
  let length=0
  for(let i=0;i<axis.length;i++){
   if(i)length+=hypot(axis[i][0]-axis[i-1][0],axis[i][1]-axis[i-1][1])
   for(let j=0;j<5;j++){
    uv.push(j*.25,1-length/12)
    const k=i*5+j
    const edge=j===0||j===4
    const wave=.31*sin(i*1.37+j*4.75)+.32*cos(i*.54+j*6.2)
    if(edge){
     pos.setX(k,pos.getX(k)+wave)
     pos.setZ(k,pos.getZ(k)+wave)
    }
    pos.setY(k,pos.getY(k)+.06*sin(i*3+j*4))
   }
  }
  stream.geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  stream.material.map=water.material.map.clone()
  stream.material.map.repeat.x=2
  stream.material.map.wrapS=T.RepeatWrapping
  stream.material.map.needsUpdate=true
  stream.material.color.set('#deded9')
  stream.material.emissive.set('#464948')
  currents.push(stream.material.map)
  road.add(stream)
 }
 group.add(cliffs(terrain),scree(terrain),water,dust)
 group.traverse(mesh=>{if(mesh.isMesh)mesh.userData.landmark=fallName})
 road.add(group)
 return {group,update(time){
  update(time)
  for(const map of currents)map.offset.y=time*.32
 }}
}
