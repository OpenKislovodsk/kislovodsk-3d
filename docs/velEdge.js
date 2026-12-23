// Velingradskaya. Modelled finishes, aligned with the street-facing polygon edges.
export function velEdge(art,height,r,p,b){
 const white='#f1eee3',iron='#34373a',glass='#465962',stone='#8e8274'
 art.level('land',480)
 function face(id,i,j,color,balcony=false,{plinth,trimColor=white,slim=false,pilasters}={}){
  const [ ,h,f,,,a]=b[id],dx=a[j]-a[i],dz=a[j+1]-a[i+1],w=Math.hypot(dx,dz)
  let base=0
  for(let k=0;k<a.length-2;k+=2)base+=height(a[k],a[k+1])
  base/=a.length/2-1
  const x=a[i]+dx/2,z=a[i+1]+dz/2,s=art.place(x,base,z,Math.atan2(dz,dx))
  const south=id===154||id===228,n=Math.max(1,Math.round(w/3.35)),pitch=w/n
  s.box(0,h/2-1,0,w,h+2,.23,color)
  s.box(0,h-.15,.17,w,.27,.42,trimColor)
  if(south)s.box(0,1.6,.15,w,3.2,.14,'#b37d68')
  s.box(0,-.55,.22,w,2.5,.25,plinth??(south?'#524a46':stone))
  if(pilasters)for(const side of [-1,1]){
   const u=side*(w/2-.24)
   s.box(u,(h+.54)/2,.13,.16,h-.62,.10,pilasters)
  }
  for(let k=0;k<n;k++){
   const u=(k+.5)*pitch-w/2,xx=x+u*dx/w
   if(id===228&&Math.abs(xx-520)<3.6)continue
   for(let l=0;l<f;l++){
    const y=(l+.54)*h/f,loggia=balcony&&l>0&&(id!==229||k%3===1)
    const d=loggia?1.04:.32,m=loggia?pitch-.13:1.6
    const trim=loggia?[white,'#acb1ae','#916843',white][(k*3+l)%4]:trimColor
    s.box(u,y,d/2,m+(slim?.045:.1),slim?1.70:1.8,d,trim)
    s.box(u,y,d+.02,m-(slim?.045:.1),1.58,.06,glass)
    for(let t=1;t<(loggia?4:2);t++)s.box(u+m*(t/(loggia?4:2)-.5),y,d+.07,.07,1.62,.08,trim)
    if(loggia){
     s.box(u,y-1.01,.67,pitch,.97,1.32,trim)
     s.box(u,y-.51,1.31,pitch,.09,.13,iron)
     s.box(u,y-1.49,.7,pitch,.14,1.42,white)
    }
   }
  }
  return xx=>s.frame((xx-x)*w/dx,0,0)
 }
 face(229,6,4,'#e4cf99',true)
 face(2477,4,0,'#aaa8a3')(825).box(0,2.84,1.04,5,.25,2.15,iron)
 face(1649,6,4,'#cec3b2',true)
 face(1652,8,6,'#cec3b2',true)
 face(11770,22,20,'#a29f96')
 face(11770,18,16,'#a29f96')
 const shop=face(1658,18,16,white)(629)
 face(1658,16,14,white)
 shop.box(0,1.42,.42,4.8,2.8,.32,iron)
 shop.box(0,2.95,1.36,5.3,.24,2.56,'#b72c25',0,0,0,.18)
 shop.box(0,2.61,2.59,5.3,.32,.1,'#98221f')
 shop.box(0,.48,1.68,4,.96,.85,'#965f39')
 shop.box(0,1,1.68,4.15,.12,.94,white)
 const entrance=face(228,12,2,'#d4c1aa',true)(520)
 entrance.box(0,1.16,.41,4.2,4,.25,'#958f83')
 entrance.box(0,1.18,.56,1.55,2.46,.11,'#442f24')
 entrance.box(.56,1.12,.65,.055,.32,.08,white)
 entrance.box(0,2.74,.78,3.14,.13,.79,iron)
 for(let i=-4;i<=4;i++)entrance.box(i*.51,(b[228][1]+3)/2,.41,.26,b[228][1]-3,.52,'#c79549')
 for(let y=3.2;y<b[228][1];y+=.65)entrance.box(0,y,.67,4.43,.17,.18,'#deaf66')
 const steps=face(154,14,2,'#d4c1aa',true)(465)
 steps.box(0,1.85,.46,2,2.4,.23,iron)
 for(let i=0;i<5;i++)steps.box(0,.27-i*.09,.78+i*.36,3,.95-i*.18,.4,stone)
 for(const u of [-1.4,1.4]){
  for(let i=0;i<=4;i+=2)steps.box(u,1.18-i*.18,.78+i*.36,.06,.93,.06,iron)
  steps.rod(u,1.65,.78,u,.93,2.22,.075,iron)
 }
 face(1616,14,12,'#d4cab7',true)
 face(1616,12,10,'#d4cab7',true)
 face(14523,2,0,'#b46b4d',false,{plinth:'#65443b',trimColor:'#e8dfcc',slim:true,pilasters:'#bf7857'})
 face(14524,6,0,'#d7bc94',false,{plinth:'#6f6056',trimColor:'#e7decb',slim:true})
 face(3754,2,0,'#b3ada0',false,{plinth:'#a28f78',trimColor:'#ded8ca',slim:true})
 function street(x,d){
  const a=r[53][2]
  let i=0
  while(a[i+2]>x)i+=2
  const slope=(a[i+3]-a[i+1])/(a[i+2]-a[i]),t=Math.atan(slope)
  const z=a[i+1]+slope*(x-a[i])+d*Math.cos(t)
  x-=d*Math.sin(t)
  return art.place(x,height(x,z),z,t+(d>0?Math.PI:0))
 }
 function wall(x,d,count,h,c){
  for(let k=0;k<count;k++){
   const s=street(x+2.4*k,d)
   s.box(0,h/2-.45,0,2.61,h+.9,.49,c)
   s.box(0,h,.01,2.62,.15,.62,'#d3c4aa')
   for(let j=0;j<h/.41;j++)s.box(0,j*.41,.25,2.55,.026,.03,stone)
  }
 }
 wall(610,8,14,2.8,'#c9a566')
 wall(440,-8,25,1.45,'#a59582')
 wall(387,10,9,1.92,'#ad9985')
 const shed=street(466,-12)
 shed.box(0,1,0,8,3.4,4,'#744a35')
 shed.box(0,2.78,0,8.4,.26,4.4,iron)
 const gate=street(705,8)
 for(const u of [-1.22,1.22])gate.box(u,1,0,2.39,2.16,.15,'#232324')
 for(const u of [-2.6,2.6])gate.box(u,1,0,.39,2.53,.43,stone)
 for(const x of [398,400,402]){
  const bin=street(x,8.1)
  bin.box(0,.69,0,1.45,1.19,1.12,'#336747')
  bin.box(0,1.33,0,1.53,.15,1.2,'#244635')
 }
 art.level('trees',395)
 for(const [x,z,angle] of [[386,-967.8,.2],[392.1,-966.4,-.3]]){
  const shrub=art.place(x,height(x,z),z,angle)
  shrub.part('hedge',0,.53,0,2.16,1.3,1.65,'#536f43')
  shrub.part('hedge',.51,.67,.15,1.42,1.22,1.38,'#5a7948')
 }
 art.level('land')
}
