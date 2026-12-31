import * as T from './three.module.min.js'
import {distantObjects} from './mountain-view.js?v=1'
import {pastures} from './herd-sites.js?v=1'
import {loadCharacter,character} from './characters.js?v=21323'

const {sin,cos,PI,hypot}=Math
const kinds={
 sheep:{name:'Овцы',coats:['#f2e7cf','#e5daca','#f9f5ec','#ded2b8','#9f8774'],size:.62,body:[.32,.31,.57],neck:[.38,.68],leg:.46},
 cow:{name:'Коровы',coats:['#fff9ed','#b55b34','#f3ede1','#c58456','#a96b44'],size:1.15,body:[.42,.48,.89],neck:[.69,1.14],leg:.78},
 horse:{name:'Лошади',coats:['#964521','#603525','#b56f36','#523c36','#d7d0c1'],size:1.3,body:[.36,.43,.88],neck:[.58,1.32],leg:.97}
}

// The body and the moving parts are shared by all animals of a species.
// The model faces local +Z, with the neck pivot at the withers.
function geometry(build){
 const positions=[],normals=[],colors=[]
 const part=(shape,x,y,z,w,h,d,color,tilt=0,roll=0)=>{
  const g=shape.index?shape.toNonIndexed():shape.clone()
  g.scale(w,h,d).rotateX(tilt).rotateZ(roll).translate(x,y,z)
  const {position,normal}=g.attributes
  const c=new T.Color(color)
  for(let i=0;i<position.count;i++){
   positions.push(position.getX(i),position.getY(i),position.getZ(i))
   normals.push(normal.getX(i),normal.getY(i),normal.getZ(i))
   colors.push(c.r,c.g,c.b)
  }
  g.dispose()
 }
 const ball=new T.SphereGeometry(1,8,5),cone=new T.ConeGeometry(1,1,6)
 const oval=(...args)=>part(ball,...args)
 const tip=(...args)=>part(cone,...args)
 build(oval,tip)
 const g=new T.BufferGeometry()
 for(const [key,data] of [['position',positions],['normal',normals],['color',colors]]){
  g.setAttribute(key,new T.Float32BufferAttribute(data,3))
 }
 return g
}
function model(type){
 const {body,neck,leg,size}=kinds[type]
 const sheep=type==='sheep',horse=type==='horse'
 const coat='#ffffff',dark='#372e29',hoof='#292420'
 const torso=geometry((oval,tip)=>{
  oval(0,size,0,...body,coat)
  if(sheep){
   for(const side of [-1,1])for(let i=-1;i<=1;i++){
    oval(.17*side,size+.15,i*.25,.16,.16,.2,'#f7f2e5')
   }
  }else{
   oval(0,size+.01,-.55,.38,.38,.44,coat)
   oval(0,size+.03,.5,.38,.41,.4,coat)
   if(!horse){
    oval(0,.75,-.5,.2,.17,.25,'#df9d84')
    for(const side of [-1,1]){
     oval(side*.31,1.31,-.25,.13,.31,.29,'#43362f',.5)
     oval(side*.32,1.03,.37,.12,.25,.24,'#342720',-.45)
    }
   }
  }
 })
 const head=geometry((oval,tip)=>{
  const z=sheep?.28:horse?.59:.49,y=horse?.53:sheep?.02:.13
  const r=sheep?.12:horse?.19:.25
  oval(0,y*.5,z*.5,r,r*1.32,hypot(z,y)*.62,coat,-Math.atan2(y,z))
  oval(0,y,z,r*.85,r*1.13,r*1.28,sheep?dark:coat)
  const snout=horse?.28:sheep?.085:.17
  oval(0,y-.1,z+snout,r*.63,r*.68,snout*.91,sheep?'#635343':horse?'#493a33':'#d6aa90',.35)
  for(const side of [-1,1]){
   oval(side*r*.77,y+.035,z+.056,.025,.028,.029,'#191714')
   if(horse){
    tip(side*.09,y+.23,z-.04,.053,.26,.073,dark,-.2,-side*.23)
    oval(side*.07,y-.09,z+.38,.03,.022,.024,hoof)
   }else{
    oval(side*r*1.17,y+.065,z-.04,r*.78,.039,r*.32,sheep?'#504236':dark,0,side*.35)
    if(!sheep)tip(side*.23,y+.19,z-.06,.045,.24,.04,'#ecd7af',-.19,-side*.65)
   }
  }
  if(sheep)oval(0,y+.12,z-.04,.143,.1,.152,coat)
  if(horse){
   oval(0,y+.19,z-.1,.16,.13,.18,dark)
   oval(0,.39,.2,.145,.11,.4,dark,-.66)
   oval(0,y+.025,z+.16,.046,.12,.066,'#e4d4b9',.48)
  }
 })
 const legs=[-1,1].map(pair=>geometry(oval=>{
  const w=sheep?.041:horse?.066:.086
  for(const side of [-1,1])for(const front of [-1,1]){
   if(side*front!==pair)continue
   const z=front*(sheep?.31:.54),x=side*(sheep?.16:.225)
   oval(x,leg*.77-leg,z,w*1.46,leg*.41,w*1.85,coat)
   oval(x,leg*.35-leg,z,w*.78,leg*.37,w*.98,sheep?'#60554c':dark)
   oval(x,.052-leg,z+.029,w*1.12,.065,w*1.4,hoof)
  }
 }))
 const tail=geometry(oval=>{
  if(sheep)oval(0,-.07,-.035,.066,.11,.07,coat)
  else{
   oval(0,-.26,-.09,horse?.099:.037,.35,horse?.12:.046,dark,.25)
   oval(0,-.57,-.18,horse?.092:.045,horse?.28:.14,horse?.1:.06,dark,.38)
  }
 })
 return {torso,head,legs,tail,neck,body}
}

