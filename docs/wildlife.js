import * as T from './three.module.min.js'
import {sculpt} from './sculpt.js?v=2721'
import {fur} from './fur.js?v=1'

const {sin,cos,abs,min,max,exp,PI}=Math
const {smoothstep:smooth,lerp:mix}=T.MathUtils
const wrap=t=>t-Math.floor(t)
export const animals={
 horse:{eye:2.33,follow:5.25,step:6,scale:2},
 dog:{eye:.62,follow:2.05,step:10,scale:1},
 cat:{eye:.29,follow:1.28,step:8,scale:.48},
 squirrel:{eye:.19,follow:.92,step:6,scale:.29}
}

// Local coordinates face -Z. Legs rotate at the shoulder and hock.
// Shoulder height, front and rear bone lengths, hip offsets and head position.
const build={
 dog:{base:.47,front:.226,rear:.248,reach:.242,wide:.082,head:[.285,-.415]},
 cat:{base:.395,front:.196,rear:.212,reach:.222,wide:.064,head:[.142,-.335]},
 squirrel:{base:.325,front:.176,rear:.196,reach:.206,wide:.066,head:[.112,-.335]}
}
const paint=(...stops)=>stops.map(c=>new T.Color(c))
// Colour every vertex from its place on the body, so markings run across
// the surface with soft edges instead of sitting on it as separate shapes.
function markings(k,tint){
 const c=new T.Color()
 return sculpt({add(parent,g,...args){
  const p=g.attributes.position,rgb=[]
  for(let i=0;i<p.count;i++){
   tint(c,abs(p.getX(i)),p.getY(i),p.getZ(i))
   rgb.push(c.r,c.g,c.b)
  }
  g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
  k.add(parent,g,...args)
 }}).loft
}
const ragged=(x,y,z)=>.5*sin(41*z+13*y)+.3*sin(67*y-29*x)+.2*sin(97*z+53*x)

