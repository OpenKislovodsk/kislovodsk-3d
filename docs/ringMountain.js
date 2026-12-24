import * as T from './three.module.min.js'

const {sin,cos,hypot,PI}=Math
const centerX=-2111,centerZ=-4613
// The ring is at the south end of a north-northwest spur.
const bearing=.245,along=Math.sqrt(1-bearing*bearing)
const world=(u,v)=>[centerX+u*bearing-v*along,centerZ+u*along+v*bearing]
const mix=(a,b,t)=>a+(b-a)*t
const clamp=(x,lo,hi)=>Math.min(hi,Math.max(lo,x))

// Silhouette in the ridge plane, measured from the centre of the opening.
const outline=[
 [-67,2.4],[-59,3.1],[-50,4.4],[-44,4.1],[-39,4.7],[-34,4.6],[-29,5.3],
 [-25,4.5],[-21,4.8],[-16,5.4],[-12,5.1],[-8,6.4],[-4,6.25],[.5,5.9],
 [4.2,5.4],[7.1,3.75],[8.6,1.25],[9.45,-2.7],[8.5,-8.4],
 [-12,-9.6],[-35,-9.1],[-59,-8.1],[-68,-5.3]
]
const grottoes=[[-10,-.15,3.0,2.2,.69],[-17,-1.2,3.25,2.75,.76],[-25,-.6,3.7,2.9,.78],
 [-35,-.55,3.6,2.55,.65],[-45,-.3,3,2.45,.66],[-54,-.95,3.2,2.65,.61]]
function outerRadius(x,y){
 let radius=Infinity
 for(let i=0;i<outline.length;i++){
  const [u,v]=outline[i],[a,b]=outline[(i+1)%outline.length]
  const du=a-u,dv=b-v,det=x*dv-y*du
  if(Math.abs(det)<1e-9)continue
  const t=(u*dv-v*du)/det,k=(u*y-v*x)/det
  if(t>0&&k>=0&&k<=1)radius=Math.min(radius,t)
 }
 return radius
}

