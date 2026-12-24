// Distances on Zhukovskogo are eastings. Positive offsets face south.
const {sin,cos,atan2,PI}=Math
function at(r,x,d){
 const a=r[x<958?57:1784][2]
 let i=0
 while(i+4<a.length&&a[i+2]<x)i+=2
 const t=atan2(a[i+3]-a[i+1],a[i+2]-a[i])
 return [x-d*sin(t),a[i+1]+(x-a[i])*Math.tan(t)+d*cos(t),t]
}
const pt=(r,x,d)=>at(r,x,d).slice(0,2)
const lots=[[626,8,6.04],[731,9,-6.04],[818,8,6.04]]
export function zhukBays(r){
 const out=[]
 for(const [start,n,d] of lots)for(let j=0;j<n;j++){
  const [x,z,t]=at(r,start+j*3.08,d)
  out.push([x,z,-t+(j%3?PI:0),2,'hillside'])
 }
 for(const u of [493,500,507,565,660,667,674,1363]){
  const [x,z,t]=at(r,u,4.54)
  out.push([x,z,PI/2-t,0,'hillside'])
 }
 return out
}
// Carry the existing sidewalks around the parking aprons, preserving endpoints.
function paths(r,p){
 const a=p[1119][2],b=p[1120][2]
 return [
  [...a.slice(0,12),...pt(r,722,-9.8),...pt(r,767,-9.8),...a.slice(12)],
  [...b.slice(0,24),...pt(r,622,9.84),...pt(r,652,9.84),...b.slice(24,34),...pt(r,812,10),...pt(r,847,10),...b.slice(34)],
  [...pt(r,1297,-3.29),...pt(r,1351,-3.29),...pt(r,1365,-3.29),...pt(r,1379,-3.29),...pt(r,1447,-3.29)]
 ]
}
// Do this before other street modules remove or append path records.
export function prepareZhuk(map){
 const p=map.p,[a,b,c]=paths(map.r,p)
 map.zhPaths=[a,b,c]
 p[1119]=[1.78,'',a];p[1120]=[1.78,'',b];p.push([1.12,'',c])
}
export function zhukWalks(map){
 const r=map.r.slice()
 for(const i of [57,1784])r[i]=[r[i][0],'',r[i][2]]
 return {...map,r}
}
export function paintZhuk(c,r,p,real,fine){
 c.save();c.lineJoin='round';c.lineCap='butt';c.setLineDash([])
 function line(a,w,col){
  c.beginPath()
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.strokeStyle=col;c.lineWidth=w;c.stroke()
 }
 const [north,south,edge]=p
 line(r[57][2],5.69,real?'#787775':'#909193')
 line(r[1784][2],5.62,real?'#8d8983':'#989896')
 line([...pt(r,1359,0),...r[1784][2].slice(-6)],5.63,'#ada398')
 for(const [start,n,d] of lots)line([...pt(r,start-2,d),...pt(r,start+3.08*n,d)],6.28,'#958f85')
 for(const [x,z,t,kind] of zhukBays(r))if(!kind)line([x-3.4*sin(t),z-3.4*cos(t),x+3.4*sin(t),z+3.4*cos(t)],3.56,'#968e84')
 for(const a of [north,south,edge])line(a,a===edge?1.17:1.9,'#bcb6ac')
 if(fine){
  for(let x=1366;x<1446;x+=1.24)line([...pt(r,x,-3.85),...pt(r,x,-2.73)],.06,'#867f77')
  line([...pt(r,555,0),...pt(r,602,0)],.115,'#e6dfcb')
  for(const x of [548,628]){
   const q=pt(r,x,-1.3)
   line([...q,...pt(r,x+2,-2.04),...pt(r,x+2,-.56),...q],.13,'#e9e4d5')
  }
  for(const x of [390,458,548,687,797,1093,1147,1150,1252,1323]){
   const [u,v]=pt(r,x,1.32*sin(x))
   c.beginPath();c.arc(u,v,.38,0,2*PI);c.fillStyle='#565451';c.fill()
   c.strokeStyle='#a29a8f';c.lineWidth=.072;c.stroke()
  }
 }
 c.restore()
}
export function zhukStreet(art,height,r){
 art.level('land',330)
 function place(n,d){
  const [x,z,t]=at(r,n,d)
  return art.place(x,height(x,z),z,t)
 }
 // Fluorescent crossing boards outside the walking strip.
 for(const [n,d] of [[602.6,3.42],[612,-3.44],[926.3,3.41],[937,-3.41]]){
  const sign=place(n,d).frame(0,0,0,d>0?PI/2:-PI/2)
  sign.cyl(0,1.36,0,.077,3.29,'#787d7e')
  sign.box(0,2.61,0,.99,.99,.08,'#c6d747')
  sign.box(0,2.61,.052,.78,.78,.038,'#265a99')
  for(let j=0;j<12;j++)sign.box(0,2.93-.052*j,.082,.05+j*.056,.055,.032,'#f6f8f7')
  sign.part('orb',.045,2.74,.11,.079,.079,.038,'#232128')
  for(const t of [-1,1]){
   sign.rod(0,2.52,.11,.11*t,2.41,.11,.043,'#232128')
   sign.rod(.022,2.65,.11,.11*t,2.55,.11,.033,'#232128')
  }
  sign.rod(0,2.52,.11,.04,2.7,.11,.053,'#232128')
 }
 // Retaining wall, metal pickets and concrete slabs above the bend.
 for(let n=1296;n<1449;n+=1.82){
  if(n>1305&&n<1316)continue
  const f=place(n,-4.27),h=1.36+1.66*Math.min(1,Math.max(0,(n-1326)/42))
  f.box(0,h*.5-.45,0,2.23,h+.9,.46,'#b8ab99')
  f.box(0,h,0,2.23,.14,.55,'#968b7f')
  for(const y of [.14,.82])f.box(0,h+y,0,2.19,.06,.07,'#494641')
  for(let j=-3;j<=3;j++)f.box(j*.304,h+.49,0,.054,1.02,.056,'#454240')
 }
 for(let n=1297;n<1448;n+=5.2){
  if(n>1301&&n<1321)continue
  const f=place(n,-8.3)
  f.cyl(0,2.55,0,.36,6.1,'#574737')
  f.part('stone',0,6.46+sin(n),0,7.1,7.5,6.5,sin(n)>0?'#547338':'#648641',n)
 }
 for(let n=1298;n<1351;n+=2.1){
  const f=place(n,5.8+sin(n)*.71)
  f.part('hedge',0,1.6,0,4.6,5+2*cos(n),4.4,sin(n)>0?'#4e6a32':'#65813c',n)
 }
 art.level('land')
}
