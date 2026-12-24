const {PI,sin,cos,hypot,atan2}=Math
// Use x on Rubina and z on Uchitelskaya and the eastern descent.
function site(r,id,n,d){
 const a=r[id][2],j=id===603||id===604&&n<-900?0:1,step=id===613?-2:2
 let i=id===613?a.length-2:id===604&&j?4:0
 while(i+2*step>=0&&i+2*step<a.length&&a[i+step+j]<n)i+=step
 const dx=a[i+step]-a[i],dz=a[i+step+1]-a[i+1],t=atan2(dz,dx)
 const k=(n-a[i+j])/(j?dz:dx)
 return [a[i]+dx*k-d*sin(t),a[i+1]+dz*k+d*cos(t),t]
}
function trace(r,id,lo,hi,d){
 const a=[]
 for(let n=lo;n<hi;n+=1.5)a.push(...site(r,id,n,d).slice(0,2))
 return [...a,...site(r,id,hi,d).slice(0,2)]
}

// Narrow shared lanes with no separate sidewalks.

const paths=[[603,-1697,-1511,-3.02],[603,-1498,-1372,3.01],[604,-1054,-994,3.04],[604,-359,-295,-3.06],[612,-337,-283,3.02],[613,-262,-60,3.01]]
export function rubWalks(map){
 const r=map.r.slice(),p=map.p.slice()
 r[603]=[r[603][0],r[603][1],r[603][2].slice(14)]
 for(const i of [604,612,613])r[i]=[r[i][0],'',r[i][2]]
 for(const args of paths)p.push([1.05,'',trace(map.r,...args)])
 return {...map,r,p}
}
export function rubBays(r){
 const out=[]
 for(const [id,d,...ns] of [
  [603,4.21,-1667,-1660,-1380],[603,-4.21,-1546,-1539],
  [612,-4.12,-325],[613,4.22,-201]
 ]){
  for(const n of ns){
   const [x,z,t]=site(r,id,n,d)
   out.push([x,z,(d>0?PI/2:-PI/2)-t,0,'hillside'])
  }
 }
 return out
}
export function paintRub(c,r,real,fine){
 const tar=real?'#827c71':'#989186'
 c.save();c.lineJoin='round';c.lineCap='butt'
 function line(a,w,col,dash=[]){
  c.beginPath();c.lineWidth=w;c.strokeStyle=col;c.setLineDash(dash)
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.stroke()
 }
 for(const id of [603,604,612,613]){
  const a=id===603?r[id][2].slice(0,16):r[id][2],gravel=id===612||id===613
  line(a,5.85,gravel?'#8a9157':'#b4ac9b')
  line(a,gravel?4.33:4.89,gravel?'#b7aa93':tar)
  if(fine){
   line(a,4.1,'#dac7ab36',[.17,1.7,.12,2.14])
   line(a,2.5,'#5e534426',[.17,4.61,.33,3.27])
  }
 }
 line(trace(r,603,-1454,-1415,.19),.66,'#736b60')
 line(r[604][2].slice(8),5.57,'#b0a48e')
 line(trace(r,613,-147,-81,0),.43,'#858054')
 for(const d of [-.88,.88])line(trace(r,613,-267,-65,d),.67,'#c3b59e')
 for(const [x,z,t] of rubBays(r)){
  const u=3.29*sin(t),v=3.29*cos(t)
  line([x-u,z-v,x+u,z+v],2.77,'#ac9f8c')
 }
 c.restore()
}
export function rubStreet(art,height,r,p,b,lamps=[]){
 const at=(x,z,t=0)=>art.place(x,height(x,z),z,t)
 const bays=rubBays(r)
 art.level('land',430)
 function tree(x,z,n){
  if(lamps.some(([u,v])=>hypot(x-u,z-v)<1.7)||bays.some(([u,v])=>hypot(x-u,z-v)<3.84))return
  const f=at(x,z)
  const h=5.3+sin(n)
  f.cyl(0,1.87,0,.27,4.36,'#69513e')
  for(let i=0;i<3;i++){
   const u=cos(n+2.38*i),v=sin(n+2.38*i)
   f.rod(0,1.9,0,u*1.2,h*.8,v*1.2,.14,'#695341')
   f.part('stone',u*1.2,h*.81+i*.61,v*1.2,4.23,4.59,4.11,i%2?'#507035':'#65833b',i)
  }
 }
 for(const [id,d,...ns] of [

  [603,-4.28,-1665,-1639,-1610,-1534,-1494,-1485],
  [603,4.11,-1680,-1617,-1594,-1499,-1455,-1393],
  [604,4.1,-1024,-1010,-329,-314],[604,-4.05,-323,-308],
  [612,4.24,-332,-325,-304],[612,-4.14,-297],
  [613,4.28,-247,-238,-212,-152,-121,-105,-95,-86,-74],
  [613,-4.19,-224,-190,-162,-137,-114,-92]
 ])for(const n of ns){
  const [x,z]=site(r,id,n,d)
  tree(x,z,n)
 }
 for(const [id,a,end,d] of [[603,-1500,-1480,-3.95],[603,-1462,-1450,3.91],[604,-1022,-1010,3.65],[604,-361,-342,3.68],[613,-262,-234,3.9],[613,-191,-131,-3.97],[613,-139,-68,3.9]]){
  for(let n=a;n<end;n+=1.64){
   const [x,z,t]=site(r,id,n,d)
   at(x,z,t).part('hedge',0,.61,0,2.16,1.47+.26*sin(n),1.34,'#476632',n)
  }
 }
 for(const [id,n,d] of [[612,-294,-4.1],[604,-339,4.3]]){
  const f=at(...site(r,id,n,d))
  f.cyl(0,2.43,0,.31,5.54,'#72543e')
  for(let j=0;j<7;j++)f.part('stone',0,2+j*.87,0,4.4-.49*j,3.42,4.4-.49*j,j%2?'#365f52':'#457265',j)
 }
 for(const [id,start,end,d,col] of [[612,-339,-319,5.6,'#aaa398'],[612,-300,-289,-5.8,'#ba9071'],[613,-189,-176,5.7,'#994c34'],[613,-191,-182,-5.65,'#3e7264'],[613,-135,-115,5.75,'#aa5f43']]){
  for(let n=start;n<end;n+=1.65){
   const [x,z,t]=site(r,id,n,d),f=at(x,z,t)
   f.box(0,.68,0,1.98,2.33,.28,col)
   f.box(0,1.89,0,2,.12,.38,'#807b70')
  }
 }
 // Short stone treads in the grassy bank east of the gravel lane.
 for(let i=0;i<6;i++){
  const x=-1373+i*.38,z=-245-i*.61
  const f=at(x,z,Math.atan2(.53,.85))
  f.box(0,-.14,0,1.42,.43,.59,'#a79a82')
  f.box(0,.085,.21,1.44,.043,.19,'#c2b8a6')
 }
 // Recessed garage along the diagonal facade of the building at Aviatsii 76.
 const g=at(-1317.76,-70.12,atan2(11,13))
 g.box(0,1.15,0,5.02,2.72,.18,'#5a352d')
 g.box(0,2.58,.31,5.64,.17,1.06,'#bbb8ac')
 for(const side of [-1,1]){
  g.box(2.56*side,1.11,0,.29,2.94,.31,'#a6583e')
  g.box(.16*side,1.2,.126,.08,.31,.07,'#322b26')
 }
 g.box(0,1.12,.102,.034,2.65,.04,'#322b26')
 for(let i=0;i<7;i++)g.box(0,2.78+i*.19,0,5.48,.173,.23,i%2?'#a45137':'#b76447')
 art.level('land')
}
