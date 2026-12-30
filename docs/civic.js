import {emergencyCenter} from './hillSanatoria.js?v=2125'
// Local metres. The occupied envelopes follow the corresponding city.json
// footprints. Architectural detailing is an interpretation, not a survey.
const {sin,cos,PI,floor,max,min}=Math
const cream='#fbf4e6',stone='#e2d5bb',steel='#9ba9af',dark='#40505a',gold='#dfa743',red='#a7222d',glass='#466676',blue='#195387'
const pane=['#486678','#597887','#4a6976','#678693']
export const cityCodes={circus:'p17','city-hall':'cityhall',congress:'congress',baisad:'baisad','narzan-works':'narzanWorks',emergency:'r6',olympic:'lower'}
export const citySites=[
 ['circus',-24,-1552,circus],
 ['city-hall',-208.5,-1381,hall],
 ['congress',-70,-1373,congress],
 ['baisad',484,-2364,baisad],
 ['narzan-works',204,-1628,narzan],
 ['emergency',273,-2539,emergencyCenter]
]
function origin(studio,h,x,z,a,layer='public'){
 studio.level(layer,2150)
 return studio.place(x,h(x,z),z,a)
}
function arc(o,x,y,z,r,t0,t1,thick,c,n=16){
 for(let i=0;i<n;i++){
  const a=t0+i*(t1-t0)/n,b=a+(t1-t0)/n
  o.rod(x+r*cos(a),y+r*sin(a),z,x+r*cos(b),y+r*sin(b),z,thick,c)
 }
}
function flight(o,w,n,c='#b7aea0'){
 for(let j=0;j<n;j++)o.box(0,-j*.158-.54,.36*j,w,1.08,.39,c)
 for(const s of [-1,1]){
  o.rod(s*(w/2-.12),1,0,s*(w/2-.12),1-n*.158,n*.36,.07,dark)
  for(let j=0;j<=n;j+=3)o.cyl(s*(w/2-.12),.46-j*.158,j*.36,.065,1.06,dark)
 }
}
function bay(o,x,y,z,w,h,k,trim=cream){
 o.box(x,y,z,w+.24,h+.23,.25,trim)
 o.box(x,y,z+.14,w,h,.12,pane[k%4],0,0,1)
 o.box(x,y,z+.23,.078,h,.08,trim)
 o.box(x,y+h*.23,z+.23,w,.076,.08,trim)
 o.box(x,y-h/2-.12,z+.13,w+.36,.12,.55,trim)
}
function doors(o,n,w,h){
 const dx=w/n
 o.box(0,h/2,0,w,h,.29,dark)
 for(let j=0;j<n;j++){
  const x=(j+.5)*dx-w/2
  o.box(x,h/2,.18,dx-.13,h-.19,.14,pane[j%4],0,0,1)
  o.box(x+(j%2?-1:1)*(dx/2-.23),1,.29,.053,.62,.09,steel)
 }
 o.box(0,h-.54,.29,w,.085,.11,cream)
}
function awning(o,width,depth,trim=cream){
 o.box(0,3.62,depth/2,width,.35,depth,trim)
 o.box(0,3.34,depth/2,width-.24,.17,depth-.27,dark)
 for(let i=-2;i<=2;i++)o.box(i*width*.2,3.22,depth*.63,1.11,.045,.3,cream,0,0,2)
 for(const side of [-1,1])o.cyl(side*(width/2-.41),1.7,depth-.46,.31,3.54,steel)
}
function star(o,x,y,z,r,color){
 for(let i=0;i<5;i++){
  const a=PI/2+i*2*PI/5
  for(const s of [-1,1]){
   const b=a+s*PI/5
   o.rod(x+r*cos(a),y+r*sin(a),z,x+r*.4*cos(b),y+r*.4*sin(b),z,.09*r,color)
  }
 }
}
function circus(studio,h){
 const c=origin(studio,h,-24,-1552,1.81)
 const white='#f0eee5',alloy='#979c9f',roof='#b1b0a9'
 // Sixteen concrete A-frames carry folds of blue-grey sheet around a drum.
 // White ribbed shells hang between them and taper down to the plinth.
 const sheet=['#8b9ca8','#98a8b2'],concrete='#c9c3b4',shell=['#f6f8f9','#e8edf0']
 const n=16,half=PI/n,apex=13.5,eave=11.35
 c.cyl(0,-.73,0,46,3.35,'#a39a8a')
 c.cyl(0,.98,0,46.4,.14,'#c5beb0')
 c.cyl(0,6.1,0,43,10.82,glass)
 c.part('ringRoof',0,14.2,0,47.2,7,47.2,roof)
 for(let i=0;i<n;i++){
  const f=c.frame(0,0,0,i*2*half)
  // A fold rises from the drum towards the tip of each frame.
  for(let k=0;k<6;k++){
   const at=r=>[r,half*r*.99,18.45-(r-7.2)*(18.45-eave)/16.6,(apex-eave)*(r-7.2)/16.6]
   const [r0,,y0,h0]=at(7.2+k*16.6/6),[r1,w1,y1,h1]=at(7.2+(k+1)*16.6/6)
   const w=w1,y=(y0+y1)/2,h=(h0+h1)/2,run=Math.hypot(r1-r0,y1+h1-y0-h0)
   for(const s of [-1,1])
    f.part('box',s*w/2,y+h/2+.1,(r0+r1)/2,Math.hypot(w,h)+.1,.12,run+.14,sheet[(i+(s>0?1:0))%2],0,-s*Math.atan2(h,w),0,Math.atan2(y0+h0/2-y1-h1/2,r1-r0))
  }
  f.rod(0,apex+.12,23.9,0,18.62,7.1,.13,'#6f7f8b')
  // Glazed triangle: panes in five rows, narrowing towards the tip.
  for(let k=0;k<5;k++){
   const y0=.9+k*2.35,y1=y0+2.3,w=2*4.25*(1-(y1-.6)/13.4)
   f.box(0,(y0+y1)/2,22.35+k*.16,w+.5,2.3,.12,pane[(i+k)%4],0,0,1)
   f.box(0,y1,22.47+k*.16,w+.7,.12,.16,steel)
   for(let j=-2;j<=2;j++)if(Math.abs(j)*1.45<w/2)f.box(j*1.45,(y0+y1)/2,22.45+k*.16,.08,2.3,.14,steel)
  }
  doors(f.frame(0,.64,22.5),2,2.28,2.67)
  for(const s of [-1,1]){
   f.rod(s*4.42,.5,22.75,s*.16,apex,24.05,.66,concrete)
   f.rod(s*4.2,.5,23.02,s*.1,apex-.2,24.32,.3,'#dcd7ca')
   f.box(s*4.45,.55,22.85,1.1,.9,1.2,concrete)
  }
  f.box(0,apex-.05,24,.62,.75,.85,concrete)
  // Each shell is assembled from ribs; its upper edge sags between tips.
  const g=c.frame(0,0,0,(i*2+1)*half)
  for(let j=-7;j<=7;j++){
   const t=Math.abs(j)/7.5,low=.75+t*12.2,high=eave+.35+2*t*t
   if(high-low<.12)continue
   const out=22.95+.4*(1-t*t)
   g.part('box',j*.605,(low+high)/2,out+(low+high)/2*.045,.61,high-low,.24,shell[(j+7)%2],0,0,0,.045)
   g.box(j*.605,high+.06,out+high*.045+.02,.63,.17,.42,'#cdd5da')
   g.part('box',j*.605+.3,(low+high)/2,out+(low+high)/2*.045+.13,.05,high-low-.1,.06,'#c4cdd2',0,0,0,.045)
  }
 }
 c.cyl(0,18.9,0,13.9,1.5,'#4c5a63')
 for(let j=0;j<6;j++)c.cyl(0,19.35+j*.19,0,14.4+j*.42,.17,j%2?alloy:'#696760')
 for(let i=0;i<32;i++){
  const f=c.frame(0,0,0,i*PI/16)
  f.box(0,18.85,6.97,.12,1.2,.1,alloy)
  f.rod(0,20.2,8,0,23,8.75,.061,steel)
  for(const y of [20.7,22.1])f.box(0,y,8+(y-20.2)*.27,1.72,.049,.064,steel)
  if(i%4===2){
   f.rod(0,23,8.75,0,25,8.9,.05,steel)
   f.box(.45,24.65,8.9,.9,.6,.04,['#d8262d','#f3c52c','#2f77c2','#f4f4ee'][i>>2&3])
  }
 }
 // The open canopy runs across the forecourt to the ticket office.
 const entry=c.frame(0,0,27.9)
 entry.box(3,4.29,0,35,.28,5.2,white)
 entry.box(3,4.73,2.53,35,1.39,.29,white)
 for(let i=0;i<35;i++)entry.box(i-14,4.74,2.68,.023,1.34,.02,'#c8c6c1')
 for(const x of [-11,-3,5,13,20]){
  const [px,,pz]=entry.world(x,0,0),base=h(px,pz)-h(-24,-1552)
  const post=entry.frame(x,base,0)
  for(const z of [-1.23,1.23])for(const dx of [-.12,.12]){
   post.box(dx,(4.24-base)/2,z,.13,4.24-base,.14,'#664535')
   post.box(dx,.09,z,.26,.32,.25,steel)
  }
  if(x===20)continue
  for(const side of [-1,1]){
   for(let j=0;j<4;j++)post.box(side*(.21+j*.114),.48,0,.103,.071,2.43,'#6e452f')
   for(let j=0;j<3;j++)post.box(side*.19,.63+j*.14,0,.071,.115,2.41,'#744631')
   for(const z of [-.88,.88])post.box(side*.38,.16,z,.12,.56,.12,steel)
  }
 }
 doors(c.frame(0,.52,22.4),4,5.38,2.99)
 for(let j=0;j<6;j++)c.box(0,.52-.142*j-.86,23+j*.37,6.2,1.72,.39,'#ccc1ac')
 for(const side of [-1,1])for(let i=1;i<=3;i++){
  const pot=c.frame(0,0,0,side*i*.24).frame(0,0,23.65)
  const [x,,z]=pot.world(0,0,0),base=h(x,z)-h(-24,-1552)
  pot.part('cup',0,base+.23,0,1.2,.52,1.2,'#b7a489')
  for(let j=0;j<8;j++)pot.part('orb',.4*cos(j*.785),base+.54,.4*sin(j*.785),.36,.29,.36,j%2?'#b92939':'#dc5b51')
 }
 // Free-standing channel letters above the dome.
 const word=[[[0,4,0,0],[0,0,2.5,0],[2.5,0,2.5,4],[2.5,.1,2.5,-.6]],
 [[0,0,0,4],[0,0,2.5,4],[2.5,0,2.5,4]],
 [[0,0,0,4],[0,4,2.26,4],[2.26,4,2.26,2],[2.26,2,0,2]],
 [[0,0,0,4],[0,1.9,2.47,4],[0,2.18,2.47,0]]]
 function letters(frame,scale,tint){
  for(let j=0;j<4;j++)for(const [x,y,u,v] of word[j]){
   const start=j*3.6-6.63
   frame.rod((x+start)*scale,y*scale,0,(u+start)*scale,v*scale,0,.56*scale,tint)
  }
 }
 // Lattice pylon with the bill stands at the pavement edge.
 const px=-60.5,pz=-1527,bill=studio.place(px,h(px,pz),pz,1.36)
 for(const u of [-1.5,1.5])for(const w of [-.45,.45])bill.box(u,7.6,w,.16,15.6,.16,steel)
 for(let k=0;k<9;k++)for(const w of [-.45,.45])bill.rod(-1.5,k*1.7+.2,w,1.5,k*1.7+1.8,w,.07,steel)
 bill.box(0,12.6,0,4,2,.9,'#7d1c22')
 for(const [turn,ink] of [[0,'#f3c52c'],[PI,'#f3c52c']]){
  const face=bill.frame(0,0,0,turn)
  face.box(0,7.4,.56,3.5,7.6,.12,'#b3242b')
  face.box(0,7.4,.63,3.1,7.1,.05,ink)
  for(let k=0;k<5;k++)face.part('orb',(k%2?1:-1)*.6,5+k*1.1,.68,1.2-.1*k,1,.05,['#c92f35','#2f6db3','#f4f4ee','#e27b27','#6a3a86'][k])
  letters(face.frame(-.1,12.1,.62),.23,'#ffd23a')
 }
 bill.rod(0,15.4,0,0,19,0,.09,steel)
 for(let j=0;j<8;j++){
  const f=c.frame(0,0,0,j*PI/4)
  letters(f.frame(0,20.75+.24*sin(j*PI/2),8.45),.36,j%2?'#cb3035':'#f6c132')
 }
 const front=c.frame(0,0,0,-PI/4)
 for(const x of [-2,2])front.rod(x,10.5,22.68,x,13.05,24.7,.11,steel)
 front.box(0,12.02,24.72,6.87,2.32,.19,'#493741')
 letters(front.frame(0,11.14,24.94),.47,'#ffd454')
}
function shield(o){
 // Azure shield, golden sun and a silver bowl with three spring jets.
 for(let i=0;i<12;i++){
  const w=i<8?1.66:1.66-(i-7)*.306
  o.box(0,.97-.17*i,0,w,.176,.13,blue)
  for(let s of [-1,1])o.box(s*w*.5,.97-.17*i,.065,.048,.176,.06,gold)
 }
 o.part('orb',0,.54,.13,.52,.52,.09,gold)
 for(let j=0;j<16;j++){
  const t=PI*j/8
  o.rod(.29*cos(t),.54+.29*sin(t),.12,.415*cos(t),.54+.415*sin(t),.12,.051,gold)
 }
 o.part('orb',0,-.54,.13,1.05,.29,.09,cream)
 o.box(0,-.64,.13,.11,.35,.09,cream)
 o.box(0,-.8,.13,.48,.07,.09,cream)
 for(const s of [-1,0,1])o.rod(0,-.46,.13,.3*s,.035-.14*Math.abs(s),.13,.068,cream)
}
function hall(studio,h){
 const o=origin(studio,h,-208.5,-1381,-1.315)
 o.box(0,6.5,0,56,23,15.4,'#e7e6df')
 for(const k of [0,1,2,3]){
  const p=o.frame(0,0,0,k*PI/2),w=k%2?15.4:56,d=k%2?28:7.7,n=k%2?4:16
  for(let j=0;j<n;j++){
   const x=(j+.5)*w/n-w*.5
   if(!k&&Math.abs(x)<4)continue
   for(let i=0;i<5;i++)bay(p,x,2.19+i*3.4,d,2.39,2.06,i+j)
  }
  for(let i=1;i<=5;i++)p.box(0,.51+i*3.44,d+.05,w,.24,.57,cream)
 }
 o.box(0,18.28,0,56.95,.55,16.42,cream)
 o.box(0,18.48,0,55.88,.42,15.61,steel)
 o.box(0,11,8.31,7.13,13.8,1.4,'#ede5d4')
 for(let i=-4;i<=4;i++)o.box(i*1.12,10.74,8.44,.51,14.18,1.38,cream)
 const r=o.frame(0,13.34,9.25)
 r.part('orb',0,0,0,3.55,3.55,.41,'#977a46')
 arc(r,0,0,.16,1.82,0,2*PI,.12,gold,36)
 // Historical hammer, sickle, wheat and ribbons on the high facade.
 r.rod(-.96,-1.09,.33,.97,.86,.33,.22,gold)
 r.rod(.33,1.13,.35,1.23,.28,.35,.42,gold)
 arc(r,-.14,.16,.37,1.11,.73*PI,1.94*PI,.21,gold,18)
 r.rod(.97,-.11,.35,1.21,-1.37,.35,.19,gold)
 for(const s of [-1,1])for(let j=0;j<12;j++){
  const a=j*.158-.84
  r.rod(s*1.59*cos(a),1.66*sin(a),.24,s*2.04*cos(a+.13),2.05*sin(a+.13),.24,.11,gold)
 }
 star(r,0,2.02,.27,.54,'#bb3326')
 doors(o.frame(0,.63,8.15),6,7.2,3.13)
 awning(o.frame(0,.66,7.97),11.63,3.43)
 o.sign(0,5.15,9.25,10.3,1.12,'АДМИНИСТРАЦИЯ',cream,blue)
 shield(o.frame(0,7.89,9.33))
 flight(o.frame(0,.65,8.75),11.64,11)
 o.cyl(0,21.57,0,.137,6.5,steel)
 for(let k=0;k<3;k++)for(let i=0;i<10;i++)o.box(.16+i*.31,24.38-.62*k+.08*sin(i*.68),.17*sin(i*.59),.335,.65,.069,[cream,'#1f4b9b',red][k])
 for(const s of [-1,1])for(let j=0;j<4;j++){
  const x=s*21,z=13+j*5.35
  const [u,y,v]=o.world(x,0,z),p=o.frame(x,h(u,v)-y,z)
  p.cyl(0,1,0,.4,3,'#73533e')
  for(let k=0;k<6;k++)p.part('spire',0,2.44+k,0,4.52-.55*k,4.3-.36*k,4.52-.55*k,k%2?'#315548':'#3c655b')
  p.box(-s*4.6,-.27,0,5.5,1.4,3.85,steel)
  p.box(-s*4.6,.46,0,5.24,.2,3.56,'#607942')
  for(let w=-2;w<=2;w++)p.part('hedge',-s*4.6+w,.74,0,1.02,.52,2.45,w%2?'#ecac48':'#c94744')
 }
}

