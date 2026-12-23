function position(a,z,offset){
  let i=2
  while(a[i+1]>z)i+=2
  const dx=a[i]-a[i-2],dz=a[i+1]-a[i-1],angle=Math.atan2(dz,dx)
  const x=a[i]+(z-a[i+1])*dx/dz-offset*Math.sin(angle)
  z+=offset*Math.cos(angle)
 return [x,z,angle]
}
// Southern stretch of Pobedy. Chainage follows the existing road, with
// negative offsets towards the retaining wall and positive towards the river.
export function pobedyStreet(art,height,road){
 const [,name,a]=road
 if(name!=='проспект Победы'||a[0]!==-327||a[1]!==-770)return
 function roadside(z,offset){
  const [x,Z,angle]=position(a,z,offset)
  return art.place(x,height(x,Z),Z,angle)
 }

 art.level('public',520)
 const blocks=['#a6927a','#978672','#b4a48e','#968472','#ab9d88']
 for(let i=0;i<20;i++){
  const p=roadside(-785-2*i,-13.6),rows=Math.min(9,5+i,23-i)
  p.box(0,rows*.21-.45,0,2.12,rows*.42+.9,.7,'#766e62')
  for(let j=0;j<rows;j++){
   const widths=j%2?[.52,1.04,.52]:[1.04,1.04]
   let u=-1.04
   for(const w of widths){
    p.box(u+w/2,j*.42+.21,.36,w-.028,.396,.09,blocks[(3*i+j*7+Math.round(u*2)+5)%5])
    u+=w
   }
  }
  p.box(0,rows*.42+.08,0,2.1,.16,.93,'#c1b59e')
  if(i%4!==1) p.part('hedge',0,rows*.42,.45,2.45,.7+i%4*.5,.74,i%2?'#486631':'#587744')
 }
 art.level('trees',740)
 for(const [z,h,offset] of [[-799,14],[-809,17],[-819,15],[-831,16],[-840,12],[-791,15],[-1020,14],[-1033,17],[-1044,16],[-1054,18],[-1070,16],[-1084,13],[-1130,17,8.35],[-1140,15,8.3],[-1147,18,10.2],[-1171,16,9],[-1194,17,8.62],[-1205,18,8.55],[-1215,16,8.5],[-1212,17,-19]]){
  const p=roadside(z,offset??(z< -1000?-7.65:-8.9))
  p.cyl(0,h*.46-.3,0,.42,h*.92+.6,'#655041')
  if(z< -1000){
   // Mature spruces have visible branch whorls and a high clear trunk.
   for(let j=0;j<11;j++){
    const bottom=z< -1120?5.3:3.7,y=bottom+(h-bottom-.3)*j/11,r=(1-j/12)*2.55
    p.part('spire',0,y+.42,0,r*1.48,2.85,r*1.48,'#264b3c')
    for(let k=0;k<7;k++){
     const b=k*2*Math.PI/7+j*1.74,len=r*(.86+.12*Math.sin(3*j+k*2))
     const arm=p.frame(0,y,0,b)
     arm.part('hedge',len*.58,-len*.14,0,len*1.45,.83,len*.53,
      (k+j)%3?'#325945':'#446653',0,-.31)
    }
   }
   continue
  }
  for(let i=0;i<7;i++){
   const y=3.4+(h-3.4)*i/7,r=2.65-.29*i
   p.part('spire',0,y+Math.min(1,(h-y)/2),0,r*2,Math.min(4,h-y),r*2,i%2?'#315842':'#254d3b')
   for(let k=0;k<6;k++){
    const b=k*Math.PI/3+i*1.7
    p.part('hedge',r*.64*Math.cos(b),y,-r*.64*Math.sin(b),r,.85,r*.53,
     k%2?'#38624a':'#2d523e',-b,-.31)
   }
  }
 }
 art.level('trees',740)
 for(const z of [-828,-840,-853,-886,-898,-931,-941,-951,-971,-980,-1107,-1118]){
  const p=roadside(z,15.6)
  p.rod(0,-.5,0,.65,4,.5,.62,'#645746')
  for(let i=0;i<9;i++){
   const b=i*2.4,u=3*Math.cos(b),w=3*Math.sin(b),v=6+i%3
   p.rod(.65,3,.5,u,v,w,.25,'#675846')
   p.part('hedge',u,v,w,5,4.5,5,i%2?'#78934a':'#698943')
   for(let k=-1;k<=1;k++){
    const len=3+(i+k+2)%4*.62
    p.part('hedge',4.4*Math.cos(b+k*.23),v-len*.36,4.4*Math.sin(b+k*.23),
     1.5,len,1.45,k?'#84a351':'#739445')
   }
  }
 }
 art.level('public',520)
 const sign=roadside(-848,-8.4).frame(0,0,0,-Math.PI/2)
 for(const x of [-.8,.8])sign.cyl(x,1.65,-.1,.09,3.9,'#909595')
 sign.box(0,2.9,0,2.76,1.59,.1,'#333838')
 const labels=['↑  Жемчужина Кавказа','←  Целебный Нарзан','←  им. Г. К. Орджоникидзе']
 labels.forEach((text,i)=>sign.sign(0,3.42-i*.52,.055,2.7,.49,text,'#181a1d','#fafaf6'))
}

// Use the same road normals for the promenade, the parking strip and cars.
export function paintPobedy(c,a){
 c.save()
 function strip(from,to,inner,outer,tint){
  const section=[from,-910,-944,to].filter(z=>z<=from&&z>=to)
  c.beginPath()
  for(const z of section)c.lineTo(...position(a,z,inner).slice(0,2))
  for(const z of section.reverse())c.lineTo(...position(a,z,outer).slice(0,2))
  c.closePath();c.fillStyle=tint;c.fill()
 }
 strip(-899,-980,-6.4,-17.9,'#cfc0aa')
 strip(-899,-980,-6.4,-9.8,'#92908c')
 strip(-899,-980,6.4,19.7,'#cbbda6')
 strip(-899,-980,6.4,9.8,'#969490')
 strip(-899,-980,9.8,10.05,'#eee4d0')
 c.restore()
}
export function hotelBays(a){
 const bays=[]
 for(const side of [-1,1]){
  for(const z of side<0?[-908,-917,-924,-932,-940,-953,-960,-968,-975]:[-908,-931,-938,-945,-953,-960,-968,-975]){
   const [x,v,angle]=position(a,z,8.05*side)
   bays.push([x,v,Math.PI/2-angle+(side<0?Math.PI:0),0])
  }
 }
 return bays
}

// The coarse elevation grid includes the hillside behind the hotels.
// Give the road and paved forecourts a common grade, blending at the edges.
export function hotelGrade(x,z,y){
 if(z< -1050||z> -830||x< -380||x> -180)return y
 const across=(x+278)*.93+(z+940)*.37
 const along=(x+278)*.37-(z+940)*.93
 const edge=Math.max(Math.abs(along)-55,Math.abs(across+3)-30,0)
 const t=Math.min(1,edge/30)
 return y+(-75.25-.013*along-.008*across-y)*(1-t*t*(3-2*t))
}
