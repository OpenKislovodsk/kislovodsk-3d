// Санаторий им. Г. К. Орджоникидзе (1935–1937, М. Гинзбург, И. Леонидов):
// корпус № 1, лечебный корпус с ротондой и шестиугольный корпус № 3.
import {piercedWall,surround,glazing} from './pierced-wall.js?v=1'
const {PI,cos,sin,hypot,atan2,round,max,min,abs,ceil}=Math
const ochre='#dcbd8b',pale='#eee0c3',stone='#d3b88d',rough=['#bd9f73','#cdb185','#b59769'],cap='#c9b695'
const pane='#4e6d7c',wood='#6e4830',iron='#8a9298',white='#f3efe4',shade='#a87c5c',granite='#7b2f28',water='#5bb0b0'

export function outline(art,b,base,visit){
 const a=b[5]
 let area=0
 for(let i=0;i<a.length-2;i+=2)area+=a[i]*a[i+3]-a[i+1]*a[i+2]
 for(let i=0;i<a.length-2;i+=2){
  const [x,z,u,v]=a.slice(i,i+4),l=hypot(u-x,v-z),s=area>0?-1:1
  if(l>2.4)visit(art.place((x+u)/2,base,(z+v)/2,atan2((v-z)*s,(u-x)*s)),l,i/2)
 }
}
function casement(f,x,y,z,w,h,frame=wood,lit=0,bars=2){
 f.box(x,y,z,w+.2,h+.2,.12,frame)
 f.box(x,y,z+.07,w,h,.05,pane,0,0,lit)
 for(let i=1;i<bars;i++)f.box(x-w/2+i*w/bars,y,z+.11,.07,h,.05,frame)
 f.box(x,y+h*.24,z+.11,w,.06,.05,frame)
}
// Masonry of depth d around one opening, the pane stays on the wall behind.
function cell(f,x,y,w,h,ow,oh,d,color){
 const side=(w-ow)/2,lip=(h-oh)/2
 for(const s of [-1,1]){
  if(side>.01)f.box(x+s*(ow+side)/2,y,d/2,side,h,d,color)
  if(lip>.01)f.box(x,y+s*(oh+lip)/2,d/2,ow,lip,d,color)
 }
}
function rail(f,x,y,z,w,color=iron,solid=false){
 f.box(x,y+.95,z,w,.08,.1,color)
 f.box(x,y+.12,z,w,.06,.08,color)
 if(solid)f.box(x,y+.52,z,w,.7,.05,color)
 else for(let i=0;i<=round(w/.34);i++)f.box(x-w/2+i*w/round(w/.34),y+.53,z,.04,.82,.05,color)
}
// Quarry-faced courses with staggered joints.
function rustic(f,width,bottom,top,d,row=.55){
 const rows=max(1,round((top-bottom)/row)),step=(top-bottom)/rows
 f.box(0,(top+bottom)/2,d/2,width,top-bottom,d,rough[0])
 for(let k=0;k<rows;k++){
  const n=max(1,round(width/1.35)),gap=width/n
  for(let i=k%2?0:1;i<n;i+=2)
   f.box((i+.5)*gap-width/2,bottom+(k+.5)*step,d+.02,gap-.07,step-.07,.1,rough[(i+k*2)%3])
 }
}
function rows(f,l,h,levels,{from=0,pitch=3.5,w=1.35,tall=1.75}={}){
 const n=max(1,round((l-1)/pitch)),gap=l/n,step=(h-from)/levels
 for(let k=0;k<levels;k++)for(let j=0;j<n;j++){
  const x=(j+.5-n/2)*gap,y=from+(k+.54)*step
  casement(f,x,y,.06,w,tall,wood,(j+k)%4===1?1:0)
  f.box(x,y-tall/2-.16,.14,w+.35,.1,.24,pale)
 }
 f.box(0,h-.2,.16,l+.2,.42,.5,pale)
}
function lampPost(f){
 f.cyl(0,2.1,0,.13,4.2,'#2d3335')
 for(const s of [-1,1]){f.rod(0,3.9,0,s*.6,4.1,0,.06,'#2d3335');f.part('orb',s*.6,3.85,0,.46,.46,.46,white,0,0,2)}
}
function seat(f){
 for(const s of [-1,1])f.box(s*.85,.24,0,.09,.48,.5,'#54595a')
 for(let i=0;i<4;i++)f.box(0,.49,i*.13-.19,2.1,.06,.11,white)
 for(let i=0;i<3;i++)f.box(0,.65+i*.13,-.25,2.1,.1,.06,white)
 f.seat(0,.53,0)
}

