import {piercedWall,surround,glazing,gable} from './pierced-wall.js?v=1'
import {frogCourt} from './parkDetails.js?v=4'
// Narzan gallery by S. Upton. The plan follows building 1788 and the roof
// outline seen from above: a crenellated north block around a small court,
// a long pump room and the octagonal spring pavilion facing the park.
const {PI,cos,sin,hypot,atan2,sqrt}=Math
const warm='#dcc190',sand='#cfae7e',north='#c4a675',pale='#ead6ae',aged='#94805d'
const timber='#744227',dark='#4d2f20',glass='#30465a',metal='#a9b7bb',seam='#8b9a9f'
const white='#f4f1e8',iron='#2b3033',pipe='#c3c9c8'

function octagon(p,y,r,h,color){
 for(let i=0;i<4;i++)p.part('box',0,y+h/2,0,r*.828,h,r*2,color,i*PI/4)
}
function merlons(p,length,y,color,size=.62,gap=.5,h=.42,depth=.5){
 const n=Math.max(1,Math.round((length-size)/(size+gap))),pitch=(length-size)/n
 for(let i=0;i<=n;i++){
  const u=-length/2+size/2+i*pitch
  p.box(u,y+h/2,-depth/2+.08,size,h,depth,color)
  p.box(u,y+h+.04,-depth/2+.08,size+.1,.09,depth+.1,aged)
 }
}
// Gothic buttress with a weathered set-off and a steep stone pinnacle.
function pinnacle(p,h,color,wide=.78){
 p.box(0,h/2-1.2,.22,wide,h+2.4,.72,color)
 p.box(0,.16,.42,wide+.16,2.6,.72,color)
 p.part('box',0,1.6,.6,wide+.02,.12,.62,aged,0,0,0,.8)
 p.box(0,h*.44,.6,wide*.8,.42,.1,aged)
 p.box(0,h+.02,.22,wide+.1,.1,.82,pale)
 p.part('pyr',0,h+.86,.22,wide*1.02,1.7,.76,color)
 for(const s of [-1,1])p.rod(s*wide/2,h+.05,.6,0,h+.95,.44,.11,aged)
 p.part('orb',0,h+1.72,.22,.15,.2,.15,aged)
}
// Bronze-brown joinery: three leaves, a transom and interlaced lancets.
function pumpWindow(p,o,depth,door=false){
 const r=o.w/2,transom=o.spring-.45,w=-depth+.14
 glazing(p,o,{depth,glass,frame:timber,bars:3,rails:[transom],size:.1})
 if(door)for(let i=-1;i<=1;i++){
  p.box(o.u+i*o.w/3,o.sill+.48,w,o.w/3-.14,.8,.07,dark)
  p.box(o.u+i*o.w/3,o.sill+1.02,w+.03,o.w/3-.1,.09,.09,timber)
 }
 for(let i=-3;i<3;i++){
  const a=o.u+i*o.w/6,b=a+o.w/6,m=(a+b)/2
  if(Math.abs(m-o.u)>r*.92)continue
  const y=transom+(o.rise+.45)*.42
  p.box(a,(transom+y)/2,w,.05,y-transom,.07,timber)
  p.rod(a,y,w,m,y+.3,w,.055,timber)
  p.rod(m,y+.3,w,b,y,w,.055,timber)
 }
}
function openWall(p,{width,height,color,openings,depth=.45,door,bottom=-1.2}){
 piercedWall(p,{width,bottom,height,depth,color,openings,steps:door?7:5})
 for(const o of openings){
  pumpWindow(p,o,depth,door)
  surround(p,o,.2,pale,{w:.03,gap:.08,from:o.spring-.12,steps:7})
 }
}

