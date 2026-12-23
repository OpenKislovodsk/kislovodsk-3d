// Approximate colours and trim on Ksenii Ge. Keep the city roofline and parcel edges.
export function geNorth(art,height,r,p,b){
 const white='#fff1d7',iron='#332f31',glass='#456170',stone='#a4937e'
 art.level('land',465)
 function front(id,i,j,n,color,balcony=false){
  const [,h,f,,,a]=b[id],dx=a[j]-a[i],dz=a[j+1]-a[i+1],w=Math.hypot(dx,dz)
  let y=0
  for(let k=0;k<a.length-2;k+=2)y+=height(a[k],a[k+1])
  const g=art.place(a[i]+dx/2,y/(a.length/2-1),a[i+1]+dz/2,Math.atan2(dz,dx))
  g.box(0,h/2,.025,w,h,.11,color)
  g.box(0,-.47,.06,w,1.82,.14,stone)
  for(let k=1;k<=f;k++)g.box(0,k*h/f-.14,.11,w+.13,.21,.27,white)
  for(const s of [-1,1])for(let k=0;k<f*8;k++)
   g.box(s*(w/2-.22),.21+k*.414,.106,k%2?.35:.47,.37,.125,white)
  for(let k=0;k<n;k++){
   const u=w*((k+.5)/n-.5)
   for(let t=0;t<f;t++){
    const deck=balcony&&t===1&&k%2===1,door=!t&&k===Math.floor(n/2)
    const hh=deck||door?2.53:1.76,v=2.58+t*h/f-hh/2
    g.box(u,v,.12,1.66,hh+.2,.15,white)
    g.box(u,v,.21,1.38,hh,.06,door?'#674034':glass)
    g.box(u,v,.25,.063,hh,.04,white)
    g.box(u,v+hh/2-.47,.25,1.39,.06,.05,white)
    g.box(u,v-hh/2-.08,.19,1.81,.14,.37,white)
    g.box(u,v+hh/2+.14,.18,1.89,.16,.34,white)
    if(t)for(const s of [-1,1])g.rod(u,6.46,.2,u+s*.94,6.15,.2,.105,white)
    if(!deck)continue
    const d=g.frame(u,h/f,.2)
    d.box(0,-.08,.54,2.64,.18,1.26,white)
    for(const s of [-1,1]){
     d.rod(s*1.08,-.86,0,s*1.08,-.16,.98,.086,iron)
     d.box(s*1.24,1,.56,.06,.07,1.14,iron)
     for(let m=0;m<6;m++)d.cyl(s*1.24,.5,m*.19,.036,1,iron)
    }
    for(const v of [.1,.82,1])d.box(0,v,1.14,2.55,.055,.055,iron)
    for(let m=-3;m<=3;m++){
     const x=m*.35
     d.cyl(x,.5,1.14,.037,1,iron)
     for(const s of [-1,1])for(const t of [-1,1])
      d.rod(x,.46+t*.34,1.14,x+s*.17,.46,1.14,.03,iron)
    }
   }
  }
 }
 front(8017,0,6,7,'#b14e3e')
 front(15680,0,6,4,'#c8796a',true)
 front(14570,0,6,3,'#be6756',true)
 front(12347,4,2,4,'#ece8da')
 front(12052,4,2,3,'#e5bc68')
 // Low garden walls with a gap for the entrance.
 for(const s of [-1,1])for(let k=0;k<12;k++){
  if(k===5||k===6)continue
  const z=467+k*2.52,x=-688-(z-464)/5+s*6.4
  const g=art.place(x,height(x,z),z,Math.atan2(5,-1))
  g.box(0,.18,0,2.61,1.58,.34,s>0?'#a7a59f':stone)
  g.box(0,1,0,2.63,.13,.42,'#d6cfc1')
  if(k%2===0)g.box(-1.22,.45,0,.39,1.62,.45,'#867d70')
 }
 const line=art.place(0,0,0)
 let prev
 for(const [x,z] of [[-653,298],[-653,317],[-655,335]]){
  const y=height(x,z)
  line.cyl(x,y+3.52,z,.24,7.8,'#98928b')
  line.box(x,y+7,z,1.65,.11,.14,iron)
  if(prev)for(const d of [-.64,.64]){
   const [a,b,c]=prev,m=(x+a)/2+d,v=(y+b)/2+6.61,w=(z+c)/2
   line.rod(a+d,b+7,c,m,v,w,.033,iron)
   line.rod(m,v,w,x+d,y+7,z,.033,iron)
  }
  prev=[x,y,z]
 }
 art.level('land')
}
