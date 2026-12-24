// Local +Z faces the street. Match the shell elevations used in scene.js.
export function ozEast(art,height,r,p,b){
 art.level('land',430)
 function face(id,i,j,draw){
  const a=b[id][5],x=a[2*i],z=a[2*i+1],dx=a[2*j]-x,dz=a[2*j+1]-z
  const h=[]
  for(let k=0;k<a.length-2;k+=2)h.push(height(a[k],a[k+1]))
  const base=h.reduce((s,y)=>s+y,0)/h.length
  draw(art.place(x,base,z,Math.atan2(dz,dx)),Math.hypot(dx,dz),
   Math.max(b[id][1],Math.max(...h)+1-base),Math.min(...h)-base-1)
 }
 face(4324,0,3,(f,w,h,low)=>{
  f.box(w/2,(h+low)/2,.18,w,h-low,.37,'#999893')
  f.box(w/2,h-.12,.39,w+.45,.44,.92,'#443e39')
  f.box(w/2,h+.12,.41,w+.52,.08,.98,'#85827b')
  for(const [x,col] of [[w*.26,'#81b9b7'],[w*.73,'#995f45']]){
   const [X,,Z]=f.world(x,0,.48),y=height(X,Z)-f.world(0,0,0)[1]
   const H=Math.max(.65,Math.min(2.72,h-y-.44))
   f.box(x,y+H/2,.39,4.6,H+.21,.1,'#463d36')
   for(const s of [-1,1]){
    const u=x+s*1.12
    f.box(u,y+H/2,.46,2.19,H,.09,col)
    for(const v of [.16,H-.16])f.box(u,y+v,.52,2.15,.067,.044,'#61584e')
    f.box(x+s*.16,y+1.08,.56,.052,.31,.092,'#413931')
   }
  }
 })
 face(13836,3,2,(f,w,h,low)=>{
  f.box(w/2,(h+low)/2,.18,w,h-low,.4,'#79543f')
  f.box(w/2,h,.28,w+.56,.25,1.03,'#453f39')
  f.box(1.2,1,.42,1.26,2.42,.12,'#503b31')
  f.box(w*.685,1.72,.42,2.33,1.36,.11,'#c3af91')
  for(const s of [-1,1])f.box(w*.685+s*.55,1.72,.5,1.02,1.17,.08,'#435459')
 })
 for(const [i,j] of [[2,1],[1,0]])face(3408,i,j,(f,w,h,low)=>{
  f.box(w/2,(h+low)/2,.16,w,h-low,.35,'#d7be96')
  f.box(w/2,(low+1.12)/2,.39,w,1.12-low,.17,'#594033')
  f.box(w/2,h,.38,w+.4,.24,.78,'#867160')
  const n=Math.round((w-2)/1.42)
  for(const y of [2.36,5.33]){
   f.box(w/2,y,.37,w-1.8,1.72,.18,'#e4dacc')
   const d=(w-2)/n
   for(let k=0;k<n;k++)f.box(1+(k+.5)*d,y,.48,d-.08,1.54,.08,k%4?'#426983':'#577e96')
   f.box(w/2,y-.88,.51,w-1.65,.09,.37,'#afa698')
  }
 })
 // KutStreet covers only the south wall (3 to 2).
 for(const [i,j] of [[0,4],[4,3]])face(13846,i,j,(f,w,h,low)=>{
  const n=Math.round(w/3)
  f.box(w/2,(h+low)/2,.16,w,h-low,.34,'#334852')
  for(let k=0;k<n;k++){
   const x=(k+.5)*w/n
   f.box(x,3,.39,.12,6,.18,'#9c9b91')
   f.box(x,(h+5.8)/2,.54,w/n-.04,h-5.8,.68,k%3?'#42798c':'#457f93')
  }
  if(i===4){
   f.box(w/2,8.36,.96,11.6,4.44,.22,'#e4e1d6')
   for(let row=0;row<6;row++)for(let c=0;c<16;c++)
    f.box(w/2+(c-7.5)*.69,8.36+(row-2.5)*.68,1.08,.39,.39,.04,'#496573')
  }
 })
 // Stay inside the property along footpath 418.
 function fence(x,z,X,Z){
  const w=Math.hypot(X-x,Z-z),n=Math.ceil(w/2.45)
  for(let k=0;k<n;k++){
   const t=(k+.5)/n,u=x+t*(X-x),v=z+t*(Z-z)
   const f=art.place(u,height(u,v),v,Math.atan2(Z-z,X-x))
   f.box(0,.83,0,w/n+.03,2.58,.16,'#999e9d')
   f.box(0,2.14,0,w/n+.04,.09,.24,'#666c6c')
   f.box(-w/n/2,.88,0,.13,2.7,.26,'#767d7d')
  }
 }
 fence(-1107,-1052,-1115,-1023)
 fence(-1115,-1023,-1120,-1014)
 fence(-1120,-1014,-1102,-989)
 art.level('land')
}
