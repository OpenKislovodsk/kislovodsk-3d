// Шаумяна, южная часть. Положение оград и посадок оценено по видам 2025 г.
export function shaumSouth(art,height,roads){
 const axis=roads[289][2],iron='#403c39',timber='#724335',white='#f5f0e2',zinc='#9ea6ac'
 const at=(x,z,a=0)=>art.place(x,height(x,z),z,a)
 function bank(z,offset){
  let i=0
  while(axis[i+3]<z)i+=2
  const slope=(axis[i+2]-axis[i])/(axis[i+3]-axis[i+1])
  return at(axis[i]+slope*(z-axis[i+1])+offset,z,Math.atan2(1,slope))
 }
 art.level('land',540)
 function facade(x,z,u,v,col,levels=1,bars=false){
  const p=at((x+u)/2,(z+v)/2,Math.atan2(v-z,u-x)),w=Math.hypot(u-x,v-z),n=Math.floor(w/2.65)
  p.box(0,1.55*levels-.45,0,w,3.1*levels+.9,.22,col)
  p.box(0,.16,.11,w,.68,.19,'#98785b')
  p.box(0,3.1*levels,.11,w,.19,.44,zinc)
  for(let j=0;j<levels;j++){
   for(let i=0;i<n;i++){
    const a=((i+.5)/n-.5)*w,y=1.65+3.1*j
    p.box(a,y,.15,1.51,1.87,.17,white)
    p.box(a,y,.26,1.28,1.64,.08,'#4c5860')
    p.box(a,y,.32,.061,1.68,.05,white)
    p.box(a,y+.43,.32,1.32,.06,.05,white)
    p.box(a,y-.93,.23,1.65,.11,.37,white)
    p.box(a,y+.99,.18,1.8,.2,.27,col)
    if(bars)for(let k=-2;k<=2;k++)p.box(a+k*.26,y,.39,.03,1.67,.038,iron)
   }
  }
  p.cyl(w/2-.16,1.55*levels,.26,.105,3.1*levels,zinc)
  return p
 }
 const cottage=facade(-593.5,178,-594,188,white,1,true)
 for(let i=-20;i<=20;i++)cottage.box(i*.24,3.12+.5*(1-Math.abs(i)/21),.09,.228,1-Math.abs(i)/21,.19,timber)
 facade(-593,201,-593,210,'#cfba91',1,true)
 facade(-587,245,-587,255,'#c4a87f',1,true)
 facade(-587,278,-588,288,'#d5a151',1,true)
 facade(-602,220,-602,211,'#c2b998',2)
 const cream=facade(-599,238,-600,228,'#e5d9b6',2)
 for(let i=0;i<35;i++)cream.box(0,.51+i*.16,.135,10,.025,.032,'#bead8c')
 function gallery(p,w,deep){
  p.box(0,3.25,deep/2,w,.22,deep+.2,timber)
  p.box(0,4.94,deep,w,2.19,.1,'#566164')
  p.box(0,3.84,deep,w,1.09,.14,timber)
  p.box(0,6.1,deep/2,w+.19,.18,deep+.3,iron)
  for(let i=0;i<=Math.round(w/.55);i++){
   const x=w*(i/Math.round(w/.55)-.5)
   p.box(x,4.7,deep+.08,.081,2.79,.08,timber)
   p.box(x,3.78,deep+.1,.27,.53,.06,'#482d26')
  }
  for(const side of [-1,1]){
   p.box(side*w*.5,4.66,deep/2,.095,2.8,deep,timber)
   p.cyl(side*(w*.5-.2),1.51,deep-.17,.125,3.37,iron)
  }
  p.box(0,5.47,deep+.1,w,.091,.11,timber)
 }
 const yellow=facade(-598,290,-597,283,'#d9bc69',2)
 gallery(yellow,6,.86)
 yellow.sign(0,2.87,.23,1.03,.31,'Шаумяна 3',white,'#345481')
 const long=facade(-622,213,-622,187,'#ab957d',2)
 gallery(long,24.8,1.29)
 const garage=bank(294,-7.2)
 garage.box(0,2.57,0,5.3,5.9,5,'#aa583f')
 garage.box(0,1.05,-2.51,5.31,3.2,.13,'#bc895e')
 garage.box(0,1.17,-2.61,3.57,2.42,.15,timber)
 garage.box(0,4,-2.55,2,1.52,.16,white)
 garage.box(0,4,-2.65,1.8,1.32,.08,'#495768')
 garage.part('mansard',0,6.12,0,5.55,1.23,5.34,zinc)
 function wall(start,end,offset,h,col){
  for(let z=start;z<end;z++){
   const p=bank(z+.5,offset)
   p.box(0,h/2-.19,0,1.18,h+.39,.33,col)
   p.box(0,h,0,1.18,.11,.43,'#99876e')
   for(let i=1;i<4;i++)p.box(0,i*h/4,0,1.13,.024,.35,'#73624d')
  }
 }
 wall(103,146,-4.15,1.81,'#a58964')
 wall(304,345,4.91,.65,'#97846a')
 wall(325,339,-4.23,2.42,'#ab5d43')
 for(const [z,w,c] of [[181,6,zinc],[194,8,'#958473'],[225,6,zinc],[243,6,timber],[253,9,'#87574f'],[341,4,'#894838']]){
  const p=bank(z,-4.4)
  p.box(0,.97,0,w,2.38,.1,c)
  for(let j=0;j<=w*4;j++)p.box(j*.25-w/2,1,-.08,.042,2.14,.045,c)
  for(const s of [-1,0,1])p.box(s*w/2,1,0,.12,2.29,.16,iron)
 }
 const play=bank(139,12)
 for(const s of [-1,1]){
  for(const k of [-1,1])play.cyl(s*1.3,.96,k*.76,.085,2.35,'#3b78a8')
  for(let i=0;i<6;i++)play.rod(s*1.3,.31+i*.35,-.76,s*1.3,.31+i*.35,.76,.06,'#e8af46')
  play.rod(-1.3,2.09,s*.76,1.3,2.09,s*.76,.084,'#b84e3a')
 }
 for(let i=-3;i<=3;i++)play.rod(i*.34,2.09,-.76,i*.34,2.09,.76,.06,'#e8af46')
 let prev
 for(const z of [114,145,172,198,223,258,274,306]){
  const pole=bank(z,z===172?-3.9:3.55)
  pole.cyl(0,3.57,0,.16,7.65,'#786752')
  pole.box(0,7,0,.13,.14,1.3,iron)
  if(prev){
   const a=prev.world(0,0,0),b=pole.world(0,0,0)
   const run=art.place(...a)
   for(const dx of [-.45,0,.45]){
    const x=b[0]-a[0],y=b[1]-a[1],zSpan=b[2]-a[2]
    run.rod(dx,7,0,x/2+dx,6.5+y/2,zSpan/2,.028,iron)
    run.rod(x/2+dx,6.5+y/2,zSpan/2,x+dx,7+y,zSpan,.028,iron)
   }
  }
  prev=pole
 }
 art.level('trees',680)
 for(const [a,b,side] of [[128,151,-1],[120,162,1],[177,201,-1],[247,261,-1],[294,348,1],[327,343,-1]]){
  for(let z=a;z<b;z+=6){
   const p=bank(z,side*(5.62+1.36*Math.abs(Math.sin(z))))
   p.cyl(0,2.41,0,.31,5.4,'#635042')
   for(let i=-1;i<=1;i++){
    p.rod(0,2.53,0,i*1.88,4.87,i*.68,.16,'#65513d')
    p.part('hedge',i*1.88,5.7+Math.cos(z+i),i*.68,5,5.8,5.1,['#48672e','#5a8034','#456932'][i+1])
   }
   p.part('hedge',1.6,1,0,3.77,2.5,2.35,'#527631')
  }
 }
 const fir=bank(221,-5.5)
 for(let i=0;i<4;i++)fir.part('spire',0,1+i*.65,0,2.1-.34*i,2.3,2.1-.34*i,'#32573d')
 art.level('land')
}
