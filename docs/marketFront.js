// Estimated market shopfronts, using the street-facing edges of the buildings.
export function marketFront(art,height,r,p,b){
 const {atan2,hypot,PI}=Math
 const trim='#f1efe3',steel='#474e51',glass='#395662',blue='#2d6091'
 art.level('land',545)
 function edge(id,i,j){
  const a=b[id][5],dx=a[j]-a[i],dz=a[j+1]-a[i+1],x=a[i]+dx/2,z=a[i+1]+dz/2
  return [art.place(x,height(x,z),z,atan2(dz,dx)),hypot(dx,dz)]
 }
 function shops(id,i,j,shade){
  const [f,w]=edge(id,i,j),n=Math.round(w/3.65),s=w/n
  f.box(0,.04,.72,w,.84,1.7,'#a39786')
  f.box(0,1.93,.23,w,3.57,.44,'#dbccb2')
  f.box(0,3.62,1.28,w,.15,2.41,shade,0,0,0,.11)
  f.box(0,3.39,2.46,w,.32,.12,shade)
  for(let k=0;k<n;k++){
   const u=s*(k+.5)-w/2
   f.box(u,1.66,.48,s-.23,2.35,.1,glass)
   f.box(u,2.27,.55,s-.2,.072,.064,trim)
   for(const d of [-.29,0,.29])f.box(u+d*s,1.65,.55,.069,2.38,.072,trim)
   f.rod(u,3.4,2.31,u,4.1,.17,.057,steel)
   f.box(u,3.12,.53,s-.22,.5,.12,k%3===0?'#936154':shade)
  }
  return [f,w]
 }
 const [ramp,w]=shops(2395,0,2,blue)
 for(let j=0;j<3;j++){
  const x=-w/2+7.4+15.3*j
  ramp.box(x,.11,2.57,9,.22,1.58,'#a8a29a',0,.05)
  ramp.rod(x-4.5,.89,3.32,x+4.5,1.34,3.32,.066,steel)
  for(let k=-4;k<=4;k+=2)ramp.cyl(x+k,.67+.05*k,3.32,.065,.93,steel)
 }
 shops(2679,0,10,blue)
 shops(4672,0,2,'#a16d4b')
 shops(2599,0,6,'#af7557')
 const [pharmacy]=shops(14892,14,10,'#378066')
 pharmacy.sign(0,3.39,2.54,4.46,.65,'АПТЕКА',trim,'#247551')
 shops(14889,12,8,'#ac5f3b')
 shops(4271,10,6,'#865141')
 // Steel lattice roof over the entrance between the street stalls.
 const hall=art.place(-812,height(-812,-1003),-1003,.305)
 const curve=x=>4.75+2.12*(1-(x/8)**2)
 for(const y of [-3.25,0,3.25]){
  for(const x of [-8,8]){
   hall.box(x,2.1,y,.21,5.29,.21,steel)
   hall.rod(x,3.07,y,x*.76,curve(x*.76)-.49,y,.13,steel)
  }
  for(let x=-8;x<8;x++){
   const dy=curve(x+1)-curve(x)
   for(const k of [0,-.49])hall.rod(x,curve(x)+k,y,x+1,curve(x+1)+k,y,.093,steel)
   hall.rod(x,curve(x)+(x%2?-.49:0),y,x+1,curve(x+1)+(x%2?0:-.49),y,.07,steel)
   if(y===0)hall.box(x+.5,curve(x)+dy/2+.099,0,hypot(1,dy)+.03,.11,7.1,'#a3aaa8',0,atan2(dy,1))
  }
 }
 hall.sign(0,5.69,3.42,9.23,.97,'ЦЕНТРАЛЬНЫЙ РЫНОК',trim,'#865149')
 // Divide the existing heights into three horizontal bands of green glass.
 for(const [id,i,j] of [[4269,2,0],[4293,2,0],[4294,2,0]]){
  const [g,L]=edge(id,i,j),n=Math.round(L/1.85),s=L/n,H=b[id][1]/3
  g.box(0,H*1.46,.27,L,H*3,.45,'#e1d9bd')
  for(let m=0;m<3;m++){
   const y=(m+.5)*H
   for(let k=0;k<n;k++){
    const x=(k+.5)*s-L/2
    g.box(x,y,.52,s-.078,H-.29,.14,(m+k)%4?'#296865':'#376b71')
    g.box(x-s/2,y,.61,.093,H,.14,trim)
    g.box(x,y+.45,.62,s,.064,.12,trim)
   }
   g.box(0,y+H*.5,.57,L+.12,.28,.37,trim)
  }
  g.box(0,H+.29,1.97,L+.4,.21,3.22,'#abb9ad')
  for(let k=0;k<n;k+=2){
   const x=(k+.5)*s-L/2
   g.rod(x,H+.36,3.33,x,H+1.03,.59,.052,steel)
  }
 }
 const [door]=edge(15327,14,8)
 for(let j=0;j<5;j++)door.box(0,.32-j*.145,.5+j*.37,4.52,.71,.4,'#a69b8c')
 door.cyl(3.36,1.17,2.14,.06,2.97,steel)
 door.part('spire',3.36,2.77,2.14,3.5,.85,3.5,'#be372e')
 art.level('land')
}
