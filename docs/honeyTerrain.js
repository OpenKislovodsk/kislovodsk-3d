import * as T from './three.module.min.js'

export const westLimit=-11360
const westX=-10000,westZ=1600,span=4000
const originX=-12000,originZ=-1000,step=20,columns=211,rows=261
const {floor,min,max}=Math
const clamp=T.MathUtils.clamp
const mix=T.MathUtils.lerp

export const honeyDetailBounds=[-10925,-10490,1620,2070]
export const honeyDetailStep=2.5
export function inHoneyDetail(x,z){
 const [l,r,t,b]=honeyDetailBounds
 return x>l&&x<r&&z>t&&z<b
}
export function channelDistance(x,z,lines){
 let best=Infinity
 for(const line of lines)for(let i=1;i<line.length;i++){
  const from=line[i-1],to=line[i],a=from[0],b=from[1],dx=to[0]-a,dz=to[1]-b,squared=dx*dx+dz*dz
  if(!squared)continue
  const t=clamp(((x-a)*dx+(z-b)*dz)/squared,0,1)
  best=min(best,(x-a-dx*t)**2+(z-b-dz*t)**2)
 }
 return Math.sqrt(best)
}
export function honeyElevation(data,ridges,rivers,north){
 const [nx,nz]=new Int32Array(ridges,0,2)
 const xs=new Int32Array(ridges,8,nx),zs=new Int32Array(ridges,8+4*nx,nz)
 const h=new Int16Array(ridges,8+4*(nx+nz))
 function index(axis,target){
  let a=0,b=axis.length-1
  while(b-a>1){
   const m=(a+b)>>1
   if(axis[m]<=target)a=m
   else b=m
  }
  return a
 }
 function distant(x,z){
  const i=index(xs,x),j=index(zs,z)
  const u=clamp((x-xs[i])/(xs[i+1]-xs[i]),0,1),v=clamp((z-zs[j])/(zs[j+1]-zs[j]),0,1),k=j*nx+i
  return mix(mix(h[k],h[k+1],u),mix(h[k+nx],h[k+nx+1],u),v)-880
 }
 const local=rivers.map(line=>line.filter(([x,z])=>x>=-10980&&x<=-10470&&z<2110))
 return (x,z,city)=>{
  if(x>=-7800)return city
  const base=x>=-8000?city:distant(x,z)
  if(north&&z< -400&&z>=-6600&&x>=originX){
   const u=(x-originX)/step,v=(z+6600)/step,i=floor(u),j=floor(v),k=j*columns+i
   const d=mix(mix(north[k],north[k+1],u-i),mix(north[k+columns],north[k+columns+1],u-i),v-j)/10-880
   const fade=clamp(min(x-originX,z+6600)/200,0,1)
   return mix(base,d,fade)
  }
  const edge=min(x-originX,originX+step*(columns-1)-x,z-originZ,originZ+step*(rows-1)-z)
  if(edge<=0)return base
  const u=(x-originX)/step,v=(z-originZ)/step,i=floor(u),j=floor(v),k=j*columns+i
  const d=mix(mix(data[k],data[k+1],u-i),mix(data[k+columns],data[k+columns+1],u-i),v-j)/10-880
  const elevation=mix(base,d,min(1,edge/220))
  if(!inHoneyDetail(x,z))return elevation
  const [l,r,t,b]=honeyDetailBounds
  const dBank=channelDistance(x,z,local),fade=clamp(min(x-l,r-x,z-t,b-z)/35,0,1)
  const channel=3.5*Math.exp(-((dBank/6.3)**2))+2.3*Math.exp(-((dBank/17)**2))
  return elevation-channel*fade
 }
}

