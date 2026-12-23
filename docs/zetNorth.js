// Клары Цеткин от северного поворота до Широкой. Грани ориентированы
// наружу, дополнительные этажи остаются в пределах исходных домов.
export function zetNorth(art,height,r,p,b){
 const ivory=0xfff3dc,glass=0x405864,metal=0x353739,stone=0xbba58b,wood=0x76503d
 art.level('land',485)
 function front(id,i,j,cols,floors,color,depth=0,style=''){
  const a=b[id][5],dx=a[j]-a[i],dz=a[j+1]-a[i+1],w=Math.hypot(dx,dz)
  let y=0
  for(let k=0;k<a.length-2;k+=2)y+=height(a[k],a[k+1])
  const g=art.place(a[i]+dx/2,y/(a.length/2-1),a[i+1]+dz/2,Math.atan2(dz,dx))
  const h=floors*3.15+.6
  if(depth){
   g.box(0,h/2,-depth/2,w-.25,h,depth,color)
   g.box(0,h,-depth/2,w,.26,depth+.32,0x635858)
  }
  g.box(0,h/2,.05,w,h,.22,color)
  g.box(0,-.37,.11,w,2.28,.27,stone)
  g.box(0,h-.16,.16,w+.2,.24,.36,ivory)
  for(let k=0;k<floors;k++){
   const v=.45+3.15*k,veranda=style==='wood'&&k===1
   if(veranda)g.box(0,v+1.48,.47,w,3.15,1.01,wood)
   const n=veranda?cols*2:cols
   for(let m=0;m<n;m++){
    const u=w*((m+.5)/n-.5),z=veranda?1:.18,l=veranda?w/n-.15:1.55
    g.box(u,v+1.55,z,l+.17,1.85,.14,veranda?wood:ivory)
    g.box(u,v+1.55,z+.08,l,1.64,.06,glass)
    g.box(u,v+1.55,z+.13,.065,1.66,.05,ivory)
    g.box(u,v+.67,z+.1,l+.23,.09,.29,ivory)
    if(style==='brick'&&k&&m%3===1){
     g.box(u,v,.72,3,.18,1.41,stone)
     g.box(u,v+.53,1.37,3,.88,.12,k===2?0xa55e45:ivory)
     for(const s of [-1,1])g.box(u+s*1.45,v+.55,.75,.09,.94,1.29,metal)
    }
   }
  }
  return g
 }
 for(const id of [2572,2591])front(id,6,4,id===2572?6:8,4,0xb15c43,0,'brick')
 front(4643,4,2,4,2,ivory,0,'wood')
 front(14502,0,6,3,2,0xeee8d9)
 front(11763,8,6,4,2,0x999893,4.5)
 front(11765,0,6,3,2,0xe5ab82,8)
 // Двухэтажный клиентский центр на углу Нелюбина.
 front(2316,2,0,4,2,0xf5f2e8)
 front(2316,0,6,6,2,0xf5f2e8)
 const board=art.place(377,height(377,-1341),-1341,.28)
 board.box(0,1.19,0,1.09,2.74,.14,0xb9bbb8)
 board.box(0,2.27,.08,1.09,.48,.04,0x215388)
 for(let j=0;j<5;j++)board.box(-.1,1.85-j*.23,.08,.71-(j%2)*.16,.08,.04,0x36699d)
 front(3762,4,6,4,1,0xe0c59d)
 const axis=r[63][2]
 function edge(start,end,d,type){
  const n=Math.ceil((end-start)/3.6)
  for(let k=0;k<n;k++){
   const span=(end-start)/n,z=start+(k+.5)*span
   let i=0
   while(axis[i+3]<z)i+=2
   const slope=(axis[i+2]-axis[i])/(axis[i+3]-axis[i+1]),l=Math.hypot(1,slope)
   const x=axis[i]+slope*(z-axis[i+1])+d*l,dir=Math.sign(d)
   const g=art.place(x,height(x,z),z,Math.atan2(dir,dir*slope)),w=span*l
   if(type==='rail'){
    g.box(0,-.12,0,w+.04,1.16,.39,stone)
    for(const v of [.55,1.85])g.box(0,v,0,w,.08,.09,metal)
    for(let m=0;m<13;m++)g.box(w*(m/13-.5),1.23,0,.047,1.61,.05,metal)
    g.box(-w/2,.66,0,.35,2.62,.4,stone)
   }else if(type==='garage'||type==='gate'){
    const garage=type==='garage',h=garage?2.85:2.05
    g.box(0,h/2-.3,-.16,w+.03,h+.6,.37,garage?0xad6950:stone)
    for(let s of [-1,1])g.box(s*w*.22,h*.44,.08,w*.43,h*.88,.12,garage?0x704433:metal)
    g.box(0,h,0,w+.04,.12,.55,metal)
   }else{
    g.box(0,.75,0,w+.04,2.48,.32,type)
    g.box(0,2,0,w+.05,.13,.44,ivory)
    g.box(-w/2,.83,0,.38,2.58,.42,stone)
   }
  }
 }
 edge(-1410,-1348,-7.4,'rail')
 edge(-1381,-1358,7.6,0xd4d3ce)
 edge(-1357,-1341,7.55,0xe1dfd8)
 edge(-1296,-1282,8.1,'garage')
 edge(-1282,-1262,8.1,0xdbc6a3)
 edge(-1156,-1148,7.25,'gate')
}
