// The two road links share one continuous pavement across the Podkumok.
export function podkumokRails(art,b,point){
 const angle=Math.atan2(b.dz,b.dx),steel='#959799',sand='#c6ae83',white='#eeeae1'
 for(const side of [-1,1]){
  const w=side*(b.width/2-.12)
  art.level('land',860)
  for(let s=-b.half;s<b.half;s+=2){
   const q=point(b,s,w,.12),dy=point(b,s+2,w)[1]+.12-q[1]
   const p=art.place(...q,angle)
   p.rod(0,1.11,0,2,1.11+dy,0,.092,sand)
   p.rod(0,.09,0,2,.09+dy,0,.065,sand)
   for(let i=0;i<8;i++)p.box(i/4,.6+dy*i/8,0,.042,1.02,.052,sand)
   const v=8.18*side,r=point(b,s,v),h=point(b,s+2,v)[1]-r[1]
   const a=art.place(...r,angle)
   a.rod(0,.1,0,2,.1+h,0,.2,s%4?white:'#343638')
   a.box(0,.54,0,.12,.94,.14,steel)
   for(const y of [.5,.99])a.rod(0,y,-.095*side,2,y+h,-.095*side,y>.9?.093:.19,steel)
   a.box(0,.8,-.078*side,.074,.105,.07,'#bc4133')
  }
  for(const s of [-b.half,b.half])art.place(...point(b,s,w),angle).box(0,.66,0,.53,1.38,.35,sand)
  for(const s of [-42,-14,14,42]){
   const p=art.place(...point(b,s,side*10.91,.12),angle)
   p.cyl(0,5,0,.18,10,white)
   p.rod(0,9,0,0,9.45,-side*1.72,.09,steel)
   p.box(0,9.45,-side*1.76,.34,.14,.85,white,0,0,.88)
   p.rod(0,10,0,0,10.85,side*.38,.065,steel)
   p.box(0,10.85,side*.38,.26,.1,.5,white,0,0,.72)
   for(const i of [-1,1]){
    p.part('cup',i*.42,4,0,.87,.38,.87,'#484e43')
    p.part('hedge',i*.42,4.26,0,1,.44,1,'#587437')
    for(let j=0;j<5;j++)p.part('orb',i*.42+.38*Math.cos(1.26*j),4.37,.38*Math.sin(1.26*j),.15,.14,.15,white)
   }
   for(let j=0;j<24;j++){
    const t=j*Math.PI/6,u=t+Math.PI/6
    p.rod(.43*Math.cos(t),4.44+j*.082,.43*Math.sin(t),.43*Math.cos(u),4.522+j*.082,.43*Math.sin(u),.032,sand)
   }
  }
 }
}

const axis=[[4417,684.1],[4431,689],[4464,698.3],[4480,703.8],[4500,709],[4529,716],[4598,730.5],[4759,760.35],[4827,773]]
export const entrySurface=[15.95,"",axis.flatMap(([n,x])=>[x,-n])]
function edge(n,w){
 const j=axis.findIndex(([v])=>v>=n),[v,x]=axis[j],[u,y]=axis[j-1]
 const t=Math.atan2(u-v,x-y)
 return [x+(n-v)*(x-y)/(v-u)-w*Math.sin(t),-n+w*Math.cos(t),t]
}
export function paintEntry(c,asphalt='#64666a'){
 c.save()
 c.lineCap='butt'
 for(const w of [0,-.19,.19,-4.5,4.5]){
  c.strokeStyle=w?'#f8f6eb':asphalt
  c.lineWidth=w?.17:15.95
  c.setLineDash(Math.abs(w)>1?[3,6]:[])
  c.beginPath()
  for(const [n] of axis)c.lineTo(...edge(Math.max(n,4417.01),w).slice(0,2))
  c.stroke()
 }
 for(const side of [-1,1])for(let n=4420;n<4826;n+=2){
  if(side<0&&(n>=4472&&n<=4480||n>=4518&&n<=4548||n>=4748&&n<=4772))continue
  const [x,z,t]=edge(n,8*side)
  c.save();c.translate(x,z);c.rotate(t)
  c.fillStyle=n%4?'#353839':'#f6f5ee'
  c.fillRect(-1.07,-.15,2.14,.3);c.restore()
 }
 c.restore()
}
export function entry(art,height){
 art.level('land',820)
 function site(n,w,yaw=0){
  const [x,z,t]=edge(n,w)
  return art.place(x,height(x,z),z,t+yaw)
 }
 const white='#f8f6ee',steel='#969898'
 for(const [n,w,yaw] of [[4622,11,Math.PI/2],[4740,-11,-Math.PI/2]]){
  const p=site(n,w,yaw)
  for(const i of [-1,1])p.cyl(i*.9,1.2,0,.07,2.74,steel)
  p.box(0,2.43,0,2.72,.54,.08,'#343a3e')
  p.sign(0,2.43,.045,2.64,.47,'р. ПОДКУМОК','#262829',white)
 }
 for(const [n,w] of [[4746,-9],[4746,9]]){
  const p=site(n,w,-Math.PI/2)
  p.cyl(0,1.32,0,.07,2.97,steel)
  for(const [r,z,col] of [[.81,0,'#bc3029'],[.66,.032,white]])
   p.part('orb',0,2.91,z,r,r,.09,col)
  p.sign(0,2.91,.081,.5,.42,'40','#21232a',white)
 }
 const board=site(4743,-10,-Math.PI/2)
 board.cyl(0,1.2,0,.08,2.7,steel)
 board.sign(0,2.52,.045,1.88,.87,'↓ ↓ ↑ ↑',white,'#215594')
 for(const side of [-1,1]){
  for(let n=4782;n<=4820;n+=2){
   const p=site(n,side*9.68)
   p.box(0,.1,0,2.04,.088,.09,white)
   p.box(0,1.14,0,2.04,.09,.09,white)
   for(let i=-4;i<4;i++)p.box(i*.25,.55,0,.04,1.21,.05,white)
   if((n-4782)%38)continue
   p.cyl(0,1.82,0,.13,3.76,steel)
   for(const i of [-1,0,1]){
    p.rod(0,3.12,0,i*.53,3.68,0,.071,steel)
    p.part('orb',i*.53,3.91,0,.46,.46,.46,white,0,0,.83)
   }
  }
 }
 art.level('trees',900)
 for(const s of [-1,1])for(let i=0;i<13;i++){
  const n=4624+i*7
  const p=site(n,s*(16+2*Math.sin(i)+i%3*3))
  p.cyl(0,2,0,.32,4.4,'#725543')
  for(let k=-1;k<=1;k++)p.part('hedge',k*1.85,5+Math.cos(i)-Math.abs(k),k*.84,5,6,5,['#527539','#68853b','#446c39'][(k+i+1)%3])
 }
}
