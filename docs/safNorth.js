// Северный двор у Шаляпина. Размеры гаража и шаг ограды приблизительные.
const {PI,sin,cos,atan2,hypot}=Math
function axis(r){
 const a=r[1433][2],s=atan2(a[11]-a[9],a[10]-a[8])
 return (n,d=0)=>[a[8]+(-n-a[9])*cos(s)/sin(s)-d*sin(s),-n+d*cos(s),s]
}
export function safBays(r){
 const at=axis(r)
 return [[405,-3.21],[412,-3.21],[409,3.21],[416,3.21]].map(([n,d])=>{
  const [x,z,s]=at(n,d)
  return [x,z,(d>0?PI/2:-PI/2)-s,0,'hillside']
 })
}
export function paintSafNorth(c,r,real,fine){
 const at=axis(r),road=real?'#837e78':'#99958e'
 c.save();c.lineCap='butt';c.lineJoin='round';c.setLineDash([])
 function line(a,w,col){
  c.beginPath()
  for(let j=0;j<a.length;j+=2)c.lineTo(a[j],a[j+1])
  c.lineWidth=w;c.strokeStyle=col;c.stroke()
 }
 function strip(start,end,d,w,col){
  line([...at(start,d).slice(0,2),...at(end,d).slice(0,2)],w,col)
 }
 const turn=r[1433][2].slice(2,12)
 line(turn,4.21,'#bcb5a9')
 line([-58.9,-391.58,...turn],3.92,road)
 strip(401.3,415.6,-3.03,2.76,road)
 strip(405.3,419.6,3.03,2.76,road)
 strip(424.6,432.6,3.9,4.76,'#aaa49b')
 if(fine){
  strip(401.3,415.6,-4.42,.16,'#ccc5b7')
  strip(405.3,419.6,4.42,.16,'#ccc5b7')
 }
 c.restore()
}
export function safNorth(art,height,r,p,b){
 const at=axis(r),iron='#242b2a',wood='#714537'
 function site(n,d,rot=0){
  const [x,z,s]=at(n,d)
  return art.place(x,height(x,z),z,s+rot)
 }
 art.level('land',470)
 // Leave the drive, paved shoulders and both paths by the fork unobstructed.
 for(const [start,end,d] of [[403,434,-5.36],[400,423,5.33],[434,436,5.33]]){
  const count=Math.ceil((end-start)/2.7)
  for(let i=0;i<count;i++){
   const n=start+(end-start)*i/count,m=start+(end-start)*(i+1)/count
   const [x,z]=at(n,d),[u,v]=at(m,d),l=hypot(u-x,v-z),h=height(u,v)-height(x,z)
   const f=site(n,d)
   f.box(0,.87,0,.103,2.13,.103,iron)
   if(i===count-1)f.box(l,.87+h,0,.103,2.13,.103,iron)
   for(const y of [.21,1.54,1.79])f.rod(0,y,0,l,y+h,0,.057,iron)
   const bars=Math.ceil(l/.19)
   for(let j=1;j<bars;j++)f.box(l*j/bars,1.03+h*j/bars,0,.031,1.71,.031,iron)
  }
 }
 const g=site(428.6,7.87,PI)
 g.box(0,1.33,0,7.84,3.67,4.14,'#e1cba4')
 g.box(0,3.23,0,8.16,.21,4.43,'#605c54')
 g.box(0,3.36,0,8.05,.073,4.29,'#928a7e')
 for(const u of [-1.91,1.91]){
  g.box(u,1.27,2.1,3.5,3.02,.12,'#483932')
  for(const k of [-1,1]){
   g.box(u+.829*k,1.23,2.18,1.63,2.9,.073,wood)
   g.box(u+.17*k,1.29,2.25,.075,.22,.069,iron)
   for(let i=1;i<8;i++)g.box(u+k*i*.201,1.24,2.224,.019,2.83,.017,'#56362c')
  }
 }
 const f=site(421,3.75,PI/2)
 f.cyl(0,1.14,0,.071,2.52,'#787d7e')
 f.part('cyl',0,2.46,0,.69,.054,.69,'#bf3029',0,0,0,PI/2)
 f.part('cyl',0,2.46,.034,.55,.033,.55,'#1a4a98',0,0,0,PI/2)
 for(const d of [-1,1])f.box(0,2.46,.057,.62,.061,.015,'#bf3029',0,d*PI/4)
 art.level('trees',660)
 for(const [n,d] of [[402,4.2],[404,-4.89],[409,6.68],[412,-6.1],[416,7.37],[419,-4.7],[423,6.77],[427,-7.1],[433,-5.9],[434,4.21]]){
  const t=site(n,d,n),h=8.87+1.34*sin(n)
  t.cyl(0,2.76,0,.53,6.65,'#534638')
  for(const s of [-1,1]){
   t.rod(0,3.54,0,s*1.95,h-.82,s*.69,.26,'#524335')
   t.part('stone',s*1.87,h-.31,s*.75,6.53,6.16,6.43,s<0?'#486834':'#557841')
  }
  t.part('hedge',0,h+1.94,0,7.03,5.91,7.21,'#628240')
 }
 art.level('land',460)
}
