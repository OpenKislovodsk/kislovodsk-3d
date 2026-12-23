// Street-level fittings for the existing brick row and the sanatorium.
// Opening and moulding sizes are visual estimates.
export function rebDetail(art,height,r,p,b){
 const {atan2,hypot,cos,sin,PI}=Math
 const cream='#f1e6cd',green='#22614e',white='#fff7e6',glass='#53616a',iron='#34383a'
 const at=(x,z,t)=>art.place(x,height(x,z),z,t)
 art.level('land',465)
 function edge(id,i,j){
  const a=b[id][5],dx=a[j]-a[i],dz=a[j+1]-a[i+1]
  return [at(a[i]+dx/2,a[i+1]+dz/2,atan2(dz,dx)),hypot(dx,dz)]
 }
 const [porch]=edge(3227,0,8)
 // Enclosed veranda below the eaves. Keep the alley open on the left.
 porch.box(-1.41,1.39,.63,8.61,4.13,.93,'#e2d1b2')
 porch.box(-1.41,3.48,.65,8.83,.19,1.26,'#704c3d',0,0,0,.12)
 porch.box(-1.41,2.03,1.11,7.93,1.94,.11,white)
 porch.box(-1.41,2.03,1.18,7.7,1.74,.07,glass)
 for(let i=-3;i<=3;i++)porch.box(-1.41+1.1*i,2.03,1.25,.081,1.8,.068,white)
 porch.box(-1.41,2.44,1.23,7.78,.074,.07,white)
 porch.box(-1.41,1.01,1.16,8.15,.11,.44,cream)
 const gate=at(-123.56,102.25,.87)
 for(const u of [-1.32,1.32])gate.cyl(u,.44,0,.12,1.19,green)
 gate.rod(-1.32,.9,0,1.32,.9,0,.097,green)
 gate.rod(-1.32,.17,0,.38,.9,0,.062,green)
 const [shop,L]=edge(3226,0,6)
 const door=L/4
 shop.box(door,1.39,.31,1.88,3.02,.27,green)
 shop.box(door,1.38,.46,1.61,2.68,.11,'#885332')
 for(const k of [-1,1]){
  shop.box(door+.39*k,1.91,.54,.64,1.22,.057,glass)
  shop.box(door+.39*k,.83,.54,.6,.7,.055,'#673820')
 }
 shop.box(door+.13,1.37,.62,.063,.31,.11,'#ccad60')
 for(let j=0;j<4;j++)shop.box(door,.41-.14*j,.78+j*.29,2.21,.22,.33,'#928e81')
 for(let i=0;i<18;i++){
  const a=PI*(i+.5)/18
  shop.box(door+1.11*cos(a),2.76+.57*sin(a),.85,.06,hypot(1.11*sin(a),.57*cos(a))*.184,1.41,green,0,atan2(.57*cos(a),-1.11*sin(a))-PI/2)
 }
 for(const x of [-door,door]){
  for(let i=0;i<16;i++){
   const a=i*PI/16,c=a+PI/16
   shop.rod(x+.91*cos(a),6.23+.59*sin(a),.27,x+.91*cos(c),6.23+.59*sin(c),.27,.128,green)
   shop.rod(x,6.21,.17,x+.86*cos(a),6.19+.52*sin(a),.17,.177,glass)
  }
  shop.box(x,6.23,.28,1.89,.11,.11,green)
  shop.box(x,6.48,.28,.08,.56,.08,green)
 }
 const [red,R]=edge(3225,0,6)
 for(const k of [-1,1]){
  for(let j=0;j<24;j++)red.box(k*(R/2-.28),.42+j*.279,.17,j%2?.56:.72,.24,.25,'#9a4935')
  red.cyl(k*(R/2-.81),3.48,.31,.107,7.48,'#69473e')
 }
 // White pilasters and shallow rustication on the opposite wing.
 const [wing,W]=edge(1806,20,26)
 for(const y of [3.59,7.15,10.85])wing.box(0,y,.12,W,.22,.5,cream)
 for(let i=0;i<=11;i++){
  const x=W*(i/11-.5)
  wing.box(x,5.06,.09,.49,11.46,.32,white)
  for(const y of [.32,3.32,6.92,10.6])wing.box(x,y,.19,.74,.28,.57,cream)
  if(i===11)continue
  for(let j=0;j<3;j++){
   const u=x+W/22,v=1.91+3.54*j
   wing.box(u,v,.07,1.94,2.35,.24,cream)
   wing.box(u,v,.22,1.58,2.03,.1,glass)
   wing.box(u,v,.31,.082,2.05,.067,white)
   wing.box(u,v+.42,.31,1.59,.086,.067,white)
   wing.box(u,v-1.16,.24,2.16,.125,.51,white)
   wing.box(u,v+1.23,.21,2.19,.17,.49,white)
  }
 }
 // Gatehouse beyond the last perpendicular parking bay.
 const hut=at(-29.6,194.2,.84)
 hut.box(0,1.24,0,2.43,3.17,2.34,'#b98e68')
 hut.part('pyr',0,3.57,0,3.15,1.57,3.11,'#772c35')
 for(let k=0;k<4;k++){
  const f=hut.frame(0,0,0,k*PI/2)
  f.box(0,1.73,1.21,2.41,1.41,.14,cream)
  f.box(0,1.73,1.3,2.18,1.19,.068,glass)
  f.box(0,1.73,1.36,.08,1.24,.05,iron)
  f.box(0,1,1.27,2.53,.12,.34,'#824d39')
  f.box(0,2.8,1.29,3.03,.14,.48,'#5b3730')
 }
 art.level('land')
}
