// Терренкур № 2Б. Породы и расположение групп по виду с аллеи,
// интервалы посадки, формы крон и число соцветий оценочные.
const {cos,sin,hypot,PI}=Math
export function parkChestnuts(art,height,r,p,b,trees=[]){
 const axis=[...r[2129][2].slice(2,4),...r[266][2].slice(0,12)]
 function east(z){
  let i=2
  while(axis[i+1]<z)i+=2
  return axis[i-2]+(axis[i]-axis[i-2])*(z-axis[i-1])/(axis[i+1]-axis[i-1])
 }
 const occupied=[]
 for(let i=0;i<trees.length;i+=2){
  const x=trees[i],z=trees[i+1]
  if(x>1350&&x<1450&&z>824&&z<1045)occupied.push([x,z])
 }
 const trails=[r[169],r[2129],r[266],p[18],[0,'',b[2843][5]],
  [2.8,'',[834,902,950].flatMap(z=>[east(z)-6.3,z])],
  [8.6,'',[1343,868,1392,866,1404,867,1546,946]]]
 function free(x,z,radius,spacing){
  for(const [w,,a] of trails){
   for(let j=2;j<a.length;j+=2){
    const u=x-a[j-2],v=z-a[j-1],dx=a[j]-a[j-2],dz=a[j+1]-a[j-1]
    const t=Math.max(0,Math.min(1,(u*dx+v*dz)/(dx*dx+dz*dz||1)))
    if(hypot(u-dx*t,v-dz*t)<radius+w*.5)return false
   }
  }
  return occupied.every(([u,v])=>hypot(u-x,v-z)>spacing)
 }
 let seed=266
 function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 function chestnut(f){
  const bark='#514536',green=['#425f31','#4b6d37','#55763a','#345631']
  art.level('trees',860)
  const y=7.7+random()*1.6
  f.trunk(0,y*.42-.35,0,.66,y*.84+.73,bark)
  for(let j=0;j<6;j++){
   const a=j*2.4,u=cos(a),v=sin(a),l=2.3+random()*.54,h=y+j*.47
   f.branch(0,h*.48,0,u*l*.66,h-1.55,v*l*.66,.29,bark)
   f.branch(u*l*.66,h-1.55,v*l*.66,u*l,h,v*l,.17,bark)
   f.part('stone',u*l,h,v*l,6.3,6.1,5.76,green[j%4],a)
  }
  f.part('stone',0,y+3.15,0,7,5.74,6.8,green[2])
  art.level('trees',180)
  // Tapered clusters emerge along the lit outer edge of the crown.
  for(let j=0;j<6;j++){
   const a=j*2.4
   for(const s of [-1,0,1]){
    const t=a+s*.26,l=s?5.19:5.55,x=cos(t)*l,z=sin(t)*l,h=y+j*.47+random()*.63
    f.part('hedge',x,h,z,1.26,1.52,1.25,green[j%3],t)
    f.part('hedge',x,h+.78,z,.25,.36,.22,'#efacac')
    f.part('spire',x,h+1,z,.235,.42,.23,'#ffe0d4')
   }
  }
 }
 function woodland(f,pine){
  const y=11.5+random()*4.5,bark=pine?'#845335':'#e3dfce'
  art.level('trees',860)
  f.trunk(0,y*.4-.36,0,pine?.39:.28,y*.8+.76,bark)
  if(pine)f.cyl(0,y*.15,0,.413,y*.325,'#594433')
  for(let i=0;i<5;i++){
   const a=i*2.4,l=2.2-i*.31,h=y*(pine?.67+.07*i:.51+.11*i)
   const x=cos(a)*l,z=sin(a)*l
   f.branch(0,h-1.55,0,x,h,z,.112,bark)
   f.part('stone',x,h+.63,z,pine?4.2:3.61,pine?2.83:5.6,3.53,
    pine?(i%2?'#365839':'#446540'):(i%2?'#64863e':'#55793b'),a)
  }
  if(pine)return
  art.level('trees',180)
  for(let k=0;k<14;k++){
   const t=random()*2*PI
   f.box(.137*cos(t),k*.44+random()*.3,.137*sin(t),.022,.057+random()*.061,.14,'#54483c',t)
  }
 }
 function grow(z,offset,kind){
  for(const move of [0,1.4,-1.4,2.8,-2.8]){
   const v=z+move,x=east(v)+offset
   if(!free(x,v,1.08,2.6))continue
   occupied.push([x,v])
   const f=art.place(x,height(x,v),v,random()*PI*2)
   if(kind==='chestnut')chestnut(f)
   else woodland(f,kind==='pine')
   break
  }
 }
 for(let j=0;j<13;j++)grow(833+j*8.66,-9.55-random()*.7,'chestnut')
 for(let z=833;z<933;z+=6.66){
  grow(z,13.7+random()*4,'birch')
  grow(z+3,20.5+random()*6,z>902?'pine':'birch')
 }
 for(let z=930;z<1040;z+=5.8){
  grow(z,10.8+random()*5.3,'pine')
  grow(z+2,18.7+random()*6,'pine')
  if(z<977)grow(z+3,-10.7-random()*2,'pine')
 }
 function bush(x,z,flowers){
  if(!free(x,z,1.57,1.33))return
  const f=art.place(x,height(x,z),z,random()*PI),h=1.65+random()*.41
  art.level('trees',550)
  f.part('hedge',0,h*.31,0,2.18,h,2.37,random()<.5?'#477036':'#557d39')
  if(!flowers)return
  art.level('trees',180)
  for(let i=0;i<9;i++){
   const t=i*2.4,l=.43+i*.067
   f.part('hedge',l*cos(t),h*(.76-i*.044),l*sin(t),.173,.142,.159,i%2?'#ece7ce':'#fffbea')
  }
 }
 for(let z=836;z<909;z+=1.81)bush(east(z)+10.67,z,false)
 for(let z=977;z<1040;z+=3.02)bush(east(z)-5.52,z,true)
 art.level('land')
}
