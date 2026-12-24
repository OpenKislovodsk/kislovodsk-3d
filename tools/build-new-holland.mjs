// Model based on the T7 LWB product photographs, built in metres.
import {writeFileSync} from 'node:fs'
import * as T from '../docs/three.module.min.js'
import {encode} from './build-chinese-cars.mjs'

const length=11.817,width=2.671,height=3.335
const blue=0x225fad,highlight=0x387cc7,frame=0x272b33,black=0x1b2027,glass=0x3d5264
const rubber=0x25272c,tread=0x303238,silver=0xc1c4c4,white=0xe0e8ef,amber=0xf59422,red=0xa42831
const boxGeometry=new T.BoxGeometry()
const wheelGeometry=new T.CylinderGeometry(1,1,1,40).rotateZ(Math.PI/2)
const dome=new T.SphereGeometry(.5,14,8)
const points=[],colors=[],indices=[]
const v=new T.Vector3(),tint=new T.Color(),size=new T.Vector3(),origin=new T.Vector3()

function vertex(x,y,z,color){
 tint.setHex(color)
 points.push(x,y,z)
 colors.push(tint.r,tint.g,tint.b)
 return points.length/3-1
}
function panel(rows,color){
 const ids=rows.map(row=>row.map(p=>vertex(...p,color)))
 for(let i=1;i<ids.length;i++)for(let j=1;j<ids[i].length;j++){
  const a=ids[i-1][j-1],b=ids[i-1][j],c=ids[i][j-1],d=ids[i][j]
  indices.push(a,b,d,a,d,c)
 }
}
function part(geometry,x,y,z,w,h,d,color,rotation){
 const start=points.length/3,p=geometry.attributes.position
 origin.set(x,y,z);size.set(w,h,d)
 for(let i=0;i<p.count;i++){
  v.fromBufferAttribute(p,i).multiply(size)
  if(rotation)v.applyQuaternion(rotation)
  v.add(origin)
  vertex(v.x,v.y,v.z,color)
 }
 for(const i of geometry.index.array)indices.push(start+i)
}
const box=(...args)=>part(boxGeometry,...args)
function beam(a,b,h,d,color){
 const start=new T.Vector3(...a),end=new T.Vector3(...b)
 const axis=end.clone().sub(start)
 const q=new T.Quaternion().setFromUnitVectors(new T.Vector3(1,0,0),axis.clone().normalize())
 const mid=start.add(end).multiplyScalar(.5)
 box(mid.x,mid.y,mid.z,axis.length(),h,d,color,q)
}
function tire(side,x,z,r,h,agricultural){
 const profile=[[-.5,.74],[-.5,.83],[-.43,.94],[-.3,.985],[.3,.985],[.43,.94],[.5,.83],[.5,.74]]
 const shape=new T.LatheGeometry(profile.map(([a,b])=>new T.Vector2(b*r,a*h)),48).rotateZ(Math.PI/2)
 part(shape,x,r,z,1,1,1,rubber)
 const depth=h*.5+.005
 part(wheelGeometry,x+side*depth,r,z,.036,r*.69,r*.69,silver)
 part(wheelGeometry,x+side*(depth+.026),r,z,.057,r*.32,r*.32,0x83888d)
 part(wheelGeometry,x+side*(depth+.059),r,z,.051,r*.26,r*.26,frame)
 for(let i=0;i<8;i++){
  const a=i*Math.PI/4
  part(wheelGeometry,x+side*(depth+.057),r+Math.sin(a)*r*.215,z+Math.cos(a)*r*.215,.022,.031,.031,0x585d61)
 }
 if(!agricultural)return
 for(let i=0;i<23;i++)for(const half of [-1,1]){
  const a=(i+(half===side?.22:0))*Math.PI*2/23
  const q=new T.Quaternion().setFromEuler(new T.Euler(a,half*.31,.04,'XYZ'))
  box(x+half*h*.225,r+Math.cos(a)*r*.975,z+Math.sin(a)*r*.975,h*.51,.036*r+.015,.083+r*.025,tread,q)
 }
}

