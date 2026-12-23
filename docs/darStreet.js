// Normalize offsets to face south on the slopes and east on cross streets.
const {PI,atan2,cos,sin,hypot}=Math
function site(r,id,n,d){
 const a=r[id][2],j=[434,1013,295,517].includes(id)?0:1,s=a[j]<a.at(j-2)?2:-2
 let i=s===2?0:a.length-2
 while(i+2*s>=0&&i+2*s<a.length&&a[i+s+j]<n)i+=s
 const dx=a[i+s]-a[i],dz=a[i+s+1]-a[i+1],t=atan2(dz,dx)
 const k=(n-a[i+j])/(j?dz:dx)
 return [a[i]+dx*k-d*sin(t),a[i+1]+dz*k+d*cos(t),t]
}
export function darBays(r){
 const out=[]
 for(const [id,d,...ns] of [
  [434,4.16,-398,-391,-384],[1013,4.67,-286],[295,4.52,-189],
  [1014,-4.55,1107,1154,1161],[1014,4.48,1104,1215,1222],
  [1408,-4.53,1093,1125,1186,1221],[1408,4.61,1117,1262,1269],
  [517,4.16,-368,-361,-354,-307,-300],
  [533,-4.15,1194,1201,1208],[435,4.48,1116]
 ]){
  for(const n of ns){
   const [x,z,a]=site(r,id,n,d)
   out.push([x,z,(d>0?PI/2:-PI/2)-a,0,'hillside'])
  }
 }
 return out
}
export function paintDar(c,r,real,fine){
 c.save();c.lineCap='butt';c.lineJoin='round'
 const tar=real?'#656669':'#888b8d',tile=real?'#b5a995':'#d6c9af'
 function line(a,w,col,dash=[]){
  c.beginPath();c.lineWidth=w;c.strokeStyle=col;c.setLineDash(dash)
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.stroke()
 }
 line(r[1014][2].slice(0,6),6.22,real?'#54555a':'#7e8084')
 line([-420,1044.4,-357,1050,-313,1060],5.42,real?'#8d8376':'#ada392')
 const bank=[-242,1290,-233.3,1279,-224,1268,-187,1233]
 line(bank,1.85,tile)
 if(fine)line(bank,1.85,'#847c755f',[.052,.43])
 line([-217,1299,-196,1278,-171,1260,-159,1252,-120,1222],5.52,real?'#877e6e':'#aca391')
 line([-153,1143,-141,1139],7.12,tar)
 for(const [x,z,t] of darBays(r)){
  const u=3.38*sin(t),v=3.38*cos(t)
  line([x-u,z-v,x+u,z+v],2.92,tar)
 }
 // Transverse strips at the entrance to the riverside lane.
 const [x,z,t]=site(r,533,1153,0)
 for(const d of [-.41,.41]){
  const u=x+d*cos(t),v=z+d*sin(t)
  line([u+2.67*sin(t),v-2.67*cos(t),u-2.67*sin(t),v+2.67*cos(t)],.42,'#37383a')
  line([u+2.67*sin(t),v-2.67*cos(t),u-2.67*sin(t),v+2.67*cos(t)],.17,'#e4deb1',[.43,.47])
 }
 c.restore()
}
export function darStreet(art,h,r,p,b,lights=[]){
 const bays=darBays(r)
 function at(x,z,t=0){return art.place(x,h(x,z),z,t)}
 const place=(...args)=>at(...site(r,...args))
 art.level('land',510)
 // Masonry at the water's edge, keeping the bridge approach open.
 function wall(x,z,X,Z,pipe=false){
  const dx=X-x,dz=Z-z,n=Math.ceil(hypot(dx,dz)/2.34),w=hypot(dx,dz)/n
  for(let j=0;j<n;j++){
   const u=x+dx*(j+.5)/n,v=z+dz*(j+.5)/n
   const f=at(u,v,atan2(dz,dx))
   f.box(0,.08,0,w+.05,1.19,.4,'#928474')
   f.box(0,.72,0,w+.07,.15,.49,'#bcb4a3')
   for(let k=0;k<3;k++)f.box((k-1)*w/3,.38,0,w/3-.035,.44,.43,k%2?'#a89783':'#ab9e8b')
   if(pipe){
    f.cyl(0,1.04,0,.078,.66,'#705944')
    f.rod(-w/2,1.34,0,w/2,1.34,0,.107,'#d29a34')
   }
  }
 }
 wall(-245.4,1315,-229,1288)
 wall(-229,1288,-216,1273)
 wall(-216,1273,-186,1246,true)
 wall(-169,1255,-128,1223)
 // Dark iron rail on the river side of Prudnaya.
 for(let z=1145;z<1187;z+=2.24){
  const f=place(525,z,-5.12)
  f.box(0,.09,0,2.64,.82,.42,'#9a815f')
  f.box(-1.25,.91,0,.116,1.67,.14,'#363934')
  for(let j=-5;j<=5;j++)f.box(j*.222,1.03,0,.04,1.21,.04,'#343634')
  for(const y of [.65,1.49])f.box(0,y,0,2.56,.068,.069,'#343633')
 }
 // Brick frontage and metal gates opposite the low parapet.
 for(const [x,z,w] of [[-142.5,1248.1,7.2],[-156,1258.5,9.4]]){
  const f=at(x,z,2.48)
  f.box(0,1.61,0,w,3.5,.3,'#e3d9be')
  f.box(0,.29,0,w,.71,.36,'#a2917d')
  for(let k=0;k<10;k++)f.box(0,.81+.26*k,0,w,.019,.317,'#b7a791')
  f.box(0,2.21,.19,1.71,.93,.093,'#793f31')
  f.box(0,2.21,.25,1.47,.71,.07,'#59656a')
  for(let j=-3;j<=3;j++)f.box(j*.18,2.21,.31,.036,.84,.034,'#452f28')
 }
 function sign(id,n,d,type,reverse=false){
  const [x,z,t]=site(r,id,n,d),f=at(x,z,t+(reverse?-PI/2:PI/2))
  f.cyl(0,1.28,0,.077,2.83,'#747878')
  if(type==='priority'){
   for(const [w,v,col] of [[.76,.06,'#fffef1'],[.625,.098,'#e5b733']])f.box(0,2.38,v,w,w,.05,col,0,PI/4)
  }else if(type==='hump'){
   f.box(0,2.4,.05,.81,.81,.078,'#195aa5')
   for(let j=1;j<=16;j++)f.box(0,2.74-j*.04,.104,.044*j,.043,.025,'#fff9e9')
   f.part('orb',0,2.21,.132,.4,.19,.042,'#34363a')
  }else{
   for(let i=1;i<=21;i++){
    f.box(0,2.08+i*.039,.06,i*.045,.042,.056,'#be3426')
    if(i>4&&i<19)f.box(0,2.08+i*.039,.095,(i-4)*.045,.042,.025,'#fff9ed')
   }
  }
 }
 sign(1013,-238,3.91,'priority')
 sign(295,-180,3.94,'priority')
 sign(533,1256,-4.27,'hump',true)
 sign(533,1182,-4.09,'yield',true)
 sign(1408,1216,-3.99,'yield',true)
 const origin=at(0,0),base=h(0,0)
 for(const [id,d,...ns] of [[1014,-5.3,1094,1121,1144,1175,1203],[1408,-5.1,1132,1156,1182,1198],[517,4.83,-425,-393,-376,-345],[295,-4.75,-221,-196,-173]]){
  let prev
  for(const n of ns){
   const [x,z,t]=site(r,id,n,d)
   if(bays.some(([u,v])=>hypot(u-x,v-z)<3.24)||lights.some(([u,v])=>hypot(u-x,v-z)<1.15))continue
   const f=at(x,z,t),y=h(x,z)+7.18-base
   f.cyl(0,3.5,0,.225,7.55,'#918f84')
   f.box(0,6.98,0,.13,.11,1.71,'#595854')
   for(const j of [-.67,0,.67]){
    const x1=x-j*sin(t),z1=z+j*cos(t)
    f.cyl(0,7.13,j,.11,.21,'#45423c')
    if(!prev)continue
    const [a,b,c,k]=prev,u=a-j*sin(k),v=c+j*cos(k),U=(u+x1)/2,V=(v+z1)/2,m=(y+b)/2-.68
    origin.rod(u,b,v,U,m,V,.028,'#403f3c')
    origin.rod(U,m,V,x1,y,z1,.028,'#403f3c')
   }
   prev=[x,y,z,t]
  }
 }
 art.level('trees',690)
 function tree([x,z,t],seed,small=false){
  if(lights.some(([u,v])=>hypot(x-u,z-v)<1.34)||bays.some(([u,v])=>hypot(x-u,z-v)<3.3))return
  const f=at(x,z,t),H=small?4.7:8.24+1.4*sin(seed)
  f.cyl(0,H*.37,0,small?.16:.36,H*.87,'#6e553e')
  if(small){f.part('stone',0,3.86,0,3.74,3.81,3.7,'#597b3d');return}
  for(let j=0;j<4;j++){
   const a=seed+j*2.06,u=cos(a)*1.59,v=sin(a)*1.59
   f.rod(0,2.71,0,u,H*.78,v,.17,'#64523d')
   f.part('stone',u,H*.78+j*.59,v,5.58,6.04,5.63,j%2?'#547539':'#476731',a)
  }
 }
 for(const [id,d,...ns] of [
  [434,5.83,-407,-379,-365],[1013,-5.65,-295,-270],[295,-5.43,-214,-194,-172],[295,5.41,-207,-183],
  [1014,4.43,1109,1149,1179],[1014,-4.85,1141,1172],
  [1408,5.35,1087,1097,1108,1142,1151,1167,1194,1242,1283,1311,1338],
  [1408,-5.68,1104,1124,1172,1228,1241,1266,1280,1306,1324],
  [517,5.19,-423,-399,-379,-323,-310,-279],[517,-4.91,-416,-393,-360,-319,-293,-272],
  [435,-7,1111,1122,1131],[533,4.96,1185,1198,1210,1224,1280,1293,1305],
  [525,-6.94,1150,1158,1169,1181]
 ])for(const n of ns)tree(site(r,id,n,d),n,id===1014||id===1408&&n>1300)
 for(const [x,z,X,Z] of [[-241,1318,-217,1277],[-217,1277,-187,1251],[-168,1250,-131,1221],[-195,1285,-216,1306]]){
  const n=Math.ceil(hypot(X-x,Z-z)/2.32)
  for(let i=0;i<n;i++){
   const u=x+(X-x)*i/n,v=z+(Z-z)*i/n
   if(i%4===0)tree([u,v,0],i+v)
   at(u,v).part('hedge',0,.79,0,3.58,2.4+.64*cos(i),3.24,i%2?'#647d39':'#527137',i)
  }
 }
 for(const z of [1091,1094,1097,1320,1323])place(1408,z,4.72).part('hedge',0,.47,0,2.51,1.41,1.48,z>1200?'#783f41':'#527a39')
 art.level('land')
}
