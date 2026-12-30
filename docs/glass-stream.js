// Нижний парк. Берег привязан к снимку и контуру водоёма в map.json;
// декор павильона выполнен по фотографиям национального парка и города.
import * as T from './three.module.min.js'

const {sin,cos,hypot,PI,ceil,max,min}=Math
const stone='#c9b493',cap='#e5d7b9',iron='#484741',roof='#909c9e'
const masonry=['#857d6a','#afa38a','#b5a88e','#968c76','#a19680']
const ruby='#b8232e',cobalt='#2a4fae',azure='#27b4c6',milk='#eee9dc',smoke='#574338'
const slate=['#77766f','#8b887d','#9b9789','#6c6b66','#a5a08f']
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
   f.box(u,low/2+.02,0,w+.018,.27-low,.48,slate[(i+j)%5])
   for(let k=0;k<3;k++){
    const h=-.14-k*.22
    if(h<low)continue
    const v=(k%2-.5)*w*.38
    f.box(u+v,h,.235,w*.58,.17,.05+(j*7+k*3)%4*.018,slate[(k+j*3+i)%5])
    f.box(u-v,h,-.235,w*.61,.17,.05+(j*5+k)%4*.018,slate[(k+i*4+j)%5])
   }
   // Uneven flags of grey slab stone instead of a dressed coping.
   for(let k=0;k<2;k++){
    const q=(j*2+k+i)%5
    f.box(u+(k-.5)*w/2,.235+q*.006,0,w/2-.02,.13,.62+q*.022,slate[(q*2+1)%5],(q-2)*.012)
   }
  }
 }
}

// Each perpendicular face carries one rosette: eight petals in lead cames
// around a pale ring, hung in the head of the arch above a wrought-iron tie.
function glassRose(f,panes,y,second){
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
  const t=(j+.5)*PI/4
  // Petals widen outwards and meet along straight sides.
  const petal=[]
  for(const [d,w] of [[.25,.088],[.42,.166]])petal.push([d,-w])
  for(let i=0;i<=8;i++){
   const a=(i/8-.5)*PI
   petal.push([.5+.21*cos(a),.2*sin(a)])
  }
  for(const [d,w] of [[.42,.166],[.25,.088]])petal.push([d,w])
  const points=petal.map(([u,v])=>[u*cos(t)-v*sin(t),u*sin(t)+v*cos(t)])
  panel(points,j%2?ruby:second);trace(points,.017)
 }
 const circle=r=>Array.from({length:28},(_,i)=>xy(i*PI/14,r))
 panel(circle(.25),milk);trace(circle(.25),.024)
 panel(circle(.155),smoke);trace(circle(.155),.018)
 trace(circle(.725),.032)
 for(const side of [-1,1]){
  for(const [cx,cy,size,turn] of [[.79,-.56,.15,1],[.52,-.63,.085,-1],[.93,-.28,.075,-1]]){
   let last
   for(let i=0;i<16;i++){
    const a=turn*i*PI/8+PI/2,r=size*(1-i/21)
    const pos=[side*(cx+r*cos(a)),y+cy+r*sin(a),.033]
    if(last)f.rod(...last,...pos,.021,iron)
    last=pos
   }
  }
 }
 for(const v of [-.735,-.79])f.rod(-span,y+v,.03,span,y+v,.03,.03,iron)
}

const span=1.06,spring=2.62,peak=1.5,ring=.43
// Two arcs struck from beyond the axis give the blunt point of the arch.
const profile=t=>{const c=.42,k=1+c;return Math.sqrt(max(0,k*k-(Math.abs(t)+c)**2))/Math.sqrt(k*k-c*c)}
const rise=x=>peak*profile(x/span)

function pointedArch(f){
 const n=9
 for(const side of [-1,1]){
  let previous=[side*span,spring]
  for(let i=1;i<=n;i++){
   const x=side*span*cos(i*PI/2/n),y=spring+rise(x)
   const [u,v]=previous,len=hypot(x-u,y-v)
   const nx=side*(y-v)/len,ny=side*(u-x)/len,pad=ring/2
   // Broad flush voussoirs, separated by fine joints.
   f.box((x+u)/2+pad*nx,(y+v)/2+pad*ny,0,len*1.24,ring,.62,i%2?stone:'#d3bf9e',0,Math.atan2(y-v,x-u))
   f.rod(x,y,.315,x+(ring-.02)*nx,y+(ring-.02)*ny,.315,.014,'#a08c6d')
   f.rod(u+(ring+.02)*nx,v+(ring+.02)*ny,.3,x+(ring+.02)*nx,y+(ring+.02)*ny,.3,.06,cap)
   previous=[x,y]
  }
 }
 f.box(0,spring+peak+ring/2,0,.27,ring+.06,.64,cap)
}

