// «Тарелка» above Dombay: a Futuro house, a smooth plastic ellipsoid eight
// metres across on a steel ring with four pairs of legs. Shape, windows and
// surroundings follow visitors' photographs; the terrace is approximate.
import * as T from './three.module.min.js'

const {PI,sin,cos,hypot,atan2,sqrt,max,min,abs}=Math
const shell='#c3dbe4',seam='#93b4c1',rim='#eef4f5',dark='#26333b',steel='#59636a',wood='#8d6442',plank='#a67b53'
export const saucerPoint=[-85716.35,67223.16]
const turn=.7,A=4,B=2.02,middle=3.55

function register(art){
 art.geometry('saucerShell',new T.SphereGeometry(.5,48,24))
 // Raised oval frame and the slightly domed acrylic pane inside it.
 art.geometry('saucerRim',new T.TorusGeometry(.5,.075,6,20))
 art.geometry('saucerPane',new T.SphereGeometry(.5,16,8))
}
// Radius of the ellipsoid at a height above its middle.
const radius=y=>A*sqrt(max(0,1-(y/B)**2))

function body(f){
 f.part('saucerShell',0,middle,0,2*A,2*B,2*A,shell)
 // Horizontal joint and the sixteen moulded segments.
 for(let i=0;i<48;i++){
  const a=i*PI/24,b=a+PI/24,r=A+.012
  f.rod(r*cos(a),middle,r*sin(a),r*cos(b),middle,r*sin(b),.075,i%2?seam:'#a4c2cd')
 }
 for(let i=0;i<16;i++){
  const a=(i+.5)*PI/8,at=t=>{const y=B*sin(t),r=radius(y)+.008;return [r*cos(a),middle+y,r*sin(a)]}
  for(const [from,to] of [[.05,1.38],[-1.2,-.05]])for(let k=0;k<6;k++)
   f.rod(...at(from+(to-from)*k/6),...at(from+(to-from)*(k+1)/6),.032,seam)
 }
 // Oval portholes lean with the shell. The door takes the place of one.
 for(let i=0;i<16;i++){
  const a=i*PI/8
  if(i===4)continue
  const y=.52,r=radius(y),lean=atan2(y*A*A,r*B*B)
  const w=f.frame(r*cos(a),middle+y,r*sin(a),a-PI/2)
  w.part('saucerPane',0,0,-.03,1.02,.66,.2,dark,0,0,i%3?0:2,-lean)
  w.part('saucerRim',0,0,.03,1.08,.72,.9,rim,0,0,0,-lean)
 }
 // Roof vent, lightning rod and beacon.
 f.cyl(0,middle+B+.05,0,1.15,.16,rim);f.part('orb',0,middle+B+.15,0,.95,.42,.95,'#dbe7ea')
 f.cyl(0,middle+B+.62,0,.06,.6,steel);f.part('orb',0,middle+B+.95,0,.16,.16,.16,'#f86d53',0,0,2)
}

function legs(f,ground){
 const y=1.98,r=2.65
 for(let i=0;i<32;i++){
  const a=i*PI/16,b=a+PI/16
  f.rod(r*cos(a),y,r*sin(a),r*cos(b),y,r*sin(b),.15,steel)
 }
 for(let i=0;i<4;i++)for(const s of [-1,1]){
  const a=(i+.5)*PI/2+s*.27,b=(i+.5)*PI/2+s*.06,q=3.5
  const u=q*cos(b),v=q*sin(b),h=ground(u,v)
  f.rod(r*cos(a),y,r*sin(a),u,h+.1,v,.14,steel)
  if(s>0)f.cyl(q*cos((i+.5)*PI/2),ground(q*cos((i+.5)*PI/2),q*sin((i+.5)*PI/2))-.25,q*sin((i+.5)*PI/2),1.05,1,'#8d8f8c')
 }
}

function stair(f,ground){
 // The hatch folds down out of the lower half, as on the original houses.
 const top=2.35
 f.box(0,3.02,3.42,1.3,1.65,.5,rim,0,0,0,.12);f.box(0,3.02,3.66,1.02,1.42,.12,dark,0,0,2,.12)
 const end=6.9,h=ground(0,end),n=max(7,min(14,Math.ceil((top-h)/.2)))
 for(let i=0;i<n;i++){const t=(i+.5)/n;f.box(0,top+(h-top)*t,3.75+(end-3.75)*t,1.1,.06,.34,'#8b959a')}
 for(const s of [-1,1]){
  f.rod(s*.56,top,3.7,s*.56,h,end,.09,steel);f.rod(s*.56,top+.95,3.7,s*.56,h+.95,end,.055,steel)
  for(const t of [.05,.5,.95])f.rod(s*.56,top+(h-top)*t,3.7+(end-3.7)*t,s*.56,top+.95+(h-top)*t,3.7+(end-3.7)*t,.05,steel)
 }
 f.sign(-1.9,2,2.35,1.9,.42,'FUTURO','#e6e8e7','#21455a')
}

