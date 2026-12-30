import * as T from './three.module.min.js'
import {channelDistance} from './honeyTerrain.js?v=21200'

// The larger falls are located by surveyed points. The two minor drops on
// the same channels are placed approximately using photographs of each reach.
export const honeyFalls=[
 {name:'Большой Медовый',x:-10661,z:1906,h:18,w:2.45,a:2.42},
 {name:'Малый Медовый',x:-10668,z:1898,h:5.8,w:1.55,a:2.7},
 {name:'Жемчужный',x:-10683,z:1815,h:5.2,w:3.45,a:-2.48},
 {name:'Шумный',x:-10756,z:1885,h:4.5,w:2.4,a:-2.67},
 {name:'Скрытый',x:-10748,z:1867,h:2.65,w:1.45,a:-.42}
]
const {sin,cos,atan2,ceil,hypot,PI}=Math
const mix=T.MathUtils.lerp

export function registerHoney(atlas,places){
 const rec={code:'honey-falls',n:'Медовые водопады',x:-10694,z:1847,k:'sight',
  r:188,a:-2.21,p:.56,i:places.length,top:5,
  alias:'Аликоновское ущелье Эчки-Баш Большой Медовый Жемчужный Шумный Скрытый стеклянный мост'}
 places.push([rec.n,rec.x,rec.z,rec.k])
 atlas.keys.set(rec.code,rec);atlas.index.set(rec.i,rec);atlas.records.push(rec)
 return rec
}


function ramp(height,x,z,u,v){
 const dx=u-x,dz=v-z,length=hypot(dx,dz)
 const a=height(x,z)+.10,b=height(u,v)+.10
 const up=Math.max(0,height((x+u)/2,(z+v)/2)-Math.min(a,b))+.65
 return {x,z,ux:dx/length,uz:dz/length,length,level:t=>mix(a,b,t)+4*up*t*(1-t)}
}

export function honeyDecks(data,height){
 const spans=data.bridges.map((line,i)=>({...ramp(height,...line[0],...line.at(-1)),glass:i<2}))
 return {spans,at(x,z,margin=0){
  for(const b of spans){
   const dx=x-b.x,dz=z-b.z,s=dx*b.ux+dz*b.uz,across=Math.abs(dz*b.ux-dx*b.uz)
   if(s>=-margin&&s<=b.length+margin&&across<=1.1+margin)return {y:b.level(T.MathUtils.clamp(s/b.length,0,1)),walk:across<.95}
  }
 }}
}

function limestone(scene,art,f,base,x,z){
 const width=f.h>15?19:6.9,height=f.h+.25,deep=f.h>15?4.3:1.7
 const rows=36,cols=44,position=[],colors=[],triangles=[]
 const uX=cos(f.a),uZ=sin(f.a),nX=-uZ,nZ=uX
 const pale=new T.Color('#a99d85'),shade=new T.Color('#625e52'),moss=new T.Color('#576546'),color=new T.Color()
 for(let i=0;i<=rows;i++)for(let j=0;j<=cols;j++){
  const a=i/rows,b=j/cols-.5,side=Math.abs(b)*2
  const u=b*width+sin(a*12+b*14)*.32
  const crest=height*(1-.38*side**3)+.61*sin(b*29)+.25*cos(b*67)
  const ledge=.52*sin(a*59+b*4.6)+.16*cos(a*137+b*12)
  const faults=Math.cos(b*22+sin(a*5))*.45
  const v=-.44-deep*(side**3*.55+a**8*.7)-.13+ledge*.31+faults*.27
  const h=base-1.5+a*(crest+1.5)+ledge*.18
  position.push(x+u*uX+v*nX,h,z+u*uZ+v*nZ)
  color.copy(pale).lerp(shade,T.MathUtils.clamp(.32-.28*ledge+.15*sin(a*203+b*24),0,.75))
  color.lerp(moss,.15+.43*side**2*sin(a*19+b*34)**6+.22*a**6)
  colors.push(color.r,color.g,color.b)
  if(i&&j){const k=i*(cols+1)+j;triangles.push(k-cols-2,k-cols-1,k-1,k-1,k-cols-1,k)}
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(position,3))
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 g.setIndex(triangles);g.computeVertexNormals()
 const wall=new T.Mesh(g,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}))
 wall.castShadow=wall.receiveShadow=true;scene.add(wall)
 const frame=art.place(x,base,z,f.a)
 for(const side of [-1,1]){
  const p=frame.frame(side*width*.48,-.34,-.9)
  p.part('stone',0,.61,0,deep*1.4,2.3,deep*1.2,'#77705e',side*.54)
  p.part('hedge',0,1.0,-.4,deep*1.32,1.7,deep*.8,'#526d48',side)
 }
 return wall
}