function pumpRoom(art,y){
 const c=art.place(-236.5,y,-2.25),length=79.5,wall=5.15,bays=18,pitch=length/bays
 art.level('public',2300)
 c.box(0,wall/2-1.2,0,14.04,wall+2.3,length,sand)
 gable(c,15.3,length+.4,wall+.08,1.75,metal,seam)
 for(const side of [-1,1]){
  const f=c.frame(side*7.5,0,0,-side*PI/2),openings=[]
  for(let i=0;i<bays;i++)openings.push({u:(i-(bays-1)/2)*pitch,w:2.3,sill:.05,spring:3.05,rise:.8,curve:'tudor'})
  art.level('public',2300)
  openWall(f,{width:length,height:wall,color:sand,openings,door:side<0,bottom:-2.6})
  f.box(0,wall+.03,-.12,length,.16,.62,pale)
  f.box(0,4.62,.03,length,.07,.12,aged)
  for(let i=0;i<=bays;i++){
   const q=f.frame((i-bays/2)*pitch,0,0)
   art.level('public',2300)
   pinnacle(q,6.75,sand)
   q.box(0,wall+.32,-.1,1.72,.54,.5,sand)
   q.box(0,wall+.62,-.1,1.84,.09,.62,aged)
   art.level('public',620)
   // Metal downpipes beside every second buttress.
   if(i%2&&i<bays){
    q.cyl(.62,2.1,.12,.13,4.4,pipe)
    q.rod(.62,4.28,.12,.92,4.66,.2,.13,pipe)
    q.box(.92,4.84,.2,.3,.3,.26,pipe)
   }
  }
  // Irregular ashlar, visible only close to the wall.
  art.level('public',430)
  for(let i=0;i<bays;i++)for(let j=0;j<9;j++){
   const u=openings[i].u+((j%2)*2-1)*(1.36+.18*(j%3)),v=.3+j*.5
   f.box(u,v,.012,.44+.1*((i+j)%3),.36,.03,(i*5+j*3)%4?'#c6a270':'#d8b98b')
  }
 }
 // The terrace steps follow the garden front beside the frog fountain.
 art.level('public',1200)
 const steps=c.frame(-7.5,0,0,PI/2)
 for(let i=0;i<6;i++){
  steps.box(0,-.04-.16*i-.9,1.2+i*.36,length-7,1.8,.38,'#aa9376')
  steps.box(0,-.05-.16*i,1.21+i*.36,length-6.9,.07,.42,'#c8b190')
 }
 steps.box(0,-.95,.5,length-7,1.88,1.12,'#b9a282')
 // Low service bay on the street side.
 art.level('public',1700)
 const annex=c.frame(9.4,0,1.75)
 annex.box(0,1.1,0,4.2,6.2,9,sand)
 annex.box(0,4.26,0,4.5,.18,9.3,pale)
 merlons(annex.frame(2.1,0,0,-PI/2),9,4.3,sand)
}

