// Survey streets normalized to face east or south, using the original axes.
const {PI,atan2,cos,sin,hypot}=Math
function site(r,id,n,d){
 const a=r[id][2],j=[175,2019,21].includes(id)?1:0,s=a[j]<a.at(j-2)?2:-2
 let i=s===2?0:a.length-2
 while(i+2*s>=0&&i+2*s<a.length&&a[i+s+j]<n)i+=s
 const dx=a[i+s]-a[i],dz=a[i+s+1]-a[i+1],t=atan2(dz,dx)
 const k=(n-a[i+j])/(j?dz:dx)
 return [a[i]+dx*k-d*sin(t),a[i+1]+dz*k+d*cos(t),t]
}
function trace(r,id,a,b,d){
 const out=[]
 for(let n=a;n<b;n+=2.3)out.push(...site(r,id,n,d).slice(0,2))
 return [...out,...site(r,id,b,d).slice(0,2)]
}
export function oktBays(r){
 const out=[]
 for(const [id,d,...ns] of [
  [184,-4.42,-912,-891],
  [627,4.45,-741,-734,-727,-686,-679],[627,-4.4,-839,-832],
  [1235,4.45,-577,-514,-507,-499,-492,-485],[1235,-4.47,-522,-515,-508,-501],
  [2019,4.11,-1262,-1255,-1235,-1228,-1221,-1214,-1192,-1185,-1178,-1171,-1164,-1157,-1150,-1113],
  [2019,-4.16,-1258,-1251,-1237,-1230,-1223,-1216,-1196,-1189,-1182,-1175,-1168,-1154,-1147,-1126,-1119,-1112],
  [21,4.22,-1219,-1184,-1177],[1105,-4.41,-758,-738,-731,-724,-689,-666,-659,-651,-644,-637,-630],
  [175,3.32,-1158,-1138,-1131,-1124,-1038,-1002,-986,-976],
  [175,-3.32,-1101,-1088,-1081,-1030,-998]
 ]){
  for(const n of ns){
   const [x,z,t]=site(r,id,n,d)
   out.push([x,z,(d>0?PI/2:-PI/2)-t,0,'hillside'])
  }
 }
 for(const [id,d,start,count] of [[1235,6.22,-611.79,5],[1235,6.22,-593.37,2],[21,-6.16,-1222,7]]){
  for(let j=0;j<count;j++){
   const [x,z,a]=site(r,id,start+j*3.07,d)
   out.push([x,z,-a+(j%3?PI:0),2,'hillside'])
  }
 }
 return out
}
const walks=[
 [184,-938,-863,-6.95],[184,-934,-863,7.06],
 [627,-846,-662,7.38],[627,-846,-664,-7.44],
 [1235,-636,-553,-7.1],[1235,-633,-555,10.12],[1235,-535,-400,-7.14],[1235,-534,-401,7.28],
 [625,-587,-357,-8.18],[625,-588,-362,9.36],
 [1105,-797,-618,-7.06],[1105,-799,-619,6.83],
 [2019,-1272,-1107,-6.56],[2019,-1271,-1106,7.22],
 [21,-1331,-1170,7.81],[21,-1332,-1232,-6.92],[21,-1226,-1173,-9.73]
]
export function oktWalks(map){
 const r=map.r.slice(),p=map.p.slice()
 for(const id of [184,627,1235,625,1105,2019,21])r[id]=[r[id][0],'',r[id][2]]
 for(const args of walks)p.push([1.75,'',trace(r,...args)])
 return {...map,r,p}
}
export function paintOkt(c,r,real,fine){
 c.save();c.lineCap='butt';c.lineJoin='round'
 const tar=real?'#646669':'#87898b',tile=real?'#ab9f91':'#d5c7ad'
 function line(a,w,col,dash=[]){
  c.beginPath();c.lineWidth=w;c.strokeStyle=col;c.setLineDash(dash)
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.stroke()
 }
 for(const args of walks){
  const a=trace(r,...args)
  line(a,2.21,tile)
  if(fine)line(a,2.2,'#8d827759',[.04,.39])
 }
 // The southern end of Odesskaya becomes a rough enclosed yard.
 const gravel=trace(r,175,-1057,-920,0)
 line(gravel,5.08,real?'#978b78':'#b6a691')
 if(fine)for(let j=0;j<19;j++)line(trace(r,175,-1056,-920,.26*(j-9)),.13,j%2?'#685e555a':'#ebd9bb5c',[.11,.28+.036*(j%7)])
 for(const [x,z,t,k] of oktBays(r)){
  const u=3.44*sin(t),v=3.44*cos(t)
  line([x-u,z-v,x+u,z+v],k?3.11:2.97,z>-1060&&x<-538&&x>-609?'#a99b84':tar)
 }
 c.restore()
}
export function oktStreet(art,h,r,p,b,lights=[]){
 const bays=oktBays(r)
 const at=(x,z,t)=>art.place(x,h(x,z),z,t)
 const place=(...args)=>at(...site(r,...args))
 art.level('land',495)
 // Green shopfront, shelters and bays at the western approach.
 function facade(id,i,j,levels,tone,shop=false){
  const a=b[id][5],dx=a[j]-a[i],dz=a[j+1]-a[i+1],L=hypot(dx,dz)
  const f=at(a[i]+dx/2,a[i+1]+dz/2,atan2(dz,dx)),n=Math.max(1,Math.floor(L/3.25))
  const H=b[id][1],floor=H/levels
  f.box(0,H*.47,.04,L,H*1.03,.2,tone)
  f.box(0,.28,.16,L,1.42,.24,'#b89b8d')
  for(let k=0;k<n;k++)for(let l=0;l<levels;l++){
   const x=L*((k+.5)/n-.5),y=floor*(l+.56),w=shop&&!l?2.65:1.64
   f.box(x,y,.19,w+.18,1.89,.13,'#ece6d9')
   f.box(x,y,.28,w,1.68,.094,'#485c65')
   f.box(x,y,.34,.082,1.7,.078,'#f5f1e6')
   f.box(x,y+.38,.34,w,.069,.068,'#f5f1e6')
   if(l&&k%4===2){
    f.box(x,y-1,.7,2.87,.17,1.4,'#c0b8aa')
    f.box(x,y-.46,1.31,2.72,1,.14,'#dfdacb')
    f.box(x,y+.48,1.31,2.69,.85,.1,'#66787b')
    for(const u of [-1.3,-.43,.43,1.3])f.box(x+u,y+.5,1.38,.078,1.02,.08,'#fff7e5')
   }
  }
  if(shop){
   f.box(0,3.14,1.06,L,.21,2.13,'#dfded1')
   f.box(0,3.38,2.09,L,.53,.16,'#317951')
  }
 }
 facade(2852,8,0,2,'#e8e4df',true)
 facade(221,10,8,2,'#d7c4a6')
 facade(1612,0,2,3,'#cab797')
 facade(187,2,4,3,'#b8b0a0')
 facade(112,0,2,3,'#c8b69e')
 facade(112,2,4,3,'#c8b69e')
 facade(2855,8,0,5,'#ddd7c6')
 // Timber pickets, limestone and low metal pedestrian barriers.
 for(const [id,d,lo,hi,type] of [
  [1105,-9.07,-764,-709,0],[1105,-9.18,-694,-677,0],
  [1235,9.08,-512,-481,1],[1235,9.3,-458,-435,1],
  [21,5.14,-1330,-1308,2],[21,5.18,-1294,-1276,2],[1235,4.02,-414,-399,2]
 ]){
  for(let n=lo;n<hi;n+=2.16){
   const f=place(id,n,d)
   if(type===0){
    f.box(0,.1,0,2.32,.69,.27,'#98856b')
    for(let j=-5;j<=5;j++)f.box(j*.205,1.23,0,.176,1.96,.11,j%2?'#855033':'#73422a')
    f.box(-1.1,1,0,.145,2.6,.17,'#51423b')
   }else if(type===1){
    f.box(0,.52,0,2.32,2.67,.36,'#9a8970')
    f.box(0,1.92,0,2.35,.15,.46,'#bbae96')
    for(let j=0;j<5;j++)f.box(0,.17+j*.36,0,2.33,.029,.39,'#80735d')
   }else{
    f.cyl(-1.1,.48,0,.088,1.27,'#767f78')
    for(const y of [.17,.92])f.box(0,y,0,2.29,.065,.068,'#939e9d')
    for(const s of [-1,1])f.rod(-1.11,.54+s*.36,0,1.11,.54-s*.36,0,.047,'#8c9594')
   }
  }
 }
 for(const [id,n,d,a,kind] of [[21,-1249,-4.25,-1,'P'],[184,-917,-4.33,-1,'bus'],[1235,-578,-4.02,-1,'bus'],[2019,-1121,4.2,1,'bus'],[1235,-397,4.06,1,'yield'],[21,-1323,-4.1,-1,'yield']]){
  const [x,z,t]=site(r,id,n,d),f=at(x,z,t+a*PI/2)
  f.cyl(0,1.36,0,.077,3.04,'#777c77')
  if(kind==='P')f.sign(0,2.5,.055,.7,.78,'P','#fff8e9','#245796',true)
  if(kind==='bus'){
   f.box(0,2.53,.05,.68,.89,.075,'#295f9a')
   f.box(0,2.58,.099,.54,.61,.02,'#faf7ee')
   f.box(0,2.57,.12,.42,.24,.028,'#333735')
   for(let j=-1;j<=1;j++)f.box(.125*j,2.61,.15,.103,.097,.03,'#f1eee1')
   for(const s of [-1,1])f.part('orb',.13*s,2.43,.144,.084,.083,.036,'#333735')
  }
  if(kind==='yield')for(let j=1;j<=21;j++){
   f.box(0,2.11+j*.038,.05,j*.044,.042,.06,'#ba3428')
   if(j>4&&j<19)f.box(0,2.11+j*.038,.088,(j-4)*.044,.042,.022,'#fff9ef')
  }
 }
 art.level('trees',690)
 function tree(id,n,d){
  const [x,z,t]=site(r,id,n,d)
  if(lights.some(([u,v])=>hypot(x-u,z-v)<1.56)||bays.some(([u,v])=>hypot(x-u,z-v)<3.48))return
  const f=at(x,z,t),H=8.86+1.54*cos(n)
  f.cyl(0,H*.37,0,.39,H*.86,'#67523b')
  if(id===1105||id===627)f.cyl(0,.55,0,.405,1.36,'#dfd9c6')
  for(let j=0;j<4;j++){
   const a=n+j*2.09,u=cos(a)*1.88,v=sin(a)*1.88
   f.rod(0,2.71,0,u,H*.8,v,.16,'#6a5541')
   f.part('stone',u,H*.79+j*.59,v,5.7,6.36,5.81,j%2?'#527538':'#456630',a)
  }
 }
 for(const [id,lo,hi,skip] of [
  [627,-842,-666,[-776,-752]],[1235,-630,-404,[-544,-427]],
  [1105,-797,-621,[-787,-770,-748,-702,-674]],[625,-582,-362,[-504,-460,-447,-424]],
  [2019,-1267,-1111,[-1245,-1203,-1134,-1124]],[21,-1330,-1176,[-1302,-1269,-1242,-1229,-1212,-1194]]
 ]){
  for(const side of [-1,1])for(let n=lo+(side===1?3:0);n<hi;n+=9.27){
   if(skip.some(k=>Math.abs(k-n)<4.1))continue
   if(id===1235&&side===1&&n<-585)continue
   tree(id,n,side*(id===2019?5.94:5.26))
  }
 }
 for(let n=-1265;n<-1110;n+=9.75)tree(2019,n,10.1)
 for(let n=-1327;n<-1174;n+=10.11)tree(21,n,10.24)
 for(let n=-1146;n<-1116;n+=7.76)tree(175,n,-5.69)
 for(let n=-1139;n<-1117;n+=1.32)place(175,n,-4.51).part('hedge',0,.58,0,1.85,1.59,1.08,'#5f7f39')
 for(let n=-1101;n<=-1080;n+=3.62)place(175,n,-5.57).part('spire',0,1.43,0,1.93,3.45,1.88,'#59762e')
 art.level('land')
}
