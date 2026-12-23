// Chkalova is on the hillside above Kuibysheva. All offsets and masonry
// courses are visual estimates. The wall tapers where the roads converge.
export function kuibWall(art,height,r,p,b){
 const {PI,atan2,hypot,ceil,min,max,sin,cos}=Math
 const upper=r[2275][2].slice(-48),lower=r[1485][2]
 function point(line,z,d){
  for(let j=0;j+3<line.length;j+=2){
   const u=line[j+1],v=line[j+3]
   if((u-z)*(v-z)>0||u===v)continue
   const m=(line[j+2]-line[j])/(v-u)
   return [line[j]+(z-u)*m+d*hypot(1,m),z]
  }
 }
 const station=(x,z,a=0)=>art.place(x,height(x,z),z,a)
 const cap='#c6b292',rock='#89735d',steel='#5d6769',slab='#aa967d'
 function chain(line,start,end,offset,step,draw){
  const n=ceil((end-start)/step)
  let [x,z]=point(line,start,offset)
  for(let i=1;i<=n;i++){
   const [u,v]=point(line,start+(end-start)*i/n,offset)
   const l=hypot(u-x,v-z),g=height(x,z),rise=height(u,v)-g
   draw(station(x,z,atan2(v-z,u-x)),l,rise,x,z,g,i)
   x=u;z=v
  }
 }
 art.level('land',580)
 // Plank fence at the residential terrace, leaving the two driveways open.
 for(const [start,end] of [[-813,-775],[-768,-711],[-705,-661]]){
  chain(upper,start,end,-5.64,2.42,(q,l,dy,x,z,y,i)=>{
   q.box(l/2,dy/2-.06,0,l+.02,.77,.31,rock)
   q.box(0,1,0,.13,2.28,.16,'#523429')
   const m=ceil(l/.21)
   for(let k=0;k<m;k++){
    const t=(k+.5)/m
    q.box(l*t,1.12+t*dy,0,l/m-.013,1.84,.095,['#793c2e','#8b4d36','#814330'][(k+i)%3])
   }
   q.rod(0,2.07,0,l,2.07+dy,0,.067,'#643b2b')
  })
 }
 chain(upper,-755,-659,5.45,2.8,(q,l,dy,x,z)=>{
  q.box(l/2,.09+dy/2,0,l+.04,1.17,.51,'#958372')
  q.box(l/2,.68+dy/2,0,l+.02,.12,.62,cap,0,atan2(dy,l))
  q.cyl(0,.94,0,.068,.69,steel)
  q.rod(0,1.19,0,l,1.19+dy,0,.06,steel)
 })
 // The lower street runs south. Local positive Z is the uphill face.
 chain(lower,-790,-710,-7.18,2.03,(q,l,dy,x,z,g,i)=>{
  const [top]=point(upper,z,4.16)
  const h=min(4.9,max(.9,.88+height(top,z)-g),1.1+(z+790)*.14,1.2+(-710-z)*.19)
  const depth=max(.44,min(3.2,x-top-.26))
  q.box(l/2,h/2-.42,depth/2-.22,l+.065,h+.84,depth,rock)
  const rows=ceil(h/.37),w=l/3
  for(let k=0;k<rows;k++){
   const n=k%2?4:3
   for(let j=0;j<n;j++){
    const a=max(0,j-(k%2)*.5),c=min(3,j+1-(k%2)*.5)
    q.box((a+c)*w/2,h*(k+.5)/rows,-.238,(c-a)*w-.017,h/rows-.018,.08,
      ['#a58d70','#9e846a','#ab9278','#967e65','#ac947a'][(i*7+k*3+j)%5])
   }
  }
  q.box(l/2,h+.055,-.02,l+.04,.17,.79,cap)
  if(depth>1)q.box(l/2,h-.05,depth/2+.1,l+.06,.14,depth-.53,'#59733b')
  if(i%4===0){
   q.box(0,h/2-.19,-.31,.35,h+.59,.34,slab)
   q.box(0,h+.15,-.28,.51,.18,.56,cap)
  }
 })
 chain(lower,-800,-711,-5.05,2.27,(q,l,dy)=>{
  q.cyl(0,.5,0,.081,1.18,steel)
  q.part('orb',0,1.09,0,.12,.12,.12,cap)
  for(const h of [.19,1.02]){
   q.rod(0,h,0,l,h+dy,0,.056,steel)
   q.rod(0,h,0,l,1.21-h+dy,0,.039,steel)
  }
 })
 // The blind masonry arch and the small timber kiosk face the fork.
 const arch=station(-368.9,-705,-1.37)
 arch.box(0,1.13,0,8.1,4.55,.72,'#c5ab81')
 for(let j=0;j<19;j++){
  const a=PI*(j+.5)/19
  arch.box(2.87*cos(a),.19+2.87*sin(a),.49,.54,.47,.4,j%2?rock:slab,0,a-PI/2)
 }
 const booth=station(-366.9,-710.65,-1.29)
 booth.box(0,1.05,0,2.32,3.23,1.8,'#78422e')
 for(const x of [-.53,.53]){
  booth.box(x,1.69,.91,.88,1.29,.08,cap)
  booth.box(x,1.69,.97,.76,1.17,.06,'#3b535b')
  booth.box(x,1.55,1.01,.53,.58,.03,'#ebe4ce')
 }
 booth.box(0,2.68,0,2.69,.21,2.29,'#4e3931')
 booth.part('pyr',0,2.99,0,2.69,.5,2.29,'#713f30')
 art.level('trees',505)
 for(const z of [-748,-740,-732,-724,-716,-707,-696,-687,-672,-665]){
  const q=station(...point(upper,z,7.61))
  q.cyl(0,2.35,0,.41,5.13,'#564739')
  for(const s of [-1,1]){
   q.rod(0,2.27,0,s*1.61,5.7,0,.21,'#564739')
   q.part('stone',s*1.46,6+sin(z),.28*s,5.8,6.31,5.68,s===1?'#486435':'#56753e')
  }
  q.part('stone',0,8+sin(z),0,5.4,5.21,5.4,'#607d43')
 }
 art.level('land')
}
