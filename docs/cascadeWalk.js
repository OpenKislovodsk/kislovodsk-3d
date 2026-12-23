// Measured relative to the local road axes; offsets and bay counts are estimates.
function edge(a,i,d){
 const dx=a[i+2]-a[i],dz=a[i+3]-a[i+1],k=d/Math.hypot(dx,dz)
 return [a[i]-dz*k,a[i+1]+dx*k,Math.atan2(dz,dx)]
}
function along(a,n,d,byZ=false){
 let i=0
 while(i+4<a.length&&(byZ?-a[i+3]<n:a[i+2]>n))i+=2
 const [x,z,t]=edge(a,i,d),l=byZ?(-n-a[i+1])/Math.sin(t):(n-a[i])/Math.cos(t)
 return [x+l*Math.cos(t),z+l*Math.sin(t),t]
}
export function cascadeBays(r){
 const bays=[]
 function row(id,start,end,step,d,across){
  for(let n=start;n<=end;n+=step){
   const [x,z,t]=along(r[id][2],n,d,id===182)
   bays.push([x,z,(across?0:Math.PI/2)-t,across?2:0])
  }
 }
 row(3041,418,452,4,-4.35,false)
 row(3041,378,395,1.95,-5.93,true)
 row(1757,516,545,3,-5.94,true)
 row(182,155,191,6,5.04,false)
 row(182,273,324,6,-5,false)
 return bays
}
function offset(a,d){
 const out=[]
 for(let i=0;i<a.length;i+=2){
  const j=i===a.length-2?i-2:i,[x,z]=edge(a,j,d)
  out.push(x+a[i]-a[j],z+a[i+1]-a[j+1])
 }
 return out
}
export function cascadePaths(map){
 const r=map.r.slice(),p=map.p.slice()
 for(const id of [3041,784,182]){
  const [w,,a]=r[id]
  r[id]=[w,'',a]
 }
 // Use the actual outer footways and retain the northern continuation.
 const dz=r[182][2]
 for(const d of [-4.5,4.5])p.push([1.5,'',offset(dz.slice(dz.indexOf(-375)-1),d)])
 p.push([1.7,'',offset(r[3041][2],3.66)],[1.7,'',[463,-235,427,-189,411,-168,403,-153,383,-128,366,-107]])
 p[2409]=[2,'',[471,-247,507,-238,513,-236,544,-227.6,554,-226,599,-214,604,-213]]
 return {...map,r,p}
}
export function paintCascade(c,r,real,fine){
 const tile=real?'#c3a688':'#dfc5a5',grass=real?'#657d3d':'#829755',grey=real?'#656669':'#888b8d'
 c.save();c.lineJoin='round';c.lineCap='butt';c.setLineDash([])
 function stroke(a,w,col){
  c.beginPath()
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.strokeStyle=col;c.lineWidth=w;c.stroke()
 }
 const len=r[1757][2].slice(0,36),dz=r[182][2].slice(0,24)
 stroke([619,-203,635,-198,643,-198],9,tile)
 stroke([618,-209,627,-212,644,-211],9,tile)
 stroke([618,-195,630,-191],3.5,grass)
 stroke([628,-217,642,-217],2.92,grass)
 stroke([622,-206,639,-206],9,tile)
 stroke([599,-152,612,-191],3.2,'#b28573')
 stroke([583,-149,596,-190],4.1,'#b28573')
 stroke([627,-232,644,-287,666,-359],3.7,'#b28573')
 stroke([353,-357,363,-362,369,-368],20,tile)
 for(const [a,b,d,w,col] of [[331,465,5.9,5.92,tile],[332,464,9.99,2.42,grass],[333,464,12.6,2.64,tile],[332,462,-6.49,2.8,tile],[332,462,-4.2,2.34,grass],[482,597,-6.44,2.85,tile],[484,596,-4.1,2.18,grass],[485,507,4.15,2.4,grass],[550,596,4.15,2.4,grass],[483,592,9.68,2.54,tile]]){
  let points=[]
  for(let x=a;x<=b;x+=1)points.push(...along(len,x,-d).slice(0,2))
  stroke(points,w,col)
 }
 stroke([358,-361,373,-375],17,tile)
 stroke([386,-368,381,-363],4,tile)
 stroke(len,5.5,real?'#9d9487':'#bcafa1')
 if(fine){
  for(let i=0;i<len.length-2;i+=2){
   const [x,z,t]=edge(len,i,0),l=Math.hypot(len[i+2]-x,len[i+3]-z)
   c.save();c.translate(x,z);c.rotate(t)
   for(let j=0;j<22;j++)for(let u=.19*(j%2);u+.36<l;u+=.38){
    c.fillStyle=['#b4a891','#a79d8b','#958c81','#c0b6a7'][(Math.floor(u*13)+j*j+j)%4]
    c.fillRect(u,j*.25-2.75,.349,.218)
   }
   c.restore()
  }
 }
 for(const [x,z,t,k] of cascadeBays(r)){
  c.save();c.translate(x,z);c.rotate(-t);c.fillStyle=grey
  c.fillRect(k?-1.66:-1.84,-3.28,k?3.32:3.68,6.56);c.restore()
 }
 stroke(dz,6.4,grey)
 stroke([463,-253,473,-242,500,-235],4.4,tile)
 stroke([475,-239,495,-234],4.3,grass)
 stroke(r[784][2],5.48,'#a39b8d')
 c.restore()
}
export function cascadeSigns(art,h){
 gardenSquare(art,h)
 carriageGarden(art,h)
 const blue='#244e98',white='#fff9ee',dark='#242934'
 art.level('land',410)
 function post(x,z,a){
  const p=art.place(x,h(x,z),z,a)
  p.cyl(0,1.47,0,.081,3.08,'#767775')
  return p
 }
 for(const [x,z,a] of [[599,-220,1.85],[604,-227,-1.32],[464,-252,.69],[473,-248,3.83],[379,-359,2.4],[386,-362,-.71],[604,-207,.31],[615,-211,3.44]]){
  const p=post(x,z,a)
  p.box(0,2.55,.05,.93,.93,.05,'#e6ed4a')
  p.box(0,2.55,.1,.74,.74,.05,blue)
  for(let i=0;i<13;i++)p.box(0,2.28+i*.043,.14,.64-.05*i,.045,.04,white)
  p.part('orb',0,2.65,.18,.084,.084,.04,dark)
  p.rod(0,2.59,.18,-.03,2.46,.18,.054,dark)
  for(const s of [-1,1]){
   p.rod(-.03,2.46,.18,s*.119,2.35,.18,.036,dark)
   p.rod(0,2.56,.18,s*.102,2.49,.18,.03,dark)
  }
 }
 for(const [x,z,a] of [[415,-173,3.8],[513,-237,1.84],[633,-311,.31]]){
  post(x,z,a).sign(0,2.55,.07,.76,.89,'P',white,blue,true)
 }
 const p=post(637,-277,-.3)
 p.box(0,2.52,.06,.72,.72,.064,white,0,Math.PI/4)
 p.box(0,2.52,.11,.54,.54,.05,'#f3be25',0,Math.PI/4)
 for(const s of [-1,1])for(let i=0;i<4;i++){
  const x=467-i*1.14+s*3.34,z=-248+i*1.46+s*2.56
  art.place(x,h(x,z),z).part('orb',0,0,0,.51,.52,.51,'#b39c83')
 }
 art.level('land')
}

