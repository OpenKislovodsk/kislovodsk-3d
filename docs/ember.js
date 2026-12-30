import {footstep} from './dragon-gait.js?v=21130'
import * as T from './three.module.min.js'

// Metres, facing -Z. All geometry and shading generated here, no texture loads.
const {sin,cos,PI,pow,abs,min,max,floor}=Math, tau=2*PI
const v=(...p)=>new T.Vector3(...p), mix=(a,b,t)=>a+(b-a)*t
const clamp=x=>max(0,min(1,x)), smooth=x=>clamp(x)**2*(3-2*clamp(x))
const sides=[-1,1]
function group(parent,name,x=0,y=0,z=0){
 const g=new T.Group()
 g.name=name;g.position.set(x,y,z);parent?.add(g)
 return g
}
function finish(roughness=.69,metalness=.1){
 return new T.MeshStandardMaterial({vertexColors:true,roughness,metalness,side:T.DoubleSide})
}
// Indexed rings shared by adjacent strips. A single vertex closes each pole.
function batch(){
 const xyz=[],rgb=[],idx=[],color=new T.Color()
 function point(p,c,k=1){
  color.set(c)
  rgb.push(color.r*k,color.g*k,color.b*k)
  xyz.push(p.x,p.y,p.z)
  return xyz.length/3-1
 }
 function strip(a,b,closed=true){
  const n=max(a.length,b.length)
  for(let i=0;i<n-(closed?0:1);i++){
   const j=(i+1)%n
   if(a.length>1)idx.push(a[i],a[j],b[i%b.length])
   if(b.length>1)idx.push(a[j%a.length],b[j],b[i])
  }
 }
 function ball(c,x,y,z,w,h,d,segments=16,rows=10,tilt=0){
  segments=cuts(segments);rows=cuts(rows)
  let a=[point(v(x,y,z-d),c)]
  for(let j=1;j<rows;j++){
   const u=PI*j/rows,b=[]
   for(let i=0;i<segments;i++){
    const t=tau*i/segments,X=w*cos(t)*sin(u),Y=h*sin(t)*sin(u)
    b.push(point(v(x+X*cos(tilt)-Y*sin(tilt),y+X*sin(tilt)+Y*cos(tilt),z-d*cos(u)),c))
   }
   strip(a,b);a=b
  }
  strip(a,[point(v(x,y,z+d),c)])
 }
 // Tapered, curved tubes with transported frames and optional worn tips.
 function horn(c,path,r,n=10,steps=8,tip=c,flat=1){
  n=cuts(n);steps=cuts(steps)
  const curve=new T.CatmullRomCurve3(path),base=new T.Color(c),end=new T.Color(tip)
  let a,X
  for(let j=0;j<=steps;j++){
   const f=j/steps,p=curve.getPoint(f),D=curve.getTangent(f)
   if(!X)X=abs(D.y)<.9?v(0,1,0):v(1,0,0)
   const Y=v().crossVectors(D,X).normalize()
   X=v().crossVectors(Y,D)
   const R=typeof r==='number'?r*pow(1-f,.74):r(f)
   const b=[],shade=base.clone().lerp(end,smooth((f-.28)*1.4))
   if(R<.00001)b.push(point(p,shade))
   else for(let i=0;i<n;i++){
    const t=tau*i/n
    b.push(point(p.clone().addScaledVector(X,R*cos(t)).addScaledVector(Y,R*flat*sin(t)),shade,.94+.06*cos(3*t)))
   }
   if(a)strip(a,b)
   else if(R>0)strip([point(p,c)],b)
   a=b
  }
  if(a.length>1)strip(a,[point(path.at(-1),tip)])
 }
 function build(parent,name,material=finish(),skinned=false){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
  g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
  g.setIndex(idx);g.computeVertexNormals()
  const m=skinned?new T.SkinnedMesh(g,material):new T.Mesh(g,material)
  m.name=name;parent.add(m);return m
 }
 return {point,strip,ball,horn,build}
}
const hide=0x343338,coal=0x211e23,slate=0x494447,bronze=0x75614e,ivory=0xd6b87b,red=0x752e24
// Sections: longitudinal station, axis height, half breadth, half depth.
function profile(rows){
 return z=>{
  let i=0
  while(i<rows.length-2&&rows[i+1][0]<z)i++
  const a=rows[max(0,i-1)],b=rows[i],c=rows[i+1],d=rows[min(rows.length-1,i+2)]
  const h=c[0]-b[0],t=clamp((z-b[0])/h)
  return [1,2,3].map(k=>mix(b[k],c[k],smooth(t))+t*(1-t)*h*((1-t)*(c[k]-a[k])/(c[0]-a[0])-t*(d[k]-b[k])/(d[0]-b[0])))
 }
}
const spine=profile([
 [-6.25,2.38,.35,.33],[-5.7,2.46,.42,.46],[-4.8,2.74,.44,.49],
 [-3.6,2.92,.52,.56],[-2.65,2.75,.65,.68],[-1.85,2.45,.87,.94],
 [-.95,2.05,1.15,1.26],[0,1.88,1.08,1.14],[1.35,1.82,.85,.85],
 [2.4,1.63,.57,.53],[3.6,1.22,.39,.39],[5.3,.72,.26,.26],
 [7,.51,.14,.15],[8.42,.58,0,0]
])
function trunk(parent,random){
 const b=batch(),{point,strip,horn}=b
 function surface(z,t,r=0){
  const [y,w,h]=spine(z)
  return v((w+r)*cos(t),y+(h+r)*sin(t),z)
 }
 let prev
 const sections=cuts(170),slices=cuts(64)
 for(let j=0;j<=sections;j++){
  const z=mix(-6.25,8.42,j/sections),ring=[]
  for(let i=0;i<(j===sections?1:slices);i++){
   const t=i*tau/slices
   ring.push(point(surface(z,t),sin(t)<-.65?0x56493f:coal,.82+.18*random()))
  }
  if(prev)strip(prev,ring)
  prev=ring
 }
 // Staggered keeled osteoderms. The perimeter beds into the skin,
 // an off-centre ridge and posterior point catch grazing light.
 for(let j=0,z=-6.17;z<8.29;j++){
  const [,w,h]=spine(z),step=(.064+.108*w)/(density>1?2.45:1),n=max(8,2*Math.round(PI*w/step)),da=tau/n
  for(let i=0;i<n;i++){
   const t=(i+.5*(j%2))*da,s=sin(t),k=.65+random()*.62
   const c=s<-.66?0x746052:s>.7?0x40393a:random()<.23?slate:hide
   const p=(u,a,r,l)=>point(surface(z+u*step,t+a*da,r*min(step,h)),c,l*k)
   const A=p(-.6,0,-.08,.48),B=p(-.27,.55,-.06,.68),C=p(.32,.44,0,.88)
   const D=p(.83,0,.14,1.28),E=p(.32,-.44,0,.88),F=p(-.27,-.55,-.06,.68)
   const G=p(.02,0,.29,1.14),H=p(.36,0,.32,1.32)
   strip([F,A,B],[E,G,C],false)
   strip([E,G,C],[H],false)
   strip([E,H,C],[D],false)
  }
  z+=step
 }
 for(const s of sides){
  for(let z=-6;z<7.94;z+=.19){
   if(z>-3.55&&z< -1.78)continue
   const t=PI/2+s*(z>3?1.42:.81),p=surface(z,t,-.03)
   const L=(.13+spine(z)[1]*.23)*(.76+.4*random())
   horn(coal,[p,p.clone().add(v(-s*L*.4,L*.3,L*.48)),p.clone().add(v(-s*L*.65,L*.45,L))],L*.2,7,5,bronze)
  }
 }
 for(let z=-6.1;z<8.1;z+=.234){
  if(z>-3.49&&z<-.85)continue
  const p=surface(z,PI/2,-.045),L=(z< -3?.56:z<2?.36:.29)*(1-.8*smooth((z-6)/2))*(.7+.55*random())
  horn(hide,[p,p.clone().add(v(0,L*.58,L*.18)),p.clone().add(v(0,L,L*.75))],.11*min(1,L*4),10,8,bronze,.54)
 }
 // Serrated lateral vanes on the tail and paired neck frills.
 for(const s of sides)for(const tail of [false,true]){
  let last
  const n=tail?16:10
  for(let i=0;i<=n;i++){
   const z=(tail?4.5:-6.1)+i*(tail?.224:.25),t=PI/2-s*(tail?1.52:.49)
   const p=surface(z,t,-.032),L=(.16+.42*sin(PI*i/n))*(1-.18*random())
   const tip=p.clone().add(v(s*L*(tail?1:.5),L*(tail?.2:1),L*.67))
   horn(hide,[p,tip.clone().lerp(p,.46).add(v(0,.05,0)),tip],.055,8,6,bronze)
   const row=[point(p,coal),point(p.clone().lerp(tip,.42),red),point(p.clone().lerp(tip,.84),0x492522)]
   if(last)strip(last,row,false)
   last=row
  }
 }
 const mesh=b.build(parent,'Axial armour',finish(.59,.16),true)
 const bones=[],start=-6.2,delta=.45
 for(let i=0;i<34;i++){
  const bone=new T.Bone(),z=start+i*delta
  bone.position.set(0,spine(z)[0],z);mesh.add(bone);bones.push(bone)
 }
 const g=mesh.geometry,P=g.attributes.position,I=[],W=[]
 for(let i=0;i<P.count;i++){
  const u=max(0,min(32.999,(P.getZ(i)-start)/delta)),j=floor(u)
  I.push(j,j+1,0,0);W.push(1-u+j,u-j,0,0)
 }
 g.setAttribute('skinIndex',new T.Uint16BufferAttribute(I,4))
 g.setAttribute('skinWeight',new T.Float32BufferAttribute(W,4))
 mesh.bind(new T.Skeleton(bones));mesh.frustumCulled=false
 return {root:bones[0],move(t,a,turn,fire,bob){
  bones.forEach((bone,i)=>{
   const z=start+i*delta,neck=smooth((-z-2.7)/3.5),tail=smooth((z-1.6)/7)
   bone.position.x=neck*(.18*sin(t*1.6+z*.55)-turn*.65)*(1-fire)+tail*(.96*sin(t*2.35-z*.92)+turn*1.48)
   bone.position.y=spine(z)[0]+bob*(1-tail)+neck*(.13*sin(t*2+z*.71)+.24*fire-.24*a)+tail*(.14*sin(t*2.7-z*.96)+a*(1.45+.53*sin(t*2-z*.9)))
   bone.rotation.y=tail*(-.68*cos(t*2.35-z*.92)+.24*turn)
  })
 }}
}

