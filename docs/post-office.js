// Дом связи (Главпочтамт), Первомайский проспект, 12. Местная ось +w смотрит
// на кольцо, +u на запад. Объёмы по контуру OSM и снимкам 1970–2020-х годов.
const {sin,cos,PI,hypot,atan2}=Math
const panel='#f4f5f3',joint='#cfccc0',tower='#9fb2c0',glass='#4d6478',alu='#dfe2de',steel='#8d979b'
const granite='#a59c8e',cap='#c0b8a9',canopy='#dcddd8',soffit='#eceae2',ochre='#b99844',bronze='#6b5136'

// A ribbon of paired casements between two white panel bands.
function ribbon(f,length,y,h,seed=0){
 const n=Math.round(length/3.5),d=length/n
 for(let i=0;i<n;i++){
  const u=(i+.5)*d-length/2
  f.box(u,y,.02,d,h,.1,(i*3+seed)%4?glass:'#5d7589',0,0,1)
  for(const s of [-.25,.25])f.box(u+s*d,y,.09,.09,h,.09,alu)
  f.box(u-d/2,y,.1,.17,h,.12,alu)
  f.box(u,y+h*.2,.09,d,.06,.08,alu)
 }
 f.box(0,y-h/2-.04,.14,length,.1,.3,cap)
}
function clock(p){
 p.box(0,0,0,5.7,5.7,.8,'#8d7434')
 p.box(0,0,.42,5.5,5.5,.12,ochre)
 // Cast relief of rough bars behind the dial.
 for(let i=0;i<9;i++)for(let j=0;j<9;j++){
  const u=(i-4)*.6,v=(j-4)*.6
  if(hypot(u,v)>2.35||(i*5+j*3)%4===0)
   p.box(u,v,.52,.5,.5,.1+(i*7+j*5)%5*.035,['#c9aa55','#a98a3b','#bda04c'][(i+j*2)%3])
 }
 for(let i=0;i<12;i++){
  const a=i*PI/6,long=i%3===0
  p.box(2.1*sin(a),2.1*cos(a),.66,long?.32:.2,long?.8:.5,.16,'#2f2a23',0,-a)
 }
 p.rod(0,0,.8,-1.05,.72,.8,.2,'#2f2a23')
 p.rod(0,0,.86,1.45,-1.1,.86,.13,'#2f2a23')
 p.part('orb',0,0,.88,.42,.42,.24,bronze)
}

