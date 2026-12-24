// Крупской от Закурганной. Положение створок и высоты оград оценочные.
export function krupWest(art,height,r,p,b){
 const a=r[595][2],iron='#484849',grey='#aba9a3',white='#e6dfcf',brick='#ae7156'
 // Сопрягаем смещения в вершинах оси. Положительная сторона справа к востоку.
 function point(x,d){
  let i=0
  while(a[i+2]<x)i+=2
  const slope=j=>Math.atan2(a[j+3]-a[j+1],a[j+2]-a[j])
  const t=slope(i),u=i?slope(i-2):t,v=slope(i+2),k=(x-a[i])/(a[i+2]-a[i])
  const shift=d*((1-k)*Math.tan((t-u)/2)+k*Math.tan((v-t)/2))
  const X=x-d*Math.sin(t)+shift*Math.cos(t)
  const Z=a[i+1]+k*(a[i+3]-a[i+1])+d*Math.cos(t)+shift*Math.sin(t)
  return [X,height(X,Z),Z]
 }
 art.level('land',460)
 function run(side,start,end,type,color,h=1.85){
  const gate=type==='gate',mesh=type==='mesh',sheet=type==='sheet'
  const count=gate?1:Math.ceil((end-start)/2.35)
  let [x,y,z]=point(start,side*6.35)
  for(let j=1;j<=count;j++){
   const [X,Y,Z]=point(start+(end-start)*j/count,side*6.35)
   const w=Math.hypot(X-x,Z-z),m=w/2,rise=(Y-y)/2
   const f=art.place((X+x)/2,(Y+y)/2,(Z+z)/2,Math.atan2(Z-z,X-x))
   const bar=(v,t,size,c)=>f.rod(-m,v-rise,t,m,v+rise,t,size,c)
   const panel=(low,high,depth,c,t=0)=>f.box(0,(low+high)/2,t,Math.hypot(w,2*rise)+.025,high-low,depth,c,0,Math.atan2(2*rise,w))
   if(gate||sheet){
    panel(-.04,h,.105,color)
    for(let u=-m+.1;u<m;u+=.19)f.box(u,h/2+rise*u/m,-side*.066,.033,h,.04,gate?iron:'#818586')
    for(const v of [.11,h-.04])bar(v,-side*.08,.075,iron)
    if(gate){
     for(const q of [-1,1])f.box(q*m,1+q*rise,0,.24,2.48,.28,grey)
     if(w>2)f.box(0,h/2,-side*.1,.072,h,.067,iron)
     f.box(.24,1,-side*.17,.22,.047,.11,'#c8bca3')
    }else{
     bar(2.49,-.19,.099,'#e1ae3a')
     f.box(-m,1.12-rise,-.19,.073,2.79,.073,iron)
    }
   }else{
    const top=mesh?.59:h
    panel(-.37,top,.27,color)
    bar(top,0,.31,mesh?'#7a7268':'#bab5aa')
    if(mesh){
     f.box(-m,1.28-rise,0,.08,1.67,.08,iron)
     bar(2,0,.056,iron)
     for(let u=-m+.11;u<m;u+=.23)f.box(u,1.34+rise*u/m,0,.017,1.32,.017,iron)
     for(const v of [1,1.33,1.66])bar(v,0,.016,iron)
    }else{
     f.box(-m,h/2-rise,0,.19,h+.33,.34,color)
     if(type==='block'||type==='brick'){
      panel(-.3,.48,.32,'#948e83')
      for(let v=.5;v<h-.12;v+=type==='brick'?.18:.31)bar(v,-side*.139,.017,'#766f64')
     }
    }
   }
   x=X;y=Y;z=Z
  }
 }
 const left=(...q)=>run(-1,...q),right=(...q)=>run(1,...q)
 left(-1657,-1645,'wall',grey)
 left(-1645,-1642,'gate','#713336',2.06)
 left(-1642,-1620,'wall',grey)
 left(-1620,-1573,'mesh','#585147')
 left(-1573,-1529,'wall',white,.71)
 left(-1529,-1481,'mesh','#766959')
 left(-1481,-1462,'block','#cbbda5')
 left(-1462,-1459,'gate','#858989')
 left(-1459,-1439,'block','#cbbda5')
 // Разрывы у домов, выходящих на линию ограды.
 right(-1656,-1635,'block',grey)
 right(-1624,-1614,'brick',brick)
 right(-1601,-1597,'wall',white)
 right(-1597,-1594,'gate','#72412f',2)
 right(-1594,-1582,'wall',white)
 right(-1568,-1552,'brick',brick)
 right(-1552,-1551,'gate','#683c2e')
 right(-1551,-1530,'wall',grey)
 right(-1530,-1517,'sheet','#9c9d9b')
 right(-1502,-1482,'sheet','#9c9d9b')
 right(-1482,-1473,'wall',grey)
 right(-1459,-1449,'wall',grey)
 // Two brick shells set back from the street. Footprints and heights estimated.
 art.level('land',950)
 for(const [n,color,roof] of [[-1550,'#a85b40','#574840'],[-1539,'#c98054','#78655a']]){
  const f=art.place(...point(n,14),Math.atan2(-45,51)+Math.PI)
  const concrete='#c3b4a1',glass='#382f2d'
  f.box(0,2.51,0,9.4,8.78,10.8,color)
  for(const y of [0,3.44,6.8])f.box(0,y,0,9.51,.33,10.89,concrete)
  f.box(0,7,0,10.37,.23,11.65,roof)
  f.part('pyr',0,8.09,0,10.42,2.05,11.71,roof)
  for(const side of [-1,1]){
   for(const x of [-4.53,0,4.53])f.box(x,3.47,side*5.42,.29,6.86,.12,concrete)
   for(const y of [1.84,5.21]){
    for(const x of [-2.51,2.51]){
     f.box(x,y,side*5.49,1.81,1.96,.1,glass)
     f.box(x,y,side*5.56,.073,1.98,.07,'#644943')
     f.box(x,y-.99,side*5.55,1.98,.08,.27,concrete)
    }
    for(const z of [-2.9,1.53])f.box(side*4.73,y,z,.12,1.86,1.56,glass)
   }
   f.box(side*1.47,1.4,7.31,.37,3.26,.37,color)
  }
  f.box(0,1.32,5.55,1.29,2.64,.21,glass)
  f.box(0,2.97,6.52,3.91,.17,2.67,roof)
  f.part('pyr',0,3.41,6.52,3.94,.78,2.7,roof)
  for(let i=0;i<4;i++)f.box(0,-.15*i,6+i*.39,2.53,.51,.45,concrete)
 }
 art.level('land')
}
