// Eastern edge of Kuibysheva. The columned corner at the fork is in
// firstNorth.js. The garden and entrance proportions here are approximate.
export function kuibEast(art,height,r,p,b){
 const {atan2,PI,sin,cos,hypot}=Math
 const trim='#f6e6cf',clay='#bd7957',tile='#a44335',glass='#3b4b54',iron='#353a39',stone='#b99d7d'
 const at=(x,z,a=0)=>art.place(x,height(x,z),z,a)
 const [x0,z0,,,,,x1,z1]=b[16][5]
 const length=hypot(x1-x0,z1-z0),a=atan2(z1-z0,x1-x0)
 const garden=(s,d)=>[x0+s*cos(a)-d*sin(a),z0+s*sin(a)+d*cos(a)]
 // Keep a break in the railing at the centre of the apartment courtyard.
 art.level('land',560)
 for(let i=0;i<16;i++){
  if(i===7||i===8)continue
  const l=length/16,[x,z]=garden(i*l,3.48),[u,v]=garden((i+1)*l,3.48)
  const o=at(x,z,a),rise=height(u,v)-height(x,z)
  o.box(l/2,.13+rise/2,0,l+.01,1.19,.47,stone,0,atan2(rise,l))
  o.box(l/2,.76+rise/2,0,l+.03,.12,.53,trim,0,atan2(rise,l))
  for(let j=0;j<3;j++){
   const t=(j+.5)/3
   o.box(t*l,.4+t*rise,.24,l/3-.035,.36,.04,j%2?'#a08365':'#c4ac92')
  }
  for(const h of [.9,1.64])o.rod(0,h,0,l,h+rise,0,.06,iron)
  for(let j=0;j<10;j++)o.box(j*l/10,1.27+rise*j/10,0,.037,.8,.037,iron)
  for(const t of i===6||i===15?[0,1]:[0]){
   o.box(t*l,.63+rise*t,0,.43,2.32,.56,stone)
   o.box(t*l,1.83+rise*t,0,.6,.13,.67,trim)
  }
 }
 art.level('trees',600)
 for(const s of [2,8,14,29,35,41]){
  const tree=at(...garden(s,1.99),a)
  tree.cyl(0,1.94,0,.53,4.62,'#695244')
  for(let k=-1;k<=1;k++){
   const h=6.2+sin(s+k)
   tree.rod(0,3,0,1.7*k,h,1.27,.28,'#695244')
   tree.part('stone',k*1.85,h+1,1.18,5.9,5.7,5.2,k===0?'#4f773f':'#55743c')
  }
 }
 // Two-storey red-roofed house on the short return before the terrace.
 const road=r[1485][2]
 const angle=atan2(road[11]-road[9],road[10]-road[8])
 const house=at(-365.4,-774.2,angle)
 art.level('public',610)
 house.box(0,2.02,0,10.88,10.4,8.4,clay)
 house.box(0,.15,0,11.02,2.21,8.54,stone)
 for(const h of [1.31,4.17,6.95,7.25])house.box(0,h,0,11.29,.18,8.89,trim)
 house.part('mansard',0,8.55,0,11.66,2.52,9.15,tile)
 house.box(0,9.81,0,3.91,.16,3.18,'#873e30')
 house.box(-2.8,9.34,-1.6,.69,1.96,.7,clay)
 house.box(-2.8,10.35,-1.6,.89,.17,.85,trim)
 for(let i=0;i<4;i++){
  const side=house.frame(0,0,0,i*PI/2),w=i%2?8.4:10.88,d=i%2?5.44:4.2
  for(const k of [-1,1])for(let j=0;j<12;j++)side.box(k*(w/2-.31),1.55+j*.46,d,.61,.39,.21,trim)
  for(let j=-1;j<=1;j++)for(const y of [1.55,4.5]){
   const f=side.frame(j*w*.281,y,d)
   f.box(0,1,0,1.52,2.16,.22,trim)
   f.box(0,1,.11,1.24,1.96,.07,glass,0,0,1)
   f.box(0,.97,.17,.062,1.94,.06,trim)
   f.box(0,1.44,.17,1.29,.07,.06,trim)
   f.box(0,-.07,.08,1.74,.14,.47,trim)
   f.box(0,2.14,.06,1.75,.17,.42,trim)
   f.part('cyl',0,2.4,.04,.43,.21,.43,trim,0,0,0,PI/2)
  }
 }
 // The entrance stairs run along the pavement. The awning uses radial
 // strips so that the end of the barrel stays open over the terrace.
 const o=at(-363,-760.7,angle).frame(1.1,0,0)
 o.box(0,-.76,-.85,11.35,4.49,4.02,'#b39676')
 o.box(0,1.5,-.85,11.55,.22,4.31,trim)
 const steps=o.frame(-5.66,0,-.1)
 for(let i=0;i<9;i++){
  const h=1.6-.19*i
  steps.box(-.18-i*.34,h-1.54,0,.35,3.03,2.05,stone)
  steps.box(-.19-i*.34,h,0,.37,.09,2.14,trim)
  for(const z of [-1,1])steps.cyl(-.18-i*.34,h+.42,z,.06,.94,iron)
 }
 for(const z of [-1,1])steps.rod(-.18,2.51,z,-2.9,.99,z,.086,iron)
 for(const x of [-5.5,-2.8,0,2.8,5.5]){
  o.cyl(x,2.94,1.07,.096,2.75,iron)
  o.box(x,.05,1.19,.49,3.3,.53,stone)
 }
 for(const h of [1.75,2.55])o.box(0,h,1.11,11.23,.08,.08,iron)
 for(let i=-19;i<=19;i++)o.box(i*.28,2.13,1.11,.036,.82,.04,iron)
 for(let j=0;j<14;j++){
  const t=(j+.5)*PI/14
  o.box(0,4.18+1.72*sin(t),-.52+1.72*cos(t),11.67,.1,.416,j%2?'#383638':'#312e2c',0,0,0,t)
 }
 for(const u of [-4.3,-1.5,1.3,4.1]){
  o.cyl(u,1.99,-.16,.09,.78,iron)
  o.cyl(u,2.41,-.16,.84,.08,trim)
 }
 art.level('land')
}
