import {terrainSurface} from './clearance.js?v=2125'

const {PI,cos,sin,hypot,atan2,max,min,ceil,abs}=Math
const ground=(height,x,z)=>terrainSurface(height,x,z)+.05

// The main model includes the halls, rear terrace and the station stairs.
// Keep the glazed passage and the two service gates outside that envelope.
export function kurzalCourt(art,height,r,p,b){
 const iron='#343337',rock='#c4ae89',cap='#907854',glass='#47515a'
 const at=(x,z,a=0)=>art.place(x,height(x,z),z,a)
 art.level('public',500)
 function fence(x,z,X,Z,type){
  const L=hypot(X-x,Z-z),a=atan2(Z-z,X-x),n=ceil(L/3.2),w=L/n
  for(let i=0;i<n;i++){
   const s=(i+.5)/n,f=at(x+(X-x)*s,z+(Z-z)*s,a)
   if(type==='wall'){
    f.box(0,.87,0,w+.03,3.25,.48,rock)
    f.box(0,2.54,0,w+.08,.13,.65,cap)
    for(let j=0;j<7;j++)f.box(0,j*.35,0,w,.017,.495,'#a38f75')
    continue
   }
   const stone=i%4===0&&type!=='gate'
   f.box(-w/2,1.06,0,stone?.55:.13,3.55,stone?.55:.13,stone?rock:iron)
   if(stone)f.box(-w/2,2.9,0,.71,.17,.71,cap)
   if(type!=='gate')f.box(0,-.08,0,w,1,.41,rock)
   for(const y of [.42,.76,2.11,2.5])f.box(0,y,0,w,.066,.075,iron)
   for(let j=0;j<10;j++){
    const u=w*((j+.5)/10-.5)
    f.box(u,1.51,0,.047,2.31,.05,iron)
    f.part('spire',u,2.71,0,.096,.25,.096,iron)
    if(j%2===0)for(const d of [-1,1]){
     f.rod(u,1.23,0,u+d*.23,1.51,0,.043,iron)
     f.rod(u,1.79,0,u+d*.23,1.51,0,.043,iron)
    }
   }
  }
 }
 fence(-111,-151,-114,-164)
 fence(-114,-171,-120,-188)
 fence(-114,-164,-109,-164,'gate')
 fence(-114,-171,-109,-171,'gate')
 fence(-17,-209,-20,-220,'gate')
 fence(-11,-212,-14,-221,'gate')
 fence(-17,-209,-26,-206,'wall')
 fence(-26,-206,-15,-172,'wall')
 const wing=art.place(-76.92,-38.15,-166,PI/2-.321)
 wing.box(0,1.84,0,38,5.2,3.5,'#c49864')
 wing.box(0,2.16,1.8,37.82,3.17,.16,glass)
 wing.box(0,4.35,1.97,38.4,.95,.85,'#d9a758')
 wing.box(0,4.89,.2,38.6,.17,4.72,'#745037')
 for(let i=-12;i<=12;i++)wing.box(i*1.55,2.16,1.92,.09,3.25,.11,'#633f31')
 wing.box(0,3,1.94,38,.08,.1,'#513831')
 musicShell(art,height)
 courtyard(art,height)
 southBridge(art,height,p[349][2])
 art.level('trees',860)
 for(const [x,z] of [[-85,-258],[-89,-246],[-71,-251],[-75,-240],[-62,-246],[-64,-232],[-73,-221],[-46,-249],[-33,-240],[-44,-228],[-26,-229],[-83,-220]]){
  const f=at(x,z)
  f.cyl(0,3.57,0,.47,8.5,'#63533f')
  for(let i=0;i<5;i++){
   const a=i*2.39+x,u=cos(a)*2.33,v=sin(a)*2.33
   f.rod(0,3.04,0,u,7,v,.19,'#5c4836')
   f.part('stone',u,7+i*.58,v,6.4,7.3,6.13,i%2?'#62813f':'#4f6d35',a)
  }
 }
 art.level('land',420)
 for(let i=0;i<3;i++){
  const f=at(-61+i*1.61,-242,-.12)
  f.box(0,.66,0,1.46,1.19,1.04,'#2b7053')
  f.box(0,1.32,0,1.55,.15,1.12,'#244d38')
 }
 art.level('land')
}

