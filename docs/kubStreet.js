const {PI,sin,cos,hypot,atan2}=Math
function site(r,id,n,d){
 const a=r[id][2]
 const step=a[0]<a.at(-2)?2:-2
 let i=id===442?10:step===2?0:a.length-2
 while(i+2*step>=0&&i+2*step<a.length&&a[i+step]<n)i+=step
 const dx=a[i+step]-a[i],dz=a[i+step+1]-a[i+1],t=atan2(dz,dx)
 const k=(n-a[i])/dx
 return [a[i]+dx*k-d*sin(t),a[i+1]+dz*k+d*cos(t),t]
}
function trace(r,id,lo,hi,d){
 const a=[]
 for(let n=lo;n<hi;n+=1.5)a.push(...site(r,id,n,d).slice(0,2))
 return [...a,...site(r,id,hi,d).slice(0,2)]
}

// Narrow shared lanes with no separate sidewalks.
const paths=[[446,-1076,-864,2.14],[446,-842,-793,-2.12],[442,-1107,-929,2.09],[442,-901,-864,0.78]]
export function kubWalks(map){
 const r=map.r.slice(),p=map.p.slice()
 for(const i of [446,442])r[i]=[r[i][0],'',r[i][2]]
 for(const args of paths)p.push([1.05,'',trace(r,...args)])
 return {...map,r,p}
}
export function kubBays(r){
 const out=[]
 for(const [id,d,...ns] of [

  [446,4.23,-1051,-936],[442,4.28,-1065,-928]
 ]){
  for(const n of ns){
   const [x,z,t]=site(r,id,n,d)
   out.push([x,z,(d>0?PI/2:-PI/2)-t,0,'hillside'])
  }
 }
 return out
}
export function paintKub(c,r,real,fine){
 const tar=real?'#827c71':'#989186'
 c.save();c.lineJoin='round';c.lineCap='butt'
 function line(a,w,col,dash=[]){
  c.beginPath();c.lineWidth=w;c.strokeStyle=col;c.setLineDash(dash)
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.stroke()
 }

 for(const id of [446,442]){
  const a=r[id][2]
  line(a,5.86,'#91896e')
  line(a,4.93,'#b1a48d')
  line(a,3.42,id===446?tar:'#a1907b')
  if(fine){
   line(a,3.9,'#d9c8ac35',[.17,1.7,.12,2.14])
   line(a,2.5,'#5e534430',[.17,4.61,.33,3.27])
  }
 }
 const bend=r[442][2].slice(0,16)
 line(bend,5.7,'#7d844c')
 line(bend,3.31,'#a09072')
 line(bend,.72,'#737e42')
 line(trace(r,442,-1093,-1044,0),.48,'#84804d')
 for(const d of [-.91,.91])line(trace(r,442,-1093,-944,d),.68,'#b0a087')
 for(const [x,z,t] of kubBays(r)){
  const u=3.3*sin(t),v=3.3*cos(t)
  line([x-u,z-v,x+u,z+v],2.84,'#aa9c82')
 }
 c.restore()
}
export function kubStreet(art,height,r,p,b,lamps=[]){
 const at=(x,z,t=0)=>art.place(x,height(x,z),z,t)
 const bays=kubBays(r)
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
  [446,4.1,-1071,-993,-957,-919,-823,-804],[446,-4.1,-1038,-913,-875,-799],
  [442,4.2,-1100,-1083,-1047,-992,-975,-962],[442,-4.1,-1087,-1073,-1035,-987,-948,-892]
 ])for(const n of ns){
  const [x,z]=site(r,id,n,d)
  tree(x,z,n)
 }
 for(const [x,z] of [[-1095,379],[-1104,389],[-1114,400],[-1118,411],[-1113,420]])tree(x,z,x)
 for(const [id,a,end,d] of [[446,-894,-866,-3.84],[446,-999,-979,3.86],[442,-986,-955,3.78],[442,-1097,-1077,-3.88]]){
  for(let n=a;n<end;n+=1.64){
   const [x,z,t]=site(r,id,n,d)
   at(x,z,t).part('hedge',0,.57,0,2.16,1.36+.22*sin(n),1.34,'#476632',n)
  }
 }
 art.level('land')
}
