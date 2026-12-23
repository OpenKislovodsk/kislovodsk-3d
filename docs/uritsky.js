// The lower drive beside the garden. Approximate offsets from 2025 street views.
export function uritsky(art,h,roads){
 const path=roads[881][2]
 const rail='#358993',green='#184b42',chalk='#e7e1d3',gas='#c69a35'
 function pos(x,d){
  let i=0
  while(path[i+2]<x)i+=2
  const slope=(path[i+3]-path[i+1])/(path[i+2]-path[i]),a=Math.atan(slope)
  const z=path[i+1]+slope*(x-path[i])
  return [x-d*Math.sin(a),z+d*Math.cos(a),a]
 }
 function at(x,d){
  const [u,v,a]=pos(x,d)
  return art.place(u,h(u,v),v,a)
 }
 function span(start,end,d,fn){
  const [x,z]=pos(start,d),[u,v]=pos(end,d),y=h(x,z)
  fn(art.place(x,y,z,Math.atan2(v-z,u-x)),Math.hypot(u-x,v-z),h(u,v)-y)
 }
 function light(p,x,y){
  p.cyl(x,y-.29,0,.21,.17,green)
  p.part('cup',x,y,0,.46,.46,.46,'#f7f3dc')
  p.cyl(x,y+.23,0,.53,.058,green)
  p.part('ringRoof',x,y+.31,0,.46,.13,.46,green)
  p.part('orb',x,y+.4,0,.095,.11,.095,green)
 }
 art.level('land',450)
 lowerRetainingWall(art,h,roads[929][2])
 {
  const a=114,b=199,d=-3.8
  const panels=Math.round((b-a)/5)
  for(let i=0;i<=panels;i++){
   const x=a+(b-a)*i/panels,p=at(x,d)
   p.box(0,.82,0,.46,2.07,.46,chalk)
   p.box(0,.94,.235,.24,1.43,.023,'#b9806b')
   p.box(0,1.89,0,.6,.12,.6,chalk)
   if(!(i%2))light(p,0,2.31)
   if(i===panels)continue
   span(x,a+(b-a)*(i+1)/panels,d,(q,l,dy)=>{
    q.box(l/2,.05+dy/2,0,l,.44,.3,'#936958',0,Math.atan2(dy,l))
    for(const y of [.32,1.38,1.57])q.rod(0,y,0,l,y+dy,0,.061,rail)
    for(let k=1;k<23;k++){
     const t=k/23
     q.box(t*l,.98+t*dy,0,.042,1.43,.043,rail)
     if(k%2===0)q.part('spire',t*l,1.74+t*dy,0,.092,.15,.092,rail)
    }
   })
  }
 }
 for(const [a,b,d,t] of [[123,148,4.38,.7],[151,173,4.38,1.18],[177,195,4.38,.84],[284,309,4.75,.99]]){
  const ochre=a===284
  for(let x=a;x<b;x++){
   const p=at(x+.5,d)
   p.box(0,t/2-.15,0,1.02,t+.3,.38,ochre?'#b28c5e':'#94846d')
   p.box(0,t,0,1.02,.084,.47,ochre?'#dfc797':'#a49988')
   for(let i=0;i<3;i++)p.box((i%2-.5)*.41,t*(i+.5)/3,-.191,.78,t*.28,.041,
    ochre?'#c49a63':x%2?'#a6977c':'#837963')
  }
 }
 for(const [a,b,d,y] of [[123,129,3.55,1],[284,309,4.75,1.79]]){
  const n=Math.ceil((b-a)/3.5)
  for(let i=0;i<=n;i++){
   const x=a+i*(b-a)/n
   at(x,d).cyl(0,y/2,0,.065,y+.18,gas)
   if(i<n)span(x,a+(i+1)*(b-a)/n,d,(p,l,dy)=>p.rod(0,y,0,l,y+dy,0,.087,gas))
  }
 }
 for(const x of [221,238,255,272]){
  const p=at(x,-9.32)
  p.cyl(0,1.95,0,.119,4.18,green)
  p.cyl(0,.37,0,.315,.88,green)
  for(const i of [-1,0,1]){
   if(i)p.rod(0,3.28,0,i*.58,3.68,0,.069,green)
   light(p,i*.58,i?4:4.38)
  }
 }
 for(const x of [285,286.53,288.06]){
  const p=at(x,-4.52)
  p.box(0,.62,0,1.27,1,.94,'#606864')
  p.box(0,1.11,0,1.39,.11,1.03,'#495450')
  p.box(0,.72,.47,.76,.62,.07,'#717975')
  for(const s of [-1,1])p.box(.35*s,.091,.21,.13,.21,.17,'#313737')
 }
 // Open leaves keep both traffic lanes clear. Hinge axis follows the alley.
 for(const s of [-1,1]){
  const d=3.8*s,p=at(114,d)
  if(s>0){
   p.box(0,.91,0,.48,2.18,.48,chalk)
   p.box(0,1.97,0,.61,.12,.61,chalk)
   light(p,0,2.39)
  }
  span(110.5,114,d,(leaf,l,dy)=>{
   for(const y of [.18,.45,1.65])leaf.rod(0,y,0,l,y+dy,0,.079,rail)
   for(let i=0;i<=18;i++){
    const t=i/18,y=dy*t
    leaf.box(l*t,y+.99,0,.051,1.71,.048,rail)
    leaf.part('spire',l*t,y+1.91,0,.102,.19,.102,rail)
    if(i%2===1)leaf.box(l*t,y+1.41,0,.16,.16,.055,rail,0,.785)
   }
  })
 }
 // Retaining wall on the uphill side with dressed stone coping.
 for(let i=0;i<15;i++){
  const x=95+i,p=at(x,3.88)
  p.box(0,1,0,1.02,2.52,.43,'#847362')
  p.box(0,2.3,0,1.03,.13,.52,'#ad9e8d')
  for(let j=0;j<6;j++)p.box((j%2)*.25-.125,.18+.36*j,-.222,.96,.332,.056,(j+i)%3?'#9b886e':'#ae9577')
  if(i%4===0)p.box(0,1.08,-.28,.42,2.35,.23,'#b9a380')
  if(i%2===0)p.part('hedge',0,2.39,.32,2.85,1.49,1.43,'#466430')
 }
 // Three flags and the clipped garden beside the villa.
 for(let i=0;i<3;i++){
  const p=at(122+2.65*i,-7.4)
  p.cyl(0,3.6,0,.088,7.32,chalk)
  p.part('orb',0,7.28,0,.17,.17,.17,'#dfa940')
  const colors=[['#f2f3ec','#2756af','#cc382e'],['#e2b735','#f4f2e5','#4784bd'],['#3477b1','#f2e290','#488765']][i]
  for(let j=0;j<3;j++){
   p.box(.49,6.94-j*.36,0,.98,.366,.04,colors[j])
   p.box(1.37,6.89-j*.36,.105,.83,.366,.04,colors[j],.256,-.12)
  }
 }
 for(let x=105;x<137;x+=2){
  const z=-531.6-.13*(x-105)
  if(x>117&&x<132)continue
  const p=art.place(x,h(x,z),z,-.13)
  p.box(0,.52,0,2.04,1.24,1.26,'#476338')
  p.part('hedge',0,1.11,0,2.75,.94,1.55,'#5a763b')
 }
 art.level('trees',550)
 for(let i=0;i<25;i++){
  const x=100+4.34*i
  if(x<138||x>181)continue
  const d=-7.6-1.2*(i%3),p=at(x,d)
  p.cyl(0,2.62,0,.26,5.45,'#674a39')
  if(i%3===2){
   for(let j=0;j<5;j++){
    const s=4.62-j*.64
    p.part('spire',0,4+j*1.36,0,s,3.77,s,j%2?'#28513a':'#345e42')
   }
  }else p.part('stone',0,5.17+i%4,0,5.85,5.54+i%2,5.21,'#527639')
  p.part('hedge',0,.98,1.23,4.22,2.73,2.68,i%2?'#425e31':'#689046')
 }
 for(const x of [128,137,152,172,181,191,281,286,292,299,304]){
  const p=at(x,x<200?5.78:-7.14)
  p.cyl(0,2.8,0,.43,5.98,'#55473c')
  for(const i of [-1,0,1]){
   p.rod(0,3,0,i*1.65,5,i*.61,.21,'#55473c')
   p.part('stone',i*1.81,6.43-Math.abs(i)+x%3,i*.61,4.94,5.1,5.39,i?'#486933':'#648343')
  }
 }
 art.level('land')
}

