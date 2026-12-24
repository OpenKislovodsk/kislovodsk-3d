// North end of Andrey Gubin. Setbacks and facade sizes estimated from street views.
export function gubNorth(art,height,r,p,b,lamps=[]){
 const {sin,cos,hypot,atan2,PI}=Math
 const a=r[33][2],iron='#363a3b',pearl='#ece8d9',glass='#485c66'
 function edge(z,d){
  let i=0
  while(i+4<a.length&&a[i+3]<z)i+=2
  const t=atan2(a[i+3]-a[i+1],a[i+2]-a[i])
  const x=a[i]+(z-a[i+1])*cos(t)/sin(t)-d*sin(t),v=z+d*cos(t)
  return art.place(x,height(x,v),v,t)
 }
 art.level('public',410)
 // Shops on the east side of the approach to the crossing.
 const shops=edge(-2031,-16.3)
 shops.box(0,2.91,0,20,7.56,8.1,'#b49973')
 shops.box(0,6.75,0,20.38,.32,8.49,'#74726b')
 shops.box(0,.15,4.09,20,.75,.26,'#81705d')
 for(let i=-2;i<=2;i++){
  const x=i*3.88
  shops.box(x,1.63,4.12,3.47,2.21,.18,glass)
  shops.box(x,5,4.11,2.52,1.94,.17,glass)
  for(const u of [-1,0,1])shops.box(x+u*1.23,5,4.24,.08,2,.11,pearl)
  shops.box(x,5.31,4.24,2.56,.09,.11,pearl)
  for(const u of [-1.72,-.55,.48,1.72])shops.box(x+u,1.59,4.29,.1,2.37,.13,iron)
  shops.box(x,2.37,4.29,3.54,.08,.13,iron)
  shops.box(x,3.16,4.25,3.72,.63,.24,i%2?'#923f36':'#6b5539')
  shops.box(x,3.56,4.42,3.92,.14,.92,'#ddccaf')
 }
 // Tall glazed bays of the gym facing the street.
 const wall=b[4275][5],t=atan2(wall[11]-wall[9],wall[10]-wall[8])
 let base=0
 for(let i=0;i<wall.length-2;i+=2)base+=height(wall[i],wall[i+1])/(wall.length/2-1)
 const gym=art.place((wall[8]+wall[10])/2,base,(wall[9]+wall[11])/2,t)
 gym.box(0,3.45,-.21,25.42,12.42,.56,'#dfdfd7')
 gym.box(0,9.58,-.23,25.82,.31,.79,'#818882')
 for(let i=-3;i<=3;i++){
  const x=i*3.46
  gym.box(x,5.13,-.55,2.98,5.72,.22,glass)
  for(let k=-2;k<=2;k++)gym.box(x+k*.73,5.13,-.72,.08,5.83,.11,pearl)
  for(let k=-2;k<=2;k++)gym.box(x,5.13+k*1.39,-.73,3.08,.1,.12,pearl)
 }
 // The school entrance is recessed behind the taller glass bays of the gym.
 const face=art.place((wall[2]+wall[6])/2,base,(wall[3]+wall[7])/2,atan2(wall[7]-wall[3],wall[6]-wall[2]))
 const panel='#b5aa98',red='#be4734',trim='#e2ded3'
 face.box(0,3.53,-.34,34.8,12.54,.89,panel)
 for(let i=-3;i<=3;i++){
  const x=i*4.9
  for(let j=0;j<3;j++){
   const y=.93+j*3.17
   if(i===1&&j===0)continue
   face.box(x,y,-.86,4.21,1.7,.21,trim)
   for(let n=-1;n<=1;n++)face.box(x+n*1.37,y,-.99,1.29,1.56,.1,glass)
   face.box(x,y+.36,-1.05,4.18,.061,.04,trim)
  }
  face.box(x-2.35,3.64,-.85,.48,11.68,.19,i%3?red:'#725952')
 }
 for(let j=0;j<3;j++)face.box(0,2.45+j*3.17,-.85,34.9,.12,.25,trim)
 const door=face.frame(4.9,0,0)
 door.box(0,-.38,-.89,3.68,3.44,.35,iron)
 for(const x of [-.75,.75])door.box(x,-.4,-1.1,1.39,3.07,.14,glass)
 door.box(0,1.53,-2.1,5.23,.24,3,red)
 for(const x of [-2.33,2.33])door.cyl(x,-.25,-3.26,.14,3.73,iron)
 for(let j=0;j<4;j++)door.box(0,-2.22-j*.13,-1.84-j*.47,5,.71,1.13,'#a29e94')
 door.frame(0,0,0,PI).sign(0,2.15,3.63,5.02,.63,'ШКОЛА № 16',pearl,red,true)
 // Соседний спортивный корпус. Верхняя полоса остекления и низкая пристройка.
 const sports=b[12588][5]
 let hallBase=0
 for(let i=0;i<sports.length-2;i+=2)hallBase+=height(sports[i],sports[i+1])/(sports.length/2-1)
 for(let i=0;i<sports.length-2;i+=2){
  const [x,z,u,v]=sports.slice(i,i+4),len=hypot(u-x,v-z)
  const front=art.place((x+u)/2,hallBase,(z+v)/2,atan2(v-z,u-x)+PI)
  front.box(0,10.93,.06,len+.28,.32,.49,'#71898e')
  front.box(0,.39,.07,len,1.06,.21,'#8c8374')
  if(len<9)continue
  const count=Math.round(len/3.6),w=len/count
  for(let j=0;j<count;j++){
   const t=(j+.5)*w-len/2
   front.box(t,6.79,.17,w-.69,4.34,.24,pearl)
   front.box(t,6.79,.32,w-.97,4.05,.14,glass)
   for(const a of [-.32,0,.32])front.box(t+a*w,6.78,.4,.11,4.29,.14,pearl)
   front.box(t,6.79,.4,w-.8,.1,.15,pearl)
   if(i===0&&j===3){
    front.box(t,1.78,.22,2.93,3.52,.28,glass)
    front.box(t,3.83,1.26,4.21,.21,2.43,'#788481')
   }else front.box(t,2.33,.19,w-.9,1.84,.15,glass)
  }
 }
 const hall=art.place(-508,hallBase,-1946,atan2(13,53))
 hall.box(0,11.26,0,54.4,.19,.51,pearl)
 // Trimmed crowns inside the fence, separated from the sidewalk.
 for(const z of [-2026,-2019,-2001,-1996]){
  const q=edge(z,20.4)
  q.cyl(0,1,0,.17,2.72,'#665139')
  q.part('orb',0,2.49,0,3.65,2.9,3.61,'#68843d')
 }
 const play=edge(-2030,28)
 for(const x of [-2.2,2.2]){
  for(const v of [-.76,.76])play.cyl(x,1.17,v,.11,3.07,red)
  play.box(x,2.76,0,.18,.14,1.75,'#3d7963')
 }
 for(let i=0;i<9;i++)play.box(-2.2+.55*i,2.68,0,.09,.12,1.56,'#e5b943')
 for(let j=0;j<7;j++)play.box(-2.2,.38+j*.34,0,.11,.088,1.49,'#539167')
 art.level('land',330)
 for(const [start,end,d] of [[-2034.5,-2018,17.6],[-2003,-1979,17.4],[-1975,-1967,17.7],[-1960,-1952,17.7]]){
  for(let z=start;z<end;z+=2.5){
   const q=edge(z,d)
   q.box(0,.08,0,2.63,.87,.46,'#b8af9d')
   q.box(-1.26,1,0,.17,2.63,.19,iron)
   for(const y of [.58,1.96])q.box(0,y,0,2.63,.085,.09,iron)
   for(let k=-4;k<=4;k++)q.box(k*.27,1.34,0,.045,1.66,.055,iron)
  }
 }
 for(const [start,end,d] of [[-2008,-1983,4.06],[-1976,-1967,10.05]]){
  for(let z=start;z<end;z+=2){
   const q=edge(z,d)
   q.box(-1,.45,0,.085,1.22,.085,'#626971')
   for(const s of [-1,1]){
    q.box(0,.59+s*.37,0,2.07,.055,.065,iron)
    q.rod(-1,.59+s*.37,0,1,.59-s*.37,0,.046,iron)
   }
  }
 }
 for(const z of [-2016,-1899]){
  const q=edge(z,4.9)
  q.cyl(0,1.28,0,.079,3.52,iron)
  for(const [x,w,col] of [[0,.8,iron],[-.04,.75,pearl],[-.075,.55,'#f7bc29']])
   q.box(x,2.95,0,w,w,.05,col,PI/2,PI/4)
 }
 for(let z=-1975;z<-1953;z+=3.1){
  if(z> -1967&&z< -1960)continue
  const q=edge(z,16.25)
  q.cyl(0,.4,0,.19,1.46,'#634d38')
  q.part('spire',0,2.16,0,1.59,4.18,1.6,'#315538')
  q.part('hedge',0,1.61,0,1.64,2.85,1.61,'#416637',z)
 }
 for(let z=-1939;z<-1903;z+=2){
  const q=edge(z,8.4)
  q.box(0,.04,0,2.12,.52,6.48,'#79934c')
  q.box(0,.02,-3.29,2.12,.68,.24,'#a6a192')
 }
 art.level('land',500)
 for(const [start,end,d,step] of [[-2006,-1889,-5.32,6.3],[-2004,-1890,-11.21,8.3],[-2001,-1984,7.14,7],[-1940,-1894,7.58,6.5],[-1939,-1894,16.6,8.7]]){
  for(let z=start;z<end;z+=step){
   const q=edge(z,d),[x,,v]=q.world(0,0,0)
   if(lamps.some(([u,w])=>hypot(x-u,v-w)<1.75))continue
   const pop=d===7.58,h=(pop?11.6:8.4)+sin(z)*1.38
   q.cyl(0,h*.39,0,.37,h*.9,'#64503c')
   for(let j=-1;j<=1;j++){
    const u=j*(pop?.54:1.6),w=cos(z+j)
    q.rod(0,2.48,0,u,h*.84,w,.16,'#65513d')
    q.part('stone',u,h-j*j,w,pop?3.1:5.81,pop?10.44:6.39,pop?3.4:5.57,j?'#4a7038':'#698340',z+j)
   }
  }
 }
 art.level('land')
}
