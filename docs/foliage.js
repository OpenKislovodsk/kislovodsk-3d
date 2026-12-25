import * as T from './three.module.min.js'

// Painted at startup. Brightness encodes branch occlusion and sunlit tips.
// The same alpha cutout is used by the directional shadow pass.
export function foliage(kind,seed){
 const c=document.createElement('canvas')
 c.width=256;c.height=384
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
 limb(128,384,129,42,birch?5:7)
 if(fir||spire){
  for(let i=0;i<22;i++){
   const u=i/22,y=(spire?338:298)*(1-u)+18
   const r=(spire?Math.sin(.36+u*2.7)**.63:(1-u)**.75)*91
   for(const s of [-1,1]){
    const len=r*(.72+rand()*.31)
    for(let j=0;j<6;j++){
     const v=j/5
     tuft(128+s*len*v,y+v*len*(spire?-.42:kind==='fir'?.15:.34),9+len*.095,10+len*.084,93+u*41+v*38)
    }
   }
  }
 }else{
  for(let i=0;i<29;i++){
   const u=i/29,a=i*2.4,r=Math.sin(.94+u*2.08)*83
   const x=128+Math.cos(a)*r,y=(pine?132:209)*(1-u)+43+rand()*19
   limb(128,y+64,x,y,3)
   for(let j=0;j<6;j++){
    const dx=(rand()-.5)*39,dy=(rand()-.5)*(pine?18:47)
    tuft(x+dx,y+dy,17+rand()*8,pine?11:birch?32:22,109+u*57-dy*.8+rand()*31)
   }
  }
 }
 const tex=new T.CanvasTexture(c)
 tex.colorSpace=T.SRGBColorSpace
 const mat=new T.MeshLambertMaterial({map:tex,alphaTest:.36,side:T.DoubleSide})
 mat.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nnormal *= faceDirection;')
 }
 return mat
}

// Lean the three crowns apart so the tree also has volume from above.
// Six triangles per tree. A two-sided card has one shared lighting normal.
export function crownMesh(kind){
 const pos=[],uv=[],norm=[],ids=[]
 const lean=kind==='thuja'?.44:.64
 for(let i=0;i<3;i++){
  const a=i*Math.PI*2/3,x=Math.cos(a),z=Math.sin(a),k=pos.length/3
  for(const y of [0,1])for(const s of [-1,1]){
   const offset=(y-.44)*lean
   pos.push(x*s*1.16-z*offset,y,z*s*1.16+x*offset);uv.push((s+1)/2,y)
   norm.push(s*x-z*.45,.16+.52*y,s*z+x*.45)
  }
  ids.push(k,k+1,k+2,k+2,k+1,k+3)
 }
 const g=new T.BufferGeometry()
 for(const [name,v,n] of [['position',pos,3],['uv',uv,2],['normal',norm,3]])g.setAttribute(name,new T.Float32BufferAttribute(v,n))
 g.setIndex(ids)
 return g
}
