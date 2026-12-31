import * as T from './three.module.min.js'
import {kit,traveller} from './travellers.js?v=2129'
import {character} from './characters.js?v=21323'
import {loadPerson} from './people-models.js?v=21323'
import {jointAt} from './people.js?v=21323'

const {abs,cos,sin,hypot,PI,floor}=Math
const random=n=>{const x=sin(n*12.9898+78.233)*43758.5453;return x-floor(x)}
const autumn=[0xba5224,0xc7832c,0xe9ad37,0x995126,0xe6bd60]
const flowers=[0xed473e,0xfcb921,0xff95ad,0xfff4dc,0xcc3242]

// A small group of leaves shares a single instance. The same mesh makes
// the windblown leaves above the path and the patches below the crown.
function leaf(){
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute([
  0,0,-.5, -.24,.08,-.04, 0,.03,.5, 0,0,-.5, 0,.03,.5, .25,.12,.04
 ],3))
 geometry.computeVertexNormals()
 return geometry
}
function tulip(){
 const k=kit(),{root,add}=k
 add(root,new T.CylinderGeometry(.007,.009,.33,5),0x468831,0,.165,0)
 for(const side of [-1,1]){
  const leaf=new T.ConeGeometry(.025,.19,4).rotateZ(-side*.5)
  add(root,leaf,0x649833,side*.04,.16,.025)
 }
 for(let i=0;i<5;i++){
  const a=i*PI*.4
  const petal=new T.SphereGeometry(1,5,4).scale(.032,.064,.031)
  add(root,petal,0xffffff,.026*cos(a),.35,.026*sin(a))
 }
 return k.finish().children[0].geometry
}

// A person from the shared cast with something in the right hand.
function guest(asset,winter,flowersToo){
 const {mesh,pose,finish}=character(asset),body=new T.Group(),hand=new T.Group()
 mesh.rotation.y=PI
 mesh.setColorAt(0,new T.Color(flowersToo?0x2a6986:0xe67b34))
 body.add(mesh,hand)
 const at=(clip,joint)=>{const [x,y,z]=jointAt(asset,clip,0,joint);return new T.Vector3(-x,y,-z)}
 const up=winter?'toss':'drink',low=at('hold',13),high=at(up,13),k=kit()
 if(winter){
  const [,y]=asset.info.rest[5],coat=flowersToo?0x2a6986:0xe67b34
  k.oval(k.root,coat,0,y+.12,0,.102,.078,.12);k.oval(k.root,0xfff2ce,0,y+.205,.01,.03,.03,.03)
  k.oval(k.root,0xe4d5ac,0,y-.05,-.01,.115,.045,.12)
 }else if(flowersToo){
  const p=at('hold',9)
  for(let j=0;j<5;j++){
   const x=p.x+cos(j*2.4)*.075,z=p.z-.08+sin(j*2.4)*.06
   k.rod(k.root,0x547931,[p.x,p.y-.12,p.z-.06],[x,p.y+.16,z],.008)
   k.oval(k.root,flowers[j],x,p.y+.18,z,.044,.054,.044)
  }
 }
 if(winter||flowersToo)body.add(k.finish())
 if(!winter){
  const bottle=kit()
  bottle.rod(bottle.root,0x84d9ee,[0,-.09,0],[0,.08,0],.036)
  bottle.rod(bottle.root,0xeaf6ff,[0,.08,0],[0,.115,0],.018)
  hand.add(bottle.finish())
 }
 return {body,hand,raise(t,lift){
  pose(0,'hold',t*.13,up,t*.13,lift)
  finish(1)
  hand.position.copy(low).lerp(high,lift).add({x:0,y:.02,z:-.07})
  hand.rotation.x=winter?0:1.1*lift
 }}
}

