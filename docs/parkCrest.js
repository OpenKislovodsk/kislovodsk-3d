// Гребень терренкура 2Б. План площадки, интервал деревьев и габариты
// скамеек оценены с дорожки. Покрытие следует уклону местности.
const {cos,sin,hypot,PI}=Math
const spur=[1410.8,1356.3,1406,1358.6,1403,1360.6,1400,1361]
const bay=[1400.4,1357,1398.45,1361,1397.4,1365.5]
export function paintParkCrest(c,r,real,fine){
 c.save()
 c.lineCap='round'
 c.lineJoin='round'
 c.setLineDash([])
 function line(path,w,col){
  c.beginPath()
  for(let i=0;i<path.length;i+=2)c.lineTo(path[i],path[i+1])
  c.lineWidth=w
  c.strokeStyle=col
  c.stroke()
 }
 const brown=real?'#a47555':'#c38c66',sand=real?'#c8936d':'#dba97f'
 line(bay,5.54,brown)
 line(bay,5.22,sand)
 line(spur,1.62,brown)
 line(spur,1.41,sand)
 if(fine){
  line([1409.9,1357,1406,1358.8,1403,1360.5,1400,1361.1],.52,'#d5aa81')
  // The worn patches in front of the seats.
  for(const [x,z] of [[1397.4,1359],[1396,1363.5]]){
   line([x+.91,z-.86,x+.48,z+1.04],1.14,'#b78461')
  }
  for(let i=0;i<130;i++){
   const u=2.4*sin(i*3.87),v=4.65*cos(i*1.61)
   c.fillStyle=i%2?'#dbb38e':'#ae805d'
   c.fillRect(1398.61+u-v*.334,1361+v,.093,.064)
  }
 }
 c.restore()
}
export function parkCrest(art,height,r,p,b,trees=[]){
 const seats=[[1397.4,1359],[1396,1363.5]]
 const iron='#363d3a',plank='#926240'
 art.level('land',560)
 for(const [x,z] of seats){
  const base=height(x,z),f=art.place(x,base,z,-PI/2+.28)
  for(const u of [-.97,.97]){
   for(const d of [-.228,.228]){
    const [X,,Z]=f.world(u,0,d)
    f.rod(u,height(X,Z)-base-.18,d,u,.44,d,.081,iron)
   }
   f.rod(u,.413,-.3,u,.413,.3,.09,iron)
   f.rod(u,.385,-.221,u,1.04,-.368,.073,iron)
   f.rod(u,.48,.18,u,.67,.18,.056,iron)
   f.box(u,.69,-.015,.088,.065,.58,plank)
  }
  for(let i=0;i<5;i++){
   const wood=i%2?'#794d32':plank
   f.box(0,.477,i*.117-.224,2.54,.056,.106,wood)
   f.box(0,.573+i*.101,-.235-.023*i,2.54,.093,.061,wood,0,0,0,-.22)
  }
 }
 const sign=art.place(1405.63,height(1405.63,1356.81),1356.81,-1.31)
 sign.box(0,1.04,0,.181,2.67,.17,'#815532')
 sign.box(0,2.336,0,.209,.092,.2,'#584230')
 sign.box(0,1.644,.1,.739,1.17,.07,'#f1eee0')
 sign.box(0,2.15,.138,.74,.086,.024,'#396b54')
 sign.sign(0,1.878,.14,.643,.26,'№ 2Б','#23483b','#f1eee0',true)
 for(const u of [-1,1]){
  sign.rod(.16*u,1.47,.15,0,1.65,.15,.057,'#396b54')
  sign.box(0,1.41,.148,.057,.43,.04,'#396b54')
 }
 const lines=[r[266],r[267],p[18],p[105],[1.62,'',spur],[5.6,'',bay]]
 const occupied=seats.map(([x,z])=>[x,z,1.42])
 occupied.push([1405.63,1356.81,1])
 for(let j=0;j<trees.length;j+=2){
  const x=trees[j],z=trees[j+1]
  if(x>1370&&x<1510&&z>1280&&z<1465)occupied.push([x,z,1.58])
 }
 function clear(x,z,d){
  if(z<1296||z>1450||occupied.some(([u,v,k])=>hypot(x-u,z-v)<d+k))return false
  for(const [width,,a] of lines)for(let j=2;j<a.length;j+=2){
   const dx=a[j]-a[j-2],dz=a[j+1]-a[j-1]
   const u=x-a[j-2],v=z-a[j-1]
   const t=Math.min(1,Math.max(0,(u*dx+v*dz)/(dx*dx+dz*dz||1)))
   if(hypot(u-t*dx,v-t*dz)<width*.5+d)return false
  }
  occupied.push([x,z,d])
  return true
 }
 let seed=1356
 function random(){
  seed=(Math.imul(1664525,seed)+1013904223)>>>0
  return seed/4294967296
 }
 function tree(x,z,pine){
  if(!clear(x,z,1.63))return
  const f=art.place(x,height(x,z),z,random()*PI*2)
  const h=pine?13+random()*5:8+random()*4
  const bark=pine?'#895034':'#534537'
  art.level('trees',850)
  f.cyl(0,.407*h-.36,0,.37,.814*h+.73,bark)
  if(pine)f.cyl(0,.129*h,0,.394,.26*h,'#604435')
  for(let k=0;k<5;k++){
   const a=2.4*k,y=h*(pine?.66+k*.063:.46+k*.115)
   const d=2.38-k*.33,u=cos(a)*d,v=sin(a)*d
   f.rod(0,y-1.48,0,u,y,v,.106,bark)
   const green=pine?(k%2?'#305336':'#436644'):(k%2?'#59783a':'#406735')
   f.part('stone',u,y+.89,v,4.17,pine?2.98:4.13,3.72,green,a)
  }
 }
 function bush(x,z){
  if(!clear(x,z,1.64))return
  const f=art.place(x,height(x,z),z)
  art.level('trees',570)
  f.part('hedge',0,.57,0,2.25,1.86,2.14,random()<.5?'#456634':'#4c733e')
  f.part('hedge',.36,.85,.21,1.59,1.51,1.52,'#55783d')
 }
 const a=[...r[266][2].slice(-8)]
 const end=r[267][2]
 for(let i=end.length-4;i>=0;i-=2)a.push(end[i],end[i+1])
 let s=0
 for(let j=2;j<a.length;j+=2){
  const dx=a[j]-a[j-2],dz=a[j+1]-a[j-1],l=hypot(dx,dz)
  for(;s<l;s+=3.1+random()*1.17){
   function site(offset,delta=0){
    return [a[j-2]+((s+delta)*dx+offset*dz)/l,a[j-1]+((s+delta)*dz-offset*dx)/l]
   }
   const z=site(0)[1]
   tree(...site(7.6+random()*1.7),z<1377||random()<.67)
   tree(...site(12+random()*5,1.5),true)
   tree(...site(18+random()*6,2.3),random()<.84)
   tree(...site(-9-random()*4),z<1380&&random()<.58)
   tree(...site(-17-random()*6,1),z<1380&&random()<.67)
   bush(...site(11+random()*4,2))
   bush(...site(-6-random()*1.2))
   if(z<1350)bush(...site(6.1,1.4))
  }
  s-=l
 }
 art.level('land')
}
