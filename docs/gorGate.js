// Володарского. Столбы, навес и профлист уже стоят в volBend.
// Рисунок решётки и цвет отделки приблизительные.
export function gorGate(art,height,r,p,b){
 const {PI,atan2,hypot,ceil}=Math
 const black='#292d2f',stone='#d1b994',cream='#ecd7b5',red='#b73522'
 const at=(x,z,a=0)=>art.place(x,height(x,z),z,a)
 art.level('land',340)
 function grille(f,w,y,h,n,arch){
  for(const t of [0,.11,h-.19,h])f.box(0,y+t,0,w,.05,.066,black)
  for(let j=0;j<=n;j++){
   const u=w*(j/n-.5),peak=arch?.36*(1-4*u*u/(w*w)):0
   f.box(u,y+h/2+peak/2,0,.042,h+peak+.15,.042,black)
   f.part('spire',u,y+h+peak+.15,0,.085,.19,.085,black)
   if(j<n&&j%2===0){
    for(const s of [-1,1]){
     f.rod(u,y+h*.55,0,u+w/(2*n),y+h*(.55+s*.15),0,.032,black)
     f.rod(u+w/n,y+h*.55,0,u+w/(2*n),y+h*(.55+s*.15),0,.032,black)
    }
   }
  }
 }
 for(const side of [-1,1]){
  const z=side<0?139:149.6
  const f=at(319,z)
  f.box(0,.18,0,1.34,.68,1.44,'#b79d76')
  f.box(0,.54,0,1.39,.11,1.48,cream)
  f.box(0,3.14,0,1.35,.11,1.47,stone)
  const leaf=f.frame(-2.05,0,-.76*side)
  grille(leaf,3.62,.49,2.04,18,true)
  for(const end of [-1,1])leaf.box(end*1.81,1.56,0,.097,2.34,.1,black)
  leaf.box(0,.41,0,3.67,.18,.105,black)
  const post=f.frame(.94,0,-.62*side)
  post.box(0,.46,0,.39,1.39,.38,red)
  post.box(0,1.17,0,.42,.12,.41,black)
  post.box(.205,.87,0,.034,.16,.17,'#282c2e')
  post.box(.227,.89,0,.018,.055,.114,'#89b96b')
  if(side===1){
   post.cyl(0,1.3,0,.12,.19,'#edae33')
   for(let k=0;k<10;k++)post.box(0,1.26+k*.47,-.27,.105,.474,.12,k%2?'#f3f1ed':red)
  }
 }
 for(const z of [138.52,150.21]){
  for(let j=z>145?2:0;j<3;j++){
   const f=at(311.7+j*2.55,z)
   f.box(0,.52,0,2.57,2.37,.43,stone)
   f.box(0,1.69,0,2.58,.108,.53,cream)
   for(let i=0;i<4;i++)f.box(0,.27+i*.38,0,2.57,.021,.444,'#a38d6b')
   f.box(-1.27,2.24,0,.115,1.32,.115,black)
   grille(f,2.55,1.81,.95,12,false)
  }
 }
 // Тёмные рамы с открытыми просветами между узкими полосками стекла.
 const shelter=at(322,150.1)
 for(let i=-2;i<=2;i++)shelter.box(i*.96,1.95,.89,.051,1.96,.066,black)
 for(const y of [1.02,1.9,2.85])shelter.box(0,y,.89,3.88,.06,.063,black)
 for(let i=0;i<21;i++)shelter.box(0,1.08+i*.084,.928,3.79,.032,.022,'#849997')
 for(const side of [-1,1]){
  shelter.box(side*1.94,1.93,0,.075,.067,1.92,black)
  shelter.box(side*1.94,1.05,0,.075,.067,1.92,black)
  shelter.box(side*1.45,.29,.4,.091,.71,.38,black)
  shelter.box(0,3.04,side*1.16,4.35,.21,.063,black)
 }
 for(let i=0;i<4;i++)shelter.box(0,.59,.16+i*.137,3.37,.09,.12,'#996744')
 // Крепёж и верхний отлив идут по секциям ограждения стройки.
 art.level('land',255)
 for(const [x,z,X,Z] of [[350,155,425,166],[425,166,452,173]]){
  const a=atan2(Z-z,X-x),l=hypot(X-x,Z-z),n=ceil(l/1.85),w=l/n
  for(let j=0;j<n;j++){
   const t=(j+.5)/n,f=at(x+t*(X-x),z+t*(Z-z),a)
   f.box(0,2.28,0,w+.023,.07,.22,'#787f81')
   f.box(-w/2,1.03,.068,.074,2.55,.077,'#777d7e')
   for(const y of [.34,1.76])f.box(-w/2,y,.117,.108,.083,.029,'#b5bcbf')
  }
 }
 art.level('land')
}
