// Lermontova, east side. Keep the mapped building heights. The street
// finishes, spacing and wrought ironwork are approximate.
export function lerFront(art,height,r,p,b){
 const cream='#f8efd9',ochre='#d6ae69',iron='#353435',glass='#425a65',wood='#59392c'
 const {PI,cos,sin,hypot,atan2}=Math
 art.level('land',455)
 function arch(g,x,y,radius,ry,depth,trim){
  for(let i=0;i<12;i++){
   const a=i*PI/12,c=(i+1)*PI/12
   const u=x+radius*cos(a),v=y+ry*sin(a),U=x+radius*cos(c),V=y+ry*sin(c)
   g.rod(u,v,depth,U,V,depth,.115,trim)
   const h=ry*sin((a+c)/2)
   g.box((u+U)/2,y+h/2,depth-.068,u-U+.005,h,.052,glass)
  }
 }
 function doorway(g,x){
  g.box(x,1.23,.22,1.64,2.74,.22,wood)
  for(const s of [-1,1]){
   g.box(x+s*.385,1.83,.35,.57,1.03,.07,glass)
   g.box(x+s*.385,.64,.35,.56,.84,.07,'#74503e')
   g.rod(x+s*.81,1.89,.32,x+s*.81,2.6,1.22,.06,iron)
  }
  g.cyl(x+.08,1.22,.43,.06,.26,'#cea359')
  for(let i=0;i<10;i++){
   const a=(i+.5)*PI/10
   g.box(x+.99*cos(a),2.58+.99*sin(a),.78,.324,.065,1.39,iron,0,a-PI/2)
  }
 }
 function front(id,i,j,n,col,type='plain'){
  const [,h,f,,,a]=b[id],dx=a[j]-a[i],dz=a[j+1]-a[i+1],w=hypot(dx,dz)
  let y=0
  for(let k=0;k<a.length-2;k+=2)y+=height(a[k],a[k+1])
  const g=art.place(a[i]+dx/2,y/(a.length/2-1),a[i+1]+dz/2,atan2(dz,dx))
  g.box(0,h/2,.06,w,h,.16,col)
  g.box(0,-.22,.082,w,1.7,.21,id===16505?ochre:'#9a8062')
  g.box(0,h-.17,.15,w+.13,.21,.36,cream)
  for(const s of [-1,1])for(let k=0;k<h-.6;k+=.51)
   g.box(s*(w/2-.24),k+.28,.164,.5,.46,.11,cream)
  for(let k=0;k<f;k++){
   const base=h*k/f
   if(k)g.box(0,base,.12,w,.15,.21,cream)
   for(let l=0;l<n;l++){
    const x=w*((l+.5)/n-.5)
    if(type==='door'&&l===1&&!k){doorway(g,x);continue}
    const large=type==='rose'&&k===1&&l===2
    const arched=large||type==='brick'&&!k
    const trim=large?wood:cream,half=large?1.69:.72,sy=base+.88,top=base+(arched?2.12:2.55)
    g.box(x,(top+sy)/2,.185,half*2,top-sy,.072,glass)
    for(const s of [-1,1])g.box(x+s*half,(top+sy)/2,.22,.12,top-sy,.13,trim)
    g.box(x,sy-.04,.26,half*2+.36,.14,.36,trim)
    if(arched){
     arch(g,x,top,half,large?.88:.6,.258,trim)
     g.box(x,top,.26,half*2,.07,.06,trim)
     if(large)for(const s of [-1,1])g.box(x+s*.8,top-.24,.25,.072,1.97,.09,wood)
     else for(let m=-2;m<=2;m++){
      g.box(x+m*.226,top-.51,.33,.034,1.39,.04,iron)
      for(const s of [-1,1])g.rod(x+m*.226,top-.49,.33,x+m*.226+s*.113,top-.84,.33,.033,iron)
     }
    }else{
     g.box(x,top+.06,.23,half*2+.26,.145,.17,cream)
     g.box(x,top-.41,.245,half*2,.066,.08,cream)
    }
    g.box(x,(top+sy)/2,.238,.069,top-sy,.084,trim)
   }
  }
  if(type==='brick'){
   for(let m=0;m<w-.5;m+=.45)g.box(m-w/2+.3,3.18,.22,.23,.22,.21,cream)
   for(const s of [-1,1])for(let k=0;k<9;k++)g.box(s*(w/2-.49),k*.32+.31,.18,.91,.27,.18,'#f2d7a0')
  }
 }
 front(16479,0,12,5,'#eae1d2')
 front(16478,0,14,5,'#f3ebdb','door')
 front(12543,0,14,5,ochre,'brick')
 front(15481,0,2,5,'#e4c5b7','rose')
 front(16505,0,6,5,'#f5eddf')
 front(16502,0,10,4,'#e0bb6e')
 front(16501,0,6,3,'#d8b163')
 const a=r[292][2]
 function fence(z,d){
  let i=0
  while(i+4<a.length&&z<a[i+3])i+=2
  const dx=a[i]-a[i+2],dz=a[i+1]-a[i+3]
  const x=a[i]+(z-a[i+1])*dx/dz+d
  return art.place(x,height(x,z),z,atan2(dz,dx))
 }
 for(let z=786;z<806;z+=2){
  const g=fence(z,8.12)
  g.box(0,.81,0,2.04,2.43,.13,'#d5d2c8')
  for(let i=0;i<12;i++)g.box(i/6-.92,.96,.074,.054,2.14,.051,'#ece8de')
  g.box(0,2.06,0,2.08,.084,.19,'#8a8f8c')
 }
 for(let z=891;z<=908;z+=2){
  const g=fence(z,9.05)
  if(z===899||z===901){
   g.box(0,1.21,0,2.02,2.58,.13,iron)
   for(let j=-3;j<=3;j++)g.box(j*.29,1.34,.09,.053,2.31,.058,'#49474a')
  }else{
   g.box(0,.1,0,2.03,1.47,.47,'#917959')
   for(let k=0;k<3;k++)g.box(0,.13+k*.28,.24,2.02,.023,.026,'#63554a')
   for(let j=0;j<10;j++)g.cyl(j*.2-.9,1.54,0,.044,1.54,iron)
   for(const y of [.91,2.14])g.box(0,y,0,2.05,.075,.072,iron)
  }
  g.box(-.98,1.07,0,.15,2.91,.19,iron)
 }
 art.level('land')
}
