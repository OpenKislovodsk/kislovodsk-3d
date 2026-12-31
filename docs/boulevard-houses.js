// Three houses that used to be plain survey boxes: Курортный бульвар 1 and
// the riverside 2А/2К, and the stone house at Горького 11. Colours, floors
// and openings follow street panoramas of 2020-2025; the hidden sides are
// continued in the same rhythm.
const {PI,sin,cos,hypot,atan2,round,max,min}=Math
const glass=['#4b5f69','#3d4d57','#61737b','#465862']

// Rectangular house in a frame whose +z side is the main front.
function floorLevel(height,points,rise=.6){
 const all=points.map(([x,z])=>height(x,z))
 return [max(...all)*rise+min(...all)*(1-rise),min(...all)]
}
// End wall of the house, its +z pointing outwards along the ridge.
function endFrame(f,s,L,D){
 return f.frame(s*L/2,0,-D/2,-s*PI/2)
}
function sash(p,x,y,z,w,h,frame,k=0,bars=2,rail=.24){
 p.box(x,y,z,w,h,.1,glass[(k%4+4)%4],0,0,1)
 for(const s of [-1,1]){
  p.box(x+s*w/2,y,z+.06,.09,h+.09,.12,frame)
  p.box(x,y+s*h/2,z+.06,w+.09,.09,.12,frame)
 }
 for(let i=1;i<bars;i++)p.box(x+w*(i/bars-.5),y,z+.07,.065,h,.09,frame)
 if(rail)p.box(x,y+h*rail,z+.07,w,.06,.09,frame)
}
// White moulded surround with a sill on brackets and a raised keystone.
function surround(p,x,y,z,w,h,col,crown=true){
 for(const s of [-1,1])p.box(x+s*(w/2+.14),y,z,.2,h+.2,.16,col)
 p.box(x,y+h/2+.16,z+.02,w+.62,.2,.22,col)
 p.box(x,y-h/2-.13,z+.05,w+.6,.14,.3,col)
 for(const s of [-1,1])p.box(x+s*w*.36,y-h/2-.28,z+.02,.16,.2,.18,col)
 if(!crown)return
 p.box(x,y+h/2+.34,z+.04,.34,.3,.2,col)
 for(const s of [-1,1])p.part('orb',x+s*.34,y+h/2+.32,z+.05,.36,.22,.14,col)
}
function arch(p,x,y,z,r,w,col,n=9){
 for(let i=0;i<n;i++){
  const a=PI*i/n,b=PI*(i+1)/n
  p.rod(x+r*cos(a),y+r*sin(a),z,x+r*cos(b),y+r*sin(b),z,w,col)
 }
}