export function gathering(winter){
 const group=new T.Group()
 const figures=[],simple=[],levels=[0,0]
 let guests
 if(typeof window!=='undefined'&&typeof Image!=='undefined')Promise.all([loadPerson(winter?7:8),loadPerson(winter?4:1)]).then(list=>{
  if(list.some(a=>!a))return
  for(const person of simple)group.remove(person)
  guests=list.map((asset,i)=>{
   const person=guest(asset,winter,i===1)
   person.body.position.set(i?2:-2,levels[i],0)
   person.body.rotation.y=i?PI/2:-PI/2
   group.add(person.body)
   return person
  })
 })
 for(let i=0;i<2;i++){
  const k=kit(),{root,rod,oval,box,joint}=k
  const coat=i?0x2a6986:0xe67b34,skin=0xd89770
  for(const side of [-1,1]){
   rod(root,0x354251,[side*.105,.91,0],[side*.125,.11,0],.103,.077)
   box(root,0x292630,side*.125,.078,-.05,.16,.14,.265)
  }
  oval(root,coat,0,1.185,0,.246,.365,.155)
  oval(root,skin,0,1.64,-.02,.125,.158,.142)
  oval(root,0x452f25,0,1.71,.007,.133,.101,.14)
  if(winter){
   oval(root,coat,0,1.769,-.01,.148,.105,.15)
   oval(root,0xfff2ce,0,1.862,-.01,.046,.046,.046)
   oval(root,0xe4d5ac,0,1.487,0,.192,.053,.17)
  }
  const arm=joint(root,.19,1.38,0)
  rod(arm,coat,[0,0,0],[.035,-.28,-.07],.082,.069)
  rod(arm,coat,[.035,-.28,-.07],[0,-.26,-.354],.069,.059)
  oval(arm,winter?0x313d57:skin,0,-.26,-.354,.064,.067,.05)
  rod(root,coat,[-.19,1.39,0],[-.24,.96,-.098],.083,.064)
  oval(root,winter?0x313d57:skin,-.24,.94,-.1,.066,.079,.067)
  if(!winter){
   rod(arm,0x84d9ee,[0,-.32,-.35],[0,-.085,-.35],.049)
   rod(arm,0xeaf6ff,[0,-.085,-.35],[0,-.052,-.35],.026)
   if(i)for(let j=0;j<5;j++){
    const x=-.24+cos(j*2.4)*.075,z=-.1+sin(j*2.4)*.06
    rod(root,0x547931,[-.24,.89,-.1],[x,1.14,z],.008)
    oval(root,flowers[j],x,1.16,z,.044,.054,.044)
   }
  }
  const person=k.finish()
  person.position.x=i?2:-2
  person.rotation.y=i?PI/2:-PI/2
  group.add(person);figures.push(arm);simple.push(person)
 }
 const ball=new T.Mesh(new T.SphereGeometry(.075,8,6),new T.MeshLambertMaterial({color:0xfffaff}))
 if(winter)group.add(ball)
 return {group,stand(...heights){
  // Each of the two stands on the paving at their own spot.
  for(const i of [0,1]){levels[i]=heights[i];simple[i].position.y=levels[i];if(guests)guests[i].body.position.y=levels[i]}
 },animate(t){
  if(!winter&&guests){
   guests[0].raise(t,T.MathUtils.smoothstep(sin(t*.61),.15,.9))
   guests[1].raise(t+3,T.MathUtils.smoothstep(sin(t*.43+2),.6,.95))
   return
  }
  if(!winter){
   figures[0].rotation.x=.13+.98*T.MathUtils.smoothstep(sin(t*.61),.15,.9)
   figures[1].rotation.x=.21+.11*cos(t*.7)
   return
  }
  const phase=t%4,i=floor(t/4)%2
  const sign=i?-1:1
  const u=T.MathUtils.clamp((phase-1.4)/.84,0,1)
  figures[i].rotation.x=.12+1.35*T.MathUtils.smoothstep(phase,.65,1.4)-1.1*T.MathUtils.smoothstep(phase,1.4,1.85)
  figures[1-i].rotation.x=.18+.85*T.MathUtils.smoothstep(phase,1.5,2.1)-.85*T.MathUtils.smoothstep(phase,2.4,2.85)
  guests?.[i].raise(t,.8*T.MathUtils.smoothstep(phase,.65,1.4)-.8*T.MathUtils.smoothstep(phase,1.4,1.85))
  guests?.[1-i].raise(t+2,.5*T.MathUtils.smoothstep(phase,1.5,2.1)-.5*T.MathUtils.smoothstep(phase,2.4,2.85))
  ball.visible=phase<2.31
  if(phase<1.4){
   if(guests)guests[i].hand.localToWorld(ball.position.set(0,.02,-.03))
   else figures[i].localToWorld(ball.position.set(0,-.23,-.41))
   group.worldToLocal(ball.position)
  }else ball.position.set(sign*(-1.66+3.35*u),1.47+1.25*4*u*(1-u),-.17*sign)
 }}
}

// The same clear walking paths feed the bicycle and the seasonal activities.
function activitySites(paths){
 const sites=[]
 const cells=new Set()
 for(const [width,,line] of paths){
  if(width<1.8||line.length<4)continue
  for(let i=2;i<line.length;i+=2){
   const x=line[i-2],z=line[i-1],dx=line[i]-x,dz=line[i+1]-z
   const length=hypot(dx,dz)
   if(length<9||length>140)continue
   const cx=x+dx/2,cz=z+dz/2
   const cell=floor(cx/65)*4096+floor(cz/65)
   if(cells.has(cell))continue
   cells.add(cell)
   sites.push({x:cx,z:cz,ux:dx/length,uz:dz/length,span:Math.min(24,length*.41),width})
  }
 }
 return sites
}

