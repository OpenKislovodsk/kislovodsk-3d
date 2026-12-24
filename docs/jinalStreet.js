// Two very different retaining walls flank the grounds. The upper street
// has a ribbed concrete face, while the low side has a stepped stone cap.
// Panorama views of Pyatigorskaya and Ovrazhnaya, summer 2025.
const {atan2,cos,sin,hypot,ceil,PI}=Math

function street(roads,id){
 const line=roads[id][2]
 return (x,offset=0)=>{
  let i=0
  const direction=Math.sign(line.at(-2)-line[0])
  while(i+4<line.length&&(x-line[i+2])*direction>0)i+=2
  const slope=(line[i+3]-line[i+1])/(line[i+2]-line[i])
  const angle=atan2(slope,1)
  return [x-offset*sin(angle),line[i+1]+(x-line[i])*slope+offset*cos(angle),angle]
 }
}

export function paintJinalStreet(c,roads,fine){
 const north=street(roads,264),south=street(roads,1058)
 c.save()
 c.lineCap='butt';c.lineJoin='round'
 function strip(axis,from,to,d,width,color){
  c.beginPath()
  for(let x=from;x<to;x+=2)c.lineTo(...axis(x,d).slice(0,2))
  c.lineTo(...axis(to,d).slice(0,2))
  c.strokeStyle=color;c.lineWidth=width;c.stroke()
 }
 strip(north,1353,1630,3.76,2.2,'#9c978f')
 strip(north,1353,1630,2.83,.26,'#c6bba8')
 strip(south,1451,1484,-3.68,1.78,'#b1aaa0')
 strip(south,1493,1540,-3.68,1.78,'#b1aaa0')
 strip(south,1483,1493,-5.3,5.6,'#827c74')
 if(fine){
  for(const [lo,hi] of [[1451,1483],[1493,1540]]){
   for(let x=lo;x<hi;x+=1.32){
    const [u,v,a]=south(x,-3.74)
    c.save();c.translate(u,v);c.rotate(a)
    c.fillStyle='#696457';c.fillRect(0,-.88,.065,1.76)
    c.fillStyle='#798250';c.fillRect(.07,-.88,.085,1.76)
    c.restore()
   }
  }
  strip(south,1451,1483,-3.68,.056,'#706d5e')
  strip(south,1493,1540,-3.68,.056,'#706d5e')
 }
 c.restore()
}

export function jinalStreet(art,height,roads){
 const north=street(roads,264),south=street(roads,1058)
 const stone='#b7ad9c',cap='#d2c9b6',base='#918a80',iron='#3a403c'
 art.level('land',610)
 function at(axis,x,offset){
  const [u,v,a]=axis(x,offset)
  return art.place(u,height(u,v),v,a)
 }
 // Divide at the existing road vertices to avoid cutting the corners.
 function span(axis,from,to,d,step,draw){
  const n=ceil((to-from)/step)
  for(let i=0;i<n;i++){
   const x=from+(i+.5)*(to-from)/n
   const half=(to-from)/(2*n)
   const [u,v]=axis(x-half,d),[a,b]=axis(x+half,d)
   draw(at(axis,x,d),hypot(a-u,b-v),i,x)
  }
 }
 for(const [a,b] of [[1353,1430],[1430,1616],[1616,1627]]){
  span(north,a,b,5.12,3.1,(p,w,i,x)=>{
   const h=x<1428?2.9:x<1480?3.64:x<1520?4.24:4.72
   p.box(0,h/2-.65,0,w+.1,h+1.3,.48,stone)
   p.box(0,h-.23,-.26,w+.09,.58,.09,cap)
   p.box(0,h+.08,0,w+.12,.14,.64,base)
   if(x<1430)return
   for(let j=0;j<9;j++)p.box((j-4)*w/9,h/2-.35,-.27,w/18,h-.3,.073,i%2?'#a89d8c':'#9d9385')
  })
 }
 // Four round vents on the high section of the retaining wall.
 for(const x of [1540,1552,1564,1576]){
  const f=at(north,x,5.12)
  for(let i=0;i<20;i++){
   const t=PI*i/10
   f.box(.69*cos(t),3.34+.69*sin(t),-.35,.24,.105,.19,cap,0,t+PI/2)
  }
  f.box(0,3.34,-.31,1.09,1.09,.066,'#655f56')
 }
 for(const [a,b] of [[1382,1451],[1451,1483],[1493,1510],[1510,1539],[1539,1553]]){
  span(a<1451?street(roads,1784):south,a,b,-4.92,3.3,(p,w,i,x)=>{
   const h=x<1440?1.5:x<1473?2.14:x<1483?2.62:x<1510?1.63:2.13
   p.box(0,h/2-.57,0,w+.11,h+1.14,.49,stone)
   p.box(0,.29,.04,w+.12,.85,.54,base)
   p.box(0,h+.05,0,w+.14,.14,.64,cap)
   if(x<1440||x>1493&&x<1510){
    for(let k=-4;k<=4;k++)p.box(k*w/9,h+.4,0,.043,.79,.046,iron)
    p.box(0,h+.78,0,w+.14,.07,.07,iron)
   }
  })
 }
 const gate=at(south,1488,-5.32)
 for(const s of [-1,1]){
  gate.box(s*4.66,1.16,0,1.23,3,.89,stone)
  gate.box(s*4.66,2.66,0,1.39,.16,1.07,cap)
  gate.box(s*1.98,1.27,0,3.92,.09,.12,iron)
  gate.box(s*1.98,2.28,0,3.92,.12,.12,iron)
  for(let i=0;i<15;i++)gate.box(s*(.14+.26*i),1.24,0,.05,2.27,.08,iron)
 }
 const entry=at(south,1450,-5.18)
 for(let i=0;i<4;i++)entry.box(0,.06+i*.09,1.19-i*.35,2.23,.22+i*.18,.4,cap)
 entry.box(0,2.79,0,3.2,.16,2.34,iron)
 for(const s of [-1,1]){
  entry.box(s*1.37,1.24,0,.29,2.7,.71,stone)
  entry.box(0,1.72+s*.48,0,2.37,.07,.08,iron)
 }
 for(let j=-7;j<=7;j++)entry.box(j*.15,1.61,0,.042,2.01,.068,iron)
}
