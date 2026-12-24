// Нижний парк. Берег привязан к снимку и контуру водоёма в map.json;
// декор павильона выполнен по фотографиям национального парка и города.
import * as T from './three.module.min.js'

const {sin,cos,hypot,PI,ceil,max,min}=Math
const stone='#c9b493',cap='#e5d7b9',iron='#484741',roof='#909c9e'
const masonry=['#857d6a','#afa38a','#b5a88e','#968c76','#a19680']
const glassColors=['#b52c35','#2e4b9b','#e4ded3','#605242']
const shoreline=[[20.7,734.4],[33.4,746.7],[30,752.5],[27,754],[24,749],[18.2,750.6],
 [12.8,754],[6.5,761],[2.2,766.3],[-2.1,767.2],[-3.4,765.2],[-1.2,760.3],[2.2,753.9],[9.8,748]]
// The oblique satellite shadow displaces the roof. The footprint sits on
// the straight end of the pond, behind its coping, as seen from the water.
const pavilion=[28.72,738.79,Math.atan2(12.3,12.7)]
// Straight pavilion-side coping and the rounded, irregular ends visible from
// the viewing walk. The quadratics round survey vertices without overshoot.
export const mirrorPondOutline=shoreline.flatMap(([x,z],i)=>{
 const prev=shoreline[(i+shoreline.length-1)%shoreline.length],next=shoreline[(i+1)%shoreline.length]
 const t=i<2?.085:.27
 const a=[x+(prev[0]-x)*t,z+(prev[1]-z)*t],b=[x+(next[0]-x)*t,z+(next[1]-z)*t]
 return Array.from({length:5},(_,j)=>{
  const v=j/4,u=1-v
  return [a[0]*u*u+2*x*u*v+b[0]*v*v,a[1]*u*u+2*z*u*v+b[1]*v*v]
 })
})

export function mirrorWaterAt(x,z){
 let inside=false
 for(let i=0,j=mirrorPondOutline.length-1;i<mirrorPondOutline.length;j=i++){
  const [a,b]=mirrorPondOutline[i],[c,d]=mirrorPondOutline[j]
  if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)inside=!inside
 }
 return inside
}

function joinedBanks(art,height,water){
 art.level('land',920)
 for(let i=0;i<mirrorPondOutline.length;i++){
  const [x,z]=mirrorPondOutline[i],[X,Z]=mirrorPondOutline[(i+1)%mirrorPondOutline.length]
  const len=hypot(X-x,Z-z),a=Math.atan2(Z-z,X-x),n=ceil(len/1.33),w=len/n
  const f=art.place((x+X)/2,water,(z+Z)/2,a)
  for(let j=0;j<n;j++){
   const u=(j+.5)*w-len/2
   const [x0,,z0]=f.world(u,0,0)
   const low=min(-.33,height(x0,z0)-water-.16)
   f.box(u,low/2+.02,0,w+.018,.27-low,.48,masonry[(i+j)%5])
   for(let k=0;k<3;k++){
    const h=-.14-k*.22
    if(h<low)continue
    const v=(k%2-.5)*w*.38
    f.box(u+v,h,.235,w*.58,.18,.068,masonry[(k+j*3+i)%5])
    f.box(u-v,h,-.235,w*.61,.18,.068,masonry[(k+i*4+j)%5])
   }
   f.box(u,.24,0,w-.023,.13,.63,cap)
   f.rod(u-w/2,.306,-.28,u+w/2,.306,-.28,.07,stone)
   f.rod(u-w/2,.306,.28,u+w/2,.306,.28,.07,stone)
  }
 }
}

