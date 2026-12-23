// Dzerzhinskogo around the lower end of the Cascade steps.
// Distances from the road centre are estimated from 2025 street views.
export function dzerzhinsky(art,h,roads){
 const path=roads[182][2],iron='#1b3f39',teal='#328076',wood='#9c5937',cream='#e7dec9'
 // n increases northward, d is positive towards the stairway.
 function edge(n,d){
  let i=0
  while(i+4<path.length&&-path[i+3]<n)i+=2
  const m=(path[i+2]-path[i])/(-path[i+3]+path[i+1])
  const t=Math.atan2(-1,m)
  return [path[i]+(n+path[i+1])*m-d*Math.sin(t),-n+d*Math.cos(t),t]
 }
 function site(n,d){
  const [x,z,t]=edge(n,d)
  return art.place(x,h(x,z),z,t)
 }
 function span(start,end,d,step,build){
  const count=Math.ceil((end-start)/step)
  for(let j=0;j<count;j++){
   const [x,z]=edge(start+j*(end-start)/count,d)
   const [u,v]=edge(start+(j+1)*(end-start)/count,d)
   const l=Math.hypot(u-x,v-z),dy=h(u,v)-h(x,z)
   const p=art.place(x,h(x,z),z,Math.atan2(v-z,u-x))
   build(p,l,dy,j)
  }
 }
 function bench(p){
  for(let j=0;j<4;j++)p.box(0,.51,.12*j-.21,2.07,.062,.105,wood)
  for(let j=0;j<3;j++)p.box(0,.66+j*.126,.24+j*.039,2.07,.107,.06,wood)
  for(const x of [-.83,.83]){
   p.rod(x,-.19,-.22,x,.47,-.14,.074,iron)
   p.rod(x,-.19,.23,x,.99,.32,.074,iron)
   p.box(x,.45,.015,.075,.068,.55,iron)
   p.rod(x,.47,-.19,x,.7,-.14,.043,iron)
   p.box(x,.71,.074,.063,.048,.43,iron)
  }
 }
 art.level('land',510)
 for(const n of [150,159,170,181,238,248])bench(site(n,n<200?8.3:7.7))
 // Split the timber arcade at the lane behind the stop.
 for(const [start,end] of [[148,157],[164,171],[171,178],[178,184]]){
  const a=edge(start,-7.32),b=edge(end,-7.32),l=Math.hypot(a[0]-b[0],a[1]-b[1])
  const p=art.place(a[0],h(a[0],a[1]),a[1],Math.atan2(b[1]-a[1],b[0]-a[0]))
  const dy=h(b[0],b[1])-h(a[0],a[1])
  const roof=3.06+Math.max(0,dy)
  for(const s of [-1,1]){
   p.box(l/2,roof+.25,s*1.03,l+.12,.19,2.16,'#633a28',0,0,0,s*.27)
   p.box(l/2,roof-.12,s*2.04,l+.09,.23,.14,'#482e22')
   for(const y of [roof-.05,roof-.2])p.box(l/2,y,s*2.12,l+.06,.046,.042,wood)
   for(let i=0;i<4;i++){
    const x=.17+(l-.34)*i/3,y=dy*x/l
    p.cyl(x,(roof+y)/2-.1,s*1.79,.137,roof-y+.26,'#372f2b')
    p.box(x,y+.18,s*1.79,.237,.68,.237,'#564738')
    p.box(x,roof-.3,s*1.79,.26,.14,.26,wood)
    for(const side of [-1,1])if(x+side*.72>0&&x+side*.72<l){
     p.rod(x,roof-.84,s*1.79,x+side*.72,roof-.19,s*1.79,.083,'#503321')
    }
   }
  }
  p.box(l/2,roof+.56,0,l+.12,.096,.16,'#432d21')
  for(let i=0;i<3;i++)p.box(l*(i+.5)/3,roof-.12,0,.105,.15,3.97,wood)
 }
 for(const n of [152,167,176,182])bench(site(n,-8.38).frame(0,0,0,Math.PI))
 for(const [a,b] of [[232,259],[271,326],[337,363]]){
  span(a,b,-7.55,2.7,(p,l,dy)=>{
   for(const y of [.12,.96])p.rod(0,y,0,l,y+dy,0,.195,cream)
   p.box(0,.46,0,.3,1.31,.3,cream)
   p.box(0,1.13,0,.4,.12,.4,'#f9eed8')
   for(let j=1;j<7;j++){
    const x=l*j/7,y=dy*j/7
    p.cyl(x,y+.54,0,.107,.74,cream)
    p.part('cup',x,y+.46,0,.2,.34,.2,cream)
    p.cyl(x,y+.7,0,.158,.071,cream)
   }
  })
 }
 for(const [a,b] of [[255,260],[270,295],[307,360]]){
  span(a,b,5.1,2.65,(p,l,dy)=>{
   p.box(0,.34,0,.078,1.12,.078,teal)
   p.part('orb',0,.94,0,.12,.12,.12,teal)
   for(const y of [.29,.76,.86])p.rod(0,y,0,l,y+dy,0,.056,teal)
   for(const s of [0,1])p.rod(0,.32+.41*s,0,l,dy+.73-.41*s,0,.031,teal)
  })
 }
 art.level('lamps',650)
 for(const [n,d] of [[155,8.62],[189,9],[233,5.1],[252,-5],[281,5.79],[312,5.79],[350,5.79],[345,-5.12]]){
  const p=site(n,d)
  p.cyl(0,2.85,0,.144,6.21,iron)
  p.cyl(0,.42,0,.32,1.27,iron)
  for(const y of [.16,.92,1.11,4.3,4.52,5.63])p.cyl(0,y,0,y<1?.42:.227,.09,iron)
  p.part('spire',0,6.15,0,.21,.56,.21,iron)
  for(const s of [-1,1]){
   p.rod(0,5.64,0,s*1.01,5.23,0,.062,iron)
   p.rod(0,4.49,0,s*.79,5.31,0,.06,iron)
   for(let j=0;j<12;j++){
    const pt=t=>[s*(.28+.18*Math.cos(t)),5.17+.18*Math.sin(t),0]
    p.rod(...pt(j*Math.PI/6),...pt((j+1)*Math.PI/6),.036,iron)
   }
   p.cyl(s,5.1,0,.054,.33,iron)
   p.part('spire',s,4.96,0,.59,.26,.59,iron)
   p.part('cup',s,4.62,0,.49,.5,.49,'#f4ebce',0,0,1)
   p.cyl(s,4.35,0,.333,.085,iron)
  }
 }
 art.level('trees',550)
 for(const [a,b] of [[232,259],[271,326],[337,363]]){
  span(a,b,-6.93,1.7,(p,l,dy,i)=>p.box(l/2,.3+dy/2,0,l+.085,1.03,.74,i%2?'#516127':'#59692c'))
 }
 for(const n of [154,163,176,186,194,232,242,254,275,291,316,328,344,357]){
  const purple=n>260,p=site(n,n<200?10.42:purple?8.04:9.93),height=purple?4.64:7.8
  p.cyl(0,height*.29,0,.32,height*.65,'#584338')
  for(const s of [-1,0,1]){
   p.rod(0,1.77,0,s*1.43,height*.74,s*.66,.174,'#60493c')
   const col=purple?(s?'#68313d':'#80414a'):(s?'#496b34':'#567f39')
   p.part('stone',s*1.41,height*.87-Math.abs(s)*.8,s*.75,purple?3.8:5.35,height*.7,purple?3.68:5.42,col)
  }
 }
 art.level('land')
}
