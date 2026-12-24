// Run with node tools/build-chinese-cars.mjs. The output uses the map's
// indexed, vertex-colour GLB layout. dimensions and stations are in metres.
import {writeFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
import * as T from '../docs/three.module.min.js'

const cars=[
 {
  id:'Haval-H6',length:4.703,width:1.886,height:1.73,base:2.738,front:1.4,r:.37,
  paint:0x897f70,roofRail:true,grille:'haval',stem:true,tail:'split',
  shell:[[-1,.86,.99,.61],[-.82,.99,1.11,.93],[-.57,1,1.21,.96],[-.12,1,1.2,.96],[.31,1,1.17,.96],[.66,.99,1.13,.95],[.88,.95,1.06,.9],[1,.83,.95,.62]],
  greenhouse:[[-.91,.73,1.19],[-.76,.84,1.53],[-.58,.86,1.71],[-.17,.86,1.73],[.15,.85,1.69],[.36,.82,1.57],[.61,.82,1.15]]
 },
 {
  id:'Chery-Tiggo-8-Pro',length:4.722,width:1.86,height:1.745,base:2.71,front:1.34,r:.36,
  paint:0x406877,roofRail:true,grille:'chery',tail:'bar',
  shell:[[-1,.87,1.02,.62],[-.89,.96,1.15,.89],[-.62,1,1.22,.98],[-.17,.98,1.2,.95],[.28,.99,1.21,.97],[.6,1,1.18,.97],[.86,.95,1.1,.92],[1,.83,.97,.64]],
  greenhouse:[[-.92,.8,1.19],[-.81,.86,1.57],[-.67,.87,1.715],[-.18,.87,1.745],[.1,.86,1.72],[.37,.84,1.6],[.6,.82,1.18]]
 },
 {
  id:'Geely-Emgrand',length:4.638,width:1.822,height:1.46,base:2.65,front:1.32,r:.325,
  paint:0xa5acb1,grille:'geely',tail:'bar',
  shell:[[-1,.85,.85,.63],[-.88,.96,.96,.84],[-.7,.98,.99,.92],[-.28,1,1.0,.97],[.24,1,.99,.96],[.64,.98,.96,.94],[.86,.95,.88,.84],[1,.82,.8,.59]],
  greenhouse:[[-.78,.8,.96],[-.58,.81,1.08],[-.40,.85,1.34],[-.17,.85,1.46],[.11,.84,1.447],[.29,.81,1.35],[.56,.8,.97]]
 },
 {
  id:'GMC_SIERRA_2020_c276c8a322',fleet:true,length:5.35,width:2.06,height:1.92,base:3.22,front:1.73,r:.39,
  paint:0x4e687d,grille:'sierra',tail:'split',pickup:true,
  shell:[[-1,.93,1.24,.91],[-.90,.98,1.29,.92],[-.67,1,1.31,.95],[-.35,1,1.34,.95],
   [-.14,1,1.36,.96],[.25,1,1.37,.96],[.6,1,1.35,.95],[.88,.99,1.31,.92],[1,.91,1.22,.89]],
  greenhouse:[[-.31,.83,1.35],[-.28,.84,1.84],[-.16,.89,1.91],[.12,.89,1.92],
   [.25,.87,1.90],[.33,.84,1.84],[.49,.83,1.36]]
 },
 {
  id:'Ford_BRONCO_2021_858c4407ac',fleet:true,length:4.81,width:2.02,height:1.96,base:2.95,front:1.43,r:.41,
  paint:0x657078,grille:'bronco',tail:'split',spare:true,
  shell:[[-1,.93,1.21,.83],[-.88,.96,1.26,.88],[-.63,1,1.27,.91],[-.37,.97,1.28,.93],
   [.23,.97,1.27,.93],[.61,1,1.25,.91],[.88,.98,1.24,.88],[1,.93,1.18,.84]],
  greenhouse:[[-.89,.82,1.24],[-.85,.87,1.84],[-.65,.89,1.95],[-.16,.89,1.96],
   [.19,.89,1.96],[.29,.87,1.90],[.50,.83,1.25]]
 }
]

const rubber=0x191b20,black=0x252a30,glass=0x273d49,chrome=0xc8cdd0,red=0xc71928,white=0xdce7e8
const boxShape=new T.BoxGeometry()
const tireProfile=[[.39,-.5],[.45,-.49],[.49,-.35],[.5,-.23],[.5,.23],[.49,.35],[.45,.49],[.39,.5]]
const tireShape=new T.LatheGeometry(tireProfile.map(p=>new T.Vector2(...p)),40).rotateZ(Math.PI/2)
const wheelShape=new T.CylinderGeometry(.5,.5,1,36).rotateZ(Math.PI/2)
const mirrorShape=new T.SphereGeometry(.5,16,8)
const tint=new T.Color()

function build(m){
 const points=[],colors=[],faces=[],tmp=new T.Vector3(),rotation=new T.Euler()
 const nose=m.length/2,suv=m.grille!=='geely'
 const truck=m.pickup||m.spare
 const edgeZ=(x,end)=>end*(nose-.10*(Math.abs(x)/(m.width*.5))**2)
 const darkPaint=new T.Color(m.paint).multiplyScalar(.69).getHex()
 const widthAt=(fraction)=>m.width*fraction/2
 function vertex([x,y,z],color){
  tint.setHex(color)
  points.push(x,y,z);colors.push(tint.r,tint.g,tint.b)
  return points.length/3-1
 }
 function patch(rows,color){
  const ids=rows.map(row=>row.map(p=>vertex(p,color)))
  for(let i=1;i<ids.length;i++)for(let j=1;j<ids[i].length;j++){
   const a=ids[i-1][j-1],b=ids[i-1][j],c=ids[i][j-1],d=ids[i][j]
   faces.push(a,b,d,a,d,c)
  }
 }
 function poly(outline,z,color){
  const first=points.length/3
  const flat=outline.map(([x,y])=>new T.Vector2(x,y))
  for(const p of outline)vertex([...p,typeof z==='function'?z(p[0],p[1]):z],color)
  for(const triangle of T.ShapeUtils.triangulateShape(flat,[]))faces.push(...triangle.map(i=>first+i))
 }
 function part(shape,x,y,z,w,h,d,color,pitch=0,roll=0){
  const start=points.length/3,p=shape.getAttribute('position')
  rotation.set(pitch,0,roll)
  for(let i=0;i<p.count;i++){
   tmp.fromBufferAttribute(p,i)
   tmp.set(tmp.x*w,tmp.y*h,tmp.z*d).applyEuler(rotation)
   vertex([x+tmp.x,y+tmp.y,z+tmp.z],color)
  }
  for(const i of shape.index.array)faces.push(start+i)
 }
 const box=(...args)=>part(boxShape,...args)
 function rod(a,b,w,color){
  if(Math.abs(a[2]-b[2])>.01){
   const delta=new T.Vector3(...b).sub(new T.Vector3(...a))
   const q=new T.Quaternion().setFromUnitVectors(new T.Vector3(1,0,0),delta.clone().normalize())
   const start=points.length/3
   for(let i=0;i<boxShape.attributes.position.count;i++){
    tmp.fromBufferAttribute(boxShape.attributes.position,i)
    tmp.set(tmp.x*delta.length(),tmp.y*w,tmp.z*w).applyQuaternion(q)
    vertex([tmp.x+(a[0]+b[0])/2,tmp.y+(a[1]+b[1])/2,tmp.z+(a[2]+b[2])/2],color)
   }
   for(const i of boxShape.index.array)faces.push(start+i)
  }else{
   const dx=b[0]-a[0],dy=b[1]-a[1]
   box((a[0]+b[0])/2,(a[1]+b[1])/2,a[2],Math.hypot(dx,dy),w,w,color,0,Math.atan2(dy,dx))
  }
 }
 function interp(table,f){
  const j=table.findIndex(row=>row[0]>=f)
  if(j<1)return table[j===0?0:table.length-1].slice(1)
  const a=table[j-1],b=table[j],t=(f-a[0])/(b[0]-a[0])
  return a.slice(1).map((v,i)=>{
   const k=i+1,f0=table[Math.max(0,j-2)],f1=table[Math.min(table.length-1,j+1)]
   const da=(b[k]-f0[k])/(b[0]-f0[0])*(b[0]-a[0])
   const db=(f1[k]-a[k])/(f1[0]-a[0])*(b[0]-a[0])
   const q=t*t*(3-2*t)
   const curve=v*(1-q)+b[k]*q+da*t*(1-t)**2-db*t*t*(1-t)
   return T.MathUtils.clamp(curve,Math.min(v,b[k]),Math.max(v,b[k]))
  })
 }
 const axles=[m.front-m.base,m.front]
 const arch=m.r+.045
 const breaks=new Set(m.shell.map(row=>row[0]))
 for(let i=-40;i<=40;i++)breaks.add(i/40)
 for(const a of axles)for(const s of [-1,1])breaks.add((a+s*arch)/nose)
 const zs=[...breaks].filter(f=>Math.abs(f)<=1).sort((a,b)=>a-b)
 const sill=suv?.29:.24
 function hole(z){
  const distance=Math.min(...axles.map(a=>Math.abs(a-z)))
  return distance<arch?Math.max(sill,m.r+Math.sqrt(arch**2-distance**2)):sill
 }
 const cap=f=>{
  const [w,y,lip]=interp(m.shell,f)
  return {w:widthAt(w),y,lip:widthAt(lip),z:f*nose}
 }
 for(const side of [-1,1]){
  patch(zs.map(f=>{
   const {w,y,lip,z}=cap(f),floor=hole(z)
   const edge=Math.min(floor,y-.12)
   const inset=x=>z-Math.sign(f)*.1*Math.pow(Math.abs(f),10)*(x/(m.width*.5))**2
   return [[side*w*.89,edge,inset(w*.89)],[side*w*.973,Math.max(edge+.018,y-.33),inset(w*.973)],
    [side*w,Math.max(edge+.026,y-.235),inset(w)],[side*w*.994,y-.145,inset(w*.994)],
    [side*(w+lip)*.5,y-.057,inset((w+lip)*.5)],[side*lip,y,inset(lip)]]
  }),m.paint)
  if(suv)patch(zs.map(f=>{
   const {w,z}=cap(f),low=hole(z)
   return [[side*w*.89,low+.001,z],[side*(w*.906+.003),low+.037,z]]
  }),black)
 }
 const cargoWidth=.63,cargoBack=-nose+.11,cargoFront=-nose*.33
 patch(zs.map(f=>{
  const {y,lip,z}=cap(f)
  return [-1,-.88,-.66,-.35,0,.35,.66,.88,1].map(t=>{
   const x=lip*t
   const inBed=m.pickup&&z>cargoBack&&z<cargoFront&&Math.abs(x)<cargoWidth
   return [x,inBed?.86:y+.04*(1-t*t),z-Math.sign(f)*.10*Math.abs(f)**10*(x/(m.width*.5))**2]
  })
 }),m.paint)
 for(const end of [-1,1]){
  const {w,y,lip}=cap(end)
  const row=(radius,height,offset,crown=0)=>[-1,-.82,-.60,-.35,0,.35,.60,.82,1].map(t=>{
   const x=t*radius
   return [x,height+crown*(1-t*t),edgeZ(x,end)-end*offset]
  })
  patch([row(w*.89,.25,.051),row(w*.96,.34,.015),row(w,.46,0),
   row((w+lip)*.5,y-.08,.003),row(lip,y,0,.04)],m.paint)
  patch([row(w*.79,.273,.036),row(w*.83,.355,.004)],darkPaint)
 }
 if(m.pickup){
  for(let i=-5;i<=5;i++)box(i*.105,.889,(cargoBack+cargoFront)/2,.032,.023,cargoFront-cargoBack,black)
  for(const side of [-1,1])box(side*.725,1.284,(cargoBack+cargoFront)/2,.10,.045,cargoFront-cargoBack,darkPaint)
 }
 const canopy=m.greenhouse.map(([f,w,y])=>({z:f*nose,w:widthAt(w),y,y0:cap(f).y}))
 // Windshields terminate at the beltline and join the roof on a common edge.
 // The side glass shares those same curved edges.
 const baseX=g=>g.w*1.035,topX=g=>g.w*.865
 const topRow=(g,curve=.028)=>[-1,-.82,-.55,0,.55,.82,1].map(t=>[t*topX(g),g.y-.032+curve*(1-t*t),g.z])
 const baseRow=g=>[-1,-.82,-.55,0,.55,.82,1].map(t=>[t*baseX(g),g.y0+.033*(1-t*t),g.z])
 patch(canopy.slice(1,-1).map(g=>topRow(g)),m.spare?black:m.paint)
 for(const [base,top] of [[canopy[0],canopy[1]],[canopy.at(-1),canopy.at(-2)]]){
  const ends=[baseRow(base),topRow(top)]
  const rows=[0,.09,.26,.5,.74,.91,1].map(f=>ends[0].map((p,i)=>p.map((v,j)=>
   T.MathUtils.lerp(v,ends[1][i][j],f)+(j===2?Math.sin(Math.PI*f)*Math.sign(base.z)*.031:0)
  )))
  for(let i=1;i<rows.length;i++)patch(rows.slice(i-1,i+1),i===1||i===rows.length-1?black:glass)
 }
 for(const side of [-1,1]){
  const panel=(g,i)=>{
   const end=i===0||i===canopy.length-1
   const outlineY=end?g.y0:g.y-.032
   const outlineX=end?baseX(g):topX(g)
   return [[side*baseX(g),g.y0-.012,g.z],
    [side*T.MathUtils.lerp(baseX(g),outlineX,.47),T.MathUtils.lerp(g.y0,outlineY,.47),g.z],
    [side*outlineX,outlineY,g.z]]
  }
  patch(canopy.map(panel),glass)
  const edge=canopy.map(g=>[side*baseX(g),g.y0+.006,g.z])
  for(let i=1;i<edge.length;i++)rod(edge[i-1],edge[i],.022,suv?black:chrome)
  for(const i of [0,1,3,5,6]){
   const g=canopy[i]
   if(i===0||i===canopy.length-1)continue
   rod([side*(baseX(g)+.005),g.y0,g.z],[side*(topX(g)+.005),g.y-.035,g.z],i===3?.061:.032,black)
  }
  for(const z of m.pickup?[.25,1.0]:[-.86,.03,.79]){
   const {w,y}=cap(z/nose)
   const seam=new T.Color(m.paint).multiplyScalar(.57).getHex()
   rod([side*(w*.991+.003),y-.15,z],[side*(w*.966+.004),y-.53,z-.036],.012,seam)
  }
  for(const z of m.pickup?[.18,.66]:[-.61,.42]){
   const {w,y}=cap(z/nose)
   box(side*(w+.008),y-.158,z,.024,.038,.17,suv?m.paint:chrome)
  }
  const mirrorZ=.77,{w,y}=cap(mirrorZ/nose)
  box(side*w,y+.075,mirrorZ,.17,.08,.12,black)
  part(mirrorShape,side*(w+.094),y+.116,mirrorZ,.20,.14,.25,m.paint)
  box(side*(w+.108),y+.12,mirrorZ-.116,.105,.082,.014,glass)
  if(m.roofRail)rod([side*.57,m.height-.015,-1.3],[side*.57,m.height-.014,.54],.045,black)
  for(const z of axles){
   const x=side*(m.width/2-.108)
   part(tireShape,x,m.r,z,.208,2*m.r,2*m.r,rubber)
   part(wheelShape,x+side*.104,m.r,z,.022,1.43*m.r,1.43*m.r,black)
   part(wheelShape,x+side*.112,m.r,z,.009,1.29*m.r,1.29*m.r,0x61676e)
   for(let i=0;i<10;i++){
    const a=i*Math.PI/5
    rod([x+side*.12,m.r+Math.sin(a)*m.r*.19,z+Math.cos(a)*m.r*.19],
     [x+side*.12,m.r+Math.sin(a+.11)*m.r*.64,z+Math.cos(a+.11)*m.r*.64],.028,chrome)
   }
   part(wheelShape,x+side*.129,m.r,z,.017,m.r*.38,m.r*.38,0x8c9196)
  }
 }
 const front=x=>edgeZ(x,1)+.012,back=x=>edgeZ(x,-1)-.012
 const grille=m.pickup?[.69,.70,1.20]:m.spare?[.86,.76,1.12]:
  m.grille==='haval'?[.79,.56,.91]:m.grille==='chery'?[.72,.5,.96]:[.55,.51,.8]
 const [gw,low,high]=grille
 const outline=[[-gw*.73,low],[gw*.73,low],[gw,high-.05],[gw*.84,high],[-gw*.84,high],[-gw,high-.05]]
 const grilleRows=[low,low+(high-low)*.35,high-.05,high].map((y,i)=>{
  const radius=gw*[.73,.84,1,.84][i]
  return Array.from({length:21},(_,j)=>{
   const x=radius*(j/10-1)
   return [x,y,front(x)]
  })
 })
 patch(grilleRows,black)
 if(truck){
  const fill=m.pickup?chrome:black
  for(let i=0;i<5;i++){
   const y=low+.035+i*(high-low-.07)/4
   for(let k=-6;k<6;k++){
    const x=k*.105,xx=(k+1)*.105
    rod([x,y,front(x)+.011],[xx,y,front(xx)+.011],m.pickup?.024:.045,fill)
   }
  }
  if(m.pickup){
   for(let i=0;i<outline.length;i++){
    const a=outline[i],b=outline[(i+1)%outline.length]
    for(let j=0;j<5;j++){
     const point=t=>a.map((v,k)=>T.MathUtils.lerp(v,b[k],t))
     const p=point(j/5),q=point((j+1)/5)
     rod([...p,front(p[0])+.013],[...q,front(q[0])+.013],.038,chrome)
    }
   }
   box(0,.94,front(0)+.039,.191,.065,.018,0xb82838)
   for(const side of [-1,1]){
    const x=side*.76
    const light=[[x-side*.078,1.07],[x+side*.095,1.07],[x+side*.095,.83],[x-side*.052,.83]]
    for(let i=1;i<light.length;i++){
     const a=light[i-1],b=light[i]
     rod([...a,front(a[0])+.013],[...b,front(b[0])+.013],.035,white)
    }
   }
  }else{
   const face=new T.CylinderGeometry(.5,.5,1,32).rotateX(Math.PI/2)
   for(const s of [-1,1]){
    part(face,s*.72,.945,front(.72)+.015,.259,.259,.019,white)
    part(face,s*.72,.945,front(.72)+.03,.195,.195,.018,black)
    box(s*.65,.945,front(.65)+.037,.226,.023,.016,white)
   }
   for(let i=-2;i<=2;i++)box(i*.086,.978,front(i*.086)+.026,.052,.032,.023,chrome)
  }
  for(let i=-6;i<6;i++){
   const x=i*.144,xx=(i+1)*.144
   rod([x,.485,front(x)],[xx,.485,front(xx)],m.pickup?.145:.122,m.pickup?chrome:black)
  }
 }else if(m.grille==='geely'){
  for(let i=-9;i<=9;i++)box(i*.046,.66,front(i*.046)+.006,.012,.236,.014,chrome)
  for(let i=0;i<outline.length;i++)rod([...outline[i],front(outline[i][0])+.013],[...outline[(i+1)%outline.length],front(outline[(i+1)%outline.length][0])+.013],.027,chrome)
 }else{
  for(let row=0;row<6;row++)for(let k=-10;k<=10;k++){
   const y=low+.05+row*(high-low-.08)/6,x=(k+(row%2)*.5)*.064
   const halfWidth=gw*T.MathUtils.lerp(.73,.98,(y-low)/(high-low))
   if(Math.abs(x)>halfWidth-.028)continue
   if(m.grille==='chery')box(x,y,front(x)+.01,.028,.028,.012,0x919ca6,0,Math.PI/4)
   else box(x,y,front(x)+.009,.041,.016,.016,chrome)
  }
 }
 if(!truck)box(0,high-.053,front(0)+.024,m.grille==='haval'?.205:.11,.055,.013,m.grille==='geely'?0x547780:chrome)
 for(const side of [-1,1]){
  const bulbY=suv?1.008:.835
  const x0=suv?.47:.43,x1=suv?.83:.82
  const lamp=[[x0*side,bulbY-.038],[x1*side,bulbY-.009],[x1*side,bulbY+.029],[x0*side,bulbY+.018]]
  if(!truck){
   poly(lamp,front,0x29343d)
   rod([x0*side,bulbY-.008,front(x0)+.011],[x1*side,bulbY+.023,front(x1)+.011],.021,white)
  }
  if(m.stem)box(.796*side,.785,front(.796)+.015,.025,.275,.018,white)
  const inletX=suv?.61:.49
  poly([[side*inletX,.34],[side*(inletX+.17),.35],[side*(inletX+.11),.49],[side*inletX,.477]],
   x=>front(x)+.004,black)
  if(truck){
   box(.862*side,1.014,back(.862)-.021,.108,.33,.05,0x842633)
   box(.862*side,1.024,back(.862)-.048,.058,.22,.021,red)
   box(.862*side,.94,back(.862)-.063,.055,.038,.02,white)
   continue
  }
  const y=suv?.985:.835
  const o=suv?.82:.81
  poly([[side*.44,y-.058],[side*o,y-.087],[side*o,y+.01],[side*.44,y+.027]],back,0x352731)
  const tailInner=m.tail==='bar'?0:.44
  rod([side*tailInner,y-.002,back(tailInner)-.012],[side*o,y-.039,back(o)-.012],.026,red)
  rod([side*.49,y-.034,back(.49)-.014],[side*.78,y-.061,back(.78)-.014],.014,0xf15961)
  box(.65*side,.385,back(.65)-.003,.15,.039,.035,red)
 }
 if(m.spare){
  const shape=new T.CylinderGeometry(.5,.5,1,40).rotateX(Math.PI/2)
  part(shape,0,.98,back(0)-.12,.78,.78,.28,rubber)
  part(shape,0,.98,back(0)-.264,.55,.55,.019,black)
  part(shape,0,.98,back(0)-.279,.27,.27,.028,chrome)
 }
 box(0,.352,0,m.width*.76,.075,m.length*.88,black)
 const axis=[[],[],[]]
 for(let i=0;i<points.length;i++)axis[i%3].push(points[i])
 const centre=(Math.max(...axis[2])+Math.min(...axis[2]))/2
 const scale=[m.width/(Math.max(...axis[0])-Math.min(...axis[0])),m.height/Math.max(...axis[1]),
  m.length/(Math.max(...axis[2])-Math.min(...axis[2]))]
 const p=new Float32Array(points.map((v,i)=>(v-(i%3===2?centre:0))*scale[i%3]/m.length))
 const c=new Uint8Array(colors.length/3*4)
 for(let i=0;i<colors.length/3;i++)c.set([Math.round(colors[i*3]*255),Math.round(colors[i*3+1]*255),Math.round(colors[i*3+2]*255),255],i*4)
 return {p,c,faces:Uint16Array.from(faces)}
}
export function encode({p,c,faces}){
 const views=[],pieces=[]
 let offset=0
 for(const [array,target] of [[p,34962],[c,34962],[faces,34963]]){
  const bytes=Buffer.from(array.buffer)
  views.push({buffer:0,byteOffset:offset,byteLength:bytes.length,target})
  pieces.push(bytes,Buffer.alloc((4-bytes.length%4)%4))
  offset+=bytes.length+(4-bytes.length%4)%4
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.BufferAttribute(p,3));g.computeBoundingBox()
 const j=JSON.stringify({asset:{version:'2.0',generator:'Kislovodsk 3D'},scene:0,scenes:[{nodes:[0]}],
  nodes:[{mesh:0}],meshes:[{primitives:[{attributes:{POSITION:0,COLOR_0:1},indices:2}]}],
  buffers:[{byteLength:offset}],bufferViews:views,accessors:[
   {bufferView:0,type:'VEC3',componentType:5126,count:p.length/3,min:g.boundingBox.min.toArray(),max:g.boundingBox.max.toArray()},
   {bufferView:1,type:'VEC4',componentType:5121,count:c.length/4,normalized:true},
   {bufferView:2,type:'SCALAR',componentType:5123,count:faces.length}]})
 const json=Buffer.from(j+' '.repeat((4-Buffer.byteLength(j)%4)%4))
 const head=Buffer.alloc(20),bin=Buffer.alloc(8)
 ;[0x46546c67,2,28+json.length+offset,json.length,0x4e4f534a].forEach((value,i)=>head.writeUInt32LE(value,i*4))
 bin.writeUInt32LE(offset);bin.writeUInt32LE(0x004e4942,4)
 return Buffer.concat([head,json,bin,...pieces])
}
if(import.meta.url===pathToFileURL(process.argv[1]).href)for(const car of cars){
 const model=build(car)
 if(model.p.length/3>=65536)throw Error('Too many vertices for '+car.id)
 const folder=car.fleet?'../docs/cars/':'../docs/cars/yard/'
 writeFileSync(new URL(folder+car.id+'.glb',import.meta.url),encode(model))
 console.log(car.id,[car.length,car.height,car.width].join(' × '),model.faces.length/3+' triangles')
}