export function ringMountain(scene,height){
 const position=[],colors=[],indices=[],segments=180,wallSteps=24,tubeSteps=12
 const base=height(centerX,centerZ)
 const sandstone=new T.Color('#be9a73'),dark=new T.Color('#6f513c'),light=new T.Color('#ded0a8')
 const rock=new T.Color()
 // One watertight surface: west wall, tunnel, east wall and the exposed crest.
 const sections=[]
 for(let j=0;j<wallSteps;j++)sections.push([1,1-j/wallSteps])
 for(let j=0;j<=tubeSteps;j++)sections.push([cos(PI*j/tubeSteps),0])
 for(let j=1;j<=wallSteps;j++)sections.push([-1,j/wallSteps])
 for(let j=1;j<10;j++)sections.push([-cos(PI*j/10),1])
 for(const [side,wall] of sections)for(let j=0;j<segments;j++){
  const angle=2*PI*j/segments,cs=cos(angle),sn=sin(angle)
  const rim=1+.039*sin(3*angle+.6)+.021*cos(5*angle)+.012*sin(9*angle)
  const lip=Math.abs(side)**1.8
  const radius=outerRadius(cs,sn),spread=wall**1.35
  let u=mix(4.03*cs*rim*(.94+.09*lip)+.32*sn,radius*cs,spread)
  let y=mix(4.79*sn*rim*(.94+.09*lip),radius*sn,spread)
  // Bedding is slightly slanted. Its broad ledges survive below the fine grain.
  const grain=y-.045*u+.16*sin(u*.64)
  const bed=.56*sin(grain*2.4)+.27*sin(grain*5.6)+.12*sin(grain*11.2)+.05*sin(grain*23)
  const change=.10*sin(u*3.85+y*2.2)+.07*cos(u*5.7-y*4.3)
  u+=spread*(.24*sin(u*.8+y*.62)+change)
  y+=spread*(.19*sin(u*.85)+.21*bed+change)
  const slope=(height(...world(u,0))-base)*T.MathUtils.smoothstep(Math.abs(u),6,39)
  let hollow=0
  for(const [x,h,w,r,depth] of grottoes){
   const distance=((u-x)/w)**2+((y-h)/r)**2
   hollow+=depth*Math.exp(-1.05*distance**1.4)
  }
  hollow=clamp(hollow,0,.83)*T.MathUtils.smoothstep(wall,0,.35)
  const thick=1.72+4.6*wall+(1.05*bed+.36*sin(u*.41))*wall
  const taper=1-.54*T.MathUtils.smoothstep(-u,37,68)
  const depth=side*Math.max(.9,thick*(side>0?1-hollow:1-.28*hollow)*taper)
   +wall*(.9*sin(u*.17)+.42*cos(y*.71+u*.25))
  const [x,z]=world(u,depth),ground=height(x,z)-base
  const join=T.MathUtils.smoothstep(-y,4.25,8.3)*T.MathUtils.smoothstep(wall,.64,1)
  const edge=wall**4*(1-side*side)
  const erosion=.65*sin(u*.38+side*2.7)+.27*sin(u*1.9-side*6.1)+.15*cos(u*4.7+side*9.4)
  const cap=5.35+y+slope+edge*erosion
  const h=mix(cap,Math.min(cap,ground-1.35),join)
  position.push(x-centerX,h,z-centerZ)
  const weather=.30*bed+.13*sin(u*1.8+y*.74)+.075*cos(u*5.2-y*8.5)
  const shelter=.93*hollow+(1-lip)*.42*(1-wall)
  rock.copy(sandstone).lerp(light,clamp(.14+weather+.14*sin(depth*1.14+u*.82),0,.56)).lerp(dark,clamp(shelter-.16*bed,0,.78))
  colors.push(rock.r,rock.g,rock.b)
 }
 for(let i=0;i<sections.length;i++)for(let j=0;j<segments;j++){
  const a=i*segments+j,b=i*segments+(j+1)%segments,c=((i+1)%sections.length)*segments+j,d=c-j+(j+1)%segments
  indices.push(a,b,c,b,d,c)
 }
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(position,3))
 geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 geometry.setIndex(indices)
 geometry.computeVertexNormals()
 const material=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 material.customProgramCacheKey=()=> 'koltso-sandstone'
 material.onBeforeCompile=shader=>{
  const varying='varying vec3 vSandstone;\n'
  shader.vertexShader=varying+shader.vertexShader.replace('#include <begin_vertex>',
   '#include <begin_vertex>\nvSandstone=position;')
  shader.fragmentShader=varying+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec3 p=vSandstone;
   float spread=length(fwidth(p));
   float streak=p.y-.048*p.z+.13*sin(.89*p.z)+.075*sin(1.94*p.z+.8*p.x);
   float seam=1.-smoothstep(.1,.35,abs(sin(streak*5.1)));
   float stone=sin(p.x*4.5+p.z*3.6)*cos(p.y*8.3-p.z*2.5);
   float grit=fract(sin(dot(floor(p*32.),vec3(12.99,78.11,37.72)))*43758.55)-.5;
   float variation=.12*stone*(1.-smoothstep(.05,.33,spread))-.22*seam*(1.-smoothstep(.045,.26,spread));
   diffuseColor.rgb*=1.+variation+grit*.20*(1.-smoothstep(.02,.061,spread));
  `)
 }
 const cliff=new T.Mesh(geometry,material)
 cliff.name='Гора Кольцо'
 cliff.position.set(centerX,base,centerZ)
 cliff.castShadow=cliff.receiveShadow=true
 scene.add(cliff)
 return cliff
}

const clearing=[
 [-2225,-4708],[-2151,-4720],[-2095,-4726],[-2037,-4721],[-1996,-4684],[-2017,-4616],
 [-2036,-4550],[-2071,-4505],[-2119,-4487],[-2165,-4497],[-2221,-4528],[-2247,-4545]
]
export function ringClearing(x,z){
 if(x< -2250||x> -1996||z< -4726||z> -4487)return false
 let inside=false
 for(let i=0,j=clearing.length-1;i<clearing.length;j=i++){
  const [a,b]=clearing[i],[c,d]=clearing[j]
  if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)inside=!inside
 }
 return inside
}

// Path indices can shift when runtime preparations remove unrelated paths.
const approach='-2110,-4616,-2113,-4614'
const ringPaths=new Set([approach,'-2135,-4609,-2124,-4599','-2121,-4607,-2146,-4636',
 '-2094,-4712,-2097,-4696','-2242,-4688,-2255,-4690','-2094,-4712,-2088,-4721','-2105,-4596,-2087,-4600'])
const key=line=>line.slice(0,4).join()
export function isRingPath(line){return ringPaths.has(key(line))}
export function addRingPaths(add,paths){
 for(const [width,,line] of paths){
  const start=key(line)
  if(!ringPaths.has(start))continue
  add(line,start===approach?'#988567':'#8c815d',width*(start===approach?.93:.63))
 }
}

const plaza=[
 [-2246,-4543],[-2224,-4546],[-2219,-4567],[-2227,-4583],[-2220,-4628],[-2214,-4661],
 [-2209,-4682],[-2213,-4690],[-2224,-4695],[-2236,-4698],[-2246,-4693],[-2249,-4683],
 [-2246,-4661],[-2247,-4634],[-2246,-4602]
]
const parkingIsland=[
 [-2241,-4580],[-2236,-4577],[-2233,-4592],[-2229,-4612],[-2231,-4622],[-2236,-4621],[-2239,-4600]
]
export function paintRingGround(c,real,fine){
 function patch(points,color){
  c.fillStyle=color;c.beginPath()
  for(const [x,z] of points)c.lineTo(x,z)
  c.closePath();c.fill()
 }
 c.save()
 // Paving widens around the visitor area, with an elongated planted island.
 patch(plaza,real?'#888781':'#aaa79f')
 patch([[-2248,-4663],[-2214,-4663],[-2209,-4682],[-2213,-4690],[-2224,-4695],
  [-2236,-4698],[-2246,-4693],[-2249,-4683]],real?'#b6a58d':'#d0c0aa')
 patch(parkingIsland,'#beb09a')
 patch([[-2239,-4582],[-2236,-4581],[-2231,-4613],[-2232,-4619],[-2235,-4618]],'#81885c')
 const roundPaving=[-2227,-4680]
 c.fillStyle='#c9c3b5';c.beginPath();c.arc(...roundPaving,3.9,0,2*PI);c.fill()
 if(fine){
  c.strokeStyle='#d2d0c4';c.lineWidth=.12
  for(let z=-4650;z<=-4635;z+=2.66){
   c.beginPath();c.moveTo(-2244.5,z);c.lineTo(-2239.25,z);c.stroke()
  }
  for(let z=-4562;z<=-4551;z+=2.72){
   c.beginPath();c.moveTo(-2226.3,z);c.lineTo(-2222.1,z);c.stroke()
  }
 }
 c.restore()
}

export function ringSite(studio,height){
 studio.level('land',1700)
 // Thin sandstone ledges and loose blocks under the west face.
 for(let i=0;i<43;i++){
  if(i%5===3||i%7===2)continue
  const u=7.5-i*1.62,v=7.1+2.35*sin(i*1.84)+1.08*cos(i*.35)
  if(Math.abs(u)<5.7)continue
  const [x,z]=world(u,v),h=height(x,z)
  const out=studio.place(x,h-.31,z,-.86+.48*sin(i))
  out.part('stone',0,.51,0,1.8+i%4*.41,.66+i%3*.25,1.6+i%5*.21,
   i%3?'#a68a6b':'#c0a17d',.6*sin(i*.82))
  if(i%3===0)out.part('stone',-.37,.14,1.8,1.12,.61,1.72,'#90795e',i)
 }
 for(const [x,z,w] of [[-2200,-4679,2.9],[-2169,-4688,2.1],[-2147,-4654,2.6],[-2149,-4587,3.8],
  [-2124,-4569,2.7],[-2087,-4648,2.5],[-2058,-4610,3],[-2120,-4521,4.1],[-2169,-4556,2.65],
  [-2235,-4619,1.6],[-2236,-4606,1.65],[-2236,-4597,1.42],[-2237,-4589,1.44]]){
  studio.place(x,height(x,z),z).part('hedge',0,w*.16,0,w,w*.65,w*.8,'#68754b',x)
 }
 // The small roofed stalls follow the documented paved arc at the trailhead.
 studio.level('public',1450)
 for(const [x,z,a] of [[-2245,-4687,.95],[-2242,-4692,.69],[-2237,-4695,.22],[-2232,-4695,-.05],
  [-2227,-4694,-.19],[-2222,-4692,-.31],[-2217,-4689,-.61],[-2213,-4685,-.99]]){
  const out=studio.place(x,height(x,z),z,a)
  out.box(0,.12,0,4.15,.4,2.57,'#968670')
  out.box(0,1.16,-.86,4.02,2.26,.28,'#81735f')
  out.box(0,2.42,0,4.63,.19,3.08,'#e1d1b6',0,0,0,-.10)
  for(const s of [-1,1]){
   out.box(s*1.86,1.21,.93,.14,2.31,.16,'#756452')
   out.box(s*1.87,1.13,-.03,.17,2.25,2.05,'#a68d73')
  }
  out.box(0,.91,.98,3.92,.14,.39,'#8e7356')
 }
 studio.level('land')
}