function terrace(f,ground){
 // Level timber deck beside the saucer; posts reach the slope below.
 const cx=8.6,w=7.6,d=8.4
 const spots=[];for(const u of [cx-w/2,cx,cx+w/2])for(const v of [-d/2,0,d/2])spots.push([u,v,ground(u,v)])
 const y=max(...spots.map(s=>s[2]))+.28
 for(const [u,v,h] of spots)f.box(u,(y+h)/2-.35,v,.2,y-h+.7,.2,'#6d4c33')
 f.box(cx,y-.14,0,w,.16,d,'#74523a')
 for(let i=0;i<19;i++)f.box(cx-w/2+.2+i*w/19,y,0,w/19-.035,.08,d,i%3?plank:'#b38961')
 const rail=(u,v,s,t)=>{
  const L=hypot(s-u,t-v),n=Math.round(L/1.5)
  for(const h of [.5,.98])f.rod(u,y+h,v,s,y+h,t,h>.9?.12:.08,wood)
  for(let i=0;i<=n;i++)f.box(u+(s-u)*i/n,y+.5,v+(t-v)*i/n,.11,1.05,.11,wood)
 }
 rail(cx+w/2,-d/2,cx+w/2,d/2);rail(cx-w/2,-d/2,cx+w/2,-d/2);rail(cx-w/2+2.2,d/2,cx+w/2,d/2)
 for(const [u,v,c] of [[cx-1.7,-2.3,'#c8452f'],[cx+1.9,-1.9,'#e8dfca'],[cx+1.7,1.9,'#c8452f']]){
  const p=f.frame(u,y+.04,v,u*.7)
  p.box(0,.76,0,1.7,.07,.8,plank);for(const s of [-1,1]){p.box(s*.6,.38,0,.09,.76,.66,wood);p.box(0,.45,s*.72,1.7,.06,.3,plank);p.box(-.6,.22,s*.72,.08,.44,.24,wood);p.box(.6,.22,s*.72,.08,.44,.24,wood)}
  p.cyl(0,1.45,0,.06,1.6,'#e4e0d6');p.part('spire',0,2.35,0,2.7,.55,2.7,c)
 }
 // Short stair from the path up to the open corner.
 const su=cx-w/2+1.05
 let n=0
 while(n<24&&y-.1-n*.19>ground(su,d/2+.2+n*.3)-.02){f.box(su,y-.1-n*.19,d/2+.2+n*.3,1.9,.09,.32,plank);n++}
 for(const s of [-1,1])f.rod(su+s*.93,y-.2,d/2+.05,su+s*.93,y-.2-n*.19,d/2+.05+n*.3,.12,wood)
}

function path(f,points,ground,width){
 // Trodden gravel laid along the slope in short overlapping slabs.
 for(let i=1;i<points.length;i++){
  const [u,v]=points[i-1],[s,t]=points[i],L=hypot(s-u,t-v),n=Math.ceil(L/1.1)
  for(let k=0;k<n;k++){
   const a=k/n,b=(k+1)/n,u1=u+(s-u)*a,v1=v+(t-v)*a,u2=u+(s-u)*b,v2=v+(t-v)*b,h=ground(u1,v1),g=ground(u2,v2)
   const q=f.frame((u1+u2)/2,(h+g)/2,(v1+v2)/2,atan2(v2-v1,u2-u1))
   q.box(0,-.05,0,L/n+.3,.2,width*(.92+.12*sin(k*2.3+i)),['#8a7d64','#93866c','#80745d'][(k+i)%3],0,atan2(g-h,L/n))
   if(k%2)q.part('stone',.2,.02,(k%4-1.5)*width*.36,.3,.18,.26,'#8f8a7f',k)
  }
 }
}

// Red snow groomer parked for the summer, about 5 m long.
function snowcat(p){
 const red='#c62a24',black='#24282b'
 for(const s of [-1,1]){
  p.box(0,.45,s*1.05,4.1,.62,.85,black);for(const e of [-1,1])p.part('cyl',e*2.05,.45,s*1.05,.62,.85,.62,black,0,0,0,PI/2)
  for(let i=0;i<5;i++)p.part('cyl',-1.6+i*.8,.42,s*1.5,.5,.06,.5,'#7e868a',0,0,0,PI/2)
  for(let i=0;i<15;i++)p.box(-2.1+i*.3,.79,s*1.05,.07,.07,.95,'#9aa1a3')
 }
 p.box(-.35,1.12,0,3.6,.62,1.55,red);p.box(.75,1.95,0,1.5,1.25,1.6,red)
 p.box(1.5,2.05,0,.06,.85,1.42,dark,0,-.12,1);for(const s of [-1,1])p.box(.78,2.08,s*.81,1.15,.75,.04,dark,0,0,1)
 p.box(.7,2.62,0,1.75,.12,1.75,'#e9e6df');for(const s of [-.55,0,.55])p.box(1.55,2.74,s,.16,.16,.26,'#fff3cf',0,0,2)
 p.box(-1.3,1.6,0,1.5,.4,1.5,'#3a4044')
 // Front blade on its arms and the tiller at the back.
 p.box(3.05,.72,0,.16,.95,4,red,0,.16);p.box(3.13,.28,0,.14,.12,4,'#c9ccca')
 for(const s of [-1,1])p.rod(1.9,.62,s*.6,3,.62,s*.9,.14,black)
 p.box(-3.05,.4,0,.7,.4,3.7,black);p.rod(-2,.9,0,-2.9,.6,0,.18,black)
}

