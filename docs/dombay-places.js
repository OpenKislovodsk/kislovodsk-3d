import * as T from './three.module.min.js'
import {resortHouses,resortLakes} from './resort-data.js?v=4'

const {hypot,atan2,cos,sin,PI}=Math
const timber='#754736',stone='#817b71',metal='#3c4646',glass='#385265'
const lake=resortLakes.find(([name])=>name==='Кара-Кёль')
const level=lake[1]-880
const bank=lake[2].slice(9,21)
const promenade=bank.map(([x,z],i)=>[x+(i<5?0:4),z+(i<5?4:0)])

function segment([x,z],[u,v]){
 const length=hypot(u-x,v-z),angle=atan2(v-z,u-x)
 return {x,z,length,angle,dx:cos(angle),dz:sin(angle)}
}
const shore=promenade.slice(1).map((p,i)=>segment(promenade[i],p))

export function resortWalk(x,z){
 if(hypot(x+87867,z-67643)<44)return true
 if(hypot(x+78845,z-50654)<48)return true
 if(hypot(x+78455,z-51432)>180)return false
 return shore.some(a=>{
  const dx=x-a.x,dz=z-a.z,u=dx*a.dx+dz*a.dz
  return u>=-1&&u<=a.length+1&&Math.abs(dz*a.dx-dx*a.dz)<2.2
 })
}

export function shoreLevel(x,z){
 if(hypot(x+78455,z-51432)>180)return
 for(const a of shore){
  const dx=x-a.x,dz=z-a.z,u=dx*a.dx+dz*a.dz
  if(u>=-1&&u<=a.length+1&&Math.abs(dz*a.dx-dx*a.dz)<2.2)return level+1.1
 }
}

function visitor(f,n){
 const coat=['#a62c26','#e7aa44','#46617c','#317061'][n%4]
 f.box(0,1.08,0,.37,.59,.43,coat)
 f.cyl(0,1.54,0,.24,.32,'#dba784')
 f.cyl(0,1.72,0,.28,.12,n%2?metal:'#e0ded1')
 for(const side of [-1,1]){
  f.box(0,1.08,side*.26,.16,.59,.14,coat)
  f.box(0,.43,side*.11,.16,.79,.17,'#283744')
  f.box(.055,.07,side*.11,.31,.14,.16,metal)
 }
}

function lakefront(art){
 art.level('land',1700)
 art.identify('Озеро Кара-Кёль')
 for(const [i,a] of shore.entries()){
  const f=art.place(a.x,level+1.1,a.z,a.angle)
  const w=a.length
  f.box(w/2,-1.35,0,w+.5,2.65,4.4,stone)
  f.box(w/2,-.045,0,w+.7,.09,4.45,'#c1b9a5')
  f.box(w/2,.045,-2.07,w+.6,.09,.24,'#e0d8c6')
  for(let k=0;k<w;k+=3.4){
   f.box(k,.51,-2.04,.12,1.04,.12,metal)
   f.box(k,.85,-2.04,.17,.19,.17,metal)
  }
  f.box(w/2,1.02,-2.04,w+.5,.09,.08,metal)
  if(w<12)continue
  for(let u=7;u<w-3;u+=18){
   f.cyl(u,1.76,1.72,.11,3.52,metal)
   f.cyl(u,3.62,1.72,.38,.38,'#fff1ce',2)
   f.cyl(u,3.84,1.72,.52,.12,metal)
   const b=f.frame(u+2,0,1.3)
   for(const side of [-1,1])b.box(side*.81,.22,0,.1,.44,.53,metal)
   for(let j=-1;j<=1;j++){
    b.box(0,.46,j*.17,2.14,.06,.14,timber)
    b.box(0,.82+j*.16,.25,2.14,.12,.05,timber)
   }
   visitor(f.frame(u-2,0,-.88,PI/2),i)
   if(i%2)visitor(f.frame(u-1,0,-.65,PI/2),i+1)
  }
 }
 const deck=art.place(-78430,level+1.1,51557,0)
 deck.box(0,-.14,0,8,.28,10,timber)
 for(let i=-4;i<=4;i++)deck.box(0,.012,i,8,.026,.92,'#b58b5e')
 for(const side of [-1,1])for(const u of [-4,4])deck.cyl(u,-1.5,side*4.8,.35,3,metal)
 const sign=art.place(-78454,level+1.1,51569,0)
 sign.box(0,1.45,1.4,3.8,1.8,.15,timber)
 sign.sign(0,1.46,1.5,3.6,1.6,'КАРА-КЁЛЬ','#faf7ec','#306155')
 for(const side of [-1,1])sign.box(1.6*side,1.16,1.4,.16,2.32,.21,timber)
 art.identify(null)
}