function column(f,x,z){
 f.box(x,.13,z,1.16,.26,1.16,stone)
 f.box(x,.31,z,1.08,.13,1.08,cap)
 f.box(x,.42,z,1,.11,1,stone)
 f.box(x,1.42,z,.9,2.02,.9,stone)
 f.box(x,2.42,z,.96,.1,.96,cap)
 f.box(x,2.52,z,1.05,.12,1.05,stone)
 f.box(x,2.61,z,1.14,.09,1.14,cap)
 for(const side of [-1,1])for(const y of [.94,1.46,1.96]){
  f.box(x,y,z+side*.451,.9,.014,.012,'#a8946f')
  f.box(x+side*.451,y,z,.012,.014,.9,'#a8946f')
 }
}

const scaled=(f,k)=>({part:(g,u,v,w,l,h,d,...rest)=>f.part(g,u*k,v*k,w*k,l*k,h*k,d*k,...rest)})
// Seated beasts look outwards from the four corners of the entablature.
const place=(f,u,v)=>f.frame(u*1.66,spring+.03,v*1.66,-u*v*PI/4+(v<0?PI:0))
function lion(f){
 f=scaled(f,1.45)
 const gold='#8f9490'
 f.part('orb',0,.129,-.115,.36,.22,.44,gold)
 f.part('orb',0,.231,.054,.315,.29,.25,'#868c89')
 f.part('orb',0,.249,.162,.187,.168,.162,'#9ca19d')
 f.part('orb',0,.21,.239,.12,.07,.100,'#a7aca7')
 for(const side of [-1,1]){
  f.part('orb',side*.078,.30,.125,.056,.059,.044,gold)
  f.part('orb',side*.051,.259,.219,.018,.022,.014,'#3c4240')
  f.part('orb',side*.119,.064,.203,.092,.075,.20,gold)
 }
}

// A single groin vault. Two perpendicular pointed barrels meet at a shared
// ridge; the four diagonal valleys visibly divide the standing-seam panels.
function crossVault(scene,f){
 const half=1.5,steps=26,values=[]
 const crown=x=>(peak+ring-.1)*profile(Math.min(1,Math.abs(x)/(span+ring-.05)))
 const height=(x,z)=>spring+.06+Math.max(crown(x),crown(z))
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
  for(const x of [-1.1,-.74,-.37,0,.37,.74,1.1]){
   const inner=Math.abs(x)
   for(const sign of [-1,1])wing.rod(x,height(x,inner)+.018,sign*inner,x,height(x,half)+.018,sign*half,.025,'#a6afae')
  }
 }
 const top=spring+peak+ring
 f.cyl(0,top+.1,0,.16,.34,'#7c8073')
 f.part('orb',0,top+.34,0,.2,.2,.2,'#7c8073')
 f.rod(0,top+.3,0,0,top+1.5,0,.035,'#6e7370')
 for(const y of [.72,.95])f.rod(-.11,top+y,0,.11,top+y,0,.024,'#6e7370')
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
  float t=(1.5-dot(local,normal))/min(d,-.0001);
  float X=dot(local,axis)+dot(r,axis)*t;
  float Y=abs(V.y)*t-.73;
  float bay=abs(X);
  float arc=2.83+1.5*sqrt(max(0.,1.-bay*bay/1.13));
  float ceiling=2.83+1.93*sqrt(max(0.,1.-bay*bay/2.25))+.02;
  float face=smoothstep(.0,.17,t)*(1.-smoothstep(1.9,2.0,abs(X)))*
    (1.-smoothstep(ceiling-.1,ceiling+.13,Y))*(1.-smoothstep(35.,82.,t));
  float solid=smoothstep(arc-.18,arc+.09,Y)+smoothstep(1.02,1.1,bay);
  vec3 gazebo=mix(reflection*.77,vec3(.56,.51,.38),min(solid,1.));
  gazebo=mix(gazebo,vec3(.24,.29,.24),smoothstep(4.72,4.8,Y));
  vec2 radial=vec2(X,Y-3.45);
  float rose=1.-smoothstep(.66,.74,length(radial));
  float colored=smoothstep(-.25,.25,sin(atan(radial.y,radial.x)*4.));
  gazebo=mix(gazebo,mix(vec3(.46,.07,.08),vec3(.08,.16,.42),colored),rose*.93);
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
  column(arcade,u*1.51,v*1.51)
  lion(place(arcade,u,v))
 }
 for(let side=0;side<4;side++){
  const face=arcade.frame(-1.5*sin(side*PI/2),0,1.5*cos(side*PI/2),side*PI/2)
  pointedArch(face)
  glassRose(face,panes,spring+.62,side%2?azure:cobalt)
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
  p.box(X,-.17-row*.22,-1.931,.346,.194,.12,masonry[(j+15+row*3)%5])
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
  p.part('orb',side*3.42,.8,.5,1.78,1.5,1.78,'#3c6a31')
  for(let j=0;j<7;j++){
   const u=side*(2.1+j*.26),h=.26+.09*cos(j*3.1)
   p.part('hedge',u,.17+h*.8,-1.42,.3,.24,.3,['#d8452f','#f2efe4','#b98cc4','#e8a33a'][j%4],j)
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
