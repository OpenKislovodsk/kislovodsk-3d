// Подъезд к «Лучу». Секции повторяют уклон, высоты и ритм окон приблизительны.
export function luchBend(art,height,r,p,b){
 const {PI,atan2,hypot,cos,sin,ceil}=Math,a=r[157][2]
 const red='#aa4638',cap='#eadab3',cream='#e2c897',metal='#753e37',white='#edeae0'
 const at=(x,z,t=0)=>art.place(x,height(x,z),z,t)
 function edge(i,d){
  const angle=j=>atan2(a[j*2+3]-a[j*2+1],a[j*2+2]-a[j*2])
  let t=angle(i-1),u=angle(i)
  if(u-t< -PI)u+=2*PI
  const s=(t+u)/2,k=d/cos((u-t)/2)
  return [a[i*2]-sin(s)*k,a[i*2+1]+cos(s)*k]
 }
 function along(i,d,t){
  const [x,z]=edge(i,d),[u,v]=edge(i+1,d)
  return [x+(u-x)*t,z+(v-z)*t,atan2(v-z,u-x)]
 }
 function segments(start,end,d,rail){
  for(let i=Math.floor(start);i<end;i++){
   const lo=Math.max(start-i,0),hi=Math.min(end-i,1)
   const [x,z,t]=along(i,d,lo),[X,Z]=along(i,d,hi)
   const n=ceil(hypot(X-x,Z-z)/(rail?2.18:3.26)),w=hypot(X-x,Z-z)/n
   for(let j=0;j<n;j++){
    const h=k=>height(x+(X-x)*k/n,z+(Z-z)*k/n)
    const y=h(j),s=h(j+1)-y,q=(j+.5)/n
    const f=art.place(x+(X-x)*q,y+s*.5,z+(Z-z)*q,t)
    const u=w/2,dy=s/2
    if(rail){
     f.cyl(-u,.4-dy,0,.057,1.11,white)
     f.rod(-u,.91-dy,0,u,.91+dy,0,.064,red)
     f.rod(-u,.47-dy,0,u,.47+dy,0,.046,white)
     continue
    }
    f.box(0,1.28,0,w+.026,2.63,.41,cream)
    f.box(0,2.64,0,w+.037,.115,.51,cap)
    f.box(0,-.09,0,w+.045,1.08,.44,red)
    f.rod(-u,.062-dy,.26,u,.062+dy,.26,.184,red)
    f.cyl(-u,2.92,0,.068,.72,metal)
    f.rod(-u,3.19-dy,0,u,3.19+dy,0,.083,metal)
   }
  }
 }
 art.level('land',480)
 for(const [s,e] of [[1.59,11.57],[12.58,14.75]])segments(s,e,-2.24,false)
 for(const [s,e] of [[1.53,6.61],[7.53,11.52],[12.62,13.1],[14.19,15.63]])segments(s,e,1.81,true)
 segments(15.66,16.82,3.35,true)
 for(const [i,t] of [[2,.5],[4,.7],[6,.13],[8,.7],[10,.65],[12,.75],[14,.46]]){
  const f=at(...along(i,3.57,t))
  f.cyl(0,1.43,0,.095,3.36,white)
  f.cyl(0,3.07,0,.23,.16,metal)
  f.part('orb',0,3.37,0,.53,.53,.53,'#fff3cc',0,0,1)
 }
 const cross=at(...along(11,3.54,.62)).frame(0,0,0,PI/2)
 cross.cyl(0,1.05,0,.075,2.46,'#8e8b83')
 cross.box(0,2.32,0,.78,.78,.055,white)
 cross.box(0,2.32,.036,.71,.71,.025,'#20509a')
 cross.part('spire',0,2.32,.06,.67,.64,.018,white)
 cross.cyl(0,2.39,.084,.083,.077,metal)
 for(const s of [-1,1])cross.rod(0,2.23,.084,s*.112,2.1,.084,.038,metal)
 cross.rod(0,2.22,.084,0,2.37,.084,.046,metal)
 const no=at(...along(3,3.54,.76)).frame(0,0,0,PI/2)
 no.cyl(0,1.09,0,.064,2.54,'#777973')
 for(const [z,d,c] of [[0,.68,'#c72a26'],[.043,.54,'#225393']])no.part('cyl',0,2.33,z,d,.057,d,c,0,0,0,PI/2)
 for(const s of [-1,1])no.rod(-.22,2.33+s*.22,.08,.22,2.33-s*.22,.08,.055,'#c72a26')
 // Переход с остеклением и опорами по обе стороны проезда.
 const bridge=art.place(28,height(28,185),191.8)
 bridge.box(0,6.45,0,4.15,3.34,26.6,cream)
 bridge.box(0,4.79,0,4.28,.24,26.7,metal)
 bridge.box(0,8.18,0,4.5,.23,26.92,'#8a6348')
 for(const s of [-1,1]){
  for(const z of [-12,-.9,7.7]){
   bridge.box(s*1.72,1.86,z,.56,5.8,.65,'#a45a43')
   bridge.box(s*1.72,4.43,z,.8,.47,.91,metal)
  }
  for(let j=-7;j<=7;j++){
   bridge.box(2.09*s,6.72,j*1.68,.09,1.74,1.61,metal)
   for(const k of [-1,1])bridge.box(2.15*s,6.72,j*1.68+.384*k,.057,1.56,.688,'#4c636b')
  }
 }
 const end=at(28,176)
 end.box(0,3.53,0,5.4,8.47,5.21,'#b46447')
 end.box(0,7.91,0,5.72,.31,5.59,'#89604c')
 for(const s of [-1,1])for(const y of [1.8,5.52])end.box(s*2.71,y,0,.1,1.62,2.76,'#546870')
 art.level('trees',495)
 for(const [i,t,d] of [[2,.26,5.7],[3,.1,8],[3,.55,5.6],[4,.7,6],[5,.41,5.75],[6,.22,6.9],[8,.74,6.5],[9,.53,5.2],[10,.56,7],[11,.26,8.2],[13,.19,7.4],[14,.38,6],[14,.62,8],[14,.79,5]]){
  const f=at(...along(i,d,t))
  f.cyl(0,4.3,0,.32,9.41,'#dddcd1')
  for(let j=0;j<11;j++)f.box(0,.63+j*.67,0,.34,.097,.34,'#696659',j)
  for(const s of [-1,1]){
   f.rod(0,4.6,0,s*1.6,8.31,.6*s,.142,white)
   f.part('stone',s*1.14,9.5+s*.79,s*.62,4.53,6.8,4.9,s>0?'#537733':'#648445')
  }
 }
 art.level('land')
}

// Mature deciduous canopy along the outside of the bend.
export function luchCanopy(art,height,r,p,b){
 art.level('trees',525)
 for(const [x,z] of [[126,115],[119,121],[117,129],[125,127],[131,120],[137,128],[114,138],[123,137],[132,137],[141,139],[116,147],[125,146],[134,146],[143,148],[121,155],[130,155],[139,156],[126,164],[135,164],[143,165],[126,174],[135,174],[143,175],[126,183],[136,184],[144,184],[124,193],[134,193],[143,193],[121,202],[130,202],[139,202],[114,209],[124,212],[134,212],[107,215],[97,217],[105,225],[117,220],[129,222],[83,218],[75,214],[66,210]]){
  const f=art.place(x,height(x,z),z,x*.86),h=9+2*Math.sin(x*z)
  f.cyl(0,h*.34-.4,0,.42,h*.68+.8,'#62503b')
  for(const s of [-1,1]){
   f.rod(0,h*.37,0,s*1.98,h*.72,0,.16,'#71523b')
   f.part('stone',s*1.73,h*.79,0,6.12,h*.54,6.89,s>0?'#436931':'#597539')
  }
  f.part('hedge',0,h,0,6.93,5.8,6.31,'#567635')
 }
}