// The two end walls meet the roof planes along the whole pitch. The
// sides and bottom of this volume are hidden by the roof and the walls.
function lodgeGables(){
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute([
  -.5,0,-.5, -.5,0,.5, -.5,1,0,
   .5,0,.5,  .5,0,-.5, .5,1,0
 ],3))
 geometry.setIndex([0,1,2,3,4,5])
 geometry.computeVertexNormals()
 return geometry
}

// Keep the surveyed footprint and storey count; give the resort streets
// separate window bays, balconies and roof profiles at pedestrian scale.
function lodge(art,height,[x,z,w,d,angle,h]){
 const ground=height(x,z),f=art.place(x,ground,z,angle)
 const floors=Math.max(1,Math.round(h/3.1)),id=Math.floor(Math.abs(x+z))
 const wall=['#dfcdb2','#e4ded1','#b79479','#c0b39d'][id%4]
 const roof=['#364950','#98533b','#5a6565'][id%3]
 const slope=Math.min(2.8,d*.23)
 let base=2
 for(const u of [-w/2,0,w/2])for(const v of [-d/2,d/2]){
  const [a,,b]=f.world(u,0,v)
  const level=height(a,b)
  if(Number.isFinite(level))base=Math.max(base,ground-level+.35)
 }
 f.box(0,(h-base)/2,0,w,h+base,d,wall)
 f.box(0,.4,0,w+.16,1.6,d+.16,stone)
 f.part('lodgeGables',0,h,0,w,slope,d,wall)
 for(const side of [-1,1]){
  f.box(0,h+slope/2,side*d/4,w+.9,.21,hypot(d/2,slope)+.68,roof,0,0,0,side*atan2(2*slope,d))
  for(const [length,depth,rot] of [[w,d,0],[d,w,PI/2]]){
   const face=f.frame(0,0,0,rot)
   const bays=Math.max(1,Math.round(length/3.45))
   const step=length/bays
   for(let j=0;j<floors;j++){
    const y=1.55+j*3.1
    if(!j&&!rot&&side===1){
     for(const s of [-1,1])face.box(s*(length+1.8)/4,.24,depth/2,(length-1.8)/2,.23,.19,timber)
    }else face.box(0,j*3.1+.24,side*depth/2,length+.1,.23,.19,timber)
    for(let k=0;k<bays;k++){
     const u=step*(k+.5)-length/2
     const width=Math.min(2,step*.62)
     if(!j&&!rot&&side===1&&Math.abs(u)<width/2+.93)continue
     face.box(u,y,side*(depth/2+.08),width,1.74,.18,glass,0,0,(j+k+id)%4!==0?-2:0)
     face.box(u,y,side*(depth/2+.2),.08,1.75,.08,'#ddd9c4')
     if(!j||rot||k%3===2)continue
     face.box(u,y-1.36,side*(depth/2+.55),step-.3,.16,1.07,stone)
     face.box(u,y-.84,side*(depth/2+1.03),step-.3,.82,.1,timber)
    }
   }
  }
 }
 f.box(0,h+slope,0,w+.94,.16,.28,roof)
 f.box(0,1.18,d/2+.13,1.7,2.36,.24,timber)
 f.box(0,2.55,d/2+.6,2.6,.17,1.38,roof)
 if(floors>=2){
  for(const side of [-1,1]){
   f.box(0,h-.08,side*(d*.5+.24),w+.64,.08,.1,'#ffda88',0,0,2)
   for(const u of [-w*.5,w*.5]){
    f.rod(u,h+.08,side*(d*.5+.08),u,h+slope+.08,0,.09,'#ffebbc',2)
   }
  }
  for(const u of [-1.08,1.08])f.box(u,2.4,d/2+.83,.16,.15,.18,'#ffe7a7',0,0,2)
 }
}

