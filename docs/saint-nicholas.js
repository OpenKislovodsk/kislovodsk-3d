import * as T from './three.module.min.js'
import {terrainSurface} from './clearance.js?v=2125'

// Salavat Shcherbakov's monument, 2016. The figure faces south, towards
// the gallery. Local +Z is the front, so the blessing hand is on the left.
const bronze='#4b3c31',edge='#79604a',dark='#352e2b',stone='#343235'
function robes(){
 const vertices=[],indices=[],n=48
 function shape(sections,ripple){
  const start=vertices.length/3
  for(const [y,x,z,w,d] of sections)for(let j=0;j<n;j++){
   const a=j*Math.PI*2/n
   const fold=1+ripple*(Math.sin(13*a+y*.8)+.42*Math.sin(23*a-y))
   vertices.push(x+Math.sin(a)*w*fold,y,z+Math.cos(a)*d*fold)
  }
  for(let i=1;i<sections.length;i++)for(let j=0;j<n;j++){
   const a=start+n*(i-1)+j,b=start+n*(i-1)+(j+1)%n
   indices.push(a,b,a+n,b,b+n,a+n)
  }
 }
 shape([[.02,0,.03,.53,.34],[.25,0,.04,.49,.32],[.98,0,0,.41,.28],
  [1.59,0,0,.39,.26],[2.1,0,0,.4,.28],[2.34,0,0,.44,.23],[2.46,0,0,.21,.17]],.062)
 shape([[.56,0,-.18,.53,.31],[.88,0,-.17,.65,.33],[1.33,0,-.16,.69,.41],
  [1.77,0,-.12,.76,.48],[2.16,0,-.05,.59,.36],[2.37,0,0,.44,.26],[2.47,0,0,.19,.18]],.082)
 for(const side of [-1,1]){
  const x=side*.48
  shape([[1.04,x,.12,.17,.12],[1.48,x,.19,.2,.2],[1.78,x,.17,.21,.21],
   [2.04,x,.13,.18,.18],[2.28,x*.78,.03,.16,.15],[2.36,x*.63,0,.07,.08]],.085)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 g.setIndex(indices);g.computeVertexNormals()
 return g
}

export function saintNicholas(art,height,record){
 const {x,z,n}=record
 const f=art.place(x,terrainSurface(height,x,z)+.05,z)
 art.identify(n);art.level('land',1450)
 f.cyl(0,.045,0,3.45,.21,stone)
 f.cyl(0,.225,0,2.86,.2,'#28262a')
 f.cyl(0,.385,0,2.42,.14,'#3a363b')
 f.cyl(0,.463,0,2.43,.022,'#645752')
 const p=f.frame(0,.475,0)
 art.geometry('nicholasRobes',robes())
 p.part('nicholasRobes',0,0,0,1,1,1,bronze)
 const oval=(x,y,z,w,h,d,c=bronze)=>p.part('orb',x,y,z,w,h,d,c)
 const cross=(x,y,z,s)=>{
  p.box(x,y,z,s*.31,s,.026,edge)
  p.box(x,y,z,s*.84,s*.29,.028,edge)
 }
 for(const s of [-1,1]){
  p.rod(s*.31,2.376,.17,s*.09,2.07,.309,.13,edge)
  p.rod(s*.088,2.07,.322,s*.088,.17,.362,.046,edge)
  p.rod(s*.14,2.06,.326,s*.14,.19,.347,.047,dark)
  cross(s*.29,2.32,.245,.135)
  oval(s*.124,2.588,.06,.061,.096,.07)
  oval(s*.062,2.635,.138,.085,.029,.047,dark)
  p.rod(s*.017,2.67,.155,s*.101,2.661,.127,.022,edge)
  oval(s*.073,2.506,.118,.109,.14,.083,dark)
  oval(s*.176,.078,.298,.194,.106,.291,dark)
 }
 p.box(0,1.104,.323,.175,1.91,.054,bronze)
 cross(0,1.81,.361,.234)
 cross(0,.41,.361,.165)
 oval(0,2.585,.019,.256,.354,.253)
 oval(0,2.57,.152,.049,.104,.078,edge)
 oval(0,2.51,.154,.148,.064,.064,dark)
 oval(0,2.432,.122,.217,.231,.182,dark)
 p.part('spire',0,2.396,.132,.181,.195,.161,dark,0,0,0,Math.PI)
 p.cyl(0,2.736,0,.32,.085,edge)
 p.part('cup',0,2.831,0,.348,.137,.33,bronze)
 oval(0,2.907,0,.347,.173,.331,bronze)
 cross(0,2.872,.167,.082)
 // Gospel binding with raised edges and the fingers supporting the lower cover.
 const book=p.frame(.395,2.023,.355,-.16)
 book.box(0,0,0,.37,.504,.093,dark)
 book.box(0,0,.046,.332,.457,.024,edge)
 book.box(0,0,.062,.302,.421,.018,bronze)
 book.box(0,.01,.073,.041,.253,.02,edge)
 book.box(0,.04,.075,.161,.046,.02,edge)
 for(const s of [-1,1])for(const t of [-1,1])book.part('orb',s*.128,t*.188,.077,.035,.035,.022,edge)
 oval(.456,1.766,.354,.182,.143,.192)
 for(let i=0;i<4;i++)p.rod(.38+i*.034,1.71,.39,.358+i*.038,1.83,.424,.024,edge)
 // Raised right hand, with paired extended fingers and thumb.
 p.rod(-.55,1.84,.22,-.429,2.214,.416,.19,bronze)
 oval(-.423,2.271,.444,.125,.176,.104,edge)
 p.rod(-.464,2.307,.445,-.426,2.466,.467,.027,edge)
 p.rod(-.426,2.311,.45,-.391,2.443,.48,.025,edge)
 for(let i=0;i<2;i++)p.rod(-.389+i*.024,2.296,.457,-.384+i*.032,2.324,.5,.023,edge)
 p.rod(-.378,2.24,.468,-.347,2.318,.496,.027,edge)
 art.identify(null)
}
