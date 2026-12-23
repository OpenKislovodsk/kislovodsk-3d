// Street fronts follow the existing footprint edges, facing local +Z.
export function fortEdge(art,height,r,p,b){
 const iron='#303638',stone='#ccbba2'
 const at=(x,z,a)=>art.place(x,height(x,z),z,a)
 art.level('land',500)
 function fence(x,z,X,Z,wood=false){
  const d=Math.hypot(X-x,Z-z),n=Math.ceil(d/2.6),w=d/n
  for(let i=0;i<n;i++){
   const t=(i+.5)/n,f=at(x+t*(X-x),z+t*(Z-z),Math.atan2(Z-z,X-x))
   f.box(0,0,0,w,1,.34,stone)
   f.box(-w/2,1,0,.32,2.5,.35,wood?'#62402e':stone)
   if(wood)f.box(0,1.15,0,w,1.65,.14,'#88543a')
   else{
    f.box(-w/2,2.26,0,.42,.11,.44,'#ede1cc')
    for(const y of [.65,1.86])f.box(0,y,0,w,.07,.08,iron)
    for(let j=1;j<10;j++)f.box(w*(j/10-.5),1.23,0,.04,1.57,.04,iron)
   }
  }
 }
 fence(-217,583,-241,601)
 fence(-250,643,-270,674)
 fence(-553,555,-533,563,true)
 function face(id,x,z,X,Z,color,bars=false){
  const w=Math.hypot(X-x,Z-z),h=Math.min(6.6,b[id][1]),n=Math.floor(w/3)
  const f=at((x+X)/2,(z+Z)/2,Math.atan2(Z-z,X-x))
  f.box(0,h/2-.25,0,w,h+.5,.35,color)
  f.box(0,h,0,w,.25,.58,stone)
  for(let i=0;i<n;i++){
   const u=w*((i+.5)/n-.5)
   for(const y of [1.7,4.7]){
    if(y+.8>h||bars&&y>2)continue
    if(id===3597&&i===0&&y<2){
     const g=f.frame(u,0,.24)
     g.box(0,1.44,0,3.01,3.25,.14,'#47342b')
     for(const s of [-1,1]){
      g.box(s*.72,1.34,.096,1.4,2.93,.1,'#5e4033')
      for(const h of [.73,2.12])g.box(s*.72,h,.17,1.18,1.19,.08,'#68483a')
      g.box(s*1.54,1.41,.035,.19,3.37,.29,'#d2aa70')
     }
     g.box(0,3.09,.1,3.32,.18,.37,'#f3e2c3')
     continue
    }
    f.box(u,y,.2,1.5,1.7,.12,'#faf3da')
    f.box(u,y,.28,1.33,1.51,.06,'#48606b')
    if(bars)for(let j=-2;j<=2;j++)f.box(u+j*.25,y,.35,.05,1.58,.05,iron)
    else f.box(u,y,.32,.07,1.55,.04,stone)
   }
  }
 }
 face(1718,-246,607,-211,579,stone,true)
 face(1725,-273,639,-266,628,'#e7ce92')
 face(3597,-470,530,-460,518,'#ebcb85')
 face(15475,-532,562,-507,576,'#e6ad86')
 face(3595,-456,548,-464,560,stone)
 const shop=at(-454.75,558,.64)
 shop.part('mansard',0,8,0,14,3.3,15,'#675854')
 for(const x of [-4,4])shop.box(x,9,1,.8,3,.84,'#926b54')
 for(const x of [-1,1]){
  shop.box(x,.63,10,1.55,1.25,1,'#357651')
  shop.box(x,1.3,10,1.63,.13,1.12,'#235840')
 }
 for(const [x,z,a,blue] of [[-438,517,-.94,true],[-442,522,-.94,true],[-212,600,-.65,false],[-217,604,-.65,false]]){
  const f=at(x,z,a)
  f.box(0,1.3,0,5.8,3.4,3,blue?'#80bad1':stone)
  f.box(0,3,0,6,.25,3.7,blue?'#37648a':'#955e44')
  f.box(0,1.58,-1.53,5,1.86,.1,'#405869')
  for(const u of [-1,1])f.box(u,1.58,-1.61,.09,2,.08,'#fdf1de')
  if(blue)f.box(0,.02,-2,6,.88,.35,stone)
 }
 art.level('land')
}
