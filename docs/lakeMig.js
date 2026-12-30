import * as T from './three.module.min.js'
import {terrainSurface} from './clearance.js?v=2125'

// MiG-15 on the hill above the lake. Local +Z points toward the nose.
// The support proportions are estimated from the December 2024 photographs.
const silver='#d9dfe1',trim='#a3adb4',steel='#77818a',dark='#313e46'
const pitch=Math.atan2(10.99,21.3),bank=.14,heading=1.17
const {sin,cos,PI}=Math

// A closed, bevel-free extrusion for the concrete arch and the tail fin.
function profile(points,depth){
 const shape=new T.Shape(points.map(([x,y])=>new T.Vector2(x,y)))
 return new T.ExtrudeGeometry(shape,{depth,bevelEnabled:false}).translate(0,0,-depth/2)
}

function pedestal(studio,base){
 const stone='#c3bdb3',edge='#e3ded6'
 base.box(0,-.75,0,3.8,2.4,14.3,'#a6a19a')
 base.box(0,.48,0,3.96,.16,14.45,edge)
 // The back edge runs straight to the mounting rail. The inner edge
 // bends away from it at the foot of the support.
 const back=y=>-6.7+(y-.56)/Math.tan(pitch)
 const nose=[[.56,6.38],[1.25,6.03],[2.16,5.81],[3.08,5.75],[4.16,5.95],
  [5.22,6.48],[6.31,7.48],[7.47,8.94],[9,11.13],[10.42,12.65]]
 function band(name,rows,color){
  const points=rows.map(([y,z])=>[-z,y])
  for(const [y] of [rows.at(-1),rows[0]])points.push([-back(y),y])
  studio.geometry(name,profile(points,1.34).rotateY(PI/2))
  base.part(name,0,0,0,1,1,1,color)
 }
 band('migRed',nose.slice(0,2),'#bb5450')
 band('migBlue',nose.slice(1,3),'#4483a2')
 band('migWhite',nose.slice(2,4),'#f3f1e9')
 band('migArch',nose.slice(3),stone)
 const run=10.42-.56
 const length=run/sin(pitch)
 base.part('box',0,.56+run/2,(-6.7+back(10.42))/2,1.62,.24,length,edge,0,0,0,-pitch)
 for(const s of [-1,1]){
  base.part('box',s*.684,.56+run/2-.25,(-6.7+back(10.42))/2+.31,.05,.15,length,'#756f68',0,0,0,-pitch)
 }
}

// Sections in metres, with a hollow lip around the intake.
function lathe(stations){
 return new T.LatheGeometry(stations.map(([z,r])=>new T.Vector2(r,z)),32).rotateX(PI/2)
}

function wing(span,root,tip,thickness){
 const g=new T.BufferGeometry()
 const points=[]
 const index=[]
 for(const [x,[a,b],h] of [[0,root,thickness],[span,tip,thickness*.45]]){
  const mid=a+(b-a)*.64
  points.push(x,0,a,x,h,mid,x,0,b,x,-h,mid)
 }
 for(let i=0;i<4;i++){
  const j=(i+1)%4
  index.push(i,j,i+4,j,j+4,i+4)
 }
 index.push(4,5,6,4,6,7)
 if(span<0){
  for(let i=0;i<index.length;i+=3)[index[i],index[i+1]]=[index[i+1],index[i]]
 }
 g.setAttribute('position',new T.Float32BufferAttribute(points,3))
 g.setIndex(index)
 g.computeVertexNormals()
 return g
}

