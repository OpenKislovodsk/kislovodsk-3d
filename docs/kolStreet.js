// The survey lanes mostly run east. Only Pochtovy uses Z as station.
const {PI,atan2,cos,sin,hypot}=Math
function site(r,id,n,d){
 const a=r[id][2],j=id===499?1:0
 let i=0
 while(i+4<a.length&&a[i+j+2]<n)i+=2
 const dx=a[i+2]-a[i],dz=a[i+3]-a[i+1],t=atan2(dz,dx)
 const k=(n-a[i+j])/(j?dz:dx)
 return [a[i]+dx*k-d*sin(t),a[i+1]+dz*k+d*cos(t),t]
}
export function kolBays(r){
 const out=[]
 for(const [id,d,...ns] of [
  [441,-4.37,-449,-438,-432,-421,-405,-399,-393,-387,-374,-368,-362,-351,-345,-338,-332],
  [441,4.34,-467,-437,-404,-376,-349,-328],
  [440,4.17,-550,-540,-513],[440,-4.12,-519],
  [500,-4.09,-495,-489,-472,-462,-456,-450],[500,4.11,-492,-478],
  [499,-4.12,247,254,261,268,280,287,317,325],[499,4.11,255,262,269,276,283,290,297,313,321],
  [291,4.16,-737,-730],[291,-4.1,-725]
 ]){
  for(const n of ns){
   const [x,z,a]=site(r,id,n,d)
   out.push([x,z,(d>0?PI/2:-PI/2)-a,0,'hillside'])
  }
 }
 // Short angled row behind the corner of Mira.
 for(let i=0;i<4;i++)out.push([-417-i*2.53,493.4+i*1.7,.592,2,'hillside'])
 return out
}
export function paintKol(c,r,real,fine){
 c.save();c.lineCap='butt';c.lineJoin='round'
 const tar=real?'#676668':'#898b8d'
 function line(a,w,col,dash=[]){
  c.beginPath();c.lineWidth=w;c.strokeStyle=col;c.setLineDash(dash)
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.stroke()
 }
 // Widen the park frontage without adding another moving lane.
 for(const [d,w,color] of [[-6.84,2.72,'#b8a894'],[-6.02,.23,'#dfd2bd'],[-4.39,2.96,tar]]){
  const a=[]
  for(let n=-450;n<=-314;n+=2)a.push(...site(r,441,n,d).slice(0,2))
  line(a,w,color)
  if(fine&&w>2&&d<-6)line(a,w,'#847c7552',[.058,.52])
 }
 for(const [x,z,t] of kolBays(r)){
  const u=3.44*sin(t),v=3.44*cos(t)
  line([x-u,z-v,x+u,z+v],2.88,tar)
 }
 line([-315,747,-303,751,-291,752],13,tar)
 c.restore()
}
export function kolStreet(art,h,r,p,b,lights=[]){
 const bays=kolBays(r)
 function at(x,z,t){return art.place(x,h(x,z),z,t)}
 art.level('land',480)
 // Limestone balustrade at the cathedral, then a low park edging.
 for(let x=-484;x<-459;x+=1.68){
  if(x>-477&&x<-474)continue
  const f=at(...site(r,441,x,-6.54))
  f.box(0,.04,0,2.72,.59,.54,'#b19b7e')
  f.box(0,1.12,0,2.74,.15,.5,'#e1cda7')
  f.box(-1.23,.59,0,.34,1.46,.44,'#cfbb95')
  for(let i=-3;i<=3;i++){
   f.cyl(i*.328,.69,0,.14,.87,'#eddbb7')
   f.part('orb',i*.328,.58,0,.25,.42,.25,'#d9c5a0')
  }
 }
 for(let x=-448;x<-315;x+=2.07){
  const f=at(...site(r,441,x,-8.48))
  f.box(0,-.04,0,2.55,.73,.4,'#857261')
  f.box(0,.36,0,2.57,.11,.48,'#b7a690')
 }
 for(const [id,d,start,end,col] of [
  [499,-6.22,244,280,'#b89e7b'],[499,6.16,276,301,'#b3aa98'],
  [499,-6.4,315,331,'#c8b184'],[291,-5.58,-750,-727,'#984e3e'],
  [291,5.92,-721,-694,'#bcb39c'],[440,4.02,-588,-580,'#6f4836'],
  [440,-4.26,-583,-578,'#a99b84']]){
  const count=Math.ceil((end-start)/1.65),step=(end-start)/count
  for(let i=0;i<count;i++){
   const [x,z,t]=site(r,id,start+(i+.5)*step,d)
   const f=at(x,z,t),w=step/Math.abs(id===499?sin(t):cos(t))
   f.box(0,.66,0,w+.05,2.58,.3,col)
   f.box(0,1.99,0,w+.08,.12,.4,'#c5bca6')
   if(!(i%2))f.box(-w/2,.72,0,.34,2.68,.4,col)
   if(id===499)for(let j=0;j<6;j++)f.box(0,.14+j*.29,0,w,.025,.32,'#94826e')
  }
 }
 // Short fronts on Yermolova follow the surveyed building edges.
 for(const [idx,j,k,floors,col] of [[16598,0,2,1,'#ba865d'],[3580,2,4,2,'#e6c8b7'],[3581,6,0,1,'#ceaa6a'],[3579,6,8,4,'#e2c79b'],[14562,6,0,1,'#eee3d2']]){
  const a=b[idx][5],dx=a[k]-a[j],dz=a[k+1]-a[j+1],w=hypot(dx,dz)
  const x=a[j]+dx/2,z=a[j+1]+dz/2
  const f=at(x,z,atan2(dz,dx)),n=Math.max(1,Math.floor(w/2.8))
  f.box(0,1.5*floors,0,w,3.12*floors,.29,col)
  f.box(0,.07,0,w,1.24,.34,'#9e856a')
  for(let i=0;i<floors;i++)for(let m=0;m<n;m++){
   const u=w*((m+.5)/n-.5),y=1.86+i*3
   f.box(u,y,0,1.48,1.88,.43,'#f1e4ce')
   f.box(u,y,0,1.24,1.63,.46,'#49585e')
   f.box(u,y,0,.068,1.68,.48,'#e1dcc8')
   f.box(u,y+.37,0,1.28,.079,.49,'#e1dcc8')
  }
 }
 art.level('trees',710)
 function tree(id,n,d,pine=false){
  const [x,z,t]=site(r,id,n,d)
  if(lights.some(([u,v])=>hypot(x-u,z-v)<1.6)||bays.some(([u,v])=>hypot(x-u,z-v)<3.35))return
  const f=at(x,z,t),H=8.5+1.8*cos(n)
  f.cyl(0,H*.36,0,.36,H*.86,'#654d38')
  for(let j=0;j<5;j++){
   const a=n+j*2.12,u=cos(a)*1.7,v=sin(a)*1.7
   if(pine){
    const w=6.2-j*.94
    f.part('spire',0,3+j*1.5,0,w,4.3,w,j%2?'#335d48':'#43664d',a)
   }else{
    f.rod(0,2.69,0,u,H*.79,v,.17,'#6b533d')
    f.part('stone',u,H*.8+j*.56,v,5.25,5.42,5.18,j%2?'#526f34':'#658337',a)
   }
  }
 }
 for(let x=-451;x<-316;x+=6.82)tree(441,x,-9.76)
 for(let x=-445;x<-322;x+=10.3)tree(441,x,-14.6)
 for(const [id,d,...ns] of [[440,6.15,-557,-527],[440,-5.8,-513],[500,-6.8,-514,-501,-468],[500,5.51,-499,-486,-472],[499,-6.3,240,274,295,334],[499,6.45,248,305,332],[291,-5.54,-711,-701,-693],[291,5.44,-707,-697]]){
  for(const n of ns)tree(id,n,d)
 }
 tree(500,-459,-10.3,true)
 art.level('land')
}
