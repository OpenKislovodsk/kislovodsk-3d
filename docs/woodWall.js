// Стены вдоль лесного подъёма. Высоты кладки и шаг опор приблизительные.
export function woodWall(art,height,r,p,b){
 const {atan2,hypot,sin,cos,PI,ceil}=Math,line=r[483][2]
 const angle=i=>atan2(line[i+3]-line[i+1],line[i+2]-line[i])
 // На повороте продолжаем обе грани до их пересечения.
 function edge(i,d){
  const a=angle(i-2),b=i+2<line.length?angle(i):a
  const t=(a+b)/2,u=d/cos((a-b)/2)
  return [line[i]-u*sin(t),line[i+1]+u*cos(t)]
 }
 function trace(start,end,d,visit){
  for(let i=2;i+2<line.length;i+=2){
   const x=line[i],w=line[i+2]-x
   if(x>=end||x+w<=start)continue
   const [u,v]=edge(i,d),[s,t]=edge(i+2,d)
   const at=n=>[u+(s-u)*(n-x)/w,v+(t-v)*(n-x)/w]
   const [X,Z]=at(Math.max(start,x)),[Y,W]=at(Math.min(end,x+w))
   visit(X,Z,Y-X,W-Z,hypot(Y-X,W-Z),angle(i))
  }
 }
 art.level('land',560)
 const stone=['#bcb8ad','#b6b3aa','#c4c1b5','#bfbdb5']
 function wall(start,end,d){
  const low=d<0
  let pos=0
  trace(start,end,d,(x,z,dx,dz,len,a)=>{
   const n=ceil(len/2.4)
   let y=height(x,z)
   for(let j=0;j<n;j++){
    const u=x+dx*(j+.5)/n,v=z+dz*(j+.5)/n
    const next=height(x+dx*(j+1)/n,z+dz*(j+1)/n)
    const f=art.place(u,(y+next)/2,v,a),slope=atan2(next-y,len/n)
    const h=low ? .45:1.14+.22*sin(u*.067)
    const w=hypot(len/n,next-y),depth=low ? .32:.5
    f.box(0,h/2-.22,0,w+.16,h+.4,depth,stone[pos++%4],0,slope)
    f.box(0,h,0,w+.07,.085,depth+.058,'#d7d3c7',0,slope)
    if(!low)f.box(0,h*.52,-depth/2,w+.015,.028,.016,'#918e85',0,slope)
    y=next
   }
  })
 }
 for(const [a,b] of [[267,323],[373,418],[450,647]])wall(a,b,3.6)
 for(const [a,b] of [[-66,-8],[267,326],[510,575],[698,724]])wall(a,b,-5.15)
 trace(548,549,-5.81,(x,z)=>{
  const f=art.place(x,height(x,z),z,PI/2-.15)
  f.cyl(0,1.03,0,.075,2.32,'#686964')
  f.box(0,2.17,0,.68,.72,.056,'#888b85')
  f.box(0,2.17,.034,.65,.69,.022,'#c93629')
  for(const side of [-1,1])f.box(.01,2.17+side*.14,.055,.45,.119,.022,'#fff9ef',0,-side*.72)
 })
 art.level('lights',580)
 let gap=18
 trace(267,1250,-5.6,(x,z,dx,dz,len,a)=>{
  for(;gap<len;gap+=31){
   const u=x+dx*gap/len,v=z+dz*gap/len
   const f=art.place(u,height(u,v),v,a),black='#303435'
   f.cyl(0,.24,0,.21,.72,black)
   f.cyl(0,3.36,0,.105,6.84,black)
   f.rod(0,6.48,0,0,6.91,1.55,.085,black)
   f.box(0,6.94,1.81,.29,.11,.8,black)
   f.box(0,6.87,1.81,.23,.048,.66,'#fff6db',0,0,1)
  }
  gap-=len
 })
 art.level('land',420)
}
