// Восточная ограда за ручьём. Длина секций, ширина ворот и островка
// ориентировочные. Секции и опоры опираются на местный рельеф.
export function forestWall(art,height,r,p,b,trees){
 const {atan2,hypot,cos,sin,PI}=Math
 const at=(x,z,a=0)=>art.place(x,height(x,z),z,a)
 const white='#f6f1e1',cream='#e7dfc8',base='#bcb49f',brown='#50352c'
 art.level('land',620)
 function pier(x,z,gate=false){
  const q=at(x,z),H=gate?3.06:2.51,W=gate?.54:.34
  q.box(0,H/2-.21,0,W,H+.42,W,white)
  q.box(0,H,0,W+.12,.09,W+.12,base)
  q.box(0,H+.07,0,W+.075,.066,W+.075,white)
 }
 function stretch(x,z,X,Z,n){
  const dx=(X-x)/n,dz=(Z-z)/n,L=hypot(dx,dz)
  for(let j=0;j<n;j++){
   const u=x+dx*j,v=z+dz*j
   if(j)pier(u,v)
   const q=at(u+dx/2,v+dz/2,atan2(dz,dx))
   q.box(0,.97,0,L,2.88,.19,cream)
   q.box(0,.03,0,L,.54,.234,base)
   q.box(0,2.4,0,L,.12,.26,white)
   for(let k=0;k<3;k++){
    q.box(0,.31+k*.676,.103,L-.24,.026,.027,base)
    q.box(0,.35+k*.676,.105,L-.24,.034,.028,white)
   }
  }
 }
 pier(2636,2328)
 stretch(2636,2328,2638,2336,3)
 pier(2638,2336,true)
 pier(2638,2342,true)
 stretch(2638,2342,2638,2364,7)
 pier(2638,2364)
 stretch(2638,2364,2632,2390,9)
 pier(2632,2390)
 const gate=at(2638,2339,PI/2)
 for(const s of [-1,1]){
  gate.box(1.39*s,1.33,0,2.74,3.08,.16,brown)
  gate.box(.061*s,1.49,.108,.079,2.85,.066,'#291f1c')
  for(let i=0;i<14;i++)gate.box((.15+i*.191)*s,1.41,.094,.033,2.74,.043,'#694b38')
  for(const y of [.22,2.76])gate.box(1.39*s,y,.113,2.69,.096,.046,'#382a27')
  for(const y of [.55,2.48])gate.cyl(s*2.68,y,.17,.102,.25,'#393333')
 }
 // The grass island leaves a clear approach opposite the two leaves.
 for(let i=0;i<8;i++){
  const q=at(2632.65+i*.35,2332.43+i*.19,.496),w=1.46-.11*Math.abs(i-3.5)
  q.box(0,-.058,0,.422,.337,w,'#b1a795')
  q.box(0,.089,0,i===0||i===7?.207:.424,.103,w-.21,'#75854a')
 }
 art.level('trees',730)
 let seed=1251
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223)>>>0)/4294967296
 function tree(x,z,birch){
  const q=at(x,z,random()*PI*2),H=birch?9+3*random():5.4+2.7*random()
  const bark=birch?'#dcd8c9':'#796048'
  q.cyl(0,H*.35,0,.23,H*.78,bark)
  if(birch)for(let j=0;j<6;j++)q.cyl(0,.44+j*.82+random()*.34,0,.242,.086,'#5d594e')
  for(const s of [-1,1]){
   q.rod(0,H*.32,0,s*.87,H*.64,s*.39,.119,bark)
   q.part('hedge',s*.87,H*.72,s*.38,2.61,H*.48,2.97,s>0?'#597c37':'#617e41')
  }
  q.part('stone',0,H*.93,0,2.65,H*.45,2.82,'#73934e')
 }
 for(let j=0;j<16;j++){
  const z=2328+j*4.06
  tree(2641+random()*2-Math.max(0,z-2364)*.22,z,j%5!==3)
 }
 const [,,a]=r[1097],angle=atan2(a[9]-a[7],a[8]-a[6])
 for(let i=0;i<34;i++){
  const u=-2+i*1.68,d=5.2+random()*1.6
  const x=a[6]+u*cos(angle)-d*sin(angle),z=a[7]+u*sin(angle)+d*cos(angle)
  const q=at(x,z,angle)
  q.part('hedge',0,.69,0,2.81,1.97,2.43,i%2?'#62753e':'#516333')
  q.part('stone',.34,1.11,0,2.53,1.42+random(),2.18,i%2?'#738748':'#687d44')
  if(i%4===1)tree(x,z+.53,false)
 }
 art.level('land')
}