// The audience sees the open half of the wooden resonator. The outer skin
// and the ribs are separate, leaving room for the small door at the back.
function musicShell(art,height){
 art.identify('Музыкальная раковина')
 art.level('land',1050)
 const x=-106,z=-214,a=-.1,base=ground(height,x,z)+.14
 const f=art.place(x,base,z,a)
 const wood='#c5854e',trim='#dfa96d',stone='#d8c7a6',white='#fffdf7'
 const radius=7.2,stage=.91
 f.box(0,-.55,-3.3,15.85,2.9,6.85,stone)
 f.box(0,stage-.09,-3.25,15.24,.18,7.05,wood)
 for(let j=0;j<4;j++)f.box(0,.22*j+.08,.144,15.9,.211,.13,j%2?'#d9cbb4':'#cebea4')
 f.box(0,stage,.24,15.81,.1,.34,trim)
 // A slatted, curved wooden reflector with a subdued green outer cover.
 const rings=14
 for(let j=0;j<rings;j++){
  const a=(j+.5)*PI/(2*rings),r=radius*cos(a)
  const n=ceil(PI*r/.63)
  for(let i=0;i<n;i++){
   const t=(i+.5)*PI/n,b=-PI/2-t
   const q=f.frame(r*cos(t),stage+radius*sin(a),-r*sin(t),b)
   q.box(0,0,0,r*PI/n+.035,.23,.875,['#d79a60','#d69a62','#daa16a'][i%3],0,0,0,-a)
   q.box(0,.2,0,r*PI/n+.052,.15,.895,'#66806a',0,0,0,-a)
  }
 }
 const rim=f.frame(0,stage,0)
 for(let i=0;i<44;i++){
  const t=(i+.5)*PI/44
  for(const [r,w,h,c] of [[7.35,.21,.46,trim],[7.66,.55,.67,wood],[8.02,.18,.74,'#6b896d']])
   rim.box(r*cos(t),r*sin(t),0,r*PI/44+.026,w,h,c,0,t+PI/2)
  for(const r of [7.27,7.48,7.81,7.95])rim.box(r*cos(t),r*sin(t),.35,r*PI/44+.032,.075,.105,trim,0,t+PI/2)
 }
 for(let i=1;i<18;i++){
  if(i===9)continue
  const t=i*PI/18,q=f.frame(7.66*cos(t),stage+7.66*sin(t),.34)
  for(const [z,d,l,c] of [[.02,.54,.13,trim],[.14,.4,.18,wood],[.25,.31,.1,trim],[.309,.18,.05,'#463124']])
   q.part('cyl',0,0,z,d,l,d,c,0,0,0,PI/2)
 }
 const crest=f.frame(0,stage+7.63,.38)
 crest.box(0,.03,0,.68,.8,.2,trim)
 for(const side of [-1,1]){
  crest.part('orb',.34*side,.07,0,.22,.78,.19,stone)
  crest.rod(.22*side,.25,.12,0,-.29,.12,.06,wood)
  crest.rod(.2*side,-.19,.12,.2*side,.19,.12,.049,wood)
 }
 crest.box(0,.19,.11,.48,.066,.067,wood)
 f.box(0,stage+1,-6.76,.97,2,.18,'#714831')
 f.box(0,stage+1,-6.65,.78,1.91,.04,'#a87550')
 for(const h of [.53,.82,1.77])f.box(0,stage+h,-6.62,.71,.033,.04,'#805339')
 f.box(-.33,stage+.89,-6.6,.17,.044,.06,'#a9a6a2')
 // Pale figures flank the stage on tapered stone plinths.
 for(const side of [-1,1]){
  const q=f.frame(side*7.78,0,.62,-side*.22)
  for(const [y,s,h,c] of [[.1,1.24,.31,stone],[.68,.92,.94,'#c2ad8b'],[1.2,1.12,.17,stone],[1.34,.84,.14,white]])q.box(0,y,0,s,h,s,c)
  q.part('cup',0,1.96,0,.53,1.18,.48,white,0,0,0,PI)
  q.part('orb',.025,2.75,0,.55,.71,.4,white)
  q.cyl(0,3.12,0,.16,.23,white)
  q.part('orb',0,3.33,.025,.32,.43,.31,white)
  q.part('hedge',-.03,3.44,-.065,.39,.27,.35,'#eee9df')
  q.rod(-.23,2.92,.02,-.31,2.47,.13,.132,white)
  q.rod(.24,2.95,0,.31,2.55,.12,.136,white)
  q.rod(-.31,2.47,.13,.01,2.35,.26,.118,white)
  q.rod(.31,2.55,.12,-.08,2.59,.26,.121,white)
  q.rod(-side*.28,2.19,.27,side*.22,2.88,.29,.059,'#ebe4d6')
 }
 art.identify(null)
}

