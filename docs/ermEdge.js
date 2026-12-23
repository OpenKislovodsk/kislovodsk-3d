// Ермолова и начало Березовской. Отделка и размеры проёмов приблизительные.
export function ermEdge(art,height,r,p,b){
 const {atan2,hypot,PI}=Math
 const trim='#f5efe1',glass='#4d626d',iron='#494945',red='#963d34',pink='#efc1b8'
 const at=(x,z,t)=>art.place(x,height(x,z),z,t)
 function edge(id,i,j){
  const a=b[id][5],x=a[i],z=a[i+1],dx=a[j]-x,dz=a[j+1]-z
  return [at(x+dx/2,z+dz/2,atan2(dz,dx)),hypot(dx,dz)]
 }
 function verge(z,d){
  const a=r[161][2]
  let i=0
  while(a[i+3]>z)i+=2
  const dx=a[i]-a[i+2],dz=a[i+1]-a[i+3],l=hypot(dx,dz)
  return at(a[i]+dx*(z-a[i+1])/dz-d*dz/l,z+d*dx/l,atan2(dz,dx)+(d>0?PI:0))
 }
 function pane(f,x,y,h=1.55){
  f.box(x,y,.14,1.52,h+.2,.1,trim)
  f.box(x,y,.21,1.33,h,.06,glass)
  f.box(x,y,.25,.068,h,.04,trim)
  if(h>1)f.box(x,y+.37,.25,1.35,.07,.04,trim)
  f.box(x,y-h/2-.1,.2,1.68,.1,.32,trim)
 }
 art.level('land',490)
 function front(id,i,j,n,c,base,stone=false){
  const [f,w]=edge(id,i,j),h=n*3.06+base
  if(n>b[id][2]){
   f.box(0,4.96,-3.5,w,3.42,7,c)
   f.box(0,h,-3.5,w+.32,.22,7.35,'#786860')
  }
  f.box(0,h/2-.6,0,w,h+1.2,.2,c)
  f.box(0,h-.11,.13,w,.21,.34,trim)
  f.box(0,base/2-.59,.06,w,base+1.18,.14,n===4?'#633e34':'#ae9273')
  f.box(0,base,.15,w,.13,.22,trim)
  if(stone)for(let k=0;k<h/.34;k++)f.box(0,k*.34,.11,w,.024,.035,'#948979')
  const cols=Math.floor(w/2.78)
  for(let k=0;k<cols;k++){
   const x=w*((k+.5)/cols-.5)
   if(base>1) pane(f,x,.63,.49)
   for(let row=0;row<n;row++){
    if(n===4&&row===0&&(k===3||k===cols-4)){
     f.box(x,1.45,.23,1.84,2.9,.26,iron)
     f.box(x,1.43,.38,1.54,2.64,.08,'#794d3a')
     f.box(x,2.03,.44,1.2,.95,.06,glass)
     f.box(x,3.02,.56,2.65,.18,1.14,'#754237')
     for(const u of [-1,1])f.rod(x+u,2.33,.18,x+u,2.95,1,.063,iron)
    }else pane(f,x,base+1.54+row*3.06)
   }
  }
 }
 front(16603,10,8,2,'#e2d8bf',.63,true)
 front(16602,6,0,2,'#ded6c1',.5)
 for(const id of [2718,2725])front(id,4,2,4,pink,1.35)
 for(const id of [6204,6198,6199])front(id,4,2,2,'#dec9aa',.83)
 front(16607,4,2,2,'#c3b6a1',1.24,true)
 front(2743,8,6,2,'#efe0a5',.66)
 front(3405,6,2,3,'#b9b8b1',.56,true)
 function wall(z,d,count,c,gate){
  for(let i=0;i<count;i++){
   const f=verge(z+2.25*i,d),door=i===2||i===3
   f.box(0,.77,0,2.54,2.49,.27,door?gate:c)
   if(door)for(let k=-5;k<=5;k++)f.box(k*.218,1,.15,.042,2,.06,gate)
   else if(z===722)for(let j=0;j<6;j++)for(let k=-1;k<=1;k++)
    f.box(k*.79+(j%2-.5)*.24,.16+j*.33,.14,.75,.29,.09,['#a68b70','#bfaa88','#937c68'][(j+k+1)%3])
   f.box(0,2.05,0,2.55,.12,.39,door?iron:trim)
   f.box(-1.22,.92,0,.24,2.52,.4,c)
  }
 }
 wall(722,6.6,9,'#846e59','#83502f')
 wall(939,6.8,8,'#e6d69d',red)
 function garage(z,d,c){
  const f=verge(z,d)
  f.box(0,1,-1.98,6.67,3.55,4,c)
  f.box(0,2.83,-2,6.9,.18,4.35,iron)
  for(const x of [-1.59,1.59]){
   f.box(x,1.12,.05,2.94,2.56,.14,iron)
   for(const s of [-1,1])f.box(x+s*.71,1.12,.14,1.38,2.47,.08,d<0?'#90544d':'#81786c')
  }
 }
 for(const z of [773,779.2,785.4])garage(z,-7.7,'#ce9485')
 for(const z of [845,851.2,889,905])garage(z,7.4,'#c5ac89')
 const cafe=at(-664.9,666.1,atan2(3,-1)-PI)
 cafe.box(0,1.36,-2.3,9,4.13,4.6,'#96948f')
 cafe.box(0,3.49,-2.3,9.32,.22,4.97,iron)
 for(let j=0;j<9;j++)cafe.box(0,.35*j,.015,9,.035,.05,'#726e66')
 for(const x of [-3,-1,1,3])pane(cafe,x,1.57)
 cafe.box(0,2.87,.67,8.95,.22,1.51,red)
 cafe.box(0,2.72,1.38,8.95,.31,.12,red)
 const [stall]=edge(3406,6,4)
 stall.box(0,2.55,.42,6.22,.16,1.11,'#4c7540')
 stall.box(0,1.49,.05,5.96,1.93,.19,iron)
 stall.box(0,.53,.35,5.85,.99,.68,'#986439')
 for(let i=0;i<8;i++){
  const x=(i-3.5)*.71
  stall.box(x,1.08,.44,.68,.18,.63,'#d6a663')
  for(let j=-1;j<=1;j++)stall.part('stone',x+j*.19,1.22,.44,.22,.21,.29,['#bc4533','#83a445','#efa139'][i%3])
 }
 art.level('land')
}
