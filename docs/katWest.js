// Street fronts and walled gardens on the southern run of Katykhina.
// Wall heights and additional storeys are estimates from street views.
export function katWest(art,height,r,p,b){
 const {hypot,atan2,PI,ceil,round}=Math
 const a=r[454][2],ivory='#ece3ce',sand='#d7b983',glass='#51606a',iron='#514e4b',rock='#978674'
 art.level('land',485)
 function at(x,z,t){return art.place(x,height(x,z),z,t)}
 function point(i,s,d){
  const j=i*2,dx=a[j+2]-a[j],dz=a[j+3]-a[j+1],L=hypot(dx,dz)
  return at(a[j]+(s*dx-d*dz)/L,a[j+1]+(s*dz+d*dx)/L,atan2(dz,dx))
 }
 function house(id,i,j,color,roof,upper=false){
  const edge=b[id][5],dx=edge[j]-edge[i],dz=edge[j+1]-edge[i+1],L=hypot(dx,dz)
  const f=at(edge[i]+dx/2,edge[i+1]+dz/2,atan2(dz,dx))
  const N=upper?2:b[id][2],H=upper?6.8:b[id][1],n=round(L/3.25)
  if(upper)f.box(0,4.92,-6.41,L,3.76,12.83,color)
  f.box(0,H*.45,.01,L,H*1.11,.24,color)
  f.box(0,.04,.17,L,1.42,.2,rock)
  f.box(0,H-.23,.15,L+.16,.21,.37,ivory)
  if(roof){
   const D=upper?12.8:8
   f.part('mansard',0,H+1.15,-D/2,L+.62,2.59,D+.65,roof)
   f.box(0,H+.04,.18,L+.41,.17,.52,roof)
   if(id===1367){
    f.part('pyr',0,H+1.23,-.3,4.25,2.55,3.66,roof)
    f.box(0,H+.62,.46,2.61,1.6,1.14,color)
    f.box(0,H+.64,1.07,1.53,1.25,.14,glass)
    f.box(0,H+.64,1.16,.082,1.26,.07,ivory)
   }
  }
  for(let l=0;l<N;l++)for(let j=0;j<n;j++){
   const x=L*((j+.5)/n-.5),y=H*(l+.57)/N
   f.box(x,y,.19,1.78,1.82,.14,ivory)
   f.box(x,y,.28,1.56,1.61,.092,glass)
   f.box(x,y,.35,.07,1.62,.065,ivory)
   f.box(x,y+.37,.36,1.58,.066,.06,ivory)
   f.box(x,y-.92,.26,1.94,.1,.46,'#d9d2c2')
   if(id===1367&&l===0){
    f.box(x,y+1.22,.84,L/n,.09,1.88,'#626b68',0,0,0,.13)
    f.cyl(x-L/n/2,1.41,1.58,.09,3.21,iron)
   }
  }
 }
 house(1367,2,0,'#d2af86','#476657')
 house(16394,2,0,ivory)
 house(16393,2,0,'#e6d3b9')
 house(5404,0,6,ivory)
 house(5405,0,6,sand,'#918575',true)
 house(16392,0,6,'#e1c7a1')
 house(16391,0,6,'#da9572')
 house(1416,2,0,'#dd9a74')
 house(1380,2,0,ivory)
 house(1378,2,0,ivory)
 house(1395,2,0,sand)
 house(1370,2,0,'#c8a565','#897367')
 house(1400,2,0,'#cfa96d','#76645e')
 house(1420,2,0,'#d0ac73','#73635b')
 house(1289,2,0,'#998e7e')
 house(1285,2,0,'#ac9e8c')
 house(1301,2,0,'#d7c5aa')
 function wall(i,start,end,d,col,kind='',H=1.89){
  const n=kind==='gate'?1:ceil((end-start)/2.82),w=(end-start)/n
  for(let k=0;k<n;k++){
   const f=point(i,start+w*(k+.5),d)
   f.box(-w/2,H*.41,0,.18,H+.72,.22,kind==='mesh'?iron:col)
   if(kind==='mesh'){
    for(const y of [.18,H])f.box(0,y,0,w,.05,.063,iron)
    for(let j=0;j<7;j++){
     const x=w*((j+.5)/7-.5)
     for(const sign of [-1,1])f.rod(x-sign*w/14,.18,0,x+sign*w/14,H,0,.021,iron)
    }
   }else if(kind==='gate'){
    for(const s of [-1,1]){
     f.box(s*w/4,H*.45,0,w/2-.04,H+.18,.15,col)
     for(let j=1;j<7;j++)f.box(s*j*w/14,H*.45,0,.028,H+.18,.18,iron)
    }
   }else{
    f.box(0,H*.32,0,w+.03,H*1.36,.28,col)
    f.box(0,H,0,w+.09,.11,.37,'#877c71')
    if(kind==='stone')for(let j=0;j<H/.36;j++){
     f.box(0,.36*j,0,w,.02,.286,'#726554')
     for(let l=-1;l<2;l++)f.box((l+(j%2)*.39)*w/3,.36*j+.17,0,.02,.34,.29,'#726554')
    }
   }
  }
 }
 wall(11,1,10,-7.34,iron,'mesh',1.49)
 wall(11,1,21,7.21,rock,'stone',1.21)
 wall(10,55,76,7.12,'#c7ae91','stone',1.17)
 wall(10,19,62,-7.18,iron,'mesh',1.84)
 wall(9,0,34,-7.58,iron,'mesh',1.84)
 wall(9,2,21,7.42,ivory)
 wall(8,2,50,-7.75,'#707b69','mesh')
 wall(8,4,21,7.43,ivory)
 wall(8,21,25,7.43,'#457960','gate')
 wall(8,25,52,7.43,ivory)
 wall(7,7,18,7.6,ivory)
 wall(5,1,15,7.91,rock,'stone',.88)
 wall(5,18,32,7.91,rock,'stone',.88)
 const stairs=point(5,16.5,7.88)
 for(let j=0;j<5;j++)stairs.box(0,.089*j,j*.34,2.96,.185*(j+1),.36,'#cab795')
 wall(5,2,14,-7.46,ivory)
 wall(5,14,18,-7.46,'#853d32','gate')
 wall(5,18,33,-7.46,ivory)
 wall(3,10,48,-7.42,'#aca79d')
 wall(2,2,39,-7.46,'#958677','stone',1.34)
 wall(1,7,12,-7.32,'#6c4440','gate',2.09)
 const shop=point(1,18,13.87).frame(0,0,0,PI)
 shop.box(0,1.37,-2.73,10.1,4.36,5.63,'#f2eee3')
 shop.box(0,3.52,-2.68,10.52,.24,6.22,'#676d6c')
 shop.box(0,1.53,.15,8.47,2.23,.15,glass)
 for(let i=-4;i<=4;i++)shop.box(i*1.04,1.53,.27,.085,2.26,.11,ivory)
 shop.box(0,3.04,.48,8.73,.59,1.24,'#225e98')
 art.level('land')
}