// Chassis, drawbar, hydraulic connectors and front weight.
box(0,.74,2.88,1.06,.54,4.25,frame)
box(0,.53,4.27,2.17,.184,.245,frame)
box(0,.52,1.48,2.34,.211,.29,frame)
// The ballast sits on a front mounting bracket tied into the chassis.
box(0,.71,5.24,.66,.30,.60,frame)
for(const side of [-1,1])beam([side*.25,.76,4.97],[side*.30,.67,5.58],.17,.13,frame)
box(0,.58,5.68,.97,.41,.44,black)
for(let i=-3;i<=3;i++)box(i*.123,.57,5.9,.055,.31,.034,frame)
beam([0,.58,.86],[0,.56,-.55],.117,.21,frame)
for(const s of [-1,1])beam([s*.39,.83,1.12],[s*.10,.58,-.31],.043,.044,black)

// Shaped bonnet with recessed vent banks and swept headlamps.
const hood=[
 [3.17,.59,2.27,1.24],[3.33,.63,2.27,1.22],[3.65,.59,2.24,1.17],
 [4.14,.54,2.19,1.1],[4.74,.52,2.12,1.07],[5.2,.51,2.03,1.03],
 [5.48,.46,1.94,1.04],[5.57,.36,1.84,1.15]
]
const hoodRow=([z,w,y])=>[-1,-.87,-.63,-.35,0,.35,.63,.87,1].map(t=>
 [w*t,y-.18*Math.abs(t)**3,z])
panel(hood.map(hoodRow),blue)
for(const s of [-1,1]){
 panel(hood.map(([z,w,y,low])=>[[s*w*.72,low,z],[s*w*.96,low+.19,z],
  [s*w,y-.18,z]]),blue)
 for(let i=0;i<5;i++){
  const z=3.58+i*.17
  beam([s*(.581-i*.016),1.64+i*.02,z],[s*(.563-i*.014),1.88+i*.02,z+.083],.043,.028,black)
 }
 beam([s*.583,1.965,3.45],[s*.524,1.971,4.59],.027,.024,silver)
 beam([s*.583,1.925,3.45],[s*.524,1.931,4.22],.018,.016,amber)
}
panel([hoodRow(hood.at(-1)),[-1,-.87,-.63,-.35,0,.35,.63,.87,1].map(t=>
 [t*.36,1.14+.03*Math.abs(t),5.56-.09*Math.abs(t)])],black)
for(let i=0;i<11;i++)box(0,1.23+i*.045,5.559,.62,.013,.018,frame)
for(const s of [-1,1]){
 panel([[[s*.10,1.67,5.565],[s*.30,1.72,5.578],[s*.44,1.79,5.459]],
  [[s*.10,1.76,5.565],[s*.30,1.79,5.58],[s*.44,1.86,5.454]]],white)
}
box(0,1.796,5.578,.083,.07,.027,silver)

// Glazed cab, window pillars, roof and equipment.
const lower=[[-.71,1.61,1.75],[.71,1.61,1.75],[.68,1.77,3.43],[-.68,1.77,3.43]]
const top=[[-.69,3.02,1.73],[.69,3.02,1.73],[.61,3.02,3.20],[-.61,3.02,3.20]]
box(0,1.61,2.62,1.42,.126,1.74,frame)
for(let i=0;i<4;i++){
 const j=(i+1)%4
 panel([[lower[i],lower[j]],[top[i],top[j]]],glass)
 beam(lower[i],top[i],.073,.077,frame)
 beam(lower[i],lower[j],.072,.062,frame)
 beam(top[i],top[j],.079,.084,frame)
}
panel([
 [[-.73,3.03,1.60],[0,3.11,1.58],[.73,3.03,1.60]],
 [[-.83,3.12,1.75],[0,3.22,1.72],[.83,3.12,1.75]],
 [[-.81,3.12,3.17],[0,3.22,3.20],[.81,3.12,3.17]],
 [[-.68,3.04,3.37],[0,3.105,3.41],[.68,3.04,3.37]]
],blue)
box(0,3.03,2.5,1.49,.091,1.63,frame)
for(const s of [-1,1]){
 for(const z of [1.76,3.31])box(s*.64,3.049,z,.24,.087,.096,white)
 beam([s*.62,2.94,3.11],[s*1.10,2.86,3.15],.042,.038,black)
 box(s*1.12,2.83,3.12,.116,.23,.105,black)
 box(s*1.128,2.834,3.058,.088,.196,.016,0x65727e)
 for(let i=0;i<4;i++)box(s*.82,.81+i*.19,2.84,.33,.055,.32,i%2?frame:0x50565e)
 beam([s*.69,1.66,2.78],[s*.66,3.015,2.65],.038,.05,frame)
 box(s*.713,1.91,2.54,.047,.054,.235,black)
 for(const [z,r,w,fender] of [[1.53,.887,.58,.71],[4.41,.684,.46,.70]]){
  tire(s,s*(width/2-w/2),z,r,w,true)
  const arc=Array.from({length:15},(_,i)=>{
   const a=-1.25+2.5*i/14,y=r+Math.cos(a)*(r+.085),zz=z+Math.sin(a)*(r+.085)
   return [[s*fender,y-.058,zz],[s*(fender+.13),y+.017,zz],[s*1.274,y,zz],[s*1.288,y-.07,zz]]
  })
  panel(arc,blue)
 }
}
box(.67,3.21,1.82,.10,.10,.10,black)
part(dome,.67,3.272,1.82,.147,.126,.14,amber)
beam([-.51,1.45,3.47],[-.72,3.07,3.47],.13,.125,frame)
beam([-.72,3.07,3.47],[-.71,3.16,3.46],.10,.10,black)

