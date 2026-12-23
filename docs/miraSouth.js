// Approximate verge and forecourt details along Mira, from the memorial to Parkovy.
const {PI,cos,sin,hypot,atan2}=Math
const iron='#312e2d',brick='#dfbf8f',silver='#ced3d5'
function lantern(p){
 p.cyl(0,1.69,0,.12,3.58,iron)
 p.cyl(0,.32,0,.32,.72,iron)
 for(const k of [-1,0,1]){
  const y=k?3:3.68
  if(k)p.rod(0,2.29,0,k*.58,y,0,.077,iron)
  p.part('cup',k*.58,y+.19,0,.38,.46,.38,'#ffe9bf',0,0,1)
  p.part('spire',k*.58,y+.54,0,.49,.26,.49,iron)
 }
}
function tree(p,birch){
 const bark=birch?'#eee5d2':'#493c31'
 p.cyl(0,2.6,0,birch?.26:.51,5.7,bark)
 if(birch)for(let i=1;i<10;i++)p.box(.09*sin(i),i*.51,.11,.17,.067,.06,iron)
 for(let i=0;i<4;i++){
  const x=cos(i*2.1)*(birch?1:2),z=sin(i*2.1)*2
  p.rod(0,3+i*.52,0,x,6+i,z,.19,bark)
  p.part('hedge',x,6.9+i,z,birch?4:7,7,birch?4:6.8,['#4d7638','#466337','#6d8a44','#608043'][i])
 }
}
export function miraSouth(art,height,roads){
 const at=(x,z,a=0)=>art.place(x,height(x,z),z,a)
 art.level('land',800)
 for(const [x,z] of [[-390,583],[-371,601],[-364,614],[-353,624],[-340,633],[-323,646],
  [-409,607],[-400,612],[-394,624],[-386,634],[-376,642],[-367,651],[-360,658],
  [-333,674],[-321,682],[-314,693],[-306,705],[-296,722],[-270,722],[-260,740],[-165,745],[-116,730],[-118,744],[-117,757]])tree(at(x,z),false)
 for(const x of [-182,-176,-169,-162,-156]){
  tree(at(x,770.8+(x+182)*.08),true)
  at(x,774+(x+182)*.08).part('hedge',0,.69,0,3.4,1.68,1.58,'#476134')
 }
 art.level('land',480)
 function rail(x,z,X,Z,stone=true){
  const a=atan2(Z-z,X-x),n=Math.ceil(hypot(Z-z,X-x)/3.6),w=hypot(Z-z,X-x)/n
  for(let i=0;i<n;i++){
   const t=(i+.5)/n,p=at(x+t*(X-x),z+t*(Z-z),a)
   p.box(0,.08,0,w+.04,.6,.39,'#9e8466')
   if(stone){
    p.box(-w/2,1.16,0,.51,2.64,.51,brick)
    p.part('pyr',-w/2,2.59,0,.68,.25,.68,'#928067')
   }
   for(const y of [.5,1.84])p.box(0,y,0,w+.05,.074,.084,iron)
   for(let j=0;j<12;j++)p.box(w*(j/12-.5),1.2,0,.048,1.67,.048,iron)
   for(const s of [-1,1]){
    p.rod(0,.53,0,s*.62,1.15,0,.058,iron)
    p.rod(0,1.8,0,s*.62,1.15,0,.058,iron)
   }
  }
 }
 rail(-387,579,-382,591,false)
 rail(-377,598,-369,610,false)
 rail(-369,610,-348,631,false)
 rail(-278,687,-279,704)
 rail(-279,710,-272,725)
 rail(-272,725,-253,747)
 rail(-253,747,-164,753)
 rail(-157,753,-151,753)
 const gate=at(-279,707,PI/2)
 for(const s of [-1,1]){
  gate.box(3*s,1.48,0,.91,3.46,.91,brick)
  gate.box(3*s,3.15,0,1.1,.22,1.1,'#b89962')
 }
 for(let i=0;i<21;i++){
  const t=PI*(i+.5)/21
  gate.box(3*cos(t),3.18+3*sin(t),0,.79,.51,.91,i%2?brick:'#e8cd96',0,t)
 }
 for(const s of [-1,1]){
  for(const d of [6,13,20]){
   const p=at(-345+s*d*.83,672+s*d*.56,.59)
   for(const u of [-.87,.87])p.box(u,.22,0,.11,.56,.57,iron)
   for(let i=0;i<4;i++)p.box(0,.48,-.22+.15*i,2.21,.09,.129,'#845135')
   for(const u of [-.87,.87])p.box(u,.74,.24,.083,.62,.08,iron)
   p.box(0,.86,.23,2.21,.27,.1,'#805439')
   lantern(p.frame(1.8,0,0))
   p.part('cup',-1.82,.29,0,.91,.68,.91,'#ae9a81')
   for(let i=0;i<8;i++)p.part('hedge',-1.82+.29*cos(i),.68,.29*sin(i),.28,.24,.28,i%2?'#efdd9d':'#bd4135')
  }
 }
 const rocket=at(-239,770,PI+.08)
 rocket.cyl(0,1.02,0,.29,2.08,iron)
 rocket.cyl(0,2.82,0,.92,1.73,silver)
 rocket.part('spire',0,4.09,0,.96,.89,.96,silver)
 rocket.sign(0,3.34,.48,.89,.31,'СССР','#98342b',silver)
 for(let j=0;j<4;j++)rocket.frame(0,0,0,j*PI/2).box(.52,2.21,0,.4,.78,.07,silver,0,-.45)
 for(let z=721;z<756;z+=3){
  const p=at(-124,z)
  p.box(0,.79,0,.54,2.52,3.01,'#a68865')
  p.box(0,2.08,0,.72,.18,3.03,'#65584a')
 }
 art.level('land',800)
}
