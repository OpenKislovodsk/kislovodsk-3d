// Тёщин язык. Породы и характер посадок по виду с аллеи, шаг деревьев,
// расположение лавок и форма крон приближённые.
const {PI,hypot,sin,cos}=Math
function section(a,x){
 for(let i=2;i<a.length;i+=2){
  const x0=a[i-2],x1=a[i]
  if(x>Math.max(x0,x1)||x<Math.min(x0,x1)||x0===x1)continue
  const slope=(a[i+1]-a[i-1])/(x1-x0)
  return [a[i-1]+slope*(x-x0),Math.atan(slope)]
 }
}
export function roseBirch(art,height,r,p,b,trees=[]){
 const lane=r[416][2],trail=p[217][2],occupied=[]
 for(let i=0;i<trees.length;i+=2){
  const x=trees[i],z=trees[i+1]
  if(x>1560&&x<2205&&z>422&&z<608)occupied.push([x,z,1.25])
 }
 const limits=[r[70],r[71],r[416],...[217,221,223,229,240,241,382,399,404,2701,2704].map(i=>p[i])]
 // Keep clear of the banks of the stream south of the asphalt.
 limits.push([10,'',[1593,580,1674,566,1725,530,1781,541,1891,554,2091,550,2344,604]])
 function free(x,z,d){
  for(const [w,,a] of limits){
   for(let j=2;j<a.length;j+=2){
    const dx=a[j]-a[j-2],dz=a[j+1]-a[j-1],u=x-a[j-2],v=z-a[j-1]
    const t=Math.min(1,Math.max(0,(u*dx+v*dz)/(dx*dx+dz*dz||1)))
    if(hypot(u-t*dx,v-t*dz)<w*.5+d)return false
   }
  }
  return occupied.every(([u,v,s])=>hypot(u-x,v-z)>d+s)
 }
 const iron='#2d3536'
 art.level('land',560)
 for(const [x,z] of [[1572,576.2],[1588,574.7],[1599,572.6],[1612,570.2]]){
  if(!free(x,z,.37))continue
  occupied.push([x,z,.71])
  const f=art.place(x,height(x,z),z)
  f.cyl(0,1.54,0,.11,3.85,iron)
  f.cyl(0,.35,0,.28,1.03,iron)
  for(const y of [.12,.83,3.15])f.cyl(0,y,0,.32,.085,iron)
  f.part('cup',0,3.42,0,.39,.19,.39,iron)
  f.part('orb',0,3.71,0,.57,.57,.57,'#f9f4dc',0,0,1)
 }
 for(const station of [1659,1705,1763,1823,1862,1978,2053,2120]){
  for(const offset of [0,-2,2,-4,4,-6,6]){
   const x=station+offset,[z,t]=section(trail,x),u=x+2.71*sin(t),v=z-2.71*cos(t)
   if(!free(u,v,1.48))continue
   occupied.push([u,v,1.72])
   const y=height(u,v),f=art.place(u,y,v,t)
   for(const side of [-1,1]){
    const j=side*1.02
    for(const k of [-.24,.24]){
     const [X,,Z]=f.world(j,0,k)
     f.rod(j,height(X,Z)-y-.18,k,j,.44,k,.088,iron)
    }
    f.rod(j,.4,-.33,j,.4,.33,.085,iron)
    f.rod(j,.36,-.24,j,1.02,-.41,.064,iron)
    f.rod(j,.65,-.3,j,.65,.29,.069,iron)
    f.rod(j,.65,.29,j,.4,.28,.066,iron)
   }
   for(let j=0;j<5;j++){
    const wood=j%2?'#70695f':'#554f48'
    f.box(0,.46,.119*j-.22,2.74,.054,.104,wood)
    f.box(0,.566+j*.108,-.24-j*.029,2.74,.094,.058,wood,0,0,0,-.26)
   }
   break
  }
 }
 let seed=416
 function rng(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 function tree(x,z){
  const pine=rng()<(x>2140?.86:x<1640?.64:.13),birch=!pine&&rng()<.78
  const f=art.place(x,height(x,z),z,PI*2*rng()),h=10.6+rng()*5.22
  const bark=pine?'#8d5238':birch?'#dfdcd0':'#5a5040'
  art.level('trees',860)
  f.trunk(0,.38*h-.32,0,birch?.29:.387,.76*h+.67,bark)
  if(pine)f.cyl(0,.16*h,0,.409,.32*h,'#66432e')
  const foliage=pine?['#385838','#426344']:birch?['#598144','#699044']:['#3c6438','#508039']
  for(let k=0;k<4;k++){
   const a=k*2.4,y=h*(pine?.69+k*.059:.54+k*.115),d=2.16-k*.28
   const u=d*cos(a),v=d*sin(a)
   f.branch(0,y-1.87,0,u,y,v,.105,bark)
   f.part('stone',u,y+.82,v,3.97,pine?2.61:4.66,3.69,foliage[k%2],a)
  }
  f.part('hedge',0,h,0,3.84,3.52,3.81,foliage[1])
  if(birch){
   art.level('trees',165)
   for(let j=0;j<12;j++){
    const angle=rng()*PI*2,mark=f.frame(0,j*.48+rng()*.4,0,angle)
    mark.box(0,0,.14,.075+rng()*.13,.036+rng()*.08,.023,'#4c4741',0,rng()*.4-.2)
   }
  }
 }
 for(let x=1579;x<2192;x+=3.8+rng()*2.85){
  const [a]=section(lane,x),[z]=section(trail,x)
  for(const v of [z-3.4-rng()*8,(a+z)*.5,a+4.55+rng()*4.2,z-13-rng()*6]){
   const u=x+rng()*3-1.5
   if(!free(u,v,1.03))continue
   occupied.push([u,v,1.71])
   tree(u,v)
  }
 }
 art.level('trees',380)
 for(let x=1580;x<2192;x+=1.33+rng()*1.1){
  const [z]=section(lane,x)
  for(const side of [-1,1]){
   const v=z+side*(4.1+rng()*10)
   if(!free(x,v,1.08))continue
   const f=art.place(x,height(x,v),v,rng()*PI)
   f.part('hedge',0,.19,0,1.52,.58+rng()*.76,1.28,rng()<.5?'#487032':'#628135')
  }
 }
 art.level('land')
}
