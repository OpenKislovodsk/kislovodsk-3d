// Соборная мечеть, Кольцова 3А. Ось фасада совпадает с temples16.
// Длина секций и шаг фонарей оценены по виду с улицы.
const {PI,cos,sin,atan2,hypot}=Math
const stone='#d5bf98',ivory='#efe1c4',iron='#27282b',gold='#c69749',bronze='#8d7348'
const north=[-476.4,605.52],south=[-456.18,633.71],left=[-466,597],right=[-444,624]
const angle=atan2(south[1]-north[1],south[0]-north[0])
const dir=[cos(angle),sin(angle)],out=[-sin(angle),cos(angle)]
const entry=[-466.375,619.495]
function point(t,d=0){
 return [entry[0]+t*dir[0]+d*out[0],entry[1]+t*dir[1]+d*out[1]]
}
// На исходной оси тротуара пешеходы выходили на Кольцова.
export function prepareChapel(d){
 d.p[328]=[2,'',[-440,649,-435,643]]
 d.p[1996]=[1.6,'',[-440,649,-447,643,-451,641,-456.6,637.2,...point(17.4,1.9),...point(-17.2,1.9),-482,601.3,-488,595,-494,589,-489,584]]
}
export function paintChapelGate(c,r,real,fine){
 c.save();c.lineCap='butt';c.lineJoin='round';c.setLineDash([])
 function line(a,w,color){
  c.beginPath()
  for(const [x,z] of a)c.lineTo(x,z)
  c.lineWidth=w;c.strokeStyle=color;c.stroke()
 }
 const buff=real?'#cbb99e':'#d8c8b3'
 line([point(-17.2,-6.1),point(17.4,-6.1)],12.6,buff)
 line([point(-17.2,1.9),point(17.4,1.9)],2.62,'#b6a78e')
 line([[-462,614],entry,point(0,3.42)],9.3,buff)
 if(fine){
  for(const d of [.61,3.15])line([point(-17,d),point(17,d)],.16,'#7e7160')
  c.setLineDash([.058,.54])
  line([point(-17,1.97),point(17,1.97)],2.29,'#917e6861')
 }
 c.restore()
}
function light(f){
 f.cyl(0,1.61,0,.17,2.28,iron)
 for(const h of [1.36,1.52,2.54,2.67])f.cyl(0,h,0,.23,.075,iron)
 f.part('spire',0,2.95,0,.17,.5,.17,gold)
 for(const s of [-1,1]){
  f.rod(0,2.35,0,s*.58,2.56,0,.077,iron)
  f.rod(s*.58,2.56,0,s*.72,2.86,0,.08,iron)
  for(let j=0;j<8;j++){
   const pt=i=>[s*(.33+.19*cos(i*PI/4)),2.22+.19*sin(i*PI/4),0]
   f.rod(...pt(j),...pt(j+1),.044,iron)
  }
  f.cyl(s*.72,2.86,0,.23,.13,iron)
  f.part('orb',s*.72,3.11,0,.48,.48,.48,'#fff7d9',0,0,1)
 }
}
export function chapelGate(art,height,r,p,b){
 art.level('land',470)
 function rail(a,e,n,metal){
  const dx=e[0]-a[0],dz=e[1]-a[1],len=hypot(dx,dz),yaw=atan2(dz,dx),w=len/n
  function at(j){
   const x=a[0]+dx*j/n,z=a[1]+dz*j/n
   return art.place(x,height(x,z),z,yaw)
  }
  for(let j=0;j<=n;j++){
   if(metal&&!j)continue
   const f=at(j)
   if(metal){
    f.box(0,.75,0,.25,2.29,.25,iron)
    f.box(0,1.94,0,.33,.11,.33,gold)
    f.part('pyr',0,2.08,0,.32,.19,.32,gold)
   }else{
    f.box(0,.46,0,.56,1.64,.56,stone)
    f.box(0,.21,0,.73,.31,.73,stone)
    f.box(0,1.28,0,.74,.15,.74,ivory)
    if(j===0||j===n||j===3)light(f)
   }
  }
  for(let j=0;j<n;j++){
   const f=at(j+.5)
   f.box(0,-.11,0,w+.03,.79,.44,stone)
   if(metal){
    for(const h of [.35,1.38,1.64])f.box(0,h,0,w,.058,.07,iron)
    for(let i=-4;i<=4;i++){
     const u=w*i/10
     f.box(u,1,0,.045,1.47,.045,iron)
     f.part('spire',u,1.8,0,.095,.16,.095,gold)
     if(i%2)for(const s of [-1,1]){
      f.rod(u,.52,0,u+s*w/10,.89,0,.036,iron)
      f.rod(u,1.28,0,u+s*w/10,.89,0,.036,iron)
     }
    }
   }else{
    f.box(0,1.09,0,w,.15,.39,ivory)
    for(let k=-2;k<=2;k++){
     const u=k*(w-.45)/5
     f.cyl(u,.64,0,.13,.84,ivory)
     f.part('cup',u,.56,0,.25,.34,.25,ivory)
     f.cyl(u,.36,0,.24,.19,ivory)
    }
   }
  }
 }
 rail(north,point(-4.78),5,false)
 rail(south,point(4.78),5,false)
 rail(north,left,5,true)
 rail(south,right,6,true)
 const m=art.place(-453,height(-453,604),604,.71)
 art.level('public',530)
 for(let j=0;j<4;j++){
  const f=m.frame(0,0,0,j*PI/2)
  for(const s of [-1,1]){
   f.box(s*9.77,6.74,10.07,.42,10.25,.19,ivory)
   for(const y of [1.89,11.59])f.box(s*9.77,y,10.11,.59,.26,.33,ivory)
  }
  // Additional bronze glazing bars follow the existing pointed windows.
  for(const [u,d,w] of [[-7.52,10.23,2.21],[7.52,10.23,2.21],...(j?[[-2.8,12.9,1.91],[0,12.9,1.91],[2.8,12.9,1.91]]:[])]){
   for(const s of [-1,1])f.box(u+s*w*.23,6.58,d,.049,6.97,.056,bronze)
   for(const h of [4.46,7.37,8.65])f.box(u,h,d,w,.059,.058,bronze)
  }
  for(let k=-5;k<=5;k++){
   const x=k*.85
   for(const s of [-1,1]){
    f.rod(x,12.23,12.79,x+s*.32,12.09,12.79,.099,ivory)
    f.rod(x+s*.32,12.09,12.79,x+s*.42,11.8,12.79,.099,ivory)
   }
  }
 }
 art.level('land')
}