const coats={
 dog(){
  const [tan,black,white,rust]=paint(0x9a5a2c,0x1d1916,0xefe8da,0x6d3a1c)
  return {
   body(c,x,y,z){
    const r=ragged(x,y,z)*.02
    // Black saddle, tan shoulders and thighs, white throat, chest and belly.
    c.copy(tan).lerp(rust,.35*smooth(y,.02,.13))
    c.lerp(black,smooth(y+r+.25*max(0,abs(z-.03)-.2),.018,.062)*smooth(z,-.3,-.23))
    c.lerp(white,1-smooth(y+r,-.1,-.066))
    c.lerp(white,(1-smooth(z-.35*y+r,-.345,-.31))*smooth(y,-.2,-.1))
   },
   head(c,x,y,z){
    c.copy(tan).lerp(rust,.55*smooth(y,.03,.1))
    const blaze=.004+.026*smooth(-z,.08,.165)
    c.lerp(white,(1-smooth(x,blaze,blaze+.012))*smooth(-z,.0,.03)*smooth(y,-.03,.0))
    c.lerp(white,smooth(-z+.012*ragged(x,y,z),.135,.16))
    c.lerp(white,(1-smooth(y,-.05,-.03))*smooth(-z,-.1,.02))
   },
   upper(c,x,y,z,end){c.copy(tan).lerp(white,end<0?1-smooth(y,-.15,-.07):1-smooth(y,-.27,-.18))},
   lower(c){c.copy(white)},
   ear(c,x,y){c.copy(rust).lerp(black,.45*(1-smooth(y,-.17,-.02)))},
   tail(c,u){c.copy(black).lerp(tan,smooth(u,.2,.45)).lerp(white,smooth(u,.66,.76))},
   paw:0xe9e1d2,nose:0x14110f,iris:0x5b3014,rim:0x1c1410
  }
 },
 cat(){
  const [fur,dark,pale,warm]=paint(0x83725e,0x2c2620,0xd9ccb6,0x96714e)
  const stripe=(c,v,k)=>c.lerp(dark,k*smooth(v,.15,.75))
  return {
   body(c,x,y,z){
    c.copy(fur).lerp(warm,.4*(1-smooth(y,-.05,.06)))
    c.lerp(pale,(1-smooth(y,-.112,-.07))*.85)
    c.lerp(pale,(1-smooth(z,-.33,-.27))*(1-smooth(y,-.02,.07))*.9)
    const flank=smooth(y,-.09,-.02)*(1-smooth(y,.09,.125))
    stripe(c,cos(50*(z+.55*y*sin(9*z)+.012*sin(23*z+31*y))),.8*flank)
    c.lerp(dark,.85*smooth(y,.094,.128)*smooth(z,-.26,-.16))
   },
   head(c,x,y,z){
    c.copy(fur).lerp(warm,.25)
    // The M on the forehead, cheek lines and a pale chin.
    const top=smooth(y,.038,.062)
    stripe(c,cos(150*x*(1+3*max(0,z+.05))),.85*top)
    stripe(c,sin(70*(y+.8*z)),.6*smooth(x,.062,.078)*(1-top))
    c.lerp(pale,(1-smooth(y,-.036,-.018))*smooth(-z,-.02,.05))
    c.lerp(pale,smooth(-z,.092,.108)*(1-smooth(y,-.014,.004)))
   },
   upper(c,x,y,z){c.copy(fur).lerp(warm,.25);stripe(c,sin(78*y+9*z),.75*smooth(-y,.0,.07));c.lerp(pale,(1-smooth(y,-.2,-.17))*.2)},
   lower(c,x,y){c.copy(fur).lerp(warm,.3);stripe(c,sin(84*y),.55);c.lerp(pale,.6*(1-smooth(y,-.17,-.12)))},
   ear(c,x,y){c.copy(fur).lerp(dark,.55*smooth(y,.04,.1))},
   tail(c,u){c.copy(fur);stripe(c,sin(u*47),.9*smooth(u,.1,.25));c.lerp(dark,smooth(u,.87,.93))},
   paw:0xb9a88f,nose:0x9c5a4c,iris:0x9aa53a,rim:0x1d1814
  }
 },
 squirrel(){
  const [fur,dark,white,grey]=paint(0xa4501f,0x6f2f12,0xf3ead9,0x8d6a4c)
  return {
   body(c,x,y,z){
    const r=ragged(x,y,z)*.012
    c.copy(fur).lerp(dark,.55*smooth(y,.05,.13)).lerp(grey,.3*smooth(z,.0,.2)*(1-smooth(y,.02,.09)))
    c.lerp(white,1-smooth(y+r+.25*max(0,z-.14),-.075,-.052))
    c.lerp(white,(1-smooth(z-.55*y+r,-.35,-.318))*(1-smooth(y,.05,.09)))
   },
   head(c,x,y,z){
    c.copy(fur).lerp(dark,.4*smooth(y,.03,.08)).lerp(grey,.35*smooth(x,.05,.08))
    c.lerp(white,(1-smooth(y+.2*z,-.045,-.028))*smooth(-z,-.06,.03))
    // Pale ring around the large dark eye.
    const d=Math.hypot(y-.018,z+.052)
    c.lerp(white,.55*smooth(x,.045,.06)*(1-smooth(d,.027,.034)))
   },
   upper(c,x,y){c.copy(fur).lerp(dark,.25*smooth(y,-.02,.06))},
   lower(c,x,y){c.copy(fur).lerp(dark,.35*(1-smooth(y,-.2,-.1)))},
   ear(c,x,y){c.copy(fur).lerp(dark,smooth(y,.03,.1))},
   paw:0x7d3a19,nose:0x3a211a,iris:0x140d0a,rim:0xb98a63
  }
 }
}

