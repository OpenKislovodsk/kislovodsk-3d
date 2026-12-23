// Озёрная. Отступы от осей дорожек и улицы оценены по панорамам.
export function lakePark(art,height,r,p,b){
 const street=r[384][2],walk=p[2157][2],white='#f0ede2',steel='#444b48',blue='#225caf'
 art.level('land',420)
 function at(x,d,path=street,turn=0){
  let i=0
  while(i+4<path.length&&path[i+2]<x)i+=2
  const dx=path[i+2]-path[i],dz=path[i+3]-path[i+1],a=Math.atan2(dz,dx)
  const X=x-d*Math.sin(a),Z=path[i+1]+(x-path[i])*dz/dx+d*Math.cos(a)
  return art.place(X,height(X,Z),Z,a+turn)
 }
 for(const x of [-1948,-1941,-1890,-1838,-1763,-1710,-1642,-1607]){
  const f=at(x,-2,walk,Math.PI),wood=x<-1930?white:'#aa693b'
  for(const u of [-.69,.69]){
   f.box(u,.18,0,.105,.47,.5,steel)
   f.rod(u,.38,.21,u,.97,.31,.07,steel)
  }
  for(let i=0;i<3;i++){
   f.box(0,.45,.17*i-.17,1.95,.065,.15,wood)
   f.box(0,.62+i*.14,.19+i*.023,1.95,.12,.055,wood)
  }
  if(x<-1930){
   f.cyl(1.5,.32,0,.44,.69,white)
   f.cyl(1.5,.67,0,.36,.045,steel)
  }
 }
 for(let i=0;i<7;i++){
  const f=at(-1954+i*1.7,-3.45,walk)
  f.box(0,.38,0,.1,1,.1,'#62412e')
  for(const y of [.32,.69])f.box(0,y,0,2.05,.17,.06,'#855337')
 }
 const shelter=at(-1564,9.2)
 shelter.box(0,.03,0,4.8,.18,2.4,'#aaa79e')
 for(const u of [-2.24,2.24])shelter.box(u,1,0,.09,2.3,2.1,'#626e65')
 shelter.box(0,1,1,4.5,2.1,.09,'#626e65')
 shelter.box(0,2.21,0,4.9,.13,2.55,steel)
 for(const u of [-1.4,0,1.4]){
  shelter.box(u,.7,0,1.2,1.14,1,'#3c745c')
  shelter.box(u,1.3,0,1.29,.09,1.09,steel)
 }
 for(const [start,d,h] of [[-1461,7.7,.52],[-1391,-13,1.16]]){
  for(let i=0;i<9;i++){
   const f=at(start+i*2,d)
   f.box(0,h/2-.17,0,2.71,h+.34,.35,'#9c9b93')
   f.box(0,h,0,2.72,.1,.46,'#c7c4bb')
  }
 }
 for(const x of [-1353,-1346]){
  const f=at(x,17.1)
  f.box(0,.17,0,1.4,.66,1.4,white)
  f.cyl(0,2,0,.84,3.1,white)
  f.cyl(0,3.56,0,1.08,.21,white)
  f.box(0,3.76,0,1.29,.21,1.29,white)
 }
 for(let x=-1347;x<=-1308;x+=6){
  const f=at(x,-13)
  f.part('cup',0,.34,0,1.04,.78,1.04,'#ae8a69')
  f.cyl(0,.73,0,1.1,.13,'#cfb393')
  f.part('orb',0,1.35,0,.92,1.5,.92,'#803b39')
  f.part('spire',0,1.97,0,.79,1.6,.79,'#943c36')
 }
 for(const [x,d] of [[-1505,4.31],[-1380,5],[-1308,4.55]]){
  const f=at(x,d,street,Math.PI/2)
  f.cyl(0,1.24,0,.065,2.65,'#858987')
  f.box(0,2.4,0,.8,.8,.07,x===-1308?'#dae647':white)
  f.box(0,2.4,.04,.71,.71,.025,blue)
  if(x===-1380)f.sign(0,2.4,.056,.69,.69,'P',white,blue,true)
  else{
   if(x===-1308)f.part('spire',0,2.4,.064,.67,.61,.015,white)
   else{
    f.box(-.17,2.4,.064,.21,.32,.02,white)
    f.box(.17,2.28,.064,.23,.12,.02,white)
    f.rod(-.35,2.05,.09,.35,2.75,.09,.06,'#ce3025')
   }
   const ink=x===-1308?steel:white
   f.cyl(0,2.49,.081,.063,.07,ink)
   f.rod(0,2.46,.081,0,2.31,.081,.043,ink)
   for(const s of [-1,1])f.rod(0,2.31,.081,.09*s,2.19,.081,.036,ink)
  }
 }
}
