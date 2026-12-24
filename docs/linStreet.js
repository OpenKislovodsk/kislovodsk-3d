// Lineynaya and Gastello are stationed by Z. The hospital approach uses X.
const {PI,sin,cos,atan2}=Math
function at(r,id,n,d){
 const a=r[id][2],j=id===973?0:1
 let i=0
 while(i+4<a.length&&a[i+2+j]<n)i+=2
 const dx=a[i+2]-a[i],dz=a[i+3]-a[i+1],t=atan2(dz,dx)
 const k=(n-a[i+j])/(j?dz:dx)
 return [a[i]+k*dx-d*sin(t),a[i+1]+k*dz+d*cos(t),t]
}
function trace(r,id,a,b,d){
 const out=[]
 for(let n=a;n<b;n+=1.47)out.push(...at(r,id,n,d).slice(0,2))
 return [...out,...at(r,id,b,d).slice(0,2)]
}
export function linBays(r){
 const list=[]
 for(const [id,d,...ns] of [
  [378,-4.22,-736,-731,-726,-716,-711,-576,-568,-560],
  [378,4.25,-615,-608,-600,-592],
  [973,-4.52,-1752,-1745]
 ])for(const n of ns){
  const [x,v,t]=at(r,id,n,d)
  list.push([x,v,(d>0?PI/2:-PI/2)-t,0,'hillside'])
 }
 return list
}
const paths=[[378,-739,-706,3.52],[378,-686,-659,-3.45],[378,-640,-585,-3.46],[378,-583,-555,3.36],[381,-798,-757,3.68],[381,-740,-705,3.57],[381,-686,-646,3.61]]
export function linWalks(map){
 const r=map.r.slice(),p=map.p.slice()
 for(const [id,n] of [[378,-740],[381,-811]]){
  const [w,name,a]=r[id]
  const end=a.findIndex((v,i)=>i%2&&v>n)-1
  r[id]=[w,name,[...a.slice(0,end),...at(r,id,n,0).slice(0,2)]]
 }
 for(const args of paths)p.push([1.07,'',trace(map.r,...args)])
 return {...map,r,p}
}
export function paintLin(c,r,real,fine){
 const tar=real?'#75736f':'#97928a',gravel=real?'#988777':'#b29f89'
 c.save();c.lineJoin='round';c.lineCap='butt';c.setLineDash([])
 function line(a,w,col){
  c.beginPath()
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.strokeStyle=col;c.lineWidth=w;c.stroke()
 }
 const strip=(id,a,b,d,w,col)=>line(trace(r,id,a,b,d),w,col)
 // Feather the gravel edge where it meets the base road finish.
 const approach=trace(r,378,-751,-538,0)
 function fade(col){
  const g=c.createLinearGradient(...approach.slice(0,2),...approach.slice(-2))
  g.addColorStop(0,col+'00')
  g.addColorStop(.068,col)
  g.addColorStop(.97,col)
  g.addColorStop(1,col+'00')
  return g
 }
 line(approach,7.13,fade('#a39885'))
 line(approach,5.86,fade(gravel))
 for(const d of [-1.02,1.02])strip(378,-739,-546,d,.89,'#685c4d38')
 strip(381,-810,-641,0,5.62,tar)
 strip(973,-1832,-1668,0,5.72,real?'#91887c':'#a5a095')
 strip(973,-1756,-1734,-5.1,6.15,'#b0a38e')
 strip(381,-807,-794,-5.39,5.21,'#958b7c')
 for(const [id,a,b,d] of paths)if(id===381||a< -700)strip(id,a,b,d,1.36,'#b6ab98')
 for(const [x,z,a] of linBays(r)){
  const u=3.47*sin(a),v=3.47*cos(a)
  line([x-u,z-v,x+u,z+v],3.09,'#a89a87')
 }
 if(fine)for(let n=-740;n< -545;n+=.39){
  const [x,z]=at(r,378,n,2.65*sin(n*5.359))
  if(Math.abs(n+696)<3.5)continue
  line([x,z,x+.13+.09*sin(n),z-.12],.12,'#483a313f')
 }
 c.restore()
}
export function linSigns(art,height){
 art.level('land',290)
 const a=.4366,d=3.58,x=-1674-2.18*cos(a)-d*sin(a),z=-507+d*cos(a)-2.18*sin(a)
 const q=art.place(x,height(x,z),z,a+PI/2)
 q.cyl(0,3.12,0,.078,1.26,'#777772')
 for(let i=0;i<7;i++)q.box(0,3.14+i*.069,.08,.14+i*.13,.077,.045,'#fff9eb')
 for(const s of [-1,1])q.rod(0,3.07,.12,s*.53,3.92,.12,.085,'#bf3124')
 q.box(0,3.92,.12,1.08,.085,.085,'#bf3124')
 art.level('land')
}