// Курортный бульвар 1. Pale plaster, white cornice, brown joinery and the
// café on the ground floor of the boulevard side.
function boulevardOne(art,height){
 const corners=[[-227,-577],[-214.5,-577],[-214.5,-548],[-226.5,-548]]
 // The boulevard side sets the floor; the yard rises behind the house.
 const [base,low]=floorLevel(height,corners,.3)
 // Local +z looks west to the boulevard, +x runs north.
 const p=art.place(-226.6,base,-562.5,PI/2)
 const [vx]=p.world(0,0,1)
 const f=vx< -226.6?p:p.frame(0,0,0,PI)
 const L=29,D=12.2,H=7.7,cream='#ecdcae',white='#f3efe4',brown='#6b4330'
 const drop=base-low+1.2
 f.box(0,H/2,-D/2,L,H,D,cream)
 f.box(0,.36-drop/2,-D/2,L+.24,.72+drop,D+.24,'#8b7d70')
 // Broad white cornice with a dentil course, and the roof above it.
 f.box(0,3.72,-D/2,L+.22,.26,D+.22,white)
 f.box(0,H-.42,-D/2,L+.2,.62,D+.2,white)
 f.box(0,H+.02,-D/2,L+1,.26,D+1,white)
 f.box(0,H+.22,-D/2,L+.8,.16,D+.8,'#cfc5b0')
 f.part('mansard',0,H+1.4,-D/2,L+.7,2.3,D+.7,'#6d4636')
 for(let i=0;i<36;i++)f.box(-L/2+.4+i*(L-.8)/35,H-.2,.2,.24,.2,.34,white)
 for(const s of [-1,1])for(let k=0;k<11;k++){
  const w=k%2?.62:.86
  f.box(s*(L/2-w/2+.05),.95+k*.64,.05,w,.6,.12,white)
 }
 const n=8,step=(L-1.8)/n
 for(let i=0;i<n;i++){
  const x=(i-(n-1)/2)*step
  if(i===n-1)continue
  sash(f,x,5.45,.03,1.35,2.25,brown,i,2)
  surround(f,x,5.45,.1,1.35,2.25,white)
  f.box(x,4.0,.08,1.5,.34,.08,'#d9c68f')
 }
 // Corner balcony with a turned balustrade.
 const x=(n-1)/2*step
 sash(f,x,5.25,.03,1.5,2.75,brown,3,2);surround(f,x,5.25,.1,1.5,2.75,white)
 f.box(x,3.9,.68,2.9,.2,1.45,white)
 for(const s of [-1,1])f.box(x+s*1.1,3.6,.45,.22,.5,.8,white)
 f.box(x,4.86,1.32,2.95,.13,.2,white)
 for(let i=0;i<=9;i++)f.part('cup',x-1.3+i*.29,4.42,1.32,.17,.76,.17,white)
 for(const s of [-1,1]){f.box(x+s*1.42,4.45,1.32,.2,.98,.24,white);f.box(x+s*1.4,4.86,.72,.13,.13,1.2,white)}
 // Café: wide openings, awning, flowering climbers and a small terrace.
 for(let i=0;i<n;i++){
  const u=(i-(n-1)/2)*step
  if(i<2){sash(f,u,2.05,.03,1.35,1.9,brown,i+1,2);surround(f,u,2.05,.1,1.35,1.9,white);continue}
  const door=i===4
  sash(f,u,door?1.75:1.95,.05,2.5,door?2.6:2.3,brown,i+2,door?2:3,.3)
  if(door)for(const s of [-.12,.12])f.box(u+s,1.5,.2,.035,.8,.05,'#d3b36c')
  f.box(u,3.5,.3,2.9,.1,.7,'#8a2f2f',0,0,0,.42)
 }
 f.box(step*1.5,3.62,.2,11.4,.74,.16,'#2f2320')
 f.sign(step*1.5,3.62,.3,11,.62,'BAKLAVA TATLI · ВОСТОЧНЫЕ СЛАДОСТИ','#f2d79b','#2f2320',true)
 // Paved terrace over the slope, with a stair down to the path.
 const [tx,ty,tz]=f.world(3,0,4.3),fall=max(.5,ty-height(tx,tz)+.7)
 f.box(3,.5-fall/2,2.2,20.4,fall,4.2,'#a3927f');f.box(3,.52,2.2,20.6,.1,4.4,'#cdbfa8')
 const flight=min(16,Math.ceil((fall-.5)/.17))
 for(let j=0;j<flight;j++)f.box(step/2,.34-j*.17-.4,4.45+j*.3,3.4,.98,.32,'#b9aa94')
 for(const [a,b] of [[-7.1,step/2-1.8],[step/2+1.8,13.1]]){
  for(const y of [1,1.42])f.box((a+b)/2,y,4.2,b-a,.06,.06,'#36302c')
  for(let i=0;i<=round((b-a)/.55);i++)f.box(a+(b-a)*i/round((b-a)/.55),1,4.2,.04,.9,.04,'#36302c')
 }
 for(const [u,s] of [[-step*.98,1],[step*2.02,-1],[step*3.05,1]])for(let j=0;j<11;j++){
  const y=.9+j*.42
  f.part('orb',u+s*.16*sin(j*1.9),y,.22,.62,.5,.36,j%3?'#58743a':'#6d8745')
  if(j>2)for(const q of [-1,1])f.part('orb',u+q*.19+.1*sin(j),y+.08,.42,.17,.15,.14,'#c23349')
 }
 for(const u of [step*2,step*3]){
  const q=f.frame(u,.56,2.7)
  q.cyl(0,.75,0,.7,.05,'#75543c');q.cyl(0,.36,0,.07,.74,'#36302c')
  for(const s of [-1,1]){q.box(s*.78,.46,0,.46,.07,.46,'#75543c');q.box(s*1,.8,0,.05,.68,.44,'#75543c');q.cyl(s*.78,.22,0,.07,.44,'#36302c')}
 }
 // The two ends and the yard side.
 for(const s of [-1,1]){
  const face=endFrame(f,s,L,D)
  for(const u of [-3.1,3.1]){
   sash(face,u,5.45,.03,1.3,2.2,brown,u>0?1:2);surround(face,u,5.45,.1,1.3,2.2,white)
   if(s>0)continue
   sash(face,u,2.05,.03,1.3,1.9,brown,2);surround(face,u,2.05,.1,1.3,1.9,white,false)
  }
 }
 const back=f.frame(0,0,-D,PI)
 for(let i=0;i<7;i++)for(const y of [2.05,5.45]){
  const u=(i-3)*3.9
  sash(back,u,y,.03,1.3,1.9,'#ede8dc',i,2)
  back.box(u,y-1.08,.12,1.6,.12,.26,white)
 }
 for(const u of [-L/2+.5,L/2-.5])back.cyl(u,H/2,.16,.13,H,'#7b5a48')
}