function scatter(terrain,site,seed){
 const [, ,x,z,angle,type,count]=site
 const animals=[],rule=kinds[type]
 let state=seed
 function random(){
  state=(Math.imul(state,1664525)+1013904223)>>>0
  return state/4294967296
 }
 const spacing=type==='sheep'?1.38:3.15
 const c=cos(angle),s=sin(angle)
 for(let attempt=0;attempt<180&&animals.length<count;attempt++){
  const u=(random()-.5)*22,v=(random()-.5)*13
  const a=x+u*c-v*s,b=z+u*s+v*c
  if(animals.some(p=>hypot(a-p.x,b-p.z)<spacing))continue
  const y=terrain.surface(a,b,true)
  if(y==null)continue
  const dx=terrain.surface(a+1,b,true)-terrain.surface(a-1,b,true)
  const dz=terrain.surface(a,b+1,true)-terrain.surface(a,b-1,true)
  if(!Number.isFinite(dx+dz)||hypot(dx,dz)>.52)continue
  const facing=angle+PI*(random()*1.6-.8)+(random()>.55?PI:0)
  const slope=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(-dx,2,-dz).normalize())
  slope.multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),facing))
  const scale=.88+random()*.2
  const color=new T.Color(rule.coats[Math.floor(random()*rule.coats.length)])
  animals.push({x:a,y,z:b,slope,scale,color,phase:random()*PI*2,graze:random()>.22})
 }
 // Give a few animals room to take short steps without crossing a neighbour.
 for(const [i,p] of animals.entries()){
  if(i%5!==0)continue
  const distance=type==='sheep'?.72:1.32
  const end=new T.Vector3(0,0,distance).applyQuaternion(p.slope)
  const u=p.x+end.x,v=p.z+end.z
  const height=terrain.surface(u,v,true)
  if(height==null||Math.abs(height-p.y-end.y)>.08)continue
  if(animals.some(q=>p!==q&&hypot(u-q.x,v-q.z)<spacing))continue
  end.y=height-p.y
  p.step=end
 }
 return {x,z,animals}
}

