import * as T from './three.module.min.js'

const {PI,sin,cos,hypot,ceil}=Math
const stone='#ae8961',trim='#cdb08a',dark='#44392e',roof='#755249',glass='#374345'
const mix=(a,b,t)=>a+(b-a)*t
export const castleBuildings=new Set([270,271,1818,4768])

const bend=[-4498,397,-4479,385,-4458,373,-4434,368,-4411,369,-4392,368,-4376,363,-4363,353,-4355,343,-4351,332,-4351,322]
const upperChannel=[-4351,322,-4359,310,-4371,301,-4386,292,-4396,281,-4403,267,
 -4410,245,-4418,230,-4424,210,-4422,192,-4418,176,-4414,157]

// The river runs between the hotel terrace and the street, then joins
// the existing short link at the bend.
export function castleWater(map){
 const reach=map.w.find(([,line])=>line.at(-2)===bend[0]&&line.at(-1)===bend[1])
 if(!reach)return
 const link=map.w.find(([,line])=>line[0]===-4336&&line[1]===327)
 if(link)link[0]='Аликоновка'
 reach[0]='Аликоновка'
 reach[1].push(...bend.slice(2))
 map.w.push(['Аликоновка',upperChannel.slice(),.82])
}

export function castleTreeClear(x,z){
 if(x< -4505||x> -4340||z<152||z>403)return false
 for(const channel of [bend,upperChannel])for(let i=2;i<channel.length;i+=2){
  const u=channel[i-2],v=channel[i-1],dx=channel[i]-u,dz=channel[i+1]-v
  const t=T.MathUtils.clamp(((x-u)*dx+(z-v)*dz)/(dx*dx+dz*dz),0,1)
  if(hypot(x-u-t*dx,z-v-t*dz)<4.4)return true
 }
 return false
}

export function castleCrossings(){
 return [[-4387,353,-4379,369,2.8],[-4383,304,-4370,295,3.5]].map(([x,z,u,v,width])=>{
  const length=hypot(u-x,v-z)
  return {x:(x+u)/2,z:(z+v)/2,dx:(u-x)/length,dz:(v-z)/length,half:length/2,width,road:false,castle:true}
 })
}

