// Western frontage of Moskovskaya. Dimensions and finishes are approximate.
export function mosEdge(art,height,r,p,b){
 const road=r[876][2],wine='#813c40',brown='#4e3831',iron='#45484b',white='#eeeae1'
 art.level('land',460)
 function point(s,d){
  let i=0
  while(i+4<road.length&&-road[i+3]<s)i+=2
  return road[i]+(road[i+2]-road[i])*(s+road[i+1])/(road[i+1]-road[i+3])-d
 }
 function edge(x,z,X,Z){
  const u=(x+X)/2,v=(z+Z)/2
  return [art.place(u,height(u,v),v,Math.atan2(Z-z,X-x)),Math.hypot(X-x,Z-z)]
 }
 function at(s,d){
  return edge(point(s-.5,d),.5-s,point(s+.5,d),-.5-s)[0]
 }
 function run(start,end,d,kind){
  const n=Math.ceil((end-start)/2.65),step=(end-start)/n
  for(let i=0;i<n;i++){
   const s=start+i*step,t=s+step,[f,w]=edge(point(s,d),-s,point(t,d),-t)
   const picket=kind==='picket',brick=kind==='brick',old=kind==='old',wall=kind==='wall'
   const h=picket?1.15:brick?1.04:old?2.75:wall?2.04:.32
   const color=picket?'#d8cfbc':brick?'#b3775c':old?['#84817a','#99958c','#8d8b83'][i%3]:'#aaa8a2'
   f.box(0,h/2-.39,0,w+.04,h+.78,.36,color)
   f.box(0,h,0,w+.05,.12,.45,old?'#696b66':'#c9c4b9')
   if(picket){
    for(const y of [1.42,2.05])f.box(0,y,0,w,.08,.07,iron)
    for(let k=0;k<12;k++)f.box(w*((k+.5)/12-.5),1.71,.08,.145,1.28,.07,'#808582',0,-.22)
   }else if(brick){
    for(let j=1;j<6;j++)f.box(0,j*.17,.18,w,.018,.02,'#d5ab8c')
    f.box(-w/2,.65,0,.37,1.65,.45,color)
    f.box(-w/2,1.5,0,.44,.09,.52,iron)
   }else if(old||wall){
    f.box(-w/2,h/2,0,.22,h,.49,color)
    if(old)for(let j=0;j<4;j++)f.box((j%2-.5)*w*.42,.29+j*.54,.18,w*.52,.49,.04,['#88857e','#9b978f','#7a7975'][(i+j)%3])
   }else{
    f.box(0,1.25,0,w+.02,1.89,.1,kind)
    for(let j=0;j<8;j++)f.box(w*(j/8-.5),1.25,.06,.066,1.87,.045,kind)
    f.box(0,2.21,0,w+.02,.07,.16,iron)
   }
  }
 }
 function gate(f,w,c){
  f.box(0,1.12,0,w,2.48,.12,c)
  for(const x of [-w/2,0,w/2])f.box(x,1.15,.08,.105,2.55,.14,iron)
  for(const y of [.17,2.27])f.box(0,y,.08,w,.09,.08,iron)
  for(const x of [-.15,.15])f.box(x,1.13,.15,.055,.28,.06,'#bcaf97')
 }
 function garage(s,d,roof,door){
  const f=at(s,d)
  f.box(0,1.05,-2.98,5.8,3.48,5.9,'#aba69c')
  f.box(0,2.87,-2.95,6.16,.22,6.32,roof)
  gate(f,4.55,door)
 }
 // Leave the mouth of Rechnoy at 1333 clear.
 run(1340,1346,8.7,'old')
 garage(1349,8.7,'#6f706c','#625b54')
 run(1352,1375,8.7,'old')
 run(1380,1414,8.7,'picket')
 run(1414,1439,8.7,'wall')
 gate(at(1447,8.4),5,brown)
 // Use the mapped house edges. Only the white house needs an upper storey.
 function house(id,i,j,c,upper=false){
  const a=b[id][5],[f,w]=edge(a[i],a[i+1],a[j],a[j+1]),h=b[id][1]
  if(upper){
   f.box(0,h+1.34,-5.83,w,3.12,11.7,c)
   f.box(0,h+2.99,-5.83,w+.5,.24,12.2,'#706d69')
   f.box(0,2.75,.78,w+.24,.16,1.62,'#569ac4',0,0,0,.12)
   for(const x of [-w*.43,w*.43])f.rod(x,1.99,.15,x,2.56,1.41,.07,iron)
  }
  f.box(0,h/2-.32,0,w,h+.59,.24,c)
  f.box(0,h-.15,.12,w,.2,.26,white)
  for(const y of upper?[1.6,h+1.34]:[1.65])for(const x of [-.31*w,0,.31*w]){
   const door=upper&&x===0&&y<h
   f.box(x,door?1.13:y,.15,1.46,door?2.35:1.69,.12,white)
   f.box(x,door?1.13:y,.23,1.27,door?2.24:1.48,.06,door?brown:'#4f6874')
   if(!door)f.box(x,y,.28,.07,1.5,.04,white)
  }
 }
 house(14821,4,6,white,true)
 house(14820,4,6,'#ded0b4')
 run(1462,1477,8.7,brown)
 run(1484,1510,8.7,wine)
 garage(1513,8.7,wine,wine)
 run(1516,1528,8.7,wine)
 garage(1535,9.3,'#757979','#898981')
 garage(1541,9.3,'#858581','#6b7174')
 run(1548,1572,9,'wall')
 gate(at(1574.5,9),5,brown)
 run(1577,1595,9,'wall')
 for(const s of [1597,1598.5,1600]){
  const f=at(s,8.3)
  f.box(0,.68,0,1.23,1.06,.96,'#42655b')
  f.box(0,1.24,0,1.31,.12,1.05,iron)
  for(const x of [-.47,.47])f.cyl(x,.1,.32,.16,.23,iron)
 }
 house(14818,4,6,'#d4c4ae')
 garage(1635,8.3,'#99988f','#69767b')
 gate(at(1641,8.3),5.6,'#798283')
 run(1644,1662,8.3,'wall')
 run(1669,1685,10.55,brown)
 run(1691,1708,10.55,'#90918d')
 run(1714,1732,8.6,brown)
 house(14766,4,2,'#c5aa8d')
 house(5507,4,2,'#c9b59e')
 for(const [s,t] of [[1740,1759],[1765,1780],[1787,1802],[1808,1822]])run(s,t,8.4,'brick')
 const yellow='#dfb53b'
 for(const s of [1867,1873,1879,1885]){
  const f=at(s,8.4)
  f.cyl(0,1.53,0,.12,3.44,yellow)
  if(s<1885){
   const x=point(s+6,8.4),[g,w]=edge(point(s,8.4),-s,x,-s-6)
   const rise=height(x,-s-6)-height(point(s,8.4),-s)
   const y=height(x,-s-6)-g.world(0,0,0)[1]+3.24
   g.rod(-w/2,y-rise,0,w/2,y,0,.15,yellow)
  }
 }
 art.level('land')
}
