// Prudnaya, looking uphill. Offsets are positive on the river side.
// Use easting on the long approach and southing on the winding last section.
const {PI,atan2,sin,cos,hypot}=Math
function at(r,id,n,d){
 const a=r[id][2],j=id===956?0:1
 let i=a.length-2
 while(i>2&&a[i-2+j]<n)i-=2
 const dx=a[i-2]-a[i],dz=a[i-1]-a[i+1],t=atan2(dz,dx),k=(n-a[i+j])/(j?dz:dx)
 return [a[i]+k*dx-d*sin(t),a[i+1]+k*dz+d*cos(t),t]
}
const pt=(r,n,d)=>at(r,956,n,d).slice(0,2)
function trail(r,a,end,d){
 const line=[]
 for(let n=a;n<end;n+=2)line.push(...pt(r,n,d))
 return [...line,...pt(r,end,d)]
}
export function pruBays(r){
 const out=[]
 for(const [d,...xs] of [
  [5.02,-92,-85],[4.96,117,124],[6.4,215,222],[-5,292],[5.4,398],
  [-5.2,432,439],[-5.1,473,480,529,536,582],[5.1,557],[-5.06,646,650,662,666]
 ])for(const x of xs){
  const [u,v,t]=at(r,956,x,d)
  out.push([u,v,(d>0?PI/2:-PI/2)-t,0,'hillside'])
 }
 return out
}
export function preparePru(map,city){
 for(const [i,h,f] of [[8721,10.1,3],[16782,7.1,2],[8748,6.8,2],[8781,6.8,2],[8754,6.8,2]]){
  city.b[i][1]=h;city.b[i][2]=f
 }
 // Bypass the garage apron and the projecting wall at 65A.
 const a=map.p[2004][2]
 a.splice(10,4,...pt(map.r,286,-7.7),...pt(map.r,296,-7.7),...pt(map.r,304,-5.1),...pt(map.r,336,-5.1),...pt(map.r,361,-5.1))
}
export function pruWalks(map){
 const r=map.r.slice(),p=map.p.slice()
 for(const i of [956,957])r[i]=[r[i][0],'',r[i][2]]
 const south=[...trail(r,550,560,7.67),...trail(r,565,651,4.6)]
 p.push([1.46,'',south],[1.37,'',trail(r,563,593,-7.58)])
 p.push([1.54,'',[...pt(r,570,-7.58),...pt(r,570,4.6)]])
 return {...map,r,p}
}
export function paintPru(c,r,real,fine){
 c.save();c.lineJoin='round';c.lineCap='butt';c.setLineDash([])
 function line(a,w,col){
  c.beginPath()
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.strokeStyle=col;c.lineWidth=w;c.stroke()
 }
 const tar=real?'#817e79':'#959492',dust='#aca494'
 for(const i of [956,957]){
  const a=r[i][2]
  line(a,8.52,dust);line(a,6.65,i===956?tar:'#938e84')
  if(fine)for(let j=2;j<a.length;j+=2){
   const dx=a[j]-a[j-2],dz=a[j+1]-a[j-1],len=hypot(dx,dz)
   for(let k=.2;k<len;k+=1.2){
    const d=(sin(k)>0?1:-1)*(3.58+.46*cos(j*k))
    c.beginPath()
    c.arc(a[j-2]+(dx*k-dz*d)/len,a[j-1]+(dz*k+dx*d)/len,.07+.05*sin(j+k),0,2*PI)
    c.fillStyle='#887e70';c.fill()
   }
  }
 }
 line(trail(r,392,426,-5.28),5.61,'#ada399')
 line(trail(r,650,677,8.6),10.9,'#928e84')
 for(const [,,a] of pruWalks({r,p:[]}).p.slice(0,2))line(a,1.58,'#c9beae')
 for(const [x,z,t] of pruBays(r))line([x-3.43*sin(t),z-3.43*cos(t),x+3.43*sin(t),z+3.43*cos(t)],3.93,'#a29b8f')
 c.restore()
}
export function pruStreet(art,height,r,p,b,lamps=[]){
 art.level('land',340)
 const place=(id,n,d)=>{
  const [x,z,t]=at(r,id,n,d)
  return art.place(x,height(x,z),z,t)
 }
 // Advance warning with speed limit and paired crossing boards.
 const sign=place(956,523,4.49).frame(0,0,0,PI/2)
 sign.cyl(0,1.6,0,.071,3.72,'#7d8078')
 sign.part('orb',0,2.38,0,.83,.83,.091,'#b73b25')
 sign.part('orb',0,2.38,.052,.65,.65,.039,'#fffaf3')
 sign.sign(0,2.38,.078,.49,.36,'40','#26262a','#fffaf3',true)
 for(let j=0;j<=15;j++){
  sign.box(0,3.62-j*.05,0,.054+j*.058,.054,.062,'#b63624')
  if(j>=3&&j<14)sign.box(0,3.62-j*.05,.044,.04+(j-3)*.059,.054,.035,'#faf8eb')
 }
 sign.part('orb',0,3.07,.081,.35,.148,.031,'#292729')
 for(const d of [-1,1]){
  const f=place(956,570-d*2.55,d*3.64).frame(0,0,0,d*PI/2)
  f.cyl(0,1.57,0,.066,3.89,'#727675')
  for(const y of [2.33,3.19]){
   f.box(0,y,0,.8,.8,.08,'#295a97')
   for(let j=0;j<12;j++)f.box(0,y+.32-j*.051,.071,.051+j*.055,.055,.04,'#fffefa')
  }
  f.part('orb',0,3,.103,.41,.155,.04,'#292627')
  f.part('orb',.045,2.45,.1,.084,.084,.044,'#202328')
  f.rod(.033,2.41,.106,0,2.23,.106,.06,'#202328')
  for(const s of [-1,1]){
   f.rod(0,2.23,.11,.108*s,2.125,.11,.042,'#202328')
   f.rod(.022,2.35,.11,.1*s,2.27,.11,.033,'#202328')
  }
 }
 // Service pipe and concrete kerb follow both the curve and the local grade.
 function edge(a,end,d,h,col,w){
  let last
  for(let z=a;z<=end;z++){
   const [x,v]=at(r,957,z,d),y=height(x,v)
   if(last){
    const [u,k,l]=last,dx=x-u,dz=v-l
    art.place(u,k,l,atan2(dz,dx)).rod(0,h,0,hypot(dx,dz),y-k+h,0,w,col)
   }
   last=[x,y,v]
  }
 }
 edge(2055,2213,4.21,.14,'#a09886',.36)
 edge(2056,2212,6.99,.87,'#d8ad42',.125)
 for(let z=2056;z<2213;z+=4){
  const f=place(957,z,6.99)
  f.box(0,.27,0,.12,1.26,.14,'#69604c')
 }
 for(const [start,end,d] of [[2058,2097,9.4],[2103,2194,9.1],[2089,2160,-6.3],[2175,2208,-7.15]]){
  for(let z=start;z<end;z+=3.45+.64*sin(z)){
   const f=place(957,z,d+cos(z))
   if(d>0||z>2104)f.part('hedge',0,.72,0,4.8,2.5+sin(z),3.68,'#67833c',z)
   if(cos(z)<.08)continue
   f.cyl(0,1.77,0,.26,4.21,'#674e3a')
   for(const j of [-1,1]){
    f.rod(0,1.91,0,1.42*j,4.42,cos(z+j),.135,'#674e3a')
    f.part('stone',1.3*j,5.52+sin(z+j),cos(z+j),5.26,5.9,5.25,j>0?'#65883d':'#496c36',z)
   }
  }
 }
 for(let x=651;x<672;x+=2.89){
  const f=place(956,x,-8.54)
  f.part('hedge',0,1,0,5.23,3.58,3.86,'#4c6b31',x)
  if(sin(x)>0){
   f.cyl(0,1.88,0,.38,5.1,'#695440')
   f.part('stone',0,6,0,6.34,7.83,6.51,'#517438',x)
  }
 }
 art.level('land')
}
