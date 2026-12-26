import * as T from './three.module.min.js'

// Centre of the nine falls from Kavkaz.Travel. The regional height grid
// resolves the valley, but the cliff and individual channels are smaller
// than a grid cell. Fit their edges to the local surface.
export const sofiaPoint=[-115998,51640]
export function sofiaFalls(road,height){
 const [x,z]=sofiaPoint
 const scene=new T.Group()
 scene.name='Софийские водопады'
 road.add(scene)
 const stone=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 const cliff=[],tones=[],indices=[]
 const tint=new T.Color()
 // X runs along the face, Z is upstream. Both banks taper into the DEM.
 function profile(u,v){
  const y=height(x+u,z+v)
  const edge=1-T.MathUtils.smoothstep(Math.abs(u),116,210)
  const foot=y+.18
  const lip=foot+61+11*Math.sin(u*.07)
  const slope=T.MathUtils.smoothstep(v,-14,7)
  const taper=edge*(1-T.MathUtils.smoothstep(Math.abs(v),25,156))
  const rock=2.6*Math.sin(u*.13+v*.27)+1.15*Math.sin(u*.28-v*.12)
  return T.MathUtils.lerp(y,T.MathUtils.lerp(foot,lip+rock,slope),taper)
 }
 const rows=[-156,-125,-85,-60,-42,-27,-14,-11,-8,-5,-2,1,4,7,16,35,50,75,105,130,156]
 for(const [row,v] of rows.entries()){
  for(let j=0;j<=106;j++){
   const u=j*4-212,y=profile(u,v)
   const margin=Math.min(212-Math.abs(u),156-Math.abs(v))
   const exposed=T.MathUtils.smoothstep(margin,0,44)
   const bank=1-T.MathUtils.smoothstep(Math.abs(v),16,80)
   cliff.push(x+u,y-1.4*(1-exposed)+.26*exposed,z+v)
   tint.set('#798069').lerp(new T.Color(v>7?'#b7b6af':'#676967'),bank*exposed)
   if(v>7&&v<76)tint.lerp(new T.Color('#c5d4d9'),.3+.26*Math.sin(u*.067))
   tint.multiplyScalar(.84+.16*Math.sin(j*2.32+row*1.92)).toArray(tones,tones.length)
   const k=row*107+j
   if(j&&row)indices.push(k-108,k-1,k,k-108,k,k-107)
  }
 }
 const rock=new T.BufferGeometry()
 rock.setAttribute('position',new T.Float32BufferAttribute(cliff,3))
 rock.setAttribute('color',new T.Float32BufferAttribute(tones,3))
 rock.setIndex(indices)
 rock.computeVertexNormals()
 scene.add(new T.Mesh(rock,stone))
 const water=new T.MeshBasicMaterial({color:0xd9f4ff,side:T.DoubleSide,transparent:true,opacity:.9,depthWrite:false})
 const ice=new T.MeshLambertMaterial({color:0xbdd5e2,side:T.DoubleSide})
 const flows=[]
 for(const [i,u] of [-99,-78,-54,-39,-15,7,34,72,94].entries()){
  const w=1.65+(i%4)*.65
  const bottom=profile(u,-14),top=profile(u,7)
  const points=[],idx=[]
  for(let k=0;k<=32;k++){
   const t=k/32
   const v=7-21*t-10*Math.sin(t*Math.PI)
   const y=top-(top-bottom)*t
   const drift=2.3*Math.sin(t*4+i)*Math.sin(t*Math.PI)
   for(const s of [-1,1])points.push(x+u+drift+s*w*(.5+t*.5),y+.6,z+v)
   if(k)idx.push(k*2-2,k*2-1,k*2,k*2,k*2-1,k*2+1)
  }
  // Feed the lip from the snowfield rather than ending in mid-air.
  for(let k=1;k<=18;k++){
   const v=7+k*3
   const a=u+2*Math.sin(k*.32)
   for(const s of [-1,1])points.push(x+a+s*w*.5,profile(a,v)+.9,z+v)
   const n=64+k*2
   if(k===1)idx.push(0,1,n,1,n,n+1)
   else idx.push(n-2,n-1,n,n,n-1,n+1)
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(points,3))
  geo.setIndex(idx)
  geo.computeVertexNormals()
  const strip=new T.Mesh(geo,water)
  const ripples=new T.Mesh(new T.SphereGeometry(1,10,6),water)
  ripples.position.set(x+u,bottom+.7,z-16)
  ripples.scale.set(w*2,.46,w*1.4)
  scene.add(ripples)
  scene.add(strip)
  const spray=new T.Mesh(new T.SphereGeometry(1,10,6),water)
  spray.position.set(x+u,bottom+1,z-15)
  spray.scale.set(w*1.6,2,w*.95)
  scene.add(spray)
  flows.push({strip,spray,points})
 }
 const rocks=new T.InstancedMesh(new T.DodecahedronGeometry(1,0),new T.MeshLambertMaterial(),560)
 const stonePose=new T.Object3D()
 const palette=['#686868','#84837c','#736e66','#a09785']
 for(let i=0;i<rocks.count;i++){
  const u=161*Math.sin(i*19.34),v=75*Math.cos(i*2.4)
  const scale=1.3+3.6*Math.abs(Math.sin(i*13))
  stonePose.position.set(x+u,profile(u,v)-.7,z+v)
  stonePose.rotation.set(i*.18,i*.38,i*.07)
  stonePose.scale.set(scale,scale*.55,scale*.94)
  stonePose.updateMatrix()
  rocks.setMatrixAt(i,stonePose.matrix)
  rocks.setColorAt(i,tint.set(palette[i%4]))
 }
 scene.add(rocks)
 const mist=new T.PointsMaterial({size:1.5,color:0xe0f5ff,opacity:.54,transparent:true,depthWrite:false})
 const drops=new T.BufferGeometry()
 const positions=new T.Float32BufferAttribute(new Float32Array(9*94*3),3)
 drops.setAttribute('position',positions)
 const particles=new T.Points(drops,mist)
 particles.frustumCulled=false
 scene.add(particles)
 return (time,cam,season,day)=>{
  const winter=season==='winter'
  stone.color.set(winter?'#dae8f2':'#ffffff')
  const active=Math.hypot(cam.position.x-x,cam.position.z-z)<1600
  particles.visible=active&&!winter
  water.color.set(0xd9f4ff).multiplyScalar(.16+.84*day)
  for(const [i,{strip,spray,points}] of flows.entries()){
   strip.material=winter?ice:water
   spray.visible=!winter
   if(!active||winter)continue
   for(let k=0;k<94;k++){
    const t=(k*.618+time*.79+i*.23)%1
    const j=Math.floor(t*32)*6
    const f=t*32%1
    const mix=n=>T.MathUtils.lerp(points[j+n],points[j+n+6],f)
    positions.setXYZ(i*94+k,mix(0)+Math.sin(k*14)*4*t,mix(1),mix(2)-Math.sin(k)*3*t)
   }
  }
  positions.needsUpdate=particles.visible
 }
}
