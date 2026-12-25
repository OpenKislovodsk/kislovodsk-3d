import * as T from './three.module.min.js'

// Dimensions in metres, measured from the main rotor axis. The model
// faces -Z and the flight camera sits at the height of the pilot's eyes.
export function ka62({root,box,oval,joint,rod,add}){
 const white=0xf6f8fa,blue=0x154792,red=0xe7332b,steel=0xa9b5c1,dark=0x1b2531,glass=0x234557
 // Station, half-width, lower and upper edges. The flat middle sides
 // leave room for the sliding doors and the separate cabin windows.
 const stations=[
  [-3.19,.09,-.45,-.16],[-3.03,.46,-.8,.03],[-2.64,.73,-1.03,.44],
  [-2.13,.94,-1.12,.83],[-1.61,1.03,-1.14,1.08],[-1,1.06,-1.14,1.17],
  [1.73,1.06,-1.14,1.17],[2.42,.99,-1.03,1.14],[3.2,.8,-.73,1.04],
  [4.04,.54,-.25,.91],[5.22,.37,.2,.86],[8.84,.22,.62,1.04],[10.28,.14,.81,1.09]
 ]
 const section=[[0,0],[.64,.025],[.94,.16],[1,.31],[1,.41],[1,.78],[.87,.91],[.54,.982],[0,1]]
 function at(i,j,side,offset=0){
  const [z,w,a,b]=stations[i],[u,v]=section[j]
  return [side*(u*w+offset),a+(b-a)*v,z]
 }
 function panel(a,b,c,d,color){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute([...a,...b,...c,...a,...c,...d],3))
  g.computeVertexNormals()
  add(root,g,color,0,0,0)
 }
 for(const side of [-1,1]){
  for(let i=1;i<stations.length;i++)for(let j=1;j<section.length;j++){
   const a=at(i-1,j-1,side),b=at(i,j-1,side),c=at(i,j,side),d=at(i-1,j,side)
   const window=i>=2&&i<=5&&j>=5&&j<=7
   const paint=window?glass:j<=3?blue:j===4?red:i>=10&&j===5?blue:white
   if(side<0)panel(a,b,c,d,paint)
   else panel(d,c,b,a,paint)
  }
  for(const i of [1,3,4,5]){
   for(let j=4;j<7;j++)rod(root,dark,at(i,j,side),at(i,j+1,side),.022)
  }
  for(let i=2;i<6;i++)rod(root,dark,at(i-1,4,side),at(i,4,side),.024)
  // Door seams, rails, inset handles, dark seals and slightly recessed glazing.
  const face=(y,z)=>[side*1.067,y,z]
  for(const z of [-1.03,.72,1.68]){
   rod(root,steel,face(-.74,z),face(1.02,z),.012)
   rod(root,dark,face(-.25,z-.17),face(-.25,z-.05),.023)
  }
  for(const z of [-.6,.26,1.21]){
   box(root,dark,side*1.064,.392,z,.02,.77,.71)
   box(root,glass,side*1.077,.392,z,.012,.707,.646)
   box(root,0x527b99,side*1.084,.715,z,.005,.032,.62)
  }
  rod(root,steel,face(.946,-1),face(.946,1.72),.015)
  for(const z of [-1.22,-.23,.68,1.6])rod(root,dark,face(0,z),face(.785,z),.012)
  for(const z of [-.94,.72,1.64])box(root,steel,side*1.074,-.38,z,.014,.033,.086)
  box(root,blue,side*1.04,-.818,.68,.24,.18,2.7)
  for(const z of [-.37,.65,1.57])rod(root,steel,[side*.99,-.824,z],[side*1.14,-1.006,z],.022)
  rod(root,steel,[side*1.14,-1.01,-.49],[side*1.14,-1.01,1.67],.031)
  oval(root,white,side*.63,1.08,1.33,.45,.42,1.58)
  rod(root,steel,[side*.66,1.18,2.19],[side*.66,1.18,2.84],.28,.22)
  rod(root,dark,[side*.66,1.18,2.84],[side*.66,1.18,2.86],.201)
  for(let k=0;k<6;k++)box(root,dark,side*.724,1.393,.62+k*.085,.48,.036,.032)
  box(root,white,side*.93,.71,8.42,1.91,.083,.62,0,side*.11)
  oval(root,side<0?red:0x36ca78,side*1.87,.71,8.32,.075,.065,.15)
  rod(root,steel,[side*.66,-.71,1.86],[side*.99,-1.5,1.9],.075)
  rod(root,blue,[side*.59,-.67,1.1],[side*.99,-1.48,1.9],.054)
  rod(root,white,[side*.56,-.75,1.83],[side*.91,-1.21,1.87],.135)
 }
 for(let i=2;i<=5;i++)rod(root,white,at(i-1,8,1),at(i,8,1),.045)
 oval(root,white,0,-.305,-3.02,.447,.45,.185)
 oval(root,dark,0,-.692,-2.995,.174,.1,.065)
 oval(root,0xfff6c0,0,-.708,-3.033,.128,.07,.036)
 for(const x of [-.12,.12])rod(root,steel,[x,-.876,-2.2],[x,-1.52,-2.26],.042)
 for(const [x,z,r] of [[-1,1.9,.31],[1,1.9,.31],[-.11,-2.26,.232],[.11,-2.26,.232]]){
  const y=r-1.84
  add(root,new T.TorusGeometry(r*.76,r*.24,10,32).rotateY(Math.PI/2),dark,x,y,z)
  rod(root,steel,[x-.065,y,z],[x+.065,y,z],r*.57)
  rod(root,dark,[x-.078,y,z],[x+.078,y,z],r*.24)
 }
 // Swept fin around a ducted tail rotor. The duct stays fixed as the
 // blades rotate inside its opening.
 const tail=joint(root,0,1.02,10.28)
 for(const [radius,tube,color] of [[.73,.165,white],[.86,.061,blue],[.584,.036,dark]]){
  add(root,new T.TorusGeometry(radius,tube,12,48).rotateY(Math.PI/2),color,0,1.02,10.28)
 }
 const fin=new T.Shape([[-.51,.48],[.44,.54],[1.03,1.55],[.21,1.55]].map(([u,v])=>new T.Vector2(-u,v)))
 add(root,new T.ExtrudeGeometry(fin,{depth:.18,bevelEnabled:false}).rotateY(Math.PI/2),blue,-.09,1.02,10.28)
 box(root,red,0,2.528,10.9,.2,.11,.84)
 oval(root,red,0,2.6,11.09,.074,.084,.092)
 rod(root,steel,[0,.4,10.46],[0,-.11,10.88],.046)
 rod(tail,steel,[-.14,0,0],[.14,0,0],.137)
 for(let i=0;i<12;i++){
  const a=i*Math.PI/6
  box(tail,dark,0,.343*Math.cos(a),.343*Math.sin(a),.036,.46,.085,a)
 }
 rod(root,steel,[0,1.17,0],[0,1.89,0],.122)
 const rotor=joint(root,0,1.86,0)
 oval(rotor,steel,0,0,0,.34,.15,.34)
 for(let i=0;i<5;i++){
  const blade=joint(rotor,0,0,0)
  blade.rotation.y=i*2*Math.PI/5
  rod(blade,steel,[0,0,.19],[0,0,.76],.087)
  box(blade,dark,0,0,3.7,.37,.041,5.92)
  box(blade,white,0,0,6.72,.37,.044,.12)
  box(blade,red,0,0,6.84,.37,.044,.12)
 }
 return dt=>{rotor.rotation.y+=dt*28;tail.rotation.x-=dt*66}
}
