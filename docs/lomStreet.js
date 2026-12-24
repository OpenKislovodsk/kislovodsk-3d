// Lomonosova, estimated from street views. The centreline runs from
// Krylova towards Katykhina. On the middle stretch use z as the station.
const {atan2,sin,cos,PI,hypot}=Math
function at(r,n,d=0){
 const a=r[362][2]
 let j=2
 if(n>0){
  while(j<a.length-2&&a[j+1]>n)j+=2
 }else while(j<a.length-2&&a[j]<n)j+=2
 const dx=a[j]-a[j-2],dz=a[j+1]-a[j-1],t=atan2(dz,dx)
 const u=n>0?(n-a[j+1])/dz:(n-a[j])/dx
 return [a[j]+u*dx-d*sin(t),a[j+1]+u*dz+d*cos(t),t]
}
const point=(...args)=>at(...args).slice(0,2)
export const lomWall={
 7826:'#d39f90',1495:'#d8cdb2',7829:'#a8a291',7830:'#e3ded1',7831:'#e3ded1',
 16355:'#c1d8af',1475:'#ac573f',1432:'#c58b4f',1441:'#948c81',1480:'#eee8dd',1321:'#a95038',16460:'#c8bda4'
}
export const lomRoof={7826:'#9d4b38',1495:'#797871',1321:'#949691',1366:'#987063',16460:'#814638'}
export function prepareLom(map,city){
 for(const [i,h,f] of [[1480,6.8,2],[1321,3.7,1]]){
  city.b[i][1]=h;city.b[i][2]=f
 }
}
function aprons(r){
 return [[-1071,-4.17],[-1078,-4.17],[926,4.26]].map(([n,d])=>{
  const [x,z,t]=at(r,n,d)
  return [x,z,(d>0?PI/2:-PI/2)-t,0,'hillside']
 })
}
export function lomBays(r){
 // The two upper pull-offs have a 31–33% compound grade in the elevation
 // grid. Keep the gravel there without spawning cars above the slope.
 return aprons(r).slice(2)
}
function walks(r){
 return [-4.38,4.38].map(d=>[...point(r,-1562,d),...point(r,-1551,d)])
}
export function lomWalks(map){
 const r=map.r.slice(),p=map.p.slice()
 r[362]=[r[362][0],'',r[362][2]]
 for(const a of walks(r))p.push([1.23,'',a])
 p.push([1.48,'',[...point(r,-1556,-4.38),...point(r,-1556,4.38)]])
 return {...map,r,p}
}
export function paintLom(c,r,real,fine){
 c.save();c.setLineDash([]);c.lineJoin='round';c.lineCap='butt'
 function line(a,w,col){
  c.beginPath()
  for(let j=0;j<a.length;j+=2)c.lineTo(a[j],a[j+1])
  c.lineWidth=w;c.strokeStyle=col;c.stroke()
 }
 const a=r[362][2]
 for(const b of walks(r))line(b,1.32,'#b7ae99')
 for(const [x,z,t] of aprons(r))line([x-3.46*sin(t),z-3.46*cos(t),x+3.46*sin(t),z+3.46*cos(t)],3.17,'#a69a84')
 line([...point(r,-1549,3.87),...point(r,-1545,3.87)],2.15,'#a69e90')
 // Dusty edges, a worn central strip and irregular patches of exposed aggregate.
 line(a,7.52,real?'#938a70':'#a49a83')
 line(a,5.86,'#a79983')
 line(a,4.95,real?'#988c7d':'#a89e8f')
 line(a.slice(0,12),5.02,real?'#837f77':'#99958e')
 if(fine){
  let seed=362
  const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
  const colors=['#554a423c','#ece0c037','#453f3834','#cec1ab48']
  for(let j=2;j<a.length;j+=2){
   const dx=a[j]-a[j-2],dz=a[j+1]-a[j-1],l=hypot(dx,dz)
   for(let s=0;s<l;s+=.57){
    const v=random()*5.65-2.825,x=a[j-2]+(s*dx-v*dz)/l,z=a[j-1]+(s*dz+v*dx)/l
    const patch=random()<.13
    for(let k=0;k<(patch?10:2);k++){
     const size=patch?.135:.058
     c.beginPath();c.arc(x+(random()-.5)*.68,z+(random()-.5)*.63,.018+size*random(),0,2*PI)
     c.fillStyle=colors[Math.floor(4*random())];c.fill()
    }
   }
  }
 }
 c.restore()
}
export function lomStreet(art,height,r){
 art.level('land',350)
 function place(n,d){
  const [x,z,t]=at(r,n,d)
  return art.place(x,height(x,z),z,t)
 }
 // Two wheeled refuse containers just before the pedestrian crossing.
 for(const [n,col,lid] of [[-1547.75,'#c04425','#ef6736'],[-1546.45,'#267061','#385548']]){
  const f=place(n,4.11)
  for(const x of [-.52,.52])for(const z of [-.335,.335])f.part('orb',x,.13,z,.14,.236,.236,'#252626')
  f.box(0,.64,0,1.21,.94,.91,col)
  f.box(0,1.15,0,1.32,.12,1.01,lid)
  f.box(0,1.23,0,1.24,.081,.73,lid)
  for(const u of [-.46,-.22,.22,.46])f.box(u,.63,-.46,.056,.76,.043,lid)
  for(const x of [-.655,.655])f.box(x,.93,0,.09,.075,.59,'#514840')
 }
 for(const s of [-1,1]){
  const f=place(-1556-s*1.95,s*3.42).frame(0,0,0,s*PI/2)
  f.cyl(0,1.42,0,.08,3.78,'#85867e')
  f.box(0,2.19,0,1.02,1.02,.085,'#d2dc44')
  f.box(0,2.19,.05,.81,.81,.035,'#205493')
  for(let j=0;j<=14;j++)f.box(0,2.52-.045*j,.08,.045+j*.046,.049,.036,'#fffdf3')
  f.part('orb',.043,2.29,.105,.1,.103,.051,'#21242a')
  f.rod(.03,2.24,.11,-.018,2.095,.11,.061,'#21242a')
  for(const k of [-1,1]){
   f.rod(-.018,2.095,.11,k*.123,1.97,.11,.042,'#21242a')
   f.rod(.021,2.17,.11,k*.11,2.1,.11,.04,'#21242a')
  }
  f.box(0,2.91,0,.255,.25,.18,'#494b49')
  f.part('orb',0,2.91,.105,.161,.161,.05,'#e9ad30')
  f.box(0,3.31,0,.81,.058,.63,'#35415a',0,0,0,.42)
 }
}
