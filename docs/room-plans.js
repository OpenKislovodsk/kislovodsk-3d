import * as T from './three.module.min.js'
import {cells,hash,opening,roomKit,tau} from './room-kit.js?v=21323'

// Three interiors after visitors' photographs. The furnishing and the colours
// follow the pictures, the sizes and the exact order of things are estimates.
const {cos,sin,PI,max,min,hypot}=Math
const say=(...text)=>text
const inRect=(x,z,[l,t,r,b],m)=>x>l+m&&x<r-m&&z>t+m&&z<b-m

function windowIn(k,h,{frame=0x6b3a20,bars=2,rungs=2,top=null}={}){
 const z=.26,base=h.y,spring=h.arch?h.y+h.h-h.w/2:h.y+h.h,rise=h.arch?h.w/2:0
 for(const s of [-1,1])k.box('wood',h.at+s*(h.w/2-.05),(base+spring)/2,z,.1,spring-base,.12,frame)
 k.box('wood',h.at,base+.05,z,h.w,.1,.12,frame)
 for(let i=1;i<=bars;i++){
  const u=-h.w/2+h.w*i/(bars+1),v=h.arch?Math.sqrt(max(0,(h.w/2)**2-u*u)):0
  k.box('wood',h.at+u,(base+spring+v)/2,z,.055,spring+v-base,.08,frame)
 }
 for(let i=1;i<=rungs;i++)k.box('wood',h.at,base+(spring-base)*i/(rungs+(h.arch?0:1)),z,h.w,.055,.08,frame)
 if(rise)for(let i=0;i<10;i++){const a=PI*(i+.5)/10;k.box('wood',h.at+cos(a)*(h.w/2-.05),spring+sin(a)*(h.w/2-.05),z,h.w*.17,.1,.12,frame,[0,0,a+PI/2])}
 k.put('glass',new T.ShapeGeometry(opening(h),10),0,0,z)
 k.box('marble',h.at,base-.04,-.06,h.w+.24,.08,.36,0xffffff)
 if(top)top(k,h,spring,z)
}
function chandelier(k,x,y,z,{arms=8,r=.62,metal=0x3b332a,crystal=false}={}){
 const c=k.at(x,y,z)
 c.tube('polish',0,.75,0,.018,.018,1.5,metal,6);c.lathe('polish',0,-.32,0,[[.01,0],[.1,.08],[.05,.2],[.13,.32],[.04,.46],[.02,.6]],metal,12)
 for(let i=0;i<arms;i++){
  const a=tau*i/arms,p=[cos(a)*r,.02,sin(a)*r]
  c.rod('polish',[0,-.12,0],[p[0]*.6,-.2,p[2]*.6],.014,metal);c.rod('polish',[p[0]*.6,-.2,p[2]*.6],p,.014,metal)
  c.tube('polish',p[0],.03,p[2],.055,.03,.05,metal,8);c.tube('plain',p[0],.1,p[2],.017,.017,.12,0xf4ecd8,6)
  c.ball('glow',p[0],.2,p[2],.036,0xffe2ae,1.5,8)
  if(crystal)for(let j=0;j<4;j++)c.put('polish',new T.OctahedronGeometry(.03),p[0]*(1-j*.22),-.12-.05*j,p[2]*(1-j*.22),.7,1.5,.7,0xf4f8ff)
 }
 if(crystal)for(let j=0;j<18;j++){const a=tau*j/18;c.put('polish',new T.OctahedronGeometry(.03),.24*cos(a),-.38-.05*(j%3),.24*sin(a),.7,1.6,.7,0xffffff)}
}
function palm(k,x,z,size=1,seed=0){
 const c=k.at(x,0,z);c.shadow(0,0,1.5*size,1.5*size)
 c.lathe('polish',0,0,0,[[.01,.02],[.23,.02],[.3,.5],[.33,.52],[.28,.52],[.27,.46],[.01,.46]],0xf1efe8)
 c.tube('plain',0,.47,0,.27,.27,.02,0x3b2a1c,14);c.tube('wood',0,.75*size,0,.035,.06,.65*size,0x6e5434,8)
 const tri=[]
 for(let i=0;i<11;i++){
  const a=i*2.4+seed,reach=(.75+.4*hash(i+seed))*size,rise=(.75+.75*hash(i*3+seed))*size,at=u=>[cos(a)*reach*u,1.02*size+rise*sin(u*2.2)*.7-.35*u*u*size,sin(a)*reach*u]
  for(let j=0;j<9;j++){
   const p=at((j+.5)/9),q=at((j+1.1)/9),s=.27*size*sin(PI*(j+1.6)/11)
   for(const side of [-1,1])tri.push([p,q,[q[0]-sin(a)*s*side+cos(a)*.08,q[1]-s*.32,q[2]+cos(a)*s*side+sin(a)*.08]])
  }
 }
 c.faces('leaf',tri,0x3f7a35)
}
function bench(k,x,z,ry=0,w=1.5,color=0x7a4a2a){
 const c=k.at(x,0,z,ry);c.shadow(0,0,w+.4,.9)
 for(let i=0;i<3;i++)c.box('wood',0,.45,-.15+i*.15,w,.045,.13,color)
 for(const s of [-1,1]){c.box('wood',s*(w/2-.12),.22,0,.07,.44,.4,color);c.box('wood',s*(w/2-.12),.12,0,.05,.05,.34,color)}
}
function door(k,at,w=1.15,h=2.45,color=0x6b2f1b,arch=0){
 k.box('wood',at,h/2,-.02,w,h,.08,color);k.box('wood',at,h/2,-.065,.02,h-.06,.03,0x2a140c)
 for(const s of [-1,1]){
  for(const [y,p] of [[h*.27,h*.36],[h*.72,h*.42]])k.box('wood',at+s*w/4,y,-.075,w/2-.2,p,.03,color)
  k.box('wood',at+s*(w/2+.06),h/2,-.03,.12,h+.12,.12,color);k.ball('polish',at+s*.09,h*.44,-.12,.03,0xcfa75a,1,8)
 }
 k.box('wood',at,h+.06,-.03,w+.24,.12,.12,color)
 if(arch)for(let i=0;i<14;i++){const a=PI*(i+.5)/14;k.box('marble',at+cos(a)*arch,h+.12+sin(a)*arch,-.02,arch*.235,.13,.1,0xf6f3ec,[0,0,a+PI/2])}
}
function rope(k,points){
 for(const [i,[x,z]] of points.entries()){
  k.tube('polish',x,.45,z,.018,.018,.9,0xc79d4d,8);k.tube('polish',x,.02,z,.13,.15,.04,0xc79d4d,14);k.ball('polish',x,.93,z,.035,0xc79d4d,1,8)
  if(i){const [u,v]=points[i-1];let last;for(let j=0;j<=8;j++){const s=j/8,p=[u+(x-u)*s,.84-.28*4*s*(1-s),v+(z-v)*s];if(last)k.rod('plain',last,p,.016,0x8e2a2c,5);last=p}}
 }
}

