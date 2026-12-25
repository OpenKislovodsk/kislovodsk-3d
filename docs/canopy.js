import {reliefNoise} from './relief-noise.js?v=206'
import {foliage,crownMesh} from './foliage.js?v=206'
// Species mix follows the national park's published flora. These are
// illustrative communities, not individual tree identifications.
// https://kispark.ru/upload/iblock/28a/28abb40935b91074a3b8be5347f8b304.pdf
import * as T from './three.module.min.js'
const {cos,sin,PI,abs,pow}=Math
const tau=2*PI
const leaf={
 spruce:0x31664b,fir:0x315c53,pine:0x516d37,thuja:0x406636,
 beech:0x567538,ash:0x75964c,birch:0x80a345
}
const radius={spruce:.225,fir:.23,pine:.265,thuja:.158,beech:.42,ash:.38,birch:.29}
const tall={spruce:1.08,fir:1.14,pine:1.17,thuja:.84,beech:1,ash:1,birch:1.1}
export const species=Object.keys(leaf)
export function speciesAt(x,z,seed){
 const dx=x-2890,dz=z-1603
 if(dx> -10&&dx<150&&abs(dz-dx*.51)<9)return 'thuja'
 // Pine Grove, Pine Hill and the outer pine forest from places.json.
 if((x-483)**2+(z-275)**2<98**2||(x-220)**2+(z-805)**2<151**2||
    (x-3016)**2+(z-2361)**2<334**2)return seed%6?'pine':'fir'
 const park=x> -310&&x<3150&&z> -125&&z<2450
 const t=seed%20
 if(t<(park?5:3))return 'spruce'
 if(t<(park?8:4))return 'fir'
 if(t<(park?10:5))return 'pine'
 if(t===10)return 'thuja'
 if(t>17)return 'birch'
 return seed%2?'beech':'ash'
}

// Local y is height, x/z use crown radius. All branches, trunk and
// foliage of a species share one geometry and one instanced draw per LOD.
export function canopyGeometry(kind,detailed){
 const smooth=[],pos=[],rgb=[],bark=kind==='pine'?0x89553a:kind==='birch'?0xe2ddc7:kind==='beech'?0x766961:0x6c4b32
 const base=new T.Color(leaf[kind]),wood=new T.Color(bark)
 let seed=713+37*species.indexOf(kind)
 function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 function face(a,b,c,tint,shade){
  pos.push(...a,...b,...c)
  for(let i=0;i<3;i++)rgb.push(tint.r*shade,tint.g*shade,tint.b*shade)
 }
 function stem(a,b,w,d,n=6,color=wood){
  const point=(p,r,t)=>[p[0]+r*cos(t),p[1],p[2]+r*sin(t)]
  for(let i=0;i<n;i++){
   const u=i*tau/n,v=(i+1)*tau/n
   const p=point(a,w,u),q=point(a,w,v),r=point(b,d,u),s=point(b,d,v)
   face(p,r,q,color,.72+.38*random());face(q,r,s,color,.86+.4*random())
  }
 }
 // Tapered needle sprays. Main boughs droop below their attachment
 // point, while the newest growth at the tips turns back up to the light.
 function spray(a,b,w,depth,tint){
  const angle=Math.atan2(b[2]-a[2],b[0]-a[0])
  const x=a[0]*.52+b[0]*.48,y=a[1]*.52+b[1]*.48,z=a[2]*.52+b[2]*.48
  const ring=[[x,y+depth,z],[x-sin(angle)*w,y,z+cos(angle)*w],[x,y-depth*.72,z],[x+sin(angle)*w,y,z-cos(angle)*w]]
  for(let j=0;j<4;j++){
   const p=ring[j],q=ring[(j+1)%4],s=(j===0||j===3?1.14:.61)*tint
   face(a,q,p,base,s*.78);face(b,p,q,base,s)
  }
 }
 function cluster(x,y,z,r,h,color,count,rows){
  const from=pos.length
  let prev
  for(let j=0;j<=rows;j++){
   const u=PI*j/rows,ring=[]
   for(let i=0;i<count;i++){
    const a=tau*(i+.31*j)/count,w=r*sin(u)*(.88+random()*.24)
    ring.push([x+w*cos(a),y-h*cos(u)+.18*h*sin(u)*(random()-.5),z+w*sin(a)])
   }
   if(prev)for(let i=0;i<count;i++){
    const k=(i+1)%count,s=color*(.51+.77*j/rows)*(.84+.26*random())
    if(j>1)face(prev[i],ring[i],prev[k],base,s*.88)
    if(j<rows)face(prev[k],ring[i],ring[k],base,s)
   }
   prev=ring
  }
  smooth.push([from,pos.length,x,y,z,r,h])
 }
 const origin=[0,-.06,0]
 if(kind==='spruce'||kind==='fir'){
  const fir=kind==='fir'
  stem(origin,[0,1,0],.088,.005,detailed?9:5)
  const tiers=detailed?11:5
  for(let i=0;i<tiers;i++){
   const f=i/tiers,level=(fir?.19:.225)+f*(fir?.81:.775)
   const count=detailed?(i<7?9:6):5
   const spread=pow(1-f,fir?.68:.88)
   for(let j=0;j<count;j++){
    const a=tau*j/count+i*2.4+.13*random(),r=spread*(.84+.17*random())
    const y=level-.011*random(),drop=(fir?.045:.108)*spread
    const pt=(t,l=0,b=0)=>[r*t*cos(a)-l*sin(a),y-drop*t+b,r*t*sin(a)+l*cos(a)]
    const light=.74+f*.42+.26*random()
    spray(pt(0,0,.03),pt(1),r*(detailed?.4:.78),detailed?.061:.126,light)
    if(detailed){
     for(let k=0;k<3;k++)for(const side of [-1,1]){
      const u=.14+k*.224,v=(.28-.045*k)*r*side
      spray(pt(u,0,.009),pt(u+.31,v,(fir?.018:-.032)*spread),r*.133,.026,light*(1+.11*k))
     }
     spray(pt(.64),pt(1.03,0,.034),r*.096,.021,light*1.28)
    }
   }
  }
  cluster(0,.949,0,.108,.059,1.1,5,3)
 }else if(kind==='thuja'){
  stem(origin,[0,.55,0],.091,.018)
  cluster(0,.476,0,.87,.451,.82,9,6)
  const count=detailed?15:6
  for(let i=0;i<count;i++){
   const a=i*2.4,r=.65-i*.44/count
   cluster(r*cos(a),.32+i*.41/count,r*sin(a),.39,.26+.06*random(),.77+.39*random(),detailed?7:4,detailed?5:3)
  }
  cluster(0,.75,0,.44,.25,1.23,6,4)
 }else{
  const pine=kind==='pine',birch=kind==='birch'
  stem(origin,[.08,.87,-.038],pine?.078:.063,.012,detailed?9:5)
  if(birch&&detailed)for(let i=0;i<13;i++){
   const y=i*.04
   stem([.09*y,y,-.04*y],[.09*y,y+.006,-.04*y],.067-.05*y,.067-.05*y,6,new T.Color(0x574b42))
  }
  const count=detailed?10:6
  for(let i=0;i<count;i++){
   const f=i/count,a=i*2.4+.34*random(),r=(.66+.14*random())*(1-.6*f)
   const x=r*cos(a),z=r*sin(a),y=(pine?.62:birch?.47:.51)+(pine?.31:.4)*f
   const joint=[x*.39,y-(pine?.068:.11),z*.39]
   stem([.05,y-(pine?.12:.26),-.02],joint,.039,.023,4)
   if(detailed)stem(joint,[x,y,z],.023,.008,4)
   const light=.74+.27*f+.32*random()
   cluster(x,y,z,.415-.081*f,pine?.096:.172,light,detailed?8:5,detailed?5:3)
   if(detailed)for(let j=0;j<4;j++){
    const t=j*1.57+a
    cluster(x+.28*cos(t),y+(random()-.56)*(birch?.25:.123),z+.28*sin(t),.215,pine?.062:birch?.14:.108,light*1.12,5,3)
   }
  }
  cluster(0,.847,0,.49,.159,1.09,8,4)
 }
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 geometry.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 geometry.computeVertexNormals()
 const normals=geometry.attributes.normal
 for(const [a,b,x,y,z,r,h] of smooth)for(let i=a;i<b;i+=3){
  normals.setXYZ(i/3,(pos[i]-x)/r,(pos[i+1]-y)/h*.42,(pos[i+2]-z)/r)
 }
 return geometry
}

