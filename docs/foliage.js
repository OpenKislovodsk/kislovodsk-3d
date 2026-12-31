import * as T from './three.module.min.js'
import {applyLeafMips} from './leaf-mips.js?v=1'

// Two upright profiles and one plan view share an atlas in summer and winter.
// Units are fractions of the tree's height and crown radius.
const halfWidth=1.25,planRadius=.94
const crownHeight=kind=>kind==='thuja'?1:kind==='fir'||kind==='spruce'?1.01:1.04
const pixelX=x=>(1+x/halfWidth)*128
const pixelY=(kind,y)=>(1-y/crownHeight(kind))*384

// Draw the crown from above using nested rings of boughs.
export function crownAtlas(kind,seed){
 const canvas=document.createElement('canvas')
 canvas.width=256;canvas.height=512
 const ctx=canvas.getContext('2d')
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const fir=kind==='spruce'||kind==='fir',pine=kind==='pine'
 ctx.save()
 ctx.translate(128,64)
 const extent=kind==='thuja'?48:fir?56:59
 for(let i=0;i<36;i++){
  const a=i*2.4+random()*.42
  const reach=extent*(1-i/45)*(.82+.18*random())
  const x=Math.cos(a)*reach,z=Math.sin(a)*reach
  const tone=110+i*2.65-15*Math.cos(a)
  const width=fir?4:pine?8:11
  for(let j=0;j<25;j++){
   const t=.36+.64*random(),w=width*(random()-.5)*2
   const px=x*t-w*Math.sin(a),py=z*t+w*Math.cos(a)
   const l=Math.min(255,Math.round(tone+44*random()))
   ctx.fillStyle='rgb('+l+','+l+','+l+')'
   const r=(fir?1.45:3.2)+random()*(fir?1.9:2.4)
   ctx.beginPath()
   ctx.ellipse(px,py,r*(fir?1.67:1),r*.81,a,0,2*Math.PI)
   ctx.fill()
  }
 }
 ctx.restore()
 // The side view keeps its original 256 × 384 resolution.
 ctx.translate(0,128)
 return canvas
}

// Project the same boughs as the medium mesh onto the distant cards.
// The plan view uses local X/Z, and the side profile shares its central
// trunk with the second upright card. Both fit in the existing atlas.
export function winterCrown(kind,branches){
 const canvas=document.createElement('canvas')
 canvas.width=256;canvas.height=512
 const g=canvas.getContext('2d')
 const birch=kind==='birch'
 g.strokeStyle=birch?'#dacfc1':'#8a755e'
 g.lineCap='round'
 function limb(x,y,u,v,width){
  g.lineWidth=width
  g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke()
 }
 const plan=64/planRadius
 const height=y=>128+pixelY(kind,y)
 limb(128,512,128,height(.51),8)
 limb(128,height(.51),128,height(.89),4)
 for(const {start,joint,tip} of branches){
  const [x,y,z]=tip
  const [u,v,w]=joint
  const side=x<0?-1:1
  // Each branch meets the centreline before it bends outwards.
  limb(128,height(start[1]),pixelX(u),height(v),4.2)
  limb(pixelX(u),height(v),pixelX(x),height(y),2.8)
  limb(128,64,128+u*plan,64+w*plan,2.7)
  limb(128+u*plan,64+w*plan,128+x*plan,64+z*plan,2.1)
  for(const sign of [-1,1]){
   const t=sign>0?.6:.82
   const px=x*t+u*(1-t),py=y*t+v*(1-t),pz=z*t+w*(1-t)
   const q=px+side*.15,r=py+(birch?-.09:.1)
   limb(pixelX(px),height(py),pixelX(q),height(r),1.8)
   limb(pixelX(q),height(r),pixelX(q+side*.06),height(r+sign*.035),1.4)
   limb(128+px*plan,64+pz*plan,128+(x-sign*z*.28)*plan,64+(z+sign*x*.28)*plan,1.6)
  }
 }
 const texture=new T.CanvasTexture(canvas)
 texture.colorSpace=T.SRGBColorSpace
 return texture
}

