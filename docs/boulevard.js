// Terrain-following plazas and local animation for the lower park.
import * as T from './three.module.min.js'
import {studio} from './studio.js?v=38'
const {PI,sin,cos,hypot,abs,max,min,floor}=Math
const tau=2*PI,brass='#c39b58',iron='#343c40',ivory='#fff3dc'
let animate=[]
export function updateBoulevard(t,hour,night,x,z,dist){
 for(const f of animate)f(t,hour,night,x,z,dist)
}
export function boulevardClear(x,z){
 return hypot(x+190,z+278)<18||hypot(x+172,z+303)<6||hypot(x+177,z+254)<6||
  hypot(x+237,z+89)<18||abs(x+264)<7&&abs(z+9)<23||hypot(x+264,z-151)<23||hypot(x+116,z-353)<11||
  (abs(x+103)<16&&abs(z+354)<7)||(abs(x-562)<12&&z>48&&z<190)||
  (abs(x+236)<10&&z>-48&&z<53)||(abs(x+240)<31&&z>-73&&z<-42)
}

// A single instanced draw per shape, including repeated brasswork and blooms.
function assembly(group,label,build){
 const batches=new Map()
 const art=studio(null,{part(name,geo,matrix,col){
  if(!batches.has(name))batches.set(name,{geo,items:[]})
  batches.get(name).items.push([matrix.slice(),col])
 }})
 build(art.place(0,0,0))
 const m=new T.Matrix4(),material=new T.MeshLambertMaterial()
 for(const {geo,items} of batches.values()){
  const mesh=new T.InstancedMesh(geo,material,items.length)
  for(const [i,[mat,col]] of items.entries()){
   mesh.setMatrixAt(i,m.fromArray(mat))
   mesh.setColorAt(i,new T.Color(col))
  }
  mesh.name=label
  mesh.castShadow=mesh.receiveShadow=true
  group.add(mesh)
 }
}
function paving(art,height,x,z,rx,rz,angle=0){
 // Individual inclined slabs make the square follow the same triangulation
 // as the 20 m ground mesh, even on the sloping approach to the gallery.
 function ground(u,v){
  const a=floor(u/20)*20,b=floor(v/20)*20,i=(u-a)/20,j=(v-b)/20
  return i+j<1?height(a,b)*(1-i-j)+height(a+20,b)*i+height(a,b+20)*j:
   height(a+20,b+20)*(i+j-1)+height(a+20,b)*(1-j)+height(a,b+20)*(1-i)
 }
 art.level('land',1700)
 const n=Math.ceil(rx/1.5),m=Math.ceil(rz/1.5),w=rx/n,d=rz/m
 for(let i=-n;i<n;i++)for(let j=-m;j<m;j++){
  const u=(i+.5)*w,v=(j+.5)*d,a=x+u*cos(angle)-v*sin(angle),b=z+u*sin(angle)+v*cos(angle)
  const r=hypot(u,v)
  const dx=(ground(a+cos(angle),b+sin(angle))-ground(a-cos(angle),b-sin(angle)))/2
  const dz=(ground(a-sin(angle),b+cos(angle))-ground(a+sin(angle),b-cos(angle)))/2
  const c=abs(i+.5)>n-1||abs(j+.5)>m-1||abs(r-14)<.6?'#ad8170':
   abs(r-12.7)<.61?'#94766b':(i+j)%2?'#e4ceae':'#d8bc9b'
  art.place(a,ground(a,b)-.084,b,angle).box(0,0,0,w+.043,.37,d+.043,c,0,Math.atan(dx),0,-Math.atan(dz))
 }
}
function street(art,height){
 const site=(x,z,a=0)=>art.place(x,height(x,z),z,a)
 paving(art,height,-237,-89,27,15,-.015)
 paving(art,height,-190,-277,18,15,-.043)
 paving(art,height,-173,-306,7,14,.03)
 paving(art,height,-176,-244,6,18,.03)
 art.identify('Пятачок')
 const square=site(-237,-89)
 for(let j=0;j<48;j++){
  const p=square.frame(0,0,0,tau*j/48)
  for(const r of [3.9,4.18,8.3]){
   const [x,,z]=p.world(r,0,0)
   site(x,z,tau*j/48).box(0,.22,0,.18,.062,r*.135,brass)
  }
 }
 function bench(o){
  for(let i=-2;i<=2;i++){
   o.box(0,.48,i*.116,2.14,.075,.101,'#885032')
   if(i>=0)o.box(0,.71+i*.128,-.29-i*.028,2.14,.105,.064,'#965d39')
  }
  for(const side of [-1,1]){
   o.rod(side*.84,.07,.25,side*.84,.98,-.37,.074,iron)
   o.rod(side*.84,.05,-.24,side*.84,.66,.17,.078,iron)
   o.box(side*.84,.72,0,.065,.065,.63,iron)
  }
 }
 for(let i=0;i<15;i++){
  const z=-315+i*15,x=-250+(z+315)*.046
  const p=site(x,z)
  p.box(0,-.31,0,4.34,1.03,11.8,'#b4a283')
  p.box(0,.23,0,4,.12,11.52,'#528140')
  for(let j=-5;j<=5;j++){
   const o=site(x,z+j)
   for(const k of [-1,1]){
    o.part('hedge',k*1.74,.38,0,.65,.73,1.16,'#34582b')
    o.part('hedge',k*.93,.52,0,.99,.54,1.11,i%3===0?'#e8b342':j%2?'#b73045':'#fff3df')
   }
  }
  if(i!==4){
   const l=site(x,z)
   l.cyl(0,.75,0,.34,1.52,iron)
   l.cyl(0,2.68,0,.146,4.35,iron)
   for(let k of [-1,0,1]){
    l.rod(0,3.73,0,k*.64,4.15,0,.091,iron)
    l.cyl(k*.64,4.44-.31*abs(k),0,.27,.13,brass)
    l.part('orb',k*.64,4.78-.31*abs(k),0,.59,.62,.59,ivory,0,0,2)
   }
  }
  for(const k of [-1,1])bench(site(x+k*2.67,z,-k*PI/2))
 }
 for(const k of [-1,1])for(let j=-2;j<=2;j++)bench(site(-237+k*20,-87+j*4,k*PI/2))
 art.identify(null)
}
function musical(art,scene,height){
 const y=height(-190,-278)+.39
 const p=art.place(-190,y,-278)
 art.level('land',2300);art.identify('Цветомузыкальный фонтан')
 p.cyl(0,-.33,0,21,1.62,'#8e7063')
 p.cyl(0,.47,0,20.41,.12,'#459ca8')
 for(let i=0;i<80;i++){
  const q=p.frame(0,0,0,tau*i/80)
  q.box(10.24,.54,0,.59,.26,.827,i%2?'#bb937e':'#d3b29b')
  q.cyl(8.93,.553,0,.28,.09,iron)
  q.cyl(8.93,.644,0,.18,.064,ivory,2)
  for(let k=0;k<7;k++){
   const h=t=>.58+2.35*sin(t*PI)
   q.rod(8.92-k*.47,h(k/7),0,8.92-(k+1)*.47,h((k+1)/7),0,.055,'#acf0f4')
  }
 }
 const group=new T.Group()
 group.name='Цветомузыкальный фонтан'
 scene.add(group);group.position.set(-190,y+.55,-278)
 const jets=new T.InstancedMesh(new T.CylinderGeometry(.04,.114,1,7),new T.MeshBasicMaterial(),129)
 jets.frustumCulled=false
 group.add(jets)
 const m=new T.Matrix4(),c=new T.Color()
 function play(t,h,night,x,z,d){
  group.visible=d<1800&&hypot(x+190,z+278)<650+d
  if(!group.visible)return
  let count=0
  for(const [n,r] of [[1,0],[12,.9],[20,2.33],[32,5.4],[64,7.6]]){
   for(let i=0;i<n;i++){
    const a=i*tau/n
    const b=.5+.5*sin(t*1.81+3*a-r*.36)
    const rise=n===1?8+7*b:n===12?5+b*5:n===20?2+6*b:1.1+3.5*b
    m.makeScale(n===1?4:1,rise,n===1?4:1).setPosition(r*sin(a),rise*.5,r*cos(a))
    jets.setMatrixAt(count,m)
    jets.setColorAt(count++,c.setHSL((.51+night*(r*.062+t*.055+a*.14))%1,.75+.15*night,.82-.21*night))
   }
  }
  jets.instanceMatrix.needsUpdate=jets.instanceColor.needsUpdate=true
 }
 animate.push(play);play(0,13,0,-190,-278,100)
 art.identify('Детский фонтан')
 for(const [x,z] of [[-172,-303],[-176,-254]])for(let k=-1;k<2;k++)for(let j=-1;j<2;j++){
  const a=x+j*1.56,b=z+k*1.56,q=art.place(a,height(a,b)+.16,b)
  q.cyl(0,0,0,.41,.14,'#828478');q.cyl(0,.11,0,.23,.09,ivory,2)
  q.cyl(0,.56+.21*cos(k+j),0,.088,1.12+.42*cos(k+j),'#99ddea')
 }
 art.identify(null)
}
function ferris(art,scene,height){
 const name='Колесо обозрения',x=-103,z=-354,y=height(x,z)+1.89,r=12.7
 art.identify(name);art.level('public',2700)
 const p=art.place(x,y,z)
 p.box(0,-2.93,0,20,5.93,9.22,'#b1a899')
 for(const side of [-1,1]){
  for(const dir of [-1,1]){
   p.rod(dir*7,0,side*3.2,0,15,side*2,.64,'#337e9e')
   p.rod(dir*4,0,side*3.2,0,15,side*2,.22,ivory)
   p.box(dir*7,.29,side*3.2,1.61,.65,1.27,'#d9d3bc')
  }
  for(let k=0;k<6;k++){
   const v=7-1.02*k
   p.rod(-v,k*2.2,side*(3.2-.18*k),v,k*2.2,side*(3.2-.18*k),.14,ivory)
  }
  p.part('orb',0,15,side*2.2,2.18,2.18,.62,'#f3ac42')
 }
 for(let j=0;j<11;j++)p.box(0,-j*.19-.1,4.72+j*.32,4,.32,.34,ivory)
 for(const k of [-1,1])p.box(k*2.26,1.6,4.25,.11,3.26,.11,iron)
 p.box(0,2.97,4.25,4.86,.72,.13,'#246c80')
 p.sign(0,2.97,4.33,4.8,.65,'КИСЛОВОДСК',ivory,'#246c80')
 art.identify(null)
 const group=new T.Group(),rotor=new T.Group()
 group.name=name;group.position.set(x,y+15,z);group.add(rotor);scene.add(group)
 const n=18
 assembly(rotor,name,o=>{
  for(let i=0;i<n;i++){
   const a=i*tau/n,b=(i+1)*tau/n
   for(const d of [-1.09,1.09]){
    for(const u of [r,r-1.09])o.rod(u*cos(a),u*sin(a),d,u*cos(b),u*sin(b),d,.19,ivory)
    o.rod(r*cos(a),r*sin(a),d,(r-1.09)*cos(b),(r-1.09)*sin(b),d,.12,'#3786a5')
    o.rod(0,0,d,r*cos(a),r*sin(a),d,.069,ivory)
    o.rod(3.04*cos(a),3.04*sin(a),d,3.04*cos(b),3.04*sin(b),d,.21,'#d9503d')
   }
   o.rod(r*cos(a),r*sin(a),-1.15,r*cos(a),r*sin(a),1.15,.13,iron)
  }
 })
 const cabins=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshLambertMaterial(),n*8)
 const m=new T.Matrix4(),color=new T.Color()
 cabins.frustumCulled=false
 group.add(cabins)
 function spin(t,h,night,u,v,d){
  group.visible=d<2600&&hypot(x-u,z-v)<780+d
  if(!group.visible)return
  rotor.rotation.z=t*.035
  let j=0
  for(let i=0;i<n;i++){
   const a=tau*i/n+rotor.rotation.z,c=['#c64442','#3399b7','#f5ba4a'][i%3]
   const part=(x,y,z,w,h,l,col)=>{
    cabins.setMatrixAt(j,m.makeScale(w,h,l).setPosition(r*cos(a)+x,r*sin(a)+y,z))
    cabins.setColorAt(j++,color.set(col))
   }
   part(0,-1.36,0,1.81,.82,1.75,c)
   part(0,-.6,0,1.69,.78,1.69,'#527c93')
   part(0,-.16,0,1.95,.14,1.94,ivory)
   part(0,-1.75,0,1.86,.12,1.82,ivory)
   for(const k of [-1,1])for(const l of [-1,1])part(.82*k,-.57,.82*l,.084,1.11,.084,c)
  }
  cabins.instanceMatrix.needsUpdate=cabins.instanceColor.needsUpdate=true
 }
 animate.push(spin);spin(0,13,0,x,z,100)
}