function hut(f,ground,u,v,a){
 const spots=[[-3,-2.4],[3,-2.4],[3,2.4],[-3,2.4]].map(([x,z])=>ground(u+x*cos(a)-z*sin(a),v+x*sin(a)+z*cos(a)))
 const base=max(...spots)*.7+min(...spots)*.3,drop=base-min(...spots)+.8
 const p=f.frame(u,base,v,a)
 p.box(0,.1-drop/2,0,6.3,drop+.2,5,'#85807a')
 for(let i=0;i<11;i++){
  p.box(0,.32+i*.24,0,6,.225,4.7,i%2?'#8f6240':'#825737')
  for(const s of [-1,1])for(const e of [-1,1])p.part('cyl',s*3,.32+i*.24,e*2.2,.24,.5,.24,'#b98d60',0,0,0,PI/2)
 }
 // Low gable roof with wide eaves over the porch.
 for(const s of [-1,1])p.box(0,3.45,s*1.5,7,.14,3.5,'#6e2f2a',0,0,0,s*.44)
 p.box(0,4.22,0,7.05,.16,.3,'#5b2622')
 for(const e of [-1,1])for(let i=0;i<5;i++)p.box(e*2.93,3.02+i*.24,0,.14,.23,4.4-i*.95,'#8f6240')
 p.box(-1.4,1.25,2.4,1,2.1,.1,'#5a3a26');p.box(1.2,1.6,2.4,1.7,1.1,.1,dark,0,0,1)
 for(const s of [-1,0,1])p.box(1.2+s*.85,1.6,2.47,.07,1.15,.08,rim);p.box(1.2,1.6,2.47,1.75,.06,.08,rim)
 p.sign(.2,2.62,2.62,3,.42,'КАФЕ · ТАРЕЛКА','#f4e8c8','#5a3a26',true)
 p.cyl(1.7,4.5,-.8,.34,1.4,'#77726c')
}

export function futuro(art,height){
 const [x,z]=saucerPoint,base=height(x,z)
 const f=art.place(x,base,z,turn)
 const ground=(u,v)=>height(x+u*cos(turn)-v*sin(turn),z+v*cos(turn)+u*sin(turn))-base
 register(art)
 art.level('hotel',2100)
 art.identify('Домбай · Тарелка')
 body(f);legs(f,ground);stair(f,ground)
 art.level('hotel',900)
 terrace(f,ground)
 hut(f,ground,-14,-7,.35)
 const way=[[0,7],[1.8,9.6],[5.6,8.4],[11,9.4],[18,12.5],[27,14.2],[38,20]],branch=[[0,7],[-4.5,6.4],[-9.5,2.2],[-14.6,-3.6]]
 path(f,way,ground,1.7);path(f,branch,ground,1.3)
 const sx=-22,sz=4.5,q=f.frame(sx,ground(sx,sz)+.05,sz,2.5)
 snowcat(q)
 // Post-and-rail fence on the valley side.
 const fence=[[-20,12],[-14,14.5],[-7,15],[1,14.6],[9,15.2],[16,17.5]]
 for(let i=1;i<fence.length;i++){
  const [u,v]=fence[i-1],[s,t]=fence[i],n=3
  for(let k=0;k<n;k++){
   const at=j=>{const a=u+(s-u)*j/n,b=v+(t-v)*j/n;return [a,ground(a,b),b]},[a,h,b]=at(k),[c,g,d]=at(k+1)
   f.box(a,h+.4,b,.13,1.3,.13,'#7b6048',k*.3)
   for(const y of [.5,.92])f.rod(a,h+y,b,c,g+y,d,.08,'#93765a')
  }
 }
 art.level('land',900)
 // Boulders and cushions of alpine flowers, clear of the path and deck.
 for(let i=0;i<70;i++){
  const a=i*2.39996,r=6.5+24*sqrt(i/70),u=r*cos(a),v=r*sin(a)
  if(u>4&&u<13.5&&abs(v)<6.4||hypot(u-sx,v-sz)<4||hypot(u+14,v+7)<5||[...way,...branch].some(([s,t])=>hypot(u-s,v-t)<2.4))continue
  const h=ground(u,v),k=.35+.75*abs(sin(i*7.1))
  if(i%3===0)f.part('stone',u,h+k*.12,v,k*1.35,k*.8,k,['#8b8980','#9b978b','#7a7a74'][i%3],i)
  else{
   f.part('orb',u,h+.05,v,k*.9,.24,k*.8,i%2?'#5d7436':'#6f8340',i)
   for(let j=0;j<4;j++)f.part('orb',u+.28*k*cos(j*1.7+i),h+.2,v+.28*k*sin(j*1.7+i),.09,.08,.09,['#f4efe0','#e7c443','#b06bb0'][i%3])
  }
 }
 art.identify(null)
}
