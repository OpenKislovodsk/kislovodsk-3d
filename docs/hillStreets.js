// Street-level observations on the slope above the railway, 2025.
// Coordinates and spacings are estimates relative to the project road axes.
function parallel(a,d){
 const out=[]
 for(let i=0;i<a.length;i+=2){
  const j=Math.max(0,i-2),k=Math.min(a.length-2,i+2)
  const dx=a[k]-a[j],dz=a[k+1]-a[j+1],s=d/Math.hypot(dx,dz)
  out.push(a[i]-s*dz,a[i+1]+s*dx)
 }
 return out
}
const upper=[201,-433,221,-446,270,-470,286,-477.6]
const garden=[222,-529.2,274,-530.9]
export function hillBays(){
 const bays=[]
 for(let x=222;x<=274;x+=3)bays.push([x,-534.92-(x-215)*3/94,.032,2])
 // Forecourt on the southeast side of Stopani below the bend.
 for(let x=157;x<=163;x+=2.3)bays.push([x+4,-409+(165-x)*85/83+4,.797,2])
 for(let x=168;x<=179;x+=2.7)bays.push([x+3.15,-409-(x-165)*37/56+4.78,.584,2])
 return bays
}
const north=r=>r[1757][2].slice(34,-2)
export function hillPaths(map){
 const r=map.r.slice(),p=map.p.slice()
 // Avoid generating parallel streams of people in the planted strips.
 for(const id of [878,881,3044,1757]){
  const [w,,a]=r[id]
  r[id]=[w,'',a]
 }
 p.push([2,'',parallel(upper,5)],[2,'',parallel(garden,-10.45)])
 // Preserve both ends where the original paths meet the crosswalks.
 for(const id of [478,1025,2398,2404]){
  const [w,n,a]=p[id],b=a.slice()
  for(let j=2;j<b.length-2;j+=2){
   if(b[j+1]>-440)break
   b[j]+=id===2398||id===2404?-1.35:1.35
  }
  p[id]=[w,n,b]
 }
 // Keep the ordinary sidewalks on the southern continuation.
 const south=r[1757][2].slice(0,36)
 for(const d of [-4.04,4.04])p.push([1.5,'',parallel(south,d)])
 return {...map,r,p}
}
export function paintHill(c,r,real,fine){
 const grey=real?'#656468':'#848689',tile=real?'#bb9279':'#d5ae97'
 c.save()
 c.lineCap='butt';c.lineJoin='round'
 function stroke(a,w,col){
  c.beginPath()
  for(let j=0;j<a.length;j+=2)c.lineTo(a[j],a[j+1])
  c.strokeStyle=col;c.lineWidth=w;c.stroke()
 }
 for(const [x,z,a] of hillBays()){
  c.save();c.translate(x,z);c.rotate(-a)
  c.fillStyle=grey;c.fillRect(-1.66,-3.1,3.32,6.2);c.restore()
 }
 stroke(parallel(garden,-10.45),1.8,tile)
 stroke(parallel(upper,4.62),3.64,tile)
 stroke(parallel(upper,2.89),.18,'#bfb7a4')
 c.setLineDash([3,4])
 stroke(upper,.13,'#e8decc')
 c.setLineDash([])
 const a=north(r)
 a.splice(a.indexOf(-562)-1,2,326.5,-550,329,-562)
 a.splice(a.indexOf(-599)-1,2,336.6,-593,339.3,-605)
 for(const side of [-1,1]){
  // Keep the side streets and their zebras clear.
  const runs=side===1?[[-436,-593],[-605,-635]]:[[-436,-473],[-490,-525],[-550,-635]]
  for(const [start,end] of runs){
   const b=[]
   for(let j=0;j<a.length;j+=2)if(a[j+1]<=start&&a[j+1]>=end)b.push(a[j],a[j+1])
   if(b.length<4)continue
   stroke(parallel(b,side*6.45),3.05,tile)
   stroke(parallel(b,side*3.92),2.13,real?'#64783f':'#819854')
   stroke(parallel(b,side*2.84),.17,'#c6bdb2')
  }
 }
 // Widen the apron to the facade and connect the two west-side paths.
 stroke([301,-433,296,-458],7.35,tile)
 stroke([305,-433,298,-458],5.3,tile)
 stroke([287,-483,294,-489],3.3,tile)
 stroke(a,5.5,real?'#999185':'#b6ac9c')
 if(fine){
  for(let j=0;j+3<a.length;j+=2){
   const dx=a[j+2]-a[j],dz=a[j+3]-a[j+1],l=Math.hypot(dx,dz)
   c.save();c.translate(a[j],a[j+1]);c.rotate(Math.atan2(dz,dx))
   for(let row=0;row<22;row++)for(let i=0;i*.38+.38<l;i++){
    c.fillStyle=['#a69e90','#b8b1a4','#93897b','#b3a898'][(i*row+i+row*3)%4]
    c.fillRect(i*.38+.19*(row%2),row*.25-2.75,.349,.22)
   }
   c.restore()
  }
 }
 c.restore()
}
export function hillSigns(art,h){
 art.level('land',400)
 const blue='#195099',white='#fffaf0',ink='#24282d'
 for(const [x,z,a] of [[286,-481.5,1.12],[310,-425.5,.81],[309,-535,1.53],[341.7,-632,-.22],[349.5,-632,2.92]]){
  const p=art.place(x,h(x,z),z,a)
  p.cyl(0,1.45,0,.075,3.14,'#73777b')
  p.box(0,2.54,.04,.94,.94,.05,'#ddeb38')
  p.box(0,2.54,.08,.73,.73,.042,blue)
  for(let i=0;i<15;i++)p.box(0,2.28+i*.038,.12,.65-.043*i,.04,.03,white)
  p.part('orb',0,2.64,.16,.084,.084,.04,ink)
  p.rod(0,2.58,.16,-.036,2.45,.16,.048,ink)
  for(const s of [-1,1]){
   p.rod(-.03,2.45,.16,.105*s,2.34,.16,.034,ink)
   p.rod(0,2.55,.16,.102*s,2.49,.16,.03,ink)
  }
 }
 const bus=art.place(305.7,h(305.7,-444),-444,-.46)
 bus.cyl(0,1.59,0,.081,3.35,'#757777')
 bus.box(0,2.81,.05,.73,1.04,.054,blue)
 bus.box(0,2.9,.1,.59,.64,.045,white)
 bus.box(0,2.91,.14,.47,.23,.035,ink)
 for(let i=-2;i<=2;i++)bus.box(i*.087,2.95,.17,.062,.09,.025,white)
 for(const s of [-1,1])bus.part('orb',s*.14,2.79,.16,.095,.095,.05,ink)
 for(let i=0;i<5;i++){
  const x=301.5+i*1.39,z=-427.6-i*1.86
  art.place(x,h(x,z),z).part('orb',0,0,0,.56,.55,.56,'#b9a285')
 }
}