function congress(studio,h){
 const o=origin(studio,h,-70,-1373,1.792)
 // Long west arcade facing Prospekt Pobedy; the rear wall steps
 // inward south of the stage at the kink of the mapped footprint.
 o.box(-25,6.2,-1,118,25,50,stone)
 o.box(55.6,6.4,6.5,43.2,24,35,stone)
 o.box(87,6.4,14,20,24,20,stone)
 o.box(-33,20.73,-5,46,7.2,35,'#d3c2a6')
 for(let x=-54;x<=-12;x+=3.5)o.box(x,20.81,12.61,.28,7.03,.39,cream)
 for(const [x,w,d,z,y] of [[-25,119,51,-1,18.83],[55.6,43.5,36,6.5,18.54],[87,21,21,14,18.54],[-33,47,36,-5,24.38]]){
  o.box(x,y,z,w,.56,d,cream)
  o.box(x,y+.27,z,w-1,.21,d-1,'#9b9990')
 }
 for(const [x,w,z,a] of [[6,180,24,0],[-25,116,-26,PI],[55,41,-11,PI],[-84,50,-1,PI/2],[34,15,-18.5,-PI/2],[97,20,14,-PI/2]]){
  const p=o.frame(x,0,z,a),n=Math.round(w/6),step=w/n
  p.box(0,10.8,.1,w,14.1,.32,glass)
  for(let j=0;j<=n;j++){
   const u=j*step-w/2
   p.box(u,10.3,.91,.97,16.1,1.94,cream)
   for(const y of [3.54,17.36])p.box(u,y,1.03,1.47,.51,2.18,stone)
   if(j===n)continue
   const t=u+step/2
   for(const s of [-1,0,1])p.box(t+s*step*.25,10.34,.37,.089,13.77,.18,steel)
   for(const y of [4.6,6.9,9.2,11.5,13.8,16.1])p.box(t,y,.35,step,.092,.19,steel)
   arc(p,t,14.59,1.41,step/2-.36,0,PI,.56,cream,10)
   if(!a&&Math.abs(j-14)>4){
    for(let y=5.4;y<14;y+=1.62)for(let k of [-1,1])p.rod(t-2.46,y,1.16,t+2.46,y+k*2.87,1.16,.12,stone)
   }
  }
  for(const [y,h,d] of [[3.42,.51,1.9],[17.94,.27,2.15],[18.46,.61,2.4],[19.32,.16,2.19]])p.box(0,y,.91,w+1,h,d,cream)
  for(let j=0;j<n*6;j++)p.box(j*step/6-w/2,18.94,1.83,.22,.75,.26,stone)
 }
 const lobby=o.frame(-2,1.52,25)
 lobby.box(0,1.64,0,38,3.6,2.66,stone)
 doors(lobby.frame(0,.04,1.43),22,35,3.36)
 awning(lobby.frame(0,.05,1),40,3.47)
 lobby.sign(0,4.23,4.47,31,1.36,'КОНГРЕСС-ЦЕНТР   «РОССИЯ»',cream,'#624637')
 flight(lobby.frame(0,.15,1.8),38,11)
 for(let i=0;i<8;i++){
  const p=o.frame(-72+i*4.8,19.11,-11)
  p.box(0,.67,0,3.23,1.26,5.16,steel)
  for(const s of [-1,1])p.cyl(0,1.33,s,1.86,.14,dark)
 }
}

