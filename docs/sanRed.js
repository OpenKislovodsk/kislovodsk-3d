// «Красные Камни» со стороны терренкура. Размеры лоджий, рисунок решёток
// и уклон кровли оценены по видам с Санаторной.
const {PI,atan2,hypot,sin,cos}=Math
const white='#faf3dc',cream='#e5c593',iron='#322e30',glass='#425864',sash='#704338'
export function sanRed(art,height,r,p,b){
 art.identify('Санаторий «Красные Камни»')
 for(const id of [1569,1567]){
  const red=id===1569,[,h,floors,,,a]=b[id],step=h/floors,n=a.length/2-1
  let base=0
  for(let i=0;i<n;i++)base+=height(a[i*2],a[i*2+1])/n
  const roof=red?'#7d3036':'#686568'
  art.level('spa',2330)
  const top=art.place(red?868:906,base+h,red?197:226,atan2(17,43))
  if(red){
   top.part('mansard',17.47,.82,-8.62,34.86,1.75,17.48,roof)
   top.part('mansard',39.7,.69,-4.95,20.55,1.46,10.27,roof)
   for(const x of [5,15,28,42]){
    top.box(x,1.7,-5,.95,1.18,.7,'#a55b53')
    top.box(x,2.33,-5,1.1,.13,.84,'#5d5352')
   }
  }else{
   const width=hypot(a[0]-a[2],a[1]-a[3])
   top.part('mansard',width/2,.57,-6.58,width+.24,1.21,13.2,roof)
  }
  // The two wings share one narrow wall. Detail only the exposed upper part.
  for(let e=0;e<n;e++){
   const join=red&&e===5
   if(!red&&e===2)continue
   const i=e*2,x=a[i+2],z=a[i+3],dx=a[i]-x,dz=a[i+1]-z
   const L=hypot(dx,dz),f=art.place(x,base,z,atan2(dz,dx)),{box,rod}=f
   // Allow for the tight bend of the drive just below the south eave.
   const left=!red&&e===3?1.65:!red&&e===4?.36:0
   const right=!red&&e===4?1.65:!red&&e===0?.68:0
   const len=L-left-right,mid=left+len/2
   art.level('spa',1500)
   box(mid,h-.14,.11,len+.13,.26,.34,red?white:'#d8cec0')
   box(mid,h+.016,.15,len+.12,.09,.38,roof)
   if(join)continue
   box(mid,-.21,.046,len,1.52,.13,red?'#97634e':'#a28c75')
   if(red)box(mid,.63,.08,len,.15,.19,cream)
   const count=red?[4,8,2,4,2,0,11][e]:[6,3,0,5,3][e]
   const pitch=len/count
   for(let k=0;k<floors;k++){
    const y=k*step
    for(let j=0;j<count;j++){
     const u=left+pitch*(j+.5)
     const corner=red&&k>0&&((e===3&&j===0)||(e===4&&j===count-1))
     const lodge=red&&k>0&&((e===1&&[2,5].includes(j))||(e===3&&j===2)||(e===6&&[2,5,8].includes(j)))
     const balcony=lodge||corner
     const framed=red&&(balcony||e===4||e===3||j%3===1)
     const w=Math.min(pitch*.64,balcony?2.39:framed?2.03:1.56)
     const sill=balcony?.38:1.04,H=2.89-sill,v=y+sill+H/2
     art.level('spa',1500)
     if(framed)box(u,v,.046,w+.36,H+.31,.13,cream)
     box(u,v,.124,w+.11,H+.11,.09,sash)
     box(u,v,.178,w,H,.039,glass,0,0,(j*7+k*3+e)%5<2?1:0)
     if(!balcony)box(u,y+sill-.055,.163,w+.25,.12,.27,framed?white:'#d0c1aa')
     art.level('spa',775)
     for(const t of (w>1.9?[-.167,.167]:[0]))box(u+t*w,v,.213,.058,H,.053,sash)
     box(u,y+2.46,.213,w,.066,.059,sash)
     if(framed&&!balcony){
      box(u,y+3.06,.14,w+.55,.117,.25,white)
      box(u,y+2.95,.138,.27,.37,.19,cream)
     }
     if(!balcony)continue
     const A=corner&&e===3?0:u-pitch*.47,B=corner&&e===4?L:u+pitch*.47
     const d=corner?1.44:1.17,m=(A+B)/2,slab=y+.29
     art.level('spa',1650)
     box(m,slab,d/2,B-A,.22,d+.03,cream)
     box(m,slab-.08,d,B-A,.065,.08,white)
     if(lodge){
      box(m,slab+1.58,.032,B-A-.11,3.08,.042,'#823c44')
      for(const edge of [A,B])box(edge,slab+1.68,d/2,.151,3.38,d,'#a74550')
      if(k===floors-1)box(m,h-.14,d/2,B-A+.2,.24,d+.18,white)
     }
     for(const v of [.23,1.1])box(m,slab+v,d,B-A,.06,.06,iron)
     if(corner){
      const edge=e===3?B:A
      box(edge,slab+1.1,d/2,.05,.06,d,iron)
      for(let j=0;j<6;j++)box(edge,slab+.58,d*j/6,.041,1,.041,iron)
     }
     art.level('spa',775)
     for(let t=0;t<=12;t++){
      const x=A+t*(B-A)/12
      box(x,slab+.59,d,.035,1.02,.038,iron)
      if(t%3===1)for(const s of [-1,1])rod(x,slab+.25,d,x+s*.27,slab+.65,d,.036,iron)
     }
    }
   }
  }
  if(red){
   // Quarter-turn balustrade around the projecting southeast corner.
   const f=art.place(a[8],base,a[9]),lo=atan2(a[9]-a[7],a[8]-a[6])-PI/2,hi=atan2(a[11]-a[9],a[10]-a[8])-PI/2
   for(let k=1;k<floors;k++){
    const y=k*step+.29
    art.level('spa',1650)
    f.cyl(0,y-.013,0,2.88,.215,cream)
    for(let i=0;i<10;i++){
     const a=lo+(hi-lo)*i/10,c=a+(hi-lo)/10
     const x=1.44*cos(a),z=1.44*sin(a)
     for(const v of [.23,1.1])f.rod(x,y+v,z,1.44*cos(c),y+v,1.44*sin(c),.057,iron)
     if(i)f.box(x,y+.59,z,.04,1,.04,iron)
    }
   }
  }
 }
 art.identify(null)
 art.level('land')
}