// Stone panels retain the upper parking verge along the east end of the lower drive.
function lowerRetainingWall(art,h,road){
 const [eastX,eastZ,westX,westZ]=road.slice(-6,-2)
 const angle=Math.atan2(eastZ-westZ,eastX-westX),slope=Math.tan(angle)
 const ivory='#e0d6c2',coping='#e6decf',inset=['#b09a7c','#b6a081','#aa9275','#b39e83']
 function point(x,offset){
  return [x-offset*Math.sin(angle),westZ+(x-westX)*slope+offset*Math.cos(angle)]
 }
 function base(x){
  return h(...point(x,2.75))
 }
 function top(x){
  return 2.16-Math.max(0,x-289)*.143
 }
 function section(a,b){
  const run=(b-a)/Math.cos(angle),x=(a+b)/2,rise=base(b)-base(a)
  const [u,z]=point(x,3.64),y=(base(a)+base(b))/2
  const p=art.place(u,y,z,angle),s=Math.atan2(rise,run),t=top(x)
  p.part('box',0,t/2-.18,0,run+.025,t+.36,.52,'#a58e70',0,s)
  // The panel faces the lower carriageway and uses staggered joints.
  const rows=Math.max(2,Math.round(t/.36)),cols=Math.ceil(run/.82)
  for(let j=0;j<rows;j++){
   const rowHeight=(t-.06)/rows
   for(let k=0;k<cols;k++){
    const left=run*Math.max(0,(k-j%2*.43)/cols)
    const right=k===cols-1?run:run*(k+1-j%2*.43)/cols
    const along=(left+right)/2-run/2
    p.part('box',along,rowHeight*(j+.5)+along*rise/run,-.276,
     right-left-.024,rowHeight-.022,.049,inset[(j+k+Math.floor(a))%inset.length],0,s)
   }
  }
  p.part('box',0,t,0,run+.035,.105,.66,coping,0,s)
 }
 for(const [a,b] of [[219,289],[289,301]]){
  const count=Math.ceil((b-a)/3.8)
  for(let i=0;i<count;i++){
   const x=a+(b-a)*i/count,next=a+(b-a)*(i+1)/count
   section(x,next)
   const [u,z]=point(x,3.64),t=top(x),p=art.place(u,base(x),z,angle)
   p.box(0,t/2-.135,-.025,.19,t+.32,.62,ivory)
   p.box(0,t+.027,0,.25,.12,.69,coping)
  }
 }
 const [x,z]=point(301,3.64),t=top(301)
 art.place(x,base(301),z,angle).box(0,t/2-.14,0,.22,t+.32,.62,ivory)
}