// Курортный бульвар 2А (2К on newer maps), the long house by the river.
function riverHouse(art,height){
 const corners=[[-318,-541],[-305,-537],[-316,-501],[-329,-505]]
 const [base,low]=floorLevel(height,corners)
 const dx=-316+305.5,dz=-501+536.5,L=hypot(dx,dz)
 const a=atan2(dz,dx)
 // The long eastern side faces the yard of the boulevard hotels.
 let f=art.place((-305.5-316)/2,base,(-536.5-501)/2,a)
 if(f.world(0,0,1)[0]<(-305.5-316)/2)f=f.frame(0,0,0,PI)
 const D=13.4,H=8.9,ochre='#dcae6b',white='#f2ece0',brown='#5a3527',granite='#4a3b38'
 const drop=base-low+1.2,foot=1.15
 f.box(0,H/2,-D/2,L,H,D,ochre)
 f.box(0,foot/2-drop/2,-D/2,L+.26,foot+drop,D+.26,granite)
 f.box(0,foot+.06,-D/2,L+.4,.14,D+.4,'#82726a')
 for(const [y,h,g] of [[H-1.02,.2,.3],[H-.5,.5,.2],[H-.06,.3,1.1],[H+.16,.16,1.3]])f.box(0,y,-D/2,L+g,h,D+g,white)
 f.part('mansard',0,H+.95,-D/2,L+.5,1.4,D+.5,'#a79f8d')
 // Fluted pilasters with capitals between two-storey windows.
 const pilaster=(q,x)=>{
  q.box(x,H*.54,.14,.86,H-2.5,.3,white)
  for(let i=-2;i<=2;i++)q.box(x+i*.15,H*.54,.3,.05,H-3,.05,'#d6cdbd')
  q.box(x,foot+.4,.18,1.05,.56,.44,white)
  q.box(x,H-1.28,.2,1.08,.3,.46,white);q.box(x,H-1.52,.18,.96,.16,.38,white)
 }
 const curtain=(q,x,w,k,open)=>{
  const y0=foot+.2,y1=H-1.35,mid=y0+(y1-y0)*.47
  q.box(x,(y0+y1)/2,.05,w,y1-y0,.12,glass[k%4],0,0,1)
  for(let i=0;i<=3;i++)q.box(x+w*(i/3-.5),(y0+y1)/2,.15,.09,y1-y0,.12,brown)
  for(const y of [y0,y0+1.1,mid-.38,mid+.38,mid+1.6,y1])q.box(x,y,.15,w,.085,.12,brown)
  // Diagonal lattice in the band between the storeys.
  for(let i=0;i<4;i++){
   const u=x+w*(i/4-.5),v=u+w/4
   q.rod(u,mid-.36,.24,v,mid+.36,.24,.035,brown);q.rod(u,mid+.36,.24,v,mid-.36,.24,.035,brown)
  }
  if(open)q.box(x+w/3,mid+1.05,.4,w/3-.12,1.05,.05,'#7d98a3',0,0,0,-.42)
 }
 const n=8,step=(L-7.2)/n
 for(let i=0;i<=n;i++)pilaster(f,-L/2+.75+i*step)
 for(let i=0;i<n;i++)curtain(f,-L/2+.75+(i+.5)*step,step-1.35,i,i%3===1)
 for(let i=0;i<46;i++)f.box(-L/2+.4+i*(L-.8)/45,H-.34,.36,.26,.36,.5,white)
 // Barrel gable over the middle of the front.
 const g=f.frame(-L/2+.75+4*step,0,0),r=2.3
 g.box(0,H+.5,.05,2*r+.5,1.1,.7,ochre)
 g.part('cyl',0,H+.9,-2.4,2*r+.2,5.4,2*r+.2,'#6b4638',0,0,0,PI/2)
 g.part('cyl',0,H+.95,.33,2*r-.35,.12,2*r-.35,glass[1],0,0,1,PI/2)
 arch(g,0,H+.95,.36,r-.08,.4,white,12)
 for(let i=1;i<6;i++){const t=PI*i/6;g.rod(0,H+.95,.42,(r-.3)*cos(t),H+.95+(r-.3)*sin(t),.42,.07,brown)}
 g.box(0,H+.95,.45,2*r-.3,.12,.1,brown)
 // Open café corner at one end, under the upper storey.
 const c=f.frame(L/2-3.3,0,0)
 c.box(0,3.1,.08,6.1,3.9,.2,'#3a3230')
 for(const x of [-1.9,.1])sash(c,x,3,.2,1.7,3.3,brown,x>0?1:2,2,.2)
 c.box(2.1,2.75,.24,1.3,2.8,.1,'#e8e2d4');c.box(2.1,2.8,.3,1,2.4,.06,glass[0])
 sash(c,0,6.75,.05,5,1.9,brown,2,4)
 c.box(0,5.2,.42,6.2,1,.24,'#efe3c6')
 c.sign(0,5.2,.56,5.9,.86,'CAFE · ДОНЕР КАФЕ','#8f2430','#efe3c6',true)
 for(let j=0;j<7;j++)c.box(0,foot-.1-j*.24,.75+j*.36,5.7,.26,.38,j%2?'#777f87':'#868e95')
 for(const s of [-1,1]){
  c.rod(s*2.95,foot+1,.35,s*2.95,foot-.7,3.2,.07,brown)
  for(let j=0;j<6;j++)c.box(s*2.95,foot+.42-j*.3,.45+j*.5,.05,1.05,.05,brown)
  c.box(s*3.35,.9,.9,.72,1.1,.72,'#a9a59b');c.part('orb',s*3.35,1.75,.9,.85,.8,.85,'#5f8a3a')
 }
 // Flower bed along the plinth.
 f.box(-3.6,-.1,.85,L-8.6,.42,.9,'#a08c6c')
 for(let i=0;i<20;i++)f.part('orb',-L/2+1.1+i*(L-9)/19,.22,.85,.8,.52,.7,i%4?'#587c37':'#6f9145')
 // River side, both ends.
 const back=f.frame(0,0,-D,PI)
 for(let i=0;i<=9;i++)pilaster(back,-L/2+.6+i*(L-1.2)/9)
 for(let i=0;i<9;i++){
  const x=-L/2+.6+(i+.5)*(L-1.2)/9
  for(const y of [2.7,6.05])sash(back,x,y,.05,1.9,2.1,brown,i+(y>3?1:0),3)
  back.box(x,1.5,.12,2.2,.12,.26,white)
 }
 for(const s of [-1,1]){
  const side=endFrame(f,s,L,D)
  for(let i=0;i<4;i++)pilaster(side,-D/2+.6+i*(D-1.2)/3)
  for(let i=0;i<3;i++)curtain(side,-D/2+.6+(i+.5)*(D-1.2)/3,2.7,i+1,i===1)
 }
}

