import * as T from './three.module.min.js'
import {sculpt} from './sculpt.js?v=2721'

const {sin,cos,PI,sign}=Math
const {smoothstep:smooth}=T.MathUtils
export const skinTone=0xc58f6b

// Shared figure for riders and walkers, in metres. Faces -Z.
export function figure(k){
 const {oval,rod,box,add}=k,{loft,tube}=sculpt(k)
 const bead=(o,c,x,y,z,w,h,d)=>add(o,new T.SphereGeometry(1,10,7).scale(w,h,d),c,x,y,z)
 // Loft with colours chosen from the vertex position, for seams and panels.
 function dyed(parent,tint,sections,sides=24,steps=4){
  const c=new T.Color()
  sculpt({add(o,g,...args){
   const p=g.attributes.position,rgb=[]
   for(let i=0;i<p.count;i++){
    c.set(tint(p.getX(i),p.getY(i),p.getZ(i)))
    rgb.push(c.r,c.g,c.b)
   }
   g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
   add(o,g,...args)
  }}).loft(parent,0,sections,sides,steps)
 }
 // Head centred between the ears, about 24 cm from chin to crown.
 function head(o,x,y,z,{hair=0x35241a,glasses=false,bare=false}={}){
  const at=(sx,sy,sz,w,h)=>[x+sx,y+sy,z+sz,w,h]
  loft(o,skinTone,[at(0,-.128,-.046,.022,.02),at(0,-.112,-.036,.043,.045),at(0,-.075,-.02,.06,.071),
   at(0,-.03,-.006,.069,.087),at(0,.02,0,.073,.094),at(0,.07,.006,.072,.091),at(0,.108,.01,.05,.066),at(0,.122,.012,.014,.02)],28,4)
  // Nose bridge and tip, lips, brows and eye sockets.
  loft(o,skinTone,[at(0,.026,-.086,.008,.009),at(0,-.006,-.096,.0095,.012),at(0,-.03,-.1035,.0135,.0125),at(0,-.043,-.092,.0115,.008)],10,3)
  loft(o,0xa9604f,[at(-.024,-.071,-.083,.002,.003),at(0,-.069,-.0915,.007,.0055),at(.024,-.071,-.083,.002,.003)],8,3)
  rod(o,0x6d3a30,[x-.02,y-.0705,z-.0885],[x+.02,y-.0705,z-.0885],.0012)
  for(const s of [-1,1]){
   bead(o,0xb87f60,x+s*.0315,y+.004,z-.0815,.0165,.0095,.008)
   bead(o,0xf3efe8,x+s*.0315,y+.004,z-.0845,.0125,.0062,.0066)
   bead(o,0x3b2a1e,x+s*.0315,y+.004,z-.0895,.0052,.0055,.0025)
   tube(o,hair,[[x+s*.015,y+.021,z-.0935],[x+s*.034,y+.0265,z-.089],[x+s*.05,y+.021,z-.076]],.0032,8,6)
   loft(o,skinTone,[at(s*.07,-.035,.004,.005,.008),at(s*.079,-.01,.01,.007,.015),at(s*.083,.016,.014,.007,.017),at(s*.076,.031,.008,.004,.008)],10,3)
   if(glasses){
    bead(o,0x14181d,x+s*.033,y+.004,z-.0935,.029,.018,.0085)
    tube(o,0x14181d,[[x+s*.058,y+.007,z-.084],[x+s*.074,y+.009,z-.045],[x+s*.079,y+.007,z+.008]],.0028,8,5)
   }
  }
  if(glasses)rod(o,0x14181d,[x-.012,y+.008,z-.1],[x+.012,y+.008,z-.1],.003)
  // Hair hugs the back of the skull and stops at the nape.
  loft(o,hair,[at(0,-.062,.056,.045,.022),at(0,-.03,.038,.066,.056),at(0,.02,.026,.0765,.074),
   at(0,.07,bare?.012:.02,.0755,bare?.094:.08),at(0,.112,.013,.053,.07),at(0,.128,.014,.015,.02)],24,4)
 }
 function neck(o,from,to){
  loft(o,skinTone,[[...from,.06,.062],[(from[0]+to[0])/2,(from[1]+to[1])/2,(from[2]+to[2])/2,.054,.057],[...to,.054,.06]],18,3)
 }
 // Tapered sleeve with a fold at the elbow, finished by a hand.
 function arm(o,shoulder,elbow,hand,sleeve,{glove,long=true,grip=true,thick=1}={}){
  const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)
  const r=(p,w,d=w)=>[...p,w*thick,d*thick]
  const bare=glove&&!long?skinTone:sleeve
  loft(o,sleeve,[r(mix(shoulder,elbow,-.16),.022),r(mix(shoulder,elbow,-.08),.047,.05),r(mix(shoulder,elbow,.08),.058,.063),r(mix(shoulder,elbow,.45),.049,.054),r(mix(shoulder,elbow,long?.98:.68),long?.041:.047,long?.043:.05)],18,4)
  if(!long)loft(o,skinTone,[r(mix(shoulder,elbow,.6),.04,.043),r(mix(shoulder,elbow,.98),.036,.038)],16,3)
  loft(o,long?sleeve:bare,[r(mix(elbow,hand,-.05),.034),r(mix(elbow,hand,.03),.04,.042),r(mix(elbow,hand,.32),.04,.042),r(mix(elbow,hand,.84),long?.03:.0245,long?.032:.026)],16,4)
  const colour=glove??skinTone,[x,y,z]=hand,side=sign(x)||1
  rod(o,colour,mix(elbow,hand,.83),mix(elbow,hand,.97),.027,.029)
  bead(o,colour,x,y+.004,z,.0375,.024,.041)
  for(let i=0;i<4;i++){
   const fx=x+side*(.026-i*.0175)
   if(grip)tube(o,glove&&!long&&i<9?colour:colour,[[fx,y+.013,z-.022],[fx,y+.008,z-.049],[fx,y-.018,z-.052],[fx,y-.031,z-.03]],.0088,8,6)
   else tube(o,colour,[[fx,y-.004,z-.014],[fx,y-.035,z-.019],[fx,y-.066,z-.012]],.0085,7,6)
  }
  tube(o,colour,[[x-side*.034,y+.004,z+.014],[x-side*.043,y-.008,z-.016],[x-side*.03,y-.022,z-.034]],.0098,7,6)
 }
 // Thigh and calf keep the joint lengths used by the pedalling solver.
 function thigh(o,cloth,l,{short=false,w=1}={}){
  loft(o,cloth,[[0,.05,.012,.055*w,.07*w],[0,-.02,.008,.083*w,.098*w],[0,-l*.35,-.004,.077*w,.088*w],[0,-l*(short?.72:.8),-.006,.062*w,.068*w],[0,short?-l*.76:-l-.01,-.002,.055*w,short?.063*w:.062*w]],20,4)
  if(short){
   loft(o,skinTone,[[0,-l*.66,-.006,.055,.061],[0,-l*.86,-.007,.05,.055],[0,-l-.012,-.004,.047,.052]],18,3)
  }
 }
 function calf(o,cloth,l,{short=false,w=1,sock=0xf1f1ee}={}){
  const c=short?skinTone:cloth
  loft(o,c,[[0,.035,-.002,.03*w,.034*w],[0,.0,-.006,.048*w,.054*w],[0,-l*.3,.012,.05*w,.059*w],[0,-l*.62,.006,.039*w,.044*w],[0,-l*.93,0,(short?.029:.043)*w,(short?.034:.05)*w]],18,4)
  if(short)loft(o,sock,[[0,-l*.66,.005,.0385,.043],[0,-l*.8,.001,.034,.039],[0,-l*.98,-.002,.033,.04]],16,3)
 }
 function shoe(o,y,z,{colour=0x23272d,sole=0xd7d3c9,lace=0xe9e6df}={}){
  // Heel, instep and toe box above a separate outsole.
  loft(o,colour,[[0,y-.018,z+.088,.012,.022],[0,y-.004,z+.068,.036,.045],[0,y+.006,z+.02,.041,.052],[0,y-.012,z-.055,.043,.036],
   [0,y-.021,z-.115,.046,.027],[0,y-.026,z-.158,.034,.02],[0,y-.029,z-.176,.012,.01]],20,4)
  loft(o,sole,[[0,y-.05,z+.094,.022,.006],[0,y-.05,z+.07,.038,.011],[0,y-.05,z-.02,.037,.01],[0,y-.049,z-.11,.047,.011],[0,y-.047,z-.165,.032,.009],[0,y-.045,z-.182,.01,.005]],14,3)
  for(let i=0;i<4;i++)rod(o,lace,[-.017,y+.031-i*.0085,z-.027-i*.017],[.017,y+.031-i*.0085,z-.027-i*.017],.0028)
 }
 // Vented cycling shell with a peak and chin straps.
 function bikeHelmet(o,x,y,z,colour,accent){
  loft(o,0x1b1f24,[[x,y+.035,z+.012,.086,.112],[x,y+.075,z+.012,.09,.12],[x,y+.11,z+.012,.074,.1],[x,y+.136,z+.012,.034,.05]],28,3)
  const ribs=7
  for(let i=0;i<ribs;i++){
   const u=(i-(ribs-1)/2)/((ribs-1)/2),w=.094*u
   const points=Array.from({length:9},(_,j)=>{
    const a=-.16*PI+1.16*PI*j/8,r=Math.sqrt(Math.max(.05,1-.72*u*u))
    return [x+w*(1-.12*sin(a)),y+.052+.098*r*sin(Math.max(0,a))+(a<0?-.012:0),z+.012-.132*cos(a)*(.7+.3*r),.0128,.0085]
   })
   loft(o,i%2?accent:colour,points,10,3)
  }
  add(o,new T.TorusGeometry(1,.105,10,40).rotateX(PI/2).scale(.092,.12,.124),colour,x,y+.052,z+.012)
  loft(o,0x1b1f24,[[x-.066,y+.053,z-.105,.004,.01],[x,y+.06,z-.156,.005,.016],[x+.066,y+.053,z-.105,.004,.01]],8,5)
  for(const s of [-1,1]){
   rod(o,0x23272c,[x+s*.081,y+.045,z-.03],[x+s*.066,y-.075,z-.02],.0042)
   rod(o,0x23272c,[x+s*.081,y+.04,z+.03],[x+s*.068,y-.07,z-.018],.0042)
   rod(o,0x23272c,[x+s*.066,y-.075,z-.02],[x,y-.133,z-.036],.0042)
  }
 }
 return {head,neck,arm,thigh,calf,shoe,bikeHelmet,dyed,loft,tube,bead}
}
