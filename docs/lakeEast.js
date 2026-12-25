// Озёрная. Пропорции мансард и ритм лоджий приближённые.
export function lakeEast(art,height,r,p,b){
 const {atan2,hypot,PI}=Math
 const brick='#ac513f',sand='#ecd3ad',black='#24282c',glass='#4c626c',white='#f5efe2'
 for(const [id,i,j,d] of [[15591,2,4,15],[15590,2,4,15],[15589,6,4,16],[15588,6,4,14],[15587,6,4,12]]){
  const a=b[id][5],depth=id===15587?d+a[5]+1289:id===15589?d+a[5]+1298:d
  const dx=a[j]-a[i],dz=a[j+1]-a[i+1],w=hypot(dx,dz),n=Math.round(w/4),step=w/n
  let base=0
  for(let k=0;k<a.length-2;k+=2)base+=height(a[k],a[k+1])
  const f=art.place((a[i]+a[j])/2,base*2/(a.length-2),(a[i+1]+a[j+1])/2,atan2(dz,dx))
  art.level('land',950)
  f.box(0,19.15,0,w,.36,.78,sand)
  f.box(0,20.54,-depth/2,w-.8,2.8,depth,glass)
  f.part('mansard',0,22.48,-depth/2,w-.31,1.13,depth+.46,'#554d4b')
  f.box(0,3.36,.13,w,.24,.52,sand)
  for(let u=0;u<n;u++){
   const x=(u+.5)*step-w/2,door=u===(id===15590?0:id===15589?0:Math.floor(n/2))
   art.level('land',780)
   f.box(x,1.59,.07,step-.37,3.05,.19,'#2e4149')
   f.box(x,3,.65,step-.2,.24,1.36,black,0,0,0,.12)
   f.box(x,1.5,.18,.09,2.93,.11,black)
   for(const d of [-1,0,1])f.box(x+d*step*.32,20.61,.06,.09,2.72,.14,sand)
   if(door){
    const steps=id===15591||id===15587?4:id===15588?2:1
    for(let k=0;k<steps;k++)f.box(x,.16*(steps-1-k)-.46,.56+.29*k,2.56,1.29,.3,'#bfb2a6')
    f.box(x,steps*.16-.45,.19,2.56,1.29,.43,sand)
    for(const d of [-1,1]){
     f.cyl(x+d*1.42,.42,.47,.43,.86,black)
     f.part('stone',x+d*1.42,.98,.47,.7,.6,.61,'#477342')
     for(let k=-1;k<=1;k++)f.part('orb',x+d*1.42+k*.17,1.18,.59,.22,.24,.21,k?'#cf4873':'#ffdfb6')
    }
   }
   if(u){
    f.box(x-step/2,11.15,.16,.69,15.6,.48,brick)
    for(let k=1;k<=5;k++)f.box(x-step/2,.3+k*3.13,.39,.52,.86,.09,sand)
   }
   for(let k=1;k<=5;k++){
    const y=.32+k*3.13,bal=(u%2===0||u===n-1)
    art.level('land',780)
    f.box(x,y+1.52,.06,2.29,2.38,.18,sand)
    f.box(x,y+1.52,.15,2.09,2.18,.08,glass)
    f.box(x,y+1.52,.21,.09,2.22,.09,white)
    if(!bal)continue
    f.box(x,y+.22,.54,2.62,.19,1.16,sand)
    f.box(x,y+1.28,1.05,2.49,.075,.08,black)
    art.level('land',310)
    for(let l=-4;l<=4;l++)f.box(x+l*.3,y+.77,1.05,.047,.99,.047,black)
    for(const d of [-1,1]){
     f.box(x+d*1.2,y+1.28,.55,.07,.07,1,black)
     f.rod(x+d*.6,y+.37,1.06,x,y+.94,1.06,.045,black)
    }
   }
  }
 }
 // Парковая 1А, корпуса 6–8. Сохраняем раздельные кровли и проходы.
 art.level('public',980)
 for(const id of [15584,15585,15586]){
  const a=b[id][5]
  const [x,z,u,v]=id===15584?a.slice(0,4):a.slice(2,6)
  const length=hypot(u-x,v-z)
  const q=art.place((x+u)/2,height((x+u)/2,(z+v)/2),(z+v)/2,atan2(v-z,u-x))
  art.identify(b[id][4])
  q.box(0,6.79,0,length+.45,.29,.52,sand)
  q.box(0,.27,0,length,.89,.33,brick)
  const count=Math.max(1,Math.round(length/3.4))
  for(let i=0;i<count;i++){
   const t=i*length/count-length/2
   q.box(t,3.33,.19,.29,6.62,.45,sand)
   for(const y of [1.79,5.01]){
    q.box(t+length/count/2,y,.14,2.29,2.07,.21,sand)
    q.box(t+length/count/2,y,.3,2.06,1.9,.13,glass)
    q.box(t+length/count/2,y,.38,.1,1.95,.1,white)
   }
  }
  q.box(0,3.51,.47,length,.19,.75,white)
 }
 art.identify(null)
 art.level('land',540)
 function at(x,z,t=.22){return art.place(x,height(x,z),z,t)}
 for(let i=0;i<10;i++){
  const x=-1149+i*7.1,z=-1285.9+1.51*i,h=5+.53*(i%4),f=at(x,z)
  f.cyl(0,h/2-.24,0,.35,h+.6,'#645043')
  for(let j=0;j<3;j++){
   const g=f.frame(0,0,0,j*2.09+i)
   g.rod(0,2,0,1.1,h-.3,0,.17,'#645043')
   g.part('stone',1,h+.55*j,0,3.8,h*.88,3.5,['#658547','#517742','#77994e'][(i+j)%3])
  }
 }
 const yieldSign=at(-1076,-1258.6,PI/2+.22)
 yieldSign.cyl(0,1.45,0,.075,3.3,'#868786')
 for(const [s,z,c] of [[.51,0,'#be342c'],[.37,.06,white]]){
  for(let i=0;i<14;i++){
   const w=s*(i+1)/14
   yieldSign.box(0,2.74+(i-9)*s*1.73/14,z,w*2,s*1.73/14,.058,c)
  }
 }
 for(const [s,z,c] of [[.5,.038,'#be342c'],[.36,.09,white]]){
  const top=2.74+s*.55,point=2.74-s*1.12
  yieldSign.rod(-s,top,z,s,top,z,.055,c)
  for(const d of [-1,1])yieldSign.rod(s*d,top,z,0,point,z,.055,c)
 }
 const island=at(-1075,-1269.3,.59)
 island.cyl(0,1.46,0,.08,3.18,'#777a76')
 island.box(0,2.74,0,.7,.7,.07,white,0,PI/4)
 island.box(0,2.74,.05,.55,.55,.04,'#f5bd26',0,PI/4)
 island.cyl(-2,3.7,0,.18,8,'#7a7d7b')
 island.rod(-2,7.64,0,-2,8.22,2.37,.1,'#7a7d7b')
 island.box(-2,8.18,2.46,.41,.15,.88,'#eee6cc',0,0,1)
}