export function mammal(k,id){
 const {root,joint,oval,rod}=k,{loft,tube}=sculpt(k)
 const dog=id==='dog',squirrel=id==='squirrel',cat=id==='cat'
 const {base,front:foreBone,rear:hindBone,reach:span,wide,head:[headY,headZ]}=build[id]
 const coat=coats[id](),black=0x0d0b0a
 fur(k.paint,squirrel?{length:.85,contrast:.3,relief:.0011}:cat?{length:.75,contrast:.24,relief:.0009}:{length:.6,contrast:.15,relief:.0006})
 // Low-polygon beads for toes, pads and highlights.
 const bead=(o,c,x,y,z,w,h,d)=>k.add(o,new T.SphereGeometry(1,8,6).scale(w,h,d),c,x,y,z)
 root.scale.setScalar(animals[id].scale)
 const spine=joint(root,0,base,0),head=joint(spine,0,headY,headZ)
 // One continuous skin from the skull to the root of the tail.
 // Centre line, half-width and depth follow side photographs.
 const trunk=dog?[
  [0,.29,-.425,.066,.076],[0,.222,-.382,.074,.092],[0,.115,-.318,.094,.13],[0,.012,-.225,.12,.168],
  [0,-.012,-.12,.13,.17],[0,.004,.0,.124,.152],[0,.035,.115,.1,.116],[0,.036,.215,.112,.122],
  [0,.024,.3,.092,.106],[0,.03,.352,.034,.044]
 ]:cat?[
  [0,.146,-.34,.066,.066],[0,.094,-.302,.078,.09],[0,.024,-.226,.094,.122],[0,-.002,-.12,.103,.13],
  [0,-.008,.0,.106,.13],[0,.002,.11,.103,.124],[0,.012,.2,.106,.126],[0,.012,.285,.086,.104],[0,.03,.335,.03,.036]
 ]:[
  [0,.115,-.335,.062,.064],[0,.068,-.292,.074,.088],[0,.014,-.21,.09,.108],[0,.014,-.1,.095,.112],
  [0,.024,.02,.106,.128],[0,.022,.13,.124,.15],[0,.004,.225,.122,.146],[0,.0,.31,.075,.092],[0,.012,.352,.026,.034]
 ]
 markings(k,coat.body)(spine,0,trunk,cat?40:30,cat?6:4)
 const skull=dog?[
  [0,-.012,.105,.028,.036],[0,.012,.062,.077,.084],[0,.026,-.008,.088,.085],[0,.022,-.07,.076,.07],
  [0,-.004,-.116,.052,.056],[0,-.021,-.165,.044,.054],[0,-.025,-.215,.041,.049],[0,-.021,-.247,.032,.036],[0,-.012,-.263,.011,.014]
 ]:cat?[
  [0,-.004,.092,.028,.034],[0,.008,.05,.083,.08],[0,.01,-.012,.096,.085],[0,.004,-.06,.084,.074],
  [0,-.014,-.093,.057,.051],[0,-.025,-.113,.036,.033],[0,-.024,-.126,.012,.013]
 ]:[
  [0,.0,.088,.024,.03],[0,.012,.05,.066,.068],[0,.014,-.008,.073,.07],[0,.006,-.058,.06,.058],
  [0,-.01,-.102,.042,.042],[0,-.02,-.136,.027,.027],[0,-.02,-.152,.009,.01]
 ]
 markings(k,coat.head)(head,0,skull,28,5)
 const ears=[],eyes=[]
 const [ex,ey,ez,er]=dog?[.0495,.034,-.099,.0172]:cat?[.0405,.013,-.094,.0195]:[.0545,.019,-.053,.0215]
 const tip=skull.at(-1),nose=tip[2]
 // Eyes keep a wet, polished surface instead of the coat material.
 const wet=new T.MeshStandardMaterial({vertexColors:true,roughness:.12,metalness:0})
 for(const s of [-1,1]){
  // Muzzle pads carry the whiskers and shape the upper lip.
  if(!dog)oval(head,squirrel?0xeadcc6:0xd9ccb6,s*(cat?.019:.012),tip[1]-.013,nose+.017,cat?.023:.015,cat?.017:.012,.021)
  oval(head,coat.rim,s*(ex-.0015),ey,ez+(cat?.003:.001),er*(squirrel?.62:1.12),er*1.14,er*(cat?.75:squirrel?1.14:.95))
  const eye=joint(head,s*ex,ey,ez)
  eye.userData.surface=wet
  eye.rotation.y=-s*(dog?.5:cat?.42:1.2)
  eyes.push(eye)
  oval(eye,coat.iris,0,0,0,er,er,er*.86)
  oval(eye,black,0,0,-er*.42,er*(cat?.27:dog?.62:.8),er*(cat?.8:dog?.62:.8),er*.54)
  bead(eye,0xffffff,-s*er*.32,er*.38,-er*.83,er*.17,er*.17,er*.08)
  const ear=joint(head,s*(dog?.07:cat?.055:.044),dog?.075:cat?.066:.058,dog?.022:.018)
  ears.push({ear,s})
  const flap=markings(k,coat.ear)
  if(dog){
   // Long soft ears fold at the top and hang beside the jaw.
   flap(ear,0,[[0,.0,0,.016,.034],[s*.03,-.012,.004,.014,.052],[s*.041,-.07,.0,.0115,.062],
    [s*.04,-.135,-.008,.0105,.055],[s*.034,-.185,-.014,.0075,.032],[s*.031,-.203,-.016,.003,.008]],18)
  }else{
   const h=cat?.084:.1,w=cat?.045:.03
   flap(ear,0,[[0,-.02,.004,w,.02],[s*.008,h*.32,.004,w*.82,.0145],[s*.015,h*.7,.006,w*.45,.0085],[s*.019,h,.008,.004,.003]],16,3)
   loft(ear,cat?0xa9786a:0x8a5a42,[[s*.002,.0,-.013,w*.66,.006],[s*.008,h*.36,-.0085,w*.56,.0045],[s*.0145,h*.74,-.001,w*.24,.002]],10,3)
   // Winter tufts on the ears of the Caucasian squirrel.
   if(squirrel)for(let j=0;j<11;j++){
    const a=j*2.4,q=.004+.0009*j
    rod(ear,j%3?0x4e210e:0x7a3716,[s*.018+q*cos(a),h-.02,.008+q*sin(a)],[s*.03+3.2*q*cos(a),h+.058-.0022*j,.02+2.5*q*sin(a)],.0036,.0006)
   }
  }
  if(!dog)for(let j=0;j<5;j++){
   const y=tip[1]-.008-j*.004,l=cat?.125:.09
   tube(head,cat?0xf3ede2:0x2a1a14,[[s*.028,y,nose+.02],[s*(.028+l*.55),y+.012-j*.006,nose+.008+j*.004],[s*(.028+l),y+.004-j*.013,nose+.03+j*.009]],.0008,6,3)
  }
  // Mouth line under the nose.
  tube(head,0x2a1a16,[[0,tip[1]-.02,nose+.002],[s*.013,tip[1]-(dog?.034:.027),nose+.008],[s*(dog?.036:cat?.034:.02),tip[1]-(dog?.03:.022),nose+(dog?.06:.027)]],.0021,8,5)
  bead(head,black,s*(dog?.0095:.0045),tip[1]+(dog?.0:-.002),nose-(dog?.0155:.0075),dog?.004:.0018,dog?.0035:.0016,.0025)
 }
 oval(head,coat.nose,0,tip[1]+.003,nose+.002,dog?.021:cat?.0105:.0085,dog?.0165:.0075,dog?.0155:.009)
 if(dog){
  // Leather collar with a brass buckle ring and tag.
  const collar=new T.TorusGeometry(1,.115,8,40).scale(.078,.1,.11).rotateX(1.02)
  k.add(spine,collar,0x7c1f1b,0,.196,-.366)
  bead(spine,0xc9a24a,0,.092,-.427,.017,.021,.006)
  rod(spine,0xc9a24a,[0,.121,-.42],[0,.104,-.424],.0035)
 }
 const legs=[]
 for(const s of [-1,1])for(const end of [-1,1]){
  const l=end<0?foreBone:hindBone
  const hip=joint(spine,s*wide,0,end*span),knee=joint(hip,0,-l,0),paw=joint(knee,0,-l,0)
  paw.name=end<0?'forepaw':'hindpaw'
  const t=dog?1:cat?.84:.86,upper=markings(k,(c,x,y,z)=>coat.upper(c,x,y,z,end)),lower=markings(k,coat.lower)
  if(end>0){
   // Broad thigh, stifle, then a shank running back to the hock.
   const m=squirrel?1.32:1
   upper(hip,0,[[-s*.012,.082,.012,.03*t*m,.05*t*m],[0,.03,.016,.056*t*m,.094*t*m],[s*.004,-.052,.004,.055*t*m,.088*t*m],
    [s*.002,-l*.62,-.004,.041*t,.058*t],[0,-l-.012,-.002,.028*t,.036*t]],20,4)
   lower(knee,0,[[0,.034,-.002,.012*t,.016*t],[0,.004,0,.0275*t,.036*t],[0,-.026,.008,.0285*t,.038*t],[0,-l*.36,.03,.02*t,.028*t],[0,-l*.56,.045,.016*t,.024*t],
    [0,-l*.68,.036,.0165*t,.02*t],[0,-l*.88,.008,.0165*t,.0175*t],[0,-l,-.004,.018*t,.019*t]],14,3)
  }else{
   // Shoulder blade and upper arm blend into a straight forearm.
   upper(hip,0,[[-s*.016,.098,.014,.022*t,.036*t],[-s*.004,.05,.002,.044*t,.074*t],[0,-.03,-.006,.045*t,.069*t],
    [0,-l*.62,.004,.034*t,.047*t],[0,-l-.012,.004,.026*t,.033*t]],18,4)
   lower(knee,0,[[0,.032,.004,.012*t,.015*t],[0,.004,.003,.0255*t,.032*t],[0,-.03,0,.026*t,.031*t],[0,-l*.52,0,.02*t,.0225*t],
    [0,-l*.74,-.003,.0195*t,.0215*t],[0,-l*.9,0,.0175*t,.018*t],[0,-l,-.004,.019*t,.02*t]],14,3)
  }
  const long=squirrel&&end>0?1.5:1
  bead(paw,coat.paw,0,-.015,-.012*long,.026*t,.022,.038*t*long)
  for(let j=-1.5;j<=1.5;j++){
   const x=j*.0145*t,z=(-.043+.006*abs(j))*t*long
   bead(paw,coat.paw,x,-.0215,z,.0095*t,.0135,.0185*t)
   rod(paw,0x2b211b,[x,-.021,z-.014*t],[x,-.031,z-(squirrel?.031:.025)*t],.0032*t,.0009)
  }
  bead(paw,0x2a211d,0,-.031,-.018*long,.02*t,.006,.028*t*long)
  legs.push({hip,knee,paw,end,s,l})
 }
 const tail=joint(spine,0,squirrel?.02:.05,.32)
 let plume
 if(squirrel){
  // Loft two poses with matching rings. The GPU interpolates both the
  // surface and the normals of every lock, keeping one draw for the tail.
  const straight=new T.Group()
  const core=0x7b3715
  loft(straight,core,[[0,0,0,.034,.036],[0,.05,.16,.043,.04],[0,.075,.38,.05,.044],
   [0,.065,.61,.052,.045],[0,.012,.82,.04,.034],[0,-.05,.985,.012,.012]],12,3)
  pose.afterBake=()=>{
   plume=tail.children[0]
   const target=straight.children[0].geometry
   for(const key of ['position','normal'])plume.geometry.morphAttributes[key]=[target.attributes[key]]
   plume.updateMorphTargets()
  }
  // The raised tail rises off the rump and rolls back at the tip.
  loft(tail,core,[[0,0,0,.034,.036],[0,.105,.135,.043,.04],[0,.31,.215,.05,.044],
   [0,.53,.2,.052,.045],[0,.69,.25,.04,.034],[0,.74,.38,.012,.012]],12,3)
  // Long guard hairs part to both sides, paler at the outer edge.
  const spineLine=points=>new T.CatmullRomCurve3(points.map(([y,z])=>new T.Vector3(0,y,z)),false,'catmullrom')
  const lines=[spineLine([[0,0],[.05,.16],[.075,.38],[.065,.61],[.012,.82],[-.05,.985]]),
   spineLine([[0,0],[.105,.135],[.31,.215],[.53,.2],[.69,.25],[.74,.38]])]
  const frames=lines.map(line=>u=>{
   const p=line.getPoint(min(1,u)),d=line.getTangent(min(1,u))
   p.addScaledVector(d,max(0,u-1)*.9)
   return [p,d]
  })
  const locks=[0x9a4a20,0x7f381a,0xac5c2c,0x6a2d14,0xb97744]
  for(let i=0;i<132;i++){
   const a=i*2.39996,t=.03+.8*((i*.618034)%1),w=.86+.2*sin(i*5.1),curl=sin(i*3.7)
   const swell=.5+.5*sin(PI*min(1,.12+t*.95))
   const colour=locks[(i*7)%5],width=[.012,.026,.02,.0012]
   for(const [node,frame] of [[straight,frames[0]],[tail,frames[1]]]){
    loft(node,colour,[.34,.78,1.12,1.34].map((r,j)=>{
     const [p,d]=frame(t+j*.082),q=r*swell*w
     const out=sin(a)*q*.092,x=cos(a)*q*.122+.008*curl*j
     return [x,p.y+out*d.z,p.z-out*d.y,width[j],width[j]*.7]
    }),4,2)
   }
  }
 }else{
  // One tapered skin, ringed on the cat and carried like a sabre on the hound.
  const at=u=>dog?[0,.34*u**1.7,.4*u*(1-.27*u),mix(.031,.012,u),mix(.034,.012,u)]
   :[0,.62*u-.05*sin(u*PI),.22*sin(2.9*u)+.1*u*u,mix(.028,.0205,u),mix(.029,.0205,u)]
  const path=Array.from({length:25},(_,i)=>at(i/24))
  path.push([0,path[24][1]+.014,path[24][2]+(dog?.004:.006),.003,.003])
  const top=path[24][1]
  const length=y=>dog?(max(0,y)/top)**(1/1.7):max(0,min(1,y/top))
  markings(k,(c,x,y)=>coat.tail(c,length(y)))(tail,0,path,14,cat?3:2)
 }
 let clock=0,run=0,cycle=0,quick=0
 const scale=animals[id].scale
 function pose(dt,turn,phase,slope,travel=0){
  clock+=dt
  const speed=abs(travel)/max(.001,dt)/scale
  run+=(min(1,speed*4)-run)*(1-exp(-dt*18))
  quick+=(smooth(speed,1.1,2.25)-quick)*(1-exp(-dt*9))
  // Measure distance in body units. At a walk each hind paw leads its
  // forepaw by a quarter cycle. At a trot diagonal pairs touch together.
  const length=squirrel?mix(1.23,2.16,quick):mix(.66,cat?1.48:1.26,quick)
  cycle=wrap(cycle+travel/(scale*length))
  const stride=cycle*2*PI
  const leap=squirrel?sin(PI*min(1,max(0,(cycle-.49)/.51)))**2:0
  const nod=squirrel?-.21*sin(stride+.5):.029*sin(stride*2-.3)
  spine.position.y=base+run*(squirrel?.113*leap-.04:.014*sin(stride*2-1.1)-.012)
  spine.rotation.x=nod*run
  head.rotation.y=turn*.38+sin(clock*1.9)*.11*(1-run)
  head.rotation.x=-slope*.6+.055*sin(clock*3)*(1-run)-spine.rotation.x*.83
  head.position.y=headY-run*(cat?.076:dog?.025:.013)+.006*sin(clock*3)
  for(const eye of eyes)eye.scale.y=1-.94*max(0,cos(clock*1.75+2))**170
  for(const {ear,s} of ears){
   ear.rotation.x=dog?-.16*run*cos(stride*2-.7):.28*max(0,sin(clock*3+s))**12
   ear.rotation.z=s*(dog?.23*run*abs(sin(stride)):-.1)+turn*.14
  }
  tail.rotation.y=(squirrel?-.15:0)+sin(clock*(dog?8:3))*(dog?.57:.28)-turn*.29
  if(plume)plume.morphTargetInfluences[0]=run*(.69+.31*leap)
  tail.rotation.x=squirrel?.18+run*(-.14+.091*sin(stride-1.1))-spine.rotation.x:cat?.15*sin(clock*3)+run*.97:.14*sin(clock*3+stride)
  const pitch=spine.rotation.x
  for(const {hip,knee,paw,end,s,l} of legs){
   const front=end<0
   const offset=squirrel?(front?0:.29)+s*.014:(s>0?.5:0)+(front?mix(.25,.5,quick):0)
   const p=wrap(cycle-offset)
   const stance=min(squirrel?.28:.61,(squirrel?.36:.39)/length)
   const swing=max(0,(p-stance)/(1-stance))
   const lift=sin(PI*swing)**2
   // During support the paw travels backwards exactly as fast as the body.
   const step=length*(min(p,stance)-stance*.5-stance*smooth(swing,0,1))
   const extension=leap*smooth(swing,0,.15)*(1-smooth(swing,.91,1))
   const z=mix(step,end*(span+.07),extension)*run+end*span*(1-cos(pitch))
   const rise=run*(lift*(squirrel?.136:front?.099:.08)+extension*.156)
   const y=spine.position.y-end*span*sin(pitch)-.037-rise
   // Let the shoulder blade slide a little when the leg reaches forward.
   const reach=Math.hypot(y,z)
   const slide=max(0,reach-2*l)/max(.001,reach)
   hip.position.y=(-y*cos(pitch)+z*sin(pitch))*slide
   hip.position.z=end*span+(z*cos(pitch)+y*sin(pitch))*slide
   const bend=end*Math.acos(min(1,reach/(2*l)))
   hip.rotation.x=-Math.atan2(z,y)+bend-pitch
   knee.rotation.x=-2*bend
   paw.rotation.x=-pitch-hip.rotation.x-knee.rotation.x-.37*lift*run
  }
 }
 pose(0,0,0,0,0)
 return pose
}