// Lenina 6, centre bay facing the stop. Anchor the porch to local grade
// while aligning the upper balconies with the existing four-storey shell.
export function leninSix(art,h,base){
 art.level('public',480)
 const p=art.place(294,h(294,-448),-448,-1.454)
 const cream='#f4e5cb',gold='#c49c60',iron='#382c29',glass='#3b5158'
 const offset=base-h(294,-448)
 p.box(0,offset+5.86,.12,7.5,13.36,.35,'#dbbb83')
 for(const s of [-1,1]){
  p.box(3.52*s,offset+5.86,.36,.33,13.36,.28,cream)
  p.box(.89*s,1.31,.38,1.72,2.61,.14,iron)
  p.box(.89*s,1.45,.48,1.51,2.11,.12,glass)
  p.box(.21*s,1.24,.57,.05,.61,.06,gold)
 }
 for(let j=0;j<3;j++){
  const y=offset+3.23+j*3.12
  p.box(0,y,.89,7.35,.26,1.88,cream)
  p.box(0,y-.09,1.82,7.5,.09,.12,gold)
  for(const s of [-1,1]){
   p.box(.85*s,y+1.25,.4,1.72,2.34,.14,iron)
   p.box(.85*s,y+1.23,.49,1.57,2.13,.085,glass)
   p.box(.85*s,y+1.74,.55,1.58,.075,.07,iron)
   p.box(s*3.43,y+.59,1.67,.27,1.06,.28,cream)
   p.box(s*3.43,y+1.14,1.67,.38,.12,.38,cream)
   p.box(s*3.43,y+1,.93,.06,.07,1.47,iron)
   for(let i=0;i<6;i++)p.box(s*3.43,y+.57,.48+i*.19,.04,.91,.04,iron)
  }
  for(const k of [.23,1.02])p.box(0,y+k,1.65,6.83,.06,.07,iron)
  for(let i=-10;i<=10;i++){
   const x=i*.305
   p.box(x,y+.61,1.65,.038,.83,.043,iron)
   for(const s of [-1,1])p.rod(x,y+.24,1.65,x+s*.15,y+.61,1.65,.028,gold)
  }
  if(j===2)for(let i=-10;i<10;i++){
   const f=i=>y+2.39+.46*Math.cos(i*Math.PI/20)
   p.rod(.176*i,f(i),.51,.176*(i+1),f(i+1),.51,.14,cream)
  }
 }
 p.sign(3,2.6,.59,.54,.34,'6','#ffffff','#215194',true)
 art.level('land')
}
