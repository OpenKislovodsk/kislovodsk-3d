// Western Lomonosova. Distances and heights are approximate.
// Both road sections run northeast. Positive offsets face the lower side.
export function lomWest(art,height,r,p,b){
 const {atan2,cos,sin,ceil,hypot,PI}=Math
 function point(x,d){
  const a=r[x<-1567?475:362][2]
  let i=2
  while(x>a[i])i+=2
  const dx=a[i]-a[i-2],dz=a[i+1]-a[i-1],t=atan2(dz,dx)
  return [x-d*sin(t),a[i+1]+(x-a[i])*dz/dx+d*cos(t),t]
 }
 function at(x,d){
  const [u,v,t]=point(x,d)
  return art.place(u,height(u,v),v,t+(d>0?PI:0))
 }
 const steel='#939a94',bark='#61503c',dark='#52483f',brick='#a24c35'
 const greens=['#547638','#43652c','#64803e','#3d612c']
 art.level('land',425)
 // Stepped retaining masonry, capped concrete, steel gates and pedestrian rail.
 for(const [start,end,d,style] of [
  [-1602,-1597,-6.2,'brown'],[-1594,-1574,-6.2,'brown'],
  [-1552,-1513,-3.39,'rail'],[-1515,-1497,6.02,'cream'],[-1497,-1492,6.02,'gate'],
  [-1492,-1478,6.02,'cream'],[-1462,-1444,5.66,'green'],[-1444,-1439,5.66,'brown'],
  [-1438,-1420,5.66,'green'],[-1420,-1418,3.75,'concrete'],[-1404,-1400,3.75,'concrete'],
  [-1400,-1398,3.75,'concrete'],[-1426,-1419,-5.13,'stone'],[-1419,-1411,-5.13,'stone'],
  [-1411,-1400,-5.13,'stone'],[-1400,-1395,-5.13,'stone']
 ]){
  const n=ceil((end-start)/(style==='rail'?2:2.48)),step=(end-start)/n
  for(let i=0;i<n;i++){
   const x=start+(i+.5)*step,f=at(x,d),w=step/absCos(f)+.035
   if(style==='rail'){
    f.cyl(-w/2,.46,0,.069,1.35,steel)
    for(const j of [0,1]){
     f.box(0,.19+.77*j,0,w,.052,.054,steel)
     f.rod(-w/2,.19+.77*j,0,w/2,.96-.77*j,0,.044,steel)
    }
   }else if(style==='stone'){
    f.box(0,1,0,w,3.42,.46,'#817258')
    for(let j=0;j<7;j++)for(let k=-1;k<=1;k++){
     const v=cos(j*23+x+k)
     f.box(k*w/3+.04*v,.14+j*.39,.248,w*.322,.356,.095+.045*v,['#988768','#a69676','#b3a080'][k+1],0,.043*v)
    }
    f.box(0,2.74,0,w,.14,.55,'#b3a58d')
   }else if(style==='concrete'){
    f.box(0,.61,0,w,2.45,.29,'#c8bda4')
    f.box(-w*.49,.66,.13,.19,2.29,.14,'#aa9c81')
    f.box(0,1.91,0,w,.108,.65,'#814638',0,0,0,.29)
    for(let j=-3;j<=3;j++)f.box(j*w/7,1.961,.015,.037,.048,.65,'#663c35',0,0,0,.29)
   }else{
    const col={brown:'#774a38',cream:'#ddd5c3',green:'#285a43',gate:'#e5dac2'}[style]
    f.box(0,.11,0,w,.94,.224,'#948573')
    f.box(0,1.09,0,w,1.81,.116,col)
    f.box(-w/2,.89,0,.114,2.34,.17,dark)
    f.box(0,2,0,w,.081,.19,dark)
    if(style!=='cream')for(let k=-5;k<=5;k++)f.box(k*w/11,1.21,.072,.041,1.54,.04,col)
    if(style==='gate'){
     for(const h of [.52,1.72])f.box(0,h,.117,w,.066,.069,'#bba791')
     f.box((i===0?-1:1)*(w/2-.18),1.05,.135,.07,.24,.08,dark)
    }
   }
  }
 }
 function absCos(f){return Math.abs(f.world(1,0,0)[0]-f.world(0,0,0)[0])}
 // Corner building beyond Krylova. Follow both street-facing sides of the footprint.
 const [,,floors,,,a]=b[1321],h=b[1321][1]
 let base=0
 for(let i=0;i<8;i+=2)base+=height(a[i],a[i+1])/4
 for(const [i,j] of [[2,0],[4,2]]){
  const dx=a[j]-a[i],dz=a[j+1]-a[i+1],w=hypot(dx,dz)
  const f=art.place(a[i]+dx/2,base,a[i+1]+dz/2,atan2(dz,dx))
  f.box(0,h/2,.032,w,h,.093,brick)
  f.box(0,-.17,.06,w,1.36,.18,'#867a68')
  f.box(0,h-.06,.16,w,.16,.4,'#726d62')
  for(let y=.57;y<h-.15;y+=.176)f.box(0,y,.083,w,.014,.016,'#c27b61')
  for(let l=0;l<floors;l++)for(let k=-2;k<=2;k++){
   const u=k*w/5,v=h*(l+.53)/floors
   f.box(u,v,.092,1.62,1.75,.095,'#733c2d')
   f.box(u,v,.153,1.37,1.53,.04,'#2e3538')
   f.box(u,v,.18,.066,1.56,.06,'#54473e')
   f.box(u,v-.85,.15,1.73,.101,.38,'#ae8069')
  }
 }
 for(const [a1,a2,d] of [[-1606,-1590,5.21],[-1600,-1579,-5.08],[-1549,-1515,-5.93],
  [-1497,-1474,-4.93],[-1461,-1436,-5.62],[-1463,-1446,4.68],[-1440,-1424,4.65],
  [-1424,-1414,-6.3],[-1411,-1398,-6.34],[-1516,-1501,4.73]]){
  for(let x=a1;x<a2;x+=1.14){
   at(x,d+.14*sin(x)).part('hedge',0,.45,0,2.35,1.88+.75*cos(x),1.76,greens[Math.floor(-x)%4],x)
  }
 }
 for(const [x,d] of [[-1604,5.01],[-1596,5.06],[-1587,-4.34],[-1577,-4.86],[-1576,4.98],
  [-1559,5.43],[-1551,-5.93],[-1545,-5.36],[-1539,-6.41],[-1533,-5.64],[-1526,-6.42],
  [-1519,-5.76],[-1513,-5.06],[-1507,4.83],[-1497,-5.02],[-1490,-6.39],[-1482,-5.48],
  [-1474,-6.64],[-1468,-5.35],[-1462,-6.15],[-1457,4.33],[-1455,-5.36],[-1448,-6.85],
  [-1441,-5.55],[-1432,4.8],[-1426,4.76],[-1418,-6.52],[-1404,-6.83]]){
  const f=at(x,d),tall=x<-1549&&x>-1590,h=(tall?11.6:6.8)+sin(x)
  f.cyl(0,h*.28-.25,0,tall?.49:.34,h*.56+.89,bark)
  for(let j=-1;j<=1;j++){
   const u=(tall?.69:1.46)*j,v=h+cos(j*2)*1.35,z=.78*sin(x+j*3)
   f.rod(0,h*.32,0,u,v-1.5,z,.16,bark)
   f.part('stone',u,v,z,tall?3.3:5.4,tall?9:5.6,tall?3.3:5.23,greens[1+j],x+j)
  }
 }
}