// South front of block 1: a colonnade carries the open terrace, above it
// framed loggias alternate with pairs of small windows.
function southFront(f,l,h,under){
 const d=.95,n=13,p=l/n,floor=4.5,step=(h-floor)/4,deck=5.2,ground=min(under(-l/2,8),under(0,8),under(l/2,8))-1
 for(let j=0;j<n;j++){
  const x=(j+.5-n/2)*p,open=j%2===1
  for(let k=0;k<4;k++){
   const y=floor+(k+.5)*step
   if(open){
    cell(f,x,y,p,step+.01,3.5,k===1?step:2.65,d,ochre)
    f.box(x,y,.06,3.5,2.7,.1,shade)
    casement(f,x,y-.1,.12,2.5,2.2,wood,(j+k)%3===0?1:0,3)
    if(k)f.box(x,y-step/2+.16,d/2,3.5,.28,d,pale)
    rail(f,x,y-1.3,d-.08,3.44,k%2?'#8fa3b1':iron)
    continue
   }
   f.box(x,y,d/2,p+.01,step+.01,d,ochre)
   for(const s of [-1,1]){
    casement(f,x+s*1.05,y,d,1.05,1.6,wood,(j+k+s)%4===0?1:0)
    f.box(x+s*1.05,y-.95,d+.08,1.35,.09,.2,pale)
   }
  }
  if(open){
   // The two lower loggias share one stone frame with a pair of shafts.
   for(const s of [-1,1]){
    f.box(x+s*1.95,floor+step,d+.07,.36,2*step-.1,.32,stone)
    f.cyl(x+s*1.5,floor+step,d-.12,.26,2*step-.4,pale)
   }
   f.box(x,floor+2*step-.12,d+.07,4.26,.34,.34,stone)
  }
  // Tall glazing of the hall and the paired columns in front of it.
  casement(f,x,2,.1,2.5,3.5,wood,1,4)
  for(const s of [-.42,.42])if(j<n){
   const u=x-p/2+s+(j?0:.6)
   f.cyl(u,2.05,deck-.75,.56,4,pale)
   f.box(u,4.02,deck-.75,.78,.16,.78,pale)
   f.box(u,.1,deck-.75,.76,.2,.76,stone)
  }
 }
 for(const s of [-1,1])f.cyl(l/2-.6+s*.42,2.05,deck-.75,.56,4,pale)
 f.box(0,4.25,deck/2,l+.5,.36,deck+.3,pale)
 f.box(0,4.85,deck,l+.5,1.1,.3,stone)
 f.box(0,5.45,deck,l+.7,.14,.5,cap)
 f.box(0,h+.06,d/2,l+.3,.28,d+.5,pale)
 // Podium with niches; its west end stands well above the slope.
 f.box(0,(ground-.02)/2,deck/2+.9,l+3,-ground,deck+1.8,stone)
 f.box(0,.02,deck/2+.9,l+3.2,.1,deck+2,cap)
 for(let j=0;j<n;j++){
  const x=(j+.5-n/2)*p,g=under(x,deck+2)
  if(g<-2.6)f.box(x,(g-.7)/2,deck+1.82,2.7,-g-1.3,.1,'#6f5d49')
 }
 for(let i=0;i<4;i++)f.box(0,-.17*(i+1)-1.4,deck+2+i*.42,20,2.8,.44,i%2?cap:pale)
 // Solarium: a slender slab with a slot rests on paired posts.
 for(const [w,wide] of [[1.1-2.6,5.6],[-14.2,5.4]])f.box(0,h+3.05,w,l+2.6,.24,wide,pale)
 for(const s of [-1,1])f.box(s*(l/2-1.4),h+3.05,-7.9,5.4,.24,8.4,pale)
 for(let j=0;j<=n*2;j++)for(const w of [.35,-16.2])f.box((j-n)*p/2,h+1.55,w,.2,2.9,.24,j%2?pale:stone)
 f.box(0,h+1.4,-4.1,l-3,2.6,.24,ochre)
 for(let j=0;j<n;j++)casement(f,(j+.5-n/2)*(p-.3),h+1.5,-3.96,2.2,1.5,wood)
 rail(f,0,h+.1,.55,l,iron)
}
// Outside stair and the small rounded balconies of the east end.
function eastEnd(f,l,h,under){
 rows(f.frame(8,0,0),l-17,h,5,{pitch:3.9})
 const x=-l/2+11.5,step=(h-4.5)/4
 for(let k=0;k<4;k++){
  const y=4.5+k*step
  casement(f,x,y+1.45,.08,1.1,2.3,wood)
  f.cyl(x,y+.1,.1,3,.26,pale)
  for(let i=0;i<9;i++){
   const a=(i-4)*PI/9
   f.frame(x+1.42*sin(a),y,.1+1.42*cos(a),-a).box(0,.6,0,.52,.86,.08,stone)
  }
 }
 const low=under(-l/2+8,1.5),n=ceil((4.4-low)/.17),run=12/n
 for(let i=0;i<n;i++){
  const y=4.4-i*(4.4-low)/n
  f.box(-l/2+1.4+i*run,(y+low)/2-.2,1.45,run+.02,y-low+.4,2.5,stone)
  f.box(-l/2+1.4+i*run,y+.02,1.45,run+.03,.05,2.5,i%2?pale:cap)
 }
 f.part('box',-l/2+1.4+6,(4.4+low)/2+.55,2.8,hypot(12,4.4-low),1,.26,stone,0,atan2(low-4.4,12))
}
// North portal: a tall lattice window with the stone doorway at its foot.
function portal(f,l,h,under){
 const g=under(0,3),W=11.6,sill=1.2,H=h-3.6,d=.55
 const cols=8,lines=7,cw=W/cols,ch=(H-sill)/lines
 for(const s of [-1,1])f.box(s*(W/2+(l-W)/4),h/2,d/2,(l-W)/2,h,d,ochre)
 f.box(0,(h+H)/2,d/2,W,h-H,d,ochre)
 f.box(0,sill/2,d/2,W,sill,d,ochre)
 f.box(0,(H+sill)/2,.05,W,H-sill,.08,'#86c4d8',0,0,1)
 for(let i=0;i<=cols;i++)f.box(i*cw-W/2,(H+sill)/2,.34,.42,H-sill,.55,pale)
 for(let k=0;k<=lines;k++)f.box(0,sill+k*ch,.34,W+.4,.42,.55,pale)
 for(let i=0;i<cols;i++)for(let k=0;k<lines;k++){
  const x=(i+.5)*cw-W/2,y=sill+(k+.5)*ch
  f.box(x,y,.14,.05,ch-.4,.06,white);f.box(x,y,.14,cw-.4,.05,.06,white)
 }
 f.sign(0,h-1.75,d+.05,11.2,.95,'САНАТОРИЙ  ОРДЖОНИКИДЗЕ','#8c6a44',ochre,true)
 // Grey-green stone surround with double oak doors.
 const door=f.frame(0,g+.25,d)
 for(const s of [-1,1])door.box(s*2.2,2.7,.45,1.15,5.4,1.2,'#a9b4a4')
 door.box(0,5.35,.45,5.55,1.1,1.2,'#a9b4a4')
 door.box(0,5.98,.5,6.1,.24,1.5,'#c3cbbb')
 door.box(0,2.4,.1,3.3,4.8,.2,'#594032')
 for(const s of [-1,1]){
  for(let k=0;k<4;k++)door.box(s*.78,.75+k*1.1,.24,.95,.86,.06,k?pane:wood,0,0,k?1:0)
  door.box(s*.12,1.7,.32,.05,1,.08,'#d8b866')
 }
 for(let i=0;i<3;i++)door.box(0,-.1-i*.15,1.4+i*.36,7+i*.6,.3,.9,cap)
 f.box(0,g+.55,d+.04,l,.9,.12,'#8b8f96')
 for(const u of [-7.4,-4.9,4.9,7.4])seat(f.frame(u,under(u,2.4),2.4))
 // Lounge frame above the roof: louvres on both sides of a solid hood.
 for(const s of [-1,1]){
  for(let i=0;i<17;i++)f.box(s*6.9,h+3.4,-i*1.9-.3,4.4,.16,.55,pale)
  for(const x of [4.8,9]){
   f.box(s*x,h+3.15,-15.5,.28,.34,32,white)
   for(let i=0;i<7;i++)f.box(s*x,h+1.6,-i*5.1-.4,.32,3,.32,pale)
  }
 }
 f.box(0,h+3.4,-10,6,.22,14,white)
 f.box(0,h+3.35,.05,l+.6,.5,.5,white)
 f.box(0,h+.15,.2,l+.3,.3,.9,pale)
}
function gallery(f,l,h,under){
 const n=round(l/4.6),p=l/n,step=h/4
 for(let k=0;k<4;k++){
  for(let j=0;j<n;j++){
   const x=(j+.5-n/2)*p
   casement(f,x,(k+.52)*step,.06,p-1.9,2.2,wood,(j+k)%3===0?1:0,4)
   if(k){
    const out=j%2?1.5:1.95
    f.box(x,k*step,out/2,p,.24,out,pale)
    rail(f,x,k*step+.12,out-.08,p-.1,white,j%3===0)
    f.box(x-p/2,k*step+1.3,.75,.12,2.5,1.4,ochre)
   }
  }
 }
 for(let j=0;j<=n;j++)f.cyl((j-n/2)*p,h/2-.4,1.42,.24,h+.8,white)
 f.box(0,h+.02,.9,l+.4,.26,2.3,pale)
 rail(f,0,h+.1,1.7,l,iron)
 f.box(0,-1.6,.1,l,3.4,.35,stone)
}
function parterre(art,height){
 // Pool, carpet beds and clipped thujas on the axis of the north portal.
 const at=(x,z,a=0)=>art.place(x,height(x,z),z,a),mid=at(1465,-217)
 const lvl=(u,w)=>height(1465+u,-217+w)-height(1465,-217)
 const top=max(lvl(-6,-14),lvl(6,-14),lvl(-6,14),lvl(6,14),0)+.35
 mid.box(0,top-1.2,-3,13.4,2.4,27,cap)
 mid.box(0,top+.03,-3,11.8,.1,25.4,water)
 mid.cyl(0,top-1.2,10.4,13.4,2.4,cap)
 mid.cyl(0,top+.03,10.4,11.8,.1,water)
 mid.cyl(0,top+.4,10.4,1.2,.9,stone)
 mid.part('cup',0,top+1.1,10.4,3,.5,3,pale)
 for(let i=0;i<12;i++){
  const a=i*PI/6
  mid.rod(1.2*cos(a),top+1.4,10.4+1.2*sin(a),2.6*cos(a),top+.2,10.4+2.6*sin(a),.06,'#d8f1f3')
 }
 for(let i=0;i<8;i++)for(const s of [-1,1]){
  const w=-15+i*4.1,q=at(1465+s*12,-217+w)
  q.part('spire',0,3.1,0,1.9,6.6,1.9,i%2?'#33553a':'#3c6242')
  q.part('hedge',s*-1.7,.35,0,1.2,.7,3.6,'#4a6d38')
 }
 for(let i=0;i<5;i++)for(let j=0;j<4;j++){
  const x=1457+i*4,z=-246+j*4,q=at(x,z,PI/4)
  q.box(0,.1,0,2.5,.24,2.5,'#cfc4ac')
  q.part('hedge',0,.32,0,2.2,.34,2.2,['#b63a55','#e5c64a','#e9e4e0','#7d3f86'][(i+j*3)%4])
  q.part('hedge',0,.46,0,1,.4,1,['#f0ead8','#c7364a','#6b8d3c'][(i*2+j)%3])
 }
}
function blockOne(art,b,base,h,height){
 outline(art,b,base,(f,l,e)=>{
  const under=(u,w)=>{const [x,,z]=f.world(u,0,w);return height(x,z)-base}
  f.box(0,-.6,.08,l+.1,2.4,.24,stone)
  if(e===16)southFront(f,l,h,under)
  else if(e===17)eastEnd(f,l,h,under)
  else if(e===5)portal(f,l,h,under)
  else if(e===11||e===10)gallery(f,l,h,under)
  else if(l>5)rows(f,l,h,5,{pitch:3.7})
 })
 for(const [x,z] of [[1452,-191],[1480,-191],[1530,-84],[1500,-80]])lampPost(art.place(x,height(x,z),z,0))
 parterre(art,height)
}

