// Approximate street fronts and gardens on Bogdana Khmelnitskogo, 2025 views.
export function khmel(art,h,roads){
 const silver='#abb1b4',iron='#393b3b',stone='#b49b74',brick='#a65236',cream='#ece1ce'
 const a=roads[3043][2]
 function edge(x,d){
  let j=0
  while(j+4<a.length&&a[j+2]>x)j+=2
  const slope=(a[j+3]-a[j+1])/(a[j+2]-a[j])
  const z=a[j+1]+(x-a[j])*slope,t=Math.atan(slope)
  return [x-d*Math.sin(t),z+d*Math.cos(t),t]
 }
 function at(x,d){
  const [u,v,t]=edge(x,d)
  return art.place(u,h(u,v),v,t)
 }
 art.level('land',480)
 function fence(start,end,d,c,high){
  const n=Math.ceil((end-start)*.65)
  for(let i=0;i<n;i++){
   const [x,z]=edge(start+(end-start)*i/n,d)
   const [u,v]=edge(start+(end-start)*(i+1)/n,d)
   const l=Math.hypot(u-x,v-z),dy=h(u,v)-h(x,z),y=high?1.78:.79
   const p=art.place(x,h(x,z),z,Math.atan2(v-z,u-x))
   p.box(0,y/2,0,.09,y+.42,.09,c)
   for(const k of [.16,y])p.rod(0,k,0,l,k+dy,0,.066,c)
   if(high){
    for(let j=1;j<=9;j++){
     const t=j/10
     p.box(t*l,1+t*dy,0,.042,1.81+.22*Math.cos(t*Math.PI*2),.042,c)
    }
    for(let k=0;k<4;k++){
     const arc=t=>.53+t*dy+Math.sin(t*Math.PI)*.9
     p.rod(k*l/4,arc(k/4),.04,(k+1)*l/4,arc((k+1)/4),.04,.048,c)
    }
   }else for(const k of [0,1])p.rod(0,.16+k*.63,0,l,dy+.79-k*.63,0,.043,c)
  }
 }
 fence(182,217,-3.76,silver,true)
 fence(221,253,-3.76,silver,true)
 fence(257,274,-5,iron,true)
 fence(251,273,8.65,silver,false)
 for(let x=274;x<295;x+=1){
  const p=at(x,10.85)
  p.box(0,1.18,0,1.94,2.95,.4,stone)
  p.box(0,2.72,0,1.98,.16,.56,cream)
  if(x%3===0)p.box(0,1.32,0,.6,3.24,.61,'#c7ab80')
 }
 for(const x of [253,257]){
  const p=at(x,-4.68)
  p.box(0,1.06,0,.34,2.51,.34,iron)
  p.part('orb',0,2.41,0,.38,.38,.38,'#b29549')
 }
 for(const x of [259,266,279,291]){
  const p=at(x,x<275?-5.55:9.54)
  p.cyl(0,1.96,0,.12,4.08,iron)
  p.cyl(0,.36,0,.28,.8,iron)
  for(let j=-1;j<=1;j++){
   const y=4.32-.29*Math.abs(j)
   p.rod(0,3.36,0,j*.53,y-.24,0,.068,iron)
   p.part('cup',j*.53,y,0,.42,.5,.42,'#fff0c8')
   p.part('spire',j*.53,y+.37,0,.57,.29,.57,iron)
  }
 }
 art.level('trees',590)
 for(let i=0;i<21;i++){
  const x=184+3*i
  if(x===220)continue
  const p=at(x,-6.94),size=.82+.09*(i%4)
  p.cyl(0,2.91,0,.35,6.1,'#685649')
  for(let k=0;k<7;k++)p.part('spire',0,(3.3+1.22*k)*size,0,(6.6-k*.74)*size,4.12*size,(6.6-k*.74)*size,k%2?'#456961':'#548079')
 }
 for(let i=0;i<30;i++){
  const x=184+i*3.7
  if(Math.abs(x-222)<4)continue
  const p=at(x,9.45+Math.sin(i)*.46)
  p.cyl(0,2.5,0,.47,5.45,'#715a43')
  for(const j of [-1,0,1])p.part('hedge',j*1.5,7.4-1.4*Math.abs(j),j*.9,5.6,6.4,5.7,j?'#496830':'#608537')
  if(x<218)for(let j=0;j<3;j++)p.part('hedge',2.43,1.27+j*1.48,.47,1.5-j*.29,3,1.5-j*.29,'#395b31')
 }
 art.level('public',620)
 function block(outline,bays,older){
  const base=outline.reduce((y,[x,z])=>y+h(x,z),0)/outline.length
  for(const [i,j,count] of bays){
   const [x,z]=outline[i],[u,v]=outline[j],l=Math.hypot(u-x,v-z)
   const p=art.place((u+x)/2,base,(v+z)/2,Math.atan2(v-z,u-x))
   p.box(0,4.7,0,l,12.64,.54,older?brick:'#bd6a45')
   p.box(0,-.3,.08,l,3,.44,older?'#a59a89':cream)
   p.box(0,10.96,.26,l+.26,.28,.37,'#66564e')
   if(!older)p.box(0,9.19,.16,l,3.39,.35,'#833e47')
   for(let k=0;k<count;k++){
    const w=l*((k+.5)/count-.5)
    for(let f=0;f<3;f++){
     const y=2.26+f*3.36
     p.box(w,y,.36,1.42,2.13,.16,'#643f31')
     p.box(w,y,.46,1.22,1.9,.06,'#526067')
     p.box(w,y+.44,.5,1.3,.085,.055,'#684832')
     p.box(w,y,.51,.065,1.91,.055,'#684832')
     if(older){
      p.box(w,y+1.22,.34,1.97,.22,.29,'#c1714e')
      if(f&&k%3===1){
       p.box(w,y-1.03,.84,2.8,.18,1.21,cream)
       p.box(w,y-.1,1.39,2.8,.067,.07,iron)
       for(let n=-6;n<=6;n++)p.box(w+n*.21,y-.57,1.39,.037,.93,.037,iron)
       for(const side of [-1,1])p.box(w+side*1.37,y-.1,.87,.054,.065,1.12,iron)
      }
     }
    }
   }
   if(older){
    for(const side of [-1,1])p.cyl(side*(l/2-.32),5.42,.4,.14,11.24,'#673d32')
    p.box(0,1.41,.54,2.52,3.22,.23,'#56392e')
    for(let k=0;k<12;k++){
     const t=Math.PI*(k+.5)/12
     p.box(2.11*Math.cos(t),3.16+1.23*Math.sin(t),1.22,.58,.13,1.79,'#60646d',0,Math.atan2(1.23*Math.cos(t),-2.11*Math.sin(t)))
    }
    for(const s of [-1,1])p.box(s*2.1,1.51,1.99,.13,3.42,.13,'#624436')
   }else if(count>5)for(const w of [-11,0,11])p.cyl(w,11.95,-1,.22,2.5,'#7f8384')
  }
 }
 block([[228,-375],[247,-405],[258,-398],[255,-393],[249,-383],[239,-368]],[[0,5,4],[5,2,11]],false)
 block([[271,-418],[283,-410],[270,-391],[268,-392],[258,-398]],[[2,1,7]],true)
 art.level('land')
}
