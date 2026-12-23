// Желябова, западная часть. Габариты оград, витрин и ротонды оценочные.
export function zhWest(art,height,r,p,b){
 const {PI,sin,cos,atan2,hypot,ceil}=Math
 const iron='#303736',cream='#f7edd8',base='#a15f4a',brass='#b8955c'
 const road=r[7][2]
 const at=(x,z,t)=>art.place(x,height(x,z),z,t)
 function side(x,d){
  let i=0
  while(road[i+2]<x)i+=2
  const slope=(road[i+3]-road[i+1])/(road[i+2]-road[i])
  return at(x,road[i+1]+(x-road[i])*slope+d*hypot(1,slope),Math.atan(slope))
 }
 art.level('land',450)
 // Split the storefront at each change of gradient and leave the cross path open.
 for(const [id,first,last,tint] of [[3240,41,56,'#426e60'],[3729,56,73,'#8e3831']]){
  const a=b[id][5],i=a.indexOf(first),j=a.indexOf(last)
  const slope=(a[j+1]-a[i+1])/(last-first)
  for(let k=0;k<3;k++){
   const x=first+(last-first)*(k+.5)/3,z=a[i+1]+slope*(x-first)
   const f=at(x,z,Math.atan(slope)),w=hypot(last-first,a[j+1]-a[i+1])/3-.07
   f.box(0,1.1,.24,w,3.6,.92,'#c7b79b')
   f.box(0,1.32,.73,w-.31,2.43,.08,'#40545d')
   for(let m=-1;m<=1;m++)f.box(m*w*.21,1.32,.79,.079,2.47,.089,cream)
   f.box(0,2.06,.79,w-.26,.089,.09,cream)
   f.box(0,2.83,1.14,w,.135,1.47,tint,0,0,0,.19)
   f.box(0,2.57,1.84,w,.25,.11,tint)
   f.box(0,2.46,1.84,w,.04,.13,cream)
  }
 }
 for(const x of [43,54,65,73]){
  const f=side(x,-6.15)
  f.box(0,.12,0,2.45,.52,.87,'#8f7258')
  f.box(0,.41,0,2.34,.29,.77,'#55743a')
  for(let i=0;i<8;i++)f.part('hedge',i*.28-.98,.61,.16*cos(i*3),.28,.18,.29,i%3?'#ffcf3f':'#dc5047')
 }
 // Leave breaks at the parking aisles, the entrance and the footpaths.
 function rail(left,right,d,kind){
  const teal=kind==='teal',wall=kind==='wall',metal=teal?'#264f50':iron
  const n=ceil((right-left)/3.3),step=(right-left)/n,w=step*1.027
  const h=wall?1.79:teal?.62:.81
  for(let i=0;i<n;i++){
   const f=side(left+(i+.5)*step,d)
   f.box(0,h/2-.35,0,w+.05,h+.7,.39,wall?'#88715a':teal?'#c4ad8c':base)
   f.box(0,h+.04,0,w+.035,.12,.52,wall?'#b29b81':teal?'#dac39e':'#864936')
   if(wall){
    for(const y of [.4,.84,1.28])f.box(0,y,0,w,.034,.4,'#685644')
    continue
   }
   for(const x of i===n-1?[-w/2,w/2]:[-w/2]){
    f.box(x,.97,0,.31,2.88,.4,teal?'#e2cda5':iron)
    f.box(x,2.45,0,.43,.135,.49,teal?cream:iron)
   }
   for(const y of [h+.22,2.06,2.24])f.box(0,y,0,w,.057,.087,metal)
   for(let k=1;k<12;k++){
    const u=w*(k/12-.5)
    f.box(u,(h+2.43)/2,0,.047,2.32-h,.06,metal)
    if(k%2)f.part('pyr',u,2.37,0,.101,.2,.101,metal)
   }
  }
 }
 rail(109,110.5,-12.5,'red')
 rail(117.5,122,-12.5,'red')
 rail(130,140,-12.5,'red')
 rail(150.5,164,-12.5,'red')
 rail(171,207,-12.5,'red')
 rail(109,139,11.55,'wall')
 rail(141,159,11.55,'wall')
 rail(169,175,11.55,'wall')
 rail(212,245,11.6,'teal')
 for(const x of [164,171]){
  const f=side(x,-12.5)
  f.box(0,1.13,0,.57,3.04,.6,base)
  f.box(0,2.71,0,.74,.16,.78,'#874e3e')
  f.part('orb',0,3,0,.46,.46,.46,cream)
  const sign=x===164?1:-1
  const gate=f.frame(0,0,0,-sign*1.14)
  for(const y of [.34,1.95,2.18])gate.box(sign*1.74,y,0,3.48,.088,.086,iron)
  for(let i=1;i<=13;i++)gate.box(sign*i*.26,1.29,0,.058,2.13,.07,iron)
 }
 for(const x of [158,181,197]){
  const f=side(x,-14.4)
  f.cyl(0,.26,0,.38,.83,iron)
  f.cyl(0,2,0,.132,3.93,iron)
  for(const s of [-1,0,1]){
   f.rod(0,3.11,0,.61*s,s?3.59:3.99,0,.086,iron)
   f.cyl(s*.61,s?3.59:3.99,0,.25,.12,brass)
   f.part('orb',s*.61,s?3.87:4.27,0,.5,.5,.5,'#fff1c9',0,0,2)
  }
 }
 // Octagonal pavilion. Build each arcade between neighbouring columns.
 art.level('land',740)
 const f=side(175,-22),a=PI/8,radius=4.2,span=radius*sin(a),depth=radius*cos(a)
 f.cyl(0,-.2,0,9.7,1.12,'#b29c85')
 f.cyl(0,.43,0,9.28,.16,'#d8c9af')
 f.cyl(0,.58,0,8.97,.16,cream)
 for(let i=0;i<8;i++){
  const bay=f.frame(0,0,0,i*PI/4)
  bay.cyl(-span,2.02,depth,.41,2.91,cream)
  for(const y of [.75,.94,3.2,3.39])bay.cyl(-span,y,depth,.63,.15,cream)
  for(let k=0;k<12;k++){
   const t=PI*(k+.5)/12,x=span*cos(t),low=3.36+1.16*sin(t)
   bay.box(x,(low+4.77)/2,depth,2*span*sin(PI/24)*sin(t)+.03,4.77-low,.39,cream)
   bay.rod(span*cos(t-PI/24),3.36+1.16*sin(t-PI/24),depth,span*cos(t+PI/24),3.36+1.16*sin(t+PI/24),depth,.22,cream)
  }
 }
 f.cyl(0,4.78,0,8.97,.24,cream)
 f.cyl(0,4.98,0,9.48,.18,'#ede2c8')
 f.part('spire',0,5.74,0,9.66,1.43,9.66,'#777c79')
 f.cyl(0,6.4,0,1.28,.18,cream)
 f.part('spire',0,6.83,0,1.51,.72,1.51,'#6d7774')
 f.part('orb',0,7.21,0,.27,.27,.27,brass)
 art.level('land')
}