export function boulevardHouses(art,height){
 art.level('public',1450)
 art.identify('Курортный бульвар 1')
 boulevardOne(art,height)
 art.identify('Курортный бульвар 2А')
 riverHouse(art,height)
 art.identify(null)
}

// Горького 11: dressed over the surveyed outline. Rough brown tuff, light
// quoins, roller shutters in the arches and round dormers in the red roof.
export function gorkyEleven(art,row,base,top,ground){
 const ring=row[5],h=top-base,step=h/3,faces=new Set()
 const tones=['#8f6f5a','#a3836b','#7d604e','#96786a','#b09078','#86695a'],pale='#d9c9b0',roof='#7c2c2a',white='#efece4'
 let area=0,seed=11
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 for(let i=0;i<ring.length-2;i+=2)area+=ring[i]*ring[i+3]-ring[i+1]*ring[i+2]
 art.level('public',1450)
 art.identify(row[4])
 for(let i=0;i<ring.length-2;i+=2){
  const [x,z,u,v]=ring.slice(i,i+4),L=hypot(u-x,v-z)
  if(L<.1)continue
  faces.add(i/2)
  const p=art.place((x+u)/2,base,(z+v)/2,atan2(v-z,u-x)+(area>0?PI:0))
  // Individual blocks stand proud of the wall in uneven courses.
  const courses=round(h/.52)
  for(let r=1;r<courses;r++)for(let s=-L/2+.5+random()*.8;s<L/2-.5;s+=.9+random()*1.5){
   if(random()<.5)continue
   p.box(s,r*h/courses,.02,.62+random()*.5,h/courses-.07,.07+random()*.07,tones[random()*6|0])
  }
  for(const s of [-1,1])for(let r=0;r<courses;r++){
   const w=r%2?.42:.66
   if(L>2)p.box(s*(L/2-w/2+.03),(r+.5)*h/courses,.05,w,h/courses-.05,.18,pale)
  }
  p.box(0,.2,.06,L+.12,1.3,.22,'#6f625a')
  p.box(0,step+.05,.08,L+.1,.24,.24,pale)
  p.box(0,h-.34,.1,L+.2,.34,.3,pale);p.box(0,h-.04,.22,L+.5,.24,.62,pale);p.box(0,h+.12,.36,L+.8,.1,.3,roof)
  if(L>5)for(let k=0;k<L/.62;k++)p.box(-L/2+.31+k*.62,h-.2,.24,.2,.16,.36,pale)
  if(L<3.4)continue
  const bays=max(1,round(L/3.3)),pitch=L/bays,main=i===2||i===12
  for(let c=0;c<bays;c++){
   const s=(c+.5)*pitch-L/2,shop=i===2&&c===2
   for(const k of [1,2]){
    const y=(k+.5)*step,w=min(1.45,pitch-1)
    sash(p,s,y,.09,w,step*.58,white,c+k,2)
    for(const t of [-1,1])p.box(s+t*(w/2+.16),y,.1,.24,step*.62,.2,pale)
    p.box(s,y+step*.29+.18,.13,w+.74,.28,.26,pale)
    p.box(s,y-step*.29-.12,.18,w+.6,.14,.36,pale)
   }
   const w=min(2.1,pitch-.8),low=step*.5
   if(shop){
    // Shop door below a dark semicircular awning.
    p.box(s,1.35,.14,2.2,2.7,.14,'#32302f');sash(p,s,1.35,.2,1.7,2.4,'#4d3a33',2,2,.3)
    for(let j=0;j<9;j++){
     const a=PI*j/9,b=PI*(j+1)/9
     p.rod(s+1.75*cos(a),2.75+.95*sin(a),.75,s+1.75*cos(b),2.75+.95*sin(b),.75,.12,'#3b2326')
     p.box(s+1.7*cos((a+b)/2),2.75+.9*sin((a+b)/2),.42,.68,.07,.75,'#532a2e',0,(a+b)/2+PI/2)
    }
    p.box(s,step+.52,.34,4.4,.78,.16,'#efe9da')
    p.sign(s,step+.52,.44,4.2,.66,'ПРОДУКТЫ','#8d2328','#efe9da',true)
    for(let j=0;j<4;j++){
     const [gx,by,gz]=p.world(s,0,.6+j*.34)
     if(ground&&by-j*.2<ground(gx,gz)-.05)break
     p.box(s,.12-j*.2,.5+j*.34,2.8,.24,.36,'#a59a8b')
    }
    continue
   }
   // Segmental arch; most openings are closed by light roller shutters.
   p.box(s,low-.05,.1,w,step*.6,.14,main&&c%3!==1?'#d5d3cb':glass[c%4],0,0,main&&c%3!==1?0:1)
   if(main&&c%3!==1)for(let j=0;j<9;j++)p.box(s,low-.05-step*.27+j*step*.066,.18,w-.08,.03,.03,'#aaa79e')
   else for(const t of [-1,0,1])p.box(s+t*w/2,low-.05,.18,.08,step*.6,.08,white)
   const r=w/2+.12,rise=.42
   for(let j=0;j<8;j++){
    const at=t=>[s-r+2*r*t,low+step*.27+rise*4*t*(1-t)]
    const [a,b]=at(j/8),[c1,d]=at((j+1)/8)
    p.rod(a,b,.16,c1,d,.16,.3,j===3||j===4?'#efe3cd':pale)
   }
   for(const t of [-1,1])p.box(s+t*r,low-.12,.14,.24,step*.56,.24,pale)
   p.box(s,low-step*.36,.18,w+.6,.14,.32,pale)
  }
  if(L>8){
   for(let c=0;c<Math.floor(L/5);c++){
    // Round-headed dormer near the eaves.
    const s=(c+.5)*L/Math.floor(L/5)-L/2,d=p.frame(s,h+.95,-1.5)
    d.box(0,-.2,.1,1.5,1.1,1.9,roof);d.part('cyl',0,.34,.1,1.5,1.9,1.5,roof,0,0,0,PI/2)
    d.part('cyl',0,.3,1.1,1.08,.1,1.08,glass[1],0,0,1,PI/2)
    arch(d,0,.3,1.14,.6,.14,white,8);arch(d,0,.3,1.14,-.6,.14,white,8)
    d.box(0,.3,1.18,1.05,.06,.06,white);d.box(0,.3,1.18,.06,1.05,.06,white)
   }
   for(const s of [-1,1])p.cyl(s*(L/2-.95),h/2,.24,.14,h,roof)
  }
 }
 art.identify(null)
 return faces
}
