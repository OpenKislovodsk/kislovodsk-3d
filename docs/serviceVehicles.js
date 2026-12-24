import * as T from './three.module.min.js'
import {buildEquipment,equipment} from './yard-equipment.js?v=1'

// All cars face local +Z. Dimensions in metres, normalized to unit length
// when packed into one geometry per service type.
export const services={
 taxi:['taxi',4.68,1.56,2.02],
 bus:['minibus',6.16,2.72,2.07],
 truck:['delivery',6.48,3.04,2.12]
}
export const sedan='Volkswagen_PASSAT_2020_b6c08f2339'
export function serviceBody(model,base){
 const [name,length]=model
 const positions=[],colors=[],indices=[],v=new T.Vector3(),paint=new T.Color()
 const boxShape=new T.BoxGeometry(),round=new T.SphereGeometry(.5,8,5)
 const rimShape=new T.CylinderGeometry(.5,.5,1,16).rotateZ(Math.PI/2)
 const rotation=new T.Euler()
 function part(g,x,y,z,w,h,d,color,tilt=0,lean=0){
  const p=g.attributes.position,n=positions.length/3
  rotation.set(tilt,0,lean)
  paint.setHex(color)
  for(let i=0;i<p.count;i++){
   v.fromBufferAttribute(p,i)
   v.set(v.x*w,v.y*h,v.z*d).applyEuler(rotation)
   positions.push((x+v.x)/length,(y+v.y)/length,(z+v.z)/length)
   colors.push(paint.r,paint.g,paint.b)
  }
  for(const i of g.index.array)indices.push(n+i)
 }
 const box=(...a)=>part(boxShape,...a),oval=(...a)=>part(round,...a)
 const white=0xf7f6f1,black=0x20252a,steel=0x8f99a2,amber=0xffb313,glass=0x273d4b
 if(equipment[name])buildEquipment(name,{box,oval,wheel:(...a)=>part(rimShape,...a)})
 else if(name==='taxi'){
  const {position:p,color:c}=base.attributes
  for(let i=0;i<p.count;i++){
   v.fromBufferAttribute(p,i)
   positions.push(v.x,v.y,v.z)
   paint.fromBufferAttribute(c,i)
   if(paint.r>.42&&Math.abs(v.x)>.13&&v.y>.125&&v.y<.192)paint.setHex(amber)
   colors.push(paint.r,paint.g,paint.b)
  }
  for(const i of base.index.array)indices.push(i)
  box(0,1.386,-.11,.64,.056,.28,black)
  box(0,1.472,-.11,.6,.141,.25,amber)
  for(const side of [-1,1]){
   for(let j=-3;j<=3;j++)box(j*.074,1.47+(j%2?.032:-.032),-.11+side*.127,.073,.064,.012,black)
  }
 }else{
  const bus=name==='minibus'
  const nose=length/2,seat=nose-1.51,back=nose-2.24
  const body=bus?white:0x365c7a
  box(0,.43,0,1.68,.22,length-.27,black)
  box(0,.89,seat,1.98,1.1,1.48,body)
  box(0,.84,nose-.47,1.94,.91,.93,body)
  box(0,1.31,nose-.54,1.9,.15,.94,body,-.155)
  box(0,1.785,nose-1.09,1.87,.962,.064,glass,-.418)
  box(0,2.27,nose-1.73,1.99,.16,1.15,body)
  box(0,.84,nose-.008,1.05,.58,.035,black)
  for(let j=0;j<4;j++)box(0,.66+j*.126,nose+.012,1.04,.038,.02,steel)
  box(0,.47,nose-.018,2,.211,.083,black)
  box(0,.52,nose+.032,.54,.123,.013,white)
  box(0,.4,-nose+.04,2,.16,.15,black)
  for(const side of [-1,1]){
   box(side*.944,1.78,nose-1.13,.095,1.03,.088,body,-.418)
   box(side*.942,1.76,seat-.28,.065,.87,.81,glass)
   box(side*.979,1.76,back+.056,.083,.92,.114,body)
   box(side*.989,1.18,seat-.499,.044,.074,.2,black)
   box(side*1.077,1.58,seat+.259,.26,.047,.052,black)
   box(side*1.172,1.68,seat+.259,.112,.299,.164,black)
   box(side*.729,1,nose,.382,.25,.04,0xfff4cd)
   box(side*.909,1,nose,.077,.23,.047,amber)
   box(side*.76,.63,-nose,.28,.132,.038,0xc43c27)
   for(const z of [nose-.978,-nose+1.23]){
    const x=side*.966
    part(rimShape,x,.388,z,.239,.776,.776,black)
    part(rimShape,x+side*.127,.388,z,.022,.481,.481,steel)
    part(rimShape,x+side*.145,.388,z,.044,.18,.18,black)
    for(let j=0;j<6;j++)part(rimShape,x+side*.142,.388+.167*Math.sin(j*Math.PI/3),z+.167*Math.cos(j*Math.PI/3),.019,.073,.073,black)
   }
  }
  if(bus){
   const mid=(back-nose)/2,span=nose+back
   box(0,1,mid,2.04,1.15,span,white)
   box(0,2.53,mid+.38,2.046,.283,span+.8,white)
   box(0,2.379,back+.802,2.015,.17,.61,white,-.35)
   box(0,2.425,mid,2.049,.125,span,black)
   box(0,1.97,-nose+.024,2.047,.953,.087,white)
   box(0,1.966,-nose-.022,1.798,.73,.024,glass)
   box(0,1.97,-nose-.036,.063,.84,.025,white)
   box(0,1.894,back,1.959,1.03,.091,glass)
   box(0,2.056,nose-1.17,.688,.156,.067,amber,-.418)
   // Open sightlines through the side windows: deep reveals, seats,
   // aisle and individual seated passengers behind the frames.
   for(const side of [-1,1]){
    box(side*.403,1.948,mid,.049,.95,span,glass)
    box(side*1.02,1.248,mid,.028,.076,span,amber)
    box(side*1.024,1.487,mid,.036,.12,span,black)
    for(let j=0;j<=4;j++)box(side*1.02,1.968,back-j*span/4,.085,.859,.081,j===0||j===4?white:black)
    for(let j=0;j<4;j++){
     const z=back-(j+.5)*span/4
     const x=side*.72
     box(x,1.652,z-.18,.457,.49,.13,0x3c5069,-.13)
     if(j===1&&side===1)continue
     // Passengers sit between the window frames and the interior
     // panel behind them.
     const coat=[0xb24f36,0x528273,0x606292,0xcc993f,0x993e53][j+1+side]
     const h=1.989+.043*Math.sin(7*j+side)
     oval(x,1.714,z,.376,.482,.389,coat)
     oval(x,h,z+.026,.213,.271,.223,0xe8b192)
     oval(x,h+.091,z-.006,.229,.162,.232,[0x482f25,0x8c6242,0xb89369][(j+side+1)%3])
     oval(x,h+.008,z+.133,.056,.058,.063,0xe8b192)
    }
   }
  }else{
   const mid=(back-nose)/2,span=nose+back-.12
   box(0,1.829,mid,2.1,2.411,span,0xd1d5d9)
   for(const h of [.692,2.949])box(0,h,mid,2.14,.103,span+.032,steel)
   for(const side of [-1,1]){
    for(let j=1;j<11;j++)box(side*1.057,.74+j*.188,mid,.026,.03,span,0xb3bdc7)
    box(side*.468,1.82,-nose+.035,.895,2.16,.069,0xb4bbc2)
    box(side*.29,1.82,-nose,.038,2.15,.035,black)
   }
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 g.setIndex(indices)
 g.computeVertexNormals()
 return g
}
