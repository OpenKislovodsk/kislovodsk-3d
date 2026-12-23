// Olkhovskaya and the bend of Prudnaya. Offsets use the stored road direction.
const {sin,cos,atan2,PI}=Math
function at(r,id,n,d){
 const a=r[id][2],j=id===472?0:1,s=id===1387||id===163||id===1386?-1:1
 let i=0
 while(i+4<a.length&&s*(a[i+2+j]-n)<0)i+=2
 const dx=a[i+2]-a[i],dz=a[i+3]-a[i+1],t=atan2(dz,dx),k=(n-a[i+j])/(j?dz:dx)
 return [a[i]+k*dx-d*sin(t),a[i+1]+k*dz+d*cos(t),t]
}
function walk(r){
 const path=[-172,1482]
 for(const [id,start,end,d] of [[163,1480,1463,3.78],[163,1462,1459,3.13],[1386,1458,1452,3.13],[1387,1451,1449,3.13],[1387,1448,1320,3.78]]){
  for(let n=start;n>=end;n--)path.push(...at(r,id,n,d).slice(0,2))
 }
 return path
}
export function olWalks(map){
 const r=map.r.slice(),p=map.p.slice()
 for(const i of [472,1387,1386,2576])r[i]=[r[i][0],'',r[i][2]]
 p.push([1.32,'',walk(r)])
 return {...map,r,p}
}
export function olBays(r){
 return [52,59].map(n=>{
  const [x,z,t]=at(r,472,n,4.55)
  return [x,z,PI/2-t,0,'hillside']
 })
}
export function paintOl(c,r,real){
 c.save();c.lineJoin='round';c.lineCap='butt';c.setLineDash([])
 function line(a,w,col){
  c.beginPath()
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.strokeStyle=col;c.lineWidth=w;c.stroke()
 }
 const asphalt=real?'#85817a':'#989691'
 for(const id of [472,1387,1386,526])line(r[id][2],r[id][0]+.28,asphalt)
 line(r[2576][2],5.9,'#a29985')
 line(r[163][2].slice(-8),5.83,'#b0a38d')
 line(walk(r),1.47,'#c1b8aa')
 for(const [x,z,t] of olBays(r))line([x-3.56*sin(t),z-3.56*cos(t),x+3.56*sin(t),z+3.56*cos(t)],3.63,'#a59884')
 c.restore()
}
export function olStreet(art,height,r,p,b){
 art.level('land',355)
 function place(id,n,d){
  const [x,z,t]=at(r,id,n,d)
  return art.place(x,height(x,z),z,t)
 }
 // Rough limestone retaining blocks along the planted slope.
 for(const [id,a,end,d] of [[2576,1219,1238,-3.73],[526,1250,1325,-3.83]]){
  for(let n=a;n<end;n+=2.23){
   const f=place(id,n,d),w=n>1258&&n<1330?2.56:n<1240?2.8:2.34
   f.box(0,.13,0,w,1.23,.51,n%2<1?'#baaa8d':'#b7a68b')
   f.box(0,.78,0,w,.12,.57,'#d3c8b0')
   f.box(w*.46,.37,0,.13,.96,.53,'#9d947f')
   for(let j=-2;j<=2;j++)f.box(.4*j,.34+.14*sin(n+j),.266,.34,.18,.04,'#ad9c81')
  }
 }
 for(const [id,a,end,d] of [[2576,1223,1235,-7],[526,1253,1324,-9.77],[526,1308,1328,10.39]]){
  for(let n=a;n<end;n+=6.4){
   const f=place(id,n,d+sin(n)),h=6.68+cos(n)
   f.cyl(0,2.14,0,.36,5.32,'#605240')
   for(let j=-1;j<=1;j++){
    f.rod(0,2.82,0,j*1.66,h*.8,sin(n+j),.14,'#604f3c')
    f.part('stone',j*1.66,h-j*j,cos(n+j),5.94,6.44,6.11,j?'#517338':'#688b40',n)
   }
  }
 }
 for(let n=1252;n<1266;n+=1.86){
  const f=place(526,n,8.18)
  f.part('hedge',0,.52,0,2.74,1.87,1.84,'#577531',n)
  for(let j=-1;j<=1;j++)f.part('stone',j*.56,1.22+sin(n+j)*.19,-.53,.52,.5,.52,'#f2eed9',n)
 }
 // Prudnaya 8. Masonry boundary, barred windows and a covered balcony.
 const a=b[8629][5],t=atan2(a[5]-a[3],a[4]-a[2])
 const house=art.place(-122.5,height(-122.5,1302.5),1302.5,t)
 house.box(0,2.55,3.94,14.76,8.86,8.01,'#d4caba')
 house.box(0,7.04,3.94,15.54,.34,8.65,'#53473e')
 for(const y of [1.95,5.12])for(const x of [-4.65,0,4.65]){
  house.box(x,y,-.15,2.3,1.95,.14,'#f6f2e9')
  house.box(x,y,-.24,2.12,1.8,.09,'#3e535b')
  for(let i=-3;i<=3;i++)house.box(x+.3*i,y,-.32,.049,1.81,.06,'#443832')
 }
 for(const y of [1.07,4.23]){
  house.box(0,y,-.73,5.68,.21,1.55,'#736050')
  for(let i=-10;i<=10;i++)house.box(i*.27,y+.53,-1.45,.047,1.03,.05,'#443938')
  house.box(0,y+1.05,-1.45,5.55,.088,.09,'#443938')
 }
 for(let n=1281;n<1306;n+=2.12){
  const f=place(526,n,7.77)
  f.box(0,.5,0,2.44,2.58,.25,n<1286?'#393334':'#bab4ab')
  f.box(0,1.81,0,2.5,.13,.35,'#564d46')
 }
 // Left bend chevrons and the garden wall beyond the footway.
 for(let n=1336;n<=1356;n+=2.15){
  const f=place(526,n,9.52)
  f.box(0,.68,0,2.38,2.97,.34,'#8c8274')
  f.box(0,2.16,0,2.4,.15,.43,'#665548')
 }
 const arrow=place(526,1349,8.55).frame(0,0,0,PI*.77)
 for(const x of [-1.12,1.12])arrow.cyl(x,.85,0,.078,2.54,'#68665e')
 arrow.box(0,1.74,0,2.97,.74,.085,'#f4eee0')
 for(let j=-2;j<=2;j++)for(const side of [-1,1])arrow.rod(j*.55-.17,1.74,.071,j*.55+.14,1.74+side*.31,.071,.15,'#b43223')
 // The covered frontage and sign stack visible from the junction.
 const canopy=art.place(-192.96,height(-192.96,1482),1482,atan2(17,-1))
 canopy.box(0,.17,-1.13,15.56,1.46,2.35,'#9d8f76')
 canopy.box(0,3.85,-1.15,15.79,.11,2.69,'#827a68')
 for(let i=-7;i<=7;i+=2){
  canopy.box(i,2.28,-2.17,.082,3.18,.082,'#4b443b')
  canopy.box(i,3.71,-1.19,.092,.16,2.55,'#504337')
  canopy.box(i,2.15,-.33,1.43,1.49,.17,'#f2eee7')
  canopy.box(i,2.15,-.46,1.18,1.27,.12,'#485964')
  canopy.box(i,2.15,-.55,.071,1.27,.04,'#f5f3ef')
 }
 for(const y of [1.12,1.71,3.68])canopy.box(0,y,-2.17,15.48,.074,.068,'#443730')
 const sign=art.place(-188.04,height(-188.04,1480),1480,PI)
 sign.cyl(0,1.67,0,.087,3.91,'#7d807d')
 sign.part('orb',0,3.24,0,.79,.79,.11,'#ba3928')
 sign.part('orb',0,3.24,.054,.64,.64,.064,'#f7f3e7')
 sign.sign(0,3.24,.092,.45,.36,'40','#202021','#f7f3e7',true)
 sign.box(0,1.57,0,.71,.71,.079,'#366c9e')
 sign.box(0,1.52,.05,.125,.41,.036,'#ffffff')
 sign.box(0,1.74,.05,.46,.14,.036,'#c13f30')
 art.level('land')
}
