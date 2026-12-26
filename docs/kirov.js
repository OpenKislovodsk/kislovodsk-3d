// Kirova, the Berezovaya crossing and the northern Shalyapina approach.
// Distances are approximate offsets from the existing road centre lines.
function locate(a,key,d,north){
 let i=0
 while(i+4<a.length&&(north?-a[i+3]:a[i+2])<key)i+=2
 const dx=a[i+2]-a[i],dz=a[i+3]-a[i+1],l=Math.hypot(dx,dz)
 const t=north?(-key-a[i+1])/dz:(key-a[i])/dx
 return [a[i]+t*dx-d*dz/l,a[i+1]+t*dz+d*dx/l,Math.atan2(dz,dx)]
}
const axes=r=>[(x,d)=>locate(r[397][2],x,d,false),(n,d)=>locate(r[532][2],n,d,true)]
export function kirovBays(r){
 const [street,grove]=axes(r),bays=[]
 function row(site,start,end,step,d,across=false){
  for(let i=start;i<=end;i+=step){
   const [x,z,t]=site(i,d)
   bays.push([x,z,(across?0:Math.PI/2)-t,across?2:0,'hillside'])
  }
 }
 row(grove,421,472,6.25,4.49)
 row(grove,482,513,6.27,4.53)
 row(grove,534,544,5.92,4.52)
 row(grove,565,573,6.65,4.53)
 row(street,-229,-195,5.46,-4.67)
 row(street,-152,-92,5.8,4.67)
 row(street,-151,-96,6,-4.68)
 for(let x=-287;x<=-271;x+=6.3)bays.push([x,-575+(x+287)*.117,1.455,0,'hillside'])
 for(let x=-264;x<=-249;x+=3.25)bays.push([x,-594.2,0,2,'hillside'])
 return bays
}
function trace(site,start,end,d){
 const a=[]
 for(let i=start;i<=end;i+=2)a.push(...site(i,d).slice(0,2))
 return a
}
export function kirovPaths(map){
 const [street,grove]=axes(map.r),r=map.r.slice(),p=map.p.slice()
 for(const id of [397,532,1475,1478,1479,1477,518,2277]){
  const [w,,a]=r[id]
  r[id]=[w,'',a]
 }
 // Keep the existing crossing endpoints; turn behind the parked vehicles.
 const walk=[4,-695,-2,-694]
 for(let x=-32;x>=-84;x-=2)walk.push(...street(x,4.46).slice(0,2))
 for(let x=-92;x>=-164;x-=2)walk.push(...street(x,7.72).slice(0,2))
 p[479]=[1.6,'',[...walk,-171,-616,-179,-612,-229,-578,-235,-574,-247,-569,-250,-566]]
 p.push([1.8,'',trace(street,-234,-192,-7.63)],[1.8,'',trace(street,-151,-95,-7.62)])
 return {...map,r,p}
}
export function paintKirov(c,r,real,fine){
 const [street,grove]=axes(r),tile=real?'#bc9f86':'#d8bda1',asphalt=real?'#626567':'#898b8c'
 function line(a,w,color,dashes=[]){
  c.setLineDash(dashes);c.strokeStyle=color;c.lineWidth=w;c.beginPath()
  for(let j=0;j<a.length;j+=2)c.lineTo(a[j],a[j+1])
  c.stroke()
 }
 c.save();c.lineJoin='round';c.lineCap='butt'
 line([-324,-572,-309,-571,-294,-569,-281,-567],7.8,tile)
 line([-317,-611,-299,-609,-288,-608,-267,-605],6.9,tile)
 line([-317,-569,-295,-566,-276,-564,-260,-563,-240,-566],6.8,tile)
 line([-312,-606,-278,-603,-252,-602,-240,-594],6.65,tile)
 line([-266,-595,-248,-596],8.8,asphalt)
 line([-321,-589,-307,-587,-292,-585,-278,-583,-262,-582,-248,-583,-237,-587],6.65,asphalt)
 // The double solid separator continues across the shared bridge deck.
 for(const d of [-.18,.18])line([-320,-589+d,-308,-587.17+d,-293,-585.43+d,-279,-583.1+d,-269,-582.55+d,-257,-583.05+d,-246,-583.88+d],.153,'#fff4da')
 line([-313,-596,-303,-594.8,-291,-593.55,-282,-591.92],1.5,'#768348')
 line([...street(-92,7.72).slice(0,2),...trace(street,-84,-32,4.46)],1.76,tile)
 line(trace(street,-230,-192,-7.55),3.1,tile)
 line(trace(street,-163,-87,7.67),3.08,tile)
 line(trace(street,-151,-95,-7.62),2.6,tile)
 line(trace(grove,409,555,-4.09),2.12,tile)
 line(trace(grove,522,546,6.41),7.9,asphalt)
 line(trace(grove,554,610,4.61),3.51,'#a5937e')
 for(const [x,z,t,k] of kirovBays(r)){
  c.save();c.translate(x,z);c.rotate(-t)
  c.fillStyle=asphalt;c.fillRect(k?-1.66:-1.85,-3.29,k?3.32:3.7,6.58);c.restore()
 }
 // Переход по оси пешеходной дорожки у выхода с бульвара.
 for(const side of [-1,1]){
  c.save()
  c.translate(-258.6,-583);c.rotate(-.035)
  if(side<0)c.rotate(Math.PI)
  c.fillStyle='#f6f3ea'
  c.fillRect(-3.3,1,.37,5.1)
  c.translate(-8,3.55)
  c.beginPath()
  for(const [x,z] of [[-1.72,-.14],[.26,-.14],[.05,-.56],[1.66,0],[.05,.56],[.26,.14],[-1.72,.14]])c.lineTo(x,z)
  c.closePath();c.fill()
  c.restore()
 }
 line(r[397][2].slice(0,6),.146,'#efe9dc')
 line(trace(street,-169,-133,0),.15,'#efe9dc',[2.1,2.95])
 line(trace(street,-129,-85,0),.15,'#efe9dc')
 const [x,z,t]=grove(523,0)
 c.translate(x,z);c.rotate(t);c.fillStyle='#393b3b'
 c.fillRect(-.41,-2.75,.82,7.7)
 if(fine){
  c.fillStyle='#9d9b94'
  for(let j=0;j<47;j++)c.fillRect(-.398,-2.71+j*.162,.796,.049)
 }
 c.restore()
}
export function kirovStreet(art,h,r){
 const [street,grove]=axes(r),iron='#384340',white='#fffaf0',blue='#235c9f',red='#b92e2c'
 function at([x,z,t=0]){return art.place(x,h(x,z),z,t)}
 function post([x,z,t=0],a=0){
  const p=at([x,z,t+a]);p.cyl(0,1.62,0,.082,3.46,'#747878')
  return p
 }
 art.level('land',510)
 // Grass strip between the westbound lane and the service lane.
 for(const [start,end,z,slope] of [[-313,-310,-596,.09],[-292,-284,-593.56,.18]]){
  for(let x=start;x<end;x+=1.5){
   at([x,z+(x-start)*slope+.69,Math.atan(slope)]).box(0,.19,0,1.53,.62,.34,Math.round((x-start)/1.5)%2?'#d8d4c7':'#54575a')
  }
 }
 function yieldSign(p,y){
  for(let j=0;j<16;j++){
   const w=.051*(j+1)
   p.box(0,y-.37+j*.046,.083,w,.051,.043,red)
   if(j>3&&j<14)p.box(0,y-.37+j*.046,.118,w-.194,.048,.027,white)
  }
 }
 const circle=post([-312,-596.11,-1.43])
 yieldSign(circle,3)
 circle.part('cyl',0,2.06,.077,.72,.041,.72,blue,0,0,0,Math.PI/2)
 for(let j=0;j<3;j++){
  const a=j*Math.PI*2/3
  for(let i=0;i<6;i++){
   const t=a+i*.23,b=t+.23
   circle.rod(.23*Math.cos(t),2.06+.23*Math.sin(t),.122,.23*Math.cos(b),2.06+.23*Math.sin(b),.122,.044,white)
  }
  const b=a+1.38
  for(const s of [-1,1])circle.rod(.23*Math.cos(b),2.06+.23*Math.sin(b),.122,(.23+.08*s)*Math.cos(b-.36),2.06+(.23+.08*s)*Math.sin(b-.36),.122,.04,white)
 }
 yieldSign(post(grove(613,3.77),Math.PI/2),2.87)
 const board=post([-314,-575.6,1.7])
 board.box(0,2.84,.06,2.75,.96,.062,blue)
 for(let j=-2;j<=2;j++){
  const x=j*.49,s=j<0?-1:1
  board.box(x,2.84,.11,.051,.67,.046,white)
  for(const u of [-1,1])board.rod(x,2.84+s*.34,.12,x+u*.124,2.84+s*.14,.12,.043,white)
 }
 for(const [point,access] of [[grove(549,6.85),true],[street(-227,-6.9),false],[[-251,-598,-1.61],false]]){
  const p=post(point,Math.PI/2)
  p.sign(0,2.91,.09,.77,.87,'P',white,blue,true)
  if(access)p.sign(0,2.18,.09,.74,.5,'♿',iron,white,true)
 }
 // Flower baskets and the hedge along the entrance to the boulevard.
 for(let i=0;i<21;i++){
  const x=-319+i*2.1,z=-571.05+(x+319)*.136
  const p=at([x,z,.135])
  if(x< -312||x> -291)p.part('hedge',0,.48,0,2.85,1.08,.98,'#627e3c')
  p.box(0,.56,0,.086,1.25,.084,iron)
  for(const y of [.24,1.03])p.rod(0,y,0,2.1,h(x+2.1,z+.286)-h(x,z)+y,0,.059,iron)
  for(const s of [-1,1])p.rod(.14,s>0?.26:.99,0,1.96,s>0?.99:.26,0,.037,iron)
  if(i%3===0){
   p.box(.82,1.09,0,1.46,.26,.43,'#426b54')
   for(let j=0;j<9;j++)p.part('stone',.24+j*.15,1.29,.068*Math.sin(j),.22,.21,.23,j%2?'#edd34a':'#f4efcb')
  }
 }
 art.level('lamps',650)
 for(const [x,z] of [[-314,-571],[-281,-571],[-259,-599],[-235,-597],[-146,-651],[-113,-672]]){
  const p=at([x,z,.1])
  p.cyl(0,4.54,0,.132,9.51,iron)
  for(const s of [-1,1]){
   p.rod(0,8.53,0,s*1.65,9.41,0,.091,iron)
   p.box(s*1.74,9.44,0,.86,.16,.31,iron)
   p.box(s*1.74,9.34,0,.79,.06,.28,'#fff2c4',0,0,1)
  }
 }
 art.level('trees',590)
 for(let x=-152;x<=-94;x+=7){
  const p=at(street(x,-10.49))
  p.cyl(0,2.7,0,.39,5.8,'#573e30')
  for(const j of [-1,0,1])p.part('stone',j*1.97,7.3-1.4*Math.abs(j),j*.81,5.73,6.57,5.56,j?'#537234':'#689345')
 }
 art.level('land')
}