const crest=[
 [-4549,197,23],[-4530,217,20],[-4509,244,16],[-4497,258,19],[-4490,273,18],
 [-4486,287,14],[-4490,304,11],[-4500,318,10],[-4528,335,8],[-4560,349,4]
]
export function castleCliff(scene,height){
 const positions=[],colors=[],indices=[],rows=12
 const pale=new T.Color('#aa9b80'),rust=new T.Color('#8f765b'),basalt=new T.Color('#625b4d'),lichen=new T.Color('#77805e')
 const color=new T.Color()
 let column=0
 for(let i=1;i<crest.length;i++){
  const [a,b,high]=crest[i-1],[c,d,upper]=crest[i],count=ceil(hypot(c-a,d-b)/2)
  for(let k=i===1?0:1;k<=count;k++){
   const t=k/count,z=mix(b,d,t),ridge=mix(a,c,t)
   const erosion=.82*sin(z*.41)+.67*sin(z*.9)+.31*cos(z*1.73)
   const cleft=(Math.max(0,sin(z*.51+.6))**12)*3.2
   const crown=height(ridge,z)+mix(high,upper,t)+2.4*sin(z*.22)+1.15*sin(z*.75)-cleft
   const pockets=1-.70*Math.exp(-((z-244)**2)/25)-.81*Math.exp(-((z-316)**2)/39)
   const taper=T.MathUtils.smoothstep(z,197,223)*(1-T.MathUtils.smoothstep(z,328,349))*pockets
   for(let j=0;j<rows;j++){
    const q=j/(rows-1)
    // Rounded contact at the grassy shoulder and recessed seams between beds.
    const [u,down]=q<.70?[mix(-29,1,q/.70),0]:[mix(1,17,(q-.70)/.30),(q-.70)/.30]
    const spill=T.MathUtils.smoothstep(q,0,.70)
    const strata=.66*sin(j*2.5+z*.21)+.34*sin(j*4.9+z*.58)
    const shelf=sin(j*2.11+.07*z)*1.52+sin(j*4.73+.17*z)*.59
    const x=ridge+u+spill*(erosion+.72*strata+shelf-cleft*(1-down))
    const ground=height(x,z)
    const wall=mix(crown,ground-1,down**.57)
    const shoulder=mix(ground-.75,wall,spill)
    const y=mix(ground-.42,shoulder,taper)+.24*sin(z*.65+j*2)*spill*taper
    positions.push(x,y,z)
    color.copy(pale).lerp(rust,.24+.21*sin(y*1.23+z*.09))
    color.lerp(basalt,T.MathUtils.clamp(.2+.27*sin(y*2.38+.10*z)-.19*strata,.04,.72))
    color.lerp(lichen,.46*(1-spill)+.23*down)
    colors.push(color.r,color.g,color.b)
    if(column&&j){
     const p=column*rows+j
     indices.push(p-rows-1,p-rows,p-1,p-1,p-rows,p)
    }
   }
   column++
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 g.setIndex(indices);g.computeVertexNormals()
 const m=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 m.customProgramCacheKey=()=> 'alikonovka-limestone'
 m.onBeforeCompile=shader=>{
  const varying='varying vec3 vCliff;\n'
  shader.vertexShader=varying+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvCliff=position;')
  shader.fragmentShader=varying+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec3 p=vCliff;
   float fade=1.-smoothstep(.06,.36,length(fwidth(p)));
   float bed=p.y+.05*p.z+.13*sin(p.z*.61+p.x*.31);
   float joint=abs(sin(bed*4.2));
   float chips=sin(p.x*7.1+p.z*1.37)*cos(p.z*2.17+p.y*5.8);
   diffuseColor.rgb*=1.+fade*(.15*chips-.16*(1.-smoothstep(.1,.37,joint)));
  `)
 }
 const mesh=new T.Mesh(g,m)
 mesh.name='Скальный мыс Аликоновского ущелья'
 mesh.castShadow=mesh.receiveShadow=true
 scene.add(mesh)
 return mesh
}

function masonry(m){
 m.name='alikonovka-masonry'
 m.customProgramCacheKey=()=>m.name
 m.onBeforeCompile=shader=>{
  const varying='varying vec2 vBlockFace;\n'
  shader.vertexShader=varying+shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   vec3 size=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
   vec3 p=position*size;
   vBlockFace=vec2(abs(normal.x)>.5?p.z:p.x,p.y);`)
  shader.fragmentShader=varying+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec2 p=vBlockFace;
   const vec2 block=vec2(.61,.28);
   p.x+=mod(floor(p.y/block.y),2.)*block.x*.5;
   vec2 i=floor(p/block),f=fract(p/block);
   float edge=min(min(f.x,1.-f.x),min(f.y,1.-f.y));
   float fade=1.-smoothstep(.06,.23,length(fwidth(p)));
   float tint=fract(sin(dot(i,vec2(32.7,89.4)))*43136.9)-.5;
   diffuseColor.rgb*=1.+fade*(tint*.25-(1.-smoothstep(.04,.09,edge))*.34);
  `)
 }
}

function opening(p,x,y,z,w,h,door=false){
 const pane=door?'#40352b':glass,top=y+h-w*.76
 p.box(x,(y+top)/2,z,w,top-y,.063,pane,0,0,door?0:1)
 for(let i=0;i<8;i++){
  const t=i/8,next=(i+1)/8
  const radius=t=>w*.5*(1-t**2.1)
  const a=top+t*w*.76,b=top+next*w*.76
  p.box(x,(a+b)/2,z,2*radius((t+next)/2),b-a+.012,.069,pane,0,0,door?0:1)
  for(const side of [-1,1])p.rod(x+side*radius(t),a,z+.053,x+side*radius(next),b,z+.053,.15,trim)
 }
 for(const side of [-1,1])p.box(x+side*w/2,(top+y)/2,z+.041,.14,top-y,.15,trim)
 p.box(x,y+.06,z+.095,w+.35,.17,.41,trim)
 if(!door)p.box(x,y+h*.42,z+.06,.073,h*.84,.06,dark)
}

function roofedWing(p,w,d,h,rise,tint=stone){
 p.box(0,h/2-1,0,w,h+2,d,tint)
 p.box(0,.4,0,w+.16,1.15,d+.12,'#8b795f')
 p.box(0,h-.18,0,w+.44,.26,d+.45,trim)
 for(const side of [-1,1]){
  const z=side*d/4,angle=side*Math.atan2(rise,d/2)
  p.box(0,h+rise/2,z,w+.59,.19,hypot(rise,d/2)+.43,roof,0,0,0,angle)
  const front=side>0?p:p.frame(0,0,0,PI)
  for(let x=-w/2+2.2;x<=w/2-1.6;x+=3.07)opening(front,x,h>7?3.84:1.26,d/2+.025,.96,h>7?1.82:2.0)
 }
 for(const side of [-1,1]){
  const q=p.frame(side*w/2,0,0,-side*PI/2)
  for(let i=0;i<8;i++)q.box(0,h+(i+.46)*rise/8,.02,d*(1-i/8),rise/8+.016,.2,tint)
 }
}

function squareTower(p,w,d,h){
 p.box(0,h/2-1.1,0,w,h+2.2,d,stone)
 p.box(0,h-.36,0,w+.49,.34,d+.49,trim)
 for(let j=0;j<4;j++){
  const q=p.frame(0,0,0,PI*j/2)
  const along=j%2?d:w,normal=j%2?w:d
  for(let i=0;i<Math.floor(along/1.11);i++)q.box(-along/2+.63+1.11*i,h+.28,normal/2,.57,.98,.42,stone)
  opening(q,0,h-3.62,normal/2+.034,.68,1.42)
 }
}

function roundTower(p,r,h){
 p.cyl(0,h/2-.8,0,2*r,h+1.6,stone)
 p.cyl(0,h-.21,0,2*r+.56,.47,trim)
 p.cyl(0,.36,0,2*r+.32,.47,'#8f775f')
 for(let i=0;i<14;i++){
  const angle=2*PI*i/14,q=p.frame(0,0,0,angle)
  q.box(0,h+.45,r-.02,.77,1.12,.55,stone)
  q.box(0,h+1.05,r-.02,.89,.12,.64,trim)
  if(i%3===0)opening(q,0,h-4.51,r+.019,.51,1.63)
 }
}

export function castleComplex(art,height){
 const at=(x,z,a=0)=>art.place(x,height(x,z),z,a,1,masonry)
 art.level('public',2350)
 const wing=at(-4394,298,1.40)
 roofedWing(wing,29.3,8.45,7.2,2.6)
 squareTower(at(-4399,282,.18),5.1,4.9,8.8)
 squareTower(at(-4389,294,.19),4.1,3.75,9.75)
 const main=at(-4387.6,322,1.47)
 roofedWing(main,18.8,8.8,9.05,2.85,'#bb9a73')
 roundTower(at(-4381.75,330,.87),3.35,12.25)
 const entrance=main.frame(1.5,0,-4.53,PI)
 opening(entrance,0,0,.09,2.63,3.42,true)
 for(let i=0;i<5;i++)entrance.box(0,-.65+i*.143,1.62-i*.27,3.84,.39+i*.17,.54,trim)
 roofedWing(at(-4411,256,1.09),43,9,5.82,2.48,'#a88b6b')
 roofedWing(at(-4425,343,-.46),37.7,9,5.72,2.68,'#a68967')
 const shop=at(-4377,261,1.29)
 roofedWing(shop,18.4,7.18,3.38,1.97,'#aa8052')
 opening(shop.frame(0,0,-3.61,PI),3.1,.06,.04,1.55,2.45,true)
 // The near bank has an open terrace with pale metal canopy panels.
 const deck=at(-4378.8,343.9,-.30)
 deck.cyl(0,-.66,0,14.6,2.26,'#8f8064')
 deck.cyl(0,.49,0,14.2,.32,trim)
 for(let i=0;i<10;i++){
  const q=deck.frame(0,0,0,i*PI/5)
  q.box(0,1.12,6.61,4.26,1.04,.41,stone)
  q.box(0,1.69,6.61,4.32,.15,.56,trim)
  q.box(0,2.87,6.39,.21,2.6,.21,dark)
 }
 deck.part('spire',0,4.49,0,15.12,2.11,15.12,'#b0aba2')
 deck.cyl(0,5.74,0,.14,.54,dark)
 for(const [x,z,a,len] of [[-4405,358,-.16,18],[-4393,356,-.14,7],[-4370,318,-1.1,8.3]]){
  const q=at(x,z,a)
  q.box(0,.3,0,len,1.08,.66,stone)
  q.box(0,.9,0,len+.13,.17,.78,trim)
  for(let i=-len/2+.52;i<len/2;i+=2.35)q.box(i,1.03,0,.65,1.62,.82,stone)
 }
 art.level('trees',1450)
 for(const [x,z,h,w] of [[-4391,341,14,6.3],[-4400,343,12.7,6.1],[-4404,315,10.2,4.8],[-4406,284,11.5,5.5],
  [-4422,286,14,6.8],[-4372,348,8.6,4.5],[-4390,279,8.4,4.2]]){
  const p=art.place(x,height(x,z),z)
  p.cyl(0,h*.43,0,w*.082,h*.88,'#625440')
  for(let i=0;i<5;i++){
   const size=w*(1-i*.165)
   p.part('spire',0,h*(.43+.13*i),0,size,h*.36,size,i%2?'#274b37':'#33553b',i)
  }
 }
 art.level('trees',1800)
 for(const [x,z,high] of crest.slice(2,-2)){
  const y=height(x,z)+high
  for(let i=0;i<3;i++){
   const px=x-4.1-i*3.3,pz=z+(i%2?3.1:-1.8)
   const h=1.7+(i%2)*.8
   const p=art.place(px,Math.max(height(px,pz),y-i*2.65-4.63),pz,i)
   p.part('hedge',0,.18,0,3.7,h,3.1,i%2?'#55663e':'#4c603a')
  }
 }
 art.level('land',1700)
 // Boulder by the north entrance and water-worn blocks at the accessible bend.
 for(const [x,z,w,h,dep] of [[-4372.5,277,6.2,3.36,4.3],[-4359,345,2.8,1.25,1.9],[-4368,356,2.4,.85,2.25],
  [-4399,369,2.6,1.28,2.1],[-4413,370,3.2,1.38,2.8],[-4440,371,3.3,1.2,2.2]]){
  art.place(x,height(x,z),z,-.46).part('stone',0,h*.4,0,w,h,dep,'#81735c',.29,.12)
 }
 art.level('land')
}

export function addCastleGround(add){
 add([-4384,272,-4371,268,-4362,274,-4360,288,-4372,300,-4384,295],'#9f9889')
 add([-4408,323,-4394,332,-4384,333,-4370,338,-4370,348,-4387,351,-4408,353,-4416,356,-4428,354],'#b6a589')
 add([-4391,346,-4387,352,-4381,364,-4379,369],'#c1b198',2.4)
 add([-4387,306,-4376,299,-4365,291],'#c1b198',3.0)
}