// Each of the four perpendicular faces repeats one red/blue rosette.
function glassRose(f,panes,y){
 const xy=(a,d)=>[d*cos(a),d*sin(a)]
 function panel(points,ink){
  const a=panes.get(ink)??[]
  const vertices=points.map(([u,v])=>f.world(u,y+v,.03))
  const triangles=T.ShapeUtils.triangulateShape(points.map(p=>new T.Vector2(...p)),[])
  for(const tri of triangles)for(const i of tri)a.push(...vertices[i])
  panes.set(ink,a)
 }
 function trace(points,w){
  for(let i=0;i<points.length;i++){
   const [u,v]=points[i],[x,z]=points[(i+1)%points.length]
   f.rod(u,y+v,.043,x,y+z,.043,w,iron)
  }
 }
 for(let j=0;j<8;j++){
  const t=j*PI/4
  const lobe=Array.from({length:14},(_,i)=>{
   const a=i*PI/7
   const u=.385+.202*cos(a),v=.154*sin(a)
   return [u*cos(t)-v*sin(t),u*sin(t)+v*cos(t)]
  })
  panel(lobe,glassColors[j%2]);trace(lobe,.013)
 }
 const circle=r=>Array.from({length:32},(_,i)=>xy(i*PI/16,r))
 panel(circle(.222),glassColors[2]);trace(circle(.222),.024)
 panel(circle(.148),glassColors[3]);trace(circle(.148),.015)
 trace(circle(.588),.028)
 for(const side of [-1,1]){
  let last=[side*1.25,y-.42,.033]
  for(let i=0;i<18;i++){
   const a=i*PI/9,r=.173*(1-i/23)
   const pos=[side*(.86+r*cos(a)),y-.39+r*sin(a),.033]
   f.rod(...last,...pos,.019,iron);last=pos
  }
  f.rod(side*1.28,y-.433,.03,side*.36,y-.433,.03,.028,iron)
 }
}

const span=1.36,spring=2.08
function rise(x){
 const c=.69,k=span+c
 return 1.58*Math.sqrt(Math.max(0,k*k-((Math.abs(x)+c)**2)))/Math.sqrt(k*k-c*c)
}

function pointedArch(f){
 for(const side of [-1,1]){
  let previous=[side*span,spring]
  for(let i=1;i<=18;i++){
   const x=side*span*cos(i*PI/36),y=spring+rise(x)
   const [u,v]=previous,len=hypot(x-u,y-v)
   const nx=side*(y-v)/len,ny=side*(u-x)/len
   const pad=.12
   f.box((x+u)/2+pad*nx,(y+v)/2+pad*ny,0,len+.025,.30,.42,i%3?stone:cap,0,Math.atan2(y-v,x-u))
   f.rod(x,y,.211,u,v,.211,.053,cap)
   f.rod(x,y,-.211,u,v,-.211,.046,cap)
   previous=[x,y]
  }
 }
}

function column(f,x,z){
 f.box(x,.11,z,.72,.22,.72,stone)
 f.box(x,.24,z,.69,.15,.69,cap)
 f.box(x,.42,z,.56,.38,.56,stone)
 f.box(x,1.16,z,.47,1.20,.47,stone)
 f.box(x,1.91,z,.48,.32,.48,stone)
 f.box(x,2.08,z,.61,.12,.61,cap)
 f.box(x,2.17,z,.73,.08,.73,stone)
 for(const side of [-1,1]){
  f.box(x,1.03,z+side*.236,.435,.013,.017,'#b9a989')
  f.box(x+side*.236,1.61,z,.017,.014,.435,'#b9a989')
 }
}

function lion(f){
 const gold='#b19151'
 f.part('orb',0,.129,-.115,.36,.22,.44,gold)
 f.part('orb',0,.231,.054,.315,.29,.25,'#ad8b4e')
 f.part('orb',0,.249,.162,.187,.168,.162,'#c3a15e')
 f.part('orb',0,.21,.239,.12,.07,.100,'#ccb173')
 for(const side of [-1,1]){
  f.part('orb',side*.078,.30,.125,.056,.059,.044,gold)
  f.part('orb',side*.051,.259,.219,.018,.022,.014,'#59462c')
  f.part('orb',side*.119,.064,.203,.092,.075,.20,gold)
 }
}