// High-sided steel trailer, wheel bogie, angled rib reinforcement and tailgate.
const back=-length/2
const front=-.50
const middle=(back+front)/2
box(0,1.19,middle,2.37,.19,front-back,0x344762)
box(0,1.37,middle,2.48,.137,front-back,0x25374c)
box(0,.884,middle,1.58,.30,front-back-.35,frame)
for(const s of [-1,1]){
 box(s*1.21,2.04,middle,.11,1.29,front-back,0x275897)
 box(s*1.225,2.69,middle,.18,.095,front-back,highlight)
 box(s*1.23,1.412,middle,.145,.115,front-back,highlight)
 for(let i=0;i<8;i++){
  const z=back+.18+i*.72
  beam([s*1.279,1.46,z+.10],[s*1.281,2.65,z-.04],.122,.151,0x366caa)
 }
 for(const z of [-4.20,-3.08]){
  tire(s,s*1.053,z,.545,.39,false)
  box(s*1.056,1.08,z,.47,.075,1.02,frame)
 }
 box(s*.89,.918,back+.014,.257,.108,.060,red)
 box(s*1.08,.918,back+.014,.108,.106,.057,amber)
 box(s*1.284,1.17,-1.08,.072,.075,.147,amber)
}
for(const z of [back+.053,front-.053]){
 box(0,2.04,z,2.42,1.29,.106,blue)
 for(const x of [-.85,-.28,.28,.85])box(x,2.03,z,.132,1.19,.16,highlight)
 box(0,2.69,z,2.51,.095,.153,highlight)
}
box(0,.865,back+.023,2.40,.132,.057,frame)
box(0,.87,back+.008,.41,.092,.019,0xd7d7cd)
box(0,.72,front-.35,.14,.70,.13,frame)

const low=[Infinity,Infinity,Infinity],high=[-Infinity,-Infinity,-Infinity]
for(let i=0;i<points.length;i++){
 const a=i%3
 low[a]=Math.min(low[a],points[i]);high[a]=Math.max(high[a],points[i])
}
const dimensions=[width,height,length]
const p=Float32Array.from(points,(n,i)=>{
 const a=i%3,t=(n-low[a])/(high[a]-low[a])-(a===1?0:.5)
 return t*dimensions[a]/length
})
const c=new Uint8Array(colors.length/3*4)
for(let i=0;i<colors.length/3;i++)c.set([Math.round(colors[i*3]*255),Math.round(colors[i*3+1]*255),Math.round(colors[i*3+2]*255),255],i*4)
if(p.length/3>=65536)throw Error('Too many New Holland vertices')
writeFileSync(new URL('../docs/cars/yard/New-Holland-T7.glb',import.meta.url),
 encode({p,c,faces:Uint16Array.from(indices)}))
console.log('New Holland T7 and trailer:',indices.length/3,'triangles')
