// Katykhina is indexed west to east. Other approaches use increasing z.
const {PI,sin,cos,hypot,atan2}=Math
function site(r,id,n,d){
 const a=r[id][2],j=id===454||id===375?0:1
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
 [376,529,629,5.19],[376,532,630,-4.53],
 [454,-1434,-1389,-5.33],[454,-1374,-1347,-5.47],
 [454,-1332,-1302,5.64],[454,-1287,-1231,5.7],
 [454,-1219,-1176,-6.62],[454,-1219,-1176,6.45],
 [454,-1161,-1117,-4.72],[454,-1100,-1093,-5.18],
 [454,-1079,-1057,-5.08],[454,-1043,-981,-4.56],
 [454,-965,-932,-4.31],[454,-917,-888,-4.45],[454,-875,-818,-4.47]
]
export function katWalks(map){
 const r=map.r.slice(),p=map.p.slice()
 for(const id of [376,454])r[id]=[r[id][0],'',r[id][2]]
 for(const args of paths)p.push([1.53,'',trace(r,...args)])
 return {...map,r,p}
}
export function katBays(r){
 const out=[]
 for(const [id,d,...ns] of [
  [376,4.26,542,549,556,563,571],[375,4,-779,-772,-765],
  [454,4.35,-1428,-1421,-1414,-1407,-1400,-1393,-1373,-1366,-1359],
  [454,-4.28,-1415,-1407,-1399,-1372,-1365,-1269,-1255],
  [454,4.31,-1201,-1198,-1195,-1192,-1189,-1186,-1183,-1180],
  [454,-4.24,-1095,-1079,-1071,-1064,-1031,-1024,-1009,-1002,-989],
  [454,4.23,-1095,-1067,-1032,-997,-982,-959,-952,-894,-869,-861,-854],
  [1394,4.27,840,847,854]
 ]){
  for(const n of ns){
   const [x,z,t]=site(r,id,n,d)
   out.push([x,z,(d>0?PI/2:-PI/2)-t,0,'hillside'])
  }
 }
 return out
}
export function paintKat(c,r,real,fine){
 const tar=real?'#73716e':'#95918c',dust=real?'#a19683':'#c0ae94'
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
 for(const [lo,hi,d] of [[-1433,-1389,5.92],[-1203,-1194,5.4],[-1111,-1103,5.21],[-1141,-1129,-4.8]]){
  line(trace(r,454,lo,hi,d),5.9,dust)
 }
 for(const [x,z,t] of katBays(r)){
  const u=3.47*sin(t),v=3.47*cos(t)
  line([x-u,z-v,x+u,z+v],2.6,z>1185||z>815&&x>-800?dust:tar)
 }
 // The short uphill link has a rough, unmarked surface.
 line(r[375][2],6.59,'#938a7e')
 if(fine)for(let i=-12;i<=12;i++)line(trace(r,375,-805,-684,.228*i),.129,i%2?'#64584959':'#f0dcc251',[.12,.27+.14*sin(i)])
 line(r[1394][2],6.61,dust)
 line(r[1394][2],4.71,tar)
 c.restore()
}
export function katStreet(art,height,r,p,b,lamps=[]){
 const at=(x,z,t=0)=>art.place(x,height(x,z),z,t)
 const place=(...args)=>at(...site(r,...args))
 const blue='#296085',ivory='#ece8d8',steel='#797a76',dark='#303d43'
 art.level('land',500)
 function sign(n,d){
  const f=place(454,n,d).frame(0,0,0,d<0?-PI/2:PI/2)
  f.cyl(0,1.5,0,.077,3.36,steel)
  return f
 }
 for(const [n,d] of [[-1421,7.91],[-1105,6.25],[-1133,-5.4]]){
  const f=place(454,n,d).frame(0,0,0,d>0?PI:0)
  for(const x of [-2.2,2.2]){
   f.cyl(x,1.19,-.71,.091,2.75,blue)
   f.cyl(x,1.22,.71,.091,2.75,blue)
   f.box(x,.97,0,.056,.072,1.48,blue)
  }
  f.box(0,.98,-.72,4.44,.063,.068,blue)
  for(let k=-5;k<=5;k++){
   const t=k*.116
   f.box(0,1.27+1.51*cos(t),1.51*sin(t),4.71,.083,.195,'#497f98',0,0,0,t)
  }
  for(const x of [-1.33,1.33])f.box(x,.21,-.31,.12,.56,.45,dark)
  for(let j=0;j<4;j++)f.box(0,.51,-.59+j*.14,3.72,.077,.127,'#977451')
  const s=sign(n+2.6,Math.sign(d)*3.81)
  s.box(0,2.47,0,.64,.91,.074,blue)
  s.box(0,2.55,.05,.54,.57,.04,ivory)
  s.box(0,2.57,.09,.43,.21,.05,dark)
  for(let k=-1;k<=1;k++)s.box(k*.132,2.61,.125,.097,.084,.04,ivory)
  for(const u of [-.12,.12])s.part('orb',u,2.47,.1,.086,.086,.066,dark)
 }
 for(const n of [-1433,-1148]){
  const f=sign(n,-3.92)
  f.box(0,2.59,0,.83,.83,.073,ivory,0,PI/4)
  f.box(0,2.59,.052,.68,.68,.05,'#ddaa21',0,PI/4)
 }
 const warning=sign(-1177,-4.07)
 for(const [d,c,z] of [[.79,'#b13328',0],[.62,ivory,.048]])warning.part('cyl',0,2.04,z,d,.061,d,c,0,0,0,PI/2)
 warning.sign(0,2.04,.098,.46,.31,'40',dark,ivory)
 for(let i=0;i<20;i++){
  warning.box(0,3.43-i*.04,.02,.054+i*.047,.043,.065,'#b62725')
  if(i>=4&&i<18)warning.box(0,3.43-i*.04,.063,.05+(i-4)*.047,.043,.037,ivory)
 }
 for(const x of [-.1,.1]){
  warning.part('orb',x,3,.1,.085,.085,.055,dark)
  warning.rod(x,2.96,.108,x-.06,2.84,.108,.053,dark)
  for(const s of [-1,1])warning.rod(x-.06,2.84,.1,x-.06+s*.09,2.76,.1,.032,dark)
 }
 const kiosk=place(454,-1430,-6.78)
 kiosk.box(0,.51,0,3.41,1.44,2.12,ivory)
 kiosk.box(0,1.64,0,3.36,.94,2.11,'#53696c')
 kiosk.box(0,2.29,0,3.79,.29,2.51,'#407168')
 for(let k=-2;k<=2;k++)kiosk.box(k*.81,1.65,1.09,.059,1,.13,ivory)
 const bays=katBays(r)
 function tree(id,n,d,poplar=false){
  const [x,z,t]=site(r,id,n,d)
  if(lamps.some(([u,v])=>hypot(x-u,z-v)<1.7)||bays.some(([u,v])=>hypot(x-u,z-v)<3.84))return
  const f=at(x,z,t),h=7.24+1.15*sin(n)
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
 for(const [id,a,end,d,step] of [
  [376,539,621,-5.42,9.5],[376,578,625,4.61,13],[375,-797,-757,6.3,9],
  [454,-1424,-1393,-5.1,9],[454,-1330,-1302,-5.02,11.2],[454,-1284,-1234,-6.22,8.2],
  [454,-1221,-1172,-5.17,2.88],[454,-1221,-1172,5.16,3.08],[454,-1160,-1149,6.31,6],
  [454,-1077,-1060,5.7,9],[454,-1040,-984,5.39,9.6],[454,-1043,-989,-5.13,9.82],
  [454,-962,-936,-5.64,9.1],[454,-915,-887,5.52,8.64],[454,-871,-826,5.28,8.2],
  [1394,725,894,-4.73,7.78],[1394,833,899,5.03,7.18]
 ])for(let n=a;n<end;n+=step)tree(id,n,d,id===454&&Math.abs(n+986)<4)
 for(const [id,a,end,d] of [[1394,728,903,-3.53],[1394,865,905,3.66],[454,-1222,-1175,-4.3],[454,-1155,-1141,-4.11],[454,-1130,-1119,-4.21]]){
  for(let n=a;n<end;n+=1.68){
   const f=place(id,n,d)
   f.part('hedge',0,.55,0,2.31,1.46+.41*sin(n),1.48,'#486632',n)
  }
 }
 art.level('land')
}