function skull(root,random){
 const head=group(root,'Skull'),jaw=group(head,'Jaw',0,-.17,-.31)
 const upper=batch(),lower=batch(),eyes=batch()
 const shape=profile([[-2.13,.02,0,0],[-2.03,.095,.275,.16],[-1.88,.12,.36,.19],
  [-1.46,.105,.32,.195],[-1.05,.17,.43,.27],[-.65,.18,.57,.4],[-.18,.09,.59,.47],[.39,.025,.32,.3]])
 let last
 for(let j=0;j<=54;j++){
  const z=mix(-2.13,.39,j/54),[y,w,h]=shape(z),row=[]
  for(let i=0;i<(j?36:1);i++){
   const t=i*tau/36
   row.push(upper.point(v(w*cos(t),y+h*sin(t),z),sin(t)<-.8?0x592426:hide,.84+random()*.23))
  }
  if(last)upper.strip(last,row)
  last=row
 }
 lower.ball(hide,0,-.096,-.79,.356,.159,.97,32,16)
 lower.ball(0x522128,0,.006,-.91,.307,.083,.816,24)
 lower.ball(hide,0,-.074,-1.558,.224,.117,.199)
 lower.ball(0x763030,0,-.014,-1.53,.217,.078,.203)
 lower.horn(0x9c4340,[v(0,.01,-.15),v(0,.086,-.72),v(0,.09,-1.47)],f=>.17-.09*f,14,16,0xba6656,2)
 upper.ball(0x381a1d,0,-.14,-.47,.375,.228,.329)
 for(const s of sides){
  upper.ball(slate,s*.46,.02,-.34,.207,.28,.45)
  lower.ball(slate,s*.304,-.06,-.22,.18,.184,.441)
  upper.ball(coal,s*.194,.25,-1.931,.105,.065,.132,14,9,s*.32)
  upper.ball(0x100c0e,s*.207,.295,-1.961,.067,.041,.087)
  upper.ball(0x120e0f,s*.491,.237,-.855,.09,.132,.197)
  eyes.ball(0xff991f,s*.534,.232,-.87,.065,.086,.117)
  eyes.ball(0x190b06,s*.594,.236,-.891,.014,.077,.022)
  eyes.ball(0xffedb6,s*.596,.27,-.92,.012,.014,.013,8,6)
  upper.horn(hide,[v(s*.31,.231,-1.32),v(s*.545,.336,-.84),v(s*.581,.47,-.52),v(s*.62,.56,-.27)],f=>.028+.094*sin(PI*f),14,14,bronze)
  for(let j=0;j<5;j++){
   const x=s*(.39+.05*sin(j)),y=.375-j*.138,z=-.51-j*.034,L=1.27-j*.158
   upper.horn(coal,[v(x,y,z),v(s*.692,y+.074,z+.33),v(s*(.67+L*.216),y+.14,z+L*.8),v(s*(.73+.16*L),y+.31,z+L)],.174-j*.017,14,14,ivory)
  }
  for(let j=0;j<12;j++){
   const f=j/12,z=-1.98+f*1.52,x=s*(shape(z)[1]*.824),L=j===2||j===7?.231:.09+.084*random()
   upper.horn(0x927556,[v(x,.04,z),v(x*1.07,-L*.61,z),v(x,-L-.053,z+.06)],.048,9,6,0xf6dfaa)
   const X=s*(.131+.15*sin(.2+f*2.62))
   lower.horn(bronze,[v(X,-.055,z+.365),v(X,.084,z+.39),v(X,L*.77+.041,z+.422)],.037,8,5,ivory)
   lower.horn(hide,[v(X,-.129,z+.36),v(X*1.3,-.24,z+.48),v(X*1.37,-.31,z+.64)],.058,8,5,bronze)
  }
  for(let j=0;j<19;j++){
   const z=-1.98+.108*j,[y,w,h]=shape(z)
   for(let i=0;i<5;i++){
    const t=.49+i*.238
    upper.ball(i===4?slate:hide,s*w*cos(t),y+h*sin(t),z,.061,.041+random()*.033,.093,8,5)
   }
  }
 }
 upper.build(head,'Horned muzzle');lower.build(jaw,'Mandible')
 const glass=finish(.21,.32);glass.emissive.setHex(0x502100)
 eyes.build(head,'Amber eyes',glass)
 return {head,jaw}
}