// Curved front of the medical block: rubble plinth, one broad glazed floor
// and a set-back loggia under a thin slab.
function medical(art,b,base,h,height){
 outline(art,b,base,(f,l,e)=>{
  const under=(u,w)=>{const [x,,z]=f.world(u,0,w);return height(x,z)-base}
  const front=e>=1&&e<=5
  if(!front){
   if(l>4.9)rows(f,l,h,2,{pitch:3.1,w:1.6,tall:2.1})
   f.box(0,-.4,.1,l+.1,2,.26,stone)
   return
  }
  const d=3.1,deck=5.6,wide=l+2.1,g=min(under(-l/2,d),under(0,d),under(l/2,d))-.6,n=round(l/3),p=l/n
  const s=f.frame(0,0,d)
  f.box(0,(deck+g)/2,d/2-.15,wide,deck-g,d-.3,stone)
  rustic(s.frame(0,0,-.35),wide,g,1.5,.4,.5)
  s.box(0,1.56,.06,wide+.1,.16,.4,cap)
  const centre=e===3
  for(let j=0;j<n;j++){
   const x=(j+.5-n/2)*p
   if(centre&&abs(x)<4)continue
   casement(s,x,3.4,-.14,p-.75,2,wood,(j+e)%2,3)
   s.box(x,2.25,-.02,p-.5,.12,.3,pale)
  }
  if(centre){
   s.box(0,3.2,-.1,8,4.5,.16,'#5b4638')
   for(let i=-2;i<=2;i++)casement(s,i*1.5,2.7,0,1.2,3,wood,1)
   for(const u of [-3.7,-1.25,1.25,3.7])s.box(u,2.9,1.1,.62,5.2,.62,pale)
   s.box(0,5.45,.8,9.2,.6,2,pale)
   const low=under(0,d+8),m=max(3,ceil((.5-low)/.17))
   for(let i=0;i<m;i++){
    const y=.5-i*(.5-low)/m
    s.box(0,y-1,1.6+i*.29,7.2,2,.3,stone)
    s.box(0,y-.02,1.62+i*.29,7.2,.06,.3,i%2?pale:cap)
   }
   for(const u of [-3.9,3.9])s.part('box',u,(.5+low)/2-.3,1.5+m*.145,.5,1.9,hypot(m*.29,.5-low),stone,0,0,0,atan2(.5-low,m*.29))
  }
  s.box(0,deck-.1,-.9,wide+.2,.3,2.4,pale)
  s.box(0,deck+.35,.05,wide,.6,.22,stone)
  s.box(0,deck+.7,.05,wide+.1,.12,.36,cap)
  for(let j=0;j<n;j++){
   const x=(j+.5-n/2)*p
   casement(f,x,h-1.95,.07,p-.8,2,wood,(j+e)%3===0?1:0,3)
   f.box(x-p/2,h-2,1.5,.34,3.7,.34,pale)
  }
  f.box(0,h+.02,1,wide,.26,2.7,pale)
 })
 const drum=art.place(1608,base,-132)
 for(let i=0;i<40;i++){
  const q=drum.frame(0,0,0,i*PI/20)
  q.box(0,h+1.3,16.2,2.56,2.6,.4,ochre)
  casement(q,0,h+1.35,16.42,1.7,1.2,wood,i%3===0?1:0)
  q.box(0,h+2.68,16.3,2.66,.24,1,pale)
  q.box(0,h+.12,20.6,3.3,.34,.7,pale)
 }
 drum.cyl(0,h+2.6,0,32,.22,'#a69c8c')
 drum.cyl(0,h+3.1,0,15.6,.9,'#6d8991')
 drum.cyl(0,h+3.6,0,16,.14,white)
 drum.cyl(0,h+3.72,0,13.4,.14,'#354046')
 for(let i=0;i<12;i++)drum.frame(0,0,0,i*PI/12).box(0,h+3.84,0,.12,.1,13.2,iron)
 monument(art,height)
}
// Bronze figure of Ordzhonikidze on stepped red granite.
function monument(art,height){
 const x=1560,z=-68,p=art.place(x,height(x,z),z,.46)
 for(const [y,s,h] of [[.2,6.4,.7],[.75,5,.5],[1.2,3.7,.45]])p.box(0,y-.3,0,s,h+.6,s,cap)
 p.box(0,3,0,2.1,3.4,2.1,granite)
 for(const [y,s] of [[1.55,2.9],[1.95,2.5],[4.8,2.4]])p.box(0,y,0,s,.36,s,'#8b382f')
 p.sign(0,3.2,1.07,1.9,.5,'ОРДЖОНИКИДЗЕ','#d9b56a',granite,true)
 const q=p.frame(0,4.98,0),bronze='#4a4438'
 q.box(0,.08,0,1.1,.16,1.1,bronze)
 for(const s of [-1,1]){
  q.rod(s*.2,.1,s*.14,s*.17,1.4,0,.34,bronze)
  q.box(s*.2,.2,s*.14+.1,.26,.2,.52,bronze)
  q.rod(s*.36,2.5,0,s*.52,1.75,s>0?.28:-.05,.23,bronze)
 }
 q.part('orb',0,1.95,0,.95,1.5,.62,bronze)
 q.part('cup',0,1.35,0,1.15,1.2,.8,bronze,0,0,0,PI)
 q.rod(.52,1.75,.28,.1,1.95,.42,.2,bronze)
 q.part('orb',0,3,.03,.42,.54,.46,bronze)
 for(const s of [-1,1])for(let k=0;k<2;k++){
  const u=s*(5.6+k*4.4),w=1,[X,,Z]=p.world(u,0,w),bed=art.place(X,height(X,Z),Z,.46)
  bed.box(0,.1,0,3.6,.4,2.6,cap)
  for(let i=0;i<5;i++)for(let j=0;j<3;j++)
   bed.part('hedge',(i-2)*.66,.42,(j-1)*.76,.64,.34,.72,j===1?'#c63c48':i%2?'#eed26a':'#5b7c3c')
 }
}

