// Улица Рубина. Длины оград и отделка приблизительны, фасады по контурам домов.
export function rubMid(art,height,r,p,b){
 const line=r[603][2],wine='#793339',peach='#e6b495',cream='#ede7d9',brick='#b55d43'
 const green='#346952',iron='#493936',gas='#edbc36'
 art.level('land',520)
 // Distances along each straight segment, signed offset from its centre.
 function row(i,d){
  const a=Math.atan2(line[i+3]-line[i+1],line[i+2]-line[i]),s=Math.sin(a),c=Math.cos(a)
  return u=>{
   const x=line[i]+u*c-d*s,z=line[i+1]+u*s+d*c
   return art.place(x,height(x,z),z,a+(d>0?Math.PI:0))
  }
 }
 function wall(at,start,end,col){
  const n=Math.ceil((end-start)/2.7),w=(end-start)/n
  for(let i=0;i<n;i++){
   const f=at(start+w*(i+.5))
   f.box(0,.86,0,w+.01,2.18,.29,col)
   f.box(0,1.98,0,w+.035,.09,.39,'#9e806f')
   f.box(0,.06,0,w+.01,.48,.34,'#978677')
  }
 }
 function gate(at,u,col,pier,awning=false){
  const f=at(u)
  for(const side of [-1,1]){
   const post=at(u+side*2.14)
   post.box(0,.98,0,.42,2.58,.46,pier)
   post.box(0,2.29,0,.53,.12,.56,iron)
   if(pier===brick)for(let j=1;j<11;j++)post.box(0,j*.2,.236,.42,.019,.02,'#daa68b')
   f.box(side*.97,.99,0,1.93,2.19,.12,col)
   for(let j=0;j<9;j++)f.box(side*(.1+j*.216),1.04,.073,.035,2,.036,col)
   for(const h of [.19,1.91])f.box(side*.97,h,.09,1.93,.072,.055,iron)
  }
  f.box(0,1,.11,.07,2.1,.06,iron)
  f.box(.12,1.08,.16,.29,.06,.09,'#b6a38b')
  if(awning){
   f.box(0,2.42,0,4.94,.14,1.13,green,0,0,0,-.14)
   f.box(0,2.32,.55,4.95,.15,.06,'#244e40')
  }
 }
 const south=row(4,7.1),north=row(4,-7.4)
 wall(south,3,5.3,peach)
 gate(south,7.44,wine,peach)
 wall(south,9.58,18,peach)
 wall(north,2.7,12,cream)
 const yard=row(6,-6.7),rust=row(6,6.65)
 wall(yard,1,5.86,peach)
 gate(yard,8,wine,brick)
 wall(yard,10.14,13,peach)
 wall(rust,-4,.86,brick)
 gate(rust,3,'#97513a',brick)
 wall(rust,5.14,6.5,brick)
 const pipe=rust(1.25)
 pipe.rod(-5.22,2.96,0,5.22,2.96,0,.105,gas)
 for(const x of [-4.82,4.82])pipe.cyl(x,1.32,0,.11,3.28,gas)
 const east=row(10,-7)
 wall(east,15,17.06,peach)
 gate(east,19.2,'#704431',peach,true)
 wall(east,21.34,25.7,peach)

 function facade(id,i,color,trim,count,roof){
  const [,h,levels,,,a]=b[id],dx=a[i]-a[i+2],dz=a[i+1]-a[i+3],w=Math.hypot(dx,dz)
  let y=0
  for(let j=0;j<a.length-2;j+=2)y+=height(a[j],a[j+1])
  const f=art.place(a[i]-dx/2,y/(a.length/2-1),a[i+1]-dz/2,Math.atan2(dz,dx))
  f.box(0,h/2-.6,.085,w,h+1.2,.23,color)
  f.box(0,-.36,.22,w,1.65,.13,'#98897a')
  f.box(0,h-.16,.23,w,.19,.45,cream)
  if(roof)f.box(0,h+.12,.08,w+.42,.16,1.48,wine,0,0,0,.28)
  for(let k=0;k<levels;k++)for(let j=0;j<count;j++){
   const x=w*((j+.5)/count-.5),v=(k+.53)*h/levels
   f.box(x,v,.24,1.48,1.68,.16,trim)
   f.box(x,v,.33,1.24,1.42,.04,'#49606b')
   f.box(x,v,.37,.068,1.46,.06,trim)
   f.box(x,v+.31,.37,1.27,.07,.06,trim)
   f.box(x,v-.83,.35,1.66,.095,.32,cream)
  }
 }
 facade(8049,2,cream,green,2,false)
 facade(8048,2,peach,cream,3,true)
 facade(7645,0,brick,cream,4,false)
 art.level('land')
}
