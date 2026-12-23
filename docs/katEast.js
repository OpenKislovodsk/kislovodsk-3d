// Chernyshevskogo, the old bend of Katykhina and Berezovskaya.
// Scale and detailing of houses seen from the street are approximate.
export function katEast(art,height,r,p,b){
 const {atan2,hypot,round,ceil}=Math
 const chalk='#eee7d5',sand='#c4a984',base='#8c6958',glass='#52646b',metal='#424243',cream='#e6d0a9'
 art.level('land',485)
 const at=(x,z,t)=>art.place(x,height(x,z),z,t)
 function face(id,i,j,col,kind='',depth=0){
  const a=b[id][5],dx=a[j]-a[i],dz=a[j+1]-a[i+1],w=hypot(dx,dz)
  const f=at(a[i]+dx/2,a[i+1]+dz/2,atan2(dz,dx))
  const floors=kind==='loggia'?5:depth?2:b[id][2],h=floors*3.12+.5
  if(depth){
   const up=h-b[id][1]
   f.box(0,h-up/2-.2,-depth/2,w,up+.44,depth,col)
   f.box(0,h,-depth/2,w+.39,.25,depth+.49,'#756054')
   if(kind==='loggia')f.part('mansard',0,h+.66,-depth/2,w+.46,1.19,depth+.36,'#867569')
  }
  f.box(0,h*.47,.067,w,h*1.06,.21,col)
  f.box(0,.07,.17,w,1.6,.21,base)
  f.box(0,h-.16,.2,w+.25,.23,.48,chalk)
  f.box(0,h,.19,w+.38,.13,.65,'#775648')
  const N=Math.max(2,round(w/3.35)),step=w/N
  for(let k=0;k<N;k++){
   const x=step*(k+.5)-w/2
   f.box(x,.28,.31,1.05,.45,.06,'#53453a')
   for(let l=0;l<floors;l++){
    const y=1.95+l*3.12
    if(kind==='loggia'&&l>0&&k%3===1){
     f.box(x,y,.69,step*.94,2.78,1.15,'#dedbd2')
     f.box(x,y+.24,1.33,step*.88,1.8,.13,glass)
     for(let m=-2;m<=2;m++)f.box(x+step*m*.22,y+.24,1.43,.076,1.86,.08,chalk)
     f.box(x,y-.97,1.37,step*.96,.68,.18,'#bebfba')
     f.box(x,y+1.29,.82,step,.14,1.55,chalk)
     continue
    }
    f.box(x,y,.2,1.78,1.97,.18,chalk)
    f.box(x,y,.32,1.53,1.72,.11,glass)
    f.box(x,y,.4,.085,1.77,.065,chalk)
    f.box(x,y+.36,.4,1.57,.084,.06,chalk)
    f.box(x,y-1,.32,1.93,.13,.42,chalk)
    f.box(x,y+1,.27,1.98,.14,.25,chalk)
    if(kind==='bars'){
     for(let m=-4;m<=4;m++)f.box(x+.18*m,y,.47,.03,1.78,.04,metal)
     for(const s of [-1,1])f.rod(x-.74,y+s*.77,.49,x+.74,y-s*.77,.49,.04,metal)
    }
    if(kind==='shutters'){
     for(let m=-4;m<=4;m++)f.box(x+.17*m,y,.48,.16,1.78,.082,'#888b82')
     for(const s of [-1,1])f.box(x,y+s*.58,.54,1.54,.073,.06,'#585f5b')
    }
   }
  }
 }
 face(16343,4,2,chalk)
 face(5437,6,0,cream)
 face(7795,4,2,'#ddc78f')
 face(5431,0,6,'#c1a68b','',7.31)
 face(5430,2,0,'#d8bc9c')
 face(7764,4,2,'#c3995c')
 face(7774,6,4,cream,'bars')
 face(7765,0,6,chalk,'loggia',26.92)
 face(7765,2,0,chalk,'loggia')
 face(16431,4,2,'#d2b878','shutters')
 function run(x,z,X,Z,c,type){
  const dx=X-x,dz=Z-z,L=hypot(dx,dz),n=ceil(L/3.65),w=L/n
  for(let i=0;i<n;i++){
   const k=(i+.5)/n,f=at(x+dx*k,z+dz*k,atan2(dz,dx))
   if(type==='pipe'){
    const h=j=>2.36+height(x+dx*j/n,z+dz*j/n)-height(x+dx*k,z+dz*k)
    f.cyl(-w*.5,h(i)-1.23,0,.09,2.65,'#977f55')
    f.rod(-w*.5,h(i),0,w*.5,h(i+1),0,.15,c)
    continue
   }
   f.box(0,-.08,0,w+.03,.86,.39,base)
   f.box(-w/2,1,0,.32,2.85,.42,c)
   f.box(-w/2,2.44,0,.44,.15,.54,chalk)
   if(type==='garage'||type==='gate'){
    if(type==='garage'){
     f.box(0,.99,-2.42,w,3.26,4.85,'#a15c44')
     f.box(0,2.67,-2.42,w+.12,.2,5.19,metal)
    }
    for(const s of [-1,1]){
     f.box(s*w/4,1.13,.11,w*.45,2.35,.16,c)
     f.box(s*.14,1.02,.23,.064,.31,.09,metal)
     for(const h of [.23,2.03])f.box(s*w/4,h,.23,w*.43,.07,.065,metal)
    }
   }else{
    f.box(0,1,0,w+.035,2.22,.25,c)
    f.box(0,2.15,0,w+.059,.12,.42,'#896e5f')
    if(type==='brick')for(let m=0;m<9;m++){
     f.box(0,.48+m*.18,0,w,.017,.26,'#b89b6c')
     for(let j=-2;j<=2;j++)f.box((j+(m%2)*.5)*w/5,.57+m*.18,0,.014,.16,.27,'#b89b6c')
    }
   }
  }
 }
 run(-803,569,-798,546,'#8e9395','gate')
 run(-812,610,-808,598,'#396755','garage')
 run(-792,592,-797,615,'#a1957f','wall')
 run(-714,681,-700,672,'#dbc059','pipe')
 run(-755,689,-748,691,'#978975','wall')
 run(-748,691,-739,691,'#704339','gate')
 run(-698,726,-707,750,'#e1c485','brick')
 run(-725,774,-736,787,'#548598','gate')
 art.level('land')
}
