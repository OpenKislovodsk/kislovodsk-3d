// The origin is the junction of Karla Libknekhta and Pobedy. Local u heads
// north along the avenue, w crosses the Berezovaya towards house 8.
const angle=Math.atan2(-10,4),c=Math.cos(angle),s=Math.sin(angle)
const floor=-78.25,stone='#c7937c',tile='#d9be98',rail='#c2c6c6',metal='#636564'
const rise=.16,steps=6,top=rise*steps
export function squareGrade(x,z,h){
 if(x< -210||x> -78||z< -1230||z> -1110)return h
 const u=(x+178)*c+(z+1171)*s,w=(z+1171)*c-(x+178)*s
 const t=Math.min(1,Math.max(0,-6-u,u-41,10-w,w-61)/17)
 return h+(floor-h)*(1-t*t*(3-2*t))
}
export function squareSurface(x,z){
 if(x< -178||x> -109||z< -1205||z> -1140)return
 const u=(x+178)*c+(z+1171)*s,w=(z+1171)*c-(x+178)*s
 if(u< -1||u>35||w<16.6||w>54)return
 if(w<19){
  if(u<8||u>24)return
  return floor+rise*(1+Math.floor((w-16.6)/.4))
 }
 if(w>=45&&u>12&&u<21)return floor+top+.15*Math.min(8,1+Math.floor((w-45)/.37))
 if(w<47&&u>-.4&&u<34.4&&(w>=19.5||u>8&&u<24))return floor+top
}
const axis=[[-208,-1101],[-182,-1161],[-178,-1171],[-173,-1183],[-156,-1233]].map(([x,z])=>[(x+178)*c+(z+1171)*s,(z+1171)*c-(x+178)*s])
function bend(u){
 const i=axis.findIndex(([v])=>v>=u)
 if(i<=0)return 0
 const [a,h]=axis[i-1],[b,k]=axis[i]
 return h+(k-h)*(u-a)/(b-a)
}
export function paintSquare(ctx){
 function strip(from,to,inner,outer){
  ctx.beginPath()
  for(let u=from;u<=to;u++)ctx.lineTo(u,inner+bend(u))
  for(let u=to;u>=from;u--)ctx.lineTo(u,outer+bend(u))
  ctx.fill()
 }
 ctx.save()
 ctx.translate(-178,-1171)
 ctx.rotate(angle)
 ctx.fillStyle='#c5b69e'
 strip(-35,53,8.95,16.1)
 ctx.fillRect(-1,15,36,8)
 ctx.fillStyle='#cfaa90'
 strip(7,54,-17.3,-6.65)
 ctx.fillRect(6,-29,6.3,17)
 ctx.fillStyle='#f6f4e5'
 strip(-33,-13,-.08,.08)
 strip(16,34,-.08,.08)
 ctx.fillRect(-15,bend(-15),.4,6.25)
 ctx.fillRect(17,bend(17)-6.25,.4,6.25)
 ctx.restore()
}
function balustrade(p,u,v,w,du,dv,dw){
 const n=Math.ceil(Math.hypot(du,dw)/1.9)
 for(let i=0;i<=n;i++){
  const t=i/n
  p.cyl(u+t*du,v+t*dv+.46,w+t*dw,.055,.95,rail)
 }
 for(const h of [.43,.69,.94])p.rod(u,v+h,w,u+du,v+dv+h,w+dw,.056,rail)
}
export function squareDeck(art){
 art.level('public',1250)
 const p=art.place(-178,floor,-1171,angle)
 p.box(17,-.65,36.5,36,3.1,35,stone)
 p.box(17,.91,36.5,36,.1,35,tile)
 for(let i=0;i<steps;i++){
  const y=(i+1)*rise
  p.box(16,y-.55,16.8+i*.4,16,1.1,.411,'#986750')
  p.box(16,y-.029,16.65+i*.4,16,.058,.12,'#e1c6ad')
 }
 for(let i=0;i<8;i++)p.box(16.5,top+.15*(i+1)-.75,45.185+i*.37,9,1.5,.38,'#a37361')
 for(const x of [8.1,16,23.9])balustrade(p,x,.1,16.6,0,.86,2.4)
 for(const x of [12.1,20.9])balustrade(p,x,top+.1,45,0,1.1,2.94)
 for(const x of [-.9,34.9])balustrade(p,x,top,19,0,0,33)
 for(const x of [-1,24])balustrade(p,x,top,19.1,x===24?11:9,0,0)
 for(let i=1;i<18;i++){
  p.box(i*2-1,top,36.5,.028,.012,35,'#b59a7e')
  p.box(17,top,19+i*2,36,.012,.028,'#b59a7e')
 }
 p.box(16.5,top+.59,48.98,9,1.2,2.1,stone)
 for(const x of [23.2,28.3]){
  const bin=p.frame(x,top,20)
  bin.cyl(0,.41,0,.54,.82,'#833f34')
  bin.cyl(0,.83,0,.58,.05,'#432f2d')
 }
}
export function roundedFront(art,outline){
 art.level('public',1350)
 art.identify('проспект Победы, 8')
 for(let i=0;i<outline.length-2;i+=2){
  const [x,z,a,b]=outline.slice(i,i+4),len=Math.hypot(a-x,b-z)
  // Walk the clockwise footprint in reverse so the glazing faces out.
  const p=art.place((x+a)/2,floor+top,(z+b)/2,Math.atan2(z-b,x-a))
  p.box(0,3.85,.03,len+.12,8.2,.28,'#e2bfb1')
  p.box(0,.24,.14,len+.15,.52,.22,'#624e47')
  p.box(0,7.96,.14,len+.19,.16,.43,'#efe0d2')
  p.box(-len/2,5.86,.25,.31,4.66,.48,'#fff1dd')
  if(i>=6&&i<=14)continue
  for(const upper of [true,false]){
   const door=!upper&&i<=2
   if(upper&&i===4)continue
   const y=door?2.53:upper?5.17:2.34,h=door?2.75:upper?2.49:1.53
   const w=len-(upper?.72:.95)
   p.box(0,y,.22,w+.2,h+.19,.15,'#804e40')
   p.box(0,y,.31,w,h,.08,'#343f47',0,0,1)
   p.box(0,y+.18,.38,w,.085,.07,'#714539')
   const n=Math.ceil(w/1.65)
   for(let k=1;k<n;k++)p.box(-w/2+w*k/n,y,.38,.085,h,.07,'#734638')
  }
 }
 art.identify(null)
}
export function crossing(p){
 p.cyl(0,1.47,0,.063,3.52,'#bfc4bb')
 p.box(0,2.84,0,1.04,1.04,.066,'#838985')
 p.box(0,2.84,.04,1.03,1.03,.03,'#e5ef22')
 p.box(0,2.84,.063,.81,.81,.03,'#154ca6')
 for(let i=0;i<24;i++)p.box(0,2.54+.027*i,.081,.734-.03*i,.029,.011,'#fffef5')
 const ink='#1f2632'
 p.part('orb',.043,3,.095,.073,.074,.018,ink)
 for(const [x,y,u,v] of [[.02,2.95,-.044,2.79],[-.044,2.79,-.16,2.62],[-.044,2.79,.074,2.74],[.074,2.74,.12,2.62],[0,2.92,.127,2.83],[0,2.92,-.135,2.86]]){
  p.rod(x,y,.099,u,v,.099,.035,ink)
 }
 for(let k=-2;k<=2;k++)p.box(k*.115,2.57,.093,.074,.048,.02,ink)
}
export function intersection(art,height){
 const origin=art.place(-178,0,-1171,angle)
 function at(u,w,turn=0){
  const [x,,z]=origin.world(u,0,w+bend(u))
  return art.place(x,height(x,z),z,angle+turn)
 }
 art.level('public',530)
 function fence(start,end,w){
  const n=Math.ceil((end-start)/2.55),step=(end-start)/n
  for(let i=0;i<n;i++){
   const a=start+step*i,p=at(a,w),b=at(a+step,w)
   const dw=bend(a+step)-bend(a),dy=b.world(0,0,0)[1]-p.world(0,0,0)[1]
   p.box(0,.44,0,.092,1.26,.092,metal)
   if(i===n-1)b.box(0,.44,0,.092,1.26,.092,metal)
   for(const h of [.2,.92,1.02])p.rod(0,h,0,step,h+dy,dw,.047,metal)
   for(let k=0;k<2;k++){
    const x=k*step/2
    for(const h of [.2,.92])p.rod(x,h+dy*k/2,dw*k/2,x+step/2,1.12-h+dy*(k+1)/2,dw*(k+1)/2,.031,metal)
   }
  }
 }
 fence(-42,-14.1,6.95)
 fence(-7.5,9.7,6.95)
 fence(16.5,43,7.38)
 fence(16.5,48,-6.94)
 for(const u of [-10.8,13])for(const side of [-1,1]){
  const p=at(u-side*2.45,side*(u*side<0?8.05:7.35),side*Math.PI/2)
  crossing(p)
  if(u*side<0){
   p.cyl(0,3.65,0,.07,.72,metal)
   p.box(0,3.98,0,.76,.76,.09,'#f7f3df',0,Math.PI/4)
   p.box(0,3.98,.056,.54,.54,.03,'#f4b62e',0,Math.PI/4)
  }
 }
 for(const side of [-1,1])crossing(at(side*4.55-2.55,-13.85,side>0?0:Math.PI))
 // Matching high-mounted signs over the two vehicle signals at
 // the standalone crossing in front of the congress centre.
 for(const [u,v] of [[8,-31],[-8,29]]){
  const len=Math.hypot(u,v),dx=u/len,dz=v/len
  const x=-122-dx*4.7-dz*7.15,z=-1358-dz*4.7+dx*7.15
  const p=art.place(x,height(x,z),z,Math.atan2(dx,-dz))
  crossing(p.frame(0,2.02,0))
 }
 for(const u of [18,31,44]){
  const pot=at(u,-15.7)
  pot.part('cup',0,.53,0,1.69,1.17,1.69,'#ab5b42')
  pot.cyl(0,1.07,0,1.78,.18,'#c27a59')
  for(let j=0;j<9;j++)pot.part('hedge',.41*Math.cos(j*2.4),1.37,.41*Math.sin(j*2.4),.66,1.03,.55,j%2?'#4e703e':'#668847',j*2.4,.42)
 }
 art.level('trees',760)
 for(const [u,w] of [[16,-21],[29,-24],[42,-18],[-19,22],[-30,23],[42,23]]){
  const p=at(u,w)
  p.cyl(0,2.7,0,.59,6.3,'#594337')
  for(let i=0;i<8;i++){
   const x=2.8*Math.cos(i*2.4),z=2.8*Math.sin(i*2.4)
   p.rod(0,3.2,0,x,7,z,.21,'#624a3a')
   p.part('hedge',x,7.45+i%3,z,6.5,6.3,6.5,i%3?'#48773c':'#628c41')
  }
 }
}
