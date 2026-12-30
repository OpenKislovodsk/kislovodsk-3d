import * as T from './three.module.min.js'
import {yardModels} from './yard-assets.js?v=3'

export const ikarusModel=yardModels.find(([id])=>id==='Ikarus-280')
export const ikarusLabel='Икарус-280 · исторический маршрут № 1'
export const ikarusView=[935,-5145,68,.9,.43]
export const ikarusKey='historic-ikarus'

// Modern road alignment for a reconstruction of the remembered route.
// Each pair names a surveyed street junction, not a straight shortcut.
const legs=[
 [[958,-5168],[905,-5131]],[[905,-5131],[797,-4935]],
 [[797,-4935],[682,-4411]],[[682,-4411],[-327,-770]],
 [[-327,-770],[-389,-533]],[[-389,-533],[-406,-418]],
 [[-406,-418],[-420,-330]],[[-420,-330],[-306,128]],
 [[-306,128],[-268,757]],[[-268,757],[-372,1294]],
 [[-372,1294],[-455,1267]],[[-455,1267],[-434,1180]],
 [[-434,1180],[-337,1207]],[[-337,1207],[-268,757]],
 [[-268,757],[-306,128]],[[-306,128],[-420,-330]],
 [[-420,-330],[-406,-418]],[[-406,-418],[-389,-533]],
 [[-389,-533],[-327,-770]],[[-327,-770],[682,-4411]],
 [[682,-4411],[865,-5034]],[[865,-5034],[1029,-5198]],[[1029,-5198],[1175,-5242]]
]
const close=(a,x,z)=>Math.hypot(a[0]-x,a[1]-z)<.12
function findLeg(routes,start,end){
 for(const r of routes){
  if(r.footOnly)continue
  const a=r.segments.map(g=>[g.x,g.z]),g=r.segments.at(-1),d=g.end-g.start
  a.push([g.x+g.dx*d,g.z+g.dz*d])
  const first=a.findIndex(([x,z])=>close(start,x,z)),last=a.findIndex(([x,z])=>close(end,x,z))
  if(first<0||last<0||first===last||r.one&&first>last)continue
  const reverse=first>last
  const edges=r.segments.slice(Math.min(first,last),Math.max(first,last))
  return {r,reverse,edges:reverse?edges.reverse():edges}
 }
}

export function ikarusRoute(routes){
 const segments=[],controls=[[],[]],serviceStops=[]
 let len=0,pobedaStart,pobedaEnd
 for(const [i,[from,to]] of legs.entries()){
  const leg=findLeg(routes,from,to)
  if(!leg)return
  const {r,reverse,edges}=leg
  const lane=r.one&&r.road?r.road.w*(.5-.5/r.road.lanes):Math.max(1.58,(r.road?.w||6.4)/(2*(r.road?.lanes||2)))
  if(i===2)pobedaStart=len
  if(i===4)pobedaEnd=len
  const origin=reverse?r.len-edges[0].end:edges[0].start
  const range=edges.reduce((sum,g)=>sum+g.end-g.start,0)
  for(const source of r.controls[+reverse]){
   const local=source.s-origin
   if(local<=.02||local>range+.02||source.connector)continue
   const stop={...source,s:len+local,approach:source,connector:true}
   if(Math.abs(local-range)<.02&&i+1<legs.length){
    const next=findLeg(routes,...legs[i+1])
    if(next){
     const g=next.edges[0],sign=next.reverse?-1:1
     stop.left=sign*(source.dx*g.dz-source.dz*g.dx)<-.31
    }
   }
   controls[0].push(stop)
  }
  if(i===9)serviceStops.push(len+range-57)
  for(const g of edges){
   const d=g.end-g.start
   segments.push(reverse?{x:g.x+d*g.dx,z:g.z+d*g.dz,dx:-g.dx,dz:-g.dz,start:len,end:len+d,lane,street:r.name}
    :{...g,start:len,end:len+d,lane,street:r.name})
   len+=d
  }
 }
 // Finish on the terminal feeder, clear of the junction at each end.
 const end=len-43,entry=23
 const route={name:ikarusLabel,segments,len,controls,footOnly:true,serviceStops,entry,end,pobedaStart,pobedaEnd}
 for(const stop of controls[0])stop.junction.entries.push(stop)
 return route
}

export function ikarusTrip(route,onPobeda=false){
 return {key:ikarusKey,onPobeda,seed:route.seed,reverse:false,lane:0,end:route.end,len:route.len,
  offset:route.entry,speed:8.3,rank:1,rankModel:.46,length:ikarusModel[1],model:ikarusModel,
  bus:true,jam:0,color:'#d9aa36',destination:true,tour:route}
}