const paired={sill:9.1,spring:10.7,rise:.42,w:.72,curve:'round'}
// One flank of building 3: square pillars two storeys and a half tall on a
// rusticated floor, between plain pylons with twin arched windows.
function portico(f,l,h,under,passage=0){
 const wide=l-8.4,n=max(5,round(wide/3.75)),p=wide/n,d=2.3,first=3.4,step=3.2,g=min(under(-l/2,d),under(l/2,d))-.8
 if(passage){
  for(const s of [-1,1]){
   const w=(wide-3.6)/2
   rustic(f.frame(s*(1.8+w/2),0,0),w,g,first,d)
  }
  f.box(0,first-.35,d/2,3.7,.7,d,rough[1])
 }else rustic(f,wide,g,first,d)
 for(let j=0;j<n;j++){
  const x=(j+.5-n/2)*p
  if(!passage||abs(x)>2.4)casement(f,x,1.9,d+.06,1.5,1.3,wood,j%3===0?1:0)
  for(let k=0;k<3;k++){
   const y=first+k*step
   casement(f,x,y+1.45,.06,p*.52,2.45,wood,(j+k)%3===0?1:0,2)
   f.box(x,y+.02,d/2,p,.24,d,pale)
   if(k)f.part('cup',x,y-.25,d+.02,p*.5,.4,.6,pale)
   rail(f,x,y+.12,d-.35,p-.8,white)
  }
 }
 for(let j=0;j<=n;j++){
  const x=(j-n/2)*p
  f.box(x,first+4.7,d-.4,.82,9.4,.8,stone)
  f.box(x,first+9.25,d-.4,1.04,.26,1.02,pale)
  f.box(x,first+.3,d-.4,.96,.5,.94,cap)
 }
 f.box(0,h-1.15,d/2,wide+1,1.1,d+.1,pale)
 f.box(0,h-.5,d/2+.15,wide+1.5,.24,d+.7,cap)
 for(const s of [-1,1]){
  const side=f.frame(s*(l/2-2),0,.02)
  rustic(side,4.2,g,first,.6)
  side.box(0,(h+first)/2+.35,.22,4.2,h-first+.7,.44,ochre)
  for(const k of [0,1])casement(side,0,first+1.7+k*step,.46,1.25,1.8,wood)
  for(const u of [-.6,.6]){
   const o={...paired,u}
   side.box(u,(o.sill+o.spring)/2+.2,.46,.74,1.9,.04,pane,0,0,1)
   surround(side,o,.14,pale,{w:.5})
  }
  side.box(0,h+.5,.05,4.6,.3,1,cap)
 }
 // Open frames of the roof terraces, seen as white ladders from above.
 for(const w of [-1,-6.8])f.box(0,h+2.3,w,wide,.24,.3,white)
 for(let j=0;j<=n;j++){
  const x=(j-n/2)*p
  f.box(x,h+2.42,-3.9,.22,.2,6.8,white)
  for(const w of [-1,-6.8])f.box(x,h+1.1,w,.26,2.3,.26,pale)
 }
}
function hallFront(f,l,h,under){
 const g=min(under(-l/2,2),under(l/2,2))-.8,bays=[-6.6,0,6.6]
 rustic(f,l+.3,g,4.6,.5)
 const wall=f.frame(0,0,.5)
 const big=bays.map(u=>({u,w:2.7,sill:5.4,spring:8.3,rise:1.35,curve:'round'}))
 piercedWall(wall,{width:l+.1,bottom:4.6,height:11.1,depth:.45,color:ochre,openings:big})
 for(const o of big){
  glazing(wall,o,{depth:.4,frame:wood,bars:3,rails:[6.4,8.3]})
  surround(wall,o,.26,pale,{w:.05,gap:.1})
  wall.box(o.u,5.1,.35,4,.5,.8,'#a9796a')
  for(const s of [-1,1])wall.box(o.u+s*1.6,4.75,.3,.3,.4,.6,'#a9796a')
 }
 // Loggias under segmental arches, with round openings between them.
 const upper=[]
 for(const u of bays)upper.push({u,w:3.3,sill:11.5,spring:12.5,rise:1.1,curve:'round'})
 piercedWall(wall,{width:l+.1,bottom:11.1,height:h+.3,depth:.45,color:ochre,openings:upper})
 for(const o of upper){
  wall.box(o.u,(o.sill+o.spring+o.rise)/2,-.42,o.w,o.spring+o.rise-o.sill,.06,'#eac877',0,0,1)
  surround(wall,o,.16,pale,{w:.03})
  if(o.w>2)rail(wall,o.u,11.45,-.05,3.2,wood)
 }
 for(const u of [-3.3,3.3]){
  wall.part('orb',u,12.9,.0,1.5,1.5,.12,'#eac877',0,0,1)
  for(let i=0;i<14;i++){
   const a=i*PI/7,b=a+PI/7
   wall.rod(u+.82*cos(a),12.9+.82*sin(a),.04,u+.82*cos(b),12.9+.82*sin(b),.04,.17,pale)
  }
 }
 wall.box(0,h+.45,.1,l+.9,.4,1.1,pale)
 wall.box(0,h+.75,.15,l+1.3,.2,1.4,cap)
 const y=max(under(0,3),under(-8,2),under(8,2))+.25
 wall.box(0,y+1.75,.12,2.7,3.7,.5,pale)
 wall.box(0,y+1.6,.36,2,3.2,.1,'#a3562c')
 for(const s of [-1,1]){
  wall.box(s*.48,y+1.5,.43,.72,2.2,.05,pane,0,0,1)
  wall.box(s*3.7,y+1.7,.1,1.5,2.6,.2,wood)
  wall.box(s*3.7,y+1.7,.22,1.25,2.35,.05,pane,0,0,1)
  seat(wall.frame(s*8.4,y-.1,1.4))
 }
 for(let i=0;i<6;i++)wall.box(0,y-.12-i*.15-.5,1.7+i*.38,20,1,1,i%2?cap:pale)
}
// Garden stair before the south portico with a vaulted niche beneath it.
function gardenStair(f,h,under){
 const top=3.3,z=2.4
 f.box(0,top-.2,z+1.7,5.4,.4,3.4,cap)
 const low=under(0,z+3.4)
 for(const s of [-1,1]){
  f.box(s*2.2,(top+low)/2-.4,z+1.7,1,top-low+.6,3.4,stone)
  const end=under(s*13,z+2),n=ceil((top-end)/.17),run=min(.42,13/n)
  for(let i=0;i<n;i++){
   const x=s*(2.7+(i+.5)*run),y=top-(i+1)*(top-end)/n,g=min(under(x,z+3.4),y)-.6
   f.box(x,(y+g)/2,z+1.7,run+.02,y-g,3.2,rough[1])
   f.box(x,y+.02,z+1.65,run+.03,.05,3.1,i%2?pale:cap)
  }
  const length=n*run,t=atan2(top-end,length)
  f.part('box',s*(2.7+length/2),(top+end)/2+.55,z+3.35,hypot(length,top-end),1.05,.34,stone,0,-s*t)
  f.part('box',s*(2.7+length/2),(top+end)/2+1.15,z+3.35,hypot(length,top-end)+.2,.16,.5,pale,0,-s*t)
 }
 f.box(0,(1.6+low)/2,z+2.6,3.4,1.6-low+.6,.3,'#4a3b30')
 const arch={u:0,w:2.8,sill:low,spring:1.1,rise:1.2,curve:'round'}
 piercedWall(f.frame(0,0,z+3.5),{width:5.4,bottom:low-.5,height:top,depth:.5,color:rough[1],openings:[arch]})
 surround(f.frame(0,0,z+3.5),arch,.3,pale,{w:.04})
 rail(f,0,top,z+3.4,5.2,stone)
}
function blockThree(art,b,base,h,height){
 const under=f=>(u,w)=>{const [x,,z]=f.world(u,0,w);return height(x,z)-base}
 outline(art,b,base,(f,l,e)=>{
  if([0,6,7,19].includes(e))return portico(f,l,h,under(f))
  if(e===3)return hallFront(f,l,h,under(f))
  if(e===8||e===18||e===9||e===17)return
  if(e<10||e>16){if(l>5)rows(f,l,h,4,{pitch:3});return}
  // Giant composite order of the inner court and the white attic above it.
  const n=max(2,round(l/3.3)),p=l/n,H=10.6
  for(let j=0;j<n;j++){
   const x=(j+.5-n/2)*p
   for(let k=0;k<3;k++)casement(f,x,1.9+k*3.4,.06,1.15,1.6,wood,(j+k)%3===0?1:0)
   casement(f,x,h-1.4,.06,1.2,1.6,wood)
   f.cyl(x,H/2-.4,1.9,.74,H-.4,stone)
   f.cyl(x,-.1,1.9,1.06,.5,cap)
   f.part('cup',x,H-.95,1.9,1.15,.7,1.15,pale)
   for(const s of [-1,1])f.part('orb',x+s*.46,H-.68,2.25,.3,.3,.24,pale)
   f.box(x,H-.5,1.9,1.2,.18,1.2,pale)
  }
  f.box(0,H+.05,1.25,l+1,.9,2.4,ochre)
  f.box(0,H+.6,1.3,l+1.2,.2,2.8,pale)
  rail(f,0,H+.7,2.4,l,white)
  f.box(0,h-.12,.16,l,.36,.5,pale)
 })
 // The south range spans the archway to the court.
 const front=art.place(1245.5,base,-228,atan2(4,37)),deep=13.2
 front.box(1,(h+3.4)/2,-deep/2,5.4,h-3.4,deep,ochre)
 portico(front,37.2,h,under(front),1)
 gardenStair(front,h,under(front))
 const f=art.place(1249,base,-259),g=height(1249,-259)-base
 const tilt=atan2(height(1249,-272)-height(1249,-246),26)
 for(const [d,y,c] of [[27,.09,'#ded9c8'],[23,.2,'#627846'],[15.4,.27,'#e3dccb'],[11,.34,'#627846']])
  f.part('cyl',0,g+y,0,d,.22,d,c,0,0,0,tilt)
 for(const a of [.6,2.17,3.74,5.31])f.frame(0,g+.38,0,a).part('box',0,0,0,1.9,.1,26,'#e3dccb',0,0,0,tilt*cos(a))
 const pool=f.frame(0,g+.4,0)
 pool.cyl(0,.15,0,5.6,.5,white)
 pool.cyl(0,.42,0,5,.06,water)
 pool.part('cup',0,.8,0,1.7,.5,1.7,white)
 for(let i=0;i<8;i++){
  const a=i*PI/4
  pool.rod(0,1.7,0,1.5*cos(a),.45,1.5*sin(a),.05,'#d8f1f3')
 }
 for(let i=0;i<20;i++){
  const a=i*PI/10,u=6.6*cos(a),w=6.6*sin(a),q=f.frame(u,height(1249+u,-259+w)-base+.5,w,-a)
  q.part('hedge',0,0,0,1.5,.36,1.5,i%2?'#8c4a3a':'#54713a')
 }
}

export function ordzhonikidzeBlock(art,b,id,base,top,height){
 const h=top-base
 if(id===285)blockOne(art,b,base,h,height)
 else if(id===1548)medical(art,b,base,h,height)
 else if(id===1621)blockThree(art,b,base,h,height)
 else return false
 return true
}
