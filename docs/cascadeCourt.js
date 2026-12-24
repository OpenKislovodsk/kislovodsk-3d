// Видимые с проспекта подходы к лестнице и въезд со стороны Герцена.
// Высоты ограждений и интервалы между посадками ориентировочные.
export function cascadeCourt(art,h){
 const iron='#263735',sand='#c6ae88',cap='#ead6ad'
 const at=(x,z,a=0)=>art.place(x,h(x,z),z,a)
 function fence(x,z,a,n,w){
  for(let j=0;j<n;j++){
   const X=x+j*w*Math.cos(a),Z=z+j*w*Math.sin(a),p=at(X,Z,a)
   const dy=h(X+w*Math.cos(a),Z+w*Math.sin(a))-h(X,Z)
   p.box(w/2,.16+dy/2,0,w+.015,.86,.42,sand)
   p.box(w/2,.6+dy/2,0,w+.05,.09,.47,cap)
   p.box(0,.76,0,.39,2.39,.43,sand)
   p.box(0,1.97,0,.47,.16,.52,cap)
   for(const y of [.76,1.6])p.rod(0,y,0,w,y+dy,0,.066,iron)
   for(let i=1;i<12;i++){
    const t=i/12
    p.box(t*w,1.23+t*dy,0,.044,1.11+.22*Math.sin(Math.PI*t),.044,iron)
   }
  }
 }
 art.level('land',410)
 fence(409,-40.4,.49,12,2.7)
 fence(534.5,26.65,-.111,5,2.14)
 // Green hipped roof behind the raised entrance beside the side lane.
 const lodge=at(539.8,30.7,-.111)
 lodge.box(0,1.04,0,5.2,3.42,4.2,'#b6a989')
 lodge.box(0,2.77,0,5.96,.19,4.93,'#eee0bc')
 lodge.part('pyr',0,3.52,0,6,1.42,5,'#527566')
 for(const x of [-1.58,0,1.58]){
  lodge.box(x,1.64,-2.11,1.19,1.41,.12,cap)
  lodge.box(x,1.64,-2.19,1.02,1.25,.06,'#344949')
  lodge.box(x,1.64,-2.23,.054,1.25,.04,cap)
 }
 art.level('trees',610)
 for(const [x,z] of [[537,19],[542,18],[544,28],[542,31],[541,33],[539,34],[536,35],[546,15]]){
  const p=at(x,z)
  p.part('hedge',0,.51,0,2.42,1.59,2.25,'#42632f')
  p.part('stone',.19,.89,0,1.84,1.16,1.95,'#628338')
 }
 // Columnar conifers in the strip between the eastern drive and twin flights.
 for(let j=0;j<7;j++){
  const z=59+9.1*j,p=at(571.9+.07*(z-59),z),y=4.7+.64*Math.cos(j*5)
  p.cyl(0,.51,0,.22,1.22,'#605342')
  for(let k=0;k<6;k++){
   const d=1.61-k*.15
   p.part('hedge',0,.99+k*y/6,0,d,2.17,d,k%2?'#325740':'#28523a',k)
  }
 }
 art.level('land')
}

// Брусчатка у нижней площадки, до начала бокового проезда.
export function paintCascadeCourt(c,r,real,fine){
 const a=r[1219][2]
 c.save()
 c.beginPath()
 c.moveTo(a[0]+3,a[1]+1.65)
 for(let i=2;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
 c.lineTo(...r[3066][2].slice(2,4))
 c.lineJoin='round'
 c.lineWidth=5.6
 c.strokeStyle=real?'#928679':'#b9a995'
 c.stroke()
 if(fine){
  c.setLineDash([.038,.29])
  c.strokeStyle=real?'#746d63':'#978c7c'
  c.stroke()
  c.setLineDash([])
  for(let i=1;i<9;i++){
   c.beginPath()
   c.moveTo(562,40.2+i*.62)
   c.lineTo(573,40.2+i*.62)
   c.lineWidth=.032
   c.stroke()
  }
 }
 c.restore()
}
