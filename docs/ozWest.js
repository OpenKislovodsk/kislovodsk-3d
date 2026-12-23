// Southern frontage of Ozyornaya. Negative local Z looks towards the street.
export function ozWest(art,height,r,p,b){
 const road=r[380][2], concrete='#aaa69b', iron='#413e39', brick='#aa5941'
 function street(x,d=6.4){
  let i=0
  while(road[i+2]<x)i+=2
  const m=(road[i+3]-road[i+1])/(road[i+2]-road[i])
  const z=road[i+1]+m*(x-road[i])+d*Math.hypot(1,m)
  return art.place(x,height(x,z),z,Math.atan(m))
 }
 function facade(id){
  const a=b[id][5],[x,z,X,Z]=a
  let y=0
  for(let i=0;i<a.length-2;i+=2)y+=height(a[i],a[i+1])
  return art.place((x+X)/2,y/(a.length/2-1),(z+Z)/2,Math.atan2(Z-z,X-x))
 }
 function doors(q,c){
  q.box(0,1.12,0,3.74,2.9,.17,iron)
  for(const s of [-1,1]){
   q.box(s*.91,1.13,-.11,1.79,2.7,.1,c)
   for(let j=1;j<9;j++)q.box(s*j*.2,1.14,-.17,.038,2.63,.04,c)
   q.box(s*.1,1.11,-.21,.05,.28,.09,iron)
  }
 }
 art.level('public',560)
 const house=street(-1487,17)
 house.box(0,2.7,0,13,7.6,9,brick)
 house.part('mansard',0,7.7,0,14,2.4,10,'#674437')
 for(const y of [1.9,4.9])for(const x of [-4,0,4]){
  house.box(x,y,-4.54,1.96,1.87,.16,'#e5d6be')
  for(const s of [-1,1])house.box(x+s*.46,y,-4.64,.81,1.66,.08,'#475760')
  house.box(x,y-.97,-4.65,2.18,.13,.35,concrete)
 }
 for(let j=-5;j<=5;j++){
  const q=street(-1487+j*3.8)
  if(Math.abs(j)===3){
   doors(q,'#383939')
   q.box(0,2.68,2.45,4.02,.21,5.45,iron)
   for(const s of [-1,1])q.box(s*1.88,1,2.5,.17,3.22,5,concrete)
  }else{
   q.box(0,.69,0,3.95,2.86,.24,'#d3af79')
   for(let k=1;k<10;k++)q.box(0,k*.21,-.124,3.8,.018,.015,'#b79468')
   q.box(0,2.16,0,3.96,.1,.31,'#99765a')
  }
  q.box(-1.94,.72,0,.39,3.25,.4,concrete)
  q.box(-1.94,2.4,0,.51,.12,.51,iron)
 }
 // Retain the mapped ground floor and extend the unfinished frame above it.
 const site=facade(7103), h=b[7103][1]
 for(let j=-4;j<=4;j++){
  const q=street(-1422+j*3.2)
  q.box(0,.65,0,3.35,2.74,.095,j%2?'#969a99':'#a3a6a3')
  for(let i=-7;i<=7;i++)q.box(i*.22,.65,-.066,.056,2.74,.054,'#868c8c')
  q.box(-1.63,.75,.07,.12,2.91,.15,iron)
 }
 site.box(0,h,4,10.65,.32,8.68,concrete)
 site.box(0,h+3.29,4,10.56,.29,8.58,concrete)
 site.box(0,h+1.6,8,10,3.1,.29,brick)
 for(const s of [-1,1])site.box(s*4.96,h+1.6,4,.32,3.1,8,brick)
 for(let i=0;i<4;i++){
  const x=(i-1.5)*3.33
  site.box(x,h+1.6,0,.4,3.16,.45,concrete)
  site.cyl(x,h+3.78,0,.055,.8,iron)
 }
 for(const x of [-3.33,0,3.33]){
  const q=site.frame(x,h,0)
  q.box(0,.47,0,2.96,.78,.36,brick)
  for(const s of [-1,1])q.box(s*1.22,1.9,0,.49,2.48,.36,brick)
  for(let i=-6;i<=6;i++){
   const t=i*.15,y=1.97+Math.sqrt(.96-t*t)
   q.box(t,(3.15+y)/2,0,.151,3.15-y,.36,brick)
   q.box(t,y,-.19,.153,.16,.12,'#d08156')
  }
 }
 const garage=facade(7099)
 for(const x of [-2.06,2.06])doors(garage.frame(x,0,-.18),'#744431')
 for(const x of [-4.14,0,4.14])garage.box(x,1,-.5,.37,3.74,.53,concrete)
 garage.box(0,2.95,-1.36,9.15,.17,2.96,'#694236')
 garage.box(0,2.85,-2.81,9.21,.23,.12,iron)
 for(let i=-10;i<=10;i++)garage.box(i*.43,3.05,-1.36,.063,.05,2.94,'#89513c')
 art.level('land')
}
