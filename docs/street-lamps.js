// Lamp shapes shared by every street light. Each one is a single small mesh
// drawn as instances, so a rounded head costs no more draw calls than the
// boxes it replaces. Local +z points from the pole to the carriageway.
import * as T from './three.module.min.js'

const {PI,sin,cos}=Math

// Join plain geometries and bake one colour per part.
export function mergeParts(parts){
 const position=[],normal=[],color=[],index=[]
 const c=new T.Color()
 for(const [g,hex,x=0,y=0,z=0,turn] of parts){
  if(turn)g.rotateX(turn)
  g.translate(x,y,z)
  const p=g.attributes.position,n=g.attributes.normal,base=position.length/3
  c.set(hex)
  for(let i=0;i<p.count;i++){
   position.push(p.getX(i),p.getY(i),p.getZ(i));normal.push(n.getX(i),n.getY(i),n.getZ(i));color.push(c.r,c.g,c.b)
  }
  if(g.index)for(const i of g.index.array)index.push(base+i)
  else for(let i=0;i<p.count;i++)index.push(base+i)
  g.dispose()
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(position,3))
 g.setAttribute('normal',new T.Float32BufferAttribute(normal,3))
 g.setAttribute('color',new T.Float32BufferAttribute(color,3))
 g.setIndex(index)
 return g
}

// The bracket leaves the shaft vertically and bends over the road.
export function lampArm(){
 const points=[]
 for(let i=0;i<=7;i++){const a=i/7*PI/2;points.push(new T.Vector3(0,.5*sin(a),1.25*(1-cos(a))))}
 return new T.TubeGeometry(new T.CatmullRomCurve3(points),9,.047,6)
}

// Flat teardrop housing with a glass panel recessed in its underside.
export function lampHead(){
 const rings=[[-.12,.05,.045],[.0,.10,.065],[.18,.155,.085],[.42,.165,.08],[.6,.11,.05],[.66,.03,.015]]
 const sides=10,position=[],color=[],index=[]
 const top=new T.Color('#5b656a'),base=new T.Color('#3c464b'),glass=new T.Color('#efe9d6')
 for(const [z,w,h] of rings)for(let i=0;i<sides;i++){
  const a=i/sides*2*PI,s=sin(a)
  position.push(cos(a)*w,s>0?s*h:s*h*.35,z)
  const c=s>.2?top:base;color.push(c.r,c.g,c.b)
 }
 for(let k=1;k<rings.length;k++)for(let i=0;i<sides;i++){
  const a=(k-1)*sides+i,b=(k-1)*sides+(i+1)%sides,c=a+sides,d=b+sides
  index.push(a,b,c,b,d,c)
 }
 const p=position.length/3
 for(const [x,z] of [[-.105,.08],[.105,.08],[.105,.48],[-.105,.48]]){position.push(x,-.034,z);color.push(glass.r,glass.g,glass.b)}
 index.push(p,p+1,p+2,p,p+2,p+3)
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(position,3))
 g.setAttribute('color',new T.Float32BufferAttribute(color,3))
 g.setIndex(index);g.computeVertexNormals()
 return g
}

// Park lantern: a flared glass body between four ribs, a cap and a finial.
export function parkLantern(){
 const iron='#2f3b3f',glass='#f1e7cd',parts=[
  [new T.CylinderGeometry(.2,.09,.16,8),iron,0,.05,0],
  [new T.CylinderGeometry(.215,.15,.56,8,1,true),glass,0,.4,0],
  [new T.CylinderGeometry(.06,.31,.17,8),iron,0,.77,0],
  [new T.SphereGeometry(.05,6,5),iron,0,.9,0],
  [new T.CylinderGeometry(.235,.235,.035,8),iron,0,.675,0]]
 for(let i=0;i<4;i++){
  const a=i*PI/2+PI/8
  const rib=new T.BoxGeometry(.025,.57,.025)
  parts.push([rib,iron,.19*cos(a),.4,.19*sin(a)])
 }
 return mergeParts(parts)
}

// Housing of a three-section traffic light with deep cylindrical visors.
// The lenses are drawn separately, because their colours change.
export function signalHead(){
 const black='#181e21',rim='#dfe1dc',parts=[
  [new T.BoxGeometry(.56,1.42,.05),rim,0,0,.03],
  [new T.BoxGeometry(.4,1.26,.2),black,0,0,-.08],
  [new T.CylinderGeometry(.2,.2,.2,10,1,false,0,PI),black,0,.63,-.08,PI/2]]
 for(let k=0;k<3;k++){
  // Open below, so the lens can be seen by a driver near the stop line.
  const visor=new T.CylinderGeometry(.175,.185,.25,10,1,true,PI*.42,PI*1.16)
  visor.rotateX(PI/2);visor.rotateZ(0)
  parts.push([visor,'#23292b',0,.4-k*.4,-.3])
 }
 return mergeParts(parts)
}