function northBlock(art,y){
 const c=art.place(-240.5,y,-57.6),wall=7.55,front=-12.4
 art.level('public',2300)
 // Four ranges enclose the lightwells. The bridge between them is lower.
 for(const [u,w,l,d] of [[-15.6,.4,8,24],[15.6,.4,8,24],[0,10.7,39.2,8.2]]){
  c.box(u,wall/2-1.3,w,l,wall+2.6,d,north)
  if(l<10)gable(c.frame(u,0,w),l-.5,d-.5,wall-.3,1,metal,seam)
 }
 gable(c.frame(0,0,11,PI/2),8.3,38.6,wall-.3,1.1,metal,seam)
 c.box(0,2.6,1.7,3.2,6.4,12,north)
 gable(c.frame(0,0,1.7),3.6,11.4,5.8,.7,metal,seam)
 c.box(0,-.5,1.7,23.2,1,12,'#7d7767')
 // The garden wall on both sides of the pump room.
 for(const s of [-1,1]){
  const g=c.frame(s*13.6,0,15.4),row=[-3.6,0,3.6].map(u=>({u,w:1.35,sill:1.5,spring:4.4,rise:.5,curve:'tudor'}))
  openWall(g,{width:12,height:wall,color:north,openings:row,bottom:-2.6})
  g.box(0,wall-.42,.05,12,.15,.24,aged)
  merlons(g,12,wall,north)
  for(const u of [-1.8,1.8])pinnacle(g.frame(u,0,-.15),7.7,north,.72)
 }
 // Keep: two storeys, corner turrets and a stepped parapet over the balcony.
 const keep=c.frame(0,0,-9.3)
 keep.box(0,4.4,0,20.1,13.2,11.1,north)
 gable(keep.frame(0,0,0,PI/2),10.6,19.6,10.75,.85,metal,seam)
 const face=c.frame(0,0,front-3,PI)
 const lower=[-7.7,7.7].map(u=>({u,w:1.4,sill:3.05,spring:5.55}))
 lower.splice(1,0,{u:0,w:3.4,sill:1.6,spring:4.35,rise:1.15,curve:'tudor'})
 const upper=[-7.7,-3.5,0,3.5,7.7].map((u,i)=>({u,w:i===2?1.5:1.3,sill:7.65,spring:9.1,rise:.42,curve:'tudor'}))
 piercedWall(face,{width:21,bottom:-1.8,height:6.75,depth:.5,color:north,openings:lower})
 piercedWall(face,{width:21,bottom:6.75,height:10.95,depth:.5,color:north,openings:upper})
 for(const o of [...lower,...upper]){
  if(o.u===0&&o.sill<2)continue
  glazing(face,o,{depth:.42,glass:'#3b5468',frame:'#ece9df',bars:2,rails:[o.sill+.62*(o.spring-o.sill)],size:.07})
  face.box(o.u,o.sill-.1,.07,o.w+.3,.17,.24,aged)
 }
 for(const u of [-7.7,7.7]){
  // Square label moulds below, arched ones above.
  face.box(u,6.02,.1,2.5,.16,.26,aged)
  for(const s of [-1,1])face.box(u+s*1.25,5.84,.1,.2,.34,.26,aged)
  surround(face,{u,w:1.3,sill:8.7,spring:9.1,rise:.42,curve:'tudor'},.17,aged,{w:.09,gap:.42})
  for(const s of [-1,1])face.box(u+s*1.3,8.72,.09,.62,.15,.22,aged)
 }
 face.box(0,1.2,.06,21.1,.16,.24,aged)
 face.box(0,10.82,.05,21,.2,.26,aged)
 for(const s of [-1,1])merlons(face.frame(s*6.35,0,0),7.5,10.95,north)
 face.box(0,11.4,-.17,5.3,.95,.5,north)
 face.box(0,11.91,-.17,5.5,.11,.64,aged)
 for(const s of [-1,1]){
  const t=face.frame(s*10.05,0,-.1)
  octagon(t,-1.8,.78,13.5,north)
  octagon(t,10.05,.89,.2,aged)
  octagon(t,11.65,.92,.62,north)
  octagon(t,12.27,.97,.1,aged)
  t.cyl(-s*1.05,5.1,.98,.14,11.2,pipe)
  // Returns of the keep, with their own merlons above the lower roofs.
  const back=c.frame(s*10.05,0,-9.3,-s*PI/2)
  merlons(back,10.6,10.95,north)
 }
 // Entrance: a deep Tudor porch, eight steps and low planted piers.
 const porch=face.frame(0,0,1.02)
 const door={u:0,w:3.4,sill:1.6,spring:4.2,rise:1.3,curve:'tudor'}
 piercedWall(porch,{width:5.9,bottom:-1.8,height:6.75,depth:1.02,color:north,openings:[door],steps:8})
 surround(porch,door,.2,pale,{w:.05,gap:.12})
 porch.box(0,3.6,-1.5,3.4,4.2,.08,'#cfae7c')
 porch.box(0,3.05,-1.42,1.7,2.9,.14,'#37231b')
 for(const s of [-1,1]){
  for(const v of [2.2,3.5])porch.box(s*.4,v,-1.33,.6,v<3?.8:1.4,.07,'#50362a')
  const q=porch.frame(s*2.62,0,.18)
  q.box(0,2.15,0,.62,7.9,.6,north)
  q.box(0,5.72,0,.76,.14,.74,aged)
  q.part('pyr',0,6.2,0,.7,.9,.66,aged)
 }
 for(let i=0;i<9;i++){
  porch.box(0,1.6-.18*i-1.2,.42+i*.34,3.7+i*.2,2.4,.36,'#b08f67')
  porch.box(0,1.57-.18*i,.43+i*.34,3.75+i*.2,.06,.4,'#cfb48c')
 }
 for(const s of [-1,1])for(const [v,h] of [[1,1.55],[3,.72]]){
  const q=porch.frame(s*(2.55+v*.13),0,v)
  q.box(0,h/2-.7,0,.9,h+1.4,1.2,north)
  q.box(0,h+.05,0,1.05,.12,1.36,pale)
  q.part('hedge',0,h+.32,0,.85,.5,1.05,'#587a3c')
 }
 // White timber balcony with a pointed bargeboard above its middle bay.
 const b=porch.frame(0,6.78,0)
 b.box(0,.02,-.1,6.2,.2,1.95,white)
 b.box(0,1.12,.78,6.1,.11,.13,white)
 b.box(0,.26,.78,6.1,.1,.11,white)
 for(const u of [-3,-1.42,1.42,3]){
  b.box(u,Math.abs(u)>2?1.78:2,.78,.15,Math.abs(u)>2?3.4:3.9,.15,white)
  b.box(u,3.1,.78,.32,.13,.3,white)
 }
 for(const [l,r] of [[-3,-1.42],[-1.42,0],[0,1.42],[1.42,3]]){
  b.rod(l,.3,.78,r,1.08,.78,.07,white);b.rod(l,1.08,.78,r,.3,.78,.07,white)
 }
 for(const s of [-1,1]){
  b.box(s*3,1.12,-.1,.11,.11,1.8,white)
  b.box(s*3,.62,-.1,.08,.08,1.8,white)
  b.box(s*2.25,3.48,0,1.85,.13,1.85,white)
  b.box(s*2.25,2.72,.78,1.5,.09,.09,white)
  b.rod(s*1.5,2.76,.78,s*3,3.4,.78,.075,white)
  b.rod(s*1.5,3.4,.78,s*3,2.76,.78,.075,white)
  let x=1.62,h=3.3
  for(let i=1;i<=9;i++){
   const t=i/9,u=1.62*(1-t**1.55),v=3.3+2.1*t**.92
   b.rod(s*x,h,.86,s*u,v,.86,.19,white)
   // The canopy covers the balcony back to the wall.
   b.part('box',s*(x+u)/2,(h+v)/2+.05,-.1,hypot(x-u,v-h)+.05,.09,1.95,'#d8d8d2',0,atan2(v-h,s*(u-x))+(s>0?PI:0))
   x=u;h=v
  }
 }
 b.box(0,4.35,.84,1.5,.1,.1,white)
 b.box(0,4.72,.84,.1,.85,.1,white)
 b.part('spire',0,5.6,.86,.14,.5,.14,white)
 // Single-storey side ranges, each with three tall windows.
 for(const s of [-1,1]){
  const f=c.frame(s*15.05,0,front,PI),openings=[-3.05,0,3.05].map(u=>({u,w:1.12,sill:2.75,spring:5.05}))
  piercedWall(f,{width:9.1,bottom:-2.4,height:wall,depth:.4,color:north,openings})
  for(const o of openings){
   glazing(f,o,{depth:.36,glass:'#3b5468',frame:'#e6e3d9',bars:2,rails:[3.55,4.3],size:.06})
   f.box(o.u,5.48,.09,1.85,.13,.24,aged)
   for(const k of [-1,1])f.box(o.u+k*.92,5.34,.09,.16,.28,.24,aged)
   f.box(o.u,2.66,.07,1.4,.15,.22,aged)
  }
  f.box(0,1.2,.05,9.1,.15,.22,aged)
  f.box(0,wall-.42,.05,9.1,.15,.24,aged)
  merlons(f,9.1,wall,north)
  pinnacle(f.frame(-s*4.65,0,-.1),7.7,north,.9)
  // Convex garden rooms at both ends of the block.
  const centre=c.frame(s*19.2,0,1),n=9,rx=11.2,rz=12
  const point=t=>[s*rx*cos(t),rz*sin(t)]
  let a=-PI/2
  for(let i=0;i<n;i++){
   const e=-PI/2+(i+1)*PI/n,[x0,z0]=point(a),[x1,z1]=point(e),mx=(x0+x1)/2,mz=(z0+z1)/2
   const chord=hypot(x1-x0,z1-z0),turn=atan2(-mx*rz/rx,mz*rx/rz)
   const q=centre.frame(mx,0,mz,turn),o={u:0,w:1.25,sill:1.4,spring:3.9,rise:.5,curve:'tudor'}
   art.level('public',2300)
   openWall(q,{width:chord+.12,height:5.85,color:north,openings:[o],bottom:-3.2})
   q.box(0,2.2,-.7,chord+.05,7.2,.5,north)
   q.box(0,5.9,-.12,chord+.2,.16,.66,aged)
   q.box(0,5.35,.04,chord+.1,.1,.16,aged)
   const reach=hypot(mx,mz),slope=atan2(1.25,reach)
   // Facets of the shallow roof rise towards the straight building.
   for(const [t,wide] of [[.125,1],[.375,.77],[.625,.52],[.875,.27]])
    centre.frame(mx*(1-t),0,mz*(1-t),atan2(-mx,mz)).part('box',0,6+1.25*t,0,chord*wide+.12,.13,reach/4+.12,i%2?metal:'#b4c1c4',0,0,0,slope)
   const edge=centre.frame(x0,0,z0,atan2(-x0*rz/rx,z0*rx/rz))
   if(i)pinnacle(edge,6.35,north,.72)
   a=e
  }
 }
}

