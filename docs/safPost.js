// Въезд с Вокзальной. Габариты поста по контуру 3461, отделка приблизительная.
export function safPost(art,height,r,p,b){
 const a=b[3461][5],x=(a[0]+a[4])/2,z=(a[1]+a[5])/2
 const {PI,cos,sin}=Math
 const stone='#bdb6a4',cap='#d8d0bc',frame='#384340',glass='#57717c',green='#246850'
 art.level('land',470)
 const f=art.place(x,height(x,z),z)
 f.box(0,1.23,0,7,3.67,6,stone)
 f.box(0,.1,0,7.08,.7,6.08,'#77736a')
 f.box(0,2.98,0,7.26,.18,6.25,cap)
 f.box(0,3.1,0,8.7,.14,7.45,frame)
 f.part('pyr',0,3.72,0,8.76,1.19,7.52,green)
 for(const i of [-1,1])for(const j of [-1,1]){
  f.rod(0,4.33,0,i*4.38,3.14,j*3.76,.075,'#388261')
  f.box(i*3.41,1.66,j*2.91,.27,2.52,.27,cap)
 }
 function window(g,u,w,door=false){
  const h=door?2.22:1.52,y=door?1.42:1.77
  g.box(u,y,.043,w,h,.11,frame)
  g.box(u,1.77,.107,w-.13,1.39,.025,glass)
  g.box(u,2.09,.129,w,.054,.03,frame)
  if(door)g.box(u+.38,1,.132,.044,.25,.046,cap)
  else{
   g.box(u,1.77,.127,.065,1.5,.03,frame)
   g.box(u,1,.08,w+.17,.095,.31,cap)
  }
 }
 const south=f.frame(0,0,3),west=f.frame(-3.5,0,0,PI/2)
 window(south,-1.76,2.33)
 window(south,1.36,2.31)
 window(west,-1.43,1.83)
 window(west,1.22,1.09,true)
 f.box(-3.74,.16,1.22,.56,.46,1.33,'#87847e')
 for(let i=0;i<7;i++)south.box(0,.62+i*.35,.004,6.75,.015,.013,'#979583')
 for(const u of [-2.83,2.83])south.box(u,2.79,.23,.31,.13,.33,'#fff4c7',0,0,1)
 const at=(u,v)=>art.place(u,height(u,v),v)
 const gate=at(-196.58,-347.6)
 gate.box(0,.48,0,.43,1.13,.38,'#d33d29')
 gate.box(0,1.03,0,.46,.13,.41,frame)
 gate.cyl(0,1.18,0,.124,.18,'#ffae28')
 const angle=PI*.435
 for(let i=0;i<12;i++){
  const t=.34*(i+.5)
  gate.box(-t*cos(angle),.89+t*sin(angle),.228,.345,.106,.076,i%3===2?'#bf3328':'#fff8ea',0,-angle)
 }
 for(const [u,v,n] of [[-201.78,-345,6],[-196.58,-345,1]]){
  const rail=at(u,v)
  for(let i=0;i<=n;i++)rail.cyl(0,.37,-i*1.8,.069,1.06,frame)
  for(const y of [.21,.83])rail.box(0,y,-n*.9,.051,.051,n*1.8,frame)
  for(let i=1;i<n*9;i++)if(i%9)rail.box(0,.52,-i*.2,.027,.63,.027,frame)
 }
 art.level('trees',560)
 for(const [u,v,h] of [[-207,-351,11],[-205,-361,12],[-193,-362,10],[-187,-371,12],[-205,-375,13],[-194,-378,11]]){
  const g=at(u,v)
  g.cyl(0,h*.24,0,.4,h*.53,'#635144')
  g.part('stone',0,h*.76,0,6.79,h*.56,6.82,'#55763e')
  for(const s of [-1,1]){
   g.rod(0,h*.32,0,s*1.94,h*.64,.78*s,.21,'#615044')
   g.part('hedge',s*1.84,h*.62,s*.89,5.33,h*.41,5.72,s===1?'#638342':'#446631')
  }
 }
 art.level('land',420)
}
