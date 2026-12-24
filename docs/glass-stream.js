// Нижний парк. Берег привязан к снимку и контуру водоёма в map.json;
// декор павильона выполнен по фотографиям национального парка и города.
import * as T from './three.module.min.js'

const {sin,cos,hypot,PI,ceil,max,min}=Math
const stone='#c9c0ad',cap='#e5ddc7',iron='#414746',roof='#666e69'
const masonry=['#857d6a','#afa38a','#b5a88e','#968c76','#a19680']
const glassColors=['#a83237','#686c9f','#d5993f','#417b86','#cfaf61','#854a60']
export const mirrorPondOutline=[[3.9,761.8],[8.2,753],[16.8,744],[23.1,735.2],[29,738.1],
 [35.7,745.6],[35.1,749.4],[30.6,752],[25,748.3],[16,757.5],[8.1,765.1]]
const pavilion=[31,731.8,.72]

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

function glassRose(f,panes,x,y){
 const r=.64,N=12
 function panel(points,ink){
  const a=panes.get(ink)??[]
  const vertices=points.map(([u,v])=>f.world(x+u,y+v,.038))
  const triangles=T.ShapeUtils.triangulateShape(points.map(p=>new T.Vector2(...p)),[])
  for(const tri of triangles)for(const i of tri)a.push(...vertices[i])
  panes.set(ink,a)
 }
 const xy=(a,d)=>[d*cos(a),d*sin(a)]
 for(let j=0;j<N;j++){
  const a=j*2*PI/N,b=(j+1)*2*PI/N,m=(a+b)/2
  panel([xy(a,r*.84),xy(a,r),xy(b,r),xy(b,r*.84)],glassColors[j%2?1:0])
  panel([xy(a,r*.84),xy(b,r*.84),xy(m,r*.20)],glassColors[[2,3,4,5][j%4]])
  panel([xy(a,r*.84),xy(m,r*.20),xy(a-.1,r*.19),xy(a-.08,r*.54)],glassColors[j%2?0:1])
  for(const t of [r,r*.84,r*.2]){
   const [s,h]=xy(a,t),[u,v]=xy(b,t)
   f.rod(x+s,y+h,.048,x+u,y+v,.048,.037,iron)
  }
  const [s,h]=xy(a,r*.85),[u,v]=xy(m,r*.202)
  f.rod(x+s,y+h,.043,x+u,y+v,.043,.031,iron)
  const [p,q]=xy(b,r*.85)
  f.rod(x+p,y+q,.043,x+u,y+v,.043,.031,iron)
 }
 panel(Array.from({length:N},(_,i)=>xy(i*2*PI/N,r*.2)),glassColors[4])
 for(let j=0;j<6;j++){
  const a=j*PI/3
  f.rod(x+.73*cos(a),y+.73*sin(a),.025,x+.86*cos(a),y+.86*sin(a),.025,.026,iron)
 }
}

function pointedArc(f,x,width){
 const n=16,r=width/2
 for(const side of [-1,1]){
  let previous=[side*r,1.58]
  for(let i=1;i<=n;i++){
   const t=i/n,u=side*r*cos(t*PI/2),h=1.58+1.57*sin(t*PI/2)+.32*t*t
   f.rod(x+previous[0],previous[1],0,x+u,h,0,.237,i%3?stone:cap)
   f.rod(x+previous[0],previous[1]-.072,.119,x+u,h-.072,.119,.069,cap)
   previous=[u,h]
  }
 }
}

function column(f,x,z,tall=3.79){
 f.box(x,.16,z,.63,.32,.61,stone)
 f.box(x,.36,z,.47,.15,.46,cap)
 f.box(x,1.83,z,.34,2.88,.34,stone)
 for(let k=0;k<6;k++)f.box(x,.57+k*.48,z,.357,.071,.35,cap)
 f.box(x,3.39,z,.48,.25,.48,cap)
 f.part('ringRoof',x,tall-.33,z,.52,.23,.52,stone)
 f.box(x,tall-.2,z,.54,.074,.53,cap)
}

function lion(f,x,z){
 f.box(x,.06,z,.38,.14,.26,stone)
 f.part('orb',x,.34,z,.47,.51,.29,'#b29759')
 f.part('orb',x,.34,z+.16,.26,.3,.19,'#c7aa65')
 for(const s of [-1,1]){
  f.part('orb',x+s*.149,.515,z+.062,.104,.13,.084,'#a98951')
  f.part('orb',x+s*.06,.372,z+.24,.035,.023,.045,'#685646')
 }
 f.part('orb',x,.278,z+.259,.19,.12,.11,'#c2a26b')
}

