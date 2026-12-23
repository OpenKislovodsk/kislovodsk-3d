// 40 Let Oktyabrya. Dimensions of the frames and masonry are approximate.
export function oktFront(art,height,r,p,b){
 const {atan2,hypot,round}=Math
 const ivory='#f2eee3',glass='#526a74',iron='#414849',stone='#938477',blue='#265992'
 art.level('land',560)
 function edge(id,i,j){
  const a=b[id][5],dx=a[j]-a[i],dz=a[j+1]-a[i+1]
  const x=a[i]+dx/2,z=a[i+1]+dz/2
  return [art.place(x,height(x,z),z,atan2(dz,dx)),hypot(dx,dz),b[id][1],b[id][2]]
 }
 function house(id,i,j,col,loggias){
  const [f,w,h,N]=edge(id,i,j),n=round(w/3.56),s=w/n,step=h/N
  f.box(0,h*.48,.027,w,h*.996,.21,col)
  f.box(0,.1,.13,w,1.68,.26,stone)
  f.box(0,h-.17,.13,w+.23,.28,.49,ivory)
  for(let j=0;j<n;j++){
   const u=(j+.5)*s-w/2
   f.box(u,.46,.29,1.18,.48,.09,iron)
   for(let k=0;k<N;k++){
    const y=step*(k+.56)
    if(loggias&&k>0&&j%4===1){
     f.box(u,y-.3,.7,2.96,2.66,1.29,ivory)
     f.box(u,y-.98,1.39,2.94,.92,.12,(k+j)%3?'#dcd6c4':'#cec4ad')
     f.box(u,y+.21,1.39,2.76,1.41,.12,glass)
     for(const d of [-.7,0,.7])f.box(u+d,y+.21,1.47,.064,1.46,.06,ivory)
     f.box(u,y+1.09,.77,3.14,.13,1.67,'#a5a59e')
    }else{
     f.box(u,y,.16,1.8,1.77,.14,ivory)
     f.box(u,y,.25,1.59,1.56,.09,glass)
     f.box(u+.19,y,.316,.074,1.6,.052,ivory)
     f.box(u,y-.88,.27,1.91,.105,.42,'#e4dece')
    }
   }
  }
 }
 house(1609,0,8,'#ddd5bc',true)
 house(1600,0,6,'#d3bda6',true)
 house(1614,0,10,'#e0cdb5',false)
 house(2394,2,0,'#dab579',false)
 function shop(id,i,j,col){
  const [f,w,h]=edge(id,i,j),n=round(w/3.31),s=w/n
  f.box(0,h*.47,.05,w,h+.36,.28,col)
  f.box(0,.04,.16,w,1.19,.43,stone)
  f.box(0,h-.09,.22,w,.16,.55,'#674d44')
  f.box(0,3.17,.63,w,.14,1.39,'#75675d',0,0,0,.11)
  for(let k=0;k<n;k++){
   const x=(k+.5)*s-w/2
   f.box(x,1.55,.23,s-.18,2.65,.21,iron)
   f.box(x,1.55,.36,s-.39,2.45,.11,glass)
   for(const u of [-.49,.49])f.box(x+u,1.55,.44,.074,2.48,.05,iron)
   f.box(x,2.18,.44,s-.25,.07,.07,iron)
   if(h>5){
    f.box(x,5,.22,1.92,1.78,.19,'#643c32')
    f.box(x,5,.34,1.71,1.6,.094,glass)
    f.box(x,5,.4,.066,1.63,.066,ivory)
    f.box(x,4.1,.31,2,.13,.39,'#d5b197')
   }
  }
 }
 // Local positive x points west along the street.
 function pane(f,x,y,z,w,h,c){
  f.box(x,y,z,w,h,.13,c)
  f.box(x,y,z+.077,w-.19,h-.19,.06,glass)
  f.box(x,y,z+.13,.064,h,.06,c)
  f.box(x,y+h*.21,z+.13,w,.06,.06,c)
 }
 function stairs(f,x,c){
  for(let i=0;i<19;i++){
   const u=x+i*.27,y=(i+1)*.178
   f.box(u,y,.94,.29,.105,1.13,c)
   if(i%3===0)f.box(u,y+.47,1.47,.045,.97,.045,c)
  }
  for(const d of [.44,1.47]){
   f.rod(x,.085,d,x+4.86,3.29,d,.14,c)
   f.rod(x,1.12,d,x+4.86,4.33,d,.064,c)
  }
  f.box(x+5.65,3.36,.91,1.37,.14,1.27,c)
  f.box(x+5.65,4.33,1.47,1.6,.055,.055,c)
  f.box(x+6.27,2.11,1.47,.085,4.4,.085,c)
 }
 {
  const [f,w]=edge(4382,8,10)
  f.box(0,3.12,.05,w,7.05,.28,'#a4543d')
  f.box(-8.7,1.26,.21,8.19,4,.16,'#ddbd77')
  f.box(-8.7,4.95,.33,8.24,3.16,.47,ivory)
  for(const x of [-11.6,-9.6,-7.6,-5.6]){
   pane(f,x,1.53,.33,1.54,1.79,ivory)
   pane(f,x,5.11,.62,1.94,2.72,ivory)
  }
  for(const x of [-3.1,-.12,2.8,6.3,10.1]){
   pane(f,x,1.55,.24,1.88,2.69,iron)
   pane(f,x,5.09,.24,1.68,1.78,ivory)
  }
  f.box(-8.7,6.69,.47,8.51,.18,1.29,stone)
  f.box(8.53,6.72,1.02,8.44,.23,2.41,iron)
  f.box(8.53,3.32,.95,8.44,.19,2.15,iron)
  for(const x of [4.5,8.6,12.52])f.box(x,3.23,1.92,.104,7,.104,iron)
  for(let j=0;j<=27;j++)f.box(4.47+j*.3,3.89,1.92,.05,.98,.05,iron)
  f.box(8.54,4.39,1.92,8.28,.06,.06,iron)
  stairs(f,-12.22,ivory)
  stairs(f,5.3,iron)
  const kiosk=f.frame(-21.05,0,-.12,-.03)
  kiosk.box(0,1.3,-3,15.95,4.24,6,ivory)
  kiosk.box(0,3.43,-2.72,16.17,.21,6.94,stone)
  for(const x of [-5,-2.52,2.71,5.2])pane(kiosk,x,1.62,.085,2.31,2.57,iron)
  kiosk.box(0,1.21,.09,2.73,3.04,.14,'#753d32')
 }
 {
  const [f,w]=edge(3485,2,0),brick='#ba6246',dark='#503d38'
  f.box(0,5.08,-9.43,w+.33,11.42,19.38,brick)
  f.part('mansard',0,11.76,-9.43,w+.76,2.04,19.81,dark)
  f.box(0,3.37,.9,w+.26,.24,2.07,iron,0,0,0,.085)
  for(let i=0;i<6;i++){
   const x=(i-2.5)*w/6
   pane(f,x,1.57,.37,2.71,2.8,iron)
   for(const y of [5.13,8.57])pane(f,x,y,.37,1.69,2.17,dark)
   f.box(x,11.14,-.68,1.53,1.56,1.88,brick)
   f.box(x,11.91,-.7,1.76,.14,2.21,dark)
   pane(f,x,11.19,.33,1.06,1.14,dark)
  }
  for(const side of [-1,1]){
   const wall=f.frame(side*(w/2+.17),0,-9.43,-side*Math.PI/2)
   for(const y of [5.13,8.57])for(const x of [-6,0,6])pane(wall,x,y,.05,1.47,1.92,dark)
  }
 }
 {
  const [f,w]=edge(3484,2,0),cream='#e9d9b0',wood='#72513c'
  f.box(0,3.09,.03,w,7.35,.34,cream)
  f.box(0,6.68,.23,w+.35,.23,.62,ivory)
  for(const x of [-7.7,-3.62,3.62,7.7])pane(f,x,1.56,.28,1.71,1.98,ivory)
  for(const x of [-3.62,0,3.62])pane(f,x,4.98,.28,1.68,2.07,ivory)
  f.box(0,1.11,.28,1.94,2.23,.14,wood)
  f.part('cyl',0,2.2,.28,1.93,.14,1.93,wood,0,0,0,Math.PI/2)
  for(const side of [-1,1]){
   f.box(side*1.03,1.1,.35,.17,2.2,.27,ivory)
   const bay=f.frame(side*7.5,0,.15)
   bay.box(0,4.95,.55,3.58,2.94,1.32,cream)
   pane(bay,0,5.15,1.24,3.52,2.35,wood)
   bay.box(0,6.49,.67,3.96,.24,1.81,wood)
   for(const d of [-1,1])pane(bay.frame(1.81*d,0,.62,-d*Math.PI/2),0,5.15,.02,1.24,2.35,wood)
   f.rod(0,7.52,.31,side*2.16,6.39,.31,.2,ivory)
  }
  for(let i=0;i<16;i++){
   const t=(i+.5)*Math.PI/16
   f.box(1.03*Math.cos(t),2.2+1.03*Math.sin(t),.35,.17,.21,.27,ivory,0,t)
  }
 }
 shop(3473,6,4,ivory)
 // Market perimeter follows the changing street gradient in short sections.
 function run(x,z,X,Z,kind){
  const dx=X-x,dz=Z-z,len=hypot(dx,dz),n=Math.ceil(len/2.58),w=len/n
  for(let i=0;i<n;i++){
   const a=x+dx*(i+.5)/n,c=z+dz*(i+.5)/n
   const f=art.place(a,height(a,c),c,atan2(dz,dx))
   if(kind==='gate'){
    f.box(-w/2,1.17,0,.15,2.83,.13,blue)
    for(let k=-5;k<=5;k++)f.box(k*w/11,1.26,0,.044,2.31,.061,blue)
    for(const y of [.22,2.24])f.box(0,y,0,w+.04,.085,.083,blue)
    continue
   }
   f.box(0,.78,0,w+.055,2.98,.32,kind==='brick'?'#e0dbcc':'#aba9a0')
   f.box(-w/2,.83,0,.27,3.02,.44,'#c2bbae')
   f.box(0,2.34,0,w+.07,.16,.53,'#aca99e')
   if(kind==='brick')for(let k=0;k<9;k++)f.box(0,.31+.21*k,-.171,w,.018,.026,'#bfb8ac')
  }
 }
 run(-803,-1131,-766,-1119,'concrete')
 run(-748,-1113,-703,-1098,'brick')
 run(-703,-1098,-677,-1089,'brick')
 run(-677,-1089,-660,-1083.5,'gate')
 const [roof,L,H]=edge(4304,2,0)
 roof.box(0,H+.09,-1.55,L+.38,.18,4.19,'#dfdfd6',0,0,0,.085)
 art.level('land')
}
