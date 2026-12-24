import * as T from './three.module.min.js'

// K5 cab details follow the surface of the existing 54901 cab. Keep the
// model origin and axle positions from the touring vehicle unchanged.
export function detailKamazCab(geometry,length){
 const p=geometry.attributes.position,c=geometry.attributes.color
 const xyz=Array.from(p.array),rgb=[]
 const ids=Array.from(geometry.index.array)
 const dark=0x202429,grey=0x393f45,chrome=0xbfc4c8,light=0xdfebf0
 const paint=new T.Color(),blue=new T.Color(0x1d3f8c),cab=new T.Color(0xe0e4e7)
 for(let i=0;i<p.count;i++){
  paint.setRGB(c.getX(i),c.getY(i),c.getZ(i))
  if(p.getZ(i)*length>5.7&&p.getY(i)*length>1.2&&Math.abs(paint.b-blue.b)<.012&&Math.abs(paint.g-blue.g)<.01)paint.copy(cab)
  rgb.push(paint.r,paint.g,paint.b)
 }
 const hitMesh=new T.Mesh(geometry,new T.MeshBasicMaterial({side:T.DoubleSide}))
 const ray=new T.Raycaster(new T.Vector3(),new T.Vector3(0,0,-1))
 function faceDepth(x,y){
  ray.ray.origin.set(x/length,y/length,.62)
  const hit=ray.intersectObject(hitMesh,false)[0]
  return hit?.point.z*length||length*.49
 }
 function vertex(x,y,z,color){
  paint.setHex(color)
  xyz.push(x/length,y/length,z/length);rgb.push(paint.r,paint.g,paint.b)
  return xyz.length/3-1
 }
 function strip(rows,color,offset){
  let last
  for(const [y,left,right] of rows){
   const row=Array.from({length:13},(_,i)=>{
    const x=left+(right-left)*i/12
    return vertex(x,y,faceDepth(x,y)+offset,color)
   })
   if(last)for(let i=1;i<row.length;i++)ids.push(last[i-1],last[i],row[i],last[i-1],row[i],row[i-1])
   last=row
  }
 }
 function box(x,y,w,h,color,rise=.027){
  const z=faceDepth(x,y)+rise
  const a=vertex(x-w/2,y-h/2,z,color),b=vertex(x+w/2,y-h/2,z,color)
  const d=vertex(x-w/2,y+h/2,z,color),e=vertex(x+w/2,y+h/2,z,color)
  ids.push(a,b,e,a,e,d)
 }
 function strokes(paths,x,y,size,color){
  for(const line of paths)for(let j=1;j<line.length;j++){
   const [a,b]=line[j-1],[c,d]=line[j]
   const dx=(c-a)*size,dy=(d-b)*size
   const cx=x+(a+c)*size*.5,cy=y+(b+d)*size*.5,z=faceDepth(cx,cy)+.051
   const r=Math.hypot(dx,dy),wx=-dy/r*size*.086,wy=dx/r*size*.086
   const q=vertex(x+a*size+wx,y+b*size+wy,z,color)
   const u=vertex(x+a*size-wx,y+b*size-wy,z,color)
   const v=vertex(x+c*size-wx,y+d*size-wy,z,color)
   const w=vertex(x+c*size+wx,y+d*size+wy,z,color)
   ids.push(q,u,v,q,v,w)
  }
 }
 const width=y=>.72+(y-.88)*.16
 const levels=Array.from({length:17},(_,i)=>{
  const y=.88+i*.072,w=width(y)
  return [y,-w,w]
 })
 strip(levels,dark,.029)
 for(let i=0;i<9;i++){
  const y=1.015+i*.093,w=width(y)-.065
  strip([[y,-w,w],[y+.027,-w,w]],i===7?chrome:grey,.046)
 }
 strip([[1.96,-.82,.82],[2.008,-.83,.83]],chrome,.056)
 for(const side of [-1,1]){
  const x=.985*side
  box(x,.899,.379,.214,dark,.05)
  box(x,.903,.315,.149,light,.061)
  box(x,.981,.3,.038,0xf9ffff,.07)
  box(x+.10*side,.855,.076,.041,0xf4ad4e,.07)
  box(1.05*side,.655,.17,.081,0xd4dce1,.035)
 }
 // The emblem is a small stylized running horse; the name remains readable
 // in the map at street level even when the badge is only a few pixels tall.
 box(0,1.764,.272,.226,0x203e5f,.052)
 strokes([[[-.83,.02],[-.45,.15],[-.25,.04],[.12,.08],[.39,.28],[.61,.9],[.85,.76],[.73,.51],[.9,.43],[.66,.32],[.53,.02],[.13,-.06],[-.42,-.11],[-.55,-.53]],
  [[.4,.03],[.62,-.25],[.9,-.28]],[[.52,.16],[.76,.03],[.95,.2]],[[.12,-.06],[-.05,-.43],[-.34,-.55]]],0,1.745,.089,chrome)
 const glyphs=[
  [[[0,0],[0,1]],[[.8,1],[0,.5],[.85,0]]],
  [[[0,0],[.43,1],[.86,0]],[[.19,.38],[.67,.38]]],
  [[[0,0],[0,1],[.43,.44],[.86,1],[.86,0]]],
  [[[0,0],[.43,1],[.86,0]],[[.19,.38],[.67,.38]]],
  [[[.03,.9],[.28,1],[.69,1],[.87,.78],[.62,.54],[.28,.54]],[[.62,.54],[.87,.31],[.73,.048],[.26,0],[.03,.11]]]
 ]
 for(let i=0;i<glyphs.length;i++)strokes(glyphs[i],-.359+.148*i,1.499,.122,chrome)
 hitMesh.material.dispose()
 const result=new T.BufferGeometry()
 result.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 result.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 result.setIndex(ids);result.computeVertexNormals()
 geometry.dispose()
 return result
}