function legs(parent,s){
 const hip=group(parent,'Haunch',s*.69,1.956323,1.06),b=batch(),{ball,horn}=b
 const knee=v(s*.56,-.95,-.57),heel=v(s*.86,-1.45,.31)
 ball(hide,s*.16,-.17,-.09,.529,.635,.53,22,14)
 ball(slate,heel.x,heel.y,heel.z,.171,.187,.178)
 horn(hide,[v(0,0,0),v(s*.31,-.34,-.31),knee],f=>.32+.25*sin(PI*(f+.14)),24,18)
 ball(slate,knee.x,knee.y,knee.z,.303,.31,.334)
 horn(hide,[knee,v(s*.68,-1.21,-.19),heel],f=>.32-.16*f,18,14)
 horn(hide,[heel,v(s*.926,-1.66,.15),v(s*.95,-1.79,-.12)],f=>.129+.016*sin(PI*f),16,10)
 for(let j=0;j<10;j++){
  const f=j/10
  horn(slate,[v(s*(.45+.363*f),-.19-.75*f,-.2-.41*f),v(s*(.63+.29*f),-.29-.75*f,.038-.41*f),v(s*(.68+.21*f),-.31-.75*f,.19-.3*f)],.084,8,6,bronze)
 }
 const digits=batch()
 digits.ball(hide,s*.936,-1.792,-.161,.292,.148,.321)
 for(let j=-1;j<=1;j++){
  const x=s*.936+j*.244,z=-.822+.12*abs(j)
  digits.horn(slate,[v(s*.94+j*.14,-1.78,-.19),v(x,-1.803,z+.2),v(x,-1.844,z)],f=>.126-.05*f,12,10)
  digits.horn(coal,[v(x,-1.824,z+.08),v(x,-1.793,z-.046),v(x+j*.052,-1.939,z-.253)],.086,11,9,ivory)
  for(let i=0;i<4;i++)digits.ball(bronze,x,-1.717-i*.014,z+.26-.083*i,.094,.041,.052,10,6)
 }
 horn(hide,[heel,v(s*.99,-1.56,.53),v(s*1.03,-1.65,.55)],.099,10,7,ivory)
 b.build(hip,'Thigh and hock')
 const toes=digits.build(hip,'Talons and flexors')
 toes.position.set(s*.936,-1.792,-.161)
 toes.geometry.translate(-toes.position.x,-toes.position.y,-toes.position.z)
 toes.position.y-=.016323
 // Rotate the haunch to the desired toe position, then compensate
 // for the arc vertically so the planted heel stays on the ground.
 const reach=Math.hypot(toes.position.y,toes.position.z)
 const rest=Math.asin(toes.position.z/reach)
 hip.rotation.order='ZXY'
 return (a,step,fold)=>{
  const swing=rest-Math.asin((toes.position.z+step.z)/reach)
  hip.rotation.x=-a+swing
  // Bring the feet under the pelvis on a narrow roof. Counter-rotate
  // the claws and compensate the change in vertical reach.
  const tuck=.425*fold
  hip.rotation.z=-s*tuck
  hip.position.z=1.06-.39*fold
  toes.rotation.z=s*tuck
  toes.rotation.x=a*.94-swing
  hip.position.y=1.956323+.12*sin(PI*a)+.34*step.lift+
   toes.position.y*(1-cos(swing))+toes.position.z*sin(swing)+
   .936*sin(tuck)+toes.position.y*(1-cos(tuck))
 }
}

