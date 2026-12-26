import * as T from './three.module.min.js'

// Walk-only atlas. One palette slot per welded vertex, then indices and
// 20 poses per model. Three signed 16-bit coordinates encode unit height.
export function decodeWalks(data){
 let offset=0
 function read(Type,n){
  const field=new Type(data,offset,n)
  offset+=field.byteLength
  return field
 }
 const [tag,version,count,frames]=read(Uint16Array,4)
 if(tag!==0x574b||version!==1||count!==10||frames!==20)throw Error('Unknown pedestrian atlas')
 const models=Array.from({length:count},()=>{
  const [n,k]=read(Uint16Array,2)
  const slots=read(Uint8Array,n+(n%2)),indices=read(Uint16Array,k)
  const poses=Array.from({length:frames},()=>read(Int16Array,n*3))
  if(!n||!k||k%3||indices.some(i=>i>=n)||slots.some(c=>c>7))throw Error('Invalid pedestrian geometry')
  return {n,slots,indices,poses}
 })
 if(offset!==data.byteLength)throw Error('Invalid pedestrian atlas size')
 return models
}

const height=[1.68,1.66,1.7,1.67,1.81,1.76,1.79,1.77,1.82,1.78]
// Combine only the nearest walkers in one dynamic, indexed draw. More
// distant figures and pole walkers keep their lightweight articulated rigs.
export function crowd(scene,mobile,models){
 const limit=mobile?18000:44000
 const geometry=new T.BufferGeometry()
 const position=new T.BufferAttribute(new Float32Array(limit*3),3)
 const color=new T.BufferAttribute(new Uint8Array(limit*3),3,true)
 const index=new T.BufferAttribute(new Uint16Array(limit*6),1)
 for(const a of [position,color,index])a.setUsage(T.DynamicDrawUsage)
 geometry.setAttribute('position',position)
 geometry.setAttribute('color',color)
 geometry.setIndex(index)
 const normals=new T.BufferAttribute(new Float32Array(limit*3),3)
 normals.setUsage(T.DynamicDrawUsage)
 geometry.setAttribute('normal',normals)
 const material=new T.MeshLambertMaterial({vertexColors:true})
 const mesh=new T.Mesh(geometry,material)
 mesh.name='Пешеходы · Quaternius'
 mesh.frustumCulled=false
 mesh.receiveShadow=true
 mesh.visible=false
 scene.add(mesh)
 const palette=new Uint8Array(24),paint=new T.Color()
 let used=0,faces=0
 function draw(w,type,top,legs,skin,hair,shoe,size,phase,sx,sz){
  const {n,slots,indices,poses}=models[type]
  if(used+n>limit||faces+indices.length>index.count)return false
  const f=(phase%1)*poses.length,j=Math.floor(f),a=poses[j],b=poses[(j+1)%poses.length]
  const h=w.child?1.74*size:height[type]*(.6+.42*size),scale=h/30000
  const dx=Math.sin(w.yaw),dz=Math.cos(w.yaw),t=f-j
  const suit=type===4
  const cloth=suit?[0x38475a,0x605a50,0x344641,0x4e4952][w.seed%4]:top
  const colors=[skin,cloth,suit?cloth:legs,hair,0x2a2329,shoe,0xf5f0e7,suit?top:0xd4ab76]
  for(let i=0;i<8;i++){
   paint.setHex(colors[i])
   palette[3*i]=Math.round(paint.r*255)
   palette[3*i+1]=Math.round(paint.g*255)
   palette[3*i+2]=Math.round(paint.b*255)
  }
  const pos=position.array,rgb=color.array
  for(let i=0;i<n;i++){
   const k=i*3,o=used*3+k,c=slots[i]*3
   const x=(a[k]+t*(b[k]-a[k]))*scale,y=(a[k+1]+t*(b[k+1]-a[k+1]))*scale,z=(a[k+2]+t*(b[k+2]-a[k+2]))*scale
   // A larger head and shorter legs give younger walkers distinct proportions.
   const head=w.child?1+.19*Math.min(1,Math.max(0,(y/h-.76)*12)):1
   const u=(dz*x+dx*z)*head,v=(dz*z-dx*x)*head
   pos[o]=w.x+u
   // Adapt the feet to the local grade without shearing the upper body.
   pos[o+1]=w.y+y*(w.child?.92+.08*y/h:1)+(sx*u+sz*v)*Math.max(0,1-y/.69)
   pos[o+2]=w.z+v
   rgb[o]=palette[c];rgb[o+1]=palette[c+1];rgb[o+2]=palette[c+2]
  }
  for(let i=0;i<indices.length;i++)index.array[faces++]=used+indices[i]
  used+=n
  return true
 }
 function finish(){
  mesh.visible=used>0
  geometry.setDrawRange(0,faces)
  if(used){
   const n=normals.array,p=position.array,ix=index.array
   n.fill(0,0,used*3)
   for(let i=0;i<faces;i+=3){
    const a=ix[i]*3,b=ix[i+1]*3,c=ix[i+2]*3
    const x=p[b]-p[a],y=p[b+1]-p[a+1],z=p[b+2]-p[a+2]
    const u=p[c]-p[a],v=p[c+1]-p[a+1],w=p[c+2]-p[a+2]
    const nx=y*w-z*v,ny=z*u-x*w,nz=x*v-y*u
    n[a]+=nx;n[a+1]+=ny;n[a+2]+=nz
    n[b]+=nx;n[b+1]+=ny;n[b+2]+=nz
    n[c]+=nx;n[c+1]+=ny;n[c+2]+=nz
   }
   for(let i=0;i<used*3;i+=3){
    const d=Math.hypot(n[i],n[i+1],n[i+2])||1
    n[i]/=d;n[i+1]/=d;n[i+2]/=d
   }
  }
  if(used)for(const a of [position,color,index,normals]){
   a.clearUpdateRanges()
   a.addUpdateRange(0,a===index?faces:used*3)
   a.needsUpdate=true
  }
  used=faces=0
  return mesh.visible
 }
 return {draw,finish}
}
