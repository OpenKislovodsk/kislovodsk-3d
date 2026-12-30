// Санатории на проспекте Ленина и прилегающих улицах.
// Кирова — https://kir-kislovodsk-zotdyh.ru/o-sanatorii/fotogalereya
// Горького — https://gorkogo-sanatori.ru/photos/ и https://sangork.ru/
// Димитрова — https://dimitrowa.ru/ и https://www.kurort26.ru/sanatorium/kislovodsk/dimitrova/gallery/
// Семашко — https://rzdz.ru/ru/kislovodsk/sanatorium-semashko и https://kislovodsksemashko.ru/gallery
import {terrainSurface} from './clearance.js?v=2125'

const {PI,sin,cos,abs,min,max,hypot,atan2,round}=Math
const white='#f5f3ea',glass='#425969',slate='#707878',brown='#674b3b',trim='#dcd4c4'
const cream='#ead5aa',iron='#434444',gold='#ddab45',rust='#af6953',stone='#a59784'
const sites=[
 ['r25',1210,-119,163,.34,.39,17,[1534,1528,1575]],
 ['r24',1224,-3,181,.15,.45,42,[1532,1530,1533,1574]],
 ['r11',179,127,139,1.1,.42,32,[1630,1624,1631,2271,5311,5312,5309]],
 ['r41',262,-149,103,-2.6,.38,24,[1700,14845]]
]
export const leninSanatoriumBuildings=new Set(sites.flatMap(v=>v[7]))
const floors={1534:3,1528:3,1575:2,1532:12,1530:3,1533:3,1574:2,1630:9,1624:4,1631:2,2271:2,5311:3,5312:2,5309:2,1700:7,14845:2}

export function prepareLeninSanatoria(city,atlas,places){
 for(const [code,x,z,r,a,p,top,ids] of sites){
  const rec=atlas.keys.get(code)
  Object.assign(rec,{x,z,r,a,p,top})
  places[rec.i].splice(1,2,x,z)
  for(const id of ids){
   const b=city.b[id],n=floors[id]
   b.splice(0,4,'spa',id===1532?42.1:id===1630?31.7:n*3.35+.75,n,'model')
  }
 }
}

export function leninSanatoriaGrade(x,z,original){
 if(x<95||x>1400||z< -230||z>260)return original
 const level=(cx,cz,angle,w,d,y)=>{
  const u=(x-cx)*cos(angle)+(z-cz)*sin(angle),v=(z-cz)*cos(angle)-(x-cx)*sin(angle)
  const t=min(1,max(0,(max(abs(u)-w,abs(v)-d))/20))
  original+=(y-original)*(1-t*t*(3-2*t))
 }
 if(x>1080){
  level(1208,-117,.235,53,22,22.4)
  level(1224,-3,.235,30,12,19.5)
  level(1331,5,.235,39,24,31)
  level(1150,-20,.235,20,17,14.75)
 }else{
  level(179,127,-1.14,21,12,12.5)
  level(231,190,0,41,20,13)
  level(262,-149,.51,16,11,-24.5)
 }
 return original
}

function pane(p,w,h,tint=glass,lit=0){
 p.box(0,0,.034,w+.08,h+.12,.12,white)
 p.box(0,0,.112,w,h,.066,tint,0,0,lit)
 p.box(0,0,.15,.062,h,.051,white)
 p.box(0,h*.24,.15,w,.056,.051,white)
 p.box(0,-h*.5-.08,.11,w+.17,.11,.3,trim)
}

function railing(p,w,h=1.02){
 p.box(0,h,.04,w,.06,.084,iron)
 p.box(0,.16,.04,w,.06,.056,iron)
 const n=Math.ceil(w/.18)
 for(let i=0;i<=n;i++)p.box((i/n-.5)*w,h*.5,.04,.035,h,.037,iron)
}

function deck(p,w,depth,colour){
 p.box(0,.08,depth/2,w,.16,depth+.12,white)
 p.box(0,.56,depth,w,.81,.12,colour)
 p.box(0,1,depth,w,.085,.15,white)
 for(const side of [-1,1])p.box(w*.5*side,.55,depth*.51,.086,1.02,depth,white)
}