export function postOffice(art,height){
 const p=art.place(-353.5,height(-353.5,-537),-537,-2.974)
 const under=(u,w)=>{const [x,y,z]=p.world(u,0,w);return height(x,z)-y}
 const {box,cyl,rod}=p
 art.level('public',1800)
 // Slab: 35 by 15 m, a blank attic above four continuous ribbons.
 const long=35,deep=15,cu=-3,cw=-3,top=25.6,floor=3.32
 const slab=p.frame(cu,0,cw)
 slab.box(0,(top-3.4)/2,0,long-.2,top+3.4,deep-.2,panel)
 for(const [turn,length,out,from] of [[0,long,deep/2,0],[PI,long,deep/2,-2],[PI/2,deep,long/2,0],[-PI/2,deep,long/2,-2]]){
  const f=slab.frame(0,0,0,turn).frame(0,0,out)
  for(let k=from;k<4;k++)ribbon(f,length,10.2+k*floor,1.78,k+turn*2)
  const n=Math.round(length/3.5)
  for(let i=0;i<=n;i++)f.box((i/n-.5)*length,23.2,.02,.05,4.7,.1,joint)
  f.box(0,20.95,.02,length,.05,.1,joint)
  f.box(0,top+.08,-.1,length+.3,.2,.6,cap)
  for(let i=0;i<4;i++)f.box((i-1.5)*length/4.5,22,.05,.46,.24,.1,steel)
 }
 slab.box(0,top-.3,0,long-1,.2,deep-1,'#8b8a84')
 slab.box(4,top+1,-1.5,16,2.1,6,'#b8bcba')
 slab.box(4,top+2.1,-1.5,16.4,.16,6.4,steel)
 // Stair tower on the boulevard end with the cast emblem of the 1970s.
 const stair=p.frame(-22,0,.8)
 stair.box(0,11.9,0,3.4,31,5.2,tower)
 stair.box(0,27.45,0,3.6,.2,5.4,cap)
 for(let k=0;k<7;k++)stair.box(1.2,3.2+k*3.32,2.62,.9,2.4,.1,glass,0,0,1)
 const emblem=stair.frame(-1.76,17,0,PI/2)
 emblem.box(0,0,0,.62,7.4,.18,bronze)
 for(const s of [-1,1]){
  for(let k=0;k<4;k++)emblem.rod(0,s*(.8+k*.75),.05,.95-k*.15,s*(1.5+k*.75),.05,.2,bronze)
  for(let k=0;k<4;k++)emblem.rod(0,s*(.8+k*.75),.05,-.95+k*.15,s*(1.5+k*.75),.05,.2,bronze)
 }
 emblem.part('cyl',0,0,.1,1.5,.2,1.5,'#8d6b43',0,0,0,PI/2)
 // Public hall under a heavy canopy with a raking soffit.
 const l=-17,r=21.6,width=r-l,mid=(l+r)/2,face=11
 box(mid,-1.2,0,width,5.4,22,granite)
 box(mid,4.4,0,width-.3,5.9,21.7,'#3f5265',0,0,1)
 for(const [f,length] of [[p.frame(mid,0,face-.1),width],[p.frame(r-.1,0,0,-PI/2),21.8]]){
  const n=Math.round(length/1.9),d=length/n
  for(let i=0;i<n;i++)for(const [y,h] of [[2.75,2.5],[5.1,2]])
   f.box((i+.5)*d-length/2,y,.02,d-.1,h,.1,(i*2+y*3|0)%5?'#4f677b':'#647f92',0,0,1)
  for(let i=0;i<=n;i++)f.box(i*d-length/2,4,.12,i%4?.1:.22,5.1,i%4?.14:.3,alu)
  for(const y of [1.56,4.02,6.12])f.box(0,y,.12,length,.13,.16,alu)
 }
 const entry=p.frame(-4,1.5,face)
 entry.box(0,1.4,.35,9.4,2.8,.9,'#d9d8d0')
 for(let i=0;i<6;i++){
  entry.box((i-2.5)*1.45,1.3,.84,1.26,2.5,.08,'#38505f',0,0,1)
  entry.box((i-2.5)*1.45+(i%2?-.5:.5),1.25,.92,.05,.9,.06,alu)
 }
 // The deck projects six metres to the north and west.
 const L=l-.6,R=r+5,W=R-L,C=(L+R)/2,front=face+6.2
 box(C,8.36,(front-11)/2,W,.5,front+11,canopy)
 box(C,8.05,front-.2,W,1.15,.4,canopy)
 box(R-.2,8.05,(front-11)/2,.4,1.15,front+11,canopy)
 const rake=atan2(1.05,5.9)
 p.part('box',mid-.3,6.98,face+3,width+.8,.2,6.1,soffit,0,0,0,-rake)
 box(r+2.5,6.95,0,.1,1.3,22,soffit)
 box(r+2.4,7.4,0,4.9,.16,22.4,soffit)
 for(let i=0;i<8;i++)for(const w of [face+1.8,face+4.2])
  p.part('orb',l+2.4+i*5,6.85+(w-face)*.178-.14,w,.36,.12,.36,'#fff0c8',0,0,2)
 box(C,8.68,(front-11)/2,W-.8,.14,front+10.2,'#96958d')
 // Blue channel letters stand along both edges of the deck.
 const blue='#2c5fa3'
 p.sign(-4,9.28,front-.1,26,1,'почта · телеграф · телефон · интернет',blue,'#e3e6e4',true)
 p.sign(16.6,9.28,front-.1,10,1,'ПОЧТА РОССИИ','#ffffff',blue,true)
 for(let i=0;i<14;i++)rod(L+1+i*3.1,8.6,front-.35,L+1+i*3.1,9.7,front-.35,.07,steel)
 clock(p.frame(8.6,18.4,cw+deep/2+.5))
 // Antennas are clustered around the parapet today.
 for(let i=0;i<9;i++){
  const u=cu-16+i*4,w=cw+(i%2?-1:1)*(deep/2-.35)
  cyl(u,top+1.1,w,.09,2.4,steel)
  box(u,top+1.6,w+.16,.34,1.35,.2,'#eceeec')
 }
 for(const [u,h] of [[2,7.5],[9,5]]){
  cyl(u,top+2+h/2,-5,.13,h,steel)
  for(let k=1;k<4;k++)rod(u-.6,top+2+h*k/4,-5,u+.6,top+2+h*k/4,-5,.05,steel)
 }
 // Granite terrace, a wide flight on the boulevard side, a wall on the other.
 const edge=20.4,deck=1.52
 box(C-.5,deck-2.3,(face+edge)/2,W-1,4.6,edge-face,granite)
 box(C-.5,deck,(face+edge)/2,W-1,.07,edge-face,'#c9bfae')
 const from=L+.6,to=2.2,low=Math.min(under(from,edge+5),under(to,edge+5))-.1
 const n=Math.round((deck-low)/.17)
 for(let i=0;i<n;i++){
  const y=deck-(i+1)*(deck-low)/n
  box((from+to)/2,y-1,edge+i*.42+.21,to-from,2,.44,i%2?cap:'#b4ab9c')
  box((from+to)/2,y-.015,edge+i*.42+.41,to-from,.05,.07,'#d6cec0')
 }
 for(const u of [from-.35,to+.35]){
  const len=n*.42
  p.part('box',u,(deck+low)/2-.35,edge+len/2,.7,1.7,hypot(len,deck-low),granite,0,0,0,atan2(deck-low,len))
  box(u,deck+.1,edge-.2,.86,1.1,.86,cap)
 }
 for(let i=0;i<9;i++){
  const u=to+1.7+i*2.55
  if(u>R-1.5)break
  box(u,deck-1.5,edge+.12,2.5,4,.26,i%2?'#aba294':'#9f9687')
  box(u,deck+.52,edge,2.55,.12,.5,cap)
  for(const s of [-.8,0,.8])box(u+s,deck+.25,edge,.1,.5,.1,steel)
 }
 // Advertising screen on a pylon beside the stairs.
 const screen=p.frame(from-3.2,under(from-3.2,edge+2),edge+2,.35)
 screen.box(0,1.9,0,2.6,4,1.5,tower)
 screen.box(0,5.6,0,5,3.6,.6,'#22282c')
 screen.box(0,5.6,.32,4.7,3.3,.06,'#4aa3d8',0,0,2)
 screen.sign(0,5.9,.37,4.3,1.2,'КИСЛОВОДСК','#ffffff','#2f7fc4',true)
 art.level('trees',1100)
 for(let i=0;i<9;i++){
  const u=to+2+i*2.6,w=edge+2.1,q=p.frame(u,under(u,w),w)
  q.part('orb',0,.62,0,1.75,1.5,1.75,i%2?'#3d6b34':'#477a3a')
 }
 for(const [u,w] of [[5,25],[11,25.5],[17,25],[23,24]]){
  const q=p.frame(u,under(u,w),w)
  q.cyl(0,.6,0,.24,1.4,'#6c5239')
  for(let k=0;k<6;k++)q.part('spire',0,1.6+k*.95,0,3.7-k*.52,2.1,3.7-k*.52,k%2?'#2f5a49':'#38684f',k)
 }
 art.level('public',1800)
 forecourt(art,height)
}

