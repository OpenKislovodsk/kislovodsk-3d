// Sandstone railway underpass on Kirova. The vault follows the road
// cross-section and the skew of the two outer tracks independently.
export function kirovArch(art,h,roads){
 const a=roads[397][2],stone=['#a58b68','#b09a79','#ad9370','#b69d79'],dark='#524939'
 function pos(x,d){
  let j=0
  while(j+4<a.length&&a[j+2]<x)j+=2
  const t=Math.atan2(a[j+3]-a[j+1],a[j+2]-a[j])
  return [x-d*Math.sin(t),a[j+1]+(x-a[j])*Math.tan(t)+d*Math.cos(t),t]
 }
 function site(x,d){
  const [u,v,t]=pos(x,d)
  return art.place(u,h(u,v),v,t)
 }
 art.level('land',1150)
 const axis=-68.7
 // Offset along Z from the railway centre. Each slice has its own
 // ground reference to follow the eastbound climb under the tracks.
 for(let i=-22;i<=22;i++){
  const d=i*.4,low=5.13-3.27*(1-Math.sqrt(Math.max(0,1-(d/6.54)**2)))
  const bottom=Math.abs(i)>16?-1.18:low
  const x=axis-d*.1,z=-670.87+d
  for(let j=-5;j<=5;j++){
   const u=x+j*1.15
   const p=art.place(u,h(u,z),z)
   p.box(0,(5.98+bottom)/2,0,1.19,5.98-bottom,.425,stone[(i+j+52)%4])
   if(j===5||j===-5){
    p.box(Math.sign(j)*.54,5.84,0,.44,.3,.426,'#d0b994')
    if(bottom>0)p.box(Math.sign(j)*.58,low+.33,0,.31,.68,.412,'#d5b991')
    else for(let n=0;n<10;n++)p.box(Math.sign(j)*.535,.31+n*.552,0,.2,.533,.395,stone[(i+n+32)%4])
   }
  }
 }
 // Articulated inner arch and a pair of moulded portal rings.
 for(let i=-18;i<18;i++){
  const angle=(i+.5)*Math.PI/36,d=Math.sin(angle)*6.54
  const y=1.86+3.27*Math.cos(angle)
  const tilt=Math.atan2(3.27*Math.sin(angle),6.54*Math.cos(angle))
  const span=Math.hypot(3.27*Math.sin(angle),6.54*Math.cos(angle))*Math.PI/36
  for(const side of [-1,1]){
   const x=axis+6.47*side-.1*d,z=-670.87+d
   const p=art.place(x,h(x,z),z)
   p.box(0,y+.22,0,.43,.68,span+.036,stone[(i+20)%4],0,0,0,tilt)
   p.box(.19*side,y+.54,0,.18,.15,span+.079,'#d6c19e',0,0,0,tilt)
  }
 }
 art.level('land',565)
 for(let x=-81;x< -34;x+=1.45){
  const p=site(x,3.59),shade=x< -80||Math.floor((x+81)/1.45)%2?'#d3cec2':'#434641'
  p.box(0,.27,0,1.57,1.03,.31,shade)
  p.cyl(0,.88,0,.058,.32,dark)
  const [u,v]=pos(x,3.59),[l,r]=pos(x+1.45,3.59)
  const q=art.place(u,h(u,v),v)
  q.rod(0,1,0,l-u,1+h(l,r)-h(u,v),r-v,.067,'#888a82')
 }
 for(const s of [-1,1]){
  for(let x=-62;x< -31;x+=1.4){
   const d=s<0?-5.35:6.33
   const [u,v]=pos(x,d),[b,c]=pos(x+1.4,d)
   const p=art.place(u,h(u,v),v,Math.atan2(c-v,b-u))
   const length=Math.hypot(b-u,c-v),top=Math.min(4.86,(-28-x)*.21)
   p.box(length/2,top/2-.46,0,length+.07,top+.9,.64,'#9a866d')
   p.box(length/2,top,0,length+.08,.16,.82,'#baa88e')
   if(s>0){
    p.box(length/2,top+.78,0,length+.045,1.51,.29,'#995543')
    p.box(length/2,top+1.58,0,length+.075,.13,.47,dark)
    for(let k=0;k<6;k++)p.box(length/2,top+.25*k+.16,-.15,length,.019,.02,'#c28163')
   }
  }
 }
 art.level('trees',650)
 for(const x of [-55,-49,-43,-37,-31,-26,-21]){
  for(const s of [-1,1]){
   const p=site(x,s*10.66),y=8.4+Math.sin(x)
   p.cyl(0,y/2,0,.41,y+.65,'#564334')
   for(const j of [-1,0,1])p.part('stone',1.84*j,y+2.1-1.92*Math.abs(j),s*j,5.88,6.24,6.22,j?'#466337':'#628345')
   p.part('hedge',0,2.1,0,7.36,4.41,5.42,'#496b35')
  }
 }
 art.level('land')
}
