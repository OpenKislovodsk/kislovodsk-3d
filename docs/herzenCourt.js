// Герцена, двор гостевого дома. Уклон кладки и размеры деталей оценочные.
// Существующие цепи, уличные фонари и главный фасад остаются в herzenWest.
const {atan2,cos,sin,hypot}=Math

export function paintHerzenCourt(c,r,real,fine){
 const [width,,a]=r[405]
 c.save()
 c.lineJoin='round'
 c.lineCap='butt'
 c.beginPath()
 // Stop at the edge of the through road.
 c.moveTo(a[0]-1.65,a[1]-2.97)
 for(let i=2;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
 c.lineWidth=width+.45
 c.strokeStyle=real?'#887462':'#a69783'
 c.stroke()
 c.lineWidth=width
 c.strokeStyle=real?'#b7a38d':'#cebfaa'
 c.stroke()
 if(fine){
  c.setLineDash([.09,.39])
  c.strokeStyle='rgba(78,58,39,.24)'
  c.stroke()
 }
 c.restore()
}

export function herzenCourt(art,height,r,p,b){
 const a=r[3][2],i=a.indexOf(517)
 const angle=atan2(a[i+1]-a[i+3],a[i]-a[i+2])
 const at=(x,z,t)=>art.place(x,height(x,z),z,t)
 const street=(x,d)=>at(x-d*sin(angle),a[i+1]+(x-a[i])*Math.tan(angle)+d*cos(angle),angle)
 art.level('land',640)
 // Follow the pavement, with a deeper setback towards the guest house.
 for(let k=0;k<16;k++){
  const u=478+2*k+1,d=-10.2-Math.min(1.7,k*.34)
  const q=street(u,d),h=1.95+.88*sin(k*.2)
  q.box(0,h/2-.38,0,2.51,h+.76,.65,'#846147')
  q.box(0,h,0,2.54,.15,.79,'#be9e78')
  for(let j=0;j<5;j++){
   const v=(j+.5)*h/5
   q.box(0,v,.33,2.44,h/5-.036,.08,(j+k)%3?'#967052':'#9f7b59')
   q.box(j%2?.69:-.56,v,.38,.034,h/5,.025,'#715640')
  }
  q.part('hedge',0,h+.42,-.31,3.85,1.49,1.84,k%2?'#557038':'#486632')
 }
 const seat=street(511.4,-10.88)
 for(const x of [-.8,.8])seat.box(x,.22,0,.1,.62,.55,'#254343')
 for(let j=0;j<4;j++)seat.box(0,.5,.13*j-.19,2,.078,.11,'#885937')
 for(let j=0;j<3;j++)seat.box(0,.62+.15*j,-.26,2,.14,.08,'#885937')
 // The recessed courtyard wing faces the drive, not the street.
 const [,h,,,,outline]=b[1707]
 const [x,z,X,Z]=outline.slice(8,12),w=hypot(X-x,Z-z)
 const face=at((x+X)/2,(z+Z)/2,atan2(Z-z,X-x))
 const ivory='#ffedcf'
 art.level('public',730)
 face.box(0,h/2-.6,0,w,h+1.2,.38,'#d58b69')
 for(const y of [3.5,h-.2])face.box(0,y,.23,w+.18,.22,.31,ivory)
 for(const s of [-1,1])face.box(s*(w/2-.26),h/2,.21,.49,h,.2,ivory)
 for(const u of [-4.65,-1.55,1.55,4.65])for(const y of [1.76,5.49]){
  face.box(u,y,.23,1.85,2.23,.16,ivory)
  face.box(u,y,.33,1.53,1.93,.06,'#3f5059')
  face.box(u,y,.38,.064,1.96,.055,ivory)
  face.box(u,y+.46,.38,1.56,.07,.06,ivory)
  face.box(u,y-1.12,.32,2,.14,.36,ivory)
 }
 art.level('land')
}