// Clipped shrubs between the forecourt and the ring, and the stone planter
// at the corner. Outlines follow the satellite image.
function forecourt(art,height){
 art.level('trees',1100)
 for(let i=0;i<19;i++){
  const t=i/18,x=-339+30*t,z=-580.6+5.2*t,q=art.place(x,height(x,z),z,i*1.3)
  q.part('orb',0,.75,0,1.75,1.85+.3*Math.sin(i*2.3),1.75,i%2?'#3f6c36':'#4a7a3d')
 }
 art.level('public',900)
 const p=art.place(-347,height(-347,-578.6),-578.6,.06)
 for(const s of [-1,1]){
  p.box(0,.36,s*2.6,11.4,1,.6,'#b7aa97')
  p.box(s*5.4,.36,0,.6,1,4.7,'#b7aa97')
  p.box(0,.9,s*2.6,11.6,.12,.76,'#d5cab7')
  p.box(s*5.4,.9,0,.76,.12,4.7,'#d5cab7')
 }
 p.box(0,.42,0,10.2,.6,4.6,'#6b5138')
 for(let i=0;i<9;i++)for(let j=0;j<4;j++){
  p.part('hedge',(i-4)*1.12,.86,(j-1.5)*1.12,1.05,.5,1.02,['#c93a4a','#f0b63a','#e9e2d0','#c93a4a'][(i+j)%4])
 }
}
