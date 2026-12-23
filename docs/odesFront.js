// Odesskaya. Street finishes are approximate; keep the base footprints.
export function odesFront(art,height,r,p,b){
 const {atan2,hypot}=Math
 const trim='#f3ebd9',glass='#465d67',metal='#504f4e',wood='#75523e',blue='#275b81'
 art.level('land',440)
 function edge(id,i,j){
  const a=b[id][5],dx=a[j]-a[i],dz=a[j+1]-a[i+1]
  let y=0
  for(let k=0;k<a.length-2;k+=2)y+=height(a[k],a[k+1])
  const f=art.place(a[i]+dx/2,y/(a.length/2-1),a[i+1]+dz/2,atan2(dz,dx))
  return [f,hypot(dx,dz),b[id][1]]
 }
 function pane(f,u,v,w,d,c){
  f.box(u,v,d,w,1.76,.13,c)
  f.box(u,v,d+.074,w-.21,1.53,.074,glass)
  f.box(u,v,d+.135,.072,1.57,.06,c)
  f.box(u,v+.39,d+.135,w-.18,.07,.06,c)
  f.box(u,v-.87,d+.14,w+.13,.09,.28,c)
 }
 const [flats,width,H]=edge(4278,4,2)
 flats.box(0,1.37,.09,width,3.53,.24,'#c3bca8')
 flats.box(0,.14,.14,width,1.12,.31,'#897e68')
 const span=width/9
 for(let k=0;k<9;k++){
  const u=(k-4)*span
  if(k%3===1){
   flats.box(u,1.2,.37,2,2.76,.37,'#563e34')
   flats.box(u,2.67,1.03,3.11,.19,2,'#7c827e')
   for(let j=0;j<3;j++)flats.box(u,.13-j*.11,.73+j*.32,2.78,.54,.36,'#9e9a90')
  }else pane(flats,u,1.84,1.65,.22,trim)
  for(let floor=1;floor<=4;floor++){
   const y=.14+floor*H/5,c=(k+floor)%3?'#edece6':'#afb6b5'
   flats.box(u,y,.61,5.92,.21,1.58,'#a8a8a0')
   flats.box(u,y+.64,1.31,5.81,1.14,.18,c)
   for(let j=-1;j<=1;j++)pane(flats,u+j*1.93,y+2.04,1.91,1.32,c)
   for(const s of [-1,1])flats.box(u+s*2.87,y+1.53,.61,.11,3,1.52,c)
  }
  flats.box(u,H,.68,6.07,.14,1.68,'#828787')
 }
 const bench=art.place(-527.2,height(-527.2,-1151),-1151,-1.339)
 for(const u of [-.86,.86]){
  bench.box(u,.21,0,.082,.61,.58,blue)
  bench.rod(u,.32,-.21,u,.99,-.31,.067,blue)
 }
 for(let j=0;j<4;j++){
  bench.box(0,.48,j*.126-.18,2.15,.065,.112,blue)
  bench.box(0,.57+j*.113,-.245-j*.015,2.15,.089,.061,blue)
 }
 for(const [id,i,j,n,floors,col] of [
  [1598,2,0,4,3,'#b28569'],[3482,6,0,3,1,'#d1b296'],[4396,6,0,3,2,'#98897b']
 ]){
  const [f,w,h]=edge(id,i,j),top=Math.min(h,3.2*floors)
  f.box(0,top/2,.02,w,top,.28,col)
  f.box(0,.15,.06,w,1.24,.38,'#817366')
  f.box(0,top-.1,.12,w+.17,.21,.55,id===4396?wood:trim)
  for(let row=0;row<floors;row++){
   const y=top*row/floors
   for(let k=0;k<n;k++)pane(f,((k+.5)/n-.5)*w,y+1.74,1.47,.2,id===4396?'#dbd6cd':trim)
   if(id===1598){
    f.box(0,y+3,.17,w,.11,.22,'#955f47')
    for(let t=1;t<10;t++)f.box(0,y+t*.29,.158,w,.025,.024,'#bea28b')
   }
  }
 }
 const [shop,L]=edge(3483,4,2)
 shop.box(0,1.69,.07,L,3.86,.31,'#eddaaa')
 shop.box(0,3.43,.23,L+.22,.54,.77,'#453831')
 shop.box(0,2.91,.68,L+.14,.14,1.21,'#8b7054')
 for(let k=-2;k<=2;k++)if(k)pane(shop,k*2.03,1.73,1.92,.24,wood)
 shop.box(0,1.16,.27,1.39,2.79,.26,wood)
 shop.box(0,1.62,.41,1.11,1.64,.06,glass)
 const [end,w]=edge(4384,4,2)
 end.box(0,4.71,.02,w,9.88,.23,'#d6c4a4')
 end.box(0,.36,.08,w,1.22,.28,'#a59075')
 end.box(0,3.08,.16,w,.13,.26,'#c6b799')
 const [garage,g]=edge(4392,6,0)
 garage.box(0,1.54,.04,g,4.08,.32,'#ded6c3')
 garage.box(0,3.66,.11,g+.19,.23,.58,'#776758')
 for(const side of [-1,1]){
  const u=side*g/4
  garage.box(u,1.33,.23,g*.44,2.93,.17,'#53413d')
  for(let j=-5;j<=5;j++)garage.box(u+j*.27,1.36,.33,.032,2.76,.048,'#644e49')
  garage.box(u,1.42,.36,.041,2.95,.06,'#382f2b')
 }
 for(const [x,z,X,Z,c] of [[-554,-1047,-557,-1039,'#865c4b'],[-561,-1028,-564,-1019,'#bca896'],[-556.6,-1009,-561.6,-997,'#9c8d7b'],[-575,-999,-578,-990,'#cec6b3']]){
  const n=Math.ceil(hypot(X-x,Z-z)/2.24),step=hypot(X-x,Z-z)/n
  for(let i=0;i<n;i++){
   const u=x+(X-x)*(i+.5)/n,v=z+(Z-z)*(i+.5)/n
   const f=art.place(u,height(u,v),v,atan2(Z-z,X-x))
   f.box(0,.69,0,step+.02,2.52,.24,c)
   f.box(-step/2,.8,0,.35,2.59,.36,c)
   f.box(0,2,0,step+.04,.15,.35,'#726358')
   if(x===-575)for(let k=1;k<9;k++)f.box(0,.22*k,0,step,.018,.255,'#a89f91')
  }
 }
 art.level('land')
}
