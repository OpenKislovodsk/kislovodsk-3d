// Источник. Отдельный подъезд к крытой парковке и мощёная терраса.
// Обмеров нет, границы посадок и ширина подпорных стен приблизительные.
const {atan2,sin,cos,hypot,ceil}=Math
export const terrace=[99,318,116,322,140,322,174,304,220,276,235,270,260,273,282,269,290,261,294,250]
export const garageDrive=[305,190,294,250]
export function prepareGor(map){
 // От конца подъезда со стороны Реброва вдоль края клумб до входа.
 map.p.push([4.04,'',[111,383,131,388,134,391,148,381,158,386]])
 map.p.push([2.75,'',terrace.slice()])
}
export function paintGorWalk(c,r,real,fine){
 c.save();c.lineJoin='round';c.lineCap='butt';c.setLineDash([])
 function line(path,w,col){
  c.beginPath()
  for(let j=0;j<path.length;j+=2)c.lineTo(path[j],path[j+1])
  c.strokeStyle=col;c.lineWidth=w;c.stroke()
 }
 const asphalt=real?'#747577':'#88888a'
 const approach=[327,143.5,317,144,313,146,...garageDrive]
 line(approach,5.96,'#b8b09e')
 line(approach,5.5,asphalt)
 line([324,142,324,146],6.3,asphalt)
 line([330,160,328,168,335,202],3.71,'#96908a')
 line(terrace,4.31,'#bbb6a7')
 line(terrace,3.9,'#d0cbc2')
 if(fine){
  c.setLineDash([2.89,5.43])
  line(approach.slice(4),.145,'#e8e6dc')
  c.setLineDash([])
  line([298.6,209.2,304.3,210.25],.37,'#44423d')
  for(let i=0;i<27;i++){
   const x=298.68+i*.21,z=209.18+i*.039
   line([x,z-.14,x-.05,z+.2],.05,'#b2ada1')
  }
  for(let j=2;j<terrace.length;j+=2){
   const u=terrace[j-2],v=terrace[j-1],dx=terrace[j]-u,dz=terrace[j+1]-v,l=hypot(dx,dz)
   for(let i=.38;i<l;i+=.71){
    const x=u+i*dx/l,z=v+i*dz/l
    line([x+1.93*dz/l,z-1.93*dx/l,x-1.93*dz/l,z+1.93*dx/l],.022,'#aca699')
   }
  }
 }
 c.restore()
}
export function gorWalk(art,height){
 const a=terrace
 art.level('land',480)
 function edge(i,d){
  const angle=j=>atan2(a[j+3]-a[j+1],a[j+2]-a[j])
  const u=angle(i?i-2:i),v=angle(i+2<a.length?i:i-2)
  const k=d/cos((u-v)/2)
  return [a[i]-k*sin((u+v)/2),a[i+1]+k*cos((u+v)/2)]
 }
 for(let i=2;i<a.length;i+=2){
  const x=a[i-2],z=a[i-1],dx=a[i]-x,dz=a[i+1]-z,t=atan2(dz,dx),l=hypot(dx,dz)
  function at(s,d){return [x+s*cos(t)-d*sin(t),z+s*sin(t)+d*cos(t)]}
  for(const [d,h] of [[-2.41,.95],[-5.8,3.82]]){
   const [x0,z0]=edge(i-2,d),[x1,z1]=edge(i,d)
   const L=hypot(x1-x0,z1-z0)-(i===a.length-2?3.24:0)
   const n=ceil(L/2.36),w=L/n
   const point=s=>[x0+s*cos(t),z0+s*sin(t)]
   for(let j=0;j<n;j++){
    const [u,v]=point((j+.5)*w),f=art.place(u,height(u,v),v,t)
    const rise=height(...point((j+1)*w))-height(...point(j*w))
    const slope=atan2(rise,w),len=hypot(w,rise)
    f.box(0,h/2-.44,0,len+.16,h+.88,.43,h>2?'#e0d7c3':'#b8b5ab',0,slope)
    f.box(0,h,0,len+.18,.11,.55,'#ebe5d8',0,slope)
    if(h>2){
     for(const y of [.21,.85])f.box(0,h+y,0,len+.09,.055,.06,'#453e38',0,slope)
     for(let k=-3;k<4;k++)f.box(k*w/7,h+.49+k*rise/7,0,.033,.96,.035,'#453e38')
    }else f.box(0,.57,-1.68,len+.1,.51,3.03,'#718146',0,slope)
   }
  }
  for(let j=2;j<l-2;j+=4.52){
   const [u,v]=at(j,-3.85),f=art.place(u,height(u,v),v,t)
   f.cyl(0,.66,0,.18,1.71,'#61412d')
   f.part('hedge',0,1.8,0,1.49,2.27,1.49,'#335d2d')
   f.part('spire',0,2.82,0,1.32,2.12,1.32,'#3e672d')
  }
 }
}
