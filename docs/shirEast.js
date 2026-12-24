// Восток Широкой. Размеры строений и оград оценены по уличной сверке.
export function shirEast(art,height,r,p,b){
 const {sin,cos,atan2,PI}=Math,a=r[8][2]
 const stone='#9d8977',ivory='#f5e4ca',red='#963f32',peach='#ecad85',iron='#312d2d',ochre='#d6a063',glass='#48606a'
 art.level('land',520)
 function street(x,d){
  let i=0
  while(i+4<a.length&&a[i+2]<x)i+=2
  const slope=(a[i+3]-a[i+1])/(a[i+2]-a[i]),t=Math.atan(slope)
  const z=a[i+1]+(x-a[i])*slope+d*cos(t),u=x-d*sin(t)
  return art.place(u,height(u,z),z,t+(d>0?PI:0))
 }
 function wall(start,end,d,c,h,style=''){
  const n=Math.ceil((end-start)/3),step=(end-start)/n
  for(let i=0;i<n;i++){
   const f=street(start+(i+.5)*step,d),w=step*(start<1266?1.11:1.075)
   f.box(0,-.12,0,w+.08,1.36,.39,stone)
   if(style==='iron'){
    for(const y of [.64,1.93,2.21])f.box(0,y,0,w+.05,.067,.09,iron)
    for(let j=-5;j<=5;j++){
     const x=j*w/11
     f.box(x,1.46,0,.045,1.87,.055,iron)
     f.part('pyr',x,2.45,0,.105,.2,.105,iron)
    }
    for(const s of [-1,1])for(const t of [-1,1])f.rod(0,1.29+s*.57,.06,t*.55,1.29,.06,.055,iron)
   }else{
    f.box(0,h/2+.25,0,w+.04,h-.5,.24,c)
    f.box(0,h,0,w+.05,.095,.34,style==='panel'?stone:c)
    if(style==='panel')for(const y of [.96,1.56])f.box(0,y,.13,w-.32,.47,.06,'#c3bdb2')
    if(c===ochre)for(let y=.7;y<h;y+=.19)f.box(0,y,.13,w,.019,.022,'#e8c395')
   }
   f.box(w/2,h/2,0,.29,h+.2,.39,c)
   f.box(w/2,h+.13,0,.39,.1,.48,c)
  }
 }
 function house(x,d,w,depth,levels,c,roof){
  const f=street(x,d),h=levels*3.43,z=depth/2
  f.box(0,h/2-.65,0,w,h+1.3,depth,c)
  f.box(0,h,0,w+.4,.31,depth+.4,ivory)
  f.part('mansard',0,h+1.18,0,w+.95,2.36,depth+.95,roof)
  const n=Math.floor(w/2.7)
  for(let l=0;l<levels;l++){
   f.box(0,l*3.43+.33,z,w+.25,.22,.5,l?ivory:stone)
   for(let j=0;j<n;j++){
    const u=((j+.5)/n-.5)*w,y=2+l*3.43
    f.box(u,y,z,1.78,1.98,.33,ivory)
    f.box(u,y,z+.18,1.51,1.71,.085,glass)
    f.box(u,y,z+.24,.08,1.74,.05,ivory)
    f.box(u,y+.45,z+.24,1.52,.075,.05,ivory)
    if(levels===3)f.box(u,y+1.06,z+.15,2.08,.17,.51,ivory)
   }
  }
 }
 wall(975,1021,6.4,red,2)
 house(995,16,12,10,1,ivory,'#786057')
 wall(1021,1090,6.4,'#aaa69d',1.94,'panel')
 wall(1017,1088,-6.4,'#848688',2.15)
 // Проезд от Широкой к дому 58 остаётся открытым.
 wall(1090,1114,6.4,ochre,2.74)
 wall(1119,1139,6.4,ochre,2.74)
 const arch=street(1116.5,6.4)
 for(let i=-12;i<=12;i++){
  const u=i*.22,h=2.27+.05*Math.sqrt(144-i*i)
  arch.box(u,h/2-.18,0,.225,h+.36,.16,iron)
  arch.box(u,h+.21,0,.23,.43,.39,ochre)
  arch.box(u,h+.44,0,.23,.08,.45,'#825b43')
 }
 house(1112,17,15,11,2,ivory,'#365578')
 wall(1147,1191,6.4,red,2.08)
 house(1163,16,13,11,2,peach,red)
 wall(1140,1193,-6.4,'#e4c7b2',2.3)
 house(1167,-16,14,12,2,'#f0c9bf','#894b46')
 wall(1191,1219,6.4,ivory,2.3)
 wall(1219,1221,6.4,iron,2.22)
 wall(1221,1266,6.4,ivory,2.3)
 wall(1266,1280,6.4,ivory,2.3)
 const garage=street(1275,-10.4)
 garage.box(0,1.48,0,10,4.13,7,peach)
 garage.box(0,3.55,0,10.5,.25,7.5,'#683e34')
 for(const s of [-1,1]){
  garage.box(s*2.35,1.29,3.55,4.06,2.88,.16,'#573529')
  for(let j=0;j<14;j++)garage.box(s*2.35,.1+j*.19,3.65,3.99,.04,.045,'#875846')
 }
 // КПП на оси подъезда, позади примыкания Территориальной.
 const [x,z,x1,z1]=r[1959][2],g=art.place(x,height(x,z),z,atan2(x-x1,z1-z))
 const brick='#924d38',wood='#43291f',gold='#f2ce76'
 g.box(0,4.41,0,17.6,.57,5.3,wood)
 g.part('mansard',0,5.53,0,18.45,1.75,6.15,red)
 g.box(0,6.42,0,13,.15,2.1,'#b4573b')
 for(const s of [-1,1]){
  for(const u of [1.74,7.82]){
   g.box(s*u,1.63,0,1.04,5.15,4.18,brick)
   for(const y of [.42,3.91])g.box(s*u,y,0,1.31,.36,4.46,wood)
   for(let j=0;j<17;j++)g.box(s*u,.7+j*.18,2.1,1.04,.021,.035,'#c28161')
  }
  g.cyl(s*7.7,.26,3.06,.82,.65,stone)
  g.cyl(s*7.7,.65,3.06,1.12,.24,ivory)
  g.cyl(s*7.7,.8,3.06,.94,.1,'#523d31')
 }
 for(const u of [-7.7,-2.45,0,2.45,7.7]){
  if(!u||Math.abs(u)<3){
   g.cyl(u,.26,3.06,.82,.65,stone)
   g.cyl(u,.65,3.06,1.12,.24,ivory)
  }
  g.part('hedge',u,.87,3.06,1.19,.49,1.19,'#576732')
  for(let j=0;j<9;j++)g.part('orb',u+.44*Math.cos(j*2.4),1+.08*Math.cos(j),3.06+.44*Math.sin(j*2.4),.23,.2,.21,j%2?'#df9f19':'#ffe45a')
 }
 g.box(0,1.56,0,3.3,4.95,4,wood)
 g.box(0,1.62,2,2.42,1.4,.18,glass)
 g.box(0,1.62,2.11,.09,1.4,.08,ivory)
 g.box(0,3.48,2.55,4.63,2.02,.38,wood)
 g.sign(0,3.91,2.76,4.36,.77,'САНАТОРИЙ',gold,wood)
 g.sign(0,3.04,2.76,4.36,.95,'РОССИЯ',gold,wood)
 wall(1321,1356,6.2,iron,2.34,'iron')
 wall(1356,1435,6.2,iron,2.34,'iron')
 house(1392,28,31,14,3,'#d5bf9c','#756760')
 wall(1361,1426,-6.4,'#733034',2.19)
 wall(1443,1469,6.4,stone,2.1,'panel')
 const gate=street(1439,6.4)
 for(const s of [-1,1]){
  gate.box(s*3.88,1.19,0,.67,3.45,.72,stone)
  gate.box(s*1.8,1.09,0,3.57,2.3,.17,iron)
  for(let j=0;j<14;j++)gate.box(s*(.1+j*.26),1.27,.1,.052,2.48,.05,'#545050')
 }
 art.level('land')
}
