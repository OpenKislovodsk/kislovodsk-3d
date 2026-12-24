// Rebuild the three production cars from their manufacturers' specifications.
// H6: https://www.gwm-motor.de/haval-h6
// Emgrand: https://global.geely.com/models/emgrand
// Tiggo 8 Pro: https://www.chery.ru/chery/about/news/483/
import {writeFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
import * as T from '../docs/three.module.min.js'
import {encode} from './vehicle-glb.mjs'
export {encode} from './vehicle-glb.mjs'

const cars=[
 {id:'Haval-H6',kind:'haval',length:4.703,width:1.886,height:1.730,base:2.738,
  front:1.422,radius:.354,tire:.225,paint:0x797f83,trim:0xd8dde2,
  belt:[.99,1.12,1.184,1.15,1.137,1.099,.98],
  widths:[.83,.96,1,.975,.995,.962,.85],
  roof:[[-.927,.79,1.109],[-.815,.786,1.525],[-.65,.789,1.683],[-.39,.782,1.730],[-.13,.771,1.720],[.16,.748,1.655],[.26,.745,1.579],[.53,.818,1.148]],
  frontLight:[[.57,.966],[.73,1.026],[.919,1.045],[.916,.984],[.852,.944],[.68,.934]],
  rearLight:[[.47,1.043],[.71,1.103],[.928,1.106],[.903,1.01],[.747,.987],[.49,1.005]],
  grille:[.717,.487,.974,.72],rails:true,spokes:5},
 {id:'Geely-Emgrand',kind:'geely',length:4.638,width:1.822,height:1.46,base:2.65,
  front:1.368,radius:.323,tire:.205,paint:0x9ca6b0,trim:0xd1dade,
  belt:[.883,.943,.956,.957,.936,.852,.790],
  widths:[.842,.962,.987,1,.985,.915,.839],
  roof:[[-.702,.805,.970],[-.48,.78,1.184],[-.338,.762,1.375],[-.173,.755,1.445],[.026,.741,1.46],[.224,.731,1.386],[.307,.734,1.296],[.601,.818,.965]],
  frontLight:[[.543,.762],[.728,.843],[.918,.836],[.916,.790],[.761,.755],[.591,.742]],
  rearLight:[[.155,.873],[.597,.922],[.911,.957],[.913,.860],[.658,.841],[.155,.839]],
  grille:[.553,.551,.794,.72],spokes:8},
 {id:'Chery-Tiggo-8-Pro',kind:'chery',length:4.722,width:1.86,height:1.745,base:2.71,
  front:1.414,radius:.358,tire:.235,paint:0x406675,trim:0xc3ced4,
  belt:[.972,1.076,1.151,1.161,1.143,1.058,1.015],
  widths:[.86,.97,.996,.983,1,.961,.857],
  roof:[[-.943,.796,1.115],[-.852,.795,1.522],[-.709,.778,1.678],[-.455,.768,1.729],[-.175,.763,1.745],[.087,.761,1.695],[.267,.76,1.596],[.527,.82,1.157]],
  frontLight:[[.52,.976],[.686,1.026],[.93,1.061],[.904,1.000],[.778,.975],[.583,.951]],
  rearLight:[[.47,.993],[.680,1.108],[.926,1.131],[.916,1.007],[.742,.978],[.547,.962]],
  grille:[.731,.462,1.022,.65],rails:true,spokes:10}
]

const dark=0x1f252d,glazing=0x354b60,lens=0x141d26,tire=0x171b20
const silver=0xbac6cf,white=0xe1edf3,red=0xd6273a,deepRed=0x7f2030
const clamp=T.MathUtils.clamp,lerp=T.MathUtils.lerp
const seq=(n)=>Array.from({length:n+1},(_,i)=>i/n)
const across=seq(18).map(i=>2*i-1)
const unitX=new T.Vector3(1,0,0)
const cube=new T.BoxGeometry(1,1,1)
const tireProfile=[[.74,-.5],[.88,-.5],[.97,-.38],[1,-.25],[1,.25],[.97,.38],[.88,.5],[.74,.5]]
const tyreShape=new T.LatheGeometry(tireProfile.map(([x,y])=>new T.Vector2(x,y)),32).rotateZ(Math.PI/2)
const rimShape=new T.CylinderGeometry(1,1,1,32).rotateZ(Math.PI/2)
const mirrorShape=new T.SphereGeometry(.5,16,10)

function interpolate(xs,ys,x){
 const j=xs.findIndex(k=>k>=x)
 if(j<=0)return ys[j===0?0:ys.length-1]
 const span=xs[j]-xs[j-1],t=(x-xs[j-1])/span
 const i=j-1,k=Math.max(0,i-1),m=Math.min(xs.length-1,j+1)
 const start=(ys[j]-ys[k])*span/(xs[j]-xs[k]),end=(ys[m]-ys[i])*span/(xs[m]-xs[i])
 return clamp(lerp(ys[i],ys[j],t*t*(3-2*t))+start*t*(1-t)**2-end*t*t*(1-t),
  Math.min(ys[i],ys[j]),Math.max(ys[i],ys[j]))
}

function build(m){
 const points=[],colors=[],indices=[],color=new T.Color(),v=new T.Vector3()
 const half=m.length/2,hw=m.width/2,axles=[m.front-m.base,m.front],suv=m.rails
 const arch=m.radius+.042,sill=suv?.265:.218,stations=[-1,-.84,-.58,0,.58,.835,1]
 const shade=(hex,factor)=>new T.Color(hex).multiplyScalar(factor).getHex()
 const paintDark=shade(m.paint,.72),paintShut=shade(m.paint,.46)
 function vertex(p,hex){
  points.push(...p.map(n=>n/m.length))
  color.setHex(hex);colors.push(Math.round(color.r*255),Math.round(color.g*255),Math.round(color.b*255),255)
  return points.length/3-1
 }
 function triangle(a,b,c,aim){
  const p=3*a,q=3*b,r=3*c
  const x=points[q]-points[p],y=points[q+1]-points[p+1],z=points[q+2]-points[p+2]
  const u=points[r]-points[p],v=points[r+1]-points[p+1],w=points[r+2]-points[p+2]
  const dot=(y*w-z*v)*aim[0]+(z*u-x*w)*aim[1]+(x*v-y*u)*aim[2]
  if(Math.abs(dot)>1e-13)indices.push(a,...(dot>0?[b,c]:[c,b]))
 }
 function patch(rows,hex,aim){
  const ids=rows.map(row=>row.map(p=>vertex(p,hex)))
  for(let i=1;i<ids.length;i++)for(let j=1;j<ids[i].length;j++){
   const a=ids[i-1][j-1],b=ids[i-1][j],c=ids[i][j-1],d=ids[i][j]
   triangle(a,b,d,aim);triangle(a,d,c,aim)
  }
 }
 function part(shape,center,size,hex,orientation){
  const begin=points.length/3,p=shape.attributes.position
  for(let i=0;i<p.count;i++){
   v.fromBufferAttribute(p,i).multiply(new T.Vector3(...size))
   if(orientation)v.applyQuaternion(orientation)
   vertex(v.toArray().map((x,j)=>x+center[j]),hex)
  }
  for(const i of shape.index.array)indices.push(begin+i)
 }
 function rod(a,b,thickness,hex){
  const start=new T.Vector3(...a),stop=new T.Vector3(...b),delta=stop.clone().sub(start)
  if(delta.lengthSq()<1e-10)return
  part(cube,start.add(stop).multiplyScalar(.5).toArray(),[delta.length(),thickness,thickness],hex,
   new T.Quaternion().setFromUnitVectors(unitX,delta.normalize()))
 }
 const surfaceZ=(z,x)=>z-Math.sign(z)*.255*Math.abs(z/half)**6*(x/hw)**2
 const belt=z=>interpolate(stations,m.belt,z/half)
 const width=z=>hw*interpolate(stations,m.widths,z/half)
 const shoulder=z=>width(z)*.927
 function opening(z){
  const near=Math.min(...axles.map(a=>Math.abs(z-a)))
  return near>arch?sill:Math.max(sill,m.radius+Math.sqrt(arch**2-near**2))
 }
 function sideAt(z){
  const w=width(z),y=belt(z),b=opening(z),t=y-b
  return [[.905*w,b],[.984*w,b+.14*t],[w,b+.39*t],
   [.988*w,b+.70*t],[.967*w,b+.875*t],[shoulder(z),y]]
 }
 const zs=seq(112).map(t=>lerp(-half,half,t))
 for(const a of axles){
  // Uniform polar spacing keeps the outer arch round near the skirt.
  const angle=Math.asin((m.radius-sill)/arch)
  zs.push(...seq(40).map(t=>a+arch*Math.cos(lerp(-angle,Math.PI+angle,t))))
 }
 zs.sort((a,b)=>a-b)
 const hoodY=(z,u)=>belt(z)+.053*(1-u*u)
 patch(zs.map(z=>across.map(u=>[u*shoulder(z),hoodY(z,u),surfaceZ(z,u*shoulder(z))])),m.paint,[0,1,0])
 for(const sign of [-1,1]){
  const aim=[sign,0,0],side=(z,x,y)=>[sign*x,y,surfaceZ(z,x)]
  patch(zs.map(z=>sideAt(z).map(([x,y])=>side(z,x,y))),m.paint,aim)
  patch(zs.map(z=>{
   const b=opening(z),w=width(z)
   return [side(z,w*.899,b-.019),side(z,w*.941,b+.016),side(z,w*.939,b+.039)]
  }),suv?dark:paintDark,aim)
  // Inner fenders continue the rail into the wheel wells.
  patch(zs.map(z=>[[sign*width(z)*.60,opening(z)-.015,z],[sign*width(z)*.898,opening(z)-.015,surfaceZ(z,width(z)*.898)]]),dark,[0,-1,0])
  function sidePoint(z,y,offset=0){
   const row=sideAt(z),j=row.findIndex(p=>p[1]>=y)
   const x=(j>0?lerp(row[j-1][0],row[j][0],(y-row[j-1][1])/(row[j][1]-row[j-1][1])):row[Math.max(0,j)][0])
   return [sign*(x+offset),y,surfaceZ(z,x)]
  }
  for(const [z,slope,lower] of [[-1.34,.41,.49],[-.245,-.047,.37],[.72,.24,.38]]){
   const line=seq(16).map(t=>{
    const zz=z+slope*t,y=lerp(belt(zz)-.016,lower,t)
    return sidePoint(zz,Math.max(y,opening(zz)+.026),.0045)
   })
   for(let i=1;i<line.length;i++)rod(line[i-1],line[i],.012,paintShut)
  }
  for(const z of [-.875,.13]){
   const y=belt(z)-.125
   rod(sidePoint(z-.092,y,.010),sidePoint(z+.092,y,.010),.024,m.kind==='geely'?m.trim:paintDark)
   rod(sidePoint(z-.058,y-.012,.006),sidePoint(z+.067,y-.012,.006),.014,paintShut)
  }
  const creases=seq(50).map(t=>{
   const z=lerp(-1.93,1.92,t)
   return sidePoint(z,belt(z)-.072-.046*t,.0025)
  })
  for(let i=1;i<creases.length;i++)rod(creases[i-1],creases[i],.008,paintDark)
  const mirrorZ=half*m.roof.at(-1)[0]-.15,mirrorY=belt(mirrorZ)+.058,mirrorX=hw-.076
  rod([sign*(shoulder(mirrorZ)*.92),mirrorY-.048,mirrorZ],
   [sign*mirrorX,mirrorY,mirrorZ-.035],.049,dark)
  part(mirrorShape,[sign*mirrorX,mirrorY+.019,mirrorZ-.033],[.152,.115,.215],m.paint)
  part(mirrorShape,[sign*mirrorX,mirrorY+.019,mirrorZ-.116],[.133,.09,.060],glazing)
  for(const z of axles){
   const x=sign*(hw-m.tire*.55-.047),r=m.radius,face=x+sign*m.tire*.51
   part(tyreShape,[x,r,z],[m.tire,r,r],tire)
   part(rimShape,[face,r,z],[.020,.748*r,.748*r],dark)
   part(rimShape,[face+sign*.010,r,z],[.014,.655*r,.655*r],0x525b67)
   for(let n=0;n<m.spokes;n++){
    const angle=2*Math.PI*n/m.spokes
    const tip=(rr,dd,dx)=>[face+sign*dx,r+rr*r*Math.sin(angle+dd),z+rr*r*Math.cos(angle+dd)]
    rod(tip(.195,0,.025),tip(.713,.18,.027),.035,silver)
    if(m.spokes===5)rod(tip(.32,.105,.025),tip(.707,-.07,.028),.024,silver)
   }
   part(rimShape,[face+sign*.030,r,z],[.024,r*.192,r*.192],0xa7b0b6)
  }
 }
 // The separate painted roof, dark pillars and four glazing panels meet at
 // common edges so no opaque shell overlaps or holes appear at walk height.
 const seats=m.roof.map(([z,w,y])=>[z*half,w*hw,y])
 const [back,front]=[seats[0],seats.at(-1)]
 const top=(p,u)=>[p[1]*u,p[2]-.036*u*u,p[0]-.035*u*u]
 const base=(p,u)=>[u*p[1],hoodY(p[0],u*p[1]/shoulder(p[0]))+.002,surfaceZ(p[0],u*p[1])]
 const roofSections=seats.slice(2,-2)
 const rearRoof=roofSections[0],frontRoof=roofSections.at(-1)
 patch(roofSections.map(p=>across.map(u=>top(p,u))),m.paint,[0,1,0])
 const glazingRows=(p,q,from,to)=>seq(8).map(f=>across.map(u=>{
  const t=lerp(from,to,f)
  const a=base(p,u),b=top(q,u)
  return a.map((x,j)=>lerp(x,b[j],t)+(j===2?.045*Math.sin(Math.PI*t)*Math.sign(p[0]) : 0))
 }))
 for(const [p,q,e] of [[back,rearRoof,-1],[front,frontRoof,1]]){
  patch(glazingRows(p,q,0,.095),dark,[0,.5,e])
  patch(glazingRows(p,q,.095,.92),glazing,[0,.5,e])
  patch(glazingRows(p,q,.92,1),dark,[0,.5,e])
 }
 // Side outline follows the roof and windshield perimeter on both ends.
 const profile=[...glazingRows(back,rearRoof,0,1).map(r=>r.at(-1)),
  ...roofSections.slice(1,-1).map(p=>top(p,1)),
  ...glazingRows(front,frontRoof,0,1).reverse().map(r=>r.at(-1))]
 for(const sign of [-1,1]){
  const foot=([x,,z])=>[Math.min(shoulder(z)*.979,x+(suv?.043:.052)*Math.min(1,Math.abs(z-back[0]),Math.abs(z-front[0]))),hoodY(z,x/shoulder(z))+.004,z]
  const row=(points,from,to)=>points.map(p=>{
   const b=foot(p)
   return [from,to].map(t=>b.map((n,j)=>lerp(n,p[j],t)*(j===0?sign:1)))
  })
  patch(row(profile,0,.08),m.trim,[sign,0,0])
  patch(row(profile,.08,.94),glazing,[sign,0,0])
  patch(row(profile,.94,1),dark,[sign,0,0])
  const pillars=[profile[2],top(roofSections[1],1),top(frontRoof,1),profile.at(-3)]
  for(let i=0;i<pillars.length;i++){
   const p=pillars[i],b=foot(p)
   rod([sign*(b[0]+.004),b[1],b[2]],[sign*(p[0]+.004),p[1],p[2]],i===1?.065:.035,dark)
  }
  if(suv){
   const x=sign*.535
   const legs=[rearRoof,frontRoof].map(p=>{
    const [,y,z]=top(p,x/p[1])
    part(cube,[x,y+.016,z],[.056,.038,.108],dark)
    return [x,y+.047,z]
   })
   rod(...legs,.038,0x525b63)
  }
 }

 for(const end of [-1,1]){
  const z=end*half,side=sideAt(z)
  patch([[side[0][0]*.90,side[0][1]-.037],...side].map(([w,y],i)=>across.map(u=>{
   const x=u*w
   return [x,y+(i===side.length?.053*(1-u*u):0),surfaceZ(z,x)]
  })),m.paint,[0,0,end])
 }
 // All trim follows the actual curved ends (including lights wrapped onto
 // the wheel-side fenders). Sampling the finished shell keeps it flush.
 const shellIndices=indices.slice()
 function skin(x,y,end,inset=.007){
  let best=-Infinity
  const xx=x/m.length,yy=y/m.length
  for(let i=0;i<shellIndices.length;i+=3){
   const a=3*shellIndices[i],b=3*shellIndices[i+1],c=3*shellIndices[i+2]
   const az=points[a+2],bz=points[b+2],cz=points[c+2]
   if(Math.max(end*az,end*bz,end*cz)<Math.max(best,.32))continue
   const ax=points[a],ay=points[a+1],bx=points[b]-ax,by=points[b+1]-ay
   const cx=points[c]-ax,cy=points[c+1]-ay,det=bx*cy-by*cx
   if(Math.abs(det)<1e-12)continue
   const u=((xx-ax)*cy-(yy-ay)*cx)/det,v=(bx*(yy-ay)-by*(xx-ax))/det
   if(u>=-1e-6&&v>=-1e-6&&u+v<=1.000001)best=Math.max(best,end*(az+u*(bz-az)+v*(cz-az)))
  }
  return Number.isFinite(best)?[x,y,end*(best*m.length+inset)]:null
 }
 function trimPolygon(outline,end,hex,inset=.007){
  const polygon=outline.map(([u,y])=>new T.Vector2(u*hw,y))
  for(const order of T.ShapeUtils.triangulateShape(polygon,[])){
   const [a,b,c]=order.map(i=>polygon[i]),n=Math.max(2,Math.ceil(Math.max(a.distanceTo(b),b.distanceTo(c),c.distanceTo(a))/.070))
   const ids=[]
   for(let i=0;i<=n;i++){
    const row=[]
    for(let j=0;j<=n-i;j++){
     const point=skin(a.x+(b.x-a.x)*i/n+(c.x-a.x)*j/n,a.y+(b.y-a.y)*i/n+(c.y-a.y)*j/n,end,inset)
     row.push(point?vertex(point,hex):undefined)
    }
    ids.push(row)
   }
   for(let i=0;i<n;i++)for(let j=0;j<n-i;j++){
    const a=ids[i][j],b=ids[i+1][j],c=ids[i][j+1],d=ids[i+1][j+1]
    if(a!==undefined&&b!==undefined&&c!==undefined)triangle(a,b,c,[0,0,end])
    if(b!==undefined&&c!==undefined&&d!==undefined)triangle(b,d,c,[0,0,end])
   }
  }
 }
 function strip(a,b,thickness,end,hex,inset=.010){
  const dx=(b[0]-a[0])*hw,dy=b[1]-a[1],scale=thickness/Math.hypot(dx,dy)*.5
  const x=dy*scale/hw,y=-dx*scale
  trimPolygon([[a[0]+x,a[1]+y],[b[0]+x,b[1]+y],[b[0]-x,b[1]-y],[a[0]-x,a[1]-y]],end,hex,inset)
 }
 const [gw,low,high,narrow]=m.grille
 const mouth=[[-gw*narrow,low],[gw*narrow,low],[gw,high-.04],[gw*.90,high],[-gw*.90,high],[-gw,high-.04]]
 trimPolygon(mouth,1,dark,.008)
 for(let i=0;i<mouth.length;i++)strip(mouth[i],mouth[(i+1)%mouth.length],m.kind==='geely'?.024:.018,1,m.trim,.016)
 if(m.kind==='geely'){
  // Fourth-generation Emgrand's bright vertical cascade grille.
  for(let i=-8;i<=8;i++){
   const u=i*.053,base=low+.024+Math.abs(u)*.039
   strip([u*.885,base],[u,high-.024],.011,1,0xacb9c1,.019)
  }
 }else{
  // H6 uses chrome bars. The Tiggo has separate polished diamonds.
  for(let j=0;j<8;j++){
   const y=lerp(low+.032,high-.049,j/7),reach=lerp(gw*narrow,gw,(y-low)/(high-low))-.024
   if(m.kind==='haval'){
    for(let i=-6;i<6;i++)strip([i*reach/6,y],[((i+1)*reach)/6-.008,y],.014,1,j%2?0x9eaab3:silver,.018)
   }else{
    for(let i=-8;i<=8;i++){
     const u=(i+(j%2)*.5)*.074
     if(Math.abs(u)>reach-.02)continue
     trimPolygon([[u-.029,y],[u,y-.011],[u+.029,y],[u,y+.017]],1,j%2?silver:0xa3aeb6,.019)
    }
   }
  }
 }
 trimPolygon([[-.52,.317],[.52,.317],[.57,low-.068],[-.57,low-.068]],1,dark,.010)
 trimPolygon([[-.57,.284],[.57,.284],[.638,.318],[-.638,.318]],1,suv?m.trim:paintDark,.013)
 trimPolygon([[-.56,.308],[.56,.308],[.632,.344],[-.632,.344]],-1,dark,.010)
 if(m.kind==='geely')strip([-.55,.866],[.55,.866],.025,-1,deepRed,.013)
 for(const sign of [-1,1]){
  const mirror=outline=>outline.map(([x,y])=>[x*sign,y])
  const shape=m.frontLight,edge=shape.slice(0,3).map(([u,y])=>[sign*u,y-.014])
  trimPolygon(mirror(shape),1,lens,.012)
  for(let i=1;i<edge.length;i++)strip(edge[i-1],edge[i],.022,1,white,.027)
  for(let i=0;i<3;i++){
   const x=sign*(shape[0][0]+.08+.056*i),y=shape[0][1]+.012+.021*i
   strip([x-.015,y],[x+.015,y+.006],.021,1,0xa3bfcf,.019)
  }
  trimPolygon(mirror([[.665,.42],[.843,.434],[.925,.644],[.77,.674]]),1,dark,.012)
  if(m.kind==='haval'){
   strip([sign*.839,.670],[sign*.797,.520],.024,1,white,.018)
   strip([sign*.797,.520],[sign*.737,.487],.024,1,white,.018)
  }else strip([sign*.765,.511],[sign*.846,.53],.023,1,white,.018)
  const tail=m.rearLight
  trimPolygon(mirror(tail),-1,deepRed,.014)
  for(let i=0;i<tail.length/2-1;i++)strip([sign*tail[i][0],tail[i][1]-.013],
   [sign*tail[i+1][0],tail[i+1][1]-.013],.024,-1,red,.019)
  strip([sign*.754,.425],[sign*.868,.454],.024,-1,red,.013)
  if(suv)strip([sign*.629,.319],[sign*.753,.335],.032,-1,m.trim,.016)
 }
 for(const end of [-1,1]){
  const y=end>0?(m.kind==='geely'?.610:.63):.729
  trimPolygon([[-.302,y-.068],[.302,y-.068],[.313,y+.068],[-.313,y+.068]],end,dark,.013)
 }
 // Manufacturer badges are shallow inset surrounds, integrated in the grille.
 const badgeY=high-.045
 trimPolygon([[-.09,badgeY-.028],[.09,badgeY-.028],[.104,badgeY+.032],[-.104,badgeY+.032]],1,silver,.022)
 trimPolygon([[-.077,badgeY-.017],[.077,badgeY-.017],[.083,badgeY+.023],[-.083,badgeY+.023]],1,
  m.kind==='geely'?0x375476:dark,.027)
 if(m.kind==='chery'){
  for(const end of [-1,1])strip([end*.049,badgeY-.012],[0,badgeY+.018],.012,1,silver,.031)
  strip([-.049,badgeY-.012],[.049,badgeY-.012],.010,1,silver,.030)
 }
 for(let i=-2;i<=2&&m.kind==='haval';i++)strip([.027*i,badgeY-.007],[.027*i,badgeY+.015],.013,1,white,.032)
 // Keep the nominal bumper length even when layered trim sits ahead of
 // the body shell. Only remap the overhangs, outside either wheel.
 let lateralExtent=0,rear=-.5,frontExtent=.5
 for(let i=0;i<points.length;i+=3){
  lateralExtent=Math.max(lateralExtent,Math.abs(points[i]));rear=Math.min(rear,points[i+2]);frontExtent=Math.max(frontExtent,points[i+2])
 }
 const bumperStart=.43,lateralScale=hw/(m.length*lateralExtent)
 for(let i=0;i<points.length;i+=3){
  points[i]*=lateralScale
  const z=points[i+2]
  if(z<-bumperStart)points[i+2]=-bumperStart+(z+bumperStart)*(-.5+bumperStart)/(rear+bumperStart)
  if(z>bumperStart)points[i+2]=bumperStart+(z-bumperStart)*(.5-bumperStart)/(frontExtent-bumperStart)
 }
 if(points.length/3>=65536)throw Error('Too many vertices for '+m.id)
 return encode({p:new Float32Array(points),c:new Uint8Array(colors),faces:new Uint16Array(indices)})
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 for(const car of cars){
  const data=build(car)
  writeFileSync(new URL('../docs/cars/yard/'+car.id+'.glb',import.meta.url),data)
  console.log(car.id,data.byteLength+' bytes')
 }
}
