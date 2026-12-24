// Западный участок Кутузова. Размеры и отделка приблизительны, по панорамам.
export function kutWest(art,height,r,p,b){
 const white='#eee7d7',brick='#a95740',brown='#633a2f',green='#326451',iron='#453c36'
 const {hypot,ceil,atan2,PI}=Math
 art.level('land',450)
 // Отступ от оси тротуара наружу. Положительная локальная Z смотрит на улицу.
 function run(id,start,end,kind,color){
  const a=p[id][2],side=id===815?1:-1
  let i=a.indexOf(id===815?-1673:-1667)
  function point(x){
   while(a[i+2]<x)i+=2
   const dx=a[i+2]-a[i],dz=a[i+3]-a[i+1],d=side*1.52/hypot(dx,dz)
   return [x-d*dz,a[i+1]+(x-a[i])*dz/dx+d*dx]
  }
  const n=ceil((end-start)/(start<-1610?1.34:2.05))
  let [x,z]=point(start)
  for(let j=1;j<=n;j++){
   const [u,v]=point(start+(end-start)*j/n),w=hypot(u-x,v-z)
   const f=art.place((x+u)/2,height((x+u)/2,(z+v)/2),(z+v)/2,atan2(v-z,u-x)+(side>0?PI:0))
   const h=kind==='stone'?2.65:kind==='white'?1.66:2.05
   if(kind==='gate'||kind==='sheet'){
    f.box(0,.9,0,w+.02,2.26,.1,color)
    for(let k=0;k<10;k++)f.box(w*(k-4.5)/10,.98,.068,.062,2.08,.045,color)
    for(const y of [.19,1.9])f.box(0,y,.1,w,.075,.055,iron)
    f.box(-w/2,.92,.05,.1,2.35,.17,iron)
    if(kind==='gate'){
     f.box(w/2-.18,1.01,.16,.23,.06,.09,iron)
     f.box(0,2.09,0,w+.1,.12,.31,color)
    }
   }else{
    f.box(0,h/2-.28,0,w+.04,h+.56,.32,color)
    f.box(0,h,.01,w+.05,.11,.44,kind==='stone'?'#76373c':color)
    if(kind==='white'){
     f.box(-w/2,.7,0,.39,2.19,.45,brick)
     f.box(-w/2,1.81,0,.48,.12,.53,white)
     f.box(0,.19,.16,w,.32,.07,'#afa69a')
    }else{
     const stone=kind==='stone',rows=stone?6:kind==='block'?6:10
     const joint=stone?'#73665b':kind==='block'?'#87827b':'#cead90'
     for(let k=0;k<rows;k++){
      const y=h*k/rows
      f.box(0,y,.163,w,.019,.012,joint)
      for(let m=0;m<3;m++)f.box(w*((m+(k%2?.25:.75))/3-.5),y+h/(2*rows),.163,.018,h/rows,.012,joint)
     }
    }
   }
   x=u;z=v
  }
 }
 run(826,-1666,-1656,'white',white)
 run(826,-1619,-1608,'stone','#a99580')
 run(826,-1608,-1586,'stone','#a99580')
 // Правая сторона, с проёмами у поперечного прохода и боковой улицы.
 for(const [x,u,type,c] of [
  [-1671,-1666,'brick',brick],[-1666,-1664,'gate',brown],[-1664,-1653,'brick',brick],
  [-1648,-1640,'sheet','#82928b'],[-1640,-1638,'gate',green],[-1638,-1632,'sheet',green],
  [-1616,-1607,'brick',brick],[-1607,-1596,'brick',brick],[-1596,-1583,'brick',brick],
  [-1559,-1538,'block','#b4b1a9'],[-1523,-1512,'brick','#e5cca6'],
  [-1512,-1511,'gate',green],[-1511,-1495,'brick','#e5cca6'],
  [-1463,-1460,'gate',brown],[-1460,-1446,'white',white]
 ])run(815,x,u,type,c)

 // № 38. Длинная грань контура вдоль улицы.
 const [,h,,,,a]=b[7330],dx=a[2]-a[4],dz=a[3]-a[5],w=hypot(dx,dz)
 let y=0
 for(let i=0;i<a.length-2;i+=2)y+=height(a[i],a[i+1])
 const f=art.place((a[2]+a[4])/2,y/(a.length/2-1),(a[3]+a[5])/2,atan2(dz,dx))
 f.box(0,h/4-.65,.06,w,h/2+1.3,.17,'#d7b78c')
 f.box(0,h*.75,.06,w,h/2,.17,'#a09e99')
 for(const v of [h/2,h-.1])f.box(0,v,.16,w+.15,.17,.38,white)
 for(let i=-4;i<=4;i++)for(const v of [1.87,5.1]){
  if(!i&&v<3)continue
  const x=i*w/9
  f.box(x,v,.18,1.64,1.86,.11,white)
  f.box(x,v,.25,1.44,1.65,.07,'#445664')
  f.box(x,v,.3,.07,1.65,.05,white)
  f.box(x,v-.92,.25,1.8,.1,.37,white)
 }
 f.box(0,1.45,.21,1.55,2.31,.15,brown)
 for(let k=0;k<3;k++)f.box(0,-.32-k*.15,1+k*.3,2.5,1.34,1.76+k*.6,'#aaa095')
 for(const x of [-1.13,1.13])f.box(x,1.59,1.65,.095,2.55,.095,iron)
 f.box(0,2.98,1.07,2.92,.17,2.19,'#ae3828',0,0,0,.16)
}
