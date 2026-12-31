import * as T from './three.module.min.js'
const {sin,cos,PI,hypot,floor}=Math
const tau=2*PI

// The city's main tree on Pyatachok, after photographs of December 2026: 15 m
// with the star, a low gilded ring, plywood houses around the foot, a bow and
// a red heart towards the Narzan Gallery, warm and white lights in a spiral.
export const treePlace={x:-239,z:-94,radius:3.45}
export const atTree=(x,z,margin=.35)=>hypot(x-treePlace.x,z-treePlace.z)<treePlace.radius+margin
const edge=h=>(14.15-h)*.222
const hash=i=>{const f=sin(i*91.7+4.3)*43758.55;return f-floor(f)}

function panel(outline,holes=[]){
 const shape=new T.Shape(outline.map(p=>new T.Vector2(...p)))
 for(const [x,y,w,h] of holes)shape.holes.push(new T.Path([[x,y],[x,y+h],[x+w,y+h],[x+w,y]].map(p=>new T.Vector2(...p))))
 return new T.ExtrudeGeometry(shape,{depth:.04,bevelEnabled:false})
}
const windows=(xs,ys,w=.2,h=.27)=>xs.flatMap(x=>ys.map(y=>[x-w/2,y,w,h]))
function houses(){
 return [
  panel([[-.72,0],[.72,0],[.72,1.25],[.5,1.25],[.5,1.75],[.36,1.75],[.36,1.48],[0,2.05],[-.8,1.2],[-.72,1.2]],windows([-.42,0,.42],[.3,.8])),
  panel([[-.55,0],[.55,0],[.55,1.62],[.62,1.62],[0,2.35],[-.62,1.62],[-.55,1.62]],[...windows([-.28,.28],[.32,.82,1.3]),[-.1,1.76,.2,.2]]),
  panel([[-.78,0],[.78,0],[.78,.95],[.4,1.42],[.02,.98],[.02,1.4],[-.38,1.9],[-.78,1.4]],windows([-.56,-.2,.4],[.3,.72]))
 ]
}
const fir=()=>panel([[-.07,0],[.07,0],[.07,.25],[.45,.25],[.2,.75],[.36,.75],[.15,1.2],[.26,1.2],[0,1.8],[-.26,1.2],[-.15,1.2],[-.36,.75],[-.2,.75],[-.45,.25],[-.07,.25]])

