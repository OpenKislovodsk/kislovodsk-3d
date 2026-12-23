// Same axes as the forecourt at City Hall. Distances measured along Pobedy
// from its driveway (u) and towards the west pavement (v).
const angle=Math.atan2(-99,25),c=Math.cos(angle),s=Math.sin(angle)
function xy(u,v){return [-114+c*u+s*v,-1387+s*u-c*v]}
export function shopBays(){
 return [57.9,61.7,65.5,69.3,77.5,81.3,85.1,88.9].map(u=>[...xy(u,9.78),-angle+Math.PI+.54,0])
}
export function shopWalk(map){
 // Route the existing pavement behind the noses of the angled cars.
 for(const [,,p] of map.p){
  if(p.length!==8||p[4]!==-114||p[5]!==-1438||p[6]!==-100||p[7]!==-1485)continue
  p.splice(6,0,...xy(54,14.98),...xy(73,14.98),...xy(81,14.86),...xy(91,14.86))
 }
}
export function paintShop(ctx){
 ctx.save()
 ctx.translate(-114,-1387)
 ctx.rotate(angle)
 ctx.scale(1,-1)
 const rect=(x,y,w,h,col)=>{ctx.fillStyle=col;ctx.fillRect(x,y,w,h)}
 rect(46,6.41,53.75,13.1,'#cdbda5')
 rect(46,-19.4,39,12.94,'#cfc2aa')
 for(let i=46;i<98;i+=.65)rect(i,6.41,.029,13.1,'#ab9d88')
 for(let i=7;i<19.5;i+=.65)rect(46,i,52.2,.027,'#b3a38f')
 for(let i=47;i<98;i+=3.25)rect(i,6.41,.14,13.1,'#dfd1b7')
 rect(50,13.12,46,.15,'#e2d2b5')
 rect(50,16.17,46,.15,'#e2d2b5')
 rect(68.6,16.52,5.65,2.05,'#746048')
 for(let i=0;i<38;i++)for(let k=0;k<6;k++){
  rect(75+i*.62,14.97+k*.62,.6,.6,(i+k)%2?'#c19c7b':'#dbbf96')
 }
 rect(71.65,6.37,1.95,.25,'#eadac0')
 function bay(start,end,edge,color){
  ctx.beginPath()
  ctx.moveTo(start-(start<60?2.7:1.03),6.36)
  ctx.lineTo(start,edge)
  ctx.lineTo(end,edge)
  ctx.lineTo(end+(end<75?1.05:2.7),6.36)
  ctx.fillStyle=color
  ctx.fill()
 }
 for(const [start,end] of [[54.2,70.6],[74.6,90.8]]){
  bay(start,end,12.97,'#ece0ce')
  bay(start,end,12.76,'#8e8982')
 }
 ctx.restore()
}
export function shopFront(art,height){
 const place=(u,v)=>{
  const [x,z]=xy(u,v)
  return art.place(x,height(x,z),z,angle)
 }
 art.level('public',1050)
 art.identify('проспект Победы, 29')
 const p=place(65,19.45)
 const stone='#c58f56',shade='#795039',trim='#e8d7b8',glass='#384653',sash='#e8e6dc'
 p.box(0,1.8,-4.43,17.6,6.1,8.86,stone)
 p.box(0,.19,.024,17.64,1.24,.15,shade)
 p.box(0,.82,.11,17.62,.09,.23,'#503935')
 p.box(0,4.79,-4.39,17.98,.27,9.26,'#b18051')
 p.box(0,4.97,-4.39,18.09,.11,9.37,shade)
 p.box(0,5.02,-4.43,17.42,.09,8.76,'#82746a')
 for(const v of [-8.81,-.09])p.box(0,5.27,v,17.75,.5,.26,'#ba956c')
 for(const u of [-8.7,8.7])p.box(u,5.27,-4.45,.27,.5,8.8,'#ba956c')
 for(const u of [-7.75,-2.37,2.37,7.75]){
  p.box(u,2.04,.07,1.21,4.35,.2,'#a57b51')
  for(let row=0;row<13;row++)for(let col=0;col<2;col++){
   const split=row%2?.42:.73
   p.box(u+(col?split:split-1.16)/2,.22+row*.304,.176,
    (col?1.16-split:split)-.017,.287,.058,[trim,'#cfb28a','#d6bd99'][(row+col)%3])
  }
 }
 for(const u of [-5.02,5.02]){
  p.box(u,2.38,.07,3.98,2.76,.15,shade)
  p.box(u,2.38,.165,3.79,2.62,.08,glass,0,0,1)
  for(let j=-2;j<=2;j++)p.box(u+j*.94,2.38,.239,.069,2.69,.08,sash)
  for(const y of [1.05,2.79,3.69])p.box(u,y,.24,3.85,.082,.09,sash)
  p.box(u,1,.19,4.04,.085,.47,trim)
 }
 p.box(0,1.45,.05,2.57,3.05,.24,shade)
 for(const u of [-.53,.53]){
  p.box(u,1.42,.215,1.04,2.75,.12,sash)
  p.box(u,1.89,.29,.87,1.48,.055,glass)
  p.box(u*.28,1.25,.34,.048,.45,.066,'#624230')
 }
 p.box(0,.035,.5,2.85,.22,.99,'#ae8966')
 p.box(0,3.53,.76,3.72,.16,1.74,'#854e3c',0,0,0,.23)
 p.box(0,3.32,1.59,3.77,.18,.12,trim)
 for(const side of [-1,1])p.rod(side*1.65,2.57,.1,side*1.65,3.32,1.46,.057,shade)
 p.sign(-1.49,2.13,.192,.49,.36,'29','#ffffff','#254d77',true)
 for(const u of [-6,-4.25]){
  p.cyl(u,5.86,-.44,.045,1.96,'#989387')
  for(let i=0;i<7;i++)for(let j=0;j<3;j++)
   p.box(u+.066+i*.142,6.63-j*.211+.055*Math.sin(i),-.44+.07*Math.sin(i*.83),.15,.228,.064,
    u===-6?[sash,'#25469a','#c0302a'][j]:'#ba2c28')
 }
 art.identify(null)
 art.level('public',420)
 const gate=place(53.07,19.62)
 for(const x of [-2.91,0,2.91])gate.box(x,1.13,0,.125,2.84,.125,'#403a34')
 for(const y of [.17,.48,1.89])gate.box(0,y,0,5.9,.078,.081,'#403a34')
 for(let j=-15;j<=15;j++){
  const x=j*.187,h=2.33-.34*Math.cos(x*1.09)
  gate.box(x,h/2,0,.046,h,.052,'#383733')
 }
 for(const u of [53.88,71.05])place(u,10.57).part('orb',0,0,0,.61,.57,.61,'#b7ad98')
 art.level('trees',630)
 for(const [u,v,h] of [[52,21.4,10],[69.5,17.44,8.7],[72.8,17.46,9.7]]){
  const t=place(u,v)
  t.cyl(0,1.63,0,.43,4.3,'#675845')
  for(let i=0;i<9;i++){
   const x=1.5*Math.cos(2.4*i),z=1.28*Math.sin(2.4*i),y=h-3+i%3
   t.rod(0,2.32,0,x,y,z,.16,'#65543f')
   t.part('hedge',x,y,z,3.66,4.1,3.23,u===52?'#6b8b44':i%2?'#385d36':'#42643a')
  }
 }
}

