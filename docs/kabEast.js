// Кабардинская к Подгорной. Геометрия по контурам домов, высоты
// отделки и расстояния между воротами оценены по уличным видам.
export function kabEast(art,height,r,p,b,trees){
 const {atan2,hypot,sin,cos,PI}=Math
 const cream='#f8edda',metal='#363438',glass='#50616a',stone='#b69d7c'
 const line=r[517][2]
 // Turn each elevation towards the street, so positive local Z is outside.
 function face(id,i,j,tone,count){
  const [,h,floors,,,a]=b[id],dx=a[j]-a[i],dz=a[j+1]-a[i+1],w=hypot(dx,dz)
  const levels=[]
  for(let k=0;k<a.length-2;k+=2)levels.push(height(a[k],a[k+1]))
  const base=levels.reduce((s,y)=>s+y,0)/levels.length
  const y=Math.max(h,Math.max(...levels)+1-base),bottom=Math.min(...levels)-base-.28
  const q=art.place(a[i]+dx/2,base,a[i+1]+dz/2,atan2(dz,dx))
  art.level('land',690)
  q.box(0,(y+bottom)/2,.074,w,y-bottom,.176,tone)
  q.box(0,(bottom+.62)/2,.12,w,.62-bottom,.193,'#87705d')
  q.box(0,y-.15,.144,w+.2,.236,.34,cream)
  if(id===6217){
   for(const s of [-1,1])for(let k=0;k<9;k++)
    q.box(s*(w/2-.216),.73+k*.316,.174,k%2?.46:.62,.298,.155,cream)
   q.box(0,.63,.154,w,.116,.242,cream)
  }
  art.level('land',365)
  for(let k=0;k<floors;k++)for(let m=0;m<count;m++){
   const u=((m+.5)/count-.5)*w,v=y*(k+.54)/floors
   q.box(u,v,.172,1.56,1.76,.133,cream)
   for(const s of [-1,1])q.box(u+s*.353,v,.251,.644,1.572,.053,glass)
   q.box(u,v+.386,.279,1.41,.056,.047,cream)
   q.box(u,v-.872,.252,1.76,.102,.268,cream)
   if(id===6217){
    q.box(u,v+.9,.244,1.78,.154,.252,cream)
    q.box(u,v+1.025,.251,.41,.218,.19,cream)
   }
   if(id===6332||id===16571&&!k){
    for(let j=-3;j<=3;j++)q.box(u+j*.207,v,.326,.034,1.63,.034,metal)
    for(const s of [-1,1])q.box(u,v+s*.59,.33,1.47,.046,.046,metal)
   }
  }
 }
 face(6332,2,0,'#a85b45',2)
 face(16571,2,0,'#a48370',5)
 face(6217,2,0,'#c4a06a',4)
 face(16589,6,4,'#e4d2a6',3)
 face(6348,4,2,'#cfc6ad',2)
 function at(x,d){
  const i=line.length-(x<-476?2:4)
  const a=atan2(line[i-1]-line[i+1],line[i-2]-line[i])
  const X=x-d*sin(a),Z=line[i+1]+(x-line[i])*Math.tan(a)+d*cos(a)
  return [X,Z,a]
 }
 function section(x1,x2,d,style){
  const [x,z,a]=at(x1,d),[u,v]=at(x2,d)
  const w=hypot(u-x,v-z),y=height(x,z),dy=height(u,v)-y
  const q=art.place(x,y,z,a),s=d<0?1:-1
  art.level('land',470)
  if(style==='gate'||style==='garage'){
   const garage=style==='garage',top=garage?2.84:2.56
   if(garage)q.box(w/2,.81,1.59,w,3.87,3.06,'#a39e94')
   const low=Math.min(0,dy)-.19
   for(const k of [0,w])q.box(k,(top+low)/2,0,.33,top-low,.43,garage?'#a39e94':stone)
   q.box(w/2,top-.22,0,w,.39,.26,garage?'#a39e94':metal)
   for(const k of [.25,.75]){
    q.box(w*k,(low+top-.3)/2,0,w*.5-.055,top-.3-low,.126,garage?metal:'#60392f')
    for(const m of [.23,2.04])q.box(w*k,m,.09*s,w*.5-.104,.079,.062,metal)
    q.box(w*(k<.5?.47:.53),1.14,.115*s,.061,.32,.076,'#a18b6a')
   }
   q.box(w/2,top-.055,garage?1.4:.29*s,w+.24,.169,garage?3.73:1.3,'#594f49',0,0,0,garage?0:s*.11)
   if(!garage)for(const k of [.16,w-.16])q.rod(k,top-.65,0,k,top-.17,s*.78,.074,metal)
   return
  }
  const n=Math.ceil(w/2.4),span=w/n
  for(let j=0;j<n;j++){
   const t=(j+.5)/n,h=dy*t,l=w*t
   if(style==='wall'){
    q.box(l,h+.58,0,span+.018,2.26,.36,stone)
    for(let m=0;m<5;m++)q.box(l,h+.2+.33*m,.184*s,span,.032,.055,'#8e7b62')
    q.box(l,h+1.73,0,span+.06,.127,.5,'#c9bda2')
   }else{
    const garden=style==='garden'
    q.box(l,h+.16,0,span+.02,.87,.244,'#998873')
    if(!garden)q.box(l,h+1.22,0,span,1.59,.09,'#959da1')
    for(let k=0;k<12;k++)q.box(l+span*((k+.5)/12-.5),h+1.22,.053*s,.051,1.59,.065,garden?'#435549':'#78838d')
    q.box(l,h+1.995,0,span+.02,.086,.133,metal)
   }
  }
 }
 // Keep the three existing frontages south of the street clear.
 for(const [from,to,kind] of [[-518,-513,'gate'],[-513,-500,'garden'],[-500,-492,'wall'],
  [-492,-487,'gate'],[-487,-476,'sheet'],[-476,-465,'wall'],[-453,-451.55,'sheet']])
  section(from,to,-5.33,kind)
 section(-497,-491.8,5.73,'garage')
 section(-491.8,-487,5.73,'garage')
 section(-487,-482.6,5.73,'gate')
 section(-482.6,-480.3,5.73,'wall')
 art.level('land')
}