export function winterBoulevard(scene,y){
 const group=new T.Group()
 group.name='Новогодняя ёлка · Пятачок'
 group.position.set(treePlace.x,y,treePlace.z)
 scene.add(group)
 const gilt=new T.MeshLambertMaterial({color:0xb98b3c}),wood=new T.MeshLambertMaterial({color:0xd3a878})
 const glow=new T.MeshBasicMaterial(),warm=new T.MeshBasicMaterial(),heartLight=new T.MeshBasicMaterial(),bowLight=new T.MeshBasicMaterial()
 const tmp=new T.Object3D(),tint=new T.Color()
 function solid(geometry,material,h=0,shadow=true){
  const part=new T.Mesh(geometry,material)
  part.position.y=h;part.castShadow=part.receiveShadow=shadow
  group.add(part)
  return part
 }
 function batch(geometry,material,n,shadow=false){
  const part=new T.InstancedMesh(geometry,material,n)
  part.count=0;part.castShadow=part.receiveShadow=shadow
  group.add(part)
  return part
 }
 function put(mesh,x,h,z,w,b,d,a,paint,tilt=0){
  tmp.position.set(x,h,z);tmp.rotation.set(tilt,a,0,'YXZ')
  tmp.scale.set(w,b,d);tmp.updateMatrix()
  mesh.setMatrixAt(mesh.count,tmp.matrix)
  if(paint!==undefined)mesh.setColorAt(mesh.count,tint.set(paint))
  mesh.count++
 }
 // The deck of the ring reaches below the paving where the square slopes.
 solid(new T.CylinderGeometry(3.45,3.45,.9,64),gilt,0)
 solid(new T.CylinderGeometry(2.55,2.55,1.5,32,1,true),glow,1.2,false)
 // Foliage: a dark core with rows of drooping branches over it.
 solid(new T.ConeGeometry(edge(1.7)*.93,12.4,28),new T.MeshPhongMaterial({color:0x0f3524,specular:0}),7.9)
 // Phong keeps the artificial needles out of the snow painted over real trees.
 const foliage=new T.MeshPhongMaterial({specular:0,emissive:0x4a5a1c,emissiveIntensity:0})
 const branches=batch(new T.ConeGeometry(.5,1,5),foliage,1100,true)
 for(let i=0;i<30;i++){
  const h=1.75+i*.41,r=edge(h),n=Math.max(7,Math.round(r*17))
  for(let j=0;j<n&&branches.count<1100;j++){
   const a=tau*(j+.5*(i%2))/n+hash(i*61+j)*.12,k=.95+.1*hash(i*37+j*3)
   put(branches,r*k*sin(a),h+.2,r*k*cos(a),.42+r*.05,1,.3+r*.03,a,[0x174a30,0x1f5a3a,0x12402a][(i+j)%3],-.42)
  }
 }
 const balls=batch(new T.IcosahedronGeometry(1,1),new T.MeshStandardMaterial({roughness:.3,metalness:.5}),190,false)
 for(let i=0;i<190;i++){
  const u=(i+.5)/190,h=13.6-11.4*Math.sqrt(u),a=i*2.39996,s=.075+.035*hash(i),r=edge(h)+.17
  put(balls,r*sin(a),h,r*cos(a),s,s,s,0,[0xd9b25a,0xe6d3a0,0xc79a3f][i%3])
 }
 // Houses and firs stand along the rim, the fronts face outwards.
 const kinds=[...houses(),fir()].map(g=>batch(g,wood,12,true)),order=[0,3,1,2,3,0,1,3,2,0,3,1,2,3]
 order.forEach((k,i)=>{
  const a=tau*i/order.length,r=k===3?3.3:3.12
  put(kinds[k],r*sin(a),.44,r*cos(a),1,1+.1*hash(i+3),1,a)
 })
 // Everything fixed to the south side leans with the slope of the tree.
 const facing=-.4
 const front=(h,geometry,material)=>{
  const part=solid(geometry,material,h,false),r=edge(h)+.36
  part.position.x=r*sin(facing);part.position.z=r*cos(facing)
  part.rotation.set(-.219,facing,0,'YXZ')
  return part
 }
 const curve=(n,f)=>new T.CatmullRomCurve3(Array.from({length:n},(_,i)=>new T.Vector3(...f(tau*i/n),0)),true)
 const heart=curve(40,a=>[1.18*sin(a)**3,(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a))*.075])
 front(4.3,new T.TubeGeometry(heart,72,.075,6,true),heartLight)
 for(const s of [-1,1]){
  for(const k of [1,.72,.44])front(7.55,new T.TubeGeometry(curve(20,a=>[s*(.62-.62*cos(a))*k,(.52*sin(a)*(1-.45*cos(a))+.13*(1-cos(a)))*k]),32,.028,5,true),bowLight)
  front(7.1,new T.TubeGeometry(new T.CatmullRomCurve3([[0,.4],[s*.3,-.15],[s*.52,-.85],[s*.78,-.7],[s*.42,.2],[0,.4]].map(([u,v])=>new T.Vector3(u,v,0))),24,.028,5),bowLight)
 }
 const star=new T.Shape()
 for(let j=0;j<16;j++){
  const a=PI*j/8,r=j%2?.2:j%4?.46:.68
  if(j)star.lineTo(r*sin(a),r*cos(a))
  else star.moveTo(0,r)
 }
 star.closePath()
 const crown=solid(new T.ExtrudeGeometry(star,{depth:.1,bevelEnabled:false}),bowLight,14.36,false)
 crown.position.z=-.05
 solid(new T.CylinderGeometry(.03,.05,.7,6),gilt,13.85)
 const lights=batch(new T.OctahedronGeometry(1),warm,1700)
 for(let i=0;i<1700;i++){
  // Two garlands wind down side by side, a warm one and a white one.
  const u=(i+.5)/1700,h=13.9-12.1*Math.sqrt(u),cool=i%5<2,r=edge(h)+.22
  const a=tau*((cool?.55:0)+.38*hash(i*3+1)-h/2.5),s=(cool?.036:.046)+.016*hash(i)
  put(lights,r*sin(a),h,r*cos(a),s,s,s,0,cool?0xa8ccff:0xffb340)
 }
 for(const mesh of group.children)if(mesh.isInstancedMesh)mesh.computeBoundingSphere()
 return (winter,night,near,time)=>{
  group.visible=winter&&near
  if(!group.visible)return
  lights.visible=night>.05
  warm.color.setScalar((1.35+.15*cos(time*1.4))*night)
  foliage.emissiveIntensity=.55*night
  glow.color.setRGB(.42+1.1*night,.3+.62*night,.17+.22*night)
  heartLight.color.setRGB(.62+.6*night,.04,.06)
  bowLight.color.setRGB(.72+.6*night,.76+.85*night,.8+1.3*night)
 }
}