function shed(o,x,z,w,d,H,wall,accent){
 const p=o.frame(x,0,z)
 p.box(0,H/2-3,0,w,H+6,d,wall)
 p.box(0,H,0,w+1,.52,d+1,accent)
 for(const s of [-1,1]){
  const tilt=-s*.057
  p.box(s*w*.25,H+1+w*.007,0,w*.51,.41,d+.67,'#c3cdd0',0,tilt)
  for(let j=-d/2;j<d/2;j+=3)p.box(s*w*.25,H+1.24+w*.007,j,w*.51,.088,.113,steel,0,tilt)
 }
 p.box(0,H+1.04,0,.58,w*.045,d+.74,steel)
 for(let k=0;k<4;k++){
  const f=p.frame(0,0,0,k*PI/2),width=k%2?d:w,v=(k%2?w:d)/2,n=Math.round(width/5.8)
  for(let j=0;j<n;j++){
   const x=width*((j+.5)/n-.5)
   f.box(x,H-2.4,v+.05,width/n-.55,1.97,.25,pane[j%4],0,0,1)
   for(const t of [-1,0,1])f.box(x+t*width/n*.236,H-2.4,v+.24,.092,2,.14,steel)
   f.box(x+width/n*.5,H/2-1.6,v,.32,H+3,.6,cream)
  }
  f.box(0,H-4.11,v,width,.57,.48,accent)
 }
 return p
}
function dock(o,w,n){
 for(let i=0;i<n;i++){
  const p=o.frame(((i+.5)/n-.5)*w,0,0)
  p.box(0,2.28,0,4.96,5.08,.8,dark)
  for(let k=0;k<8;k++)p.box(0,.41+.53*k,.44,4.32,.49,.36,steel)
  p.box(0,4.77,.39,1.2,.59,.26,blue)
  for(let s of [-1,1])for(let k=0;k<4;k++)p.cyl(s*2.35,.29*k,.96,.18,.3,k%2?dark:gold)
  p.box(0,.13,1.13,4.93,.48,1.48,dark)
 }
 o.box(0,5.54,1.27,w,.38,3.73,steel)
 for(let j=0;j<=n;j++)o.rod(w*(j/n-.5),4.2,0,w*(j/n-.5),5.37,2.84,.139,dark)
}
function tanks(o,n,r,H){
 for(let j=0;j<n;j++){
  const x=(j-(n-1)/2)*(2*r+1.53)
  o.cyl(x,.04,0,r*2+.42,1.18,dark)
  o.cyl(x,H/2,0,r*2,H,'#b5c9d1')
  o.part('orb',x,H,0,r*2,r*.84,r*2,steel)
  o.cyl(x,H+r*.43,0,1.17,.53,dark)
  for(let i=1;i<=6;i++)o.cyl(x,H*i/6,0,r*2+.13,.13,steel)
  o.cyl(x+r*.8,H/2,r*.7,.18,H+.6,cream)
  o.rod(x,H+.86,0,x,H+.86,-r-2.8,.21,steel)
  o.sign(x,H*.64,r+.02,1.04,1.37,String(j+1),dark,'#b5c9d1')
 }
 const span=n*(r*2+1.53)
 o.box(0,H,-r-1.22,span,.25,2.21,steel)
 for(const s of [-1,1]){
  const z=-r-1.22+s*1.09
  o.box(0,H+.98,z,span,.1,.09,gold)
  for(let i=-span/2;i<=span/2;i+=1.8)o.box(i,H+.52,z,.093,1.12,.092,gold)
 }
 for(const s of [-1,1])o.box(span/2,.5*H,-r-1+s*.43,.087,H+.4,.09,dark)
 for(let j=0;j<H;j+=.43)o.box(span/2,j,-r-1,.088,.075,.92,dark)
}
function baisad(studio,h){
 const o=origin(studio,h,484,-2364,.55)
 shed(o,-1,-12,73,86,12.46,'#f1e9d3','#a72e29')
 const f=o.frame(1.5,0,46)
 f.box(0,4.4,0,66,18,30,'#fff0c9')
 f.box(0,13.53,0,67,.49,31,red)
 for(let k=0;k<3;k++)for(let j=0;j<18;j++)bay(f,(j-8.5)*3.55,2.7+k*3.92,15,2.54,2.32,k+j)
 doors(f.frame(0,0,15.45),6,8.8,3.33)
 awning(f.frame(0,0,15.28),11.8,3.98,red)
 f.sign(0,12.44,15.47,16,1.94,'БАЙСАД',red,cream)
 const side=o.frame(-37.5,-2.8,-12,PI/2)
 dock(side,56,8)
 side.box(0,14.16,.66,29,5.11,.58,cream)
 side.sign(0,14.16,.98,28.6,4.96,'БАЙСАД',red,cream)
 tanks(o.frame(0,0,-61,PI),4,3.75,17)
}
function narzan(studio,h){
 const o=origin(studio,h,204,-1628,.232),wall='#a5c5d5'
 shed(o,-4,-53,70,102,13.7,wall,blue)
 shed(o,-3,46,59,96,10.4,wall,blue)
 const s=origin(studio,h,192,-1522,.232)
 shed(s,0,0,90,24,10.7,wall,blue)
 dock(s.frame(-22,.64,12),35,5)
 tanks(s.frame(14,1,18),3,3.15,12.68)
 const p=origin(studio,h,215,-1458,.232)
 for(const [x,z,w,d] of [[-18,7,36,14],[16,-5,38,14]]){
  const f=p.frame(x,0,z)
  f.box(0,4,0,w,13,d,'#e5dac9')
  f.part('mansard',0,11.68,0,w+.9,2.49,d+.86,'#6d8a99')
  for(let j=0;j<10;j++)for(let i=0;i<3;i++)bay(f,(j-4.5)*(w/10),2.29+i*3.26,d/2,2.04,2.02,i+j)
 }
 const front=p.frame(35,0,-5,-PI/2)
 doors(front.frame(0,.2,0),4,5.2,3.2)
 awning(front,7.9,3)
 front.sign(0,5,3.02,7.82,1.62,'НАРЗАН',cream,blue)
 s.sign(-19,9.17,12.47,22,2.47,'Н А Р З А Н',cream,blue)
}

