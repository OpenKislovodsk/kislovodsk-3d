// Северная дуга «Источника». Пропорции окон и ритм простенков приближённые.
export function gorSouth(art,height,r,p,b){
 const [layer,h,floors,,,a]=b[1642],{hypot,ceil,atan2,round}=Math
 const stone='#e8dfca',baseStone='#baa98d',trim='#f6f0df',metal='#49382d'
 const glass=['#514e44','#625e4f','#484946','#59574d']
 // Keep a common floor datum with scene.buildings across the steep grade.
 let base=0
 for(let i=0;i<a.length-2;i+=2)base+=height(a[i],a[i+1])
 base/=a.length/2-1
 const step=h/floors
 art.level(layer,460)
 for(let i=50;i<78;i+=2){
  const x=a[i],z=a[i+1],dx=a[i+2]-x,dz=a[i+3]-z
  const angle=atan2(dz,dx),len=hypot(dx,dz)
  const count=ceil(len/4.2),w=len/count
  for(let j=0;j<count;j++){
   const t=(j+.5)/count,u=x+t*dx,v=z+t*dz
   const ground=height(u,v)
   const first=round((ground-base)/step),y=base+first*step
   const g=art.place(u,y,v,angle)
   const panel=w-.48,lights=w>3.2?4:3
   // A continuous facing hides the exposed foundation on the downhill side.
   g.box(0,step-1,-.05,w+.026,2*step+2,.12,stone)
   g.box(0,-.93,-.17,w+.018,2.42,.16,baseStone)
   g.box(0,.29,-.19,w,.1,.22,trim)
   for(let level=0;level<2;level++){
    const bottom=level*step+.43,top=(level+1)*step-.25
    const centre=(bottom+top)/2,H=top-bottom
    g.box(0,centre,-.139,panel,H,.066,glass[(i+j+level)%4])
    for(let k=0;k<=lights;k++){
     const d=panel*(k/lights-.5)
     g.box(d,centre,-.2,(k===0||k===lights) ? .099 : .051,H+.09,.088,metal)
    }
    for(const sy of [bottom,top-.45,top])g.box(0,sy,-.198,panel+.085,.061,.091,metal)
    g.box(0,bottom-.097,-.186,panel+.21,.089,.269,trim)
    g.box(0,top+.129,-.134,w+.03,.12,.175,baseStone)
    g.box(0,top+.24,-.157,w+.03,.118,.239,trim)
   }
   for(const side of [-1,1]){
    const d=side*(w/2-.098)
    g.box(d,step+.09,-.158,.204,2*step-.34,.21,stone)
    for(let k=1;k<10;k++)g.box(d,k*step/5+.19,-.265,.2,.017,.018,baseStone)
   }
   g.box(0,2*step+.09,-.216,w+.072,.15,.389,trim)
   g.box(0,2*step+.176,-.222,w+.087,.035,.424,metal)
  }
 }
 art.level('land')
}