export function narzanGallery(){
 const labels=['СУЛЬФАТНЫЙ|ХОЛОДНЫЙ','СУЛЬФАТНЫЙ|ТЁПЛЫЙ','ДОЛОМИТНЫЙ|ХОЛОДНЫЙ','ДОЛОМИТНЫЙ|ТЁПЛЫЙ']
 const art=[...labels.map((l,i)=>cells.text(l.split('|'),'#f7f3ea',i%2?'#a02824':'#28538f')),...Array.from({length:12},(_,i)=>cells.landscape(i+1)),...Array.from({length:8},(_,i)=>cells.photo(i+4)),cells.text(['НАРЗАНЪ'],'#cfc6b4','#4d4435')]
 const k=roomKit({floorPattern:'stoneFloor',gloss:85,art}),L=42,W=4.6,H=5.4,end=[50,8.2]
 const [cx,R]=end,inner=R*cos(PI/8),mouth=3.6
 k.box('floor',L/2+.2,-.1,0,L+.4,.2,2*W+.8,0xf2ede4)
 for(const s of [-1,1])k.box('polish',L/2,.004,s*(W-.75),L-1.4,.008,.24,0x35322f)
 for(let i=0;i<9;i++)k.box('polish',3+i*4.6,.004,0,.16,.008,2*W-1.8,0x35322f)
 const arches=Array.from({length:10},(_,i)=>({at:2.6+i*4.1,y:.55,w:1.75,h:3.55,arch:true}))
 const south=k.wall('marble',[0,W],[L,W],H,0xffffff,arches)
 for(const h of arches){
  windowIn(south,h,{bars:2,rungs:3})
  for(let i=0;i<16;i++){const a=PI*(i+.5)/16;south.box('marble',h.at+cos(a)*1.02,h.y+h.h-h.w/2+sin(a)*1.02,-.03,.22,.17,.1,0xfbf8f1,[0,0,a+PI/2])}
  for(const s of [-1,1])south.box('marble',h.at+s*1.02,h.y+1.3,-.03,.17,2.7,.1,0xfbf8f1)
 }
 const north=k.wall('marble',[L,-W],[0,-W],H,0xffffff)
 for(const at of [6,18,30,38]){door(north,at,1.3,2.55,0x6b2f1b,.86)}
 for(let i=0;i<10;i++)for(const y of [1.65,2.5]){const at=[9.5,10.9,12.3,13.7,21.6,23,24.4,25.8,33.2,34.6][i];north.picture(at,y,-.05,1.02,.7,4+(i+(y>2?5:0))%12,0x4a2f1c,[PI])}
 const west=k.wall('marble',[0,-W],[0,W],H,0xffffff);door(west,W,1.7,2.8,0x6b2f1b,1.1)
 for(const s of [-1,1]){west.picture(W+s*2.6,2,-.05,1.2,.95,16+(s+1)/2,0x4a2f1c,[PI])}
 // White ceiling with a cornice, two rows of beams at the rotunda.
 k.box('plain',L/2,H+.1,0,L+.5,.2,2*W+1,0xf6f4ee)
 for(const s of [-1,1]){k.box('plain',L/2,H-.1,s*(W-.12),L,.2,.24,0xffffff);k.box('plain',L/2,H-.24,s*(W-.06),L,.1,.12,0xffffff);k.box('marble',L/2,.12,s*(W-.03),L,.24,.06,0x8f877b)}
 for(let i=0;i<5;i++)chandelier(k,5+i*8,H-1.45,0,{arms:8,r:.55})
 // Rotunda over the spring.
 const corner=i=>[cx+R*cos(PI/8+i*PI/4),R*sin(PI/8+i*PI/4)]
 k.put('floor',new T.CircleGeometry(R+.3,8),cx,-.001,0,1,1,1,0xe6dfd4,[-PI/2,0,PI/8])
 for(let i=0;i<8;i++){
  const a=corner(i+1),b=corner(i)
  if(i===3){
   for(const s of [-1,1])k.wall('marble',s<0?[a[0],-inner*Math.tan(PI/8)]:[b[0],mouth],s<0?[a[0],-mouth]:[b[0],inner*Math.tan(PI/8)],H,0xffffff)
   continue
  }
  const side=hypot(a[0]-b[0],a[1]-b[1]),holes=[.27,.73].map(u=>({at:side*u,y:.6,w:1.85,h:3.6,arch:true}))
  const wall=k.wall('marble',a,b,H,0xf3efe6,holes)
  for(const h of holes)windowIn(wall,h,{bars:2,rungs:3})
 }
 for(let i=0;i<8;i++){
  const a=PI/8+i*PI/4,x=cx+5.3*cos(a),z=5.3*sin(a)
  k.tube('marble',x,2.6,z,.13,.15,5.2,0xe9c39a,14);k.lathe('plain',x,4.75,z,[[.14,0],[.2,.1],[.17,.2],[.3,.42],[.3,.5]],0xfffaf0,12);k.lathe('plain',x,0,z,[[.26,0],[.26,.14],[.17,.26]],0xd9d0c0,12);k.shadow(x,z,.8,.8)
  const p=cx+(R+.3)*cos(a),q=(R+.3)*sin(a),a2=a+PI/4,n=[cx+(R+.3)*cos(a2),(R+.3)*sin(a2)],r=3.1,u=[cx+r*cos(a),r*sin(a)],v=[cx+r*cos(a2),r*sin(a2)]
  k.faces('leaf',[[[p,H,q],[n[0],H,n[1]],[v[0],H,v[1]]],[[p,H,q],[v[0],H,v[1]],[u[0],H,u[1]]]],0xf2efe7)
  k.faces('leaf',[[[u[0],H,u[1]],[v[0],H,v[1]],[v[0],H+.7,v[1]]],[[u[0],H,u[1]],[v[0],H+.7,v[1]],[u[0],H+.7,u[1]]]],0xffffff)
  // Skylight of coloured panes.
  for(let j=0;j<3;j++){
   const f=(s,t)=>{const e=3.1*s/3;return [cx+e*(cos(a)*(1-t)+cos(a2)*t),H+.7,e*(sin(a)*(1-t)+sin(a2)*t)]}
   k.faces('stained',[[f(j,0),f(j+1,0),f(j+1,1)],[f(j,0),f(j+1,1),f(j,1)]],[0xf3e3b0,0x8fc3e6,i%2?0x5b86c9:0xd98a72][j])
   k.rod('polish',f(j+1,0),f(j+1,1),.03,0x6c6a64);if(j===2)k.rod('polish',f(0,0),f(3,0),.03,0x6c6a64)
  }
  // Marble parapet, planting and the glass over the well.
  const wall=3.95,sx=cx+wall*cos(a+PI/8)*cos(PI/8),sz=wall*sin(a+PI/8)*cos(PI/8),turn=-(a+PI/8)+PI/2,s=k.at(sx,0,sz,turn),w=2*wall*sin(PI/8)
  s.box('marble',0,.45,0,w,.9,.22,0xd08a70);s.box('marble',0,.95,0,w+.14,.12,.42,0xfffdf6);s.box('plain',0,.06,.13,w,.12,.05,0x4a322a)
  k.box('marble',cx+wall*cos(a),.47,wall*sin(a),.3,.94,.3,0xf5f1e8,[0,-a,0])
  for(let j=0;j<10;j++){
   const b=a+PI/4*(j+.5)/10,e=3.05+.45*hash(i*13+j),h=.35+.4*hash(i*7+j),px=cx+e*cos(b),pz=e*sin(b),tri=[]
   for(let l=0;l<7;l++){const c=l*.9+j,t=.17+.14*hash(l+j);tri.push([[px,.3,pz],[px+cos(c)*t,.3+h,pz+sin(c)*t],[px+cos(c+.55)*t*.7,.3+h*.6,pz+sin(c+.55)*t*.7]])}
   k.faces('leaf',tri,[0x3d7a34,0x55923f,0x2f6330][j%3])
  }
 }
 k.tube('plain',cx,.16,0,3.8,3.8,.3,0x3a2b1e,8,[0,PI/8,0]);k.tube('marble',cx,.42,0,2.72,2.72,.84,0xb9b3a3,6,[0,0,0],true)
 k.lathe('marble',cx,.84,0,[[2.2,-.1],[2.2,.04],[2.85,.04],[2.85,-.12]],0xe9e4d8,6)
 const s=k.at(cx,.5,-2.42,PI);s.picture(0,.02,0,1.5,.4,24,null)
 const apex=[cx,2.75,0],low=Array.from({length:6},(_,i)=>[cx+2.5*sin(i*tau/6),.9,2.5*cos(i*tau/6)]),high=Array.from({length:6},(_,i)=>[cx+1.75*sin((i+.5)*tau/6),1.95,1.75*cos((i+.5)*tau/6)])
 for(let i=0;i<6;i++){
  const j=(i+1)%6,edges=[[low[i],high[i]],[low[j],high[i]],[high[i],high[j]],[high[i],apex],[low[i],low[j]]]
  k.faces('glass',[[low[i],low[j],high[i]],[high[i],low[j],high[j]],[high[i],high[j],apex]]);for(const [a,b] of edges)k.rod('polish',a,b,.028,0xb9c0c2)
 }
 k.lathe('polish',cx,2.72,0,[[.14,0],[.2,.05],[.05,.14],[.09,.3],[.03,.46],[.02,.6]],0x8a7a58,14);k.ball('glow',cx,3.4,0,.09,0xffecc4)
 // Drinking columns: octagonal marble, taps on four sides, a lamp in a vase.
 const spots=[14,20,26,32]
 for(const [i,x] of spots.entries()){
  const c=k.at(x,0,-.4);c.shadow(0,0,2.3,2.3)
  c.tube('polish',0,.42,0,.34,.42,.84,0xeeebe3,8,[0,PI/8,0]);c.lathe('polish',0,.8,0,[[.3,0],[.8,.05],[.84,.18],[.78,.18],[.72,.1],[.3,.09]],0xf6f4ee,8)
  c.tube('polish',0,1.27,0,.4,.36,.76,0xf4f1ea,8,[0,PI/8,0]);c.tube('polish',0,1.68,0,.46,.46,.06,0xffffff,8,[0,PI/8,0])
  c.lathe('polish',0,1.71,0,[[.08,0],[.12,.02],[.07,.08],[.17,.3],[.18,.42],[.08,.6],[.1,.66]],i%2?0xe8e2d6:0x6e1f2a,18);c.lathe('polish',0,1.71,0,[[.176,.27],[.186,.36],[.184,.43]],i%2?0x6e1f2a:0xefe4cb,18)
  c.lathe('leaf',0,2.36,0,[[.33,0],[.25,.14],[.15,.36]],0xf7e6c4,18);c.ball('glow',0,2.44,0,.08,0xffe0a4)
  for(let t=0;t<4;t++){
   const f=c.at(0,0,0,t*PI/2)
   f.rod('polish',[0,1.2,.36],[0,1.2,.5],.026,0x9b9fa1,8);f.rod('polish',[0,1.2,.49],[0,1.12,.51],.02,0x9b9fa1,8);f.rod('polish',[-.05,1.27,.44],[.05,1.27,.44],.012,0x2c2c2e,6)
   f.picture(0,1.48,.372,.4,.24,i,null)
  }
 }
 for(let i=0;i<9;i++)bench(k,4.65+i*4.1,W-.5,0,1.35)
 for(const [i,x] of [2.6,10.8,19,27.2,35.4].entries())palm(k,x,W-.75,1.15,i*2)
 for(let i=0;i<5;i++)palm(k,cx+6.9*cos(-1+i*.5),6.9*sin(-1+i*.5),1.3,i+7)
 // Pool with a statue and river stones at the far end.
 const pool=k.at(5.4,0,-.3);pool.shadow(0,0,5,5)
 pool.lathe('marble',0,0,0,[[2.05,.02],[2.05,.3],[2.3,.32],[2.36,.3],[2.36,.02]],0xe4ded2,40)
 const st=pool.at(-1.75,0,-.55);st.box('marble',0,.45,0,.72,.9,.72,0xc99a86);st.box('marble',0,.94,0,.8,.09,.8,0xf1ece0)
 st.lathe('polish',0,.98,0,[[.01,0],[.25,0],[.24,.1],[.18,.5],[.2,.82],[.14,1.02],[.17,1.22],[.17,1.34],[.06,1.43],[.05,1.5]],0xefece4,18)
 for(let i=0;i<14;i++){const a=i*tau/14;st.rod('polish',[.24*cos(a),1,.24*sin(a)],[.17*cos(a+.3),1.85,.17*sin(a+.3)],.022,0xe6e2d8,5)}
 st.ball('polish',0,2.6,.02,.105,0xefece4,1.22);st.ball('polish',0,2.65,-.06,.1,0xe2ddd2,1)
 st.rod('polish',[-.17,2.28,0],[-.27,1.98,.1],.045,0xefece4,8);st.rod('polish',[-.27,1.98,.1],[-.08,1.84,.24],.036,0xefece4,8)
 st.rod('polish',[.17,2.28,0],[.28,2.02,.08],.045,0xefece4,8);st.rod('polish',[.28,2.02,.08],[.1,1.86,.26],.036,0xefece4,8)
 st.lathe('polish',0,1.76,.3,[[.05,0],[.1,.08],[.09,.18],[.05,.24],[.07,.29]],0xe9c9a8,14)
 for(let i=0;i<14;i++){const a=hash(i)*2.8-2.9;pool.ball('polish',-1.55+.65*cos(a)*(1+hash(i+3)*.4),.3,-.2+.75*sin(a)+.4*hash(i+8),.1+.14*hash(i+5),[0x8d8f90,0xb5aa98,0x6b6d70][i%3],.62,10)}
 return {kit:k,start:[42.5,1.4,-PI/2-.05],sky:'park',sun:[-.25,.62,.74],bounds:[-1,-9,59,9],height:6.3,
  rooms:[[0,-W,L+1,W]],round:[[cx,0,inner]],bridge:[[L-1,-mouth,L+2,mouth]],
  blocks:{rects:[],circles:[[cx,0,4.35],[5.4,-.3,2.65],...spots.map(x=>[x,-.4,1]),...Array.from({length:8},(_,i)=>[cx+5.3*cos(PI/8+i*PI/4),5.3*sin(PI/8+i*PI/4),.35]),...[2.6,10.8,19,27.2,35.4].map(x=>[x,W-.75,.55]),...Array.from({length:5},(_,i)=>[cx+6.9*cos(-1+i*.5),6.9*sin(-1+i*.5),.5])]},
  lamps:[[10,3.6,0],[26,3.6,0],[cx,4.2,0]],
  water:[{x:cx,y:.62,z:0,r:2.15,bubbles:true},{x:5.4,y:.24,z:-.3,r:2.05}],
  people:[[22.1,.9,-2.2,0,.2,'drink'],[17.5,-2.9,.3,1,.55,'look'],[29.6,2.4,2.6,0,.8,'idle'],[45.7,-1.5,PI/2,1,.1,'look'],[45.45,.9,PI/2+.3,0,.45,'camera'],[34.2,-1,-1.4,1,.8,'drink']],
  spots:[
   ...spots.map((x,i)=>({x,z:-.4,y:1.35,r:2.3,pour:true,title:[
    say('Сульфатный нарзан, холодный','Sulphate Narzan, cold','硫酸盐型纳尔赞矿泉水（冷）','Sülfatlı Narzan, soğuk'),say('Сульфатный нарзан, тёплый','Sulphate Narzan, warm','硫酸盐型纳尔赞矿泉水（温）','Sülfatlı Narzan, ılık'),
    say('Доломитный нарзан, холодный','Dolomite Narzan, cold','白云石型纳尔赞矿泉水（冷）','Dolomitli Narzan, soğuk'),say('Доломитный нарзан, тёплый','Dolomite Narzan, warm','白云石型纳尔赞矿泉水（温）','Dolomitli Narzan, ılık')][i],
    text:say('Краны есть с каждой стороны колонки. Подставьте стакан.','There are taps on every side of the column. Fill a glass.','柱子四面都有水龙头。接一杯尝尝吧。','Sütunun her yanında musluk var. Bardağınızı doldurun.')})),
   {x:cx,z:0,y:1.3,r:6.6,title:say('Источник нарзана','The Narzan spring','纳尔赞泉眼','Narzan kaynağı'),text:say('Под шестигранным стеклянным куполом виден источник, вокруг которого вырос курорт. Вода бурлит от природного углекислого газа.','The spring that gave rise to the resort lies under the six-sided glass dome. Natural carbon dioxide makes the water bubble.','六边形玻璃罩下就是这座疗养城市的起源之泉。天然二氧化碳使泉水不断翻涌。','Kentin doğmasını sağlayan kaynak altıgen cam kubbenin altında. Suyu doğal karbondioksit kaynatıyor.')},
   {x:5.4,z:-.3,y:1.2,r:4,title:say('Бассейн со статуей','Pool with a statue','雕像水池','Heykelli havuz'),text:say('Мраморный зал держит прохладу даже в летний день.','The marble hall stays cool even on a summer day.','即使在夏天，大理石长廊里也很凉爽。','Mermer salon yaz günlerinde bile serin kalır.')}]}
}

