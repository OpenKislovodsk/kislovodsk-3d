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
 shop(4382,8,10,'#b8664a')
 shop(3485,2,0,'#ce7251')
 shop(3484,2,0,'#be6849')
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