export function mountainHerds(scene,terrains){
 const groups={sheep:[],cow:[],horse:[]}
 for(const [i,site] of pastures.entries()){
  const terrain=terrains[site[0]]
  if(terrain)groups[site[5]].push(scatter(terrain,site,i+127))
 }
 const material=new T.MeshLambertMaterial({vertexColors:true})
 const shade=new T.MeshBasicMaterial({color:'#342d20',transparent:true,opacity:.25,depthWrite:false})
 const shadow=new T.CircleGeometry(1,10).rotateX(-PI/2)
 const root=new T.Object3D(),local=new T.Object3D(),matrix=new T.Matrix4()
 const batches=[]
 for(const [type,sites] of Object.entries(groups)){
  if(!sites.length)continue
  const {torso,head,legs,tail,neck,body}=model(type)
  const count=sites.reduce((sum,site)=>sum+site.animals.length,0)
  function batch(g,mat=material){
   const mesh=new T.InstancedMesh(g,mat,count)
   mesh.name=kinds[type].name
   mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
   mesh.frustumCulled=false
   mesh.count=0
   scene.add(mesh)
   return mesh
  }
  const parts=[batch(torso),batch(head),batch(legs[0]),batch(legs[1]),batch(tail),batch(shadow,shade)]
  const group={type,sites,parts,neck,body}
  batches.push(group)
  if(typeof Image!=='undefined'&&typeof DecompressionStream!=='undefined'){
   loadCharacter(type).then(asset=>{
    if(!asset)return
    group.rig=character(asset,count)
    group.rig.mesh.name=kinds[type].name+' · близкий план'
    group.rig.finish(0)
    scene.add(group.rig.mesh)
   })
  }
 }
 const distant=distantObjects(scene,'Стада · дальний план',pastures.reduce((n,p)=>n+p[6],0))
 let tick=-1
 const coat=new T.Color(),white=new T.Color(0xffffff)
 return (time,eye,enabled)=>{
  const now=Math.floor(time*15)
  if(tick===now&&enabled)return
  tick=now
  for(const {type,sites,parts,neck,body,rig} of batches){
   let index=0,near=0,shadows=0
   if(enabled)for(const site of sites){
    const range=hypot(site.x-eye.x,site.z-eye.z)
    if(range>6500)continue
    for(const {x,y,z,slope,scale,color,phase,graze,step} of site.animals){
     if(range>530||Math.abs(y-eye.y)>260){
      if(Math.abs(y-eye.y)<6500)distant.add(x,y+kinds[type].size,z,color)
      continue
     }
     const wave=time*.43+phase
     const dip=graze?T.MathUtils.smoothstep(sin(wave*.42),-.85,.16):Math.max(0,sin(wave))*.27
     const pace=step?.5-.5*cos(time*.48+phase):0
     const stride=step?.23*sin(time*4+phase)*sin(time*.48+phase):0
     root.position.set(x,y,z)
     if(step)root.position.addScaledVector(step,pace)
     root.quaternion.copy(slope)
     root.scale.setScalar(scale)
     root.updateMatrix()
     const detail=rig&&range<115&&Math.abs(y-eye.y)<95
     if(detail){
      rig.mesh.setMatrixAt(near,root.matrix)
      const tint=coat.copy(color).lerp(white,type==='horse'?.65:.89)
      rig.mesh.setColorAt(near,tint)
      const walking=step&&Math.abs(sin(time*.48+phase))>.18
      const clip=walking?'walk':graze&&type!=='horse'?'graze':'idle'
      const progress=walking?pace*(type==='sheep'?.7:.87):time*.17+phase
      const gait=step?T.MathUtils.smoothstep(Math.abs(sin(time*.48+phase)),.08,.45):0
      if(walking)rig.pose(near,'idle',time*.17+phase,clip,progress,gait)
      else rig.pose(near,clip,progress)
      near++
     }else{
      for(let j=0;j<5;j++)parts[j].setColorAt(index,color)
      parts[0].setMatrixAt(index,root.matrix)
      for(const j of [2,3]){
       local.position.set(0,kinds[type].leg,0)
       local.rotation.set(j===2?stride:-stride,0,0)
       local.scale.set(1,1,1)
       local.updateMatrix()
       parts[j].setMatrixAt(index,matrix.multiplyMatrices(root.matrix,local.matrix))
      }
      local.position.set(0,neck[1],neck[0])
      local.rotation.set(dip*(type==='horse'?1.95:1.21)+.045*sin(time*2+phase),.13*sin(wave),0)
      local.scale.set(1,1,1)
      local.updateMatrix()
      parts[1].setMatrixAt(index,matrix.multiplyMatrices(root.matrix,local.matrix))
      local.position.set(0,kinds[type].size+.12,-body[2]*.92)
      local.rotation.set(0,0,.27*sin(time*2.7+phase))
      local.updateMatrix()
      parts[4].setMatrixAt(index,matrix.multiplyMatrices(root.matrix,local.matrix))
      index++
     }
     local.position.set(0,.028,0)
     local.rotation.set(0,0,0)
     local.scale.set(body[0]*1.6,1,body[2]*1.18)
     local.updateMatrix()
     parts[5].setMatrixAt(shadows++,matrix.multiplyMatrices(root.matrix,local.matrix))
    }
   }
   rig?.finish(near)
   for(const mesh of parts){
    mesh.count=mesh===parts[5]?shadows:index
    mesh.visible=mesh.count>0
    if(mesh.count){
     mesh.instanceMatrix.needsUpdate=true
     if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true
    }
   }
  }
  distant.finish()
 }
}
