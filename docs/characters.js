import * as T from './three.module.min.js'

// The source rigs are sampled offline. Each row of this texture contains
// the joint matrices of one pose, shared by every instance of that species.
export function decodeCharacter(data){
 const headerSize=new DataView(data).getUint32(0,true)
 const info=JSON.parse(new TextDecoder().decode(new Uint8Array(data,4,headerSize)))
 const {vertices:n,indices,bones,frames,painted,clips}=info
 let offset=4+Math.ceil(headerSize/4)*4
 function read(Type,count){
  const result=new Type(data,offset,count)
  offset+=Math.ceil(result.byteLength/4)*4
  return result
 }
 const attributes={
  position:new T.BufferAttribute(read(Float32Array,n*3),3),
  normal:new T.BufferAttribute(read(Float32Array,n*3),3)
 }
 if(painted)attributes.color=new T.BufferAttribute(read(Float32Array,n*3),3)
 else attributes.uv=new T.BufferAttribute(read(Float32Array,n*2),2)
 attributes.joints=new T.BufferAttribute(read(Uint8Array,n*4),4)
 attributes.weights=new T.BufferAttribute(read(Float32Array,n*4),4)
 const index=new T.BufferAttribute(read(Uint16Array,indices),1)
 const matrices=read(Float32Array,bones*frames*16)
 if(offset!==data.byteLength||index.array.some(i=>i>=n)||attributes.joints.array.some(i=>i>=bones))throw Error('Character geometry')
 const poses=new T.DataTexture(matrices,bones*4,frames,T.RGBAFormat,T.FloatType)
 poses.needsUpdate=true
 return {attributes,index,poses,clips,painted}
}

const assets=new Map()
export function loadCharacter(name){
 if(assets.has(name))return assets.get(name)
 if(typeof DecompressionStream==='undefined')return Promise.resolve(null)
 const url=file=>new URL('./characters/'+file+'?v=2',import.meta.url)
 const task=(async()=>{
  const response=await fetch(url(name+'.bin.gz'))
  if(!response.ok)throw Error(response.status)
  const stream=response.body.pipeThrough(new DecompressionStream('gzip'))
  const asset=decodeCharacter(await new Response(stream).arrayBuffer())
  if(!asset.painted){
   asset.map=await new T.TextureLoader().loadAsync(url(name+'.webp'))
   asset.map.flipY=false
   asset.map.colorSpace=T.SRGBColorSpace
   asset.map.anisotropy=4
  }
  return asset
 })().catch(error=>{
  assets.delete(name)
  console.warn('Модель '+name,error)
  return null
 })
 assets.set(name,task)
 return task
}

const skinning=`
attribute vec4 joints;
attribute vec4 weights;
attribute vec4 gait;
attribute vec4 blendGait;
uniform highp sampler2D poses;
mat4 jointAt(float joint,float frame){
 int column=int(joint)*4;
 int row=int(frame);
 return mat4(texelFetch(poses,ivec2(column,row),0),texelFetch(poses,ivec2(column+1,row),0),
             texelFetch(poses,ivec2(column+2,row),0),texelFetch(poses,ivec2(column+3,row),0));
}
mat4 blendJoint(float joint,vec4 clip){
 mat4 a=jointAt(joint,clip.x);
 mat4 b=jointAt(joint,clip.y);
 return a+(b-a)*clip.z;
}
mat4 poseAt(vec4 clip){
 return blendJoint(joints.x,clip)*weights.x+blendJoint(joints.y,clip)*weights.y+
        blendJoint(joints.z,clip)*weights.z+blendJoint(joints.w,clip)*weights.w;
}
`

export function character(asset,count=1){
 const geometry=new T.BufferGeometry()
 for(const [name,value] of Object.entries(asset.attributes))geometry.setAttribute(name,value)
 geometry.setIndex(asset.index)
 const gait=new T.InstancedBufferAttribute(new Float32Array(count*4),4)
 const blend=new T.InstancedBufferAttribute(new Float32Array(count*4),4)
 geometry.setAttribute('gait',gait)
 geometry.setAttribute('blendGait',blend)
 const paint=new T.MeshLambertMaterial({map:asset.map,vertexColors:asset.painted,side:T.DoubleSide})
 paint.onBeforeCompile=shader=>{
  shader.uniforms.poses={value:asset.poses}
  shader.vertexShader=skinning+shader.vertexShader
   .replace('#include <beginnormal_vertex>',`
    #include <beginnormal_vertex>
    mat4 skin=poseAt(gait);
    if(blendGait.w>0.)skin+=(poseAt(blendGait)-skin)*blendGait.w;
    objectNormal=normalize(mat3(skin)*objectNormal);
   `)
   .replace('#include <begin_vertex>',`
    #include <begin_vertex>
    transformed=(skin*vec4(position,1.)).xyz;
   `)
 }
 const mesh=new T.InstancedMesh(geometry,paint,count)
 mesh.frustumCulled=false
 mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
 function sample(buffer,index,clip,phase,weight){
  const {start,count}=asset.clips[clip]
  const frame=(phase-Math.floor(phase))*count,j=Math.floor(frame)
  buffer.setXYZW(index,start+j,start+(j+1)%count,frame-j,weight)
 }
 function pose(index,clip,phase,other=clip,otherPhase=phase,weight=0){
  sample(gait,index,clip,phase,0)
  sample(blend,index,other,otherPhase,weight)
 }
 function finish(n){
  mesh.count=n
  mesh.visible=n>0
  if(n){
   gait.needsUpdate=blend.needsUpdate=mesh.instanceMatrix.needsUpdate=true
   if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true
  }
 }
 return {mesh,paint,pose,finish}
}

// Distances drive the stride. A stopped character cross-fades back to
// breathing and looking around, even when the camera has stopped moving.
export function hikerModel(asset){
 const {mesh,pose,finish,paint}=character(asset)
 const body=new T.Group()
 mesh.rotation.y=Math.PI
 body.add(mesh)
 let pace=0,phase=0,clock=0,heading=0,air=0
 return {body,paint,animate(dt,turn,unused,slope,travel,speed,unusedGear,motion){
  clock+=dt
  const target=Math.min(1,Math.abs(travel)/Math.max(.001,dt)*2)
  pace+=(target-pace)*(1-Math.exp(-dt*10))
  const running=T.MathUtils.smoothstep(speed,7.5,11.5)
  const step=1.47+running*.66
  phase+=travel/step
  if(motion&&Math.hypot(motion.x,motion.z)>.001){
   const desired=travel<0?0:Math.atan2(-motion.x,-motion.z)-body.rotation.y
   const delta=desired-heading
   heading+=Math.atan2(Math.sin(delta),Math.cos(delta))*(1-Math.exp(-dt*15))
  }
  mesh.rotation.y=Math.PI+heading
  air+=((motion?.lift>.035?1:0)-air)*(1-Math.exp(-dt*18))
  const still=clock%16
  const look=T.MathUtils.smoothstep(still,0,.6)*(1-T.MathUtils.smoothstep(still,4.4,5))
  const idle=look>.5?'look':'idle'
  if(air>.01)pose(0,'walk',phase,'jump',0,air)
  else if(pace<.01)pose(0,'idle',clock/5,'look',still/5,look)
  else if(pace<.99)pose(0,idle,clock/5,'walk',phase,pace)
  else pose(0,'walk',phase,'run',phase,running)
  finish(1)
 }}
}