function futuro(art,height){
 const x=-85716.35,z=67223.16
 const f=art.place(x,height(x,z),z,.7)
 art.level('hotel',2100)
 art.identify('Домбай · Тарелка')
 const shell='#84bad0'
 for(let i=0;i<5;i++){
  const a=i*2*PI/5,u=3.35*cos(a),v=3.35*sin(a)
  const y=height(x+u*cos(.7)-v*sin(.7),z+v*cos(.7)+u*sin(.7))-height(x,z)
  f.cyl(u,(y+1.6)/2,v,.22,1.6-y,metal)
  f.rod(u,y,v,0,1.7,0,.13,metal)
 }
 for(let i=0;i<18;i++){
  const t=(i+.5)/18
  const r=4*Math.sqrt(1-(2*t-1)**2)
  f.cyl(0,1.35+3.74*t,0,r*2,.23,shell)
 }
 for(let i=0;i<16;i++){
  const a=i*PI/8,window=f.frame(3.74*cos(a),3.46,3.74*sin(a),a)
  window.box(0,0,0,.2,.82,1.05,'#e5eef1')
  window.box(.13,0,0,.1,.69,.91,glass,0,0,2)
 }
 f.box(0,2.28,3.2,1.2,1.86,.22,glass,0,0,2)
 f.cyl(0,3.19,0,8.04,.08,'#e3e6de')
 f.cyl(0,5.14,0,.45,.24,'#e1eee9')
 f.cyl(0,5.44,0,.07,.45,metal)
 f.part('orb',0,5.71,0,.16,.16,.16,'#f86d53',0,0,2)
 f.sign(0,1.32,3.71,2.6,.46,'FUTURO','#e6e8e7','#21455a')
 for(let j=0;j<8;j++){
  const a=j*PI/4
  f.cyl(3.96*cos(a),3.2,3.96*sin(a),.16,.16,'#fff8dc',2)
 }
 for(let i=0;i<10;i++)f.box(0,.12+i*.16,6.2-i*.31,1.18,.16,.36,metal)
 for(const side of [-1,1])f.rod(side*.56,.92,6.2,side*.56,2.56,3.3,.07,metal)
 art.identify(null)
}

export function resortPlaces(art,height,stations){
 art.geometry('lodgeGables',lodgeGables())
 futuro(art,height)
 lakefront(art)
 art.level('private',1850)
 const other=[]
 for(const house of resortHouses){
  const [x,z,w,d]=house
  // The OSM footprint of a terminal is already represented by its platform.
  if(stations.some(a=>hypot(x-a.x,z-a.z)<Math.max(w,d)*.5+8))continue
  const centre=hypot(x+87867,z-67643)<570||hypot(x+78455,z-51432)<600||hypot(x+78845,z-50654)<350
  const arkhyz=hypot(x+115649,z-37454)<550||hypot(x+123580,z-39536)<420||hypot(x+124484,z-38737)<390
  if((centre||arkhyz)&&w>5&&d>5&&w<72){
   lodge(art,height,house)
  }else other.push(house)
 }
 art.level('land',1450)
 for(const [x,z,angle] of [[-78843,50651,.1],[-78840,50650,.1],[-78851,50650,-.3],[-87861,67654,1.1],[-87866,67654,-.1]]){
  visitor(art.place(x,height(x,z),z,angle),Math.floor(Math.abs(x))%4)
 }
 return other
}