export function seasonalDetails(scene,roads,paths,ground,blocked,mobile,crossings=[]){
 const group=new T.Group()
 group.name='Времена года · детали'
 scene.add(group)
 const dummy=new T.Object3D(),color=new T.Color()
 const spots=activitySites(paths)
 const trees=[],falling=[],people=new Map()
 const limit=mobile?1600:3400
 const layers=new Map()
 function layer(key,geometry,count){
  if(!layers.has(key)){
   const mesh=new T.InstancedMesh(geometry(),new T.MeshLambertMaterial({side:T.DoubleSide}),count)
   if(geometry===tulip){
    // Per-instance colour is for the petals. Keep the stem and leaves green.
    mesh.material.vertexColors=true
    mesh.material.onBeforeCompile=s=>{
     s.vertexShader=s.vertexShader.replace('#include <color_vertex>',`
      #include <color_vertex>
      if(color.r<.5) vColor.rgb=color.rgb;`)
    }
   }
   mesh.frustumCulled=false;mesh.count=0;mesh.name=key
   group.add(mesh);layers.set(key,mesh)
  }
  return layers.get(key)
 }
 function put(mesh,x,y,z,sx,sy,sz,tint,yaw=0,roll=0){
  if(mesh.count>=mesh.instanceMatrix.count||!Number.isFinite(y))return
  dummy.position.set(x,y,z);dummy.scale.set(sx,sy,sz)
  dummy.rotation.set(roll,yaw,0);dummy.updateMatrix()
  mesh.setColorAt(mesh.count,color.set(tint))
  mesh.setMatrixAt(mesh.count++,dummy.matrix)
 }
 function flush(mesh){
  if(!mesh.count)return
  for(const attr of [mesh.instanceColor,mesh.instanceMatrix]){
   attr.clearUpdateRanges();attr.addUpdateRange(0,mesh.count*attr.itemSize);attr.needsUpdate=true
  }
 }
 let previous='',px=Infinity,pz=Infinity,actor,cyclist,site,cycleSite,wind
 function vegetation(season,x,z){
  const spring=season==='spring'
  const carpet=layer(spring?'Тюльпаны':'Опавшие листья',spring?tulip:leaf,limit)
  const buds=spring&&layer('Почки',()=>new T.IcosahedronGeometry(1,0),limit)
  if(!spring)wind=layer('Листопад',leaf,mobile?90:190)
  const close=trees.filter(o=>hypot(o.x-x,o.z-z)<108).sort((a,b)=>a.d-b.d).slice(0,mobile?36:65)
  for(const tree of close){
   const {x,z,y,h,seed}=tree
   if(spring){
    for(let i=0;i<32;i++){
     const a=i*2.4+seed,r=h*(.21+.1*random(seed+i)),s=.045+random(i+seed)*.045
     put(buds,x+r*cos(a),y+h*(.52+.26*random(seed+7*i)),z+r*sin(a),s,s*1.8,s,0xd8ef6e,a,.32)
    }
   }else if(falling.length<wind.instanceMatrix.count){
    for(let i=0;i<4;i++){
     const a=seed+i*1.3,r=h*(.14+random(seed+i)*.18)
     const u=x+r*cos(a),v=z+r*sin(a)
     falling.push({x:u,z:v,y:ground(u,v),h:h*.7,seed:seed+i*13})
    }
   }
   const angle=seed*2.4
   const centre=spring?1.9:0
   const u=x+centre*cos(angle),v=z+centre*sin(angle)
   if(spring&&blocked(u,v))continue
   for(let i=0;i<(spring?19:75);i++){
    const a=i*2.4+angle,r=(spring?.76:h*.44)*Math.sqrt(random(seed*31+i))
    const a1=u+r*cos(a),b1=v+r*sin(a)
    if(spring&&blocked(a1,b1))continue
    const s=spring?.74+.39*random(i+seed):.12+.18*random(i+seed)
    const palette=spring?flowers:autumn
    put(carpet,a1,ground(a1,b1)+.057,b1,s,s,s,palette[(seed+floor(i/6))%palette.length],a)
   }
  }
 }
 function snow(x,z){
  const bank=layer('Снег на обочинах',()=>new T.IcosahedronGeometry(1,1),limit)
  const nearby=crossings.filter(([u,v])=>abs(u-x)<150&&abs(v-z)<150)
  for(const [width,,line] of roads){
   if(width<3.5)continue
   for(let i=2;i<line.length;i+=2){
    const a=line[i-2],b=line[i-1],dx=line[i]-a,dz=line[i+1]-b
    if(abs(a-x)>126+abs(dx)||abs(b-z)>126+abs(dz))continue
    const length=hypot(dx,dz)
    if(length<.5)continue
    const start=Math.max(.3,((x-a)*dx+(z-b)*dz)/length-125)
    for(let j=start;j<Math.min(length,start+250);j+=1.6){
     const cx=a+dx*j/length,cz=b+dz*j/length
     if(hypot(cx-x,cz-z)>122)continue
     for(const side of [-1,1]){
      const r=random(i+j+side+a),off=(width*.5+.68)*side
      const u=cx+dz/length*off,v=cz-dx/length*off
      if(r<.12||blocked(u,v))continue
      if(nearby.some(([cx,cz,w,angle])=>{
       const dx=u-cx,dz=v-cz
       return abs(dx*cos(angle)+dz*sin(angle))<3.7&&abs(dz*cos(angle)-dx*sin(angle))<w/2+1.8||
        cx===-243&&cz===-334&&abs(u+251)<13&&abs(v+334)<w/2+2
      }))continue
      put(bank,u,ground(u,v)+.025,v,.54,.1+r*.15,1.16,0xe3edfb,Math.atan2(dx,dz))
     }
    }
   }
  }
 }
 function activities(season,x,z,enabled){
  if(actor)actor.group.visible=false
  if(cyclist)cyclist.body.visible=false
  site=cycleSite=null
  if(!enabled||!['winter','summer'].includes(season))return
  let nearest=105,cycleDistance=105
  for(const s of spots){
   const dist=hypot(s.x-x,s.z-z)
   if(dist<nearest&&[-2,0,2].every(offset=>!blocked(s.x+offset*s.ux,s.z+offset*s.uz))){
    nearest=dist;site=s
   }
   if(season==='summer'&&s.span>=6&&dist<cycleDistance&&s.width>=2.4&&
      [-1,-.5,0,.5,1].every(n=>!blocked(s.x+s.ux*s.span*n,s.z+s.uz*s.span*n))){
    cycleDistance=dist;cycleSite=s
   }
  }
  if(site){
   const key=season==='winter'?'snowball':'water'
   if(!people.has(key)){
    const item=gathering(season==='winter')
    item.group.name=season==='winter'?'Игра в снежки':'Отдых с водой и цветами'
    group.add(item.group);people.set(key,item)
   }
   actor=people.get(key)
   actor.group.visible=true
   actor.group.position.set(site.x,ground(site.x,site.z)+.03,site.z)
   actor.group.rotation.y=-Math.atan2(site.uz,site.ux)
   const middle=ground(site.x,site.z)
   actor.stand(...[-2,2].map(o=>ground(site.x+o*site.ux,site.z+o*site.uz)-middle))
  }
  if(cycleSite){
   if(!cyclist){cyclist=traveller('bike');cyclist.body.name='Велосипедист';group.add(cyclist.body)}
   cyclist.body.visible=true
  }
 }
 let lastDistance=0
 return {
  beginTrees(){trees.length=0;previous=''},
  tree(x,y,z,h,kind,seed,d){
   if(d<175**2&&['birch','beech','ash'].includes(kind))trees.push({x,y,z,h,seed,d})
  },
  update(t,camera,season,day,treesOn,peopleOn){
   const {x,y,z}=camera.position
   group.visible=y-ground(x,z)<160
   if(!group.visible)return
   const active=peopleOn&&day>.34
   const key=season+treesOn+active
   if(key!==previous||hypot(px-x,pz-z)>40){
    previous=key;px=x;pz=z;falling.length=0
    for(const mesh of layers.values())mesh.count=0
    if(season==='winter')snow(x,z)
    if(treesOn&&(season==='spring'||season==='fall'))vegetation(season,x,z)
    activities(season,x,z,active)
    for(const mesh of layers.values())flush(mesh)
   }
   if(falling.length){
    wind.count=0
    for(const p of falling){
     const f=(t*.12+random(p.seed))%1
     put(wind,p.x+sin(f*8+p.seed)*.56,p.y+.08+p.h*(1-f),p.z+f*1.48,.18,.18,.18,autumn[p.seed%5],f*8,p.seed+t*3)
    }
    flush(wind)
   }
   if(site)actor.animate(t)
   if(cycleSite){
    const s=cycleSite,u=t*2.5/s.span,distance=sin(u)*s.span
    const a=s.x+distance*s.ux,b=s.z+distance*s.uz
    cyclist.body.position.set(a,ground(a,b)+.04,b)
    cyclist.body.rotation.y=Math.atan2(-s.ux,-s.uz)+(cos(u)<0?PI:0)
    cyclist.animate(0,0,distance*2,0,abs(distance-lastDistance))
    lastDistance=distance
   }
  }
 }
}