const stainedTop=(k,h,spring,z)=>{
 // Coloured panes fill the arch and the upper row.
 const colors=[0xf08a24,0xd8402c,0xf4c23c,0x6fa86a,0x3f7fb0],n=7,r=h.w/2-.05
 for(let i=0;i<n;i++){
  const a=PI*i/n,b=PI*(i+1)/n,p=(e,t)=>[h.at+cos(t)*e,spring+sin(t)*e,z-.03]
  k.faces('stained',[[p(r*.45,a),p(r,a),p(r,b)],[p(r*.45,a),p(r,b),p(r*.45,b)]],colors[i%2?0:1+i%3]);k.faces('stained',[[[h.at,spring,z-.03],p(r*.45,a),p(r*.45,b)]],colors[(i+2)%3])
  k.rod('wood',p(0,a),p(r,a),.018,0xf1ece0,4)
 }
 for(let i=0;i<5;i++){const w=(h.w-.2)/5,x=h.at-h.w/2+.1+w*(i+.5);k.box('stained',x,spring-.24,z-.03,w-.05,.4,.01,colors[(i*2)%5]);}
}
function stucco(k,l,t,r,b,H,tint,accent){
 const w=r-l,d=b-t,x=(l+r)/2,z=(t+b)/2
 k.box('plain',x,H+.1,z,w+.8,.2,d+.8,tint)
 for(const [i,c] of [0xffffff,accent,0xd9b25c,0xffffff].entries()){
  const e=.1+i*.13,y=H-.05-.07*(3-i)
  for(const s of [-1,1]){k.box('plain',x,y,z+s*(d/2-e/2),w,.1,e,c);k.box('plain',x+s*(w/2-e/2),y,z,e,.1,d,c)}
 }
 for(const s of [-1,1]){k.box('plain',x,H-.02,z+s*(d/2-1),w-2,.05,.09,0xd9b25c);k.box('plain',x+s*(w/2-1),H-.02,z,.09,.05,d-2,0xd9b25c)}
 // Garlands of plaster flowers and a rosette.
 const run=2*(w+d-4),n=Math.round(run*3)
 for(let i=0;i<n;i++){
  let u=run*i/n,p
  if(u<w-2)p=[l+1+u,t+1];else if((u-=w-2)<d-2)p=[r-1,t+1+u];else if((u-=d-2)<w-2)p=[r-1-u,b-1];else p=[l+1,b-1-(u-w+2)]
  k.ball('plain',p[0]+.06*sin(i*2.1),H-.045,p[1]+.06*cos(i*2.1),.055,i%5===0?0xe39a9a:i%2?0x86a878:0xa9c29a,.5,6)
 }
 for(let i=0;i<20;i++){const a=i*tau/20;k.ball('plain',x+.62*cos(a),H-.02,z+.62*sin(a),.1,i%2?accent:0xf3e6c4,.4,8);if(i%2)k.ball('plain',x+.36*cos(a),H-.03,z+.36*sin(a),.08,0xe5a79c,.5,8)}
 k.tube('plain',x,H-.02,z,.24,.3,.08,0xe3c67d,20)
}
function chair(k,x,z,ry,seat=0x5d7038,wood=0x4a1d12){
 const c=k.at(x,0,z,ry)
 c.box('leaf',0,.46,0,.44,.08,.42,seat);c.box('leaf',0,.83,-.2,.34,.42,.05,seat,[-.1,0,0])
 for(const s of [-1,1]){c.rod('wood',[s*.19,.42,.18],[s*.2,0,.2],.02,wood,5);c.rod('wood',[s*.19,.42,-.18],[s*.2,0,-.25],.02,wood,5);c.rod('wood',[s*.19,.42,-.18],[s*.18,1.07,-.26],.022,wood,5)}
 c.box('wood',0,1.08,-.26,.42,.09,.04,wood,[-.1,0,0]);c.box('wood',0,.41,0,.46,.04,.44,wood)
}
function drape(k,x,z,ry,w,h,color,seed=0){
 const c=k.at(x,0,z,ry),tri=[],n=26
 for(let i=0;i<n;i++){const f=j=>[-w/2+w*j/n,.05*sin(j*1.75+seed)],[a,p]=f(i),[b,q]=f(i+1);tri.push([[a,.03,p],[b,.03,q],[b,h,q]],[[a,.03,p],[b,h,q],[a,h,p]])}
 c.faces('leaf',tri,color)
}
function swag(k,x,y,z,ry,w,color,fringe=0xd2ad5a){
 const c=k.at(x,y,z,ry),n=3
 for(let i=0;i<n;i++){
  const u=-w/2+w*(i+.5)/n,s=w/n,tri=[]
  for(let j=0;j<10;j++){const a=j/10,b=(j+1)/10,e=t=>-.12-.42*4*t*(1-t);tri.push([[u-s/2+s*a,0,.02],[u-s/2+s*a,e(a),.08],[u-s/2+s*b,e(b),.08]],[[u-s/2+s*a,0,.02],[u-s/2+s*b,e(b),.08],[u-s/2+s*b,0,.02]]);c.rod('plain',[u-s/2+s*a,e(a),.085],[u-s/2+s*b,e(b),.085],.018,fringe,4)}
  c.faces('leaf',tri,color)
 }
 c.box('wood',0,.03,.02,w+.2,.07,.07,0xc9a24f)
}
function stove(k,x,z,ry){
 const c=k.at(x,0,z,ry);c.shadow(0,.1,1.7,1.4)
 c.box('polish',0,.16,0,1.25,.32,.8,0xd8cba8)
 for(let y=0;y<9;y++)for(let i=0;i<4;i++){
  const u=-.43+i*.287,v=.5+y*.27,g=[0x2f6f61,0x3b8573,0x27594f][(i*2+y)%3]
  c.box('polish',u,v,.3,.265,.25,.1,g);c.box('polish',u,v,.36,.14,.13,.03,0x67a994,[0,0,PI/4])
  if(i<3)for(const s of [-1,1])c.box('polish',s*.575,v,-.2+i*.22,.07,.25,.2,g)
 }
 c.box('polish',0,1.55,0,1.1,2.4,.6,0x2a5d52);c.box('polish',0,2.8,0,1.3,.14,.82,0xd9c88f)
 for(let i=0;i<4;i++)c.box('polish',0,2.92+i*.13,.12,1.1-i*.24,.13,.5-i*.05,i%2?0x3b8573:0x2f6f61)
 c.ball('polish',0,3.45,.12,.1,0xd9c88f)
 c.box('plain',0,.62,.37,.5,.36,.02,0x2a211b);c.box('polish',0,.62,.385,.42,.28,.02,0xb08a45)
}
function piano(k,x,z,ry,color=0x5a1712){
 const c=k.at(x,0,z,ry);c.shadow(0,.1,1.9,1.1)
 c.box('polish',0,.62,-.1,1.5,1.24,.34,color);c.box('polish',0,.68,.2,1.5,.14,.36,color);c.box('polish',0,1.26,-.08,1.56,.05,.42,color)
 c.box('polish',0,.77,.26,1.34,.03,.15,0xf6f1e4);for(let i=0;i<35;i++)if(![2,6].includes(i%7))c.box('polish',-.66+i*.0385,.795,.22,.02,.025,.09,0x111111)
 for(const s of [-1,1]){c.box('polish',s*.7,.32,.32,.08,.64,.08,color);c.rod('polish',[s*.45,1.02,.1],[s*.45,1.02,.24],.012,0xc79d4d);c.tube('plain',s*.45,1.09,.24,.014,.014,.14,0xf4ecd8,6)}
}
export function chaliapinVilla(){
 const art=[cells.landscape(1),cells.landscape(2),cells.landscape(5),...Array.from({length:14},(_,i)=>cells.photo(i+1)),cells.landscape(3),cells.landscape(8),cells.text(['Ф. И.','ШАЛЯПИН'],'#efe4cc','#4a241a')]
 const k=roomKit({floorPattern:'parquet',gloss:75,art,mural:cells.evening}),H=4.3,A=[0,0,11,7.6],B=[11.4,.4,17.6,7.2]
 k.box('floor',5.5,-.1,3.8,11.8,.2,8.4,0xffffff);k.box('floor',14.5,-.1,3.8,7,.2,7.6,0xe9d6c2)
 const holes=[2.6,5.5,8.4].map((at,i)=>({at,y:.75,w:i===1?2:1.55,h:i===1?3:2.7,arch:true})),cream=0xf0e5cf,green=0xa9c4a4
 const bay=k.wall('wall',[A[0],A[3]],[A[2],A[3]],H,cream,holes);for(const h of holes)windowIn(bay,h,{frame:0xf4efe4,bars:3,rungs:2,top:stainedTop})
 const back=k.wall('wall',[A[2],A[1]],[A[0],A[1]],H,cream),left=k.wall('wall',[A[0],A[1]],[A[0],A[3]],H,cream)
 const way={at:3.4,y:0,w:1.5,h:2.6},gate=k.wall('wall',[A[2],A[3]],[A[2],A[1]],H,cream,[{...way,at:A[3]-way.at}],.36)
 // Pink mouldings divide the walls into panels.
 const mould=(w,x0,x1,y0=.5,y1=3.2)=>{for(const [u,v,p,q] of [[(x0+x1)/2,y0,x1-x0,.05],[(x0+x1)/2,y1,x1-x0,.05],[x0,(y0+y1)/2,.05,y1-y0],[x1,(y0+y1)/2,.05,y1-y0]])w.box('plain',u,v,-.02,p,q,.04,0xc98a80)}
 mould(back,6.9,8.6);mould(back,8.9,10.6);mould(left,5.6,7.2);mould(gate,.4,3);mould(gate,5.4,7.2)
 for(const w of [bay,back,left])w.box('plain',w.length/2,.11,-.03,w.length,.22,.06,0xf3ecdd)
 for(const [u,n] of [[1.7,3.4],[6.3,2.6]])gate.box('plain',u,.11,-.03,n,.22,.06,0xf3ecdd)
 // Large painting of a musical evening.
 back.picture(3.27,2.05,-.05,5.16,2.7,32,null,[PI],[8,4])
 back.box('wood',3.27,.66,-.05,5.3,.09,.1,0xb08a45);back.box('wood',3.27,3.44,-.05,5.3,.09,.1,0xb08a45)
 stucco(k,...A,H,0xdfe3da,0xa9bfd0);chandelier(k,5.5,H-1.35,3.8,{arms:12,r:.62,metal:0xb8924a,crystal:true})
 stove(k,.62,.75,PI/4);drape(k,.35,3.1,PI/2,2.6,3.5,0xe6dcc6);drape(k,.5,1.72,PI/2,.7,3.5,0xb57f63,2);drape(k,.5,4.5,PI/2,.7,3.5,0xb57f63,4);swag(k,.48,3.62,3.1,PI/2,3.4,0x71905a)
 for(const h of holes)swag(k,h.at,3.98,7.42,PI,h.w+.5,0xb8485c)
 piano(k,2.6,.62,0);const seats=[]
 for(let r=0;r<4;r++)for(let i=0;i<8;i++){if(i===4)continue;const x=4.2+r*1.05,z=1.55+i*.66;chair(k,x,z,-PI/2);seats.push([x,z,.36])}
 // Green drawing room.
 const win={at:3.1,y:.75,w:1.9,h:2.3},bs=k.wall('wall',[B[0],B[3]],[B[2],B[3]],H,green,[win]),be=k.wall('wall',[B[2],B[3]],[B[2],B[1]],H,green),bn=k.wall('wall',[B[2],B[1]],[B[0],B[1]],H,green),bw=k.wall('wall',[B[0],B[1]],[B[0],B[3]],H,green,[{...way,at:way.at-B[1]}],.02)
 windowIn(bs,win,{frame:0xf4efe4,bars:3,rungs:2});for(const w of [bs,be,bn])w.box('plain',w.length/2,.12,-.03,w.length,.24,.06,0xe9e3d2)
 for(const s of [-1,1])drape(k,B[0]+3.1+s*1.15,B[3]-.2,PI,.6,3.3,0x5f7d5c,s);swag(k,B[0]+3.1,3.4,B[3]-.18,PI,3.1,0x5f7d5c)
 stucco(k,...B,H,0xd5e2d5,0xd79a90);chandelier(k,14.5,H-1.3,3.8,{arms:8,r:.5,metal:0xb8924a,crystal:true})
 for(const s of [-1,1])k.box('wood',11.2,1.3,3.4+s*.79,.5,2.6,.09,0xf4efe4);k.box('wood',11.2,2.64,3.4,.5,.1,1.7,0xf4efe4)
 const buffet=k.at(14.3,0,.78);buffet.shadow(0,0,2.4,1.1);buffet.box('wood',0,.55,0,1.9,1.1,.62,0x4a2113);buffet.box('wood',0,1.75,-.08,1.75,1.15,.45,0x4a2113);buffet.box('wood',0,2.38,-.03,2.05,.14,.62,0x3a180d);buffet.box('wood',0,1.14,.02,2.02,.07,.7,0x3a180d)
 for(const y of [.55,1.75])for(const s of [-1,1]){buffet.box('wood',s*.46,y,.17+(y<1?.16:0),.78,.86,.04,0x5d2c1a);buffet.box('wood',s*.46,y,.2+(y<1?.16:0),.42,.5,.04,0x3a180d);for(let i=0;i<8;i++)buffet.ball('wood',s*.46+.17*cos(i*tau/8),y+.2*sin(i*tau/8),.23+(y<1?.16:0),.045,0x6b3520,1,6);for(let i=0;i<7;i++)buffet.ball('wood',s*.93,y-.42+i*.14,.2+(y<1?.14:0),.05,0x5d2c1a,1.3,7)}
 const table=k.at(14.7,0,3.9);table.shadow(0,0,2,2);table.lathe('leaf',0,0,0,[[.72,.28],[.67,.5],[.66,.76],[.64,.79],[.01,.79]],0xf6f1e6,28);table.tube('wood',0,.38,0,.07,.09,.7,0x4a2113,10);table.tube('wood',0,.04,0,.34,.38,.06,0x4a2113,14)
 table.lathe('polish',0,.8,0,[[.12,0],[.13,.03],[.06,.08],[.16,.18],[.2,.34],[.16,.46],[.08,.5],[.11,.54],[.03,.62]],0xc79f55,20);for(const s of [-1,1])table.put('polish',new T.TorusGeometry(.055,.014,6,12),s*.22,1.15,0,1,1,1,0x5a3a20);table.rod('polish',[0,.95,.14],[0,.95,.25],.016,0xc79f55)
 for(let i=0;i<4;i++){const a=.6+i*tau/4;table.lathe('polish',.42*cos(a),.795,.42*sin(a),[[.08,0],[.085,.012],[.03,.012],[.032,.05],[.045,.07]],0xffffff,12);chair(k,14.7+1.02*cos(a),3.9+1.02*sin(a),-a-PI/2,0xa3525a)}
 piano(k,17.1,2.6,-PI/2,0x32150d)
 for(let i=0;i<12;i++)be.picture(3+.55*(i%4),1.75+.62*Math.floor(i/4),-.05,.36,.44,3+i,0x3a2416,[PI]);be.picture(5.75,2.1,-.05,1.05,.8,17,0xb08a45,[PI]);bn.picture(1.25,1.95,-.05,1.1,.95,18,0xb08a45,[PI]);bn.picture(4.9,1.9,-.05,.8,1,15,0x3a2416,[PI]);gate.picture(1.7,2,-.05,.75,.75,19,0x3a2416,[PI])
 return {kit:k,start:[9.6,4.4,1.25],sky:'garden',glow:.42,sun:[-.3,.6,.74],bounds:[-1,-1,18.6,8.6],height:4.8,
  rooms:[A,B],round:[],bridge:[[10.4,2.75,12,4.05]],
  blocks:{rects:[[0,0,1.5,1.7],[0,1.4,.8,4.9],[1.7,0,3.5,1.1],[13.2,0,15.4,1.3],[16.5,1.7,17.6,3.5]],circles:[...seats,[14.7,3.9,1.35]]},
  lamps:[[5.5,3,3.8],[14.5,2.9,3.8],[1.6,2.5,3]],water:[],people:[],
  spots:[
   {x:2.7,z:1,y:1.6,r:3.2,title:say('Концертный зал','The concert room','音乐厅','Konser salonu'),text:say('Летом 1917 года Фёдор Шаляпин снял этот особняк для семьи. Из открытых окон гостиной слышалось его пение.','Feodor Chaliapin rented this mansion for his family in the summer of 1917. His singing carried through the open drawing-room windows.','1917年夏天，费奥多尔·夏里亚宾为家人租下这座别墅。他的歌声从敞开的窗户传出。','Fyodor Şalyapin 1917 yazında ailesi için bu konağı kiraladı. Sesi açık pencerelerden duyulurdu.')},
   {x:.9,z:1.6,y:1.5,r:2.1,title:say('Изразцовая печь','Tiled stove','瓷砖壁炉','Çinili soba'),text:say('Зелёные изразцы, лепной потолок и цветные стёкла в окнах создают убранство в стиле модерн.','Green tiles, moulded ceilings and coloured window panes make up the Art Nouveau decor.','绿色瓷砖、石膏天花板和彩色玻璃窗构成了新艺术风格的装饰。','Yeşil çiniler, alçı tavan ve renkli camlar Art Nouveau dekoru oluşturur.')},
   {x:5.5,z:6.9,y:1.6,r:2,title:say('Витражи','Stained glass','彩色玻璃窗','Vitraylar'),text:say('Верхние стёкла окон набраны из цветных кусочков. Днём они окрашивают свет в зале.','The upper panes are set with coloured glass that tints the daylight in the room.','窗户上部镶着彩色玻璃，白天会为室内的光线染上颜色。','Pencerelerin üst bölümündeki renkli camlar gün ışığını boyar.')},
   {x:14.7,z:3.9,y:1.2,r:2.6,title:say('Гостиная с самоваром','Drawing room with a samovar','摆着茶炊的客厅','Semaverli oturma odası'),text:say('Резной буфет, фотографии на стенах и накрытый стол. Музей в особняке основан в 1988 году.','A carved sideboard, photographs on the walls and a laid table. The museum was founded here in 1988.','雕花餐柜、墙上的照片和摆好的茶桌。博物馆于1988年在此成立。','Oymalı büfe, duvarlarda fotoğraflar ve kurulu bir sofra. Müze 1988’de kuruldu.')}]}
}

