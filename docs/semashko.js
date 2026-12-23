// Semashko uphill from the station. Local X follows the route and Z points right.
export function semashko(art,h,roads){
 const pi=Math.PI,teal='#23636a',iron='#273434',sand='#c5b497',white='#f5ebd7'
 const path=[...roads[3054][2],...roads[3051][2].slice(2),...roads[771][2].slice(2)]
 function along(x,d){
  let i=0
  while(path[i+2]<x)i+=2
  const t=(path[i+3]-path[i+1])/(path[i+2]-path[i]),a=Math.atan(t)
  const u=x-d*Math.sin(a),z=path[i+1]+(x-path[i])*t+d*Math.cos(a)
  return art.place(u,h(u,z),z,a)
 }
 art.level('land',460)
 // The corner shop at Vokzalnaya 21, with two tall arched displays.
 const shop=art.place(200.22,h(198,-112),-117.05,Math.atan2(-9,6))
 shop.box(0,3,-.24,10.8,7.4,.68,white)
 shop.box(0,6.77,-2.25,10.98,.44,5.33,iron)
 shop.part('mansard',0,7.46,-2.25,11,1.34,5.4,'#585952')
 for(const y of [.74,5.92,6.41])shop.box(0,y,.21,10.9,.17,.42,'#bbca99')
 for(const x of [-2.51,2.51]){
  shop.box(x,2.26,.13,3.6,2.85,.16,'#344144')
  shop.part('cyl',x,3.67,.14,3.6,.14,3.6,'#344144',0,0,0,pi/2)
  for(let j=0;j<16;j++){
   const a=j*pi/16,b=(j+1)*pi/16
   shop.rod(x+1.85*Math.cos(a),3.67+1.85*Math.sin(a),.26,x+1.85*Math.cos(b),3.67+1.85*Math.sin(b),.26,.17,'#aaba86')
   if(j%4===0)shop.rod(x,3.67,.25,x+1.8*Math.cos(a),3.67+1.8*Math.sin(a),.25,.055,iron)
  }
  for(const u of [-.78,0,.78])shop.box(x+u,2.27,.26,.068,2.82,.08,iron)
  shop.box(x,3.65,.26,3.6,.08,.08,iron)
  for(const s of [-1,1])shop.cyl(x+s*2.18,3.13,.26,.32,5.54,white)
 }
 for(let i=0;i<21;i++)shop.part('orb',i*.5-5,6.17,.29,.43,.37,.29,i%2?'#893b32':'#516736')
 for(let i=0;i<5;i++)shop.box(-5.43-i*.24,.31-i*.14,-2,.32,1,4.84,'#383939')
 function wall(x0,x1,side,H,fence){
  for(let x=x0;x<x1;x+=1){
   const p=along(x,side),[u,,v]=along(x+1,side).world(0,0,0)
   const [a,y,b]=p.world(0,0,0),l=Math.hypot(u-a,v-b),dy=h(u,v)-y
   const q=art.place(a,y,b,Math.atan2(v-b,u-a))
   q.box(l/2,H/2-.31+dy/2,0,l+.07,H+.7,.42,sand)
   q.box(l/2,H+dy/2,0,l+.07,.17,.52,'#e6d4ae')
   if(fence){
    q.rod(0,H+.96,0,l,H+.96+dy,0,.069,iron)
    for(let i=0;i<5;i++)q.box(i*l/5,H+.54+i*dy/5,0,.042,1.12,.042,iron)
   }
  }
 }
 wall(196,218,6.1,1.4,true)
 wall(213,232,-5.8,2.4,false)
 wall(232,260,-6,2.9,false)
 wall(261,278,-6,1.8,false)
 for(let i=0;i<9;i++)along(220,3.1+i*.3).box(0,i*.095-.26,0,2.6,.73,.33,sand)
 for(const d of [-4.6,-3.2,3.2,4.6]){
  const p=along(225,d)
  p.box(0,.55,0,.69,1.43,.69,white)
  p.box(0,1.28,0,.79,.15,.79,sand)
  if(d===3.2)for(let i=0;i<10;i++)p.box(0,1.54+i*.4,0,.083,.405,.12,i%2?white:'#c64033')
 }
 // Open paired ribs and diagonal braces over the west side of the walk.
 for(const x of [235,238,241,244,247,262,265,268,271,274,292,295,298,301]){
  const p=along(x,-2.66)
  for(const u of [-.48,.48]){
   for(const s of [-1,1]){
    p.box(u,1,s,.09,2.36,.09,teal)
    p.rod(u,1.62,s,u,2.71,s*.8,.067,teal)
   }
   for(let i=0;i<12;i++){
    const t=i*pi/12,b=(i+1)*pi/12
    p.rod(u,2.16+Math.sin(t),Math.cos(t),u,2.16+Math.sin(b),Math.cos(b),.091,teal)
    if(i%3===0)p.box(0,2.16+Math.sin(t),Math.cos(t),1,.068,.068,teal)
   }
  }
  for(const s of [-1,1]){
   p.rod(-.48,.1,s,.48,1.03,s,.055,teal)
   p.rod(.48,.1,s,-.48,1.03,s,.055,teal)
   p.box(0,1.07,s,1,.08,.08,teal)
  }
  p.box(0,.21,-1.34,1.43,.53,.53,'#804530')
  for(let i=-2;i<=2;i++)p.part('hedge',i*.27,.55,-1.34,.38,.31,.43,i%2?'#597238':'#c55941')
 }
 for(const x of [217,232,246,259,275,288,304]){
  const p=along(x,-4.56)
  p.cyl(0,1.79,0,.12,3.72,iron)
  p.cyl(0,.3,0,.32,.76,iron)
  for(const s of [-1,0,1]){
   const y=s?3.56:3.95
   p.rod(0,2.96,0,.63*s,y-.19,0,.078,iron)
   p.part('cup',.63*s,y,0,.39,.48,.39,white,0,0,1)
   p.part('spire',.63*s,y+.33,0,.51,.24,.51,iron)
  }
 }
 for(let i=0;i<5;i++){
  const p=along(281+i,4.7)
  p.box(0,.33,0,.05,.8,.05,'#929590')
  for(const s of [0,1])p.rod(0,.14+s*.49,0,2,.63-s*.49,0,.039,'#929590')
 }
 art.level('trees',570)
 for(const s of [-1,1])for(let x=s<0?216:198;x<317;x+=5){
  if(s>0&&(Math.abs(x-232)<3||Math.abs(x-254)<3||Math.abs(x-278)<4))continue
  const p=along(x,s*(s<0?7.9:x<224?7.45:5.84))
  p.cyl(0,2.97,0,.49,6.35,'#615444')
  if(x>269)p.cyl(0,.68,0,.5,1.49,white)
  if(s>0&&x>233&&x<254){
   for(let k=0;k<6;k++)p.part('spire',0,3+k*1.29,0,5-.68*k,4.24,5-.68*k,k%2?'#37573d':'#355036')
  }else for(let i=0;i<3;i++)p.part('hedge',(i-1)*1.65,6.2+1.5*i,i%2?1:-1,5.8,6.9,5.7,['#546f36','#416637','#607c36'][i])
 }
 art.level('land')
}