// The street panoramas stop at the gates. Dimensions behind the railings
// are estimated from the visible facades and the existing footprints.
export const villaWalls={1663:'#e6ca90',2775:'#f3f1e9',2291:'#f3f0e8',2292:'#f2dda7',14599:'#efe9e2'}
export const villaRoofs={1663:'#a35e47',2775:'#627671',2291:'#9d523b',2292:'#a96242'}
export function prepareVilla(city){
 city.b[2775].splice(0,3,'public',9.3,2)
 city.b[1663].splice(0,3,'public',5.6,1)
}
export function paintVilla(c,r,real,fine){
 c.save()
 c.setLineDash([])
 c.lineCap='butt'
 c.lineJoin='round'
 function line(a,w,col){
  c.beginPath()
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.strokeStyle=col;c.lineWidth=w;c.stroke()
 }
 const asphalt=real?'#79787a':'#89888a'
 line(r[1081][2],4.6,asphalt)
 line(r[2581][2],4.8,asphalt)
 line([78,-524,115,-525],5.5,'#aba194')
 line([108,-524.8,112,-530,116,-538],3,'#c8bdae')
 line([112,-539,108,-542,105,-545],2.53,'#cfb591')
 line([119,-539.3,124,-543,144,-546],1.65,'#d0bca9')
 line([195,-544.5,195,-555],6.1,'#baaa9a')
 line([186,-550,203,-550],7.8,'#bfae9f')
 if(fine){
  for(let i=0;i<72;i++){
   const x=79+i*.5,z=-524-(x-78)/37
   line([x,z-2.72,x+.085,z+2.72],.035,'#877f78')
  }
  for(let j=-7;j<=7;j++)line([79,-524+j*.35,115,-525+j*.35],.03,'#8e857d')
 }
 c.restore()
}