// The black entrance gate is visible from the station. Four wrought lyres
// fill its rectangular panels. They are part of the gates, not statues.
function courtyard(art,height){
 art.identify('Филармония')
 art.level('public',530)
 const iron='#22262b',brass='#9d8157',stone='#c3ae89'
 // Anchor the gate to the east stair from the landmark model. The pairs
 // of leaves flank the open centre, facing the old railway station.
 const court=art.place(-55,height(-55,-164),-164,-.321).frame(0,0,-1,-PI/2)
 const gate=court.frame(0,-1.17-18*.128,37+18*.54)
 for(const side of [-1,1]){
  const post=gate.frame(side*5.95,0,0)
  post.box(0,1.4,0,.69,3.92,.71,stone)
  post.box(0,3.45,0,.89,.27,.96,'#deceac')
  post.part('pyr',0,3.68,0,.88,.26,.87,stone)
  for(let k=0;k<2;k++){
   const f=gate.frame(side*(2.56+2.12*k),0,0)
   for(const u of [-1.04,1.04])f.box(u,1.41,0,.09,3.92,.12,iron)
   for(const y of [.14,.86,2.38,2.5,3.52])f.box(0,y,0,2.15,.062,.07,iron)
   for(let i=-5;i<=5;i++)f.box(.178*i,.48,0,.029,.79,.035,iron)
   for(let i=-3;i<=3;i++)f.box(.278*i,3.01,0,.026,1.04,.034,iron)
   for(const d of [-1,1]){
    const points=[[.18,1.02],[.55,1.14],[.78,1.34],[.68,1.72],[.57,1.98],[.63,2.19],[.81,2.25]]
    for(let i=1;i<points.length;i++){
     const [u,v]=points[i-1],[U,V]=points[i]
     f.rod(d*u,v,.01,d*U,V,.01,.057,iron)
    }
    for(const [u,v] of [[.81,2.25],[.81,1.14]])f.part('orb',u*d,v,.01,.156,.16,.12,iron)
   }
   for(let i=-2;i<=2;i++)f.box(.16*i,1.59,.03,.032,1.04,.05,iron)
   for(const y of [1.09,2.1])f.box(0,y,.02,1.24,.057,.05,iron)
   f.part('orb',0,1.09,.033,.16,.16,.105,brass)
  }
  for(let i=0;i<10;i++){
   const u=i*.15,v=u+.15
   const top=t=>4.05-.54*(t/1.5)**2
   gate.rod(u*side,top(u),0,v*side,top(v),0,.068,iron)
   gate.box(u*side,3.52,0,.027,(top(u)-3.5)*2,.041,iron)
  }
  gate.box(side*.69,3.11,0,1.43,.073,.08,iron)
  gate.box(side*.69,2.47,0,1.43,.073,.08,iron)
  for(let j=1;j<6;j++)gate.box(side*.25*j,2.78,0,.033,.6,.044,iron)
 }
 art.identify(null)
 // Short stretches of the path to the stage and the side court. The
 // benches look into the open space, with their backs to the flower beds.
 art.level('land',570)
 for(const [x,z,a] of [[-113,-196,-PI/2],[-113,-187,-PI/2],[-92,-175,PI/2],[-92,-169,PI/2]]){
  const f=art.place(x,ground(height,x,z),z,a)
  for(const s of [-1,1]){
   f.box(s*.86,.23,0,.09,.48,.52,iron)
   f.rod(s*.86,.3,-.23,s*.86,1.04,-.34,.074,iron)
   f.rod(s*.86,.48,.16,s*.86,.68,.12,.043,iron)
   f.box(s*.86,.68,-.04,.11,.064,.51,iron)
  }
  for(let i=0;i<5;i++)f.box(0,.49,-.2+i*.105,2.12,.052,.088,'#835637')
  for(let i=0;i<4;i++)f.box(0,.65+.112*i,-.3-.016*i,2.12,.09,.046,'#865739')
  f.seat(-.42,.52,.03);f.seat(.42,.52,.03)
  art.level('trees',550)
  for(let k=-2;k<=2;k++)f.part('hedge',.64*k,.36,-1.04,1.02,.83,.94,k%2?'#4b773a':'#5c8546')
  art.level('land',570)
 }
}

