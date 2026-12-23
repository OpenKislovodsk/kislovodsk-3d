const {PI,sin,cos,hypot,atan2}=Math
function site(r,id,n,d){
 const a=r[id][2],j=id===54?1:0
 const step=a[j]<a.at(j-2)?2:-2
 let i=step===2?0:a.length-2
 while(i+2*step>=0&&i+2*step<a.length&&a[i+step+j]<n)i+=step
 const dx=a[i+step]-a[i],dz=a[i+step+1]-a[i+1],t=atan2(dz,dx)
 const k=(n-a[i+j])/(j?dz:dx)
 return [a[i]+dx*k-d*sin(t),a[i+1]+dz*k+d*cos(t),t]
}
function trace(r,id,lo,hi,d){
 const a=[]
 for(let n=lo;n<hi;n+=1.5)a.push(...site(r,id,n,d).slice(0,2))
 return [...a,...site(r,id,hi,d).slice(0,2)]
}
const paths=[
 [53,302,412,-5.81],[53,426,564,-5.73],[53,591,638,-5.41],[53,651,765,-5.49],[53,780,844,-5.63],
 [53,303,341,5.74],[53,351,373,5.53],[53,383,403,5.7],[53,413,497,6.57],[53,509,579,5.79],
 [53,591,616,5.45],[53,627,642,5.45],[53,654,680,5.29],[53,690,738,5.5],[53,750,775,5.69],[53,806,844,5.67],
 [54,-1107,-1012,3.42],[54,-1107,-1012,-3.42],[54,-998,-909,4.84],[54,-998,-909,-5.71],
 [55,856,911,-5.61],[55,929,1031,-5.57],[55,1182,1269,4.99],[55,1044,1158,-5.33]
]
export function velWalks(map){
 const r=map.r.slice(),p=map.p.slice()
 for(const i of [53,54,55])r[i]=[r[i][0],'',r[i][2]]
 for(const args of paths)p.push([1.48,'',trace(r,...args)])
 return {...map,r,p}
}
export function velBays(r){
 const out=[]
 for(const [id,d,...ns] of [
  [53,-4.25,336,382,389,396,403,785,792,806,813,820],
  [53,4.28,430,437,444,451,458,516,523,531,538,553,560,567,574,733,759,766,819,826],
  [54,4.34,-968,-961,-954],[54,-4.33,-969,-961,-953,-945,-913],
  [55,-4.21,865,872,879,903,979,987,1033,1041,1068,1075,1082],
  [55,4.29,838,845,852,890,897,904,1006,1013,1020,1027,1115,1217,1224,1231,1238]
 ]){
  for(const n of ns){
   const [x,z,t]=site(r,id,n,d)
   out.push([x,z,(d>0?PI/2:-PI/2)-t,0,'hillside'])
  }
 }
 return out
}
export function paintVel(c,r,real,fine){
 const tar=real?'#73716e':'#95918c'
 c.save();c.lineJoin='round';c.lineCap='butt'
 function line(a,w,col,dash=[]){
  c.beginPath();c.lineWidth=w;c.strokeStyle=col;c.setLineDash(dash)
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.stroke()
 }
 for(const args of paths){
  const a=trace(r,...args)
  line(a,1.87,'#c2b7a6');line(a,1.54,'#988e82')
  if(fine)line(a,1.56,'#776d634f',[.056,1.27])
 }
 for(const id of [53,54,55]){
  line(r[id][2],6,'#bcb6aa')
  line(r[id][2],5.5,id===55?'#8b8680':tar)
 }
 line(trace(r,53,248,286,0),5.54,'#a89c87')
 line(trace(r,53,248,286,0),3.64,'#92887a')
 line(trace(r,54,-1109,-1014,0),5.5,'#b8afa5')
 line(trace(r,54,-1109,-1014,0),4.21,tar)
 for(const [id,n] of [[53,655],[55,1159]]){
  for(const k of [-1,1])line([...site(r,id,n+k*.86,-2.61).slice(0,2),...site(r,id,n+k*.86,2.61).slice(0,2)],.36,'#e5e2d5',[.44,.44])
 }
 for(const [x,z,t] of velBays(r)){
  const u=3.53*sin(t),v=3.53*cos(t)
  line([x-u,z-v,x+u,z+v],2.84,tar)
 }
 c.restore()
}
export function velStreet(art,height,r,p,b,lamps=[]){
 const at=(x,z,t=0)=>art.place(x,height(x,z),z,t)
 const place=(...args)=>at(...site(r,...args))
 const blue='#296085',ivory='#ece8d8',steel='#797a76',dark='#303d43'
 art.level('land',500)
 function sign(id,n,d){
  const f=place(id,n,d).frame(0,0,0,d<0?-PI/2:PI/2)
  f.cyl(0,1.34,0,.079,3.15,steel)
  return f
 }
 for(const [n,d] of [[751,-3.59],[542,3.54]]){
  const f=sign(53,n,d)
  f.box(0,2.64,0,.97,1.86,.07,'#ccdf46')
  for(const [w,c,z] of [[.76,'#bb3428',.05],[.62,ivory,.09]])f.part('cyl',0,2.21,z,w,.045,w,c,0,0,0,PI/2)
  f.sign(0,2.21,.13,.49,.29,'40',dark,ivory)
  for(let j=0;j<19;j++){
   f.box(0,3.45-.04*j,.06,.042+j*.046,.043,.05,'#bc3021')
   if(j>=4&&j<17)f.box(0,3.45-.04*j,.1,.05+(j-4)*.046,.043,.04,ivory)
  }
  for(const x of [-.1,.1]){
   f.part('orb',x,3.03,.15,.092,.092,.052,dark)
   f.rod(x,2.99,.14,x-.04,2.88,.14,.052,dark)
   for(const j of [-1,1])f.rod(x-.04,2.88,.14,x+j*.1,2.8,.14,.028,dark)
  }
 }
 for(const [id,n,d] of [[53,653,3.54],[55,1162,-3.67]]){
  const f=sign(id,n,d)
  f.box(0,2.57,0,.79,.79,.08,blue)
  for(let j=0;j<16;j++)f.box(0,2.87-.036*j,.06,.043+j*.041,.04,.043,ivory)
  f.part('orb',0,2.38,.103,.42,.16,.068,dark)
 }
 const stop=sign(55,1275,-3.66)
 for(const [d,c,z] of [[.75,'#ae3729',0],[.62,blue,.04]])stop.part('cyl',0,2.58,z,d,.06,d,c,0,0,0,PI/2)
 for(const a of [-1,1])stop.box(0,2.58,.09,.69,.07,.04,'#b72d23',0,a*PI/4)
 const give=sign(55,929,-3.67)
 for(let j=0;j<20;j++){
  give.box(0,2.15+j*.04,0,.06+j*.046,.043,.058,'#bc3021')
  if(j>3&&j<18)give.box(0,2.15+j*.04,.046,.06+(j-4)*.046,.043,.041,ivory)
 }
 for(const [a,b,d] of [[590,618,3.23],[625,631,3.23],[639,644,3.23],[653,681,3.23],[690,717,3.23],[650,699,-3.23]]){
  const count=Math.ceil((b-a)/2.1),half=(b-a)*.526/count
  for(let i=0;i<count;i++){
   const f=place(53,a+(i+.5)*(b-a)/count,d)
   f.cyl(-half,.34,0,.059,1.07,steel)
   for(const y of [.14,.8])f.box(0,y,0,2*half,.044,.049,'#b8bcb9')
   for(const y of [.14,.8])f.rod(-half,y,0,half,.94-y,0,.039,'#b8bcb9')
  }
 }
 const lamp=place(55,938,-4.24)
 lamp.cyl(0,.56,0,.44,1.43,steel)
 lamp.cyl(0,2.39,0,.17,4.9,dark)
 for(let i=-1;i<=1;i++){
  const y=i?4.38:5.04
  lamp.rod(0,3.51,0,i*.62,y,0,.084,dark)
  lamp.cyl(i*.62,y+.28,0,.37,.58,'#f7e5c4',1)
  lamp.part('spire',i*.62,y+.71,0,.61,.39,.61,dark)
 }
 const bays=velBays(r)
 function tree(id,n,d,poplar=false){
  const [x,z,t]=site(r,id,n,d)
  if(lamps.some(([u,v])=>hypot(x-u,z-v)<1.7)||bays.some(([u,v])=>hypot(x-u,z-v)<3.84))return
  const f=at(x,z,t)
  if(id===55&&n>1000&&n<1100)f.cyl(0,.46,0,.38,1.31,'#e2dfce')
  const h=7.24+1.15*sin(n)
  f.cyl(0,2.55,0,.36,5.79,'#675136')
  for(let i=0;i<4;i++){
   const u=cos(n+2.38*i),v=sin(n+2.38*i)
   if(poplar)f.part('stone',u*.27,4.52+2.53*i,v*.26,4.2-.41*i,7.3,4.21-.37*i,'#4e7034',i)
   else{
    f.rod(0,2.5,0,u*1.76,h*.81,v*1.76,.18,'#695341')
    f.part('stone',u*1.76,h*.81+i*.57,v*1.76,5.21,5.82,5.37,i%2?'#507035':'#65833b',i)
   }
  }
 }
 for(const [id,a,b,d,step] of [
  [53,254,282,4.1,7],[53,255,281,-4.4,8],[53,305,340,4.5,7],[53,352,372,4.28,7],[53,383,394,4.21,7],
  [53,305,414,-4.3,7.7],[53,426,566,-4.24,7.8],[53,594,614,4.11,8],[53,658,679,4.51,8],
  [53,663,766,-4.17,7.8],[53,691,737,4.42,8.3],[53,749,775,4.27,7.7],[53,786,833,-4.41,7.4],[53,806,835,4.19,7],
  [54,-1051,-1014,4.41,8],[54,-1044,-1014,-4.24,7],[54,-997,-913,-4.26,7.2],[54,-995,-940,4.11,7],
  [55,812,880,4.25,7],[55,857,870,-4.33,6],[55,972,1034,4.12,7.3],[55,1194,1222,-4.03,8],[55,1189,1241,4.04,8]
 ])for(let n=a;n<b;n+=step)tree(id,n,d,id===53&&n>698&&d<0||id===55&&d<0&&n<875)
 for(const [id,a,b,d] of [[53,663,766,-4.44],[54,-940,-921,-4.16],[55,943,970,-4.25],[55,1014,1055,-5.77],[55,1247,1271,4.06]]){
  for(let n=a;n<b;n+=id===55?3.55:1.68){
   const top=id===55,f=place(id,n,d)
   if(top)f.cyl(0,.43,0,.109,1.11,'#73513e')
   f.part('hedge',0,top?1.39:.56,0,top?1.26:2.12,top&&n<1100?3.1:1.29,1.32,'#426737',n)
  }
 }
 for(const [id,a,b,d] of [[53,472,497,4.3],[53,509,580,7.86],[55,1087,1116,-4.41],[55,1096,1109,4.53],[55,809,824,6.03]]){
  for(let n=a;n<b;n+=6.72){
   const f=place(id,n,d),h=id===55?.8:1.22
   f.cyl(0,2.73,0,.32,6.27,'#75563e')
   for(let j=0;j<8;j++)f.part('stone',0,h*(1.9+j*1.06),0,5.04-.55*j,h*3.63,5.04-.55*j,j%2?'#365f52':'#457265',j)
  }
 }
 art.level('land')
}
