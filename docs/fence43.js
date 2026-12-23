// Западная сторона проспекта Победы, напротив АЗС. Въезды 2504 и 2507
// оставляем открытыми. Линия ограды идёт за тротуарами 2210, 2209, 757.
export function fence43(art,height){
 const iron='#302b29',brick='#d7bb83',base='#835841'
 art.level('public',520)
 for(const [x0,z0,x1,z1] of [[11,-1910,21,-1948],[23,-1956,35,-2002],[37,-2010,47,-2050]]){
  const dx=x1-x0,dz=z1-z0,yaw=Math.atan2(dz,dx)
  const length=Math.hypot(dx,dz),n=Math.ceil(length/4.25),span=length/n
  let y=height(x0,z0)
  for(let i=0;i<=n;i++){
   const x=x0+dx*i/n,z=z0+dz*i/n,p=art.place(x,y,z,yaw)
   p.box(0,1.02,0,.52,2.32,.52,brick)
   p.box(0,.09,0,.57,.56,.57,base)
   p.box(0,2.2,0,.65,.09,.65,iron)
   p.part('pyr',0,2.34,0,.64,.22,.64,'#5a433b')
   if(i===n)break
   const next=height(x0+dx*(i+1)/n,z0+dz*(i+1)/n),dy=next-y
   const roll=Math.atan2(dy,span),w=Math.hypot(dy,span)
   const panel=(v,h,d,color)=>p.box(span/2,v+dy/2,0,w,h,d,color,0,roll)
   panel(.035,.63,.37,base)
   panel(.87,1.06,.31,brick)
   panel(1.415,.068,.38,'#886646')
   for(const v of [1.54,1.94])panel(v,.043,.042,iron)
   art.level('public',205)
   for(let j=1;j<8;j++)panel(.34+.13*j,.012,.317,'#b79a69')
   for(let j=1;j<14;j++){
    const u=j/14
    p.box(span*u,1.748+dy*u,0,.032,j%2?.58:.68,.032,iron)
    if(j===4||j===10){
     // Парные ромбы в верхней решётке.
     for(const side of [-1,1])for(const end of [-1,1])
      p.rod(span*u,1.74+dy*u+end*.2,0,span*u+side*.22,1.74+dy*u,0,.026,iron)
    }
   }
   art.level('public',520)
   y=next
  }
 }
 // Пустая рекламная ферма над проезжей частью. Восточная опора за узким тротуаром.
 const x=30.92,z=-1942,yaw=Math.atan2(13,50),steel='#79523c'
 const frame=art.place(x,0,z,yaw)
 const top=height(x,z)+6.12,left=-7.27,right=9.9,step=(right-left)/10
 for(const u of [left,right]){
  const [X,,Z]=frame.world(u,0,0),ground=height(X,Z)-.18
  frame.cyl(u,(ground+top)/2,0,.23,top-ground,'#878078')
  frame.box(u,ground+.34,0,.51,.68,.51,'#918c80')
  frame.box(u,top,0,.45,.13,.51,steel)
 }
 for(const v of [0,.55,1,2.1])frame.box((left+right)/2,top+v,0,right-left+.08,.068,.085,steel)
 for(let i=0;i<=10;i++){
  const u=left+i*step
  frame.box(u,top+1.05,0,.074,2.1,.077,steel)
  if(i===10)break
  for(const side of [0,1])
   frame.rod(u+side*step,top+1,0,u+step/2,top+.55,0,.05,steel)
 }
}