// Path 469 spans Vokzalnaya from the fairground. The footway is continuous:
// retain the slope towards the northern landing and the long deck boards.
function northSpan(height,roads){
 const path=roads[457][2],i=path.findIndex((x,j)=>j%2===0&&x===-58&&path[j+1]===-281)
 if(i<0)throw Error('Vokzalnaya alignment changed')
 const x=-65,z=-307,dx=-9,dz=41,L=hypot(dx,dz),ux=dx/L,uz=dz/L
 const rx=path[i+2]-path[i],rz=path[i+3]-path[i+1]
 const center=L*((path[i]-x)*rz-(path[i+1]-z)*rx)/(dx*rz-dz*rx)
 const start=center-7.6,end=center+7.6,length=L+2.7
 const point=t=>[x+ux*t,z+uz*t]
 const lower=ground(height,x,z),upper=ground(height,...point(length))
 const rise=max(...[-4,-2,0,2,4].map(t=>ground(height,...point(center+t))))+5.52
 const lowerDeck=rise-.36,upperDeck=rise+.36
 function top(t){
  if(t<=start)return lower+(lowerDeck-lower)*max(0,t)/start
  if(t>=end)return upperDeck+(upper-upperDeck)*min(1,(t-end)/(length-end))
  return lowerDeck+(upperDeck-lowerDeck)*(t-start)/(end-start)
 }
 function at(a,b,margin=0){
  if(a< -81||a> -59||b< -312||b> -258)return
  const t=ux*(a-x)+uz*(b-z),w=abs(uz*(a-x)-ux*(b-z))
  if(t<-.001||t>length+.001||w>1.5+margin)return
  return {y:top(t),walk:w<1.14}
 }
 return {x,z,point,top,at,start,end,length,angle:atan2(dz,dx)}
}

export function kurzalDecks(height,roads){
 const north=northSpan(height,roads)
 return {
  // Only the abutments and approaches obstruct vehicles below the span.
  underpass(x,z){
   const deck=north.at(x,z,.7)
   return !!deck&&deck.y-ground(height,x,z)>4.35
  },
  at(x,z,margin=0){
  // The other footbridge crosses the promenade at roof height. Leave
  // the pedestrian corridor beneath it open in the ground clearance grid.
  if(x>-43&&x< -31&&z> -100&&z< -91){
   const line=roads[159][2],t=(x-line[6])/(line[4]-line[6])
   const axis=line[7]+t*(line[5]-line[7])
   if(abs(z-axis)<2.8)return {y:ground(height,x,z),walk:true}
  }
  return north.at(x,z,margin)
 }}
}

