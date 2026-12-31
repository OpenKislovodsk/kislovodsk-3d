// Terrain-following plazas and local animation for the lower park.
import * as T from './three.module.min.js'
import {studio} from './studio.js?v=21320'
import {treePlace,winterBoulevard} from './winter-boulevard.js?v=21323'
const {PI,sin,cos,hypot,abs,max,min,floor}=Math
const tau=2*PI,iron='#343c40',ivory='#fff3dc'
let animate=[]
export function updateBoulevard(t,hour,night,x,z,dist,winter=false){
 for(const f of animate)f(t,hour,night,x,z,dist,winter)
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
 paving(art,height,-190,-277,18,15,-.043)
 paving(art,height,-173,-306,7,14,.03)
 paving(art,height,-176,-244,6,18,.03)
}
function musical(art,scene,height){
 const y=height(-190,-278)+.39
 const p=art.place(-190,y,-278)
 art.level('land',2300);art.identify('Цветомузыкальный фонтан')
 p.cyl(0,-.33,0,21,1.62,'#8e7063')
 const group=new T.Group()
 group.name='Цветомузыкальный фонтан'
 scene.add(group);group.position.set(-190,y+.55,-278)
 const christmas=winterBoulevard(scene,height(treePlace.x,treePlace.z)+.05)
 assembly(group,'Вода и струи',water=>{
  water.cyl(0,-.08,0,20.41,.12,'#459ca8')
 for(let i=0;i<80;i++){
  const q=p.frame(0,0,0,tau*i/80)
  q.box(10.24,.54,0,.59,.26,.827,i%2?'#bb937e':'#d3b29b')
  q.cyl(8.93,.553,0,.28,.09,iron)
  q.cyl(8.93,.644,0,.18,.064,ivory,2)
  const stream=water.frame(0,-.55,0,tau*i/80)
  for(let k=0;k<7;k++){
   const h=t=>.58+2.35*sin(t*PI)
   stream.rod(8.92-k*.47,h(k/7),0,8.92-(k+1)*.47,h((k+1)/7),0,.055,'#acf0f4')
  }
 }
 })
 const jets=new T.InstancedMesh(new T.CylinderGeometry(.04,.114,1,7),new T.MeshBasicMaterial(),129)
 jets.frustumCulled=false
 group.add(jets)
 const m=new T.Matrix4(),c=new T.Color()
 function play(t,h,night,x,z,d,winter=false){
  const near=d<1800&&hypot(x+190,z+278)<650+d
  christmas(winter,night,d<1800&&hypot(x-treePlace.x,z-treePlace.z)<650+d,t)
  group.visible=!winter&&near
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

export function boulevard(art,scene,height){
 animate=[]
 street(art,height)
 musical(art,scene,height)
 ferris(art,scene,height)
}