function showcase(k,x,z,ry,w,fill,{h=2.25,d=.62,wood=0x8a4e2b}={}){
 const c=k.at(x,0,z,ry);c.shadow(0,0,w+.5,d+.6)
 c.box('wood',0,.3,0,w,.6,d,wood);c.box('wood',0,h+.1,0,w+.08,.26,d+.08,wood);c.box('plain',0,(h+.6)/2,-d/2+.03,w-.04,h-.6,.03,0xeee3c8)
 for(const u of [-1,1])for(const v of [-1,1])c.box('polish',u*(w/2-.02),(h+.6)/2,v*(d/2-.02),.03,h-.6,.03,0xb9bdbf)
 c.box('glass',0,(h+.6)/2,d/2-.01,w-.06,h-.62,.01);for(const u of [-1,1])c.box('glass',u*(w/2-.01),(h+.6)/2,0,.01,h-.62,d-.06)
 for(const y of [1.15,1.65])c.box('glass',0,y,-.04,w-.08,.012,d-.14)
 c.box('glow',0,h-.05,d/2-.09,w-.3,.025,.04,0xfff3d6)
 fill(c,w)
}
function pot(k,x,y,z,s,color,kind=0){
 const shape=[[[.01,0],[.35,.02],[.62,.35],[.55,.72],[.3,.9],[.36,1.05]],[[.01,0],[.4,.02],[.75,.3],[.8,.55],[.7,.7],[.76,.78]],[[.01,0],[.22,.02],[.5,.4],[.42,.75],[.14,1],[.14,1.3],[.24,1.42]]][kind]
 k.lathe('plain',x,y,z,shape.map(([a,b])=>[a*s,b*s]),color,16)
}
export function fortressMuseum(){
 const art=[cells.map(),...Array.from({length:8},(_,i)=>cells.papers(i)),...Array.from({length:10},(_,i)=>cells.photo(i+20)),...Array.from({length:7},(_,i)=>cells.landscape(i+11)),cells.text(['1803'],'#efe4cc','#5b2a1c')]
 const k=roomKit({floorPattern:'tiles',gloss:50,art}),H=3.9,A=[0,0,13,7.4],B=[13.5,.3,21,7.1],pale=0xf3ead0
 k.box('floor',10.5,-.1,3.7,22,.2,8.2,0xffffff);k.box('plain',10.5,H+.1,3.7,22,.2,8.6,0xfaf8f1)
 const deep=[2.4,6.5,10.6].map(at=>({at,y:1,w:1.15,h:2})),south=k.wall('wall',[0,A[3]],[13,A[3]],H,pale,deep,.8)
 for(const h of deep){
  windowIn(south,h,{frame:0xf2ede0,bars:1,rungs:2})
  for(let i=0;i<6;i++)south.rod('polish',[h.at-.5+i*.2,1,.62],[h.at-.5+i*.2,3,.62],.013,0x2a2a2c,5)
  for(let i=0;i<9;i++)south.box('plain',h.at,1.1+i*.05+1.4,.12,1.1,.03,.02,0xf7f4ea)
 }
 const north=k.wall('wall',[13,0],[0,0],H,pale),west=k.wall('wall',[0,0],[0,A[3]],H,pale);door(west,3.7,1.2,2.3,0x7a4424)
 const arch={at:3.7,y:0,w:2.2,h:3,arch:true},mid=k.wall('wall',[13,A[3]],[13,0],H,pale,[arch],.5)
 const bs=k.wall('wall',[B[0],B[3]],[B[2],B[3]],H,0xe9efe0),be=k.wall('wall',[B[2],B[3]],[B[2],B[1]],H,0xe9efe0),bn=k.wall('wall',[B[2],B[1]],[B[0],B[1]],H,0xe9efe0)
 for(const w of [south,north,west,bs,be,bn])w.box('wood',w.length/2,.09,-.02,w.length,.18,.05,0x9a6a42)
 for(const z of [.12,A[3]-.12])k.box('plain',6.5,H-.09,z,13,.18,.24,0xffffff);for(const x of [.12,12.88])k.box('plain',x,H-.09,3.7,.24,.18,7.4,0xffffff)
 chandelier(k,4,H-1.15,3.7,{arms:6,r:.45,metal:0x2f2a26});chandelier(k,9.4,H-1.15,3.7,{arms:6,r:.45,metal:0x2f2a26})
 // Finds from burial mounds: pottery, blades and arrowheads.
 const clay=[0x4b3f38,0x9c5a3c,0x3a3532,0xb27a52,0x6a5648]
 const finds=(seed)=>(c,w)=>{for(let y=0;y<3;y++)for(let i=0;i<4;i++)pot(c,-w/2+.28+i*(w-.5)/3,[.6,1.16,1.66][y],-.02,.13+.08*hash(seed+i+y*5),clay[(i+y+seed)%5],(i+y*2+seed)%3)}
 const weapons=(c,w)=>{
  for(let i=0;i<4;i++){const x=-w/2+.25+i*.22;c.box('polish',x,1.5,-.24,.035,1.05-.1*i,.012,0x8f8a80,[0,0,.05*(i-1)]);c.box('plain',x,.98+.05*i,-.24,.13,.03,.03,0x5a4632);c.box('plain',x,.9+.05*i,-.24,.03,.14,.03,0x4a3424)}
  for(let i=0;i<14;i++)c.put('polish',new T.ConeGeometry(.028,.13,4),.12+(i%5)*.12,1.95-.2*Math.floor(i/5),-.24,1,1,.4,0x77706a)
  c.lathe('polish',.45,.6,0,[[.17,0],[.18,.12],[.14,.26],[.03,.38],[.02,.46]],0x8a857c,16);c.lathe('polish',.2,.6,.05,[[.01,0],[.2,.02],[.22,.05],[.2,.06]],0xa98945,20)
 }
 const papers=i=>(c,w)=>{for(let j=0;j<Math.round(w/.7);j++)c.picture(-w/2+.4+j*.72,1.5,-.27,.66,1.2,1+(i+j)%8,null);for(let j=0;j<4;j++)c.box('plain',-w/2+.4+j*.42,.64+.03*j%.05,.06,.26,.05,.2,[0x6b3a26,0x2f4a5a,0x7d6a3c,0x4b2a2a][j])}
 showcase(k,2.1,.42,0,2,finds(1));showcase(k,4.4,.42,0,2,weapons);showcase(k,8.7,.42,0,2.2,papers(0));showcase(k,11.3,.42,0,2,papers(3));showcase(k,.42,6.1,PI/2,1.8,finds(4))
 showcase(k,4.45,6.95,PI,2.2,papers(5));showcase(k,8.55,6.95,PI,2.2,(c,w)=>{for(const [i,s] of [-.6,.55].entries()){c.tube('plain',s,1.35,0,.13,.2,.62,i?0x3d4a38:0x7a2230,14);c.tube('plain',s,1.76,0,.05,.16,.22,i?0x3d4a38:0x7a2230,12);c.lathe('plain',s,.6,0,[[.18,0],[.03,.05],[.03,.5]],0x5a3a22,12);for(const e of [-1,1])c.rod('plain',[s+e*.15,1.72,0],[s+e*.24,1.2,.04],.05,i?0x3d4a38:0x7a2230,8);for(let j=0;j<7;j++)c.box('polish',s+(j-3)*.035,1.58,.15,.02,.09,.02,0xd8c48c)}c.picture(0,1.6,-.27,.6,.8,12,null)})
 // Field gun on its carriage beside the arch.
 const g=k.at(6.6,0,3.7,-.5);g.shadow(0,-.2,1.7,2.6);g.box('wood',0,.03,-.2,1.5,.06,2.3,0x5a4a34)
 const barrel=g.at(0,.78,.25);barrel.put('polish',new T.LatheGeometry([[.01,-.62],[.05,-.6],[.06,-.54],[.15,-.5],[.15,-.42],[.14,-.1],[.155,-.08],[.13,-.02],[.1,.62],[.125,.66],[.125,.72],[.06,.72],[.06,.4]].map(p=>new T.Vector2(...p)),20),0,0,0,1,1,1,0x4d5a50,[PI/2-.1,0,0])
 for(const s of [-1,1]){
  const wheel=g.at(s*.52,.5,.15,PI/2);wheel.put('wood',new T.TorusGeometry(.42,.045,8,28),0,0,0,1,1,1.2,0x6b4426);wheel.put('polish',new T.TorusGeometry(.455,.016,6,28),0,0,0,1,1,3,0x2c2c2c);wheel.tube('wood',0,0,0,.08,.08,.2,0x6b4426,12,[PI/2,0,0])
  for(let i=0;i<10;i++)wheel.rod('wood',[0,0,0],[.4*cos(i*tau/10),.4*sin(i*tau/10),0],.022,0x7a5030,6)
  g.box('wood',s*.17,.52,-.35,.09,.2,1.7,0x5c3a20,[-.27,0,0])
 }
 g.rod('polish',[-.6,.5,.15],[.6,.5,.15],.035,0x2c2c2c);for(let i=0;i<6;i++)g.ball('polish',-.55+(i%3)*.13+(i>2?.065:0),.12+(i>2?.1:0),.75+(i>2?0:(i%2)*.02),.062,0x2e2f30,1,10)
 rope(k,[[5.5,2.5],[7.9,2.5],[7.9,5],[5.5,5]])
 // Old town parlour in the corner.
 const mirror=k.at(12.55,0,1.9,-PI/2);mirror.shadow(0,.1,1.6,.9);mirror.box('wood',0,.45,0,1.2,.9,.45,0x3b1c10);mirror.box('wood',0,1.75,-.12,.95,1.5,.09,0x3b1c10);mirror.put('polish',new T.CircleGeometry(.36,28),0,1.75,-.06,1,1.45,1,0xc8d6da);for(let i=0;i<9;i++)mirror.ball('wood',-.4+i*.1,2.5+.16*sin(PI*i/8),-.1,.07,0x4d2717,1,7)
 mirror.lathe('polish',.4,.9,0,[[.1,0],[.03,.05],[.03,.18],[.12,.24],[.07,.42]],0xb98a4a,14)
 chair(k,12,5.6,-PI/2-.3,0xb08a45,0x2f1a10)
 north.picture(6.5,2.35,-.05,1.5,1.05,0,0x5a3a22,[PI]);north.picture(6.5,1.3,-.05,.75,.4,26,0x5a3a22,[PI]);for(let i=0;i<4;i++)mid.picture([.85,1.85,5.6,6.6][i],2.7,-.05,.8,.6,19+i%4,0x4a2f1c,[PI])
 for(let i=0;i<5;i++)west.picture([.9,1.75,5.3,6.1,6.8][i],2.75,-.05,.55,.65,9+i,0x3a2416,[PI])
 // Nature room: minerals in cases, trophies above, a mountain diorama.
 const stage=k.at(20.35,0,3.7,-PI/2);stage.box('wood',0,.22,0,5.6,.44,1.1,0x6b4426);for(let i=0;i<5;i++)stage.picture(-2.24+i*1.12,1.65,-.5,1.12,2.4,19+i,null)
 const tri=[];for(let i=0;i<24;i++)for(let j=0;j<4;j++){const f=(u,v)=>[-2.8+u*.2333,.44+.55*hash(u*3+v*11)*(1-v/4)+.32*(1-v/4),-.5+v*.25];tri.push([f(i,j),f(i,j+1),f(i+1,j+1)],[f(i,j),f(i+1,j+1),f(i+1,j)])}
 stage.faces('leaf',tri,0x7c8a5a);for(let i=0;i<9;i++)stage.put('plain',new T.DodecahedronGeometry(.13+.13*hash(i)),-2.5+i*.62,.62,-.05+.35*hash(i+4),1,.7,1,[0x9a8f80,0x857a6e,0xb08d72][i%3],[hash(i),i,0])
 for(let i=0;i<7;i++)for(let j=0;j<3;j++)stage.tube('leaf',-2.3+i*.72,.95+j*.27,-.28,.01,.26-j*.07,.42,0x2f5a34,7)
 stage.box('glass',0,1.6,.52,5.6,2.3,.01);stage.box('wood',0,2.85,.05,5.7,.2,1.15,0x6b4426);stage.box('glow',0,2.73,.4,5.2,.02,.05,0xfff0d0)
 const crystals=seed=>(c,w)=>{for(let y=0;y<3;y++)for(let i=0;i<5;i++){const x=-w/2+.22+i*(w-.44)/4,color=[0xb9a7d6,0xe9e4da,0x7fa08c,0xc98f4a,0x8f9296,0xd9b7a4][(i+y*2+seed)%6];for(let j=0;j<4;j++){const r=.02+.018*hash(i+j+y),h=.08+.11*hash(i*3+j+seed),u=x+.045*cos(j*1.7),v=.045*sin(j*1.7),low=[.62,1.18,1.68][y],lean=[.22*sin(j*1.7),0,-.22*cos(j*1.7)];c.tube('polish',u,low+h/2,v,r,r,h,color,6,lean);c.put('polish',new T.ConeGeometry(r,r*1.6,6),u+.22*h*.6*cos(j*1.7),low+h+r*.7,v+.22*h*.6*sin(j*1.7),1,1,1,color,lean)};c.put('plain',new T.DodecahedronGeometry(.075),x,[.63,1.19,1.69][y],0,1,.5,1,color)}}
 showcase(k,15.2,.72,0,2,crystals(0));showcase(k,17.6,.72,0,2,crystals(3));showcase(k,16.4,6.68,PI,2.6,crystals(1))
 for(const [i,x] of [14.6,16.4,18.2].entries()){
  const t=k.at(x,3.05,.36);t.box('wood',0,0,0,.3,.42,.05,0x5a3a22);t.ball('plain',0,.02,.16,.09,0x7a5a3c,1.3,10);t.ball('plain',0,-.08,.25,.055,0x5f452e,1,8)
  for(const s of [-1,1]){let p=[s*.05,.1,.15];for(let j=1;j<7;j++){const q=i===1?[s*(.05+.075*j),.1+.12*j-.006*j*j,.15-.02*j]:[s*(.05+.24*sin(j*.42)),.1+.17*sin(j*.5),.15-.05*j];t.rod('plain',p,q,.028-.003*j,0x6b5a45,6);if(i===1&&j%2===0)t.rod('plain',q,[q[0]+s*.03,q[1]+.17,q[2]+.09],.013,0x6b5a45,5);p=q}}
 }
 return {kit:k,start:[1.6,4.6,-1.55],sky:'town',glow:.42,sun:[-.35,.55,.75],bounds:[-1,-1,22,8.6],height:4.4,
  rooms:[A,B],round:[],bridge:[[12.4,2.85,14.2,4.55]],
  blocks:{rects:[[1,0,5.5,1],[7.5,0,12.4,1],[0,5.1,1,7.1],[3.2,6.4,5.7,7.4],[7.3,6.4,9.8,7.4],[5.4,2.4,8,5.1],[12.1,1.2,13,2.6],[14.1,.3,18.7,1.3],[15,6.1,17.8,7.1],[19.6,.8,21,6.6]],circles:[[12,5.6,.45]]},
  lamps:[[4,2.8,3.7],[9.4,2.8,3.7],[17,2.8,3.7]],water:[],people:[],
  spots:[
   {x:6.6,z:3.7,y:1,r:2.3,title:say('Пушка на лафете','Cannon on its carriage','带炮架的大炮','Kundaklı top'),text:say('Кисловодскую крепость заложили в 1803 году. С неё начинается история города.','Kislovodsk Fortress was founded in 1803. The history of the town begins with it.','基斯洛沃茨克要塞始建于1803年，城市的历史由此开始。','Kislovodsk Kalesi 1803’te kuruldu. Kentin tarihi onunla başlar.')},
   {x:3.3,z:.8,y:1.4,r:2.2,title:say('Археологические находки','Archaeological finds','考古发现','Arkeolojik buluntular'),text:say('Глиняные сосуды, клинки, наконечники стрел и украшения. Самые древние находки музея относят к III тысячелетию до нашей эры.','Clay vessels, blades, arrowheads and jewellery. The oldest finds in the museum date from the third millennium BC.','陶器、刀剑、箭镞和饰品。馆内最古老的文物可追溯至公元前三千年。','Toprak kaplar, kılıçlar, ok uçları ve takılar. En eski buluntular MÖ üçüncü binyıla tarihlenir.')},
   {x:10,z:.8,y:1.4,r:2.2,title:say('История курорта','History of the resort','疗养地的历史','Kaplıca kentinin tarihi'),text:say('Документы и фотографии рассказывают, как крепость стала городом-курортом. Музей открылся 9 мая 1965 года.','Documents and photographs show how the fortress became a spa town. The museum opened on 9 May 1965.','文件和照片讲述了要塞如何变成疗养城市。博物馆于1965年5月9日开放。','Belgeler ve fotoğraflar kalenin nasıl kaplıca kentine dönüştüğünü anlatır. Müze 9 Mayıs 1965’te açıldı.')},
   {x:17,z:3.7,y:1.5,r:2.8,title:say('Природа Кисловодска','Nature of Kislovodsk','基斯洛沃茨克的自然','Kislovodsk doğası'),text:say('Минералы, охотничьи трофеи и горная диорама показывают природу окрестностей.','Minerals, trophies and a mountain diorama show the nature around the town.','矿物、狩猎标本和山地景观模型展示了周边的自然。','Mineraller, av hatıraları ve dağ dioraması çevrenin doğasını gösterir.')}]}
}
export const plans={p0:narzanGallery,p4:chaliapinVilla,p8:fortressMuseum}
export function walkable(plan,x,z,margin=.32){
 const {rects,circles}=plan.blocks
 if(!plan.rooms.some(r=>inRect(x,z,r,margin))&&!plan.round.some(([u,v,r])=>hypot(x-u,z-v)<r-margin)&&!plan.bridge.some(([l,t,r,b])=>x>l&&x<r&&z>t+margin&&z<b-margin))return false
 return !rects.some(([l,t,r,b])=>x>l-margin&&x<r+margin&&z>t-margin&&z<b+margin)&&!circles.some(([u,v,r])=>hypot(x-u,z-v)<r)
}