export function kurzalBridge(art,height,roads){
 const {x,z,point,top,at,start,end,length,angle}=northSpan(height,roads)
 const p=art.place(x,0,z,angle)
 const iron='#555f65',bright='#8c999c',tread='#95745f',stone='#b6a68a'
 art.identify('Мостик вздохов')
 art.level('land',1120)
 const span=end-start,slope=atan2(top(end)-top(start),span)
 function rail(a,b,side){
  const w=side*1.32
  for(const h of [.13,.89,1.05])p.rod(a,top(a)+h,w,b,top(b)+h,w,h===1.05?.088:.053,iron)
  const n=ceil((b-a)/1.65)
  for(let i=0;i<=n;i++){
   const t=a+(b-a)*i/n
   p.box(t,top(t)+.51,w,.064,1.09,.078,iron)
  }
 }
 for(const side of [-1,1]){
  const w=side*1.32
  rail(start,end,side)
  // Wrought scrolling, including the row of small eyes below the handrail.
  const n=12,step=span/n
  for(let i=0;i<n;i++){
   const t=start+(i+.5)*step,g=p.frame(t,top(t),w)
   for(const s of [-1,1]){
    const u=s*.31
    g.part('cyl',u,.97,0,.142,.03,.142,iron,0,0,0,PI/2)
    g.part('cyl',u,.97,side*.019,.107,.012,.107,'#a1aaab',0,0,0,PI/2)
    for(const d of [-1,1]){
     let x=0,y=.51
     for(let j=1;j<=11;j++){
      const a=j*.58,r=.29-j*.022
      const X=s*(.29+r*sin(a)),Y=.51+d*(.29-r*cos(a))
      g.rod(x,y,0,X,Y,0,.031,bright)
      x=X;y=Y
     }
     g.rod(s*.18,.51+d*.25,0,s*.59,.51+d*.28,0,.042,iron)
    }
   }
  }
  for(const h of [-.17,-.98])p.rod(start,top(start)+h,w,end,top(end)+h,w,.143,iron)
  for(let i=0;i<10;i++){
   const u=start+i*span/10,v=u+span/10
   p.rod(u,top(u)-.96,w,v,top(v)-.18,w,.077,iron)
   p.rod(u,top(u)-.18,w,v,top(v)-.96,w,.077,iron)
   if(side===1)p.box(u,top(u)-.35,0,.095,.19,2.78,iron)
  }
  for(const [a,b] of [[0,start],[end,length]]){
   rail(a,b,side)
   const n=ceil((b-a)/1.4)
   for(let i=0;i<=n;i++){
    const t=a+(b-a)*i/n
    p.box(t,top(t)+.47,w,.06,.93,.07,bright)
   }
   for(const t of [a,b]){
    const y=ground(height,...point(t)),h=max(0,top(t)-y)
    p.box(t,y+h/2-.18,w,.8,h+.57,.57,stone)
    p.box(t,top(t)+.17,w,.92,.26,.63,'#d2c5ab')
   }
  }
 }
 p.box((start+end)/2,(top(start)+top(end))/2-.19,0,hypot(span,top(end)-top(start)),.22,2.78,iron,0,slope)
 for(let i=0;i<13;i++){
  const w=(i-6)*.2
  for(let j=0;j<4;j++){
   const a=start+j*span/4,b=a+span/4,t=(a+b)/2
   p.box(t,top(t)-.05,w,span/4/cos(slope)-.008,.1,.194,i%3?tread:'#a1846b',0,slope)
  }
 }
 for(const [a,b] of [[0,start],[end,length]]){
  const n=ceil((b-a)/.68)
  for(let i=0;i<n;i++){
   const u=a+(b-a)*i/n,v=u+(b-a)/n,t=(u+v)/2
   const y=ground(height,...point(t)),h=max(0,top(t)-y)
   p.box(t,y+h/2-.33,0,v-u+.012,h+.53,2.81,stone)
   p.box(t,top(t)-.058,0,hypot(v-u,top(v)-top(u))+.01,.116,2.86,'#b5a99a',0,atan2(top(v)-top(u),v-u))
  }
 }
 art.identify(null)
 // Trees on both banks, with the bridge and its approaches kept clear.
 art.level('trees',1020)
 for(const [tx,tz] of [[-21,-248],[-24,-255],[-35,-261],[-46,-266],[-53,-270],[-62,-269],[-84,-276],[-93,-280],[-103,-284],[-90,-319],[-82,-310],[-79,-299],[-62,-302],[-57,-295],[-48,-297],[-23,-280],[-12,-270]]){
  if(at(tx,tz,3.5))continue
  const q=art.place(tx,height(tx,tz),tz),h=9.8+2.17*sin(tx)
  q.cyl(0,h*.36,0,.41,h*.74,'#6d5141')
  if(tx%3){
   for(let k=0;k<5;k++){
    const w=(6-k*.91)*h/10
    q.part('spire',0,h*(.41+k*.134),0,w,h*.39,w,k%2?'#2f5945':'#37654d')
   }
  }else for(let k=0;k<5;k++){
   const b=2.41*k
   q.part('hedge',1.88*cos(b),h*.63+.62*k,1.88*sin(b),5.1,5.62,5.26,k%2?'#4e7037':'#608143')
  }
 }
 return {points:[0,start,end,length].map(point),width:2.32,y:(x,z)=>at(x,z)?.y}
}

