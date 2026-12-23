// Клары Цеткин. Привязка к контурам домов, размеры деталей оценочные.
export function zetMid(art,height,r,p,b){
 const {hypot,atan2,ceil}=Math
 const white='#f7f2e6',iron='#373b3d',glass='#536877',stone='#a99b87',brown='#734739'
 const at=(x,z,t)=>art.place(x,height(x,z),z,t)
 art.level('land',520)
 function edge(id,i,reverse=false){
  const a=b[id][5],x=a[i],z=a[i+1],u=a[i+2],v=a[i+3]
  return [at((x+u)/2,(z+v)/2,atan2(v-z,u-x)+(reverse?Math.PI:0)),hypot(u-x,v-z)]
 }
 function house(id,i,n,levels,color){
  const [f,w]=edge(id,i,id!==14515),h=levels*3.12+.48
  f.box(0,h/2-.6,.06,w,h+1.2,.18,color)
  f.box(0,-.32,.16,w,1.6,.16,stone)
  f.box(0,h,.24,w+.22,.19,.62,white)
  for(let k=0;k<levels;k++)for(let j=0;j<n;j++){
   const x=w*((j+.5)/n-.5),y=2+k*3.12
   const balcony=levels===4&&j%4===1,d=balcony?1.05:.22,l=balcony?3.28:1.56
   if(balcony){
    f.box(x,y-.88,.62,l,.89,1.12,'#d9c3a6')
    f.box(x,y-.06,.58,l-.14,1.96,1,glass)
    f.box(x,y+1.12,.62,l+.14,.18,1.22,white)
   }
   f.box(x,y,d,l,1.84,.14,white)
   f.box(x,y,d+.08,l-.22,1.61,.09,glass)
   for(let m=1;m<(balcony?4:2);m++)f.box(x+l*(m/(balcony?4:2)-.5),y,d+.15,.07,1.7,.06,white)
   f.box(x,y+.42,d+.15,l,.075,.07,white)
   f.box(x,y-.93,d+.12,l+.19,.12,.29,white)
  }
  return [f,w]
 }
 const [cream,w]=house(11766,14,8,2,'#e7d1a7')
 cream.part('mansard',0,7.99,-3.1,w+.38,2.78,7.42,brown)
 for(let x of [-9,-3,3,9]){
  cream.box(x,7.58,.01,1.66,1.55,1.12,white)
  cream.box(x,7.6,.59,1.38,1.2,.07,glass)
  cream.part('pyr',x,8.7,.04,2,.82,1.45,brown)
 }
 const [brick,width]=house(14515,4,4,1,'#b09e7b')
 brick.box(0,3.72,.18,width+.32,.28,.85,brown)
 house(11767,0,3,1,'#af5841')
 house(1666,2,12,4,'#dec59c')
 function garage(f,w,c){
  f.box(0,1.06,0,w,3.38,.24,'#d9d4c3')
  f.box(0,2.8,.11,w+.11,.19,.58,iron)
  for(let s of [-1,1]){
   f.box(s*w*.224,1.14,.16,w*.44,2.39,.14,c)
   f.box(s*.16,1.21,.26,.07,.31,.07,iron)
  }
 }
 for(let id of [14522,14525,14526]){
  const [f,l]=edge(id,0)
  for(let s of [-1,1])garage(f.frame(s*l/4,0,0),l/2,'#bdbcb0')
 }
 function row(x,z,u,v,step,draw){
  const l=hypot(u-x,v-z),n=ceil(l/step)
  for(let i=0;i<n;i++){
   const t=(i+.5)/n
   draw(at(x+t*(u-x),z+t*(v-z),atan2(v-z,u-x)),l/n,i)
  }
 }
 function wall(h,c,bars=false){
  return (f,l,i)=>{
   f.box(0,h/2-.36,0,l+.03,h+.72,.39,c)
   f.box(0,h,0,l+.04,.095,.49,white)
   if(c===stone)for(let k=0;k<3;k++)
    f.box((k-1)*l/3,h-.24,0,l/3-.04,.29,.415,[stone,'#b2a38f','#948777'][(k+i)%3])
   if(!bars)return
   f.box(-l/2,.97,0,.35,2.6,.41,c===stone?'#dfcea9':iron)
   f.box(-l/2,2.3,0,.45,.12,.51,white)
   for(let y of [h+.16,1.89])f.box(0,y,0,l,.068,.066,iron)
   for(let k=1;k<12;k++)f.box(l*(k/12-.5),1.05+h/2,0,.038,2.1-h,.038,iron)
  }
 }
 function gate(x,z,u,v,c){
  row(x,z,u,v,5,(f,l)=>{
   for(let k=0;k<18;k++)f.box(l*((k+.5)/18-.5),.94,0,l/18-.014,2.18,.14,c)
   for(let s of [-1,1])f.box(s*l/2,1,0,.32,2.62,.4,stone)
   for(let y of [.36,1.7])f.box(0,y,0,l,.078,.19,iron)
  })
 }
 row(307,-1058,301,-1024,3,wall(.33,'#81786d',true))
 row(278,-1001,275,-983,2.5,wall(.91,stone))
 row(274.5,-980,272,-966,2.5,wall(.91,stone))
 const stairs=at(275,-981.5,-1.4)
 for(let i=0;i<6;i++)stairs.box(0,.09*i-.13,-i*.34,2.72,.18*i+.54,.36,'#c6bca9')
 const board=at(276,-992,-1.4)
 for(let x of [-1.44,1.44])board.box(x,1.62,0,.1,3.4,.12,iron)
 board.box(0,3.04,0,4.35,2.14,.19,white)
 board.box(-1.08,3.04,.11,1.96,1.94,.08,'#317989')
 for(let i=0;i<3;i++)board.box(.98,3.54-i*.43,.12,1.8-i*.26,.17,.07,i?iron:'#b64e35')
 row(284,-939,281,-920,3,wall(.83,stone,true))
 row(281,-920,280,-907,3,wall(.83,stone,true))
 row(266,-866,270,-861,2.6,wall(.84,stone))
 gate(270,-861,273.4,-857.6,'#953b35')
 row(273.4,-857.6,287,-844,2.6,wall(.84,stone))
 row(320,-817,338,-805,4.4,(f,l)=>garage(f.frame(0,0,0,Math.PI),l,'#828787'))
 row(333,-828,372,-802,2.7,wall(.72,'#e3bbb1'))
 row(376,-772,391,-753,2.8,wall(1.8,stone))
 gate(391,-753,394,-749.2,brown)
 row(394,-749.2,413,-725,2.8,wall(1.8,stone))
 row(388,-781,422,-739,2.6,wall(.67,white))
}