function arcade(p,w){
 p.box(0,.075,.72,w,.15,1.56,white)
 railing(p.frame(0,0,1.43),w)
 const r=w*.46
 // Круглые проёмы центрального корпуса Горького.
 for(let i=0;i<14;i++){
  const a=PI*i/14,b=a+PI/14
  p.rod(cos(a)*r,1.15+r*sin(a),1.49,cos(b)*r,1.15+r*sin(b),1.49,.24,white)
 }
 for(const side of [-1,1]){
  p.box(side*w*.48,1.55,1.49,.17,3.04,.21,white)
  p.box(side*w*.46,.57,1.5,.26,1.12,.22,white)
 }
 p.box(0,3.11,1.43,w,.24,.24,white)
}

function wall(f,n,w,h,kind,lodgia,door){
 const count=max(1,round(w/(kind==='round'?3.57:kind==='classic'?3.33:3.08))),pitch=w/count
 const step=h/n
 f.box(0,.47,.08,w,.9,.18,stone)
 f.box(0,h-.03,.12,w+.21,.37,.52,white)
 for(let i=0;i<n;i++){
  const y=i*step
  f.box(0,y+.11,.08,w,.19,.2,kind==='classic'?cream:white)
  for(let j=0;j<count;j++){
   const x=(j+.5-count*.5)*pitch
   if(!i&&door&&abs(x)<door*.5)continue
   const q=f.frame(x,y,0)
   const lit=(j*2+i)%5===1?1:0
   pane(q.frame(0,step*.54,0),pitch*(lodgia?.78:.66),step*.59,glass,lit)
   if(!i||!lodgia)continue
   if(kind==='round')arcade(q,pitch)
   else if(kind==='historic'){
    q.box(0,.09,.61,pitch,.16,1.32,white)
    railing(q.frame(0,0,1.22),pitch)
    q.box(0,.61,1.19,pitch,.61,.1,trim)
    q.box(pitch*.5,step*.51,.61,.18,step,1.25,white)
   }else deck(q,pitch,1.19,kind==='yellow'?gold:kind==='pink'?'#c38e7c':cream)
  }
 }
}

function doorway(f,height,w,name,color){
 const [x,y,z]=f.world(0,0,3.32)
 const floor=terrainSurface(height,x,z)-y+.54
 const p=f.frame(0,floor,0)
 p.box(0,1.65,.11,w,3.3,.29,color)
 for(let i=-2;i<=2;i++)pane(p.frame(w*i/5,1.67,.29),w/5-.07,2.98,glass,1)
 p.box(0,3.49,1.59,w+.64,.44,3.4,color)
 p.box(0,3.75,1.59,w+.87,.12,3.54,white)
 p.sign(0,3.51,3.31,w+.58,.46,name,white,color,true)
 p.box(0,-.42,1.7,w+.58,.85,3.3,stone)
 for(let i=0;i<3;i++){
  const rise=.54-i*.18
  p.box(0,-.54+rise/2,3.54+i*.34,w+.42,rise,.36,trim)
 }
 for(const side of [-1,1]){
  p.cyl(side*w*.48,1.67,3.05,.29,3.36,white)
  p.rod(side*w*.45,.75,3.14,side*w*.45,.31,4.46,.06,iron)
  p.cyl(side*w*.45,.03,4.4,.06,.66,iron)
 }
}

function wing(p,w,d,h,n,kind,options={}){
 const {roof=slate,wallColor=cream,front=true,rear=true,entrance,door,cap=0}=options
 p.box(0,h/2-3,0,w,h+6,d,wallColor)
 p.box(0,h,0,w+.48,.32,d+.48,white)
 p.box(0,h+.22,0,w+.32,.19,d+.4,roof)
 if(cap)p.part('mansard',0,h+.32+cap/2,0,w+.47,cap,d+.52,roof)
 for(const s of [-1,1]){
  const face=p.frame(0,0,s*d*.5,s<0?PI:0)
  wall(face,n,w,h,kind,s>0?front:rear,s>0?door:0)
  const end=p.frame(w*.5*s,0,0,-s*PI/2)
  wall(end,n,d,h,kind,false,0)
 }
 if(entrance)entrance(p.frame(0,0,d*.5))
}