export function stadiumDetails(studio,o,f,g,d){
 studio.level('public',1050)
 for(const s of [-1,1]){
  const end=o.frame(s*f,0,0,s*PI/2)
  // Local +z faces the field. Net hangs from the crossbar and slopes out.
  for(let j=-16;j<=16;j++){
   const x=j*3.66/16
   end.rod(x,2.64,0,x,.2,-2,.035,cream)
  }
  for(let j=0;j<=11;j++){
   const u=j/11
   end.box(0,2.64-2.44*u,-2*u,7.38,.035,.035,cream)
  }
  end.cyl(0,.21,11,.32,.054,cream)
  for(const k of [-1,1]){
   end.cyl(g*k,1.02,0,.071,1.7,cream)
   end.box(g*k+.25,1.73,0,.57,.33,.07,'#efb731')
  }
  const bench=o.frame(12*s,0,-g-2.36)
  bench.box(0,.31,0,10,.44,2.31,steel)
  bench.box(0,1.44,-1,10,1.83,.14,glass)
  bench.box(0,2.4,0,10,.16,2.39,blue)
  for(let j=-6;j<=6;j++){
   bench.box(j*.71,.77,0,.61,.16,.56,blue)
   bench.box(j*.71,1.04,-.3,.61,.64,.11,blue)
  }
  for(const k of [-1,1])bench.box(k*4.91,1.45,0,.18,2,2.3,cream)
 }
 const board=o.frame(81,0,24,1.9)
 for(const u of [-4.5,4.5])board.box(u,4,0,.51,11,.6,dark)
 board.box(0,9,0,15.8,6.81,.62,blue)
 board.box(0,9,.41,15.2,6.3,.23,'#122334')
 board.sign(0,9.75,.54,14.9,1.9,'КИСЛОВОДСК',cream,'#122334')
 board.sign(0,7.63,.54,14.9,1.76,'ЮГ СПОРТ',gold,'#122334')
 const stand=o.frame(0,0,-d-1)
 stand.box(0,8.58,3.96,77.4,.96,.32,blue)
 stand.sign(0,8.56,4.14,25.1,.89,'СТАДИОН «ОЛИМПИЙСКИЙ»',cream,blue)
 for(let x=-36;x<=36;x+=6){
  stand.rod(x,6.12,-6.2,x,8.37,3.84,.18,dark)
  stand.rod(x,8.35,-6.2,x,8.35,3.84,.12,steel)
  for(let k=0;k<5;k++){
   stand.rod(x,6.22+.4*k,-6+2*k,x,8.35,-5+2*k,.09,steel)
   stand.rod(x,8.35,-5+2*k,x,6.64+.4*k,-4+2*k,.09,steel)
  }
 }
 for(let j=0;j<7;j++){
  for(let k=-4;k<=4;k++)for(let i=-5;i<=5;i++){
   const col=j<2?'#bd403c':j<5?'#3879b6':'#ecf0f4'
   stand.box(k*8.15+i*.656,.76+j*.44,-j*.91-.29,.59,.49,.12,col)
  }
  for(let k=-4;k<4;k++)stand.box((k+.5)*8.15,.17+j*.44,-j*.91,.84,.17,.92,cream)
 }
 for(let x of [-37,37]){
  stand.rod(x,1.31,.55,x,4.28,-6.21,.08,dark)
  for(let i=0;i<=6;i++)stand.cyl(x,.8+i*.46,-i,.08,1.08,dark)
 }
 for(let j=-15;j<=15;j++)stand.box(j*2.5,8.99,-2,.085,.14,12,steel)
}
