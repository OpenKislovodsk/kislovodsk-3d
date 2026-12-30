import * as T from './three.module.min.js'
import {terrainSurface} from './clearance.js?v=2125'

// Sanatornaya ends beside the vehicle gate in sanTrail.js. Follow the
// surveyed centreline away from the gate, staying on the right of the road.
export function gateStart(roads,vehicle,blocked){
 const road=roads.find(([,name,line])=>name==='Санаторная улица'&&Math.hypot(line.at(-2)-959,line.at(-1)+31)<4)
 if(!road)return null
 const [width,,path]=road
 const side=Math.min(width*.29,(width-vehicle.width)*.5-.34)
 let travelled=0,skip=Math.max(4.5,vehicle.length*.5+1.4)
 for(let i=path.length-2;i>=2&&travelled<68;i-=2){
  const x=path[i],z=path[i+1],dx=path[i-2]-x,dz=path[i-1]-z
  const len=Math.hypot(dx,dz),a=dx/len,b=dz/len,yaw=Math.atan2(-a,-b)
  for(;skip<travelled+len&&skip<68;skip+=3.5){
   const X=x+a*(skip-travelled)-b*side,Z=z+b*(skip-travelled)+a*side
   if(!blocked(X,Z,yaw)&&!blocked(X+a*3,Z+b*3,yaw))return {X,Z,yaw}
  }
  travelled+=len
 }
 return null
}

// The gate and station insets share the same index buffer. Restore it
// once per move before masking either patch, including when one leaves view.
export function gateRoad(near,vertex,stationHeight){
 const {width,widthSegments:n}=near.geometry.parameters,half=width/2,step=width/n
 const index=near.geometry.index,original=index.array.slice()
 const {smoothstep}=T.MathUtils
 const bed=(x,z)=>terrainSurface(vertex,x,z,20)+.05
 const patches=[]
 function inset(name,x0,z0,x1,z1,resolution,elevation){
  const row=(x1-x0)/resolution+1
  const geo=new T.PlaneGeometry(x1-x0,z1-z0,row-1,(z1-z0)/resolution)
  const {position,uv}=geo.attributes
  for(let i=0;i<position.count;i++){
   const x=x0+(i%row)*resolution,z=z0+Math.floor(i/row)*resolution
   position.setXYZ(i,x,elevation(x,z),z)
  }
  geo.computeVertexNormals()
  const lane=new T.Mesh(geo,near.material)
  lane.name=name;lane.receiveShadow=true;lane.visible=false;near.add(lane)
  const sample=(x,z)=>position.getY(((z-z0)*row+x-x0)/resolution)
  patches.push({x0,z0,x1,z1,lane,position,uv,resolution,sample})
 }
 const slope=.246,len=Math.hypot(1,slope)
 inset('Санаторная улица у КПП',940,-160,1000,-20,1,(x,z)=>{
  const side=(x-961+(z+39)*slope)/len
  const dx=side/len,dz=dx*slope
  const mix=(1-smoothstep(Math.abs(side),4.6,10))*smoothstep(z,-160,-132)*smoothstep(-20-z,0,12)
  const y=bed(x,z)
  const centre=(bed(x-dx-1,z-dz+4)+2*bed(x-dx,z-dz)+bed(x-dx+1,z-dz-4))*.25
  return y+mix*(centre-.018*Math.abs(side)-y)
 })
 if(stationHeight)inset('Вокзальная улица и перроны',-60,-300,160,-60,1,(x,z)=>{
  const w=smoothstep(Math.min(x+60,z+300,160-x,-60-z),0,12)
  if(w===1)return stationHeight(x,z)
  return (1-w)*bed(x,z)+w*stationHeight(x,z)
 })
 return {
  ground(x,z){
   for(const p of patches)if(x>=p.x0&&x<p.x1&&z>=p.z0&&z<p.z1)
    return terrainSurface(p.sample,x,z,p.resolution)
  },
  move(cx,cz){
   if(patches.some(p=>p.lane.visible)){index.array.set(original);index.needsUpdate=true}
   for(const {lane,position,uv,x0,z0,x1,z1} of patches){
    lane.visible=x0>=cx-half&&x1<=cx+half&&z0>=cz-half&&z1<=cz+half
    if(!lane.visible)continue
    for(let z=z0;z<z1;z+=step){
     const first=((z-cz+half)/step*n+(x0-cx+half)/step)*6
     index.array.fill(0,first,first+6*(x1-x0)/step)
    }
    index.needsUpdate=true
    lane.position.set(-cx,0,-cz)
    for(let i=0;i<uv.count;i++)uv.setXY(i,.5+(position.getX(i)-cx)/width,.5-(position.getZ(i)-cz)/width)
    uv.needsUpdate=true
   }
  }
 }
}
