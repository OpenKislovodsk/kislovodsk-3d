// Northern Volodarskogo. Street fronts interpreted from 2025 views.
// Retain a high downhill basement on the steep northern side.
const cream='#f1e5cf',ochre='#c99e60',brick='#a95136',iron='#403d39',glass='#475963',stone='#a28e78'
function sash(p,x,y,z,w,h,trim=cream){
 p.box(x,y,z,w+.28,h+.27,.21,trim)
 p.box(x,y,z+.11,w,h,.091,glass,0,0,1)
 p.box(x,y,z+.166,.063,h,.045,trim)
 p.box(x,y+h*.21,z+.166,w,.062,.045,trim)
 p.box(x,y-h/2-.12,z+.09,w+.44,.12,.32,trim)
}
function oldHouse(art,h){
 // 1704, Volodarskogo 4
 const p=art.place(419,h(419,44.5),39,-.095),w=52.9,d=11.1
 art.identify('улица Володарского 4')
 art.level('public',1200)
 p.box(0,-1.99,0,w,6.96,d,stone)
 p.box(0,3.73,0,w,4.51,d,brick)
 for(const y of [1.47,2.11,3.02,3.96,4.85,5.56])p.box(0,y,0,w+.1,.245,d+.1,ochre)
 for(const [y,r,c] of [[1.4,.25,ochre],[5.69,.28,ochre],[5.95,.44,brick],[6.18,.59,ochre],[6.36,.68,'#5e5549']]){
  p.box(0,y,0,w+r,.18,d+r,c)
 }
 for(const s of [-1,1]){
  p.box(0,7.05,2.94*s,w+.71,.19,6.08,'#635953',0,0,0,s*.242)
  const g=p.frame(26.45*s,0,0,-s*Math.PI/2)
  for(let i=0;i<7;i++)g.box(0,6.53+i*.19,0,11.2-i*1.62,.2,.16,brick)
  for(const x of [-3.6,0,3.6])sash(g,x,3.63,.13,1.61,2.55,ochre)
 }
 for(const a of [0,Math.PI]){
  const f=p.frame(0,0,0,a)
  for(let j=-6;j<=6;j++){
   const x=j*3.96
   sash(f,x,3.58,5.67,1.84,2.69,ochre)
   f.box(x,5.16,5.79,2.42,.19,.31,brick)
   f.box(x,5.31,5.82,2.71,.13,.34,ochre)
   f.box(x,.54,5.65,1.42,.65,.21,'#574d40')
   if(a)f.box(x,-1.15,5.65,1.42,1.4,.21,glass)
  }
  for(const x of [-25.98,-17.81,-5.92,5.92,17.81,25.98]){
   f.box(x,3.63,5.62,.79,4.24,.42,brick)
   for(let i=0;i<6;i++)f.box(x,1.84+i*.69,5.82,.83,.17,.19,ochre)
   f.box(x,5.67,5.81,1.22,.25,.61,ochre)
   f.box(x,6.27,5.63,1.04,.86,.89,brick)
   f.box(x,6.79,5.63,1.29,.19,1.04,ochre)
   f.cyl(x,6.98,5.63,.44,.29,brick)
   f.part('orb',x,7.34,5.63,.72,.68,.72,brick)
   f.part('spire',x,7.77,5.63,.28,.44,.28,iron)
  }
 }
 art.identify(null)
}
function hotel(art,h){
 // 3238, the balcony frontage facing north.
 art.identify('улица Володарского 1Б')
 art.level('hotel',1300)
 const p=art.place(431.72,h(418,64),71.2,Math.PI-.033)
 p.box(0,5.83,0,36.1,13.49,14.78,'#decdb7')
 p.box(0,.11,0,36.22,1.71,14.9,'#9d8373')
 for(const y of [3.43,6.5,9.58,12.59])p.box(0,y,0,36.36,.2,15.06,cream)
 p.box(0,12.8,0,36.68,.22,15.41,'#85695b')
 for(const s of [-1,1]){
  p.box(0,13.7,s*3.87,36.8,.24,7.95,'#845548',0,0,0,s*.22)
  const g=p.frame(18.05*s,0,0,-s*Math.PI/2)
  for(let i=0;i<8;i++)g.box(0,12.95+i*.21,0,14.96-1.86*i,.23,.17,'#decdb7')
  for(let j=0;j<4;j++)for(const x of [-4.85,0,4.85])sash(g,x,2.01+3.04*j,.04,1.73,1.86)
 }
 for(const a of [0,Math.PI]){
  const f=p.frame(0,0,0,a)
  for(let i=0;i<9;i++){
   const x=(i-4)*3.93
   for(let j=0;j<4;j++){
    if(!j&&!a&&i===7)continue
    const balcony=!a&&j>0&&i%2
    sash(f,x,2.07+3.04*j-(balcony?.19:0),7.46,2.12,balcony?2.33:1.85)
    if(!balcony)continue
    const y=.46+3.04*j
    f.box(x,y,7.93,3.09,.17,1.19,cream)
    for(const u of [.19,1.03])f.box(x,y+u,8.46,2.93,.057,.067,iron)
    for(let k=-7;k<=7;k++){
     const v=x+k*.202
     f.box(v,y+.56,8.46,.04,.98,.049,iron)
     if(k%2)for(const s of [-1,1])f.rod(v,y+.19,8.46,v+.198*s,y+.66,8.46,.03,iron)
    }
    for(const s of [-1,1]){
     f.box(x+s*1.414,y+1.03,7.98,.064,.062,1,iron)
     for(let k=0;k<4;k++)f.box(x+s*1.414,y+.55,7.63+.2*k,.042,.98,.05,iron)
    }
   }
  }
 }
 const q=p.frame(11.79,0,7.48)
 q.box(0,1.53,.03,2.83,2.92,.19,cream)
 for(const s of [-1,1]){
  q.box(.64*s,1.51,.16,1.2,2.61,.13,glass)
  q.cyl(s*1.91,1.44,2.17,.21,3.35,cream)
 }
 q.box(0,3.16,1.27,4.43,.33,2.84,cream)
 q.box(0,3.38,1.27,4.64,.13,2.93,'#6c5644')
 for(let j=0;j<4;j++)q.box(0,.05-.16*j,1.14+.27*j,4.16,.36,2.38+.47*j,stone)
 art.identify(null)
}
function cafe(art,h){
 // 3837, attached to the western end of the hotel.
 const p=art.place(403.5,h(402,73),76,Math.PI-.814),wood='#694331'
 art.level('public',800)
 p.box(0,1.33,0,20.58,5.88,6.1,wood)
 for(let j=-3;j<=3;j++){
  const x=j*2.83
  p.box(x,1.88,3.06,2.55,2.36,.14,'#352d29')
  for(const s of [-1,1])p.box(x+.595*s,1.88,3.14,1.1,2.15,.06,'#394851')
  p.box(x,1.97,3.22,2.56,.08,.12,wood)
 }
 p.box(0,4.07,3.21,20.95,1.42,.68,wood)
 p.box(0,4.85,.32,21.19,.23,7.44,'#53423c')
 p.sign(0,4.06,3.59,5.14,.98,'КАФЕ','#efd3aa','#543629')
 for(const x of [-6,-1,4,8]){
  const [u,,v]=p.world(x,0,4.63),g=art.place(u,h(u,v),v,-.814)
  g.box(0,.06,0,2.79,.31,.91,'#d8d2c8')
  for(let i=-1;i<=1;i++)g.part('stone',i*.83,.53,0,.83,.72,.82,i?'#63803e':'#3c6534')
 }
}
function villa(art,h){
 art.level('public',1000)
 const p=art.place(468.4,h(468,41),33.42,-.08)
 p.box(0,2.82,0,23.78,12.55,14.8,'#e2d5be')
 for(const y of [.76,4.55,8.96])p.box(0,y,0,24.2,.25,15.29,cream)
 p.box(0,9.29,0,24.45,.25,15.7,'#564a43')
 for(const a of [0,Math.PI]){
  const f=p.frame(0,0,0,a)
  for(let j=-3;j<=3;j++)for(let i=0;i<2;i++)sash(f,j*3.25,2.72+i*4.05,7.5,1.84,2.32,'#714e39')
  f.box(0,10.43,3.93,24.67,.25,8.32,'#574e48',0,0,0,.29)
  const end=p.frame(a?11.89:-11.89,0,0,a+Math.PI/2)
  for(let k=0;k<9;k++)end.box(0,9.55+k*.26,0,14.8-k*1.64,.28,.17,'#d5c3a5')
  for(const x of [-4.72,0,4.72])for(const y of [2.64,6.78])sash(end,x,y,.04,1.98,2.43)
 }
 p.box(0,2.65,7.9,5.23,6.03,1.54,'#dccab1')
 sash(p,0,2.23,8.75,3.79,3.42,'#644c3e')
 sash(p,0,5.59,8.75,3.78,2.63,'#644c3e')
 for(const s of [-1,1])p.box(s*1.55,6.85,7.94,4.12,.24,2.41,'#544341',0,-s*.6)
}
export function volNorth(art,h,roads){
 const a=roads[156][2]
 function edge(x,d){
  let i=0
  while(i+4<a.length&&a[i+2]>x)i+=2
  const slope=(a[i+3]-a[i+1])/(a[i+2]-a[i]),t=Math.atan(slope)
  return [x+d*Math.sin(t),a[i+1]+(x-a[i])*slope-d*Math.cos(t)]
 }
 oldHouse(art,h);hotel(art,h);cafe(art,h);villa(art,h)
 art.level('land',510)
 for(const [start,n,d,silver] of [[495,14,6.55,true],[350,19,6.45,false]]){
  const c=silver?'#899099':'#343933'
  for(let j=0;j<n;j++){
   const [x,z]=edge(start+j*3,d),[u,v]=edge(start+(j+1)*3,d)
   const y=h(x,z),dy=h(u,v)-y,l=Math.hypot(u-x,v-z)
   const f=art.place(x,y,z,Math.atan2(v-z,u-x))
   f.box(l/2,dy/2,0,l,.58,.27,stone)
   f.box(0,.86,0,silver?.33:.14,2.25,silver?.34:.14,silver?'#d9bf86':c)
   for(const k of [.35,1.62])f.rod(0,k,0,l,k+dy,0,.065,c)
   for(let k=0;k<10;k++)f.box(l*k/10,1+dy*k/10,0,.046,1.61,.054,c)
   if(silver)for(const s of [-1,1])f.rod(l/2,.47+dy/2,0,l/2+s*.74,1.56+dy/2,0,.045,c)
  }
 }
 art.level('trees',630)
 for(const x of [350,356,361,367,373,379,384,390,396,401,405,499,506,514,522,538]){
  const pine=x>480,[u,v]=edge(x,pine?9.36:5.17),p=art.place(u,h(u,v),v)
  p.cyl(0,2.9,0,.39,6.22,'#534739')
  if(pine){
   for(let i=0;i<6;i++)p.part('spire',0,4.46+i*1.51,0,6.4-i*.88,5.3,6.4-i*.88,'#33533a')
  }else{
   for(const s of [-1,1]){
    p.rod(0,3.19,0,s*1.84,6.35,s*.59,.255,'#5d4536')
    p.part('hedge',s*1.72,7.47,s*.54,5.24,6.9,5.11,s<0?'#41612f':'#496b32')
   }
   p.part('hedge',0,10.29,0,6.25,5.92,6.64,'#567734')
  }
 }
 art.level('land')
}
