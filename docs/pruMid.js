// Prudnaya, junction with Shtukaturny. Street elevations and planting are estimates.
export function pruMid(art,height,r,p,b,lamps=[]){
 const {atan2,cos,sin,hypot,ceil,PI}=Math
 const road=r[956][2],white='#ede7da',glass='#465967',dark='#473937',brick='#a55642'
 function at(n,d){
  let i=0
  while(road[i+2]>n)i+=2
  const t=atan2(road[i+1]-road[i+3],road[i]-road[i+2])
  const x=n-d*sin(t),z=road[i+1]+(n-road[i])*Math.tan(t)+d*cos(t)
  return art.place(x,height(x,z),z,t+(d>0?PI:0))
 }
 function edge(id,i,j){
  const a=b[id][5],x=a[i],z=a[i+1],dx=a[j]-x,dz=a[j+1]-z
  let h=0
  for(let k=0;k<a.length-2;k+=2)h+=height(a[k],a[k+1])
  return [art.place(x+dx/2,h/(a.length/2-1),z+dz/2,atan2(dz,dx)),hypot(dx,dz)]
 }
 function pane(f,x,y,w,h){
  f.box(x,y,.19,w+.18,h+.16,.14,white)
  f.box(x,y,.275,w,h,.064,glass)
  f.box(x,y,.32,.067,h,.05,white)
  f.box(x,y+h*.21,.32,w,.065,.05,white)
  f.box(x,y-h/2-.08,.28,w+.35,.1,.27,'#d4cebf')
 }
 art.level('land',380)
 for(const [id,i,j,h,col] of [[8681,2,0,3.59,'#a29880'],[8721,4,2,9.92,brick],[16782,16,14,6.91,'#dfdacf'],[8724,2,0,3.6,'#73675a'],[8716,4,2,6.58,'#c0a083']]){
  const [f,w]=edge(id,i,j)
  f.box(0,h/2-.98,.036,w,h+1.96,.2,col)
  f.box(0,-.23,.11,w,1.95,.21,'#988778')
  f.box(0,h,.19,w+.28,.19,.69,dark)
  if(id===8716){
   f.box(0,4.82,.17,w-.3,2.45,.19,glass)
   for(let k=-8;k<=8;k++)f.box(k*(w-.4)/16,4.82,.32,.099,2.53,.12,white)
   for(const y of [3.62,5.3,6.03])f.box(0,y,.32,w,.086,.11,white)
   f.box(0,3.34,1.02,w+.41,.19,2.28,'#722f32')
   f.box(0,3.18,2.16,w+.4,.34,.13,'#913c40')
   for(let x=-7.4;x<=7.4;x+=3.7)f.box(x,1.44,2.01,.12,3.25,.12,dark)
   f.sign(4.32,2.68,.24,5.5,.72,'ПРОДУКТЫ','#ff6247','#422627')
   for(let k=-5;k<=-1;k+=2)pane(f,k,1.58,1.74,1.48)
   for(let k=0;k<4;k++)f.box(2.49+k*1.21,1.13,.18,1.14,2.21,.16,glass)
   for(let k=0;k<3;k++)f.box(4.3,.08-k*.12,.54+k*.32,5.72,.36,.36,'#b4a895')
  }else if(id===16782){
   f.box(0,1.26,.17,6.29,3.1,.17,'#9c9e9b')
   for(let x=-3;x<=3;x+=.375)f.box(x,1.34,.27,.032,2.9,.041,'#747776')
   for(const x of [-2.25,1.48])pane(f,x,4.75,1.69,1.61)
  }else{
   const n=id===8721?3:2
   for(let j=0;j<n;j++)for(let y=1.84;y<h-.8;y+=3.02)pane(f,(j+.5-n/2)*w/n,y,1.49,1.57)
   if(id===8721)for(const y of [3.34,6.34])f.box(0,y,.16,w,.115,.23,'#cd9f81')
  }
 }
 for(const [lo,hi,d,color,gate] of [
  [149,158,6.25,'#426659',true],[161,177,6.1,'#8e8674'],[208,226,-12.11,'#ce9081'],
  [226,231,-12.11,'#624438',true],[231,251,-12.11,'#ce9081'],[329,344,-9,'#e3dcc6'],
  [358,367,-10.2,'#9c6251',true],[419,426,-8.88,'#e2cc9e'],[426,430,-8.88,'#723e2d',true],
  [430,446,-8.88,'#e2cc9e']
 ]){
  const count=ceil((hi-lo)/2.16),step=(hi-lo)/count
  for(let k=0;k<count;k++){
   const x=lo+step*(k+.5),f=at(x,d),w=step*(x<161?1.23:x>428?1.16:1.06)
   f.box(0,.84,0,w,2.51,.23,color)
   f.box(0,2.09,0,w,.12,.34,dark)
   f.box(-w*.48,1,0,.15,2.5,.33,gate?dark:color)
   if(gate)for(let j=-4;j<=4;j++)f.box(j*w/9,1,.124,.038,1.95,.048,dark)
   else f.box(0,.11,.11,w,1.26,.26,'#b3956f')
  }
 }
 for(let x=270;x<315;x+=2.34){
  const f=at(x,6.21)
  f.part('hedge',0,.82,0,3.63,2.35,2.63,'#446238',x)
  for(let j=-2;j<=2;j++)f.part('stone',j*.52,1.36+.37*sin(x+j),.79,.53,.56,.52,'#f3efe4',x+j)
 }
 for(let x=329;x<344;x+=2){
  const f=at(x,-7.63)
  f.box(0,.02,0,2.07,.68,1.42,'#a28563')
  f.part('hedge',0,.49,0,1.92,.73,1.05,'#627c32',x)
  if(x===331||x===341)f.part('spire',0,1.89,0,1.62,4.31,1.56,'#345534')
 }
 for(const [x,d] of [[148,-5.52],[154,-6.4],[162,-5.3],[170,-5.8],[182,-4.86],[198,-4.92],[214,-5.59],[245,7],[254,7],[308,8],[327,6],[338,6],[344,6],[352,6],[360,6],[369,6],[381,6],[416,8]]){
  const f=at(x,d),[u,,v]=f.world(0,0,0)
  if(lamps.some(([a,c])=>hypot(u-a,v-c)<1.4))continue
  const pop=x>=327&&x<=369,h=pop?11.25:x===214?10.32:7.31+sin(x)
  f.cyl(0,2.36,0,.43,5.49,'#534636')
  for(const j of [-1,0,1]){
   const a=j*(pop?.77:2.01)
   f.rod(0,2.89,0,a,h*.73,sin(x+j),.17,'#574932')
   f.part('stone',a,h-j*j,sin(x+j),pop?3.6:6.25,pop?12:6.81,pop?3.91:5.87,j?'#527338':'#66893c',x+j)
  }
 }
 art.level('land')
}
