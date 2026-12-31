import * as T from './three.module.min.js'

// Two heads face one another across each marked crossing. Only the
// silhouettes change, and only on the edges of signal phases.
export function crossingLights(scene,walks,control,terrain){
 walks=walks.filter(a=>a.junction)
 if(!walks.length)return
 const geometry=new T.BoxGeometry(),m=new T.Matrix4(),color=new T.Color()
 const posts=new T.InstancedMesh(geometry,new T.MeshLambertMaterial(),walks.length*24)
 const lamps=new T.InstancedMesh(geometry,new T.MeshBasicMaterial(),walks.length*24)
 posts.name='Пешеходные светофоры';lamps.name='Сигналы перехода'
 for(const mesh of [posts,lamps]){
  mesh.count=0
  mesh.visible=false
  mesh.frustumCulled=false
  scene.add(mesh)
 }
 let ix=Infinity,iz=Infinity,last=-1
 const active=[]
 function put(mesh,p,x,y,z,w,h,d,c,a=0){
  const {dx,dz}=p,co=Math.cos(a),si=Math.sin(a)
  m.set(dz*co*w,-dz*si*h,dx*d,p.x+dz*x+dx*z,
        si*w,co*h,0,p.y+y,
        -dx*co*w,dx*si*h,dz*d,p.z-dx*x+dz*z,
        0,0,0,1)
  mesh.setMatrixAt(mesh.count,m)
  mesh.setColorAt(mesh.count++,color.setHex(c))
 }
 function upload(mesh){
  mesh.visible=mesh.count>0
  if(mesh.count){
   mesh.instanceMatrix.needsUpdate=true
   mesh.instanceColor.needsUpdate=true
  }
 }
 return (t,eye,enabled)=>{
  if(!enabled){posts.visible=lamps.visible=false;ix=Infinity;return}
  if(Math.hypot(eye.x-ix,eye.z-iz)>45){
   posts.count=active.length=0;ix=eye.x;iz=eye.z;last=-1
   for(const a of walks){
    if((a.x-ix)**2+(a.z-iz)**2>380**2)continue
    for(const side of [-1,1]){
     const x=a.x+side*a.u*(a.reach-.28)+a.v*1.64,z=a.z+side*a.v*(a.reach-.28)-a.u*1.64
     const p={x,z,y:terrain.ground(x,z),dx:-side*a.u,dz:-side*a.v,j:a.junction}
     active.push(p)
     put(posts,p,0,1.38,0,.105,3.15,.105,0x4a5358)
     put(posts,p,0,2.96,0,.13,.05,.13,0x2f383d)
    put(posts,p,0,.3,0,.19,.62,.19,0x343d42)
    put(posts,p,0,2.46,.12,.44,.94,.2,0x20262d)
    for(const y of [2.24,2.68])for(const k of [-1,1])put(posts,p,k*.21,y+.02,.3,.026,.38,.17,0x2b3339)
     put(posts,p,0,2.46,.23,.43,.89,.04,0x10161b)
     for(const y of [2.47,2.92])put(posts,p,0,y,.32,.48,.035,.23,0x333c42)
    }
   }
   upload(posts)
  }
  if(last===Math.floor(t))return
  last=Math.floor(t);lamps.count=0
  for(const p of active){
   for(const go of [false,true]){
    const lit=control.canWalk(p.j,t)===go
    const tint=go?(lit?0x45ff83:0x1b342a):(lit?0xff3c32:0x3f2021)
    const y=go?2.26:2.7
    put(lamps,p,0,y+.111,.27,.075,.076,.024,tint)
    put(lamps,p,0,y,.27,.074,.149,.023,tint)
    for(const k of [-1,1]){
     put(lamps,p,k*(go?.05:.024),y-.115,.27,.038,.145,.024,tint,k*(go?.59:.03))
     put(lamps,p,k*(go?.088:.062),y+.001,.27,.035,.133,.024,tint,k*(go?.83:.16))
    }
   }
  }
  upload(lamps)
 }
}
