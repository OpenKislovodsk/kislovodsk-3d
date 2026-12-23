// Approximate street frontages on the lower part of Rozy Lyuksemburg, 2025.
export function roseSouth(art,h,roads){
 const at=(x,z,a=0)=>art.place(x,h(x,z),z,a)
 const brick=0xae6045,clay=0xd08861,cap=0x843f34,trim=0xf4e7cf,stone=0xb09778,iron=0x413935
 function pane(p,u,y,w,d,col){
  p.box(u,y,d,w+.23,2.14,.16,col)
  p.box(u,y,d+.1,w,1.9,.08,0x425352)
  p.box(u,y,d+.17,.047,1.9,.04,col)
  p.box(u,y+.51,d+.17,w,.05,.04,col)
  p.box(u,y-1.08,d+.06,w+.4,.12,.34,col)
 }
 art.level('public',540)
 // Pointed corner house in the wedge, missing from the footprint layer.
 const m=at(-700,-231,.17)
 m.box(0,3.03,-5,6.6,7.55,10,brick)
 m.part('mansard',0,7.45,-5,7,1.45,10.4,0x776963)
 for(const y of [.28,3.31,6.75])m.box(0,y,-5,6.9,.19,10.25,y<1?stone:clay)
 for(const s of [-1,1]){
  const side=m.frame(3.3*s,0,-5,-s*Math.PI/2)
  for(const y of [1.85,5.04])for(const u of [-3.6,-1.2,1.2,3.6])pane(side,u,y,.94,.09,clay)
  for(const y of [1.8,5])pane(m,s*2.55,y,.78,.09,clay)
  m.box(s*2,7.36,0,.42,1.72,.51,clay)
  m.part('pyr',s*2,8.51,0,.56,.85,.58,cap)
 }
 m.box(0,4.97,.5,3.55,3.1,1.1,clay)
 m.box(0,3.4,.47,3.95,.24,1.48,stone)
 m.part('mansard',0,6.82,.42,4,.73,1.68,0x786358)
 for(const u of [-1.12,0,1.12])pane(m,u,5,.75,1.12,brick)
 m.box(0,1.51,.1,1.36,2.94,.18,iron)
 for(let i=-9;i<=9;i++){
  const u=i*.21,y=8.37-.24*u*u
  m.box(u,(y+6.55)/2,.03,.22,y-6.55,.39,brick)
  m.box(u,y,.04,.26,.17,.52,clay,0,Math.atan(-.48*u))
 }
 m.part('orb',0,8.41,.15,.78,.82,.42,cap)
 m.box(0,7.93,.35,.35,1.38,.19,clay)
 for(const s of [-1,1]){
  m.box(s*1.96,.24,2.21,2.36,1.05,.36,brick)
  for(let j=0;j<12;j++)m.box(s*(.82+j*.2),1.14,2.21,.046,.84,.05,iron)
  m.box(s*1.96,1.57,2.21,2.36,.08,.1,iron)
  for(const u of [s*.82,s*3.1]){
   m.box(u,.73,2.21,.44,2.2,.48,brick)
   for(const k of [-1,1])m.rod(u+k*.39,1.78,2.21,u,2.38,2.21,.16,clay)
  }
 }
 // Brick frontage at 49 and the yellow house across the hedge.
 for(const [x,z,a,w,b] of [[-698.5,-263.5,Math.atan2(11,-5),12,brick],[-704,-329,Math.atan2(10,-4),10.7,0xe4c48a]]){
  const p=at(x,z,a),c=b===brick?clay:trim
  p.box(0,1.58,.15,w,4.05,.35,b)
  for(const y of [.28,3.49])p.box(0,y,.35,w+.18,.16,.26,c)
  for(const u of [-4,-1.27,0,1.27,4])pane(p,u,1.82,u===0?.78:1,.44,c)
  if(b===brick){
   p.box(0,3.82,.21,5,1.12,.55,b)
   p.part('orb',0,3.63,.52,1.54,1.44,.12,iron)
   p.box(0,3.31,.63,1.71,.68,.14,b)
   for(let i=0;i<=12;i++){
    const t=i*Math.PI/12
    p.box(.86*Math.cos(t),3.62+.86*Math.sin(t),.6,.22,.24,.24,clay,0,t)
   }
   for(const u of [-2.12,2.12])p.box(u,1.81,.51,.46,3.46,.4,clay)
  }
 }
 art.level('land',450)
 function wall(x,z,X,Z,c,H){
  const l=Math.hypot(X-x,Z-z),n=Math.ceil(l/2.8)
  for(let i=0;i<n;i++){
   const t=(i+.5)/n,p=at(x+t*(X-x),z+t*(Z-z),Math.atan2(Z-z,X-x))
   p.box(0,H/2-.34,0,l/n+.02,H+.68,.22,c)
   p.box(0,H,0,l/n+.03,.12,.32,c===stone?0xd5be9c:iron)
   p.box(-l/n/2,H/2-.25,0,.34,H+.69,.35,c)
  }
 }
 wall(-716,-216,-714,-247,0x824e3e,1.87)
 wall(-714,-249,-715,-276,0x684435,1.86)
 wall(-704,-283,-707,-309,0x89655a,1.83)
 wall(-711,-326,-715,-340,0x486927,1.2)
 wall(-720,-317,-726,-341,stone,2)
 wall(-726,-341,-727,-346,0x673931,2)
 wall(-739,-374,-749,-405,stone,1.62)
 wall(-744,-437,-749,-454,0x376454,1.98)
 wall(-749,-454,-757,-481,stone,2.1)
 const bin=at(-732,-403,.31)
 bin.box(0,.6,0,1.04,1.12,1.63,0x435247)
 bin.box(0,1.2,0,1.13,.12,1.72,iron)
 for(const [x,z] of [[-719,-207],[-719,-222],[-720,-239],[-718,-251],[-720,-264],[-716,-276],[-716,-292],[-720,-313],[-723,-329],[-730,-354],[-741,-378],[-747,-397],[-751,-411],[-756,-427],[-760,-440],[-765,-453],[-768,-464],[-774,-478],[-702,-246],[-703,-296],[-707,-316],[-722,-378],[-725,-387],[-729,-395],[-739,-426],[-748,-463],[-752,-479]]){
  const p=at(x,z)
  p.cyl(0,2.5,0,.46,5.5,0x675345)
  if(z< -365&&z> -430)p.cyl(0,.63,0,.49,1.39,trim)
  for(let j=-1;j<=1;j++)p.part('hedge',j*1.05,6.5-Math.abs(j)*1.64,j*1.69,5.8,6.6,5.8,j===0?0x597938:0x3d622a)
 }
 for(let i=0;i<27;i++){
  const p=at(-743.3-i*.31,-388-i)
  p.part('hedge',0,.34,0,1.32,.92,1.76,0x688446)
  for(let j=-1;j<=1;j++)p.part('orb',j*.27,.74,-.25*j,.18,.22,.18,i%2?0xffede1:0xaf8ac4)
 }
 for(let i=0;i<14;i++){
  const p=at(-754-i*.54,-430-i*1.84)
  p.part('hedge',0,.82,0,2.45,2.1,2.72,0x587642)
  for(let j=-2;j<=2;j++)p.part('hedge',.73,1.64-.1*j*j,j*.44,.49,.45,.46,0xe9e1c6)
 }
}