export function ikarusStopSign(art,height){
 const x=862.7,z=-5238.5
 art.level('public',330)
 art.identify(ikarusLabel)
 const f=art.place(x,height(x,z),z,.65)
 const frame='#363931',cream='#fff1ce'
 f.cyl(0,1.26,0,.07,2.52,frame)
 f.box(0,2.22,0,1.7,.56,.08,frame)
 f.sign(0,2.33,.048,1.61,.28,'№ 1 · Икарус-280',frame,cream,true)
 f.sign(0,2.08,.048,1.61,.22,'Автовокзал — ул. Гагарина',frame,cream,true)
 art.identify(null)
}

export function ikarusDisplay(group){
 const board=document.createElement('canvas')
 board.width=512;board.height=128
 const c=board.getContext('2d')
 c.fillStyle='#f6edd0';c.fillRect(0,0,512,128)
 c.fillStyle='#182323';c.fillRect(0,0,100,128)
 c.font='bold 88px sans-serif';c.textAlign='center';c.fillStyle='#fff4d9'
 c.fillText('1',50,96)
 c.font='bold 40px sans-serif';c.fillStyle='#182323'
 c.fillText('АВТОВОКЗАЛ',304,52,382)
 c.font='bold 36px sans-serif'
 c.fillText('УЛ. ГАГАРИНА',304,103,382)
 const texture=new T.CanvasTexture(board)
 texture.colorSpace=T.SRGBColorSpace
 const sign=new T.Mesh(new T.PlaneGeometry(1.32,.33),new T.MeshBasicMaterial({map:texture}))
 sign.name=ikarusLabel
 sign.visible=false
 group.add(sign)
 const axis=new T.Vector3()
 return {
  hide(){sign.visible=false},
  draw(x,y,z,yaw,slope,eye,alpha,roll=0){
   if(alpha<.8||(x-eye.x)**2+(z-eye.z)**2>125**2)return
   sign.rotation.set(-slope,yaw,roll,'YXZ')
   sign.position.copy(axis.set(-.14,2.64,8.36).applyEuler(sign.rotation)).add(axis.set(x,y,z))
   sign.visible=true
  }
 }
}


// Keep the texture-free donor's glazing, mouldings and markings intact.
export function paintIkarus(geometry){
 const c=geometry.attributes.color.array
 for(let i=0;i<c.length;i+=4){
  if(c[i]!==216||c[i+1]!==93||c[i+2]!==3)continue
  c[i]=224;c[i+1]=145;c[i+2]=7
 }
}

export function bindIkarusWheels(geometry){
 const [,length]=ikarusModel
 const {position,color}=geometry.attributes
 const index=geometry.index.array
 const stations=[-5.83,.372,5.843]
 const paint=new Set(['3,3,3','11,12,13','52,56,62','101,107,114','149,154,161'])
 const pivots=stations.map(z=>[.49/length,z/length,1/.49])
 const bind=new Int8Array(position.count).fill(-1)
 for(let i=0;i<position.count;i++){
  const x=position.getX(i)*length,y=position.getY(i)*length,z=position.getZ(i)*length
  if(Math.abs(x)<.79||y>1.035||!paint.has(color.array.subarray(4*i,4*i+3).join(',')))continue
  bind[i]=stations.findIndex(a=>Math.hypot(y-.49,z-a)<.57)
 }
 const attribute=new T.Float32BufferAttribute(new Float32Array(position.count*3),3)
 for(let i=0;i<index.length;i+=3){
  const a=index[i],b=index[i+1],c=index[i+2],axle=bind[a]
  if(axle<0||bind[b]!==axle||bind[c]!==axle)continue
  for(const v of [a,b,c])attribute.setXYZ(v,...pivots[axle])
 }
 geometry.setAttribute('wheelPivot',attribute)
 return pivots
}

export function articulateIkarus(material){
 const compile=material.onBeforeCompile,key=material.customProgramCacheKey()
 material.onBeforeCompile=shader=>{
  compile.call(material,shader)
  const bend=`
   float angle = rearAngle * (1.0 - smoothstep(-0.126, -0.061, position.z));
   mat2 joint = mat2(cos(angle), -sin(angle), sin(angle), cos(angle));
  `
  shader.vertexShader='attribute float rearAngle;\n'+shader.vertexShader
   .replace('#include <defaultnormal_vertex>',bend+'objectNormal.xz = joint * objectNormal.xz;\n#include <defaultnormal_vertex>')
   .replace('#include <project_vertex>','transformed.xz = vec2(0.0, -0.094) + joint * (transformed.xz - vec2(0.0, -0.094));\n#include <project_vertex>')
 }
 material.customProgramCacheKey=()=>key+'-ikarus-joint'
}