// Arched vanes with a raised shaft. Both sides are coloured so the white
// bars stay visible on the upstroke. Bake all vanes into the parent joint.
function vane(add,parent,start,end,width,color,barred=false){
 const [x,y,z]=start,dx=end[0]-x,dz=end[2]-z,length=Math.hypot(dx,dz)
 const points=[],colors=[],indices=[],ink=new T.Color(color),spot=new T.Color(0xfff6df)
 for(let i=0;i<=24;i++){
  const u=i/24,w=width*(.46+.54*sin(Math.PI*u))*(1-u**9)
  for(let j=0;j<5;j++){
   const f=(j-2)*.5
   points.push(x+dx*u-dz/length*f*w,y+(end[1]-y)*u+w*(.21-.29*f*f),z+dz*u+dx/length*f*w)
   const pale=barred&&i>=8&&i<22&&i%5<2&&j!==2
   const c=pale?spot:ink,light=j===2?1.55:1
   colors.push(c.r*light,c.g*light,c.b*light)
   const k=i*5+j
   if(i&&j)indices.push(k-6,k-1,k,k,k-5,k-6)
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(points,3))
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 g.setIndex(indices);g.computeVertexNormals();add(parent,g,color,0,0,0)
}

export function woodpecker(k){
 const {root,joint,oval,rod,add}=k,{loft,tube}=sculpt(k)
 const black=0x14161b,white=0xf3ecda,red=0xc4241a
 const [ink,pale,scarlet,buff]=paint(black,white,red,0xd9c7a6)
 // Great spotted woodpecker: black back, buff breast, scarlet vent, white
 // cheeks framed by a black moustache and a red nape on the male.
 markings(k,(c,x,y,z)=>{
  const r=.003*ragged(x*4,y*4,z*4)
  c.copy(ink).lerp(buff,1-smooth(y+r,-.012,-.004))
  c.lerp(ink,smooth(x,.026,.034)*(1-smooth(z,-.052,-.038))*smooth(y,-.026,-.014))
  c.lerp(scarlet,smooth(z+r,.03,.042)*(1-smooth(y,-.012,-.003)))
 })(root,0,[[0,.03,-.092,.022,.024],[0,.02,-.072,.028,.031],[0,.004,-.043,.038,.042],[0,-.003,-.01,.0425,.045],
  [0,-.002,.028,.037,.037],[0,.002,.062,.024,.024],[0,.003,.088,.011,.01],[0,.003,.096,.003,.003]],30,5)
 const head=joint(root,0,.034,-.078),tail=joint(root,0,0,.062)
 markings(k,(c,x,y,z)=>{
  c.copy(ink)
  c.lerp(pale,(1-smooth(Math.hypot((y+.001)*1.25,z+.006),.0155,.02))*smooth(x,.014,.021))
  c.lerp(pale,.8*(1-smooth(z,-.035,-.0295))*(1-smooth(y,.004,.01)))
  c.lerp(scarlet,smooth(z,.013,.018)*smooth(y,.004,.01))
  c.lerp(buff,(1-smooth(y,-.021,-.015))*(1-smooth(x,.012,.018)))
 })(head,0,[[0,-.008,.037,.013,.014],[0,.0,.026,.025,.026],[0,.004,.006,.0305,.0305],[0,.004,-.014,.028,.027],[0,.0,-.03,.0185,.0185],[0,-.003,-.04,.009,.01]],28,5)
 // Chisel bill with a ridged upper half, bristles at its base.
 loft(head,0x55565a,[[0,.0,-.034,.0095,.0085],[0,-.001,-.052,.0072,.0062],[0,-.003,-.074,.0045,.0042],[0,-.005,-.093,.0015,.0016]],14,4)
 loft(head,0x77787a,[[0,-.006,-.034,.0078,.0055],[0,-.006,-.055,.0055,.0042],[0,-.0062,-.087,.0015,.0012]],12,3)
 for(let i=0;i<8;i++){const q=(i-3.5)/3.5;rod(head,0x3a3428,[q*.0085,.006-.004*q*q,-.036],[q*.0095,.007-.006*q*q,-.05],.0009,.0002)}
 const wings=[]
 for(const s of [-1,1]){
  tube(head,black,[[s*.0145,-.0085,-.034],[s*.0245,-.0165,-.018],[s*.0285,-.0175,.0],[s*.0265,-.013,.016]],.0034,14,7)
  oval(head,0x2a2622,s*.0245,.0085,-.0165,.0032,.0062,.0062)
  oval(head,0x7c2417,s*.0258,.0085,-.017,.0032,.005,.005)
  oval(head,black,s*.0277,.0085,-.0174,.0022,.0032,.0032)
  oval(head,white,s*.0294,.0102,-.0188,.0008,.0011,.0011)
  // Feet drawn up into the belly feathers.
  rod(root,0x5e5a52,[s*.014,-.033,.012],[s*.017,-.047,.03],.0026)
  for(let j=-1;j<=1;j++)rod(root,0x5e5a52,[s*.017,-.047,.03],[s*(.017+j*.006),-.045,.05],.0017,.0007)
  const wing=joint(root,s*.023,.016,-.025),hand=joint(wing,s*.069,0,.009)
  wings.push({wing,hand,s})
  // Overlapping coverts with a white shoulder patch over the flight feathers.
  oval(wing,black,.045*s,-.006,.021,.062,.0065,.034)
  for(let r=0;r<3;r++)for(let i=0;i<7;i++){
   const u=i/6
   vane(add,wing,[s*(.004+.082*u),.009-.0014*r-.002*u,-.008+r*.011+.006*u],[s*(.007+.088*u),.0085-.0026*r-.003*u,.018+r*.0135+.006*u],.0105,r>0&&i>0&&i<4?white:black)
  }
  for(let i=0;i<10;i++){
   const u=i/9
   vane(add,hand,[s*.009,.003-.0005*i,.004+.034*u],
    [s*(.121-.066*u*u),-.008,.007+.092*u],.011,i%2?black:0x262834,true)
  }
  for(let i=0;i<6;i++){
   const u=i/5
   vane(add,wing,[s*(.024+.042*u),0,.024],[s*(.033+.085*u),-.006,.107+.007*sin(u*3)],.013,black,true)
  }
  for(let i=0;i<5;i++)vane(add,tail,[s*.002*i,0,0],[s*(.004+.007*i),-.009,.102-.002*i*i],.007,i>=3?white:black)
 }
 return (t,age,bank,beat,phase,climb)=>{
  // Four fast strokes, then sweep both wings back against the body.
  // The little arc belongs to the model only, never to the pilot camera.
  const cycle=wrap(t/.86),stroke=cycle*2*PI*6
  const flap=smooth(cycle,0,.09)*(1-smooth(cycle,.58,.71))
  const fold=1-flap,arc=2*PI*(cycle-.29)
  root.position.y=.047*sin(arc)
  root.rotation.x=climb+.13*cos(arc)
  head.rotation.y=.12*sin(t*4)+bank*.3
  head.rotation.x=-.1*cos(arc)
  tail.rotation.y=-bank*.42
  tail.scale.x=.79+abs(bank)*.7+.34*flap
  tail.rotation.x=.09*sin(stroke-.6)*flap-climb*.25-.14*cos(arc)
  for(const {wing,hand,s} of wings){
   wing.rotation.order='YXZ'
   wing.rotation.y=-s*(1.39*fold+.14*flap*(1+cos(stroke)))
   wing.rotation.z=s*(.14+sin(stroke)*(.72+.27*beat))*flap+bank*.09
   wing.rotation.x=-.21*fold+.19*flap*cos(stroke)
   wing.scale.z=1-.68*fold
   hand.rotation.z=s*.48*flap*sin(stroke-1.1)
   hand.rotation.y=-s*(.23*fold+.26*flap*(1+cos(stroke)))
  }
 }
}