function roofVault(f,x){
 const radius=1.65,segments=20
 for(let j=0;j<segments;j++){
  const a=j*PI/segments,b=(j+1)*PI/segments
  const A=x+radius*cos(a),B=x+radius*cos(b),h=3.37+.72*sin(a),H=3.37+.72*sin(b)
  f.box((A+B)/2,(h+H)/2,0,hypot(A-B,h-H)+.026,.12,3.88,j%3===0?'#737b72':roof,0,Math.atan2(H-h,B-A))
  for(const z of [-1.94,-.61,.61,1.94])f.rod(A,h+.065,z,B,H+.065,z,.049,'#a5a78f')
 }
 for(const z of [-1.94,1.94]){
  f.cyl(x,4.18,z,.16,.22,'#8e7956')
  f.part('spire',x,4.38,z,.16,.27,.16,'#b3a27f')
 }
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
  float t=(1.78-dot(local,normal))/min(d,-.0001);
  float X=dot(local,axis)+dot(r,axis)*t;
  float Y=abs(V.y)*t;
  float bay=abs(abs(X)-1.54);
  float arc=1.83+1.66*sqrt(max(0.,1.-bay*bay/2.19));
  float ceiling=3.32+.79*sqrt(max(0.,1.-bay*bay/2.73));
  float face=smoothstep(.0,.17,t)*(1.-smoothstep(3.04,3.34,abs(X)))*
    (1.-smoothstep(ceiling-.1,ceiling+.13,Y))*(1.-smoothstep(35.,82.,t));
  float solid=smoothstep(arc-.18,arc+.09,Y)+smoothstep(1.21,1.43,bay);
  vec3 gazebo=mix(reflection*.77,vec3(.56,.51,.38),min(solid,1.));
  gazebo=mix(gazebo,vec3(.24,.29,.24),smoothstep(3.47,3.71,Y));
  vec2 radial=vec2(bay,Y-2.68);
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
 const p=art.place(x,water,z,a)
 const base=-.05,panes=new Map()
 const weather={clock:{value:0},night:{value:0},snow:{value:0}}
 art.level('land',1200)
 art.identify('Стеклянная струя')
 joinedBanks(art,height,water)
 // Open arcade, six dolomite piers, twin leaded rosettes and shallow metal vaults.
 for(const side of [-1,1])for(const x of [-3.06,0,3.06])column(p,x,side*1.68)
 for(const side of [-1,1]){
  const f=p.frame(0,.24,side*1.73,side>0?0:PI)
  for(const u of [-1.54,1.54]){
   pointedArc(f,u,2.79)
   glassRose(f,panes,u,2.44)
  }
  for(const u of [-3.09,0,3.09])lion(f.frame(u,2.78,0),0,0)
  const wing=p.frame(side*3.065,.23,0,-side*PI/2)
  pointedArc(wing,0,2.86)
  glassRose(wing,panes,0,2.46)
 }
 for(const x of [-1.55,1.55])roofVault(p,x)
 for(const [color,verts] of panes){
  const material=new T.MeshBasicMaterial({color,side:T.DoubleSide})
  const mesh=new T.Mesh(geometry(verts),material)
  mesh.name='Витражи «Стеклянной струи»';scene.add(mesh)
 }
 const lowerGrade=height(x+2.14,z-2.35)
 const drop=min(-.18,max(-1.25,lowerGrade-water+.14))
 p.box(0,drop*.5+base,0,6.46,-drop+.18,3.81,stone)
 for(let row=0;row<Math.ceil(-drop/.22);row++)for(let j=-8;j<=8;j++){
  const X=j*.37+(row%2===0?.08:-.08)
  p.box(X,-.17-row*.22,-1.931,.346,.194,.12,masonry[(j+9+row*3)%5])
 }
 p.box(0,.025,0,6.7,.17,4.04,cap)
 p.box(0,-.045,-1.89,1.29,.27,.38,'#79705d')
 p.box(0,-.12,-2.015,1.12,.088,.68,'#a19b85')
 for(const side of [-1,1]){
  const X=4.43*side
  const [wx,,wz]=p.world(X,0,-4.4)
  const bottom=min(-.18,height(wx,wz)-water+.05)
  const steps=ceil(-bottom/.18)
  for(let i=0;i<steps;i++){
   const top=bottom*(i+1)/steps
   p.box(X,(top+bottom)/2-.03,-2.05-.29*i,1.52,top-bottom+.085,.31,stone)
   p.box(X,top+.012,-2.05-.29*i,1.60,.066,.34,cap)
  }
  rail(p,side<0?-5.38:3.37,side<0?-3.37:5.38,-1.77)
  p.box(X,-.095,-1.25,1.62,.21,1.48,cap)
  p.box(X,.31,-1.72,.43,.63,.43,stone)
  p.part('cup',X,.77,-1.72,.63,.36,.63,cap)
  for(let k=0;k<7;k++){
   const t=k*2*PI/7
   p.part('hedge',X+.19*cos(t),.92,-1.72+.18*sin(t),.32,.46,.27,k%2?'#53653b':'#607743')
  }
 }
 art.identify(null)
 // Lower stilling pool, below the single continuous sheet from the overflow.
 const low=[[-1.62,-2.05],[1.40,-2.05],[1.74,-3.11],[1.05,-3.75],[-1.10,-3.60],[-1.77,-2.83]]
 const lower=low.map(([u,v])=>{const [a, ,b]=p.world(u,drop,v);return [a,b]})
 const basinFloor=water+drop-.18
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
