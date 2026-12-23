// Krasnoarmeyskaya, south block. Estimated trim and gardens from street views.
// Road-facing edges and floor datums follow city.b, including the deep rear wings.
const cream='#f8efdc',iron='#303537',wood='#785239',leaf='#477533'
const fronts=[
 [7,'#eddbb8',4,[-473,253,-480,265,-462,259,-470,272]],
 [9,'#c99e61',11,[-494,284,-512,314,-485,289,-503,319]],
 [10,'#d49c91',6,[-500,269,-489,251,-514,261,-503,242]],
 [11,'#f6f2e6',12,[-520,329,-543,362,-509,337,-513,342,-518,339,-537,366]],
 [14,'#ceaa67',3,[-514,286,-510,280,-527,269,-531,276]],
 [18,'#b0d6c4',4,[-570,358,-562,346,-575,336,-583,348]]
]
function rail(p,x){
 p.box(x,3.26,.78,4.45,.17,1.56,cream)
 for(const u of [-2.12,2.12]){
  p.rod(x+u,4.28,.18,x+u,4.28,1.49,.07,iron)
  p.rod(x+u,2.37,.17,x+u,3.18,1.31,.11,iron)
  for(let i=0;i<6;i++)p.cyl(x+u,3.8,.27+.23*i,.047,.96,iron)
 }
 for(const y of [3.41,4.2,4.29])p.box(x,y,1.49,4.33,.055,.07,iron)
 for(let i=-5;i<=5;i++){
  const u=x+i*.39
  p.cyl(u,3.8,1.49,.048,.98,iron)
  for(const s of [-1,1])for(const t of [-1,1])
   p.rod(u,3.82+.37*t,1.49,u+s*.19,3.82,1.49,.036,iron)
 }
}
function house(p,no,c,n,w){
 const floors=no===9?3:2,h=floors*3+.8,trim=no===14?wood:cream
 p.box(0,h/2-1,0,w,h+2,.21,c)
 p.box(0,-.6,.14,w,2.26,.14,'#938271')
 for(const y of [3.21,h-.38,h-.11])p.box(0,y,.21,w+.13,.15,.29,trim)
 if(no===10)for(let i=0;i<7;i++)p.box(0,.71+i*.36,.13,w,.31,.1,'#e5b9a6')
 for(let i=0;i<n;i++){
  const x=w*((i+.5)/n-.5)
  for(let f=0;f<floors;f++){
   const y=1.85+3*f
   if(!f&&i===Math.floor(n/2)){
    p.box(x,1.22,.23,1.7,2.75,.18,wood)
    for(let j=-4;j<=4;j++)p.box(x+j*.17,1.35,.36,.054,2.44,.07,iron)
    if(no===11){
     for(let j=0;j<12;j++){
      const arc=k=>[x+.83*Math.cos(k*Math.PI/12),2.49+.66*Math.sin(k*Math.PI/12),.36]
      p.rod(...arc(j),...arc(j+1),.14,iron)
     }
     p.sign(x,3.67,1.58,4,.55,'Цирюльня',cream,iron)
    }
    continue
   }
   p.box(x,y,.22,1.59,2.08,.15,trim)
   p.box(x,y,.31,1.32,1.84,.05,'#526272',0,0,1)
   p.box(x,y,.36,.075,1.86,.07,trim)
   p.box(x,y+.36,.36,1.36,.073,.07,trim)
   p.box(x,y-1.04,.32,1.78,.11,.32,trim)
   if(no===11&&f)for(const s of [-1,1])p.rod(x+s*.97,y+1.07,.32,x,y+1.48,.32,.14,'#dfcfb6')
   if(no===14&&!f)for(const s of [-1,1])p.box(x+s*.97,y,.3,.48,1.96,.1,'#af803e')
  }
 }
 if(no===7||no===11)rail(p,w/(2*n))
 if(no===10)for(const s of [-1,1])rail(p,s*w/4)
 if(no===14){
  p.box(0,4.65,1.31,w,2.6,.2,wood)
  for(let j=-5;j<=5;j++){
   const u=w*j/11
   p.box(u,4.85,1.45,.51,1.74,.08,'#576970',0,0,1)
   p.box(u,5.32,1.52,.56,.056,.05,wood)
   p.part('pyr',u,5.94,1.56,.52,.28,.19,cream)
  }
  for(const y of [3.31,6.15])p.box(0,y,.86,w+.21,.17,1.8,wood)
  for(const s of [-1,1])p.cyl(s*(w/2-.15),3,1.49,.16,6.32,wood)
 }
 if(no===9){
  p.rod(-w/2,3.53,.55,w/2,3.53,.55,.095,'#efbf4a')
  p.cyl(1-w/2,1.65,.55,.096,3.84,'#efbf4a')
 }
 if(no===7){
  for(let j=0;j<5;j++)p.box(w/8,.32-.14*j,1+.34*j,2.36,.18+.14*j,.38,'#cbbba3')
  for(const s of [-1,1]){
   const x=s<0?-3.35:5
   p.box(x,-.2,2.53,s<0?7.1:3.7,2.34,.39,cream)
   for(let i=-2;i<=2;i++)p.part('hedge',x+i*(s<0?1.25:.63),1.07,2.52,1.62,1.67+.31*Math.sin(i),1.35,leaf)
  }
 }
}
export function krasSouth(art,height,roads){
 art.level('public',880)
 for(const [no,c,n,a] of fronts){
  const [x,z,u,v]=a
  let y=0
  for(let i=0;i<a.length;i+=2)y+=height(a[i],a[i+1])*2/a.length
  art.identify('Красноармейская улица, '+no)
  house(art.place((x+u)/2,y,(z+v)/2,Math.atan2(v-z,u-x)),no,c,n,Math.hypot(u-x,v-z))
 }
 art.identify(null)
 art.level('land',750)
 const line=roads[402][2]
 function edge(z,d){
  let j=0
  while(line[j+3]<z)j+=2
  const slope=(line[j+2]-line[j])/(line[j+3]-line[j+1])
  const x=line[j]+slope*(z-line[j+1])+Math.hypot(1,slope)*d
  return [x,height(x,z),z]
 }
 for(const z of [242,248,261,267,278,310,316,332,339,345,351,356]){
  const p=art.place(...edge(z,-5.3))
  if(z<280||z===345){
   p.cyl(0,3.2,0,.37,6.8,wood)
   if(z<270)for(let i=0;i<6;i++){
    const d=4.2-i*.54
    p.part('spire',0,3.21+i*1.27,0,d,4.8,d,i%2?'#245547':'#356851')
   }
   else for(let i=0;i<5;i++)p.part('stone',Math.sin(i*3)*2,6+Math.cos(i),Math.cos(i*3)*2,5,5.6,5,leaf)
  }
  for(let i=-2;i<=2;i++)p.part('hedge',-.58*i,.68,i,1.96,1.64+.24*Math.sin(i),1.84,z>331?'#843f40':leaf)
 }
 art.level('land',490)
 let last
 for(const z of [235,258,282,306,329,353]){
  const pos=edge(z,-3.64),p=art.place(...pos)
  p.cyl(0,3.82,0,.2,8.1,'#a89d8d')
  p.rod(0,6.4,0,1.34,7.11,.8,.071,iron)
  p.box(1.44,7.09,.86,.74,.13,.28,cream,.53,0,2)
  if(last)for(const d of [-.29,.29]){
   const [x,y,w]=last.map((v,i)=>v-pos[i])
   p.rod(x+d,y+7.62,w,x/2+d,y/2+7.11,w/2,.036,iron)
   p.rod(x/2+d,y/2+7.11,w/2,d,7.62,0,.036,iron)
  }
  last=pos
 }
 art.level('land')
}
