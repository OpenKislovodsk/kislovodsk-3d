// Широкая до дома 31. Отделка и высота оград приблизительные.
export function shirWest(art,height,r,p,b){
 const {atan2,hypot,ceil,PI}=Math
 const white='#f3ede0',iron='#424744',brick='#aa5541',sand='#d8bf99',yellow='#e6c07c'
 function front(id,i,n,color,balconies=[],door=-1){
  const [,h,levels,,,a]=b[id]
  const x=a[i],z=a[i+1],dx=a[i+2]-x,dz=a[i+3]-z,w=hypot(dx,dz)
  let y=0
  for(let j=0;j<a.length-2;j+=2)y+=height(a[j],a[j+1])
  const south=[1617,3746,172,230,162].includes(id)
  const f=art.place(x+dx/2,y/(a.length/2-1),z+dz/2,atan2(dz,dx)+((dx>0)===south?PI:0))
  f.box(0,h/2-.8,.05,w,h+1.6,.14,color)
  f.box(0,-.66,.14,w,2.4,.14,'#87776a')
  f.box(0,h-.19,.19,w+.26,.26,.47,white)
  for(let j=0;j<levels;j++){
   const floor=j*h/levels
   if(color===brick)f.box(0,floor+.37,.15,w,.57,.1,white)
   for(let k=0;k<n;k++){
    const g=f.frame(((k+.5)/n-.5)*w,floor,.17)
    if(!j&&k===door){
     g.box(0,1.24,.09,1.74,2.48,.26,white)
     g.box(0,1.16,.24,1.49,2.32,.08,'#6398ae')
     g.box(.48,1.1,.31,.06,.4,.07,iron)
     g.box(0,2.55,.56,2.34,.13,1.5,'#546575')
     g.box(0,-.12,.48,2.1,.35,1.26,'#b8afa1')
     continue
    }
    const bay=j&&balconies.includes(k),d=bay?1.04:0
    if(bay){
     g.box(0,.62,.51,2.76,1.13,1.17,white)
     g.box(0,2.12,.51,2.62,1.9,1.02,'#748991')
     g.box(0,3,.52,2.76,.13,1.2,white)
    }
    g.box(0,1.94,d,bay?2.7:1.65,1.78,.12,white)
    g.box(0,1.94,d+.07,bay?2.54:1.46,1.56,.06,(j+k)%3?'#506776':'#758893')
    for(const u of bay?[-.64,0,.64]:[-.21])g.box(u,1.94,d+.12,.064,1.57,.046,white)
    g.box(0,1.05,d+.08,bay?2.81:1.87,.09,.28,white)
    if(!j&&door>=0){
     for(let q=-3;q<=3;q++)g.box(q*.21,1.94,.19,.032,1.72,.04,iron)
     for(const v of [1.36,2.46])g.box(0,v,.19,1.61,.04,.045,iron)
    }
   }
  }
 }
 art.level('hotel',490)
 front(3733,2,3,sand)
 front(2570,6,4,white)
 front(1617,6,21,yellow,[1,5,9,13,17])
 front(1617,8,5,yellow,[2])
 front(3746,0,6,yellow,[1,4])
 front(226,0,4,brick,[0,3])
 front(142,6,14,brick,[1,4,9,12])
 front(172,0,4,white)
 front(172,2,4,white)
 front(230,0,5,sand,[],2)
 front(230,2,8,sand,[],4)
 front(162,0,13,sand,[2,10],6)
 front(143,6,10,'#bb9878',[1,4,5,8])
 art.level('land',440)
 const a=r[8][2]
 function site(x,d){
  let i=0
  while(x>a[i+2])i+=2
  const slope=(a[i+3]-a[i+1])/(a[i+2]-a[i])
  const z=a[i+1]+(x-a[i])*slope+d*hypot(1,slope)
  return art.place(x,height(x,z),z,Math.atan(slope))
 }
 function wall(start,end,d,h,rail=false){
  const count=ceil((end-start)/2.55),step=(end-start)/count
  for(let i=0;i<count;i++){
   const f=site(start+(i+.5)*step,d),w=step*1.057
   f.box(0,h/2-.57,0,w+.08,h+1.1,.42,'#928676')
   f.box(0,h,0,w+.06,.13,.56,'#cebea6')
   const rows=ceil(h/.44)
   for(let j=0;j<rows;j++){
    const cut=((i+j)%2?.34:.66)*w
    for(const [x,l] of [[(cut-w)/2,cut],[cut/2,w-cut]])
     f.box(x,h-(j+.5)*h/rows,-Math.sign(d)*.2,l-.035,h/rows-.03,.105,
      ['#b5a58e','#c4b7a4','#ab9984'][(i+j+(x>0?1:0))%3])
   }
   if(rail){
    for(const y of [.35,.96])f.box(0,h+y,0,w+.1,.062,.065,iron)
    for(const x of [-.4,0,.4])f.box(x*w,h+.51,0,.052,1,.052,iron)
   }
  }
 }
 function gate(x,c){
  const f=site(x,-8)
  for(const s of [-1,1]){
   f.box(s*2.49,1,0,.43,2.52,.53,'#b7a58d')
   f.box(s*1.16,.99,0,2.28,2.07,.12,c)
   for(let i=0;i<9;i++)f.box(s*(.1+i*.25),1,.08,.036,2,.055,c)
   f.box(s*.15,1.13,.13,.05,.34,.07,iron)
  }
 }
 wall(227,239,-8,1.97)
 gate(241.5,white)
 wall(244,269,-8,1.97)
 wall(226,266,9,.69)
 wall(348,362,-8,1.65)
 gate(364.5,'#922f2a')
 wall(367,410,-8,1.92)
 wall(563,583,-8,1.89)
 gate(585.5,'#33664c')
 wall(588,604,-8,1.89)
 wall(476,508,10.2,1.48,true)
 wall(510,533,10.2,1.48,true)
 wall(553,563,10.2,1.28,true)
 const stairs=site(509,10.2)
 for(let j=0;j<9;j++)stairs.box(0,j*.083-.18,(j-4)*.32,2.24,(j+1)*.166+.36,.33,'#b9ad9d')
 for(const x of [-1,1]){
  stairs.rod(x,1.07,-1.28,x,2.4,1.28,.065,iron)
  for(const j of [0,4,8])stairs.box(x,j*.166+.6,(j-4)*.32,.054,.96,.054,iron)
 }
 art.level('land')
}
