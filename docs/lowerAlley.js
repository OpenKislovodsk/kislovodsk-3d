// Нижний парк вдоль Ольховки. Ширина аллеи и интервал деревьев оценочные.
const {sin,cos,atan2,hypot,ceil,min,max}=Math
const iron='#292e30',stone='#98846c'
const axis=[18,623,9,659,7,683,2,719,0,721,3,740,-1,753,-1,757,-3,777,2,841,7,884,8.5,886]
function site(z,d){
 let j=0
 while(j+4<axis.length&&axis[j+3]<z)j+=2
 const m=(axis[j+2]-axis[j])/(axis[j+3]-axis[j+1])
 return [axis[j]+m*(z-axis[j+1])+d*hypot(1,m),z,atan2(1,m)]
}
export function lowerClear(x,z){
 if(z<623)return hypot(x-22,z-619)<6.5
 return Math.abs(site(z,0)[0]-x)<(z>753&&z<852?5:2.84)
}
export function lowerRails(art,b,point){
 const n=ceil(b.half),step=2*b.half/n
 for(const side of [-1,1]){
  const w=side*(b.width/2-.12)
  for(let j=0;j<=n;j++){
   const s=-b.half+j*step,q=point(b,s,w)
   const f=art.place(...q,atan2(b.dz,b.dx))
   f.box(0,.51,0,.087,1.17,.093,iron)
   f.part('orb',0,1.13,0,.138,.138,.138,iron)
   if(j===n)continue
   const dy=point(b,s+step,w)[1]-q[1]
   for(const h of [.15,.25,1.01,1.09])f.rod(0,h,0,step,h+dy,0,h>1.03?.077:.045,iron)
   for(const t of [-1,1]){
    const y=.63+dy/2+t*.38
    f.rod(0,.63,0,step/2,y,0,.039,iron)
    f.rod(step/2,y,0,step,.63+dy,0,.039,iron)
   }
  }
 }
}
export function paintLowerAlley(c,r,real,fine){
 c.save();c.lineJoin='round';c.lineCap='butt';c.setLineDash([])
 function line(path,w,color){
  c.beginPath()
  for(let i=0;i<path.length;i+=2)c.lineTo(path[i],path[i+1])
  c.lineWidth=w;c.strokeStyle=color;c.stroke()
 }
 const brick=[-1,753,10,739,23,724,34,730]
 line(brick,3.76,'#be8e72')
 if(fine){
  c.setLineDash([.032,.39])
  line(brick,3.76,'#805e51')
  c.setLineDash([])
 }
 line(axis,4.39,'#c4beb0')
 line(axis,4.04,real?'#858587':'#919294')
 line(r[389][2],3.1,'#888786')
 const marking=[]
 for(let j=1;j<axis.length;j+=2)marking.push(...site(axis[j],1.02).slice(0,2))
 line(marking,.112,'#f1eee1')
 c.restore()
}
export function lowerAlley(art,height,r,p,b,pondClearing){
 // Следуем диагонали сетки рельефа, как у настила ближайшего моста.
 function ground(x,z){
  const u=Math.floor(x/20)*20,v=Math.floor(z/20)*20,a=(x-u)/20,b=(z-v)/20
  const east=height(u+20,v),south=height(u,v+20)
  return (a+b<=1?height(u,v)*(1-a-b)+east*a+south*b:
   height(u+20,v+20)*(a+b-1)+east*(1-b)+south*(1-a))+.05
 }
 const at=(x,z,a=0)=>art.place(x,ground(x,z),z,a)
 const links=[]
 for(const [w,,a] of [...p,...r]){
  for(let j=2;j<a.length;j+=2){
   const x=a[j-2],z=a[j-1],u=a[j],v=a[j+1],dx=u-x,dz=v-z
   if(min(x,u)>52||max(x,u)<-17||min(z,v)>900||max(z,v)<600||(!dx&&!dz))continue
   links.push({x,z,dx,dz,w:w/2,l:dx*dx+dz*dz})
  }
 }
 function free(x,z,radius){
  return !pondClearing(x,z)&&!links.some(a=>{
   const u=x-a.x,v=z-a.z,t=max(0,min(1,(u*a.dx+v*a.dz)/a.l))
   return hypot(u-t*a.dx,v-t*a.dz)<radius+a.w
  })
 }
 art.level('land',470)
 function parapet(x,z,u,v,h){
  const dx=u-x,dz=v-z,L=hypot(dx,dz),n=ceil(L/1.53),w=L/n
  for(let i=0;i<n;i++){
   const a=x+dx*i/n,c=z+dz*i/n,y=ground(a,c),rise=ground(a+dx/n,c+dz/n)-y
   if(!free(a+dx/(2*n),c+dz/(2*n),w/2+.27))continue
   const f=at(a,c,atan2(dz,dx)),pitch=atan2(rise,w)
   f.box(w/2,(h+rise)/2-.35,0,hypot(w,rise)+.04,h+.68,.41,i%3?stone:'#b19c7e',0,pitch)
   f.box(w/2,h+rise/2,0,hypot(w,rise)+.01,.11,.49,'#c8b899',0,pitch)
  }
 }
 parapet(22,625,26,630,.84)
 parapet(13,618,2,610,.67)
 function lamp(x,z,a){
  if(!free(x,z,.52))return
  const f=at(x,z,a)
  f.cyl(0,.19,0,.45,.55,iron)
  f.cyl(0,.71,0,.23,1.04,iron)
  f.cyl(0,2.18,0,.112,2.67,iron)
  for(const s of [-1,1]){
   f.rod(0,2.93,0,.55*s,3.47,0,.075,iron)
   f.cyl(.55*s,3.51,0,.22,.12,iron)
   f.part('mansard',.55*s,3.83,0,.38,.55,.38,'#fff4ce',0,0,1,Math.PI)
   f.part('pyr',.55*s,4.2,0,.57,.23,.57,iron)
   for(const k of [-1,1])f.rod(.55*s+k*.07,3.54,.07,.55*s+k*.18,4.1,.18,.029,iron)
  }
 }
 lamp(21.72,623.65,.67)
 for(const z of [636,671,704,732,759,805,851])lamp(...site(z,-(z<757?3.32:4.97)))
 art.level('trees',670)
 for(const side of [-1,1]){
  for(let i=0;i<34;i++){
   const z=757.8+i*2.78+(side>0?.49:0),[x]=site(z,side*(3.62+sin(i*.77)*.11))
   if(!free(x,z,1.57))continue
   const f=at(x,z),H=8.7+sin(i*3.2+side)+.62*cos(z)
   f.cyl(0,H*.28,0,.26,H*.64,'#564534')
   for(let k=0;k<5;k++){
    const w=[1.72,2.09,2.17,1.81,1.16][k]
    f.part('hedge',.07*sin(z),H*(.19+.174*k),0,w,H*.397,w*1.12,
     ['#29482f','#375937','#335431','#436738','#52743f'][k],sin(z+k))
   }
   f.part('spire',0,H*.98,0,.69,H*.19,.73,'#537342')
  }
  for(let i=0;i<23;i++){
   const z=627+i*5.57+side*1.09,[x]=site(z,side*(3.91+1.1*cos(i)))
   if(!free(x,z,.72))continue
   const f=at(x,z),H=9.2+2.41*sin(i*1.73)
   f.cyl(0,H*.38,0,.49,H*.86,'#62513f')
   for(let k=0;k<4;k++){
    const t=k*1.72+i,u=2.12*cos(t),v=2.19*sin(t),y=H+k*.74
    f.rod(0,3.18,0,u,y,v,.18,'#574838')
    f.part('stone',u,y,v,5.48,5.86,5.4,(i+k)%2?'#4f7338':'#668844',t)
   }
  }
 }
 art.level('land')
}
