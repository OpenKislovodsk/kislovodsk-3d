// Кирова между перекрёстком и двором дома 52.
// Размеры арок, ограды и остекления лоджий приблизительны.
export function kirSouth(art,height,r,p,b){
 const {atan2,hypot,sin,cos,ceil,sqrt,PI}=Math
 const pale='#e7d5ad',trim='#f3ead5',pane='#4f6267',steel='#625954',rail='#747674'
 const place=(x,z,t)=>art.place(x,height(x,z),z,t)
 function span(x,z,u,v,step,draw){
  const len=hypot(u-x,v-z),n=ceil(len/step),t=atan2(v-z,u-x)
  for(let i=0;i<n;i++){
   const a=(i+.5)/n
   draw(place(x+(u-x)*a,z+(v-z)*a,t),len/n,i)
  }
 }
 function face(id,i,j){
  const a=b[id][5]
  let base=0
  for(let k=0;k<a.length-2;k+=2)base+=height(a[k],a[k+1])
  return art.place(a[i],base/(a.length/2-1),a[i+1],atan2(a[j+1]-a[i+1],a[j]-a[i]))
 }
 art.level('land',425)
 // Pedestrian barriers stop short of the crossing and the parking apron.
 for(const side of [-1,1]){
  const a=r[1109][2],t=atan2(a[13]-a[15],a[12]-a[14])
  const point=z=>[a[12]+(z-a[13])*(a[12]-a[14])/(a[13]-a[15])-3.91*side*sin(t),z+3.91*side*cos(t)]
  span(...point(-1177),...point(-1191),2.06,(f,w)=>{
   for(const y of [.24,.96])f.box(0,y,0,w+.018,.055,.058,rail)
   for(const s of [-1,1]){
    f.box(s*w/2,.39,0,.068,1.31,.076,rail)
    f.rod(-s*w/2,.24,0,s*w/2,.96,0,.045,rail)
   }
  })
 }
 // Screen the regular window texture with the continuous stucco facade.
 const hall=face(2544,2,0)
 const a=b[2544][5],l=hypot(a[2]-a[0],a[3]-a[1]),h=b[2544][1]
 hall.box(l/2,(h-1)/2,.068,l+.02,h+1,.124,'#e0c8a1')
 hall.box(l/2,h-.15,.18,l+.24,.29,.41,'#866a51')
 hall.box(l/2,h-.4,.13,l,.16,.28,trim)
 for(let i=0;i<8;i++){
  const f=hall.frame((i+.5)*l/8,h-5.61,.143)
  const y=3.78,radius=1.35
  f.box(0,3.085,0,2*radius,1.405,.05,pane)
  for(let j=0;j<14;j++){
   const t=PI*j/14,u=PI*(j+1)/14
   const x=-radius+(j+.5)*radius/7,dy=sqrt(radius*radius-x*x)
   f.box(x,y+dy/2,0,radius/7+.014,dy,.046,pane)
   f.rod(radius*cos(t),y+radius*sin(t),.055,radius*cos(u),y+radius*sin(u),.055,.108,trim)
  }
  for(const s of [-1,1]){
   f.box(radius*s,3.1,.05,.106,1.48,.095,trim)
   f.box(.66*s,3.64,.04,.058,2.47,.07,trim)
  }
  f.box(0,3.74,.046,.09,2.78,.085,trim)
  f.box(0,y,.06,2.76,.082,.078,trim)
  f.box(0,2.37,.06,2.98,.145,.17,trim)
 }
 function panel(f,w){
  f.box(0,.97,0,w+.035,2.88,.115,'#e1d29c')
  f.box(0,.05,0,w+.032,.62,.19,'#8f806d')
  f.box(0,2.43,0,w+.042,.11,.18,'#b9a774')
  f.box(-w/2,1.02,0,.123,3.02,.19,'#c6b481')
  for(let j=-4;j<=4;j++)f.box(w*j/9,1.35,.07,.034,2.09,.044,'#c8b684')
 }
 span(241,-1248.95,229.52,-1211.28,2.26,panel)
 span(229.52,-1211.28,222.24,-1173.8,2.26,panel)
 span(255.61,-1302.17,242.44,-1254.22,2.26,panel)
 // Leave the mapped driveway open between the two sliding gate leaves.
 for(const [x,z] of [[241,-1248.95],[242.44,-1254.22]]){
  const f=place(x,z,.292)
  f.box(0,1,0,.28,3.33,.28,steel)
  f.box(0,2.68,0,.34,.12,.34,'#74675b')
  for(const y of [.18,2.31])f.box(1.27,y,0,2.54,.085,.084,steel)
  for(let k=1;k<=12;k++)f.box(k*.21,1.26,0,.052,2.18,.052,steel)
  f.rod(.06,.21,0,2.5,2.3,0,.057,steel)
 }
 const booth=place(251,-1246,.292)
 booth.box(0,1,0,2.6,3.48,2.78,pale)
 booth.box(0,2.78,0,3.1,.22,3.22,'#734936')
 booth.box(0,1.67,-1.41,2.13,1.16,.102,pane)
 booth.box(0,1.67,-1.5,.08,1.16,.065,trim)
 booth.box(-1.31,1.22,.02,.11,2.43,1.24,steel)
 // Western verge and domestic gas main.
 span(211,-1227,217.4,-1250,3.4,(f,w,i)=>{
  f.cyl(-w/2,.81,0,.091,2.18,'#81735c')
  f.rod(-w/2,1.87,0,w/2,1.87,0,.125,'#d6ad48')
  f.box(0,.42,.63,w+.1,1.06,.85,i%2?'#486536':'#52713c')
 })
 const flats=face(2753,6,4),pitch=b[2753][1]/b[2753][2]
 for(const x of [4.35,21.5])for(let j=1;j<b[2753][2];j++){
  const f=flats.frame(x,j*pitch,0)
  const [u,y,v]=f.world(0,0,1)
  if(y<height(u,v))continue
  if(j===b[2753][2]-1)f.box(0,pitch-.1,.75,4.57,.21,1.49,trim)
  f.box(0,.07,.75,4.48,.22,1.46,'#c4beb1')
  f.box(0,.62,1.31,4.29,1.08,.15,'#e3ded0')
  f.box(0,1.98,1.31,4.24,1.64,.074,j%3?pane:'#798a90')
  for(const s of [-1,1])f.box(s*2.16,1.47,.69,.145,2.94,1.36,trim)
  for(let i=-2;i<=2;i++)f.box(i*.84,1.99,1.35,.061,1.66,.065,trim)
  for(const y of [1.15,2.81])f.box(0,y,1.35,4.29,.059,.074,trim)
 }
}
