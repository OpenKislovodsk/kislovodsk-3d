// Chernyshevskogo. Estimated finishes and dimensions on the existing footprints.
export function cherEdge(art,height,r,p,b){
 const {atan2,hypot,sin,cos,PI}=Math
 const white='#f6f1df',steel='#53565a',blue='#327bb2',glass='#425962',stone='#92765e'
 function at(z,d){
  const a=r[z<271?294:2962][2]
  let i=0
  while(i+4<a.length&&a[i+3]<z)i+=2
  const dx=a[i+2]-a[i],dz=a[i+3]-a[i+1],t=atan2(dz,dx)
  const x=a[i]+dx*(z-a[i+1])/dz-d*sin(t),v=z+d*cos(t)
  return art.place(x,height(x,v),v,t+(d>0?PI:0))
 }
 art.level('land',480)
 // The footway passes in front of the shelter.
 const s=at(213,-8.25)
 s.box(0,-.26,0,5.25,.76,2.12,'#aea699')
 s.box(0,2.64,0,5.44,.17,2.32,blue)
 s.box(0,2.53,1.12,5.44,.16,.08,'#71bce7')
 s.box(0,1.43,-.91,5,1.93,.08,'#80adbd')
 for(const u of [-2.45,0,2.45])s.box(u,1.32,-.83,.1,2.62,.12,blue)
 for(const u of [-2.45,2.45]){
  s.box(u,1.32,.81,.1,2.62,.12,blue)
  s.box(u,1.5,0,.08,1.77,1.64,'#91b4bf')
  s.box(u*.61,.35,-.36,.12,.49,.42,steel)
 }
 for(let j=0;j<4;j++)s.box(0,.62,-.57+j*.14,3.8,.083,.124,'#965931')
 s.box(1.83,1.67,-.84,.72,.93,.06,white)
 // Retaining walls follow the grade. Breaks leave the entrances open.
 function fence(z,d,count,type){
  for(let i=0;i<count;i++){
   const f=at(z+i*2.4,d)
   f.box(0,-.1,0,2.53,1.39,.38,stone)
   f.box(0,.62,0,2.55,.12,.45,'#c8b89e')
   if(type==='stone'){
    f.box(0,.97,0,2.53,.77,.38,stone)
    for(let j=0;j<4;j++)for(let k=0;k<3;k++)
     f.box(-.8+.79*k+(j%2?-.08:.08),.18+j*.33,.18,.74,.3,.09,['#ac8b6a','#795e49','#99806e'][(j+k+i)%3])
    f.box(0,1.42,0,2.54,.15,.49,'#b5a38e')
   }else{
    const brick=type==='brick',c=brick?'#b8674a':type==='gate'?'#933d32':'#959693'
    f.box(0,1.35,0,2.52,1.4,.14,c)
    if(brick){
     f.box(-1.2,1.41,0,.37,1.66,.4,c)
     f.box(-1.2,2.28,0,.45,.1,.48,white)
     for(let j=1;j<7;j++)f.box(0,.65+j*.2,.07,2.5,.018,.02,'#d89778')
    }else for(let j=-6;j<=6;j++)f.box(j*.19,1.35,.083,.05,1.38,.047,c)
    f.box(0,2.07,0,2.55,.06,.2,steel)
   }
  }
 }
 fence(211,-9.6,5,'stone')
 fence(290,7.9,8,'stone')
 fence(301,-6.6,3,'stone')
 fence(344,-6.4,6,'brick')
 fence(372,-6.5,7,'brick')
 fence(427,7.7,10,'sheet')
 fence(457,7.7,5,'sheet')
 fence(481,7.7,5,'sheet')
 fence(470,-6.6,2,'gate')
 function face(id,i,j,color,shop=false){
  const a=b[id][5],dx=a[j]-a[i],dz=a[j+1]-a[i+1],w=hypot(dx,dz)
  const x=a[i]+dx/2,z=a[i+1]+dz/2,h=b[id][1]
  const f=art.place(x,height(x,z),z,atan2(dz,dx))
  f.box(0,h/2-.54,.04,w,h+.9,.23,color)
  f.box(0,h-.11,.16,w,.2,.35,white)
  f.box(0,-.15,.15,w,1.22,.24,stone)
  const n=Math.floor(w/2.6)
  for(let k=0;k<n;k++)for(let y=1.68;y<h;y+=3.12){
   const u=(k+.5)*w/n-w/2,door=shop&&y<3&&k===2
   const v=door?1.22:y,l=door?2.4:1.52
   f.box(u,v,.19,1.61,l+.16,.16,white)
   f.box(u,v,.28,1.44,l,.05,glass)
   f.box(u,v,.32,.065,l,.06,white)
   f.box(u,v+.4,.32,1.46,.05,.06,white)
   if(!door)f.box(u,v-.87,.25,1.79,.09,.43,white)
  }
  if(shop){
   f.box(0,3,.99,w-.52,.17,1.9,'#39795a')
   f.box(0,2.86,1.9,w-.52,.29,.11,'#24553d')
   for(const u of [-5,0,5])f.rod(u,2.29,.21,u,2.94,1.76,.065,steel)
  }
 }
 face(8030,2,0,'#acaaa5')
 face(16424,0,6,white)
 face(8029,10,8,white)
 face(7720,4,2,'#aba9a2',true)
 face(7724,0,6,'#e6ae87')
 face(12056,0,6,'#eabb9b')
 face(12346,0,6,'#eac77a')
 face(7744,0,6,'#e7c26a')
 art.level('land')
}
