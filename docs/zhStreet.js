// Zhelyabova and the northern section of Kirova. Offsets are estimates
// from the street views, measured from the existing traffic centre lines.
const {hypot,atan2,PI,sin,cos}=Math
function axes(r){
 function axis(id,n,d){
  const a=r[id][2],north=id===25
  let i=0
  while(i+4<a.length&&(north?-a[i+3]:a[i+2])<n)i+=2
  const dx=a[i+2]-a[i],dz=a[i+3]-a[i+1],l=hypot(dx,dz)
  const t=north?(-n-a[i+1])/dz:(n-a[i])/dx
  return [a[i]+t*dx-d*dz/l,a[i+1]+t*dz+d*dx/l,atan2(dz,dx)]
 }
 return [(n,d)=>axis(7,n,d),(n,d)=>axis(25,n,d)]
}
const gaps=[[36,61,100,112,142,166,211,222,261,286,343,348,416,598,618,628,661,667],
 [743,780,807,813,840,907,944,957,1026,1055,1094,1106,1125,1135,1148]]
const rows=[[0,118,136,4.65],[0,182,201,4.65],[0,232,251,4.65],[0,297,324,4.65],
 [0,365,397,4.65],[0,426,454,4.65],[0,602,611,4.65],[0,636,651,4.65],
 [1,790,801,-4.53],[1,815,833,4.53],[1,987,1007,-4.53],[1,1115,1116,4.53]]
export function zhBays(r){
 const sites=axes(r),bays=[]
 for(const [i,start,end,d] of rows){
  for(let n=start;n<=end;n+=6.5){
   const [x,z,a]=sites[i](n,d)
   bays.push([x,z,(d>0?PI/2:-PI/2)-a,0,'hillside'])
  }
 }
 return bays
}
function line(site,start,end,d){
 const a=[]
 for(let i=start;i<end;i+=2)a.push(...site(i,d).slice(0,2))
 return [...a,...site(end,d).slice(0,2)]
}
const walks=[[0,39,340,-8.4],[0,43,340,8.5],[0,354,410,-8.6],[0,355,656,9.1],
 [0,422,656,-8.7],[1,749,1139,-8.1],[1,747,1140,8.7]]
// Reuse the surveyed paths for the walkers and the background map.
// Keep the side connections and the endpoints of the zebra crossings.
export function prepareZh({p,r}){
 const [east,north]=axes(r)
 p[512][2]=[37,-726,37,-737,...line(north,749,1139,8.7),209,-1144]
 p[1091][2]=[9,-742,11,-746,...line(north,749,1139,-8.1),187,-1152]
 p[513][2]=[422,-641,...line(east,426,656,-8.7),...p[513][2].slice(8)]
 p[2459][2]=[443,-614,...line(east,445,656,9.1),660,-566]
 p[1078][2]=[38,-723,...line(east,42,338,-8.4),346,-656]
 p[480][2]=[71,-701,...line(east,74,334,8.5),340,-637,344,-636]
}
export function zhWalks(map){
 const r=map.r.slice()
 for(const id of [7,25])r[id]=[r[id][0],'',r[id][2]]
 return {...map,r}
}
export function zhPaint(c,r,real,fine){
 const sites=axes(r)
 function paint(a,w,color,dash=[]){
  c.setLineDash(dash);c.lineWidth=w;c.strokeStyle=color;c.beginPath()
  for(let j=0;j<a.length;j+=2)c.lineTo(a[j],a[j+1])
  c.stroke()
 }
 c.save();c.lineJoin='round';c.lineCap='butt'
 for(const [i,start,end,d] of walks){
  const site=sites[i],s=Math.sign(d)
  const a=line(site,start,end,d)
  paint(a,2.74,real?'#c5ab8c':'#d8bc9b')
  if(fine&&!i){
   for(let j=-2;j<=2;j++)paint(line(site,start,end,d+j*.46),.43,'#9a734b77',j%2?[.46,.46]:[0,.46,.46,0])
  }
  let from=start
  for(const n of [...gaps[i],end+5]){
   const stop=Math.min(end,n-4.4)
   if(stop>from)paint(line(site,from,stop,s*5.47),2.5,'#859452')
   from=Math.max(from,n+4.4)
  }
 }
 for(const [i,from,to,d] of rows){
  paint(line(sites[i],from-3.3,to+3.3,d*.93),3.26,real?'#646568':'#898b8d')
 }
 c.restore()
}
export function zhStreet(art,h,r,p,b,lights=[]){
 const sites=axes(r),cars=zhBays(r)
 const at=([x,z,a],turn=0)=>art.place(x,h(x,z),z,a+turn)
 art.level('trees',710)
 for(let i=0;i<2;i++)for(const s of [-1,1]){
  const site=sites[i]
  for(let n=(i?752:46)+(s+1)*1.5;n<(i?1141:657);n+=7.25+.82*cos(n)){
   if(gaps[i].some(g=>Math.abs(g-n)<5.1))continue
   if(!i&&s<0&&(Math.abs(n-168)<9||Math.abs(n-258)<9))continue
   const point=site(n,s*(5.59+.33*sin(n))),[x,z]=point
   if(cars.some(([u,v])=>hypot(x-u,z-v)<3.8)||lights.some(([u,v])=>hypot(x-u,z-v)<1.65))continue
   const f=at(point),height=11+2.6*sin(n*8),pine=!i&&(s<0||n>194)
   f.cyl(0,height*.43,0,.47,height*.91,'#695343')
   f.cyl(0,.44,0,.48,1.17,'#cdc7b6')
   if(pine){
    for(let j=0;j<5;j++){
     const w=5.92+.72*sin(n)-j*.65
     f.part('spire',0,height*.55+j*1.32,0,w,4.38,w,j%2?'#385b43':'#31533d',j)
     const a=n+j*2.4
     f.part('hedge',cos(a)*w*.24,height*.52+j*1.31,sin(a)*w*.24,w*.72,2.43,w*.62,j%2?'#35573c':'#42674b',a)
    }
   }else{
    for(let j=0;j<4;j++){
     const u=sin(j*2.1)*1.8,v=cos(j*2.1)*1.8
     f.rod(0,height*.4,0,u,height*.74,v,.21,'#695343')
     f.part('stone',u,height*.79+(j===3?2.3:0),v,5.84,6.5,5.32,j%2?'#466730':'#597938',j)
    }
   }
  }
 }
 art.level('land',460)
 const post=(n,d)=>{
  const q=at(sites[0](n,d),PI/2)
  q.cyl(0,1.47,0,.076,3.1,'#878784')
  return q
 }
 const park=post(178,6.36)
 park.box(0,2.6,0,.76,.79,.08,'#2256a3')
 for(const [x,y,w,t] of [[-.13,0,.073,.52],[.02,.22,.28,.07],[.02,-.02,.28,.07],[.16,.1,.067,.27]])
  park.box(x,2.6+y,.05,w,t,.027,'#fffbea')
 const stop=post(165,5.12)
 for(const [w,col,d] of [[.79,'#bd3e31',.05],[.66,'#2256a3',.09]])
  stop.part('cyl',0,2.6,d,w,.05,w,col,0,0,0,PI/2)
 for(const s of [-1,1])stop.box(0,2.6,.134,.69,.065,.027,'#bd3e31',0,s*PI/4)
 const give=post(661,4.32)
 for(let j=0;j<16;j++){
  give.box(0,2.18+j*.048,.06,.054*(j+1),.05,.05,'#bf3725')
  if(j>3&&j<14)give.box(0,2.18+j*.048,.1,.054*(j-3),.05,.04,'#fffbea')
 }
 art.level('land')
}