function outline(art,city,id,base,kind,options={}){
 const b=city.b[id],a=b[5]
 let longest=0,main=0
 for(let i=0;i<a.length-2;i+=2){
  const l=hypot(a[i+2]-a[i],a[i+3]-a[i+1])
  if(l>longest){longest=l;main=i}
 }
 const [x,z,u,v]=a.slice(main,main+4)
 const cx=(a[0]+a[4])/2,cz=(a[1]+a[5])/2
 const w=hypot(u-x,v-z),d=hypot(a[2]-a[0],a[3]-a[1])+hypot(a[4]-a[2],a[5]-a[3])-w
 const p=art.place(cx,base,cz,atan2(z-v,x-u))
 wing(p,w,d,b[1],b[2],kind,options)
}
function flower(art,height,x,z,r,color){
 const p=art.place(x,terrainSurface(height,x,z)+.05,z)
 p.part('hedge',0,.12,0,r*2,.45,r*2,'#4e6938')
 for(let k=0;k<14;k++)p.part('orb',r*.74*cos(k*PI/7),.38,r*.74*sin(k*PI/7),.39,.37,.4,color)
 p.part('hedge',0,.41,0,r*1.36,.53,r*1.4,'#709344')
}
function path(art,height,p,width,length){
 for(let i=0;i<length;i+=1.28){
  const [x,y,z]=p.world(0,0,i)
  const q=p.frame(0,terrainSurface(height,x,z)-y+.085,i)
  q.box(0,0,0,width,.18,1.28,i%2?'#c0b5a5':'#d6cab9')
  for(const s of [-1,1])q.box(s*width*.48,.08,0,.13,.082,1.28,stone)
 }
}
function garden(art,height,p,feature){
 const [cx,base,cz]=p.world(0,0,0)
 const level=terrainSurface(height,cx,cz)-base
 const f=p.frame(0,level,0)
 if(feature){
  f.cyl(0,.3,0,5.8,.62,stone)
  f.cyl(0,.61,0,5.43,.058,'#68adb6')
  f.cyl(0,.94,0,.51,.72,gold)
  f.part('cup',0,1.35,0,2.68,.49,2.68,gold)
  f.cyl(0,1.67,0,.31,.62,gold)
  f.part('cup',0,2.11,0,1.59,.31,1.59,gold)
  f.part('orb',0,2.47,0,.32,.49,.32,gold)
 }
 for(const side of [-1,1]){
  const [x,,z]=p.world(side*5.62,0,0)
  const bench=p.frame(side*5.62,terrainSurface(height,x,z)-base,0,side*PI/2)
  bench.box(0,.47,0,2.2,.09,.51,brown)
  bench.box(0,.81,-.23,2.21,.51,.095,brown)
  for(const u of [-.94,.94])bench.box(u,.25,0,.086,.54,.45,iron)
  for(let j=-1;j<=1;j++){
   const [x,,z]=p.world(side*4,0,j*3.12)
   flower(art,height,x,z,1.1,j===0?'#ecb83a':'#bf4657')
  }
 }
}