// A single groin vault. Two perpendicular pointed barrels meet at a shared
// ridge; the four diagonal valleys visibly divide the standing-seam panels.
function crossVault(scene,f){
 const half=1.72,steps=26,values=[]
 const height=(x,z)=>spring+.16+Math.max(rise(x*.90),rise(z*.90))
 for(let i=0;i<=steps;i++)for(let j=0;j<=steps;j++){
  const x=(i*2/steps-1)*half,z=(j*2/steps-1)*half
  values.push(...f.world(x,height(x,z),z))
 }
 const face=[]
 for(let i=0;i<steps;i++)for(let j=0;j<steps;j++){
  const a=i*(steps+1)+j,b=a+steps+1
  face.push(a,a+1,b,b,a+1,b+1)
 }
 const g=geometry(values)
 g.setIndex(face);g.computeVertexNormals()
 const m=new T.Mesh(g,new T.MeshLambertMaterial({color:roof,side:T.DoubleSide}))
 m.name='Единый свод «Стеклянной струи»'
 m.receiveShadow=m.castShadow=true
 scene.add(m)
 for(const cornerX of [-1,1])for(const cornerZ of [-1,1]){
  for(let i=0;i<16;i++){
   const a=i*half/16,b=(i+1)*half/16
   f.rod(cornerX*a,height(a,a)+.025,cornerZ*a,cornerX*b,height(b,b)+.025,cornerZ*b,.038,'#aeb7b6')
  }
 }
 for(const direction of [0,PI/2]){
  const wing=f.frame(0,0,0,direction)
  for(const x of [-1.21,-.79,-.39,0,.39,.79,1.21]){
   const inner=Math.abs(x)
   for(const sign of [-1,1])wing.rod(x,height(x,inner)+.018,sign*inner,x,height(x,half)+.018,sign*half,.025,'#a6afae')
  }
 }
 f.cyl(0,3.997,0,.084,.45,'#7c8073')
 f.rod(-.16,4.08,0,.16,4.08,0,.044,'#7c8073')
 f.part('spire',0,4.258,0,.12,.24,.12,'#b8a88c')
}

function rail(f,left,right,z){
 const count=ceil((right-left)/.16)
 for(let i=0;i<=count;i++){
  const x=left+(right-left)*i/count
  f.rod(x,.44,z,x,1.03,z,i%4?.026:.047,iron)
  if(i%4===0&&i<count){
   const X=left+(right-left)*(i+1)/count
   f.rod(x,.64,z,(x+X)/2,.81,z,.029,iron)
   f.rod((x+X)/2,.81,z,X,.64,z,.029,iron)
  }
 }
 for(const y of [.43,1.06])f.rod(left,y,z,right,y,z,.049,iron)
}

function geometry(vertices,uvs){
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 if(uvs)g.setAttribute('uv',new T.Float32BufferAttribute(uvs,2))
 return g
}

function stillWater(scene, outline, y, weather, ripple=0){
 const tris=T.ShapeUtils.triangulateShape(outline.map(row=>new T.Vector2(...row)),[])
 const g=geometry(tris.flatMap(tri=>tri.flatMap(i=>[outline[i][0],y,outline[i][1]])))
 const m=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{...weather,ripple:{value:ripple}},vertexShader:`
 varying vec3 world;
 void main(){world=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
 `,fragmentShader:`
 varying vec3 world;
 uniform float clock,night,snow,ripple;
 void main(){
  vec2 q=world.xz;
  float phase=sin(q.x*.89+q.y*1.69+clock*.84)+.58*sin(q.x*2.11-q.y*1.21-clock*.63);
  vec3 V=normalize(cameraPosition-world);
  float reflectance=(1.-pow(abs(V.y),.43))*.53;
  vec2 r=reflect(-V,vec3(phase*.008,1.,phase*.01)).xz;
  float crowns=.46+.16*sin(q.x*.095+r.x*3.2)+.18*cos(q.y*.11+r.y*3.9)+.10*sin((q.x+q.y)*.39+phase*.14);
  vec3 reflection=mix(vec3(.09,.16,.10),vec3(.42,.52,.44),smoothstep(.12,.86,crowns));
  // Intersect the reflected view ray with the arcade's facade plane.
  // A geometric proxy keeps the rosettes visible without a second world render.
  vec2 axis=vec2(${cos(pavilion[2])},${sin(pavilion[2])});
  vec2 normal=vec2(-axis.y,axis.x);
  vec2 local=q-vec2(${pavilion[0].toFixed(2)},${pavilion[1].toFixed(2)});
  float d=dot(r,normal);
  float t=(1.58-dot(local,normal))/min(d,-.0001);
  float X=dot(local,axis)+dot(r,axis)*t;
  float Y=abs(V.y)*t-.73;
  float bay=abs(X);
  float arc=2.27+1.49*sqrt(max(0.,1.-bay*bay/1.92));
  float ceiling=3.12+.94*sqrt(max(0.,1.-bay*bay/3.07));
  float face=smoothstep(.0,.17,t)*(1.-smoothstep(1.62,1.87,abs(X)))*
    (1.-smoothstep(ceiling-.1,ceiling+.13,Y))*(1.-smoothstep(35.,82.,t));
  float solid=smoothstep(arc-.18,arc+.09,Y)+smoothstep(1.21,1.43,bay);
  vec3 gazebo=mix(reflection*.77,vec3(.56,.51,.38),min(solid,1.));
  gazebo=mix(gazebo,vec3(.24,.29,.24),smoothstep(3.47,3.71,Y));
  vec2 radial=vec2(X,Y-3.0);
  float rose=1.-smoothstep(.51,.67,length(radial));
  float colored=.5+.5*sin(atan(radial.y,radial.x)*6.);
  gazebo=mix(gazebo,mix(vec3(.33,.13,.09),vec3(.17,.23,.30),colored),rose*.93);
  reflection=mix(reflection,gazebo,face*step(d,-.00011)*(1.-ripple));
  vec3 water=mix(vec3(.055,.11,.089),reflection,reflectance+.26);
  float glow=pow(max(0.,.49+phase*.25),7.)*(.04+.26*ripple);
  water+=vec3(glow,.95*glow,.74*glow);
  water=mix(water, water*vec3(.08,.14,.20),night);
  water+=snow*vec3(.024,.031,.035)*(1.-night);
  gl_FragColor=vec4(water,1.);
  #include <colorspace_fragment>
 }`})
 const mesh=new T.Mesh(g,m)
 mesh.name=ripple?'Каскад Стеклянной струи':'Зеркальный пруд'
 scene.add(mesh)
}

