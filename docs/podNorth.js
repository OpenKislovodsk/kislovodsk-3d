// Podgornaya, from the school to the approach to Artyoma.
// Frontage and planting dimensions are estimates. Positive offsets face east.
export function podNorth(art,height,r,p,b){
 const {atan2,sin,cos,hypot,ceil,round}=Math
 const line=r[443][2],silver='#aaa99f',stone='#88765f',white='#eee6d5',dark='#3d3732'
 function at(z,d){
  const i=z<1180?0:2,dx=line[i+2]-line[i],dz=line[i+3]-line[i+1]
  const a=atan2(dz,dx),x=line[i]+(z-line[i+1])*dx/dz+d*sin(a),v=z-d*cos(a)
  return art.place(x,height(x,v),v,a)
 }
 function face(id,i,j){
  const a=b[id][5],x=a[i],z=a[i+1],dx=a[j]-x,dz=a[j+1]-z
  let base=0
  for(let k=0;k<a.length-2;k+=2)base+=height(a[k],a[k+1])
  return [art.place(x+dx/2,base/(a.length/2-1),z+dz/2,atan2(dz,dx)),hypot(dx,dz)]
 }
 art.level('land',390)
 // Two stretches of pedestrian railing on either side of the crossing.
 for(const d of [-3.15,3.15])for(const [start,end] of [[1055,1073.8],[1081,1100]]){
  const n=ceil((end-start)/2.2),w=(end-start)/n
  for(let i=0;i<=n;i++){
   const f=at(start+i*w,d)
   f.box(0,.37,0,.065,1.17,.065,silver)
   if(i===n)continue
   for(const h of [.16,.88])f.box(w/2,h,0,w,.046,.047,silver)
   f.rod(0,.16,0,w,.88,0,.029,silver)
   f.rod(0,.88,0,w,.16,0,.029,silver)
  }
 }
 const bench=at(1081.86,5.84)
 for(const u of [-.78,.78]){
  bench.rod(u,-.17,-.24,u,.47,.14,.078,dark)
  bench.rod(u,-.17,.24,u,.47,-.14,.078,dark)
 }
 for(let i=-1;i<=1;i++)bench.box(0,.48,.15*i,2.15,.067,.134,'#318668')
 for(const [l,h,d,col] of [[1052,1069,-8.1,stone],[1073,1085,-7.72,stone],
  [1098,1105,-6.43,'#9b8269'],[1115,1128,-7.75,'#8a7158'],[1138,1160,-6.53,'#a78766'],
  [1103,1113,6.28,'#976352'],[1117,1123,6.41,'#a1735b'],[1154,1162,6.25,'#ad8962'],
  [1200,1207,6.8,'#b19271'],[1221,1225,6.6,'#a07950'],[1239,1253,6.55,'#d3ad68'],
  [1221,1227,-5.68,'#a0816d'],[1240,1250,-5.14,'#976b52']]){
  const n=ceil((h-l)/2.58),w=(h-l)/n
  for(let i=0;i<n;i++){
   const f=at(l+(i+.5)*w,d),span=w*(l>1180?1.03:1.003)
   f.box(0,.57,0,span,2.47,.24,col)
   f.box(0,1.83,0,span,.104,.36,'#827963')
   f.box(-span/2,.68,0,.29,2.54,.34,col)
   if(col===stone){
    for(let k=0;k<5;k++){
     f.box(0,.27+k*.308,0,span,.02,.255,'#635a4d')
     for(let j=-1;j<=1;j++)f.box(j*.73+(k%2?.16:-.16),.42+k*.308,0,.022,.3,.255,'#635a4d')
    }
   }else f.box(0,.14,0,span,.58,.31,stone)
  }
 }
 for(const [z,d,col] of [[1071,-8.04,'#336653'],[1115,6.3,'#894e34'],[1145,-6.29,'#815547'],[1244,-4.89,'#794c36']]){
  const f=at(z,d)
  f.box(0,.78,0,4,2.35,.137,col)
  for(let j=-7;j<=7;j++)f.box(j*.256,.89,0,.033,2.1,.168,col)
  f.box(0,1.99,0,4.24,.095,.34,dark)
  f.box(0,1,0,.053,2,.18,dark)
 }
 for(const [z,d] of [[1054,-6.35],[1061,-5.69],[1084,-5.77],[1097,-5.64],[1104,4.18],[1117,-5.79],[1124,-4.2],[1140,-4.72],[1151,-5.27],[1161,-4.12],[1202,4.48],[1223,4.75],[1240,-4.15],[1249,-4.12]]){
  const f=at(z,d),h=6.56+1.38*sin(z)
  f.cyl(0,1.76,0,.29,4.12,'#5f4e3c')
  for(let i=-1;i<=1;i++){
   const u=1.45*i,w=sin(z+i)*.61,t=h-i*i
   f.rod(0,2.62,0,u,t,w,.122,'#685441')
   f.part('stone',u,t,w,4.51,5.38,3.52,i===0?'#527234':i===1?'#45682e':'#62803a',z)
  }
 }
 for(const [l,h,d] of [[1102,1108,4.54],[1150,1161,-4.39],[1186,1198,3.62],[1198,1209,4.65],[1246,1253,5.43]]){
  for(let n=l;n<h;n+=1.15)at(n,d).part('hedge',0,.79,0,1.85,2.32+.4*sin(n),1.05,n%2>1?'#4e6d2d':'#668234',.08*sin(n))
 }
 art.level('land',255)
 // Recessed school entrance, light brick pilasters and stone window sills.
 for(const [i,j] of [[10,8],[6,4],[2,0]]){
  const [f,w]=face(2686,i,j)
  f.box(0,.04,.084,w-.06,1.49,.15,'#89785f')
  f.box(0,10.86,.11,w,.32,.28,'#bba582')
  for(let u of [-w/2+.31,w/2-.31]){
   f.box(u,5.5,.09,.48,10.81,.21,'#cbb28e')
   for(let k=1;k<27;k++)f.box(u,k*.39,.204,.48,.025,.021,'#ac9578')
  }
  if(i!==6){
   for(const u of [-2.35,0,2.35])for(const y of [2.65,5.86,9.06]){
    f.box(u,y,.088,1.71,2.21,.151,white)
    for(const j of [-.49,0,.49]){
     f.box(u+j,y-.19,.17,.418,1.53,.044,'#536570')
     f.box(u+j,y+.8,.17,.418,.336,.044,'#718491')
    }
    f.box(u,y-1.14,.177,1.92,.104,.32,'#c9b794')
   }
  }
  if(i===6){
   f.box(0,2.56,.18,3.25,3.63,.34,dark)
   for(const x of [-.76,.76])f.box(x,2.99,.395,1.33,2.19,.066,'#617783')
   f.box(0,4.55,1.05,4.46,.25,2.08,'#988773')
   for(const x of [-2,2])f.cyl(x,2.59,1.86,.14,3.81,dark)
  }
 }
 for(const [id,i,j] of [[16586,4,2],[6218,2,0],[6219,2,0],[6268,0,6],[6269,0,6],[12531,0,6],[8001,6,4]]){
  const [f,w]=face(id,i,j),h=b[id][1],n=round(w/3.32),floors=b[id][2]
  f.box(0,-.11,.084,w-.06,1.57,.148,id===16586?'#855f32':'#8f7968')
  f.box(0,h-.18,.083,w,.19,.18,white)
  if(id===16586)f.box(0,-1.13,.085,w-.08,.8,.14,'#855f32')
  for(let k=0;k<floors;k++)for(let a=0;a<n;a++){
   if(id===12531&&a===0&&k===1)continue
   const u=w*((a+.5)/n-.5),y=h*(k+.55)/floors
   f.box(u,y,.078,1.53,1.71,.14,white)
   for(const v of [-.34,.34])f.box(u+v,y,.169,.594,1.52,.038,'#56636a')
   f.box(u,y-.883,.157,1.69,.109,.25,white)
  }
 }
 const [house]=face(12531,0,6)
 house.box(-2.17,4.61,.089,1.18,2.39,.19,'#984c2c')
 house.box(-2.17,3.4,.805,1.48,.15,1.59,dark)
 for(const u of [-2.82,-1.46]){
  house.box(u,2.01,1.41,.086,2.83,.086,dark)
  house.box(u,3.84,1.41,.063,.98,.063,dark)
 }
 house.box(-2.14,4.29,1.41,1.43,.062,.062,dark)
 house.rod(-2.82,4.29,1.41,-2.82,4.29,.2,.062,dark)
 for(let i=0;i<12;i++)house.box(-1.3+i*.278,3.24-i*.163,.825,.287,.082,1.18,'#af8767')
 for(const v of [.28,1.37]){
  for(const u of [0,.92])house.rod(-1.46,3.35+u,v,1.95,1.34+u,v,.058,dark)
  for(let i=0;i<=6;i++)house.box(-1.42+.551*i,3.81-.326*i,v,.05,1,.05,dark)
 }
}