function floral(art,scene,height){
 const x=-116,z=353,y=height(x,z),name='Цветочный календарь'
 const bed=new T.Group()
 bed.name=name
 bed.position.set(x,y+1.96,z)
 bed.rotation.set(.44,-1.24,0,'YXZ')
 scene.add(bed)
 // Preserve ground contact all round the inclined bed and support the dial.
 art.identify(name);art.level('land',1350)
 const bank=art.place(x,y,z,1.24)
 bank.box(0,-.11,0,16.84,3.87,11.85,'#50653c',0,0,0,.44)
 art.identify(null)
 assembly(bed,name,p=>{
  p.box(0,-.17,0,17.12,.38,12.47,'#5d7e32')
  for(const k of [-1,1]){
   p.box(k*8.49,.04,0,.21,.31,12.56,'#b7a382')
   p.box(0,.04,k*6.19,17.21,.31,.21,'#b7a382')
   for(let i=-15;i<=15;i++)p.part('hedge',k*8.12,.13,i*.384,.58,.62,.57,'#285531')
   for(let i=-20;i<=20;i++)p.part('hedge',i*.39,.13,k*5.85,.58,.62,.57,'#285531')
  }
  const q=p.frame(0,.07,-.3)
  q.cyl(0,0,0,7.47,.14,'#254b32')
  q.cyl(0,.073,0,5.11,.075,'#94b451')
  for(let i=0;i<60;i++){
   const a=i*tau/60
   q.box(2.44*sin(a),.144,-2.44*cos(a),i%5?.042:.089,.064,i%5?.13:.29,ivory,a)
   const f=q.frame(0,0,0,a)
   for(let j=0;j<3;j++)f.part('hedge',0,.11,-3.76-j*.2,.44,.37,.31,['#fff3b2','#ae1f3b','#f9cd41'][j])
   for(let j=1;j<8;j++){
    const r=j*.284
    if(i%(j<3?5:j<6?3:1))continue
    f.part('hedge',0,.14,-r,.34,.21,.36,(i+j)%4?'#678638':'#849f43')
   }
  }
  // Upright Roman numerals planted in ivory against dark ground cover.
  for(let i=0;i<12;i++){
   const a=i*PI/6,v=['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'][i]
   const f=q.frame(3.06*sin(a),.195,-3.06*cos(a))
   for(let j=0;j<v.length;j++){
    const u=(j-(v.length-1)/2)*.33
    if(v[j]==='I')f.box(u,0,0,.085,.092,.58,ivory)
    else for(const s of [-1,1])f.rod(u+s*.146,0,-.29,u+(v[j]==='V'?0:-s*.146),0,.29,.084,ivory)
   }
  }
  q.cyl(0,.51,0,.36,.42,brass)
  for(const side of [-1,1])for(let i=0;i<74;i++){
   const a=i*tau/74
   for(let j=0;j<3;j++){
    const r=1.06+.28*j+.36*cos(a*6)
    p.part('hedge',side*(6.08+r*.81*sin(a)),.19,2.03*r*cos(a),.37,.39,.46,['#e14462','#fff0bb','#f4b226'][j])
   }
  }
 })
 function hand(width,len,y,col){
  const g=new T.BoxGeometry(width,.085,len)
  g.translate(0,0,-len*.5+.24)
  const m=new T.Mesh(g,new T.MeshLambertMaterial({color:col}))
  bed.add(m);m.position.set(0,y,-.3)
  return m
 }
 const small=hand(.19,1.83,.39,'#372c24'),long=hand(.11,2.56,.51,'#feeee1')
 const today=new Date()
 const date=today.toLocaleDateString('ru-RU',{timeZone:'Europe/Moscow',day:'numeric',month:'long',year:'numeric'}).replace(/\s*г\.$/,'').toUpperCase()
 function lettering(text,z,w,h,yaw=0,u=0){
  const canvas=document.createElement('canvas')
  canvas.width=text.length===1?122:1024;canvas.height=122
  const ctx=canvas.getContext('2d')
  ctx.font='bold 98px Georgia';ctx.textAlign='center';ctx.fillStyle='#fff5c5'
  ctx.fillText(text,canvas.width/2,94,canvas.width-9)
  const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace
  const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}))
  m.rotation.set(-PI/2,yaw,0,'YXZ')
  m.position.set(u,.43,z)
  bed.add(m)
 }
 lettering(date,4.81,12.48,1.13)
 for(const [i,letter] of [...'КИСЛОВОДСК'].entries()){
  const u=(i-4.5)*1.17
  lettering(letter,-5.12+.042*u*u,1.08,.91,-.084*u,u)
 }
 const tick=(t,h,night,u,v,d)=>{
  bed.visible=hypot(x-u,z-v)<600+d&&d<2200
  small.rotation.y=-h*PI/6;long.rotation.y=-h*tau
 }
 animate.push(tick);tick(0,13,0,x,z,100)
}

export function boulevard(art,scene,height){
 animate=[]
 street(art,height)
 musical(art,scene,height)
 ferris(art,scene,height)
 floral(art,scene,height)
}