function glassSheet(scene,p,uniforms,width,top,bottom){
 const v=[],uv=[]
 const sections=24
 function sample(i,k){
  const t=i/sections,x=(k-.5)*width*(1-.06*t)
  return p.world(x,top+(bottom-top)*t**1.36,-2.07-.91*t)
 }
 for(let i=0;i<sections;i++){
  const a=i/sections,b=(i+1)/sections
  const P=sample(i,0),Q=sample(i,1),R=sample(i+1,1),S=sample(i+1,0)
  v.push(...P,...Q,...R,...R,...S,...P);uv.push(0,a,1,a,1,b,1,b,0,b,0,a)
 }
 const material=new T.ShaderMaterial({side:T.DoubleSide,transparent:true,depthWrite:false,uniforms,vertexShader:`
 varying vec2 st;
 void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
 `,fragmentShader:`
 varying vec2 st;
 uniform float clock,night;
 void main(){
  float ridges=.48+.29*sin(st.x*89.+sin(st.y*4.5+clock*3.0))+
   .1*cos(st.x*177.-st.y*11.+clock*5.4);
  float crest=smoothstep(.51,.94,sin(st.y*30.-clock*6.));
  float foam=smoothstep(.84,1.,st.y)*(.3+.6*crest);
  float glint=.31+.36*ridges+.15*crest+foam*.47;
  gl_FragColor=vec4(mix(vec3(.49,.65,.65)*glint*1.7,vec3(.093,.145,.168)*glint,night),
   .42+.37*ridges+foam*.28);
  #include <colorspace_fragment>
 }`})
 const sheet=new T.Mesh(geometry(v,uv),material)
 sheet.name='Стеклянная струя · водосброс'
 sheet.renderOrder=1;scene.add(sheet)
}

