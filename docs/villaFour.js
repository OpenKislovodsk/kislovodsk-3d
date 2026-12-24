// Урицкого, 1 к4. Южный фасад со стороны тупика Ходжаева.
// Профиль лепнины, размеры балкона и высоты по виду с улицы приближённые.
const {sin,cos,atan2,hypot,PI}=Math
const plaster='#f3f1e9',ivory='#fffdf6',stone='#c9c4b9',patina='#627671',glass='#536670'
export function villaFour(art,height,r,p,b){
 const [,h,,,,a]=b[2775]
 // Та же базовая отметка, что у корпуса в scene.js, без повторной конечной вершины.
 let base=0
 for(let i=0;i<a.length-2;i+=2)base+=height(a[i],a[i+1])
 base/=a.length/2-1
 art.level('public',890)
 function pane({box,part,rod},x,w,upper){
  const y=upper?5.38:2.05,H=upper?2.89:2.58
  const cap=y+H
  box(x,y+H/2,.062,w+.17,H+.19,.17,ivory)
  box(x,y+H/2,.16,w,H,.055,glass,0,0,1)
  box(x,y-.085,.11,w+.31,.125,.31,ivory)
  for(const dx of [-.18,.18])box(x+dx*w,y+H/2,.205,.055,H,.05,ivory)
  box(x,cap-.72,.209,w,.07,.066,ivory)
  box(x,cap-.37,.201,w,.035,.045,ivory)
  if(!upper)return
  for(const dx of [-.34,0,.34])box(x+dx*w,cap-.36,.2,.041,.72,.04,ivory)
  part('cyl',x,cap,.095,w,.09,.65,glass,0,0,1,PI/2)
  box(x,cap,.198,w,.07,.052,ivory)
  for(let i=0;i<6;i++){
   const arc=t=>[x+w*.5*cos(t*PI/6),cap+.33*sin(t*PI/6),.2]
   rod(...arc(i),...arc(i+1),.073,ivory)
   if(i%2)rod(x,cap,.2,...arc(i),.039,ivory)
  }
 }
 // Линии стен разбиты по граням исторического эркера.
 const windows=[2,3,0,1,1,0,1,0,2,0]
 for(const [j,n] of [...windows.entries(),[20,1],[21,2]]){
  const [x,z,u,v]=a.slice(j*2,j*2+4),len=hypot(x-u,z-v)
  const face=art.place((x+u)/2,base,(z+v)/2,atan2(z-v,x-u))
  const {box}=face
  box(0,.47,0,len+.045,3.18,.16,stone)
  for(const [y,H,d,col] of [[1.99,.16,.36,plaster],[4.98,.14,.28,stone],[5.09,.11,.41,ivory],[h-.41,.13,.27,ivory],[h-.12,.24,.5,plaster],[h+.025,.074,.56,patina]]){
   box(0,y,0,len+d*.29,H,d,col)
  }
  for(let i=0;i<n;i++){
   const x=(i-(n-1)/2)*len/n,w=Math.min(1.68,len/n-.66)
   pane(face,x,w,false)
   pane(face,x,w,true)
  }
  if(j===1){
   const {part,rod}=face
   for(const s of [-1,1]){
    const x=s*(len/2-.16)
    box(x,5.63,.115,.46,8.01,.37,ivory)
    box(x,9.44,.11,.65,.19,.61,ivory)
    box(x,9.93,.11,.49,.86,.46,plaster)
    box(x,10.34,.11,.63,.15,.6,ivory)
    part('orb',x,10.55,.11,.32,.34,.32,ivory)
    for(const [y,d,c] of [[8.58,.41,stone],[8.58,.30,ivory],[8.58,.13,stone]]){
     part('cyl',x,y,.36-d*.1,d,.08,d,c,0,0,0,PI/2)
    }
    for(const dx of [-.09,.09])box(x+dx,6.68,.309,.033,2.19,.043,stone)
   }
   // Лучковый аттик с парными завитками и розеткой.
   box(0,h+.19,0,6.94,.43,.35,plaster)
   box(0,h+.4,0,6.95,.098,.49,ivory)
   part('cyl',0,h+.36,-.04,5.15,.23,1.96,patina,0,0,0,PI/2)
   box(0,h-.35,.085,5.19,.56,.031,plaster)
   for(let i=-10;i<=10;i++)box(.298*i,h-.31,.16,.153,.22,.155,ivory)
   const arch=i=>[2.58*cos(i*PI/18),h+.36+sin(i*PI/18),.133]
   for(let i=0;i<18;i++)rod(...arch(i),...arch(i+1),.15,ivory)
   for(const s of [-1,1]){
    const scroll=i=>{
     const t=i*PI/7,R=.39-i*.015
     return [s*(1.1+R*cos(t)),h+.84+R*sin(t)*.69,.11]
    }
    for(let i=0;i<16;i++)rod(...scroll(i),...scroll(i+1),.076,ivory)
    rod(s*.21,h+.82,.11,...scroll(7),.095,plaster)
    part('orb',s*1.75,h+.68,.125,.43,.17,.17,ivory,0,s*.3)
   }
   for(let i=0;i<8;i++){
    const t=i*PI/4
    part('orb',.215*cos(t),h+.87+.215*sin(t),.124,.295,.125,.14,ivory,0,t)
   }
   part('orb',0,h+.87,.192,.21,.21,.15,stone)
  }
 }
 // Ограждение и колонны идут по дуге, консоли заходят в стены.
 const bay=art.place(98.4,base,-545.5)
 const {cyl,box,rod,part}=bay
 const N=20,t=i=>-1.41+2.09*i/N
 const point=(i,y,R)=>[R*sin(t(i)),y,R*cos(t(i))]
 for(let i=0;i<N;i++){
  const angle=t(i+.5)
  box(...point(i+.5,5.06,3.83),.535,.29,2.32,plaster,-angle)
  for(const [y,d,w] of [[4.93,4.98,.12],[5.21,4.98,.11],[5.3,4.86,.069],[6.02,4.86,.095]]){
   rod(...point(i,y,d),...point(i+1,y,d),w,ivory)
  }
  const a=point(i,5.66,4.86),b=point(i+1,5.66,4.86)
  for(const y of [5.32,6]){
   const apex=point(i+.5,y,4.86)
   rod(...a,...apex,.046,ivory)
   rod(...b,...apex,.046,ivory)
  }
  part('orb',...a,.112,.135,.112,ivory)
 }
 for(let i=0;i<=N;i+=5){
  const [x,,z]=point(i,0,4.53)
  const low=height(x+98.4,z-545.5)-base-.64
  cyl(x,(low+4.91)/2,z,.34,4.91-low,plaster)
  cyl(x,4.74,z,.46,.18,ivory)
  part('cup',x,4.55,z,.47,.31,.47,ivory)
  box(x,(low+2)/2,z,.54,2-low,.54,stone,-t(i))
  cyl(x,2.03,z,.58,.19,plaster)
  cyl(x,2.17,z,.44,.11,ivory)
  cyl(...point(i,5.65,4.86),.082,.76,ivory)
 }
 for(const i of [0,N]){
  const [x,,z]=point(i,0,3.29)
  for(const y of [5.3,5.64,6.02])rod(...point(i,y,4.86),x,y,z,.08,ivory)
 }
}