// Въезд в санаторий, проспект Победы, 24. Локальная ось X идёт
// к центру города, положительная Z направлена к проезжей части.
const gateYaw=Math.atan2(238,-62),gateX=149+160*62/238+12/Math.sin(gateYaw)
export function paintGate(c){
 c.save()
 c.beginPath()
 c.moveTo(219,-2551)
 c.lineTo(218,-2520)
 c.lineTo(226,-2515)
 c.lineWidth=5.4
 c.strokeStyle='#b3afa7'
 c.lineJoin='round'
 c.stroke()
 c.restore()
 c.save()
 c.translate(gateX,-2555)
 c.rotate(gateYaw)
 c.fillStyle='#c3bfb6'
 c.fillRect(-26,1.36,89,2.72)
 c.fillStyle='#a8a8a3'
 c.fillRect(-4.6,-18,9.2,23.85)
 c.fillStyle='#c4c2bc'
 for(const u of [-4.6,4.42])c.fillRect(u,-18,.18,23.85)
 c.fillStyle='#797772'
 for(let i=0;i<47;i++){
  const v=5.5-i*.5
  c.fillRect(-4.43,v,8.86,.035)
  for(let j=0;j<9;j++)c.fillRect(-4.3+j+(i%2)*.5,v,.035,.5)
 }
 c.restore()
}
export function mchsGate(art,height){
 const iron='#262529',brick='#ebc67e',brown='#986d46'
 const axis=art.place(gateX,0,-2555,gateYaw)
 function at(u){
  const [x,,z]=axis.world(u,0,0)
  return art.place(x,height(x,z),z,gateYaw)
 }
 function pillar(u,main){
  const p=at(u),w=main?.84:.59,h=main?2.77:2.46
  p.box(0,h/2-.14,0,w,h+.28,w,brick)
  p.box(0,.13,0,w+.1,.54,w+.1,brown)
  for(const v of [.43,h-.14])p.box(0,v,0,w+.075,.083,w+.075,'#fff0b6')
  p.box(0,h+.02,0,w+.17,.12,w+.17,brown)
  p.part('pyr',0,h+.18,0,w+.24,.27,w+.24,'#523c34')
  p.cyl(0,h+.34,0,.105,.27,iron)
  p.box(0,h+.47,0,.34,.07,.34,iron)
  p.box(0,h+.67,0,.29,.36,.29,'#ffefbd',0,0,1)
  for(const x of [-.145,.145])for(const z of [-.145,.145])
   p.box(x,h+.67,z,.032,.39,.032,iron)
  p.part('pyr',0,h+.95,0,.47,.23,.47,iron)
  if(main&&u>0)p.sign(0,1.87,w/2+.01,.66,.44,'24','#fffef6','#224b82')
 }
 function bay(a,b,gate){
  const p=at(a),w=b-a,dy=at(b).world(0,0,0)[1]-p.world(0,0,0)[1]
  if(!gate)p.box(w/2,.08+dy/2,0,w,.42,.35,brown,0,Math.atan2(dy,w))
  else p.box(w/2,.64+dy/2,0,w,1.08,.11,iron,0,Math.atan2(dy,w))
  const top=f=>1.83+dy*f+.35*Math.cos(Math.PI*(gate?f+(a<0?1:0):f*2))
  const n=16,lower=gate?1.18:.29
  for(let i=0;i<n;i++){
   const f=i/n,t=(i+1)/n,h=top(f),base=lower+f*dy
   if(i||gate)p.box(f*w,(h+base)/2+.08,0,.036,h-base+.16,.036,iron)
   p.rod(f*w,h,0,t*w,top(t),0,.05,iron)
  }
  for(const y of [lower,1.22,1.46])p.rod(0,y,0,w,y+dy,0,.045,iron)
  art.level('spa',185)
  for(const f of [.25,.5,.75]){
   const y=1.34+dy*f
   for(let j=0;j<8;j++){
    const u=j*Math.PI/4,v=u+Math.PI/4
    p.rod(f*w+.117*Math.cos(u),y+.117*Math.sin(u),.025,
          f*w+.117*Math.cos(v),y+.117*Math.sin(v),.025,.027,iron)
   }
  }
  art.level('spa',550)
 }
 art.level('spa',550)
 for(const side of [-1,1]){
  pillar(4.6*side,true)
  const n=side<0?5:14,step=(side<0?21.4:58.4)/n
  for(let i=1;i<=n;i++){
   const u=side*(4.6+i*step),v=u-side*step
   pillar(u,false)
   bay(Math.min(u,v),Math.max(u,v),false)
  }
  bay(Math.min(0,side*4.6),Math.max(0,side*4.6),true)
 }
}