function springPavilion(art,y){
 const c=art.place(-237,y,44.7),h=6.9
 art.level('public',2300)
 c.box(0,h/2-1.1,-3.2,16.4,h+2.2,11,warm)
 c.box(0,h/2-1.1,5.1,11.2,h+2.2,6.2,warm)
 // Faceted roof around a glazed lantern over the captured spring.
 c.part('cyl',0,h-.1,-.2,16.9,.3,16.9,'#97a6aa')
 for(let i=0;i<8;i++){
  const q=c.frame(0,0,-.2,i*PI/4)
  for(const [r,w] of [[7.2,6.2],[5.2,4.6],[3.2,3]])
   q.part('box',0,h+.2+(8.2-r)*.2,r,w,.13,2.1,i%2?metal:'#b8c5c8',0,0,0,.2)
  q.frame(0,0,0,PI/8).rod(0,h+1.55,1.7,0,h+.16,8.4,.1,seam)
 }
 c.cyl(0,h+1.75,-.2,3.5,.9,pale)
 for(let i=0;i<8;i++){
  const q=c.frame(0,0,-.2,i*PI/4)
  q.box(0,h+2.25,1.6,1.25,.75,.07,'#3c6074',0,0,1)
  q.frame(0,0,0,PI/8).box(0,h+2.25,1.72,.12,.85,.12,dark)
 }
 c.part('spire',0,h+3.2,-.2,3.9,1.15,3.9,'#4e7183')
 c.part('orb',0,h+3.9,-.2,.34,.42,.34,'#caa35c')
 const front=c.frame(0,0,8.9)
 const doors=[-3.65,0,3.65].map(u=>({u,w:2.75,sill:.02,spring:3.75,rise:1.15,curve:'tudor'}))
 openWall(front,{width:12.2,height:h,color:warm,openings:doors,depth:.7,door:true,bottom:-1.4})
 front.box(0,h-.12,.04,12.2,.16,.24,pale)
 front.box(0,h+.06,-.2,12.2,.14,.5,warm)
 front.box(0,h+.78,-.2,12.2,.15,.5,pale)
 // Gothic lattice between four small parapet piers.
 for(const u of [-4.7,-1.83,1.83,4.7]){
  front.box(u,h-.05,.04,.52,1.95,.56,warm)
  front.box(u,h+.98,.02,.72,.18,.72,pale)
  front.part('pyr',u,h-1.12,.06,.5,.32,.5,pale,0,PI)
 }
 art.level('public',800)
 for(const [l,r] of [[-4.44,-2.09],[-1.57,1.57],[2.09,4.44]]){
  const n=Math.round((r-l)/.39),d=(r-l)/n
  for(let i=0;i<n;i++){
   const u=l+i*d
   front.rod(u,h+.14,-.16,u+d,h+.7,-.16,.055,'#8b938f')
   front.rod(u,h+.7,-.16,u+d,h+.14,-.16,.055,'#8b938f')
  }
  front.box((l+r)/2,h+.42,-.16,r-l,.05,.06,'#8b938f')
 }
 for(const side of [-1,1]){
  art.level('public',2300)
  const t=front.frame(side*6.05,0,-.45)
  octagon(t,-1.4,1.16,2.9,warm)
  octagon(t,1.5,1.24,.13,pale)
  octagon(t,1.6,1.02,8.1,warm)
  for(const v of [7.25,8.3])octagon(t,v,1.14,.17,pale)
  octagon(t,9.6,1.2,.6,warm)
  octagon(t,10.15,1.27,.13,pale)
  for(let i=0;i<8;i++){
   const q=t.frame(0,0,0,i*PI/4)
   q.box(0,10.5,1.05,.56,.62,.34,warm)
   q.box(0,10.84,1.05,.62,.09,.42,aged)
   q.box(0,9.36,1.08,.3,.36,.24,pale)
  }
  // Chamfered bay with a single window behind a tall buttress.
  const x0=side*6.4,z0=8.2,x1=side*8.5,z1=2.4
  const q=c.frame((x0+x1)/2,0,(z0+z1)/2,-side*atan2(z0-z1,Math.abs(x1-x0)))
  const wide=hypot(x1-x0,z1-z0),o={u:0,w:2,sill:.4,spring:3.3,rise:.8,curve:'tudor'}
  openWall(q,{width:wide,height:h-.25,color:warm,openings:[o],bottom:-1.4})
  q.box(0,h-.2,-.15,wide,.18,.6,pale)
  q.box(0,h-.55,.06,wide,.2,.14,aged)
  c.box(side*6.6,h/2-1.1,3.2,3,h+1.8,4.2,warm)
  pinnacle(c.frame(side*8.55,0,2.3,-side*PI/3.4),7.35,warm,.8)
  // Low side rooms carry the arcade around the forecourt.
  const wing=c.frame(side*12.9,0,.6),low=4.75
  wing.box(0,low/2-1.1,-.3,8.8,low+2.1,5,warm)
  gable(wing.frame(0,0,-.1,PI/2),5.8,9.1,low+.05,.8,metal,seam)
  const w=wing.frame(0,0,2.65)
  const windows=[-2.25,1.65].map(u=>({u:u*side,w:2,sill:.3,spring:2.85,rise:.7,curve:'tudor'})).sort((a,b)=>a.u-b.u)
  openWall(w,{width:9,height:low,color:warm,openings:windows,bottom:-1.4})
  w.box(0,low+.05,-.1,9.1,.16,.6,pale)
  for(const u of [-.3,3.7])pinnacle(w.frame(side*u,0,-.05),5.7,warm,.7)
  const end=wing.frame(side*4.45,0,-.2,-side*PI/2)
  merlons(end,5.2,low+.1,warm)
  art.level('public',620)
  // Wall lantern on the inner face of each tower.
  t.box(-side*.3,5.55,1.16,.1,.7,.12,iron)
  t.rod(-side*.3,5.75,1.14,-side*.3,5.95,1.5,.06,iron)
  t.part('cup',-side*.3,5.55,1.52,.34,.52,.34,'#ffeec0',0,0,1)
  t.part('spire',-side*.3,5.92,1.52,.46,.28,.46,iron)
 }
}

export function narzan(art,height){
 pumpRoom(art,height(-239,-8)+.75)
 northBlock(art,height(-240.5,-75))
 springPavilion(art,height(-237,54)+.06)
 art.level('public',2300)
 frogCourt(art,height)
}
