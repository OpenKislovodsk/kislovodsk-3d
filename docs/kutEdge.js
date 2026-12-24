// Кутузова. Размеры фасадов и ограждений оценены по панорамам.
export function kutEdge(art,height,r,p,b){
 const a=r[374][2],steel='#62696c',black='#303337',cream='#f0dfbd',glass='#455965'
 function at(z,d){
  let i=0
  while(a[i+3]>z)i+=2
  const k=(a[i+2]-a[i])/(a[i+3]-a[i+1]),x=a[i]+k*(z-a[i+1])+d
  return art.place(x,height(x,z),z,Math.atan2(-1,-k)+(d>0?Math.PI:0))
 }
 art.level('land',450)
 // Надстройка и витрины на контуре 50Г.
 const [x,z]=b[3415][5],f=art.place(x+7,height(x+7,z+4),z+4,-Math.PI/2)
 f.box(0,3,-3.46,8.18,8,7.34,cream)
 f.box(0,7.07,-3.46,8.55,.25,7.7,'#72544a')
 f.box(0,3.85,.24,8.3,.18,.32,'#ba9979')
 for(const u of [-2.65,0,2.65]){
  f.box(u,5.42,.24,1.72,1.9,.13,'#fff9eb')
  f.box(u,5.42,.32,1.51,1.69,.06,glass)
  f.box(u,5.42,.36,.08,1.7,.045,cream)
  f.box(u,1.41,.26,2.35,2.4,.16,glass)
  f.box(u,1.41,.36,.08,2.4,.07,cream)
 }
 f.box(0,.02,.68,3,.42,1.2,'#a99b89')
 f.sign(0,3.18,.42,6,1,'АПТЕКА','#cc2329','#fffdf2')
 for(const w of [.35,1.04])f.box(3.59,3.18,.41,w,1.39-w,.18,'#16aa56')
 const s=at(-149,-6.4)
 s.box(0,-.2,0,5.2,.68,2,'#a29b90')
 s.box(0,2.62,0,5.4,.16,2.25,steel)
 s.box(0,1.43,-.86,5,2,.08,'#88a5ac')
 for(const u of [-2.48,0,2.48])s.box(u,1.3,-.78,.11,2.6,.12,black)
 for(const u of [-2.48,2.48]){
  s.box(u,1.3,.83,.1,2.6,.1,steel)
  s.box(u*.7,.35,-.33,.12,.51,.39,black)
 }
 s.box(0,.61,-.33,4,.11,.46,'#956342')
 // Рольставни перед домом 101А.
 const g=at(-320,6.65)
 g.box(0,-.13,0,11,1.55,.55,'#998571')
 g.box(0,3.36,.37,11.5,.22,2.25,'#644431')
 for(const u of [-5.4,-1.8,1.8,5.4])g.box(u,1.93,0,.16,2.77,.22,steel)
 for(const u of [-3.6,0,3.6]){
  g.box(u,1.94,0,3.46,2.64,.12,'#79503c')
  for(let j=0;j<14;j++)g.box(u,.74+j*.18,.07,3.44,.028,.035,'#54392f')
 }
 function fence(start,end,d,type){
  for(let z=start;z>end;z-=2.4){
   const q=at(z,d),h=type==='X'?1:type==='high'?2.55:1.92
   q.box(-1.23,h/2-.15,0,.1,h+.4,.11,steel)
   for(const y of [.23,h])q.box(0,y,0,2.61,.067,.08,steel)
   if(type==='X'){
    for(const u of [-1.21,1.21])q.rod(u,.24,0,-u,.98,0,.047,steel)
   }else if(type==='sheet'){
    const c=z>-224?'#793c40':'#999da0'
    q.box(0,.86,0,2.46,2.08,.08,c)
    for(let j=-5;j<=5;j++)q.box(j*.22,.94,.05,.07,1.87,.06,c)
   }else{
    q.box(0,-.1,0,2.59,.66,.27,'#94897b')
    for(let j=-5;j<=5;j++)q.box(j*.22,h/2+.17,0,.045,h-.1,.05,type==='high'?steel:black)
   }
  }
 }
 fence(-191,-260,-7,'bars')
 fence(-191,-260,7,'sheet')
 for(const d of [-3.35,3.35])fence(-401,-465,d,'X')
 fence(-401,-465,-7,'high')
}