function waterfall(scene,art,height,f,index,clock){
 const sideX=cos(f.a),sideZ=sin(f.a),nx=-sideZ,nz=sideX
 const x=f.x,z=f.z
 const base=height(x+2.8*nx,z+2.8*nz)+.28
 const rock=limestone(scene,art,f,base,x-.38*nx,z-.38*nz)
 const positions=[],uvs=[],indices=[],n=12,m=20
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
  const v=j/m,u=i/n
  const spread=f.w*(.64+.31*v+.25*v**4),offset=(u-.5)*spread+sin(v*8+index)*.12
  const flow=.15+v*v*(f.h>12?1.6:2.9)+.05*sin(u*18+v*7)
  positions.push(x+sideX*offset+nx*flow,base+f.h*(1-v),z+sideZ*offset+nz*flow)
  uvs.push(u,v)
  if(i&&j){
   const k=j*(n+1)+i
   indices.push(k-n-2,k-n-1,k-1,k-1,k-n-1,k)
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));g.setIndex(indices)
 const material=new T.ShaderMaterial({
  side:T.DoubleSide,transparent:true,depthWrite:false,
  uniforms:{clock,seed:{value:index},shade:{value:1}},
  vertexShader:`varying vec2 flow; void main(){flow=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`
  varying vec2 flow;
  uniform float clock,seed,shade;
  void main(){
   float column=flow.x+.018*sin(flow.y*11.+seed)+.031*sin(flow.y*4.+seed*3.);
   float streams=.54+.23*sin(column*54.)+.17*cos(column*117.+flow.y*3.);
   float spray=sin(column*37.+flow.y*22.-clock*8.+seed)*.52+sin(column*83.-flow.y*79.+clock*19.)*.24;
   float mist=.23*smoothstep(.79,1.,flow.y);
   float edge=smoothstep(0.,.13,flow.x)*smoothstep(0.,.13,1.-flow.x);
   vec3 water=mix(vec3(.44,.68,.69),vec3(.93,.97,.95),clamp(streams+spray*.3+mist,0.,1.));
   gl_FragColor=vec4(water*shade,edge*clamp(.46+streams*.40+spray*.15+mist,.2,.96));
   #include <colorspace_fragment>
  }`
 })
 const fall=new T.Mesh(g,material)
 fall.name=f.name;fall.renderOrder=2;scene.add(fall)
 const foam=new T.Group(),particles=[]
 const droplet=new T.IcosahedronGeometry(1,0)
 const white=new T.MeshBasicMaterial({color:'#e6f5ec',transparent:true,opacity:.42,depthWrite:false})
 for(let j=0;j<13;j++){
  const p=new T.Mesh(droplet,white);foam.add(p);particles.push(p)
 }
 scene.add(foam)
 return {rock,update(t,night){
  material.uniforms.shade.value=1-.65*night
  white.opacity=.49-.29*night
  for(let j=0;j<particles.length;j++){
   const phase=(j*.377+t*(.62+j%3*.19))%1,a=j*2.399963
   const r=phase*1.44*f.w
   const s=(.13+.17*(j%4)/4)*(1-phase)
   particles[j].position.set(x+nx*(f.h>12?1.9:2.65)+r*cos(a),base+sin(phase*PI)*(.37+.5*(j%3))+.08,z+nz*(f.h>12?1.9:2.65)+r*sin(a))
   particles[j].scale.set(s*1.2,s*.53,s)
  }
 },visible(show){rock.visible=fall.visible=foam.visible=show}}
}

function building(art,height,x,z,a,w,d,storeys,col='#b6a080'){
 const p=art.place(x,height(x,z),z,a),h=3*storeys
 const roof='#594139',wood='#6b4933',trim='#d7bd97'
 p.box(0,h/2-.85,0,w,h+1.7,d,col)
 for(const side of [-1,1]){
  const tilt=side*atan2(2.1,d/2)
  p.box(0,h+1.08,side*d/4,w+.92,.23,hypot(2.1,d/2)+.43,roof,0,0,0,tilt)
  for(let j=0;j<8;j++)p.box(side*w/2,h+(j+.5)*.262,0,.17,.273,d*(1-j/8),col)
  for(let level=0;level<storeys;level++){
   for(let j=-w/2+1.62;j<w/2-1;j+=3.15){
    p.box(j,level*3+1.68,side*(d/2+.035),1.12,1.47,.095,'#3e4b47',0,0,1)
    p.box(j,level*3+.95,side*(d/2+.11),1.38,.115,.25,trim)
    p.box(j,level*3+1.66,side*(d/2+.105),.075,1.37,.058,wood)
   }
   p.box(0,level*3+.39,side*(d/2+.06),w,.21,.14,wood)
  }
 }
}

export function honeyComplex(scene,art,height,data,decks){
 const clock={value:0}
 art.level('land',2300)
 const waterfalls=honeyFalls.map((f,i)=>waterfall(scene,art,height,f,i,clock))
 for(const b of decks.spans){
  const steps=ceil(b.length/1.12),l=b.length/steps,a=atan2(b.uz,b.ux)
  for(let j=0;j<steps;j++){
   const d=(j+.5)*l,p=art.place(b.x+d*b.ux,b.level(d/b.length),b.z+d*b.uz,a)
   const incline=atan2(b.level((j+1)/steps)-b.level(j/steps),l)
   p.box(0,-.10,0,l+.062,.18,2.18,b.glass?'#759a98':'#a38c6f',0,incline)
   for(const side of [-1,1]){
    p.box(0,.45,side*1.03,.085,1.10,.092,'#494b42')
    p.box(0,.94,side*1.03,l+.08,.091,.088,'#535448',0,incline)
    p.box(0,.50,side*1.03,l+.08,.040,.043,'#62675d',0,incline)
    if(b.glass)p.box(0,-.115,side*.8,l+.04,.22,.12,'#525c54',0,incline)
   }
  }
 }
 for(const line of data.steps)for(let i=1;i<line.length;i++){
  const [x,z]=line[i-1],[u,v]=line[i],length=hypot(u-x,v-z),n=ceil(length/.58),a=atan2(v-z,u-x)
  for(let j=0;j<n;j++){
   const t=(j+.5)/n,px=mix(x,u,t),pz=mix(z,v,t),p=art.place(px,height(px,pz),pz,a)
   p.box(0,.035,0,length/n+.055,.20,1.58,'#958977')
  }
 }
 art.level('public',2100)
 art.identify('Медовые водопады')
 building(art,height,-10656,1741,-.63,23,14,2,'#baa789')
 building(art,height,-10688,1757,-.62,32,9.1,1,'#9f8363')
 building(art,height,-10687,1768,-.62,15.5,9.3,1,'#b79a74')
 building(art,height,-10640,1774,-.17,25.6,4.8,1,'#a39077')
 building(art,height,-10567,1723,1.24,24,8.4,1,'#a89777')
 const watch=art.place(-10720,height(-10720,1848),1848,-.31)
 watch.box(0,.07,0,10.5,.2,5.6,'#a08f70')
 for(let i=-2;i<=2;i++)watch.box(i*2.4,.57,2.69,.12,1.2,.13,'#555148')
 for(const y of [.5,1.06])watch.box(0,y,2.69,10.48,.09,.09,'#555148')
 watch.sign(0,1.46,2.76,4.8,.63,'МЕДОВЫЕ ВОДОПАДЫ','#eee5d1','#4d6054',true)
 art.identify(null)
 art.level('trees',2050)
 const paths=[...data.trails,...data.road,...data.steps,...data.bridges]
 for(const [index,line] of data.rivers.entries())for(let i=1;i<line.length;i++){
  const [u,v]=line[i-1],[x,z]=line[i],angle=atan2(z-v,x-u),length=hypot(x-u,z-v)
  if(x< -10915||x> -10518||z<1715||z>2070)continue
  const n=ceil(length/9)
  for(let j=0;j<n;j++)for(const side of [-1,1]){
   const t=(j+.46)/n,k=(i+j*7+index*5)*1.87+side
   const edge=side*(4.8+6.3*(.5+.5*sin(k)))
   const px=mix(u,x,t)-sin(angle)*edge,pz=mix(v,z,t)+cos(angle)*edge
   if(channelDistance(px,pz,paths)<2.95||honeyFalls.some(f=>hypot(px-f.x,pz-f.z)<7))continue
   if(px> -10711&&pz<1785)continue
   const p=art.place(px,height(px,pz),pz,k),h=5.2+(i+j)%7*.82
   p.cyl(0,h*.34,0,.26,h*.71,'#635644')
   p.part('hedge',.63,h*.72,0,3.15+h*.36,h*.58,3.24+h*.31,'#4c6a3e',k)
   p.part('hedge',-.76,h*.61,.23,2.27+h*.29,h*.49,2.8+h*.28,'#607849',k*.34)
  }
 }
 for(let i=0;i<99;i++){
  const z=1758+i*2.61+5*sin(i*3.61)
  const x=(i%3===0?-10813:-10594)-(z-1758)*.31+30*sin(i*1.733)
  if(z<1828&&(x> -10645||x> -10865&&x< -10782)||channelDistance(x,z,paths)<3.0)continue
  const p=art.place(x,height(x,z),z,i*.69),h=5.1+i%8*.91
  p.cyl(0,h*.32,0,.26,h*.67,'#645541')
  p.part('hedge',0,h*.71,0,3.2+h*.26,h*.66,2.8+h*.27,i%3?'#567544':'#43673d',i)
 }
 art.level('land')
 return {rocks:waterfalls.map(f=>f.rock),update(t,night,camera){
  const show=hypot(camera.x+10700,camera.z-1840)<1150
  clock.value=t
  for(const f of waterfalls){f.visible(show);if(show)f.update(t,night)}
 }}
}
