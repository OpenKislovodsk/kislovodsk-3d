import * as T from './three.module.min.js'

const {sin,cos,abs,sign,min,max,PI}=Math
export const spline=(points,t)=>{
 // Catmull-Rom through rows of numbers, with t from zero to one.
 const n=points.length-1,f=min(n-1e-9,max(0,t*n)),i=Math.floor(f),u=f-i
 const at=k=>points[min(n,max(0,k))]
 const [a,b,c,d]=[at(i-1),at(i),at(i+1),at(i+2)]
 return b.map((p,k)=>.5*(2*p+(c[k]-a[k])*u+(2*a[k]-5*p+4*c[k]-d[k])*u*u+(3*p-a[k]-3*c[k]+d[k])*u*u*u))
}
// Bake a grid of points as one smooth, individually coloured surface.
export function skin(add,parent,rows,tint,closed=false){
 const width=rows[0].length,points=rows.flat(),indices=[],c=new T.Color()
 for(let i=1;i<rows.length;i++)for(let j=1;j<width;j++){
  const a=(i-1)*width+j-1,b=a+width
  indices.push(a,b,a+1,b,b+1,a+1)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(points.flat(),3))
 g.setIndex(indices);g.computeVertexNormals()
 if(closed){
  // Average the seam so no crease appears where the ring closes.
  const n=g.attributes.normal,v=new T.Vector3(),w=new T.Vector3()
  for(let i=0;i<rows.length;i++){
   const a=i*width,b=a+width-1
   v.fromBufferAttribute(n,a).add(w.fromBufferAttribute(n,b)).normalize()
   n.setXYZ(a,v.x,v.y,v.z);n.setXYZ(b,v.x,v.y,v.z)
  }
 }
 const rgb=[]
 for(const p of points){
  c.set(typeof tint==='function'?tint(...p):tint)
  rgb.push(c.r,c.g,c.b)
 }
 g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 add(parent,g,0xffffff,0,0,0)
}
// Superelliptic body. Stations hold z, half-width, lowest, highest and widest
// heights, then the squareness of the upper and lower halves.
export function hull(stations){
 // Interpolate by station and find a station for any z by bisection.
 const zAt=t=>spline(stations,t)[0]
 function row(z){
  let a=0,b=1
  for(let i=0;i<26;i++){const m=(a+b)/2;if(zAt(m)<z)a=m;else b=m}
  const r=spline(stations,(a+b)/2)
  r[0]=z
  return r
 }
 // Angle runs from the top (0) through the right side to the keel (PI).
 function ring([z,w,low,high,mid,up,down],a){
  const s=sin(a),c=cos(a),n=c>=0?up:down
  return [w*sign(s)*abs(s)**(2/n),mid+(c>=0?high-mid:mid-low)*sign(c)*abs(c)**(2/n),z]
 }
 return {
  row,ring,
  // Half-width of the skin at a height, used to seat windows and doors.
  side(y,z){
   const [,w,low,high,mid,up,down]=row(z)
   const n=y>mid?up:down,u=min(1,abs(y-mid)/(y>mid?high-mid:mid-low))
   return w*(1-u**n)**(1/n)
  },
  draw(add,parent,tint,lengthwise=120,around=72){
   const rows=[]
   for(let i=0;i<=lengthwise;i++){
    const r=spline(stations,i/lengthwise)
    rows.push(Array.from({length:around+1},(_,j)=>ring(r,2*PI*j/around)))
   }
   // Close both ends with a fan drawn towards the centre line.
   for(const [at,put] of [[0,'unshift'],[1,'push']]){
    const [z,,low,high]=spline(stations,at)
    rows[put](Array.from({length:around+1},()=>[0,(low+high)/2,z]))
   }
   skin(add,parent,rows,tint,true)
  }
 }
}
// Panel with rounded corners over four corners of a parameter plane.
export function pane(add,parent,place,corners,color,{round=.22,n=14}={}){
 const [a,b,c,d]=corners,rows=[]
 for(let i=0;i<=n;i++)rows.push(Array.from({length:n+1},(_,j)=>{
  let u=2*i/n-1,v=2*j/n-1
  // Pull the corners in along a rounded rectangle.
  const e=2/round,r=max(abs(u),abs(v))
  if(r>0){const k=r/(abs(u)**e+abs(v)**e)**(1/e);u*=k;v*=k}
  u=(u+1)/2;v=(v+1)/2
  const mix=k=>(a[k]*(1-u)+b[k]*u)*(1-v)+(d[k]*(1-u)+c[k]*u)*v
  return place(mix(0),mix(1))
 }))
 skin(add,parent,rows,color)
}
