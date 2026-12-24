const {PI,sin,cos,hypot,atan2}=Math
function site(r,id,n,d){
 const a=r[id][2],j=id===608||id===430?0:1,step=id===374||id===608?-2:2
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
const paths=[[608,-1200,-1154,-5.78],[608,-1143,-1069,-5.77],[608,-1059,-1020,-4.82],[608,-1008,-932,-5.07]]
export function telWalks(map){
 const r=map.r.slice(),p=map.p.slice()
 r[608]=[r[608][0],r[608][1],r[608][2].slice(12)]
 for(const args of paths)p.push([1.52,'',trace(map.r,...args)])
 return {...map,r,p}
}
export function telBays(r){
 const out=[]
 for(const [id,d,...ns] of [
  [608,4.12,-1141,-1129,-1121,-1114,-995,-988],
  [608,-4.11,-1190,-1183,-1176,-1169,-1082,-1075],
  [374,4.16,-356,-349,-342,-335,-328,-263,-255,-247]
 ]){
  for(const n of ns){
   const [x,z,t]=site(r,id,n,d)
   out.push([x,z,(d>0?PI/2:-PI/2)-t,0,'hillside'])
  }
 }
 return out
}
export function paintTel(c,r,real,fine){
 const tar=real?'#827c76':'#989186'
 c.save();c.lineJoin='round';c.lineCap='butt'
 function line(a,w,col,dash=[]){
  c.beginPath();c.lineWidth=w;c.strokeStyle=col;c.setLineDash(dash)
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.stroke()
 }


 line(trace(r,608,-1220,-924,0),5.53,tar)
 line(r[160][2],5.55,'#756f67')
 line(r[430][2].slice(0,8),5.5,'#b2a792')
 line(r[430][2].slice(0,8),3.9,'#968879')
 for(const [x,z,t] of telBays(r)){
  const u=3.29*sin(t),v=3.29*cos(t)
  line([x-u,z-v,x+u,z+v],2.74,'#a79e91')
 }
 for(const [id,lo,hi,d] of paths){
  const a=trace(r,id,lo,hi,d)
  line(a,1.89,'#92897d');line(a,1.7,'#c2b7a6')
  if(fine)for(let j=-2;j<=2;j++){
   const row=trace(r,id,lo,hi,d+j*.31)
   line(row,.29,j%2?'#e2d9c8':'#9f9b93',j%2?[.53,.51,1.02,.5]:[1,.49,.51,1.04,.5,.51])
  }
 }
 for(const [lo,hi,dash] of [[-469,-371,[]],[-371,-292,[3,4]],[-273,-183,[]],[-174,-132,[2.7,3.5]],[-116,-50,[3,4]]])
  line(trace(r,374,lo,hi,0),.14,'#e8e4d8',dash)
 for(const d of [-1.42,1.42]){
  const a=trace(r,374,-264,-263.54,d)
  line(a,2.33,'#423d36');line([...site(r,374,-263.75,d-1.13).slice(0,2),...site(r,374,-263.75,d+1.13).slice(0,2)],.31,'#dbac44',[.21,.21])
 }
 c.restore()
}
export function telStreet(art,height,r,p,b,lamps=[]){
 const at=(x,z,t=0)=>art.place(x,height(x,z),z,t)
 const bays=telBays(r)
 art.level('land',430)
 function tree(x,z,n){
  if(lamps.some(([u,v])=>hypot(x-u,z-v)<1.7)||bays.some(([u,v])=>hypot(x-u,z-v)<3.84))return
  const f=at(x,z)
  const h=6.1+1.42*sin(n)
  f.cyl(0,1.87,0,.27,4.36,'#69513e')
  for(let i=0;i<3;i++){
   const u=cos(n+2.38*i),v=sin(n+2.38*i)
   f.rod(0,1.9,0,u*1.2,h*.8,v*1.2,.14,'#695341')
   f.part('stone',u*1.2,h*.81+i*.61,v*1.2,4.23,4.59,4.11,i%2?'#507035':'#65833b',i)
  }
 }


 for(const [id,d,...ns] of [
  [608,-3.96,-1140,-1103,-1096,-1053,-1028,-1001,-991,-982,-975,-954,-946,-939],
  [608,4.14,-1194,-1187,-1160,-1093,-1065,-1025,-1019,-1011,-980,-972,-950,-939],
  [160,-4.33,-660,-651,-644,-635,-625,-617],[160,4.5,-656,-642,-623],
  [374,5.6,-462,-448,-434,-419,-403,-389,-376,-361,-350,-338,-327,-316,-305,-269,-237,-224,-208,-193,-170,-108,-88],
  [374,-5.4,-461,-445,-414,-404,-339,-323,-304,-261,-249,-215,-201,-175],
  [430,4.4,-1699,-1691,-1684,-1677,-1668]
 ])for(const n of ns){
  const [x,z]=site(r,id,n,d)
  tree(x,z,n)
 }
 for(const [id,a,end,d] of [[608,-1197,-1156,-7.21],[608,-1141,-1072,-7.18],[608,-1056,-1021,4.29],[608,-978,-941,-6.3],[608,-960,-935,4.25],[160,-661,-610,-5.1],[430,-1697,-1666,4.24]]){
  for(let n=a;n<end;n+=1.64){
   const [x,z,t]=site(r,id,n,d)
   at(x,z,t).part('hedge',0,.54,0,2.26,1.34+.22*sin(n),1.27,'#486832',n)
  }
 }
 for(let n=-104;n<-53;n+=3.7){
  const f=at(...site(r,374,n,-5.97))
  f.cyl(0,1.48,0,.22,3.31,'#68513b')
  for(let j=0;j<4;j++)f.part('stone',0,2.32+j,0,2.91-j*.49,3.6,2.94-j*.49,j%2?'#365b37':'#416439',j)
  f.box(0,.74,-1.2,.32,2,.33,'#ebdeba')
  f.part('pyr',0,1.86,-1.2,.48,.35,.48,'#994b32')
  f.box(1.85,.3,-1.2,3.71,.73,.23,'#ccbea7')
  for(let k=1;k<16;k++)f.box(k*.23,1,-1.2,.047,1.31,.049,'#403d36')
 }
 for(const [n,d] of [[-1081,4.26],[-1209,-4.33]]){
  for(let i=0;i<4;i++){
   const f=at(...site(r,608,n+i*1.54,d)),color=i===3?'#b55837':'#29584a'
   f.box(0,.65,0,1.32,1.11,.95,color)
   f.box(0,1.23,0,1.38,.09,1.03,'#283b35')
   for(const x of [-.49,.49])f.box(x,.1,0,.14,.21,.77,'#323235')
  }
 }
 // Masonry boundary and garage doors on the link from Krupskoy.
 for(let n=-643;n<-605;n+=1.8){
  const f=at(...site(r,160,n,4.35))
  const gate=n>-623&&n<-616
  f.box(0,.84,0,2.04,2.59,.26,gate?'#77857b':'#c0b7a3')
  f.box(0,2.18,0,2.08,.12,.37,'#625f5b')
  if(!gate)for(let j=0;j<5;j++)f.box(0,.29+j*.36,-.14,2.02,.021,.025,'#867f6c')
 }
 // Northbound roadside signs.
 for(const [z,limit] of [[-197,true],[-255,false],[-405,true]]){
  const f=at(...site(r,374,z,-3.42)).frame(0,0,0,-PI/2)
  f.cyl(0,1.65,0,.083,3.72,'#747674')
  if(limit){
   for(const [w,c,v] of [[.81,'#be3328',0],[.65,'#f5f3ea',.05]])f.part('cyl',0,3.13,v,w,.06,w,c,0,0,0,PI/2)
   f.sign(0,3.13,.09,.48,.33,'40','#251f19','#f5f3ea')
  }
  if(z===-197){
   for(const [w,c,v] of [[.81,'#be3328',0],[.66,'#2456a2',.04]])f.part('cyl',0,2.28,v,w,.05,w,c,0,0,0,PI/2)
   for(const s of [-1,1])f.rod(-.24,s*.24+2.28,.082,.24,-s*.24+2.28,.082,.058,'#bd372d')
  }else if(!limit){
   for(const [w,c,v] of [[.71,'#fffdfa',0],[.55,'#e6bf32',.05]])f.box(0,3.11,v,w,w,.06,c,0,PI/4)
   f.box(0,2.1,0,.76,.76,.07,'#286da4')
   f.sign(0,2.1,.05,.66,.56,'▲','#ffffff','#286da4')
  }
 }
 art.level('land')
}
