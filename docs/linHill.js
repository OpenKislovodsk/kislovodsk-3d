// Hospital approach. Panel sizes, planting and setbacks estimated from street views.
export function linHill(art,height,r,p,b,lamps=[]){
 const {hypot,atan2,sin,cos}=Math
 const a=r[973][2]
 function edge(s,d){
  let j=0
  for(;j+4<a.length;j+=2){
   const len=hypot(a[j+2]-a[j],a[j+3]-a[j+1])
   if(s<len)break
   s-=len
  }
  const t=atan2(a[j+3]-a[j+1],a[j+2]-a[j])
  const x=a[j]+s*cos(t)-d*sin(t),z=a[j+1]+s*sin(t)+d*cos(t)
  return art.place(x,height(x,z),z,t)
 }
 art.level('land',340)
 for(const [lo,count,d,paint] of [[31,43,3.67,'#b29b76'],[196,16,3.73,'#9c9a94']]){
  for(let i=0;i<count;i++){
   const q=edge(lo+2.47*i,d)
   q.box(0,.61,0,2.58,2.62,.19,paint)
   q.box(-1.19,.72,0,.19,2.93,.33,'#bdb4a5')
   q.box(0,1.94,0,2.58,.14,.31,'#cec1aa')
   q.box(0,1,-.1,1.95,1.44,.045,d<3.7?'#a49070':'#8a8a85')
   for(const y of [.26,1.75])q.box(0,y,-.14,2.14,.1,.08,paint)
  }
 }
 const gate=edge(238.4,4.1)
 for(const s of [-1,1]){
  gate.box(1.18*s,.93,0,2.31,2.29,.15,'#555451')
  gate.box(2.4*s,.9,0,.21,2.68,.33,'#716966')
  for(let i=1;i<7;i++)gate.box(.33*i*s,.91,-.093,.051,2.14,.062,'#77726a')
  for(const y of [.23,1.76])gate.box(1.18*s,y,-.13,2.33,.08,.07,'#343638')
 }
 for(const [lo,count,d] of [[158,8,-9.7],[191,16,-3.94]]){
  for(let j=0;j<count;j++){
   const q=edge(lo+2.66*j,d),red=lo===158
   q.box(0,.62,0,2.79,2.48,.34,red?'#a2503a':'#dfd6bf')
   q.box(0,1.88,0,2.8,.12,.47,'#907765')
   q.box(-1.28,.62,0,.29,2.75,.48,red?'#903c28':'#c7b89f')
   for(let k=0;k<5;k++){
    q.box(0,.25+k*.33,.178,2.64,.024,.025,red?'#ca8564':'#b9ae99')
    if((k+j)%3===1)q.box(.78*sin(j+k),.37+k*.33,.184,.47,.17,.034,red?'#8b402a':'#b4654b')
   }
  }
 }
 art.level('land',480)
 const fir=edge(152,-7.9)
 fir.cyl(0,2.18,0,.32,5.2,'#5e4835')
 for(let i=0;i<6;i++)fir.part('spire',0,3+i*1.26,0,6-i*.81,4.9,6-i*.81,i%2?'#295641':'#356345')
 for(const [lo,end,d,step] of [[33,119,-5.14,6.25],[35,115,-10.4,8.2],[43,116,6.8,13.5],[189,215,8.9,8.1],[216,226,-8.4,6.7]]){
  for(let s=lo;s<end;s+=step){
   const q=edge(s,d+.41*sin(s)),[x,,z]=q.world(0,0,0)
   if(lamps.some(([u,v])=>hypot(u-x,v-z)<1.85))continue
   const h=7.5+1.2*sin(s)
   q.cyl(0,h*.36,0,.29,h*.83,'#675339')
   for(let j=-1;j<=1;j++){
    q.rod(0,2,0,1.62*j,h*.76,sin(s+j),.129,'#675339')
    q.part('stone',1.62*j,h-.88*j*j,sin(s+j),5.87,6.19,5.49,j?'#50743a':'#6c8b42',s+j)
   }
  }
 }
 for(let s=32;s<119;s+=1.76){
  edge(s,-4.73).part('hedge',0,.83,0,2.84,2.62+.77*sin(s),2.22,'#496832',s)
 }
 art.level('land')
}