// The neighbouring shopfront follows the actual eastern footprint edge.
// Its street number is inconsistent across sources, so leave the index alone.
export function arcade(art,height){
 art.level('apart',820)
 const x=-111.5,z=-1473
 const p=art.place(x,height(x,z),z,Math.atan2(-20,5))
 const cream='#edd8af',stone='#cfb488',frame='#68432e',dark='#463633',pane='#42505a'
 p.box(0,1.48,-.06,20.62,4.54,.43,stone)
 for(let i=0;i<5;i++){
  const u=(i-2)*4.08
  p.box(u,1.88,.2,3.84,3.44,.16,frame)
  for(const k of [-1,1]){
   p.box(u+.93*k,1.91,.295,1.78,3.24,.063,pane,0,0,1)
   p.box(u+.93*k,2.74,.34,1.79,.072,.095,dark)
  }
  p.box(u-2.04,1.86,.27,.27,3.94,.46,cream)
 }
 for(let i=0;i<=5;i++){
  const y=3.67+i*3.07
  p.box(0,y,.31,20.72,.22,.56,cream)
  p.box(0,y-.16,.32,20.72,.096,.48,stone)
 }
 p.box(0,11.27,.126,20.61,15.19,.19,'#e0caa4')
 for(let i=0;i<5;i++)for(let j=-4;j<=4;j++){
  const u=j*2.24,y=5.09+i*3.07,terrace=Math.abs(j)===3
  p.box(u,y,.25,1.66,2.36,.12,cream)
  p.box(u,y,.35,1.49,2.19,.1,frame)
  p.box(u,y,.417,1.31,2,.06,pane,0,0,1)
  p.box(u,y+.56,.48,1.41,.079,.085,frame)
  if(i===1&&!terrace)for(let n=0;n<=10;n++){
   const a=n*Math.PI/10
   p.box(u+.76*Math.cos(a),y+.94+.34*Math.sin(a),.47,.25,.13,.19,cream,0,Math.atan2(.34*Math.cos(a),-.76*Math.sin(a)))
  }
  if(!terrace||i===0)continue
  p.box(u,y-1.12,.79,2.04,.17,1.12,cream)
  p.box(u,y-.22,1.31,2.02,.073,.067,dark)
  for(const side of [-1,1])p.box(u+side*.98,y-.22,.85,.067,.073,.96,dark)
  for(let k=-5;k<=5;k++)p.rod(u+.19*k,y-1,1.28,u+.19*k,y-.22,1.31,.035,dark)
 }
 // Glazed entrance set behind the colonnade.
 const door=p.frame(5.36,0,.46)
 door.box(0,1.48,0,2.8,3.07,.19,frame)
 for(const k of [-1,1]){
  door.box(.632*k,1.56,.119,1.17,2.66,.084,'#52616b',0,0,1)
  door.box(.63*k,.34,.176,1.17,.32,.045,'#8f7357')
  door.box(.63*k,2.45,.17,1.19,.095,.049,frame)
  door.rod(.214*k,1.09,.21,.214*k,1.68,.21,.049,cream)
 }
 door.box(0,.041,.34,3.31,.22,.73,stone)
 const b=p.frame(5.36,0,.21)
 for(let i=0;i<=4;i++){
  const t=i*Math.PI/4,u=3.32*Math.cos(t),w=2.29*Math.sin(t)
  b.box(u,.36,w,.63,.97,.63,stone)
  b.cyl(u,1.93,w,.35,2.43,cream)
  for(const h of [.89,3.08])b.cyl(u,h,w,.56,.18,cream)
 }
 for(let j=0;j<4;j++){
  const start=j*Math.PI/4
  const arch=t=>[3.32*Math.cos(start+t*Math.PI/4),2.67+.49*Math.sin(t*Math.PI),2.29*Math.sin(start+t*Math.PI/4)]
  for(let n=0;n<8;n++)b.rod(...arch(n/8),...arch((n+1)/8),.18,cream)
 }
 for(let i=0;i<32;i++){
  const t=(i+.5)*Math.PI/32,u=3.36*Math.cos(t),w=2.30*Math.sin(t)
  const yaw=Math.atan2(2.30*Math.cos(t),-3.36*Math.sin(t))
  b.box(u,3.37,w,.39,.48,.38,cream,yaw)
  b.cyl(u,4.05,w,.101,1,cream)
  b.part('orb',u,3.97,w,.17,.32,.17,stone)
  b.box(u,4.57,w,.39,.15,.32,cream,yaw)
  b.rod(0,3.39,0,u,3.39,w,.35,stone)
 }
}