export function accessTerrain(scene,height,near){
 const g=new T.PlaneGeometry(4000,6000,100,150).rotateX(-Math.PI/2)
 g.translate(-10000,0,-3400)
 const p=g.attributes.position
 for(let i=0;i<p.count;i++)p.setY(i,height(p.getX(i),p.getZ(i)))
 g.computeVertexNormals()
 const material=new T.MeshLambertMaterial({color:'#80935b'})
 material.onBeforeCompile=s=>{
  s.uniforms.westNear={value:near.position}
  s.uniforms.westNearActive={get value(){return near.visible?1:0}}
  s.vertexShader='varying vec2 accessXZ;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   accessXZ=position.xz;`)
  s.fragmentShader='varying vec2 accessXZ; uniform vec3 westNear; uniform float westNearActive;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
   if(westNearActive>.5 && all(lessThan(abs(accessXZ-westNear.xz),vec2(1594.))))discard;
   #include <opaque_fragment>`)
 }
 const mesh=new T.Mesh(g,material)
 scene.add(mesh)
 return mesh
}
export function westTerrain(scene,height,paint,near){
 const g=new T.PlaneGeometry(span,span,200,200).rotateX(-Math.PI/2)
 g.translate(westX,0,westZ)
 const position=g.attributes.position
 for(let i=0;i<position.count;i++)position.setY(i,height(position.getX(i),position.getZ(i)))
 g.computeVertexNormals()
 const m=new T.MeshLambertMaterial({map:paint(1536,westX,westZ,span)})
 m.onBeforeCompile=s=>{
  s.uniforms.westNear={value:near.position}
  s.uniforms.westNearActive={get value(){return near.visible?1:0}}
  s.fragmentShader='uniform vec3 westNear; uniform float westNearActive;\n'+s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
   vec2 westPosition=vec2(-10000.,1600.)+(vMapUv-.5)*vec2(4000.,-4000.);
   if(westNearActive>.5 && all(lessThan(abs(westPosition-westNear.xz),vec2(1594.)))) discard;
   if(westPosition.x> -10925. && westPosition.x< -10490. && westPosition.y>1620. && westPosition.y<2070.)discard;`)
 }
 const mesh=new T.Mesh(g,m)
 mesh.receiveShadow=true
 scene.add(mesh)
 return mesh
}

export function honeyBays(){
 const positions=[]
 for(const [x,z,yaw,n] of [[-10682,1640,.45,6],[-10670,1674,.1,4],[-10835,1831,.62,4],[-10827,1854,-.33,3]]){
  for(let i=0;i<n;i++)positions.push([x-i*3*Math.sin(yaw),z+i*3*Math.cos(yaw),yaw+Math.PI/2,0,'hillside'])
 }
 return positions
}
export function honeyGroundPaint(add,data){
 for(const line of data.parking)add(line.flat(),'#9b988c')
 for(const line of data.road)add(line.flat(),'#8f8c81',5.1)
 for(const [x,z,yaw] of honeyBays()){
  const dx=2.44*Math.sin(yaw),dz=2.44*Math.cos(yaw)
  for(const side of [-1,1]){
   const u=x+side*1.32*Math.cos(yaw),v=z-side*1.32*Math.sin(yaw)
   add([u-dx,v-dz,u+dx,v+dz],'#e9e5dc',.13)
  }
 }
 for(const line of data.trails)add(line.flat(),'#b29e7d',1.55)
 for(const line of data.steps)add(line.flat(),'#b8ac94',1.9)
 for(const [i,line] of data.rivers.entries()){
  add(line.flat(),'#706f5b',i?3.3:6)
  add(line.flat(),'#618788',i?1.8:4.15)
 }
}

// Match the outer edge to the triangles of the 20 m western terrain grid.
function edgeHeight(height,x,z){
 const u=floor(x/20)*20,v=floor(z/20)*20
 const a=(x-u)/20,b=(z-v)/20
 const p=height(u+20,v),q=height(u,v+20)
 return a+b<=1?height(u,v)*(1-a-b)+p*a+q*b:height(u+20,v+20)*(a+b-1)+p*(1-b)+q*(1-a)
}
export function honeyDetail(scene,height,paint){
 const [l,r,t,b]=honeyDetailBounds,x=(l+r)/2,z=(t+b)/2
 const g=new T.PlaneGeometry(r-l,b-t,(r-l)/honeyDetailStep,(b-t)/honeyDetailStep).rotateX(-Math.PI/2)
 g.translate(x,0,z)
 const p=g.attributes.position,uv=g.attributes.uv,mapSpan=480
 for(let i=0;i<p.count;i++){
  const u=p.getX(i),v=p.getZ(i),edge=min(u-l,r-u,v-t,b-v)
  const detail=height(u,v)+.056
  p.setY(i,edge<20?mix(edgeHeight(height,u,v),detail,T.MathUtils.smoothstep(edge,0,20)):detail)
  uv.setXY(i,.5+(p.getX(i)-x)/mapSpan,.5-(p.getZ(i)-z)/mapSpan)
 }
 g.computeVertexNormals()
 const m=new T.Mesh(g,new T.MeshLambertMaterial({map:paint(2048,x,z,mapSpan)}))
 m.receiveShadow=true
 scene.add(m)
 return m
}
