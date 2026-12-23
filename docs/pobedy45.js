// Distances along the surveyed centreline use positive northings.
// West is negative, east is positive. The grass verge lies inside the walk.
const pi=Math.PI
export function verge(roads,n,w){
 const a=roads[n<=2055?1002:n<=2086?1001:422][2]
 let i=2
 while(i<a.length-2&&-a[i+1]<n)i+=2
 const dx=a[i]-a[i-2],dz=a[i+1]-a[i-1],yaw=Math.atan2(dz,dx)
 return [a[i]-(n+a[i+1])*dx/dz-w*Math.sin(yaw),-n+w*Math.cos(yaw),yaw]
}
function shop(art,height){
 // Glazed street elevation of the parts shop, footprint 3664.
 art.level('public',620)
 art.identify('Формула 1')
 const p=art.place(87,height(87,-2243),-2243,Math.atan2(-13,4))
 p.box(0,3,0,13.6,8.5,16.6,'#6a453b')
 p.box(0,7.3,0,13.85,.22,16.85,'#958e85')
 for(let i=-1;i<=1;i++){
  p.box(i*4.4,5.32,8.35,3.78,3.23,.13,'#365561')
  for(let j=0;j<=4;j++)p.box(i*4.4,3.73+j*.8,8.45,3.8,.07,.08,'#c3c1b6')
  p.box(i*4.4-2.05,5.35,8.4,.42,3.6,.26,'#d6d2c7')
  p.box(i*4.4,2,8.37,2.7,2.45,.1,'#25393b')
 }
 for(let j=0;j<5;j++)p.box(4.25,.08+j*.15,9.22,4.35,.19,2.34-j*.35,'#ccbea9')
 p.box(2.05,3.52,8.54,8.05,.98,.34,'#ece8de')
 p.sign(2.05,3.52,8.725,7.9,.87,'АВТОЗАПЧАСТИ   FORMULA 1','#af261e','#ece8de',true)
 art.identify(null)
}
export function children(p){
 p.box(0,3.64,.05,1.05,1.04,.06,'#ebeb46')
 for(let i=0;i<15;i++){
  const w=.99-i*.065
  p.box(0,3.24+i*.057,.1,w,.06,.05,'#bd2c25')
  if(i&&w>.18)p.box(0,3.24+i*.057,.13,w-.17,.06,.02,'#fff')
 }
 for(const [u,k] of [[-.115,.78],[.064,1]]){
  const child=p.frame(u,3.33,.16)
  child.part('orb',0,.36*k,0,.079*k,.079*k,.04,'#222')
  for(const [x,y,a,b] of [[0,.31,.05,.15],[0,.27,-.1,.17],[0,.27,.12,.22],[.05,.15,-.07,0],[.05,.15,.18,.04]])
   child.rod(x*k,y*k,0,a*k,b*k,0,.04*k,'#222')
 }
}
export function pobedy45(art,height,roads){
 function at(n,w,turn=0){
  const [x,z,a]=verge(roads,n,w)
  return art.place(x,height(x,z),z,a+turn)
 }
 shop(art,height)
 art.level('public',420)
 for(const n of [2041,2092,2328]){
  const p=at(n,7.08,pi/2)
  p.cyl(0,1.94,0,.105,4.22,'#787772')
  if(n!==2328)children(p)
  if(n===2092){
   p.sign(0,2.87,.08,.84,.32,'300 м','#222','#fff',true)
   p.sign(0,2.23,.08,.8,.8,'P','#fff','#2557a1',true)
  }else{
   for(const [z,r,col] of [[.09,.78,'#bf3022'],[.15,.64,'#fff']])p.part('cyl',0,2.67,z,r,.08,r,col,0,0,0,pi/2)
   p.sign(0,2.67,.2,.48,.34,'40','#222','#fff',true)
  }
 }
 // Stadium boundary, construction hoarding and guardrail by the zebra.
 for(const [from,end,side,col] of [[2092,2127,1,'#79503b'],[2143,2224,1,'#905738'],[2421,2476,-1,'#8a4543']]){
  for(let n=from;n<end-2;n+=3){
   const p=at(n,side*11.55)
   p.box(0,.16,0,3.08,.7,.28,'#777169')
   p.box(0,1.21,0,3.08,1.65,.15,col)
   p.box(-1.47,1,0,.12,2.22,.24,'#58463d')
   p.box(0,2.07,0,3.08,.08,.23,'#61544c')
  }
 }
 for(let n=2371;n<2411;n+=2.5){
  const p=at(n,-6.69)
  p.cyl(0,.46,0,.086,1.1,'#908d83')
  p.box(1.25,.9,0,2.53,.065,.07,'#908d83')
  for(const y of [.1,.84])p.rod(0,y,0,2.5,.94-y,0,.048,'#aaa79b')
 }
 art.level('trees',740)
 for(const side of [-1,1]){
  for(let i=0;i<82;i++){
   const n=1906+i*8.25+side*1.2
   if(Math.abs(n-2139)<15||n>2052&&n<2093||[1942,1951,1985,2004,2029,2137,2320,2363,2395,2555].some(v=>Math.abs(n-v)<5))continue
   if(side===1&&(n>1980&&n<2036||Math.abs(n-2167)<8||Math.abs(n-2314)<6||Math.abs(n-2041)<3||Math.abs(n-2328)<3)||
    side===-1&&(Math.abs(n-2117)<8||Math.abs(n-2243)<9))continue
   const young=n>2370&&(side<0||n>2540)
   const p=at(n,side*7.62),h=young?3.3+i%3*.45:7.2+i%5*.68
   const bark=young?'#856546':'#594936',r=young?1.04:2.65
   p.cyl(0,h*.325-.185,0,young?.15:.52,h*.65+.37,bark)
   for(let j=0;j<6;j++){
    const t=i+j*2.4,u=r*Math.cos(t),w=r*Math.sin(t),y=h+j%3*r*.44
    p.rod(0,h*.57,0,u,y,w,young?.075:.245,bark)
    p.part('hedge',u,y,w,2.15*r,2.42*r,2.26*r,['#678837','#739146','#577331','#83a247'][(i+j)%4])
   }
  }
 }
}

// Paved approaches follow the same road frame as the shelters and entrances.
export function paint45(c,roads){
 // Lay the stop bars on the road surface so they follow the slope.
 c.save()
 c.translate(83,-2139)
 c.rotate(Math.atan2(-27,7))
 c.fillStyle='#f2efdc'
 c.fillRect(4.53,-6.33,.34,5.8)
 c.fillRect(-4.87,.53,.34,5.8)
 c.restore()
 c.save()
 for(const [n,side,length,width] of [[2117,-1,10,6],[2167,1,10,5.9],[2243,-1,17,8.4],[2314,1,17,11.2]]){
  const [x,z,a]=verge(roads,n,side*6.77)
  c.save()
  c.translate(x,z);c.rotate(a)
  c.fillStyle='#beb5a7'
  c.fillRect(-length/2,side<0?-width:0,length,width)
  c.fillStyle='#aba395'
  for(let i=1;i<length;i++)c.fillRect(i-length/2,side<0?-width:0,.04,width)
  c.restore()
 }
 c.restore()
}