export function canopyBatches(batch,mobile,leafMaterial=foliage){
 const meshes=[],speciesMeshes=new Map()
 const material=new T.MeshLambertMaterial({vertexColors:true})
 material.onBeforeCompile=s=>{
  s.uniforms.sprigs={value:reliefNoise()}
  s.fragmentShader='uniform sampler2D sprigs;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
   vec2 twig=groundPos.xz+groundPos.y*vec2(.65,-.79);
   float spots=texture2D(sprigs,twig/4.7).r;
   float mass=texture2D(sprigs,twig/18.).r;
   outgoingLight*=clamp(.97+1.35*(spots-.5)+.95*(mass-.5),.54,1.52);
   #include <opaque_fragment>`)
 }
 for(const kind of species){
  const near=batch(canopyGeometry(kind,true),material,mobile?144:336)
  const medium=batch(canopyGeometry(kind,false),material,2400)
  near.name=kind;medium.name=kind+' · средний план'
  const distant=batch(crownMesh(kind),leafMaterial(kind,938+species.indexOf(kind)),10000)
  distant.name=kind+' · дальний план'
  meshes.push(near,medium,distant);speciesMeshes.set(kind,[near,medium,distant])
 }
 for(const mesh of meshes)mesh.castShadow=mesh.receiveShadow=true
 function draw(put,obstacles,x,y,z,kind,seed,h,range,real){
  h*=tall[kind]
  const w=radius[kind]*h,angle=seed*2.4
  obstacles.crown(x,z,w*1.34,y+h*1.13)
  const [near,medium,distant]=speciesMeshes.get(kind)
  const mesh=range<(mobile?46:68)**2&&near.count<near.instanceMatrix.count?near:medium
  if(range<(mobile?96:138)**2&&mesh.count<mesh.instanceMatrix.count){
   const tint=new T.Color(real?0xfffcea:0xd9ffff).multiplyScalar(.84+(seed%8)*.054)
   put(mesh,x,y,z,w,h,w,tint,angle)
  }else{
   const tint=new T.Color(leaf[kind]).multiplyScalar(1.75+(seed%13)*.065)
   put(distant,x,y,z,w,h,w,tint,angle)
  }
 }
 return {meshes,draw}
}