// Painted at startup. Brightness encodes branch occlusion and sunlit tips.
// The same alpha cutout is used by the directional shadow pass.
export function foliage(kind,seed){
 const c=crownAtlas(kind,seed)
 const g=c.getContext('2d')
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const fir=kind==='fir'||kind==='spruce',pine=kind==='pine',spire=kind==='thuja'
 const birch=kind==='birch'
 function limb(x,y,u,v,r){
  g.strokeStyle=birch?'#eee8df':'#8a725d'
  g.lineWidth=r;g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke()
 }
 function tuft(x,y,w,h,tone){
  for(let k=0;k<37;k++){
   const a=rand()*6.283,d=Math.sqrt(rand()),dx=Math.cos(a)*d,dy=Math.sin(a)*d
   const l=Math.round(Math.min(255,Math.max(45,tone+rand()*55-45*dy-20*dx)))
   g.fillStyle='rgb('+l+','+l+','+l+')'
   const r=.10+rand()*.23
   g.beginPath();g.ellipse(x+dx*w,y+dy*h,w*r,h*r,0,0,6.284);g.fill()
   for(let j=0;j<4;j++)g.fillRect(x+dx*w+(rand()-.5)*w*.67,y+dy*h+(rand()-.5)*h*.67,2+rand()*2,2+rand()*2)
  }
 }
 const trunk=birch?7:pine?8:10
 limb(128,384,129,pixelY(kind,.91),trunk)
 limb(129,pixelY(kind,.91),128,pixelY(kind,.99),2)
 if(fir||spire){
  // Follow the same tiers, taper and descending boughs as the 3D models.
  const spruce=kind==='spruce'
  for(let i=0;i<11;i++){
   const u=i/11
   const y=spire?.14+.76*u:spruce?.225+.775*u:.19+.81*u
   const spread=spire?Math.sin(.53+u*2.51)**.48:(1-u)**(spruce?.88:.68)
   for(const side of [-1,1]){
    const len=spread*(spire?.8+rand()*.23:.67+rand()*.4)
    const drop=spread*(spire?-.04:spruce?.108:.045)
    const offset=spire?0:.013*Math.sin(i*3.2+side)
    for(let j=0;j<7;j++){
     const t=j/6
     const x=side*len*t
     const width=spire?22:5+9*spread
     const depth=spire?34:6+10*spread
     const lift=spire?0:.018*Math.sin(j*1.3+side)*spread
     const tone=spire?98+u*41+t*31:125+u*42+t*40
     tuft(pixelX(x),pixelY(kind,y+offset-drop*t+lift),width,depth,tone)
    }
   }
  }
  tuft(128,pixelY(kind,.956),spire?22:10,18,148)
 }else{
  // Both the height of the first branch and the tip's curvature matter
  // when a flat pine crown turns into the rounded shape of a deciduous one.
  for(let i=0;i<29;i++){
   const u=i/29,a=i*2.4,r=.72*(1-.56*u)
   const x=Math.cos(a)*r
   const y=(pine?.62:birch?.47:.51)+(pine?.31:.4)*u
   const spread=pine?.48:.53
   limb(128,pixelY(kind,y-(pine?.12:.26)),pixelX(x),pixelY(kind,y),3)
   for(let j=0;j<6;j++){
    const dx=(rand()-.5)*spread*1.2,dy=(rand()-.5)*(pine?.08:.21)
    const width=20+rand()*10
    const depth=pine?19:birch?36:31
    tuft(pixelX(x+dx),pixelY(kind,y+dy),width,depth,109+u*49+dy*105+rand()*25)
   }
  }
  tuft(128,pixelY(kind,.89),40,pine?36:52,153)
 }
 const tex=new T.CanvasTexture(c)
 tex.colorSpace=T.SRGBColorSpace
 applyLeafMips(tex,.36,[0,.25,1])
 const mat=new T.MeshLambertMaterial({map:tex,alphaTest:.36,side:T.DoubleSide})
 mat.userData.crown=true
 mat.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_begin>',`
   #include <normal_fragment_begin>
   normal *= faceDirection;
   // The same rounded lighting as the 3D crowns, across the card.
   vec3 crownUp=mat3(viewMatrix)*vec3(0.,1.,0.);
   normal=normalize(normal*.55+crownUp*.6);
   ${fir?'normal=normalize(normal+mat3(viewMatrix)*vec3(0.,.62,0.));':''}
  `)
 }
 return mat
}

// Keep six triangles per tree. The horizontal card fills the gap
// between the two profiles when the camera looks down on the forest.
export function crownMesh(kind){
 const pos=[],uv=[],norm=[],ids=[]
 // All three cards share the same trunk axis, including at crown height.
 const top=crownHeight(kind)
 for(let i=0;i<2;i++){
  const a=i*Math.PI/2,x=Math.cos(a),z=Math.sin(a),k=pos.length/3
  for(const y of [0,1])for(const s of [-1,1]){
   pos.push(x*s*halfWidth,y*top,z*s*halfWidth);uv.push((s+1)/2,y*.75)
   norm.push(s*x-z*.45,.16+.52*y,s*z+x*.45)
  }
  ids.push(k,k+1,k+2,k+2,k+1,k+3)
 }
 const height=kind==='spruce'||kind==='fir'?.46:kind==='pine'?.78:.73
 for(const z of [-1,1])for(const x of [-1,1]){
  pos.push(x*planRadius,height,z*planRadius)
  uv.push(.5+x*.25,.875-z*.125)
  norm.push(.25*x,.91,.25*z)
 }
 ids.push(8,10,9,9,10,11)
 const g=new T.BufferGeometry()
 for(const [name,v,n] of [['position',pos,3],['uv',uv,2],['normal',norm,3]])g.setAttribute(name,new T.Float32BufferAttribute(v,n))
 g.setIndex(ids)
 return g
}