// These walks are on the west apron and remain west of the service drive.
// They have no fixed deck height, so the ordinary ground and walls still apply.
export function kurzalWalks(){
 return [
  {points:[[-110,-205],[-110,-191],[-106,-178],[-105,-168]],width:2.5,spacing:8},
  {points:[[-101,-205],[-103,-192],[-101,-178],[-97,-167]],width:2.5,spacing:9}
 ]
}

// The southern bridge is high above the storefronts on Karl Marx. Its
// open truss has a shallow, bowed lower chord and a straight timber deck.
function southBridge(art,height,path){
 const [x,z,X,Z]=path,length=hypot(X-x,Z-z),angle=atan2(Z-z,X-x)
 const y=ground(height,X,Z)+6.4
 const f=art.place(x,y,z,angle)
 const iron='#545f65',wood='#7b5c46',edge='#828c8e'
 art.identify('Мостик уединения')
 art.level('land',1060)
 for(let i=0;i<14;i++)f.box(length*.5,-.08,(i-6.5)*.19,length,.16,.192,i%3?wood:'#9a795e')
 for(const side of [-1,1]){
  const w=side*1.32
  for(const h of [-.21,.14,.92,1.08])f.box(length*.5,h,w,length,.065,.08,iron)
  for(let i=0;i<=12;i++){
   const a=i*length/12
   f.box(a,.51,w,.073,1.13,.08,iron)
   if(i===12)continue
   const b=a+length/12
   for(const s of [-1,1]){
    const u=(a+b)/2+s*.31
    f.rod(u,.24,w,u,.8,w,.035,edge)
    f.rod(u,.24,w,u+s*.26,.5,w,.043,edge)
    f.rod(u,.8,w,u+s*.26,.5,w,.043,edge)
    f.part('cyl',u,.53,w,.18,.04,.18,iron,0,0,0,PI/2)
   }
  }
  const bottom=t=>-.44-1.96*sin(PI*t/length)
  for(let i=0;i<12;i++){
   const a=i*length/12,b=(i+1)*length/12
   for(const h of [-.13,.12])f.rod(a,bottom(a)+h,w,b,bottom(b)+h,w,.085,iron)
   f.rod(a,-.2,w,a,bottom(a),w,.095,edge)
   f.rod(a,-.2,w,b,bottom(b),w,.09,iron)
   if(side===1)f.box(a,-.24,0,.095,.15,2.64,iron)
  }
 }
 // At the ends, the elevated structure is seated on solid stone piers.
 for(const t of [0,length]){
  const [u,,v]=f.world(t,0,0),h=y-ground(height,u,v)
  f.box(t,-h/2-.24,0,1.36,h+.12,3.09,'#bcaa8c')
  f.box(t,-.26,0,1.52,.23,3.19,'#d2bfa2')
 }
 art.identify(null)
}