// Bronze figures and globe in the semicircular garden opposite the gate.
function gardenSquare(art,h){
 const dark='#483930',light='#725943',gold='#947450'
 const p=art.place(364,h(364,-361)+.23,-361,-.72)
 p.cyl(0,-.27,0,5.13,.96,'#855b50')
 p.cyl(0,.31,0,4.12,.24,'#ab7867')
 p.part('orb',0,4.51,0,1.92,1.92,1.92,dark)
 for(let j=0;j<41;j++){
  const a=j*2.4,y=(j-20)/22,r=Math.sqrt(.93-y*y)
  p.part('stone',r*Math.sin(a),4.51+y,r*Math.cos(a),.29,.24,.28,j%3?dark:light)
 }
 p.part('orb',0,5.58,0,.24,.22,.4,light)
 for(const s of [-1,1])p.rod(0,5.58,0,s*.33,5.8,.1,.094,dark)
 function figure(x,z,k,turn,dress){
  const q=p.frame(x,.43,z,turn)
  for(const s of [-1,1]){
   q.rod(s*.105*k,.92*k,0,s*.16*k,.45*k,.06*k,.148*k,dark)
   q.rod(s*.16*k,.45*k,.06*k,s*.18*k,.085*k,-.048*k,.124*k,light)
   q.part('orb',s*.18*k,.07*k,.049*k,.166*k,.151*k,.35*k,dark)
   q.rod(s*.215*k,1.38*k,0,s*.27*k,1.71*k,.2*k,.123*k,light)
   q.rod(s*.27*k,1.71*k,.2*k,s*.21*k,2.01*k,.5*k,.098*k,dark)
   q.part('orb',s*.21*k,2.01*k,.49*k,.137*k,.186*k,.135*k,gold)
  }
  q.part('orb',0,1.18*k,0,.58*k,.81*k,.36*k,dark)
  if(dress)q.part('spire',0,.99*k,0,.78*k,.93*k,.69*k,light)
  q.part('orb',0,1.67*k,.051*k,.349*k,.456*k,.369*k,light)
  q.part('orb',0,1.79*k,-.018*k,.378*k,.29*k,.389*k,dark)
 }
 figure(-1.02,0,1.69,-Math.PI/2,false)
 figure(.97,.12,1.64,Math.PI/2,true)
 figure(-.13,-1.38,1.03,0,false)
 figure(.13,1.43,1.07,Math.PI,true)
 for(const s of [-1,1])for(let i=0;i<3;i++){
  const x=357+s*(5+i*2.39)*.74,z=-355+s*(5+i*2.39)*.67
  const q=art.place(x,h(x,z),z,.732+Math.PI)
  for(const j of [-1,1])q.cyl(j*.94,1.07,0,.085,2.53,dark)
  q.box(0,1.42,0,2.02,1.58,.09,'#514639')
  q.box(0,1.43,.06,1.87,1.44,.055,'#efe4d2')
  q.box(0,2,.11,1.87,.22,.045,'#963a2a')
  for(let j=0;j<6;j++)q.box(0,1.69-j*.138,.104,1.45,.042,.045,'#9f9588')
 }
}
function carriageGarden(art,h){
 for(const [x,z] of [[619,-195],[624,-193],[628,-191],[631,-218],[637,-217],[644,-199],[647,-195]]){
  const p=art.place(x,h(x,z),z)
  art.level('trees',460)
  p.cyl(0,1.39,0,.14,3.1,'#755139')
  for(const s of [-1,1])p.part('stone',s*.53,3.31,0,2.42,2.46,2.75,s<0?'#79983f':'#597635')
  art.level('land',450)
  for(const s of [-1,1])p.box(.32*s,.68,0,.066,1.62,.066,'#564434')
  p.box(0,1.3,0,.74,.081,.065,'#564434')
 }
 for(const [x,z] of [[626,-216],[641,-195]]){
  const p=art.place(x,h(x,z),z)
  art.level('lamps',510)
  p.cyl(0,2.08,0,.132,4.35,'#203935')
  for(const s of [-1,0,1]){
   const y=s?4.31:4.87
   p.rod(0,3.37,0,s*.64,y-.28,0,.062,'#203935')
   p.part('cup',s*.64,y,0,.52,.55,.52,'#ffeece',0,0,1)
   p.part('spire',s*.64,y+.41,0,.65,.31,.65,'#243935')
  }
 }
 art.level('land')
}