function kirov(art,city,height){
 const p=art.place(1208,height(1208,-117),-117,.235)
 wing(p.frame(-32.5,0,-3.02),46.6,13.18,11.28,3,'classic',{wallColor:'#e4c784',cap:2.2,front:false,rear:false})
 wing(p.frame(-7.23,0,-12.52),14.8,9.96,11.3,3,'classic',{cap:2.3,front:false,rear:false})
 wing(p.frame(33.81,0,-11.15),25.4,16.2,10.86,3,'classic',{wallColor:rust,cap:2.3,front:false,rear:false})
 wing(p.frame(32.1,.1,11.21),18.49,19,10.9,3,'classic',{front:false,rear:false,cap:2.1})
 wing(p.frame(45.1,.14,31.69),43.37,15.42,11.24,3,'classic',{wallColor:'#e5c481',cap:2.2,front:false,rear:false})
 // Закруглённый центральный портик на оси аллеи.
 const center=p.frame(11.4,0,7.83)
 center.cyl(0,3.93,0,19.62,14.37,cream)
 center.cyl(0,11.25,0,21.12,.43,white)
 center.cyl(0,11.71,0,21.35,.57,'#e1c47c')
 center.cyl(0,12.23,0,20.84,.21,slate)
 center.cyl(0,12.42,0,20.62,.23,slate)
 for(let i=0;i<16;i++)center.frame(0,0,0,i*PI/8).cyl(0,13.26,7.4,.34,1.61,cream)
 center.cyl(0,14.08,0,15.98,.36,slate)
 center.cyl(0,14.3,0,15.74,.14,white)
 for(let i=-6;i<=6;i++){
  const q=center.frame(0,0,0,i*PI/14)
  q.cyl(0,5.61,10.19,.53,11.18,'#ddae63')
  q.cyl(0,10.96,10.19,.74,.39,white)
  q.box(0,5.9,9.34,2.42,10.45,.41,rust)
  for(let j=0;j<3;j++)pane(q.frame(0,1.7+j*3.52,9.6),1.74,2.56,glass,1)
  if(i===6)continue
  const g=center.frame(0,0,0,(i+.5)*PI/14).frame(0,0,10.22)
  for(const y of [3.55,7.14]){
   g.box(0,y,0,2.36,.18,.44,white)
   for(let j=-3;j<=3;j++)g.part('cup',j*.3,y+.53,0,.17,.82,.17,white)
   g.box(0,y+1,0,2.33,.15,.28,white)
  }
 }
 // Круглая веранда над входом, с открытой колоннадой на втором этаже.
 doorway(center.frame(0,0,10.17),height,7.52,'САНАТОРИЙ им. С. М. КИРОВА',rust)
 for(let i=-4;i<=4;i++){
  const q=center.frame(0,0,0,i*PI/18)
  for(const y of [3.65,7.25])q.box(0,y,11.64,2.42,.39,3.67,white)
  q.cyl(0,5.44,13.14,.51,3.53,cream)
  q.cyl(0,7.01,13.14,.67,.25,white)
  q.box(0,4.64,13.14,2.34,.09,.13,white)
  for(let j=-3;j<=3;j++)q.box(j*.31,4.18,13.14,.055,.88,.09,white)
  q.box(0,7.43,13.44,2.4,.12,.17,rust)
 }
 center.sign(0,7.08,13.6,8.1,.71,'САНАТОРИЙ им. С. М. КИРОВА',rust,white,true)
 outline(art,city,1528,height(1311,-52),'classic',{wallColor:'#efdfc4',cap:2.4,front:false,rear:false})
 outline(art,city,1575,height(1287,-94),'classic',{cap:1.6,front:false,rear:false})
 art.level('land',900)
 path(art,height,center.frame(0,0,14.3),6.7,13.8)
 garden(art,height,center.frame(0,0,31),true)
}

function dimitrov(art,city,height){
 const p=art.place(1224,height(1224,-3),-3,.235)
 wing(p,55.76,16.39,42.1,12,'pink',{wallColor:'#ded5ca',
  door:9.8,entrance:q=>doorway(q,height,9.74,'САНАТОРИЙ имени Георгия Димитрова','#9e735d')})
 // Вход с полукруглым свесом, а рядом низкий переход.
 p.part('cyl',0,4.06,10.07,12.23,.42,6.74,'#e1d9c7')
 p.cyl(0,4.32,10.07,12.34,.1,white)
 for(const s of [-1,1]){
  p.box(s*19.6,21,8.32,.42,42,.47,'#b68570')
  p.box(s*19.6,21,-8.32,.42,42,.47,'#b68570')
 }
 wing(art.place(1150,height(1150,-20),-20,.235),40.1,31.28,10.8,3,'yellow',{wallColor:'#e8dfd4',
  door:5.6,entrance:q=>doorway(q,height,5.5,'КОРПУС № 3','#b48737')})
 const passage=p.frame(-28.28,-3.93,-12.32)
 passage.box(0,3.2,0,52.42,6.4,9.24,'#e2d4c5')
 for(const s of [-1,1]){
  const q=passage.frame(0,0,s*4.62,s>0?0:PI)
  for(let j=-8;j<=8;j++)pane(q.frame(j*2.94,3.86,0),2.61,2.4,glass,1)
 }
 const medical=art.place(1331,height(1331,5),5,.235)
 wing(medical,80.6,13.17,10.7,3,'yellow',{wallColor:'#f5ebd8',front:false,rear:false,
  door:7,entrance:q=>doorway(q,height,6.83,'ЛЕЧЕБНЫЙ КОРПУС','#94724f')})
 wing(medical.frame(-8.2,0,-22.81),14.4,31.6,10.71,3,'yellow',{front:false,rear:false})
 wing(medical.frame(18.47,0,-30.12),40.39,13.32,10.68,3,'yellow',{front:false,rear:false})
 art.level('land',880)
 path(art,height,p.frame(0,0,12.92),9.6,12.84)
 garden(art,height,p.frame(0,0,29.3),false)
}