function airframe(studio,base){
 // Apply the same attitude to all parts including the glazing and markings.
 const rotation=new T.Euler(-pitch,0,bank,'YXZ')
 const position=new T.Vector3(0,9.36,8.4)
 function place(x,y,z){
  const v=new T.Vector3(x,y,z).applyEuler(rotation).add(position)
  return v.toArray()
 }
 function part(name,x,y,z,w,h,d,color){
  base.part(name,...place(x,y,z),w,h,d,color,0,bank,0,-pitch)
 }
 function line(a,b,w,c){base.rod(...place(...a),...place(...b),w,c)}
 const model=(key,shape,color)=>{
  studio.geometry(key,shape)
  part(key,0,0,0,1,1,1,color)
 }
 model('migHull',lathe([
  [-5.02,.399],[-4.92,.46],[-4.32,.48],[-3.37,.54],[-2.3,.634],[-1.34,.72],
  [.45,.76],[1.98,.78],[3.3,.747],[4.28,.689],[4.82,.63],[5.03,.556],
  [5.065,.518],[5.068,.434],[4.98,.412],[4.56,.37]
 ]),silver)
 model('migIntake',lathe([[4.59,0],[4.59,.38],[4.98,.414],[5.06,.434]]),dark)
 model('migExhaust',lathe([[-4.64,0],[-4.64,.35],[-5.03,.41],[-5.04,.344]]),dark)
 line([0,-.42,5.07],[0,.42,5.07],.073,trim)
 part('orb',0,-.22,4.96,.21,.42,.39,trim)
 for(const z of [-4.91,-1.42,3.46]){
  const r=z< -2?.46:z<0?.72:.74
  const name='migJoint'+z
  studio.geometry(name,lathe([[z-.016,r+.005],[z+.016,r+.005]]))
  part(name,0,0,0,1,1,1,trim)
 }
 // Recessed empty cockpit with a separate windscreen and canopy bow.
 part('orb',0,.716,1.76,.9,.45,2.52,steel)
 part('orb',0,.836,1.79,.84,.76,2.31,'#425b68')
 part('orb',0,.943,2.59,.718,.558,.71,'#607782')
 part('orb',0,.91,2.23,.835,.754,.103,silver)
 part('orb',0,.87,.86,.71,.652,.11,trim)
 part('orb',0,.766,-.11,.6,.417,1.84,silver)
 // Swept, tapered wings and high-set horizontal tail.
 for(const s of [-1,1]){
  const wingName='migWing'+s,tailName='migTail'+s
  studio.geometry(wingName,wing(s*4.38,[1.66,-1.56],[-1.19,-2.63],.134))
  studio.geometry(tailName,wing(s*1.87,[-3.24,-4.68],[-4.44,-5.04],.083))
  part(wingName,s*.66,-.14,0,1,1,1,silver)
  part(tailName,s*.109,1.183,0,1,1,1,silver)
  line([s*.7,-.143,-1.54],[s*5.04,-.143,-2.63],.046,trim)
  line([s*5.04,-.135,-1.17],[s*5.04,-.135,-2.63],.092,trim)
  for(const x of [2.13,3.47]){
   const z=1.66-(x-.66)*.65
   part('box',s*x,-.01,z-.42,.043,.2,.95,trim)
  }
  line([s*4.84,-.14,-1.06],[s*4.84,-.14,-.3],.024,steel)
  line([s*.44,-.51,3.22],[s*.4,-.49,4.87],.09,trim)
  line([s*.4,-.49,4.86],[s*.4,-.49,5.15],.037,dark)
 }
 // Tailplane markings are visible on both sides of the fin.
 model('migFin',profile([[2.18,.38],[3.83,2.11],[4.6,2.14],[5.09,.41]],.17).rotateY(PI/2),silver)
 // Steel brackets hold the underside clear of the top of the concrete.
 for(const z of [-2.3,-.55,1.35,3.25]){
  const [x,y,u]=place(0,-.68,z)
  const bottom=.56+(u+6.7)*Math.tan(pitch)
  base.box(x,(y+bottom)/2,u,.75,y-bottom+.04,.27,steel)
 }
 const star=[]
 for(let i=0;i<10;i++){
  const a=PI*i/5,r=i%2?.18:.43
  star.push([r*sin(a),r*cos(a)])
 }
 studio.geometry('migStar',profile(star,.012).rotateY(PI/2))
 for(const s of [-1,1])part('migStar',s*.089,.94,-3.94,1,1,1,'#ce8840')
}

export function lakeMig(studio,rec,height){
 const {x,z}=rec
 studio.level('land',3200)
 studio.identify(rec.n)
 const base=studio.place(x,terrainSurface(height,x,z),z,heading)
 pedestal(studio,base)
 airframe(studio,base)
 studio.identify(null)
 Object.assign(rec,{alias:'Миг Самолет памятник лётчикам Старое озеро'})
}
