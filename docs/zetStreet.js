const {PI,sin,cos,hypot,atan2}=Math
// Use z up to the bend and x on the eastbound arm. Positive offset is on the right.
function site(r,n,d){
 const a=r[63][2],j=n<0?1:0
 let i=j?0:a.indexOf(-862)-1
 while(i+4<a.length&&a[i+2+j]<n)i+=2
 const dx=a[i+2]-a[i],dz=a[i+3]-a[i+1],t=atan2(dz,dx)
 const k=(n-a[i+j])/(j?dz:dx)
 return [a[i]+dx*k-d*sin(t),a[i+1]+dz*k+d*cos(t),t]
}
function trace(r,lo,hi,d){
 const a=[]
 for(let n=lo;n<hi;n+=1.5)a.push(...site(r,n,d).slice(0,2))
 return [...a,...site(r,hi,d).slice(0,2)]
}
const paths=[
 [-1420,-1394,-5.78],[-1384,-1341,-5.78],[-1420,-1341,5.83],
 [-1327,-1238,-5.74],[-1327,-1238,5.75],[-1225,-1133,-5.86],[-1225,-1133,5.55],
 [-1103,-1070,-5.61],[-1060,-1017,-5.63],[-1103,-1017,9.13],
 [-1004,-966,-9.13],[-963,-931,-5.68],[-1004,-982,9.13],[-979,-931,6.04],[-915,-874,-5.86],[-915,-874,5.25],
 [281,316,-5.48],[281,373,5.41],[326,373,-5.83],[383,424,-6.1],[383,424,5.81],
 [436,585,-6.22],[436,585,5.87],[601,684,-6.18],[601,684,5.88],[689,710,-5.55]
]
export function zetWalks(map){
 const r=map.r.slice(),p=map.p.slice()
 r[63]=[r[63][0],'',r[63][2]]
 for(const args of paths)p.push([1.53,'',trace(r,...args)])
 return {...map,r,p}
}
export function zetBays(r){
 const out=[]
 for(const [d,...ns] of [
  [4.17,-1417,-1410,-1403,-1396,-1383,-1376,-1369,-1362,-1355,-1348],
  [-4.17,-1377,-1369,-1362,-1318,-1311,-1304,-1263,-1256,-1249,-1199,-1192,-1156],
  [4.22,-1322,-1315,-1308,-1168,-1161,-1087,-1052,-1045,-1038],
  [6.16,-1096,-1093,-1030,-1027,-994,-991,-988],
  [-6.16,-978,-975],
  [4.2,404,409,414,419,449,456,463,470,477,484,491,498,505,512,519,526,533,540,547,554,561,568,575,582],
  [4.19,621,628,635,642,649,656,663,670,677,695,702]
 ]){
  for(const n of ns){
   const [x,z,t]=site(r,n,d),turned=Math.abs(d)>5
   out.push([x,z,(d>0?PI/2:-PI/2)-t-(turned?PI/2:0),turned?2:0,'hillside'])
  }
 }
 return out
}
export function paintZet(c,r,real,fine){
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
 line(r[63][2],6,'#bcb6aa')
 line(r[63][2],5.5,tar)
 for(const [x,z,t] of zetBays(r)){
  const u=3.53*sin(t),v=3.53*cos(t)
  line([x-u,z-v,x+u,z+v],2.84,tar)
 }
 c.restore()
}
export function zetStreet(art,height,r,p,b,lamps=[]){
 const at=(x,z,t=0)=>art.place(x,height(x,z),z,t)
 const place=(...args)=>at(...site(r,...args))
 const blue='#296085',ivory='#ece8d8',steel='#797a76',dark='#303d43'
 art.level('land',500)
 const sign=(n,d)=>{
  const f=place(n,d).frame(0,0,0,d<0?-PI/2:PI/2)
  f.cyl(0,1.34,0,.079,3.15,steel)
  return f
 }
 for(const [n,d] of [[-1021,3.69],[422,3.71]]){
  const f=sign(n,d)
  f.box(0,2.58,0,.79,.79,.074,ivory,0,PI/4)
  f.box(0,2.58,.051,.65,.65,.038,'#e6b139',0,PI/4)
 }
 for(const n of [-1346,598]){
  const f=sign(n,-3.54)
  for(const [d,c,z] of [[.76,'#b33324',0],[.63,blue,.045]])f.part('cyl',0,2.54,z,d,.06,d,c,0,0,0,PI/2)
  for(const a of [-1,1])f.box(0,2.54,.09,.68,.063,.042,'#c72c22',0,a*PI/4)
 }
 const yieldSign=sign(711,3.66)
 for(let j=0;j<20;j++){
  yieldSign.box(0,2.15+j*.04,0,.06+j*.046,.043,.058,'#bc3021')
  if(j>3&&j<18)yieldSign.box(0,2.15+j*.04,.046,.06+(j-4)*.046,.043,.041,ivory)
 }
 const bays=zetBays(r)
 function tree(n,d,poplar=false){
  const [x,z,t]=site(r,n,d)
  if(lamps.some(([u,v])=>hypot(x-u,z-v)<1.7)||bays.some(([u,v])=>hypot(x-u,z-v)<3.84))return
  const f=at(x,z,t)
  if(n>430||n< -1340)f.cyl(0,.46,0,.38,1.31,'#e2dfce')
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
 for(const [lo,hi,d,step] of [
  [-1421,-1394,-4.22,7],[-1384,-1349,-4.4,8],[-1327,-1240,-4.41,7.7],[-1326,-1239,4.32,7.1],
  [-1225,-1171,-4.3,8.7],[-1224,-1136,4.23,7.5],[-1101,-1071,-4.3,7.5],[-1060,-1019,-4.3,7.75],
  [-1101,-1025,4.47,7.5],[-1004,-933,-4.3,8.2],[-1003,-932,4.29,8.25],
  [-914,-874,4.31,8],[-915,-875,-4.2,6.5],[282,315,-4.36,6.5],[282,323,4.19,9.2],
  [341,374,-4.14,7.8],[342,373,4.26,7.1],[383,423,-4.71,6.1],[383,420,4.1,6.4],
  [437,584,-4.4,7.2],[436,584,6.3,9.1],[606,683,-4.2,7.55],[604,686,6.52,8.7]
 ])for(let n=lo;n<hi;n+=step)tree(n,d,(n>353&&n<397&&d>0)||n< -1270&&n> -1320)
 for(const [lo,hi,d] of [[-1419,-1395,5.83],[-1175,-1161,-4.18],[-1058,-1020,-5],[-1005,-999,7],[445,515,6.86]]){
  for(let n=lo;n<hi;n+=2.23)place(n,d).part('hedge',0,.56,0,1.9,1.38+.26*sin(n),1.36,n< -1100?'#86983e':'#42652f',n)
 }
 art.level('land')
}
