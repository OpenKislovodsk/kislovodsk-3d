// South end of Dzerzhinskogo, approximate offsets from the 2025 views.
// n increases towards Gertsena. Positive offsets are on the uphill side.
export function dzSouth(art,h,roads){
 const a=roads[67][2],sand='#bda478',cap='#e0cda7',iron='#263f35'
 function edge(n,d){
  let i=0
  while(i+4<a.length&&-a[i+3]<n)i+=2
  const m=(a[i+2]-a[i])/(a[i+1]-a[i+3]),t=Math.atan2(-1,m)
  return [a[i]+m*(n+a[i+1])-d*Math.sin(t),-n+d*Math.cos(t),t]
 }
 function at(n,d){
  const [x,z,t]=edge(n,d)
  return art.place(x,h(x,z),z,t)
 }
 function span(start,end,d,step,draw){
  const count=Math.ceil((end-start)/step)
  for(let i=0;i<count;i++){
   const [x,z]=edge(start+(end-start)*i/count,d)
   const [u,v]=edge(start+(end-start)*(i+1)/count,d)
   const p=art.place(x,h(x,z),z,Math.atan2(v-z,u-x))
   draw(p,Math.hypot(u-x,v-z),h(u,v)-h(x,z),i)
  }
 }
 // Deep cornice, alternating buttresses and iron panels. Keep the path
 // across the street at z=1 open through the retaining wall.
 art.level('land',620)
 function wall(p,l,dy,i,landing=false){
  const top=2.64,steps=Math.max(1,Math.ceil(Math.abs(dy)/.24))
  for(let k=0;k<steps;k++){
   const x=l*(k+.5)/steps,y=dy*x/l
   p.box(x,y+1.04,0,l/steps+.022,3.16,.69,i%2?sand:'#b69b6c')
   p.box(x,y+2.43,0,l/steps+.04,.15,.87,'#a18960')
   p.box(x,y+top,0,l/steps+.05,.23,1.01,cap)
   p.box(x,y+.16,0,l/steps+.04,.47,.83,'#947f5e')
  }
  // Stone arch and the shadow of the inset panel on the downhill face.
  if(landing)return
  if(l>2.8){
   const u=l/2,v=dy/2
   art.level('land',380)
   p.box(u,v+.75,-.354,1.88,.88,.04,'#a58b62')
   p.part('cyl',u,v+1.17,-.354,1.88,.044,1.88,'#a58b62',0,0,0,Math.PI/2)
   for(let j=0;j<9;j++){
    const a=(j+.5)*Math.PI/9
    p.box(u+.96*Math.cos(a),v+1.17+.96*Math.sin(a),-.398,.154,.343,.16,j%2?cap:'#d4ba90',0,a)
   }
   for(const sign of [-1,1])p.box(u+sign*.96,v+.75,-.398,.154,.9,.16,cap)
   if(i%4===2){
    art.level('trees',540)
    p.part('hedge',u,v+2.94,.29,l*1.12,.84,.96,'#61793d')
   }
   art.level('land',620)
  }
  for(const y of [2.84,3.69])p.rod(0,y,0,l,y+dy,0,.066,iron)
  for(let k=1;k<13;k++){
   const f=k/13
   p.box(l*f,3.29+dy*f,0,.047,1.06+.12*Math.sin(Math.PI*f),.047,iron)
  }
  if(i%2===0){
   p.box(0,1.2,0,.65,3.31,1.04,sand)
   p.box(0,2.85,0,.86,.24,1.21,cap)
  }else p.box(0,3.24,0,.124,1.38,.124,iron)
 }
 // Set the south run back to keep the lower footpath clear. Two flights
 // meet on a level deck over the break in the upper railing.
 span(-25,-15,15.1,3.6,wall)
 span(-15,-13,15.1,3.6,(p,l,dy,i)=>wall(p,l,dy,i,true))
 span(-13,-3,15.1,3.6,wall)
 const [x,z]=edge(-14,15.1),deck=h(x,z)+2.91
 const stair=art.place(x,deck,z)
 stair.box(0,-.16,0,5.32,.32,2.04,cap)
 for(const side of [-1,1]){
  const u=1.55*side,run=8.4,drop=deck-h(x+u,z+side*(1+run))
  const n=24
  for(let j=1;j<=n;j++){
   const v=-drop*j/n,w=side*(1+run*(j-.5)/n)
   const base=h(x+u,z+w)-deck-.48
   stair.box(u,(v+base)/2,w,2.07,v-base,run/n+.008,j%2?cap:'#dbc69e')
  }
  for(const v of [.05,.24,.43,.62,.81])
   stair.rod(side*2.53,v,side,side*2.53,v-drop,side*(1+run),.2,v>.8?cap:sand)
 }
 span(2,88,12.6,3.6,wall)
 // The stop is a succession of low bays on the gradient.
 const red='#762f2a',wood='#95573c'
 span(90,116,12.64,3.3,(p,l,dy,i)=>{
  const y=dy/2
  p.box(l/2,y+1.23,1.38,l+.031,2.88,.17,'#914b40')
  for(const s of [-1,1]){
   p.box(0,1.33,s*1.31,.136,3.12,.136,red)
   p.rod(0,2.12,s*1.31,0,2.73,s*.72,.09,red)
   p.box(l/2,2.72+y,s*1.53,l+.061,.31,.14,red)
   p.box(l/2,2.91+y,s*.79,l+.06,.126,1.67,'#713333',0,0,0,.19*s)
  }
  p.box(l/2,3.09+y,0,l+.06,.084,.19,'#552b2d')
  p.box(l/2,2.65+y,0,1.18,.064,.16,'#fff2c8',0,0,1)
  if(i===2||i===5){
   p.box(l/2,1.52+y,1.23,1.41,1.76,.13,'#49352c')
   p.box(l/2,1.52+y,1.14,1.28,1.63,.081,'#eee8d9')
   for(let j=0;j<7;j++)p.box(l/2,2.12+y-j*.18,1.09,1.04,.05,.03,j?'#9e9682':red)
  }else{
   for(let j=0;j<4;j++)p.box(l/2,y+.48,.47+j*.127,l-.43,.073,.106,wood)
   for(let j=0;j<3;j++)p.box(l/2,y+.64+j*.14,.96,l-.43,.121,.064,wood)
   for(const x of [.49,l-.49])p.box(x,y+.15,.68,.105,.61,.38,iron)
  }
 })
 art.level('trees',635)
 function chestnut(n,d){
  const p=at(n,d),y=5.63+1.07*Math.sin(n)
  p.cyl(0,1.78,0,.43,4.14,'#5d4a38')
  for(const s of [-1,1]){
   p.rod(0,2.08,0,1.33*s,y-.78,.71*s,.23,'#5e4a3c')
   p.part('stone',1.27*s,y-.56,.73*s,4.74,4.52,4.74,s>0?'#526e35':'#62813e')
  }
  p.part('stone',0,y+1.11,0,5.1,4.67,5.72,'#688344')
 }
 for(const n of [-19,-10,6,14,25,34,44,57,69,81])chestnut(n,7.45)
 for(let n=6;n<=84;n+=8)chestnut(n,15.7)
 for(const n of [-7,8,17,28,38,46,58,67,82,94,106])chestnut(n,-7.55)
 for(const [u,v] of [[-11,-4],[5,17],[27,46],[56,69],[80,116]]){
  span(u,v,-7.44,1.63,(p,l,dy)=>{
   p.box(l/2,.39+dy/2,0,l+.04,.91,1.05,'#536932')
   p.part('hedge',l/2,.79+dy/2,0,l*1.68,.55,1.18,'#628237')
  })
 }
 art.level('lamps',590)
 for(const [n,d] of [[-15,7.16],[20,7.16],[49,7.16],[76,7.16],[103,7.16],[86,-7.22],[114,-7.22]]){
  const p=at(n,d)
  p.cyl(0,2.94,0,.137,6.22,iron)
  p.cyl(0,.28,0,.32,.93,iron)
  for(const y of [.71,4.52,5.62,6.02])p.cyl(0,y,0,.223,.11,iron)
  for(const s of [-1,1]){
   for(let j=0;j<7;j++){
    const a=j*Math.PI/14,b=(j+1)*Math.PI/14
    p.rod(1.2*s*Math.sin(a),4.94+.83*Math.cos(a),0,1.2*s*Math.sin(b),4.94+.83*Math.cos(b),0,.075,iron)
   }
   p.rod(0,4.62,0,.84*s,5.52,0,.064,iron)
   p.part('spire',s*1.2,4.87,0,.64,.42,.64,iron)
   p.part('cup',s*1.2,4.48,0,.51,.42,.51,'#fff2d5',0,0,1)
   p.cyl(s*1.2,4.25,0,.39,.085,iron)
  }
 }
 art.level('land')
}