function gorky(art,city,height){
 const base=height(179,127),p=art.place(179,base,127,-1.143)
 wing(p,42.37,16.68,31.7,9,'round',{wallColor:'#ecebe5',door:9.22,
  entrance:q=>doorway(q,height,9.23,'САНАТОРИЙ им. А. М. ГОРЬКОГО','#b98c35')})
 p.box(0,31.93,8.44,26,.24,.25,stone)
 p.sign(0,33.03,8.56,24.73,1.78,'САНАТОРИЙ им. ГОРЬКОГО','#af3932',white)
 // Два крыла старого корпуса, переход и боковые павильоны.
 const extension=art.place(229,height(229,189),189,.02)
 wing(extension,76,14,14.5,4,'classic',{wallColor:'#e2cb9a',front:false,rear:false,cap:1.18})
 wing(extension.frame(30,0,12),15.52,16,14.5,4,'classic',{front:false,rear:false,cap:1.22})
 const low=art.place(232,height(232,114),114,.45)
 wing(low,61.62,21.89,7.6,2,'classic',{wallColor:'#e4cc9e',front:false,rear:false})
 for(const [id,x,z] of [[2271,66,63],[5312,292,174],[5309,302,131]]){
  outline(art,city,id,height(x,z),'classic',{wallColor:'#e3cd9b',front:false,rear:false,cap:1.45})
 }
 const rear=art.place(199,height(199,239),239,0)
 wing(rear,43.92,18.7,11,3,'classic',{front:false,rear:false,cap:1.9})
 wing(rear.frame(-4.76,0,-8.2),17.5,13.62,11,3,'classic',{front:false,rear:false,cap:1.5})
 art.level('land',880)
 path(art,height,p.frame(0,0,12.55),8.7,9.12)
 const [x,,z]=p.world(0,0,21.6)
 flower(art,height,x,z,1.69,'#cc5064')
 for(const s of [-1,1]){
  const [x,,z]=p.world(s*6.32,0,16.4)
  flower(art,height,x,z,1.91,'#cf3c4c')
 }
}

function semashko(art,city,height){
 const p=art.place(262,height(262,-149),-149,PI+.507)
 wing(p,27.26,21.85,23.82,7,'historic',{wallColor:'#dddcd5',door:6.1,
  entrance:q=>doorway(q,height,6.1,'САНАТОРИЙ им. СЕМАШКО','#68635b')})
 p.box(0,24.14,10.78,23.64,.34,.33,slate)
 p.sign(0,25.26,10.98,22.76,1.88,'САНАТОРИЙ им. СЕМАШКО','#474844',white)
 outline(art,city,14845,height(297,-171),'classic',{wallColor:'#e3d7b6',front:false,rear:false,cap:1.61})
 art.level('land',880)
 path(art,height,p.frame(0,0,15.21),6.72,5.61)
 garden(art,height,p.frame(-8.15,0,16.83),true)
}

export function leninSanatoria(art,height,city){
 for(const [i,build] of [kirov,dimitrov,gorky,semashko].entries()){
  const ids=sites[i][7]
  art.level('spa',1650)
  art.identify(city.b[ids[0]][4])
  build(art,city,height)
 }
 art.identify(null)
 art.level('land')
}