export function glassStream(scene,art,height){
 const [x,z,a]=pavilion
 const water=max(...mirrorPondOutline.map(([x,z])=>height(x,z)))+.10
 const floor=water+.52
 const p=art.place(x,floor,z,a)
 const base=-.05,panes=new Map()
 const weather={clock:{value:0},night:{value:0},snow:{value:0}}
 art.level('land',1200)
 art.identify('Стеклянная струя')
 joinedBanks(art,height,water)
 // A square on four piers. In oblique views two perpendicular arches are visible.
 const arcade=p.frame(0,.21,0)
 for(const u of [-1,1])for(const v of [-1,1]){
  column(arcade,u*1.59,v*1.59)
  lion(arcade.frame(u*1.59,2.205,v*1.59,-u*v*PI/4+(v<0?PI:0)))
 }
 for(let side=0;side<4;side++){
  const face=arcade.frame(-1.58*sin(side*PI/2),0,1.58*cos(side*PI/2),side*PI/2)
  pointedArch(face)
  glassRose(face,panes,2.84)
 }
 crossVault(scene,arcade)
 for(const [color,verts] of panes){
  const material=new T.MeshBasicMaterial({color,side:T.DoubleSide})
  const mesh=new T.Mesh(geometry(verts),material)
  mesh.name='Витражи «Стеклянной струи»';scene.add(mesh)
 }
 const lowerGrade=height(x+2.14,z-2.35)
 const drop=min(-.56,max(-1.35,lowerGrade-floor+.11))
 p.box(0,drop*.5+base,0,8.72,-drop+.18,3.81,stone)
 for(let row=0;row<Math.ceil(-drop/.22);row++)for(let j=-11;j<=11;j++){
  const X=j*.37+(row%2===0?.08:-.08)
  p.box(X,-.17-row*.22,-1.931,.346,.194,.12,masonry[(j+9+row*3)%5])
 }
 p.box(0,.025,0,8.98,.17,4.04,cap)
 p.box(0,-.045,-1.89,1.29,.27,.38,'#79705d')
 p.box(0,-.12,-2.015,1.12,.088,.68,'#a19b85')
 rail(p.frame(0,drop-.38,0),-1.28,1.28,-3.48)
 for(const side of [-1,1]){
  const X=5.25*side
  const [wx,,wz]=p.world(X,0,-4.4)
  const bottom=min(-.18,height(wx,wz)-floor+.05)
  const steps=ceil(-bottom/.18)
  for(let i=0;i<steps;i++){
   const top=bottom*(i+1)/steps
   p.box(X,(top+bottom)/2-.03,-2.05-.29*i,1.52,top-bottom+.085,.31,stone)
   p.box(X,top+.012,-2.05-.29*i,1.60,.066,.34,cap)
  }
  rail(p,side<0?-4.15:1.69,side<0?-1.69:4.15,-1.77)
  const urn=4.14*side
  // Clipped evergreens and low plants along the masonry terrace.
  p.part('hedge',side*3.59,.84,.52,1.85,1.64,1.78,'#416137',side*.65)
  for(let j=0;j<7;j++){
   const u=side*(1.17+j*.41),h=.22+.09*cos(j*3.1)
   p.part('hedge',u,.1+h*.48,-1.49,h*1.58,h,.58,j%2?'#5b7034':'#637740',j)
  }
  p.box(urn,.052,-1.53,.93,.21,.84,cap)
  p.box(urn,.32,-1.53,.65,.51,.57,stone)
  p.box(urn,.61,-1.53,.81,.105,.7,cap)
  p.cyl(urn,.83,-1.53,.29,.39,stone)
  p.part('cup',urn,1.10,-1.53,.78,.36,.78,'#bc9b62')
  p.cyl(urn,1.255,-1.53,.825,.095,'#d8b981')
  for(let k=0;k<8;k++){
   const t=k*PI/4
   p.part('hedge',urn+.24*cos(t),1.33,-1.53+.23*sin(t),.35,.31,.32,k%2?'#53653b':'#607743')
  }
 }
 art.identify(null)
 // Lower stilling pool, below the single continuous sheet from the overflow.
 const low=[[-1.62,-2.05],[1.40,-2.05],[1.74,-3.11],[1.05,-3.75],[-1.10,-3.60],[-1.77,-2.83]]
 const lower=low.map(([u,v])=>{const [a, ,b]=p.world(u,drop,v);return [a,b]})
 const basinFloor=floor+drop-.18
 for(let i=0;i<low.length;i++){
  const [u,v]=low[i],[U,V]=low[(i+1)%low.length]
  p.rod(u,drop+.025,v,U,drop+.025,V,.27,stone)
  p.rod(u,drop+.147,v,U,drop+.147,V,.13,cap)
 }
 p.box(0,drop-.26,-2.85,2.6,.18,1.37,'#a9a28a')
 stillWater(scene,mirrorPondOutline,water,weather)
 stillWater(scene,lower,basinFloor+.22,weather,.72)
 glassSheet(scene,p,weather,1.06,-.08,drop+.02)
 return {update(time,night,snow){
  weather.clock.value=time;weather.night.value=night;weather.snow.value=snow
 }}
}
