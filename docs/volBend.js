// Western curve of Volodarskogo. The unfinished blocks reflect the street
// imagery, not a prediction of the completed facades. Dimensions approximate.
export function volBend(art,h,roads){
 const slab='#aaa59a',iron='#565551',silver='#a6acac',yellow='#eab338'
 function at(x,z,t=0){return art.place(x,h(x,z),z,t)}
 // Continuous cores and open bays on the three surveyed building footprints.
 function shell(x,z,t,w,d,seed){
  const p=at(x,z,t),pitch=3.18
  p.box(0,-2.8,0,w,7,d,'#938b83')
  p.box(0,13,0,5.6,26,6.2,'#817e76')
  for(let j=0;j<=8;j++)p.box(0,.7+j*pitch,0,w+.42,.31,d+.42,slab)
  for(const s of [-1,1]){
   for(const [l,b,angle] of [[w,d,s>0?0:Math.PI],[d,w,-s*Math.PI/2]]){
    const wall=p.frame(0,0,0,angle),n=Math.round(l/4),step=l/n
    for(let i=0;i<n;i++){
     const u=-l/2+i*step
     wall.box(u+.18,13.39,b/2-.18,.36,25.48,.36,'#b7b3aa')
     for(let j=0;j<8;j++){
      if(j>5&&(i*3+j+seed)%5<3||j===0&&i===2)continue
      const y=.85+j*pitch,brick=['#a64c35','#b65c40','#aa533c'][(i+seed+j)%3]
      const full=seed===2&&angle===0||i===0&&j%3!==1
      if(full)wall.box(u+step/2+.18,y+1.435,b/2-.23,step-.36,2.87,.23,brick)
      else{
       wall.box(u+.86,y+1.435,b/2-.23,1,2.87,.23,brick)
       wall.box(u+step/2+.68,y+.39,b/2-.23,step-1.36,.78,.23,brick)
       wall.box(u+step/2+.68,y+2.66,b/2-.23,step-1.36,.42,.23,brick)
      }
     }
    }
   }
  }
 }
 art.level('public',1090)
 shell(367.5,129,0,20.7,37.6,1)
 shell(416.8,137.7,-.035,22.4,35.1,2)
 shell(441,139,-.035,23.2,23.5,3)
 // Lattice crane between the work face and the perimeter.
 const crane=at(431,158,.06)
 crane.box(0,-.15,0,3.6,1.6,3.6,'#8c8880')
 for(const s of [-1,1]){
  for(const t of [-1,1])crane.box(.78*s,16,.78*t,.12,32,.12,yellow)
  for(let i=0;i<16;i++){
   const a=i%2?.78:-.78
   crane.rod(a,2*i,.78*s,-a,2*i+2,.78*s,.081,yellow)
   crane.rod(.78*s,2*i,a,.78*s,2*i+2,-a,.081,yellow)
   crane.box(0,2*i,.78*s,1.56,.09,.09,yellow)
   crane.box(.78*s,2*i,0,.09,.09,1.56,yellow)
  }
 }
 crane.cyl(0,32,0,2.51,.51,iron)
 crane.box(-.21,32.71,1.23,1.45,1.52,1.24,yellow)
 crane.box(-.21,32.9,1.25,1.48,.95,1.28,'#425465')
 for(const s of [-1,1]){
  crane.box(-9,33.42,s*.69,38,.14,.14,yellow)
  for(let i=-28;i<10;i+=2){
   crane.rod(i,33.42,s*.69,i+1,34.69,0,.08,yellow)
   crane.rod(i+1,34.69,0,i+2,33.42,s*.69,.08,yellow)
  }
  crane.rod(s*1.25,33.4,0,0,38.4,0,.21,yellow)
 }
 crane.box(-9,34.69,0,38,.16,.16,yellow)
 for(const x of [-24,-12,9])crane.rod(x,34.6,0,0,38.4,0,.052,iron)
 for(let j=0;j<4;j++)crane.box(7.25+j*.74,32.55,0,.68,1.84,1.68,slab)
 crane.box(-18,33.21,0,1.11,.34,1.62,iron)
 for(const s of [-1,1])crane.rod(-18,33.08,.36*s,-18,21.4,.06*s,.036,iron)
 crane.box(-18,21.15,0,.44,.52,.41,yellow)
 art.level('land',550)
 function run(points,kind){
  for(let i=2;i<points.length;i+=2){
   const x=points[i-2],z=points[i-1],dx=points[i]-x,dz=points[i+1]-z
   const n=Math.ceil(Math.hypot(dx,dz)/1.85),l=Math.hypot(dx,dz)/n
   for(let j=0;j<n;j++){
    const u=x+dx*(j+.5)/n,v=z+dz*(j+.5)/n
    const p=at(u,v,Math.atan2(dz,dx))
    if(kind==='pipe'){
     p.box(0,.26,0,l+.03,1.34,.58,'#96846f')
     p.box(0,.98,0,l+.03,.12,.67,slab)
     p.box(0,1.71,0,l+.04,.12,.12,yellow)
     if(j%2===0)p.box(0,1.31,0,.096,.83,.096,yellow)
    }else{
     const y=kind==='wall'?2.85:0
     if(y){
      p.box(0,1.12,0,l+.04,3.49,.52,'#b4aba3')
      p.box(0,2.83,0,l+.05,.16,.64,slab)
     }
     p.box(0,y+.96,0,l+.02,2.62,.11,silver)
     for(let k=-3;k<=3;k++)p.box(k*l/7,y+.96,y?-.069:.069,.05,2.61,.06,'#c1c6c6')
    }
   }
  }
 }
 run([342,112,341,140,343,150,350,155,425,166,452,173],'panel')
 const axis=roads[156][2],i=axis.indexOf(425)
 function south(x){
  const j=x<425?i-2:i
  return axis[j+1]+(x-axis[j])*(axis[j+3]-axis[j+1])/(axis[j+2]-axis[j])+3.74
 }
 run([355,south(355),420,south(420)],'wall')
 // Stop before the driveway across the verge.
 run([420,south(420),425,south(425),444,south(444)],'pipe')
 const stone='#c4aa83',cap='#e1cfad'
 for(const z of [139,149.6]){
  const p=at(319,z,-Math.PI/2)
  p.box(0,1.48,0,1.31,3.76,1.2,stone)
  for(let i=1;i<8;i++)p.box(0,.42*i,0,1.35,.045,1.25,'#a48969')
  p.box(0,3.34,0,1.57,.22,1.47,cap)
  p.box(0,3.51,0,1.45,.12,1.35,stone)
  if(z===149.6)p.sign(0,1.92,.64,1.29,.36,'ИСТОЧНИК','#277d91','#eee7da')
 }
 const canopy=at(322,150.1)
 for(const s of [-1,1])for(const t of [-1,1])canopy.box(s*1.92,1.42,t*.92,.09,3.32,.09,iron)
 canopy.box(0,3.03,0,4.34,.18,2.28,'#877566')
 canopy.box(0,.34,.99,4.07,1.37,.18,stone)
 art.level('trees',550)
 for(const x of [303,305,307,309,311,313,315,317]){
  at(x,139.16).part('hedge',0,.83,0,3.32,2.28,2.15,x%4===1?'#506e37':'#486631')
 }
 art.level('land')
}
