// The lower drive beside the garden. Approximate offsets from 2025 street views.
export function uritsky(art,h,roads){
 const path=roads[881][2]
 const rail='#358993',green='#184b42',chalk='#e7e1d3',gas='#c69a35'
 function pos(x,d){
  let i=0
  while(path[i+2]<x)i+=2
  const slope=(path[i+3]-path[i+1])/(path[i+2]-path[i]),a=Math.atan(slope)
  const z=path[i+1]+slope*(x-path[i])
  return [x-d*Math.sin(a),z+d*Math.cos(a),a]
 }
 function at(x,d){
  const [u,v,a]=pos(x,d)
  return art.place(u,h(u,v),v,a)
 }
 function span(start,end,d,fn){
  const [x,z]=pos(start,d),[u,v]=pos(end,d),y=h(x,z)
  fn(art.place(x,y,z,Math.atan2(v-z,u-x)),Math.hypot(u-x,v-z),h(u,v)-y)
 }
 function light(p,x,y){
  p.cyl(x,y-.29,0,.21,.17,green)
  p.part('cup',x,y,0,.46,.46,.46,'#f7f3dc')
  p.cyl(x,y+.23,0,.53,.058,green)
  p.part('ringRoof',x,y+.31,0,.46,.13,.46,green)
  p.part('orb',x,y+.4,0,.095,.11,.095,green)
 }
 art.level('land',450)
 {
  const a=94,b=199,d=-3.8
  const panels=Math.round((b-a)/5)
  for(let i=0;i<=panels;i++){
   const x=a+(b-a)*i/panels,p=at(x,d)
   p.box(0,.82,0,.46,2.07,.46,chalk)
   p.box(0,.94,.235,.24,1.43,.023,'#b9806b')
   p.box(0,1.89,0,.6,.12,.6,chalk)
   if(!(i%2))light(p,0,2.31)
   if(i===panels)continue
   span(x,a+(b-a)*(i+1)/panels,d,(q,l,dy)=>{
    q.box(l/2,.05+dy/2,0,l,.44,.3,'#936958',0,Math.atan2(dy,l))
    for(const y of [.32,1.38,1.57])q.rod(0,y,0,l,y+dy,0,.061,rail)
    for(let k=1;k<23;k++){
     const t=k/23
     q.box(t*l,.98+t*dy,0,.042,1.43,.043,rail)
     if(k%2===0)q.part('spire',t*l,1.74+t*dy,0,.092,.15,.092,rail)
    }
   })
  }
 }
 for(const [a,b,d,t] of [[123,148,4.38,.7],[151,173,4.38,1.18],[177,195,4.38,.84],[284,309,4.75,.99]]){
  const ochre=a===284
  for(let x=a;x<b;x++){
   const p=at(x+.5,d)
   p.box(0,t/2-.15,0,1.02,t+.3,.38,ochre?'#b28c5e':'#94846d')
   p.box(0,t,0,1.02,.084,.47,ochre?'#dfc797':'#a49988')
   for(let i=0;i<3;i++)p.box((i%2-.5)*.41,t*(i+.5)/3,-.191,.78,t*.28,.041,
    ochre?'#c49a63':x%2?'#a6977c':'#837963')
  }
 }
 for(const [a,b,d,y] of [[99,105,4.06,1],[111,120,4.06,1],[284,309,4.75,1.79]]){
  const n=Math.ceil((b-a)/3.5)
  for(let i=0;i<=n;i++){
   const x=a+i*(b-a)/n
   at(x,d).cyl(0,y/2,0,.065,y+.18,gas)
   if(i<n)span(x,a+(i+1)*(b-a)/n,d,(p,l,dy)=>p.rod(0,y,0,l,y+dy,0,.087,gas))
  }
 }
 for(const x of [221,238,255,272]){
  const p=at(x,-9.32)
  p.cyl(0,1.95,0,.119,4.18,green)
  p.cyl(0,.37,0,.315,.88,green)
  for(const i of [-1,0,1]){
   if(i)p.rod(0,3.28,0,i*.58,3.68,0,.069,green)
   light(p,i*.58,i?4:4.38)
  }
 }
 for(const x of [285,286.53,288.06]){
  const p=at(x,-4.52)
  p.box(0,.62,0,1.27,1,.94,'#606864')
  p.box(0,1.11,0,1.39,.11,1.03,'#495450')
  p.box(0,.72,.47,.76,.62,.07,'#717975')
  for(const s of [-1,1])p.box(.35*s,.091,.21,.13,.21,.17,'#313737')
 }
 art.level('trees',550)
 for(let i=0;i<25;i++){
  const x=100+4.34*i
  const d=x<112?-6.25:-7.6-1.2*(i%3),p=at(x,d)
  p.cyl(0,2.62,0,.26,5.45,'#674a39')
  if(i%3===2){
   for(let j=0;j<5;j++){
    const s=4.62-j*.64
    p.part('spire',0,4+j*1.36,0,s,3.77,s,j%2?'#28513a':'#345e42')
   }
  }else p.part('stone',0,5.17+i%4,0,5.85,5.54+i%2,5.21,'#527639')
  p.part('hedge',0,.98,1.23,4.22,2.73,2.68,i%2?'#425e31':'#689046')
 }
 for(const x of [128,137,152,172,181,191,281,286,292,299,304]){
  const p=at(x,x<200?5.78:-7.14)
  p.cyl(0,2.8,0,.43,5.98,'#55473c')
  for(const i of [-1,0,1]){
   p.rod(0,3,0,i*1.65,5,i*.61,.21,'#55473c')
   p.part('stone',i*1.81,6.43-Math.abs(i)+x%3,i*.61,4.94,5.1,5.39,i?'#486933':'#648343')
  }
 }
 art.level('land')
}