// One continuous fan per side, with shared radial seams. The outer edge
// recedes between fingertips, while the ribs resist the membrane's billow.
function wing(parent,s,random){
 const side=group(parent,s<0?'Port':'Starboard')
 side.scale.x=s
 const pts=Array.from({length:10},()=>v())
 const [shoulder,elbow,wrist,tip,second,third,fourth,inner,flank,rump]=pts
 const ribs=[],axis=v(0,0,1),D=v()
 function rib(a,b,r,R,bow,arm=false){
  const strip=batch(),path=[v(),v(0,bow,.46),v(0,0,1)]
  strip.horn(hide,path,f=>mix(r,R,f)+.16*r*sin(PI*f),arm?20:10,arm?22:14,slate)
  if(arm){
   for(let j=1;j<=16;j++){
    const u=j/17
    for(let i=0;i<11;i++){
     const t=tau*(i+.5*(j%2))/11,w=mix(r,R,u)+.13*r*sin(PI*u)
     strip.ball(random()<.25?bronze:slate,w*cos(t),w*sin(t)+bow*4*u*(1-u),u,w*.213,w*.21,.043,8,5)
    }
   }
   strip.ball(hide,0,0,1,R*1.1,R*1.1,.032)
  }
  ribs.push({a,b,m:strip.build(side,'Wing spar')})
 }
 rib(shoulder,elbow,.426,.252,.073,true)
 rib(elbow,wrist,.257,.16,.066,true)
 const fan=[tip,second,third,fourth,inner,elbow]
 for(let j=0;j<5;j++)rib(wrist,fan[j],.116-.011*j,.012,0)
 const claw=batch()
 claw.ball(hide,0,0,0,.24,.188,.207)
 for(let j=-1;j<2;j++){
  const x=j*.118
  claw.horn(coal,[v(x,0,0),v(x,.076,-.251),v(x,.011,-.367),v(x,-.183,-.422)],.104,12,10,ivory)
 }
 const thumb=claw.build(side,'Carpal hooks')
 const joint=batch()
 joint.ball(hide,0,0,0,.29,.293,.311)
 joint.horn(coal,[v(0,0,0),v(.06,.05,.31),v(.071,.207,.655)],.148,12,10,bronze)
 const spur=joint.build(side,'Elbow spur')
 const web=batch(),weights=[],vascular=[]
 let bay=0
 function vertex(a,b,c,u,w,rise,ruffle,k){
  const index=web.point(v(),0x85352a,k)
  weights.push({index,a,b,c,u,w,rise,ruffle})
  return index
 }
 function panel(a,b,c,scallop,left){
  const grid=[],N=cuts(28)
  for(let i=0;i<=N;i++){
   const row=[],f=i/N
   for(let j=0;j<=i;j++){
    if(!j&&left){row.push(left[i]);continue}
    const q=i?j/i:0,lobe=sin(PI*q),rim=f*(1-scallop*lobe**.62*f*f)
    const veins=.09*cos(58*q+sin(f*13))+.052*sin(143*q+sin(f*25))
    const rise=lobe*f*(.62*(1-f)+.026*sin(26*q+f*3))
    const k=(.24+.38*f+.11*lobe+veins+.08*random())*(1-.5*f**18)
    vascular.push(bay+q,f)
    row.push(vertex(a,b,c,rim*(1-q),rim*q,rise,lobe*f*f,k))
   }
   if(i){
    const prev=grid[i-1]
    for(let j=0;j<i;j++){
     web.strip([prev[j]],[row[j],row[j+1]],false)
     if(j)web.strip([prev[j-1],prev[j]],[row[j]],false)
    }
   }
   grid.push(row)
  }
  bay++
  return grid.map(row=>row.at(-1))
 }
 let edge
 for(let i=0;i<5;i++)edge=panel(wrist,fan[i],fan[i+1],i<4?.126:0,edge)
 panel(elbow,inner,rump,0);panel(elbow,rump,flank,0);panel(elbow,flank,shoulder,0)
 const silk=finish(.77,.03)
 silk.emissive.setHex(0x100402)
 silk.onBeforeCompile=shader=>{
  shader.vertexShader='attribute vec2 fanUV; varying vec2 vessel;\n'+shader.vertexShader.replace(
   '#include <begin_vertex>','#include <begin_vertex>\n vessel=fanUV;')
  shader.fragmentShader='varying vec2 vessel;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   float u=vessel.x, r=vessel.y;
   float stem=u*9.+.076*sin(r*16.+u*23.)+.027*sin(r*37.);
   float branch=stem*3.+4.*r+.1*sin(u*52.+r*29.);
   vec2 veins=abs(fract(vec2(stem,branch))-.5);
   vec2 width=max(fwidth(vec2(stem,branch)),vec2(.001));
   vec2 mask=(1.-smoothstep(vec2(.005),width+vec2(.029),veins))*max(1.-width,0.);
   diffuseColor.rgb*=1.-.49*mask.x-.24*mask.y;
   diffuseColor.rgb+=vec3(.043,.008,.001)*pow(r,3.)*abs(sin(u*3.14159));
  `)
 }
 const membrane=web.build(side,'Vascular membrane',silk)
 membrane.frustumCulled=false
 const geo=membrane.geometry,P=geo.attributes.position
 geo.setAttribute('fanUV',new T.Float32BufferAttribute(vascular,2))
 P.setUsage(T.DynamicDrawUsage)
 return (t,a,beat,roll,step)=>{
  const extend=smooth(a*1.34),wave=beat*extend,tilt=s*roll*extend
  function pose(p,x,y,z,X,Y,Z,delay){
   p.set(mix(x,X,extend),mix(y,Y,extend)+wave*delay+tilt*X*.38,mix(z,Z,extend))
  }
  shoulder.set(.79,2.44,-1.02);flank.set(.98,1.98,.12);rump.set(.49,1.58,2.44)
  pose(elbow,1.48,3.83,.77,2.98,2.95,.06,.88)
  pose(wrist,1.94,.188,-2.36,5.15,3.29,-2.24,2.17)
  // The folded wing walks on its wrist opposite the hind leg.
  wrist.z+=step.z;wrist.y+=.32*step.lift
  elbow.z+=step.z*.48;elbow.y+=.16*step.lift
  const lag=extend*.48*sin(t*4.6-.99)
  pose(tip,2.29,4.23,3.66,11.38,2.89+lag,-.36,4.64)
  pose(second,2.12,3.16,4.81,10.02,2.52+lag,2.95,4.26)
  pose(third,1.94,2.42,4.62,7.53,2.38+lag,4.59,3.53)
  pose(fourth,1.75,1.92,4.01,4.82,2.05+lag,4.33,2.47)
  pose(inner,1.47,1.51,2.75,2.46,2.24+lag,3.21,.86)
  for(const p of [elbow,wrist,...fan.slice(0,5)])p.x-=max(0,p.x-1)*wave*wave*.105
  for(const {a,b,m} of ribs){
   D.subVectors(b,a)
   m.position.copy(a);m.scale.z=D.length();m.quaternion.setFromUnitVectors(axis,D.normalize())
  }
  thumb.position.copy(wrist)
  spur.position.copy(elbow)
  const flutter=.083*sin(7*t-s)*extend
  for(const {index,a,b,c,u,w,rise,ruffle} of weights){
   const h=1-u-w
   P.setXYZ(index,a.x*h+b.x*u+c.x*w+rise*(1-extend),a.y*h+b.y*u+c.y*w+extend*rise*(1-.55*beat)+flutter*ruffle,a.z*h+b.z*u+c.z*w)
  }
  P.needsUpdate=true;geo.computeVertexNormals()
 }
}

function rider(parent){
 const mount=group(parent,'Rider',0,3.396,-2.36),b=batch(),face=batch()
 const velvet=0x282938,leather=0x39211d,silver=0xbbbbb9,hair=0xf1dfb8,skin=0xe0b496
 b.ball(leather,0,-.045,0,.427,.121,.46)
 b.ball(velvet,0,.109,.016,.239,.167,.19)
 b.horn(velvet,[v(0,.122,.01),v(0,.309,-.052),v(0,.514,-.121)],f=>.144+.046*f+.024*cos(2*PI*f),24,14,0x41404a,.79)
 b.ball(leather,0,.23,-.032,.184,.058,.157)
 b.ball(silver,0,.235,-.18,.046,.039,.014)
 b.ball(skin,0,.589,-.14,.078,.115,.071)
 for(const s of sides){
  const knee=v(s*.55,-.16,-.322),boot=v(s*.718,-.58,-.12)
  b.horn(velvet,[v(s*.112,.114,0),v(s*.373,.022,-.124),knee],f=>.143-.046*f,16,12)
  b.horn(leather,[knee,v(s*.648,-.342,-.213),boot],f=>.108-.039*f,14,12)
  b.ball(coal,boot.x,-.618,-.187,.083,.073,.164)
  const hand=v(s*.245,.223,-.606)
  b.horn(velvet,[v(s*.135,.509,-.104),v(s*.26,.342,-.292),hand],f=>.086-.036*f,15,12)
  b.ball(skin,hand.x,hand.y,hand.z,.057,.061,.085)
  b.horn(leather,[hand,v(s*.402,.085,-.812),v(s*.382,-.262,-1.23)],()=>.016,8,14)
  b.horn(silver,[v(s*.17,.552,-.132),v(s*.103,.473,-.273),v(0,.398,-.245)],()=>.013,8,10)
  face.ball(0x44332f,s*.05,.786,-.291,.021,.009,.009)
  face.ball(skin,s*.119,.743,-.151,.024,.044,.031)
  for(let i=0;i<8;i++){
   const x=s*(.014+i*.016)
   face.horn(i%3?hair:0xcfa973,[v(x,.91-.006*i,-.202),v(x*1.18,.821,-.043),v(x*1.14,.66,.056),v(x*.92,.493,.185),v(x*1.23,.42+.043*sin(i),.296)],.031,9,14,hair)
  }
  for(let j=0;j<12;j++){
   const u=j/11
   face.ball(j%2?hair:0xd9bf95,s*(.126-.099*u),.853-.211*u+.008*sin(j*3),-.171+.246*u,.026,.027,.039)
  }
 }
 face.ball(skin,0,.766,-.171,.125,.164,.13,24,16)
 face.ball(skin,0,.702,-.219,.093,.091,.081)
 face.ball(skin,0,.753,-.299,.018,.034,.022)
 face.ball(0x994e4c,0,.702,-.299,.03,.007,.006)
 face.ball(hair,0,.826,-.131,.144,.139,.142,24,16)
 b.build(mount,'Riding gear and reins')
 const hairMesh=face.build(mount,'Rider head and braids')
 const cloth=batch()
 let last
 for(let j=0;j<=32;j++){
  const u=j/32,row=[]
  for(let i=-16;i<=16;i++){
   const w=i/16
   row.push(cloth.point(v(w*(.185+.34*u),.586-.626*u**.68+.037*cos(w*16)*u,
    -.051+1.35*u-.18*w*w*u),abs(i)>=15?0x95252b:velvet,1+.17*cos(w*16)))
  }
  if(last)cloth.strip(last,row,false)
  last=row
 }
 const cape=cloth.build(mount,'Windblown mantle')
 const motion=[cape,hairMesh].map(m=>{
  const p=m.geometry.attributes.position,rest=p.clone()
  p.setUsage(T.DynamicDrawUsage)
  return (t,a,turn)=>{
   for(let i=0;i<p.count;i++){
    const z=rest.getZ(i)
    if(z<=0)continue
    const k=z*(m===cape?.12:.21)
    p.setX(i,rest.getX(i)+k*(turn+.55*sin(6*t-4*z))*a)
    p.setY(i,rest.getY(i)+k*(.22+a)*(.98+sin(7*t-6*z+rest.getX(i)*3)))
   }
   p.needsUpdate=true
   if(m===cape)m.geometry.computeVertexNormals()
  }
 })
 return (t,a,first,turn,bob)=>{
  mount.position.y=3.396+bob
  hairMesh.visible=!first
  motion[0](t,a,turn)
  if(!first)motion[1](t,a,turn)
 }
}

// GPU billboards with a soft turbulent edge. Optical depth and size vary
// along the jet, hot cinders separate from the rising layer of smoke.
function breath(head){
 const fx=group(head,'Fire breath',0,-.226,-1.92)
 // A visible PointLight changes NUM_POINT_LIGHTS in every lit city
 // material. Keep the scene light list constant for the entire breath.
 let primed=density===1
 const clock={value:0},power={value:0}
 for(const [kind,count] of [[0,94],[1,87],[2,34]]){
  const g=new T.InstancedBufferGeometry().copy(new T.PlaneGeometry())
  g.instanceCount=count
  g.setAttribute('seed',new T.InstancedBufferAttribute(Float32Array.from({length:count},(_,i)=>(i+.5)/count),1))
  const m=new T.ShaderMaterial({
   transparent:true,depthWrite:false,blending:kind===2?T.NormalBlending:T.AdditiveBlending,
   uniforms:{clock,power},defines:{KIND:kind},
   vertexShader:`
    uniform float clock,power;
    attribute float seed;
    varying vec2 st;
    varying float age,phase;
    void main(){
     // The first inactive draw uploads the batches and links their
     // programs without rasterising any fragments.
     if(power<=.001){gl_Position=vec4(2.,2.,2.,1.);return;}
     phase=seed*635.7;
     float f=fract(seed+clock*(1.71+.28*sin(phase)));
     float r=.11+f*f*1.18;
     float size=(.32+1.92*f)*(.81+.24*cos(phase));
     #if KIND == 1
      size=.026+.069*abs(sin(phase));
      r*=1.98;
     #elif KIND == 2
      f=fract(seed+clock*.61);
      size=.8+3.1*f;
      r=.29+f*1.23;
     #endif
     age=f;
     vec3 p=vec3(r*cos(phase+f*4.),r*sin(phase+f*4.)-f*.49,-f*10.*(.38+.62*power));
     #if KIND == 2
      p.y+=f*f*3.4;
      p.z-=1.4;
     #endif
     vec4 mv=modelViewMatrix*vec4(p,1.);
     // Bound overlapping transparent quads if the camera gets very close.
     mv.xy+=position.xy*min(size*(.35+.65*power),max(0.,-mv.z)*.36);
     gl_Position=projectionMatrix*mv;
     st=uv*2.-1.;
    }`,
   fragmentShader:`
    varying vec2 st;
    varying float age,phase;
    uniform float power,clock;
    void main(){
     float d=length(st)+.082*sin(st.x*14.+clock*9.+phase)*sin(st.y*13.-phase);
     float alpha=(1.-smoothstep(.06,1.,d))*(1.-smoothstep(.52,1.,age))*power;
     vec3 col=mix(vec3(1.,.84,.32),vec3(.98,.075,.002),smoothstep(.02,.69,age+.24*d));
     #if KIND == 2
      col=vec3(.081,.068,.064);
      alpha*=.33*smoothstep(0.,.24,age);
     #elif KIND == 1
      col=vec3(1.,.48,.055);
     #else
      alpha*=.62;
     #endif
     gl_FragColor=vec4(col,alpha);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }`
  })
  const p=new T.Mesh(g,m)
  p.name=['Flame','Sparks','Smoke'][kind];p.frustumCulled=false
  p.renderOrder=kind===2?1:2;fx.add(p)
  if(kind===2)p.onAfterRender=()=>{primed=true}
 }
 return (t,f,night)=>{
  fx.visible=!primed||f>.001;clock.value=t;power.value=f
  fx.userData.glow=f*(37+21*night)*(1+.16*sin(47*t)+.09*sin(73*t))
 }
}

// Only the selected ride uses the fine tessellation. Thumbnails keep the base mesh.
let density=1
const cuts=n=>Math.ceil(n*density)
export function ember(detailed=false){
 density=detailed?3.45:1
 const body=group(null,'Ember')
 let seed=29841
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const axial=trunk(body,random),{head,jaw}=skull(axial.root,random)
 const wings=sides.map(s=>wing(body,s,random)),hips=sides.map(s=>legs(body,s))
 const ride=rider(body),flame=breath(head)
 function update({time:t=0,speed=0,steer=0,first=false,night=0,air=0,action=0,bank=0,gait}={}){
  const a=clamp(air),f=clamp(action),turn=T.MathUtils.clamp(steer+bank*.6,-1,1)
  const glide=smooth((abs(speed)-8)/15)*smooth((a-.83)/.17)*smooth(.65+.82*sin(t*.71))
  const beat=(1-glide)*(.91*sin(t*4.6)+.09*sin(t*9.2))+.07*glide*sin(t*2.2)
  const steps=sides.map(s=>footstep(gait,s))
  const bob=.075*(steps[0].lift+steps[1].lift)
  axial.move(t,a,turn,f,bob)
  head.rotation.set(.041*sin(t*1.56)-.047*f,-turn*.29*(1-f)+.045*sin(t*1.13),-.09*turn)
  jaw.rotation.x=-.028-.034*(1+sin(t*2.52))-.59*f
  ride(t,a,first,turn,bob)
  flame(t,f,night)
  wings.forEach((move,i)=>{
   move(t,a,beat,bank,steps[1-i])
   hips[i](a*(.79+.051*sin(t*4.6+i*.67)),steps[i],gait?.narrow?1-a:0)
  })
 }
 update()
 return {body,update,eye:[0,4.18,-2.65],fire:head.getObjectByName('Fire breath')}
}
