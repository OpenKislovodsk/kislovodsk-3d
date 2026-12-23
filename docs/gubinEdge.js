// Andrey Gubin and the shopfronts facing Gorkogo. The yellow block uses
// the western edge of the base footprint; heights and finishes are estimates.
export function gubinEdge(art,height,r,p,b){
 const {atan2,hypot,PI}=Math
 const light='#f1e7ce',sill='#dbd2bd',ochre='#c89d5c',glass='#416070',stone='#998978',iron='#393b3a',blue='#225693'
 function edge(id,i,j){
  const a=b[id][5],dx=a[j]-a[i],dz=a[j+1]-a[i+1],L=hypot(dx,dz)
  let y=0
  for(let k=0;k<a.length-2;k+=2)y+=height(a[k],a[k+1])
  return [art.place(a[i]+dx/2,y/(a.length/2-1),a[i+1]+dz/2,atan2(dz,dx)),L]
 }
 function window(f,x,y,w,h,trim=light){
  f.box(x,y,.17,w+.17,h+.18,.17,trim)
  f.box(x,y,.27,w,h,.08,glass)
  f.box(x,y,.32,.069,h,.055,trim)
  f.box(x,y+h*.19,.319,w,.067,.05,trim)
  f.box(x,y-h/2-.1,.24,w+.34,.11,.4,sill)
 }
 function steps(f,x,n,w){
  for(let i=0;i<n;i++)f.box(x,(n-i)*.087-.22,.45+i*.32,w,(n-i)*.174+.44,.36,'#a69b8e')
  for(const s of [-1,1]){
   const u=x+s*(w/2-.13)
   for(const j of [0,n-1])f.cyl(u,(n-j)*.174+.39,.42+j*.32,.066,1.03,iron)
   f.rod(u,n*.174+.89,.42,u,1.064,.42+(n-1)*.32,.078,iron)
  }
 }
 art.level('land',740)
 const [house,L]=edge(2481,0,2)
 house.box(0,10.97,-8.39,L,9.74,16.88,ochre)
 house.box(0,15.94,-8.39,L+.4,.26,17.32,'#7d766b')
 house.box(0,7.73,.045,L,15.86,.21,ochre)
 house.box(0,.39,.11,L,2.09,.22,'#987760')
 for(let i=0;i<5;i++){
  const y=i*3.1
  house.box(0,y+3.15,.16,L,.14,.29,sill)
  for(let j=-4;j<=4;j++){
   const x=j*3.21
   if(i===0&&j===0){
    house.box(0,2.02,.2,2.18,2.31,.13,'#594537')
    house.box(0,3.26,.77,3,.18,1.45,'#736753')
    steps(house,0,5,2.74)
    continue
   }
   window(house,x,y+1.89,1.8,1.53)
   if(!i||Math.abs(j)!==2)continue
   house.box(x,y+.22,.88,3.28,.18,1.45,sill)
   house.box(x,y+.69,1.58,3.18,.92,.12,i%2?'#9a5b3c':'#bba68a')
   for(let k=-2;k<=2;k++)house.box(x+k*.765,y+1.53,1.56,.064,2.69,.12,light)
   house.box(x,y+1.97,1.49,3.08,1.66,.08,glass)
  }
 }
 for(const s of [-1,1]){
  const side=house.frame(s*L/2,0,-8.42,-s*PI/2)
  for(let i=2;i<5;i++)for(const x of [-5,0,5])window(side,x,1.89+3.1*i,1.62,1.55)
 }
 const rear=house.frame(0,0,-16.83,PI)
 for(let i=2;i<5;i++)for(let k=-4;k<=4;k++)window(rear,k*3.21,1.89+i*3.1,1.7,1.5)
 art.level('land',485)
 function row(z,d){
  const a=r[1236][2],dx=a[6]-a[4],dz=a[7]-a[5],l=hypot(dx,dz)
  const x=a[4]+dx*(z-a[5])/dz-d*dz/l,v=z+d*dx/l
  return art.place(x,height(x,v),v,atan2(dz,dx)+(d>0?PI:0))
 }
 for(let z=-989;z<=-963;z+=2.23){
  const f=row(z,-9.39)
  f.box(0,.27,0,2.46,1.92,.48,stone)
  for(let j=0;j<3;j++)for(let k=-1;k<=1;k++)f.box(k*.8,.23+j*.345,.245,.766,.31,.1,j%2?'#ae9c86':'#b8ab94')
  f.box(0,1.22,0,2.48,.18,.62,sill)
  for(const y of [1.39,2.22])f.box(0,y,0,2.5,.081,.08,blue)
  for(let i=-5;i<=5;i++)f.box(i*.223,1.81,0,.042,.93,.052,blue)
 }
 for(let z=-1069;z<-1014;z+=2.25){
  const f=row(z,-9.21)
  f.box(0,1.53,-.5,2.48,4.69,.19,'#c2baaa')
  f.box(0,3.94,-.47,2.49,.18,.44,'#736956')
  f.box(0,.04,0,2.5,.85,.21,stone)
  f.box(-1.21,1.32,0,.11,2.91,.11,blue)
  for(let i=-5;i<=5;i++)f.box(i*.22,1.46,0,.044,2.3,.059,blue)
  for(const y of [.42,2.47])f.box(0,y,0,2.51,.085,.075,blue)
 }
 for(let z=-1044;z<-1013;z+=2.24){
  const f=row(z,9.48)
  f.box(0,.86,0,2.47,2.76,.15,'#8a3c37')
  for(let i=-5;i<=5;i++)f.box(i*.22,.97,.079,.074,2.46,.048,'#a04940')
  f.box(0,2.25,0,2.48,.08,.22,'#782e2b')
 }
 art.level('trees',530)
 for(let z=-996;z<=-967;z+=1.24){
  if(Math.abs(z+982)<2.73)continue
  const f=row(z,9.5)
  f.box(0,.03,0,1.38,.6,.87,stone)
  f.part('hedge',0,.69,0,1.96,1.16,1.2,Math.floor(z)%2?'#577233':'#6a863f')
 }
 art.level('land',520)
 for(const [id,i,j,cols] of [[4379,0,2,7],[2825,0,6,9],[15629,2,0,3],[15628,0,10,4]]){
  const [f,w]=edge(id,i,j),h=b[id][1],mall=id<10000
  f.box(0,h/2,.033,w,h,.21,mall?'#dcd6c9':'#bfac91')
  f.box(0,.27,.12,w,1.51,.26,'#867766')
  f.box(0,h-.06,.16,w,.24,.44,sill)
  for(let k=0;k<cols;k++){
   const x=(k+.5-cols/2)*w/cols
   window(f,x,2.04,w/cols-.31,2.35,'#5b625e')
   if(!mall)window(f,x,5.23,1.83,1.54)
   if(k%3===1)steps(f,x,5,2.78)
  }
  f.box(0,3.49,.67,w,.18,1.45,'#817766')
  if(mall){
   for(let j=1;j<cols;j++)f.box((j-cols/2)*w/cols,(h+3.6)/2,.16,.05,h-3.6,.08,'#b1a99b')
   for(let y=4.95;y<h;y+=1.68)f.box(0,y,.16,w,.044,.055,'#b7ad9e')
  }
 }
 const [villa,w]=edge(171,4,2)
 villa.box(0,3.4,.04,w,6.8,.22,'#c3ab84')
 villa.box(0,3.43,.15,w,.24,.29,light)
 villa.box(0,6.78,.14,w+.15,.24,.63,light)
 villa.part('box',0,6.95,.34,w+.36,.18,1.49,'#9c473e',0,0,0,.31)
 for(let i=-5;i<=5;i++)for(const y of [1.83,5.15])window(villa,i*3.31,y,1.62,1.86)
 art.level('land')
}
