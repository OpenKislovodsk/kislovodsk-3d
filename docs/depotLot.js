// Additional fittings between the existing station promenade and the south rail.
// The kiosk occupies the gap between the marked north-row bays.
export function depotLot(art,height,r,p,b){
 const {PI,cos,sin}=Math
 const blue='#24576a',iron='#38464a',white='#fff9e9',enamel='#225694'
 const at=(x,z,t=0)=>art.place(x,height(x,z),z,t)
 art.level('land',475)
 const hut=at(105.7,-100.85,.03)
 hut.box(0,.03,0,2.51,.47,2.38,'#81776a')
 hut.box(0,1.43,0,2.35,2.52,2.21,'#986341')
 for(let i=0;i<4;i++){
  const side=hut.frame(0,0,0,i*PI/2),w=i%2?2.23:2.37,d=i%2?1.18:1.11
  for(let j=0;j<14;j++){
   side.box(w*((j+.5)/14-.5),1.43,d,w/14-.009,2.48,.056,j%3?'#a96b42':'#ae794f')
  }
  if(i===1){
   side.box(0,1.34,d+.054,1,2.22,.14,'#65452f')
   side.box(0,1.87,d+.14,.78,.92,.047,'#4b6269')
   side.box(.36,1.25,d+.165,.16,.05,.067,white)
  }else{
   side.box(0,1.79,d+.047,1.78,1.25,.132,'#543b29')
   side.box(0,1.79,d+.119,1.62,1.11,.067,'#435b65')
   side.box(.21,1.79,d+.16,.065,1.18,.058,'#735139')
   side.box(0,1.17,d+.19,1.92,.09,.41,'#6c4b33')
  }
 }
 hut.box(0,2.72,0,2.88,.16,2.7,iron)
 hut.part('pyr',0,2.96,0,2.91,.38,2.73,'#586367')
 for(const [x,z] of [[76,-103.35],[123,-102.12]]){
  const mast=at(x,z,PI/2+.03)
  mast.cyl(0,.23,0,.4,.66,iron)
  mast.cyl(0,4.19,0,.157,8.46,'#899195')
  for(const s of [-1,1]){
   mast.rod(0,7.68,0,s*.87,8.61,0,.096,iron)
   mast.rod(s*.87,8.61,0,s*2.19,8.92,0,.092,iron)
   mast.box(2.27*s,8.91,0,1.04,.17,.37,iron,0,s*.11)
   mast.box(2.27*s,8.81,0,.92,.063,.33,'#fff3cf',0,s*.11,1)
  }
 }
 function board(x,z,t,arrow){
  const f=at(x,z,t)
  f.cyl(0,1.43,0,.082,3.06,'#797e81')
  f.box(0,2.75,0,.84,.84,.09,white)
  f.box(0,2.75,.052,.78,.78,.038,enamel)
  if(arrow){
   f.box(0,2.72,.084,.112,.49,.04,white)
   for(const s of [-1,1])f.rod(0,3,.087,.194*s,2.79,.087,.087,white)
  }else{
   f.box(-.142,2.75,.089,.082,.55,.04,white)
   for(const h of [2.75,2.99])f.box(-.058,h,.089,.21,.076,.04,white)
   for(let j=0;j<8;j++){
    const point=a=>[.047+.116*sin(a),2.87+.12*cos(a),.089]
    f.rod(...point(j*PI/8),...point((j+1)*PI/8),.073,white)
   }
  }
 }
 board(67.6,-103.64,1.72,false)
 board(72.4,-103.48,1.59,true)
 board(133,-101.89,-1.19,false)
 // The divider starts beyond the gate. Continue the short decorative panels.
 for(let i=0;i<2;i++){
  const f=at(78.2+1.87*i,-108.29+.017*i,.006)
  f.cyl(-0.935,.51,0,.09,1.19,iron)
  f.part('orb',-0.935,1.12,0,.16,.16,.16,blue)
  for(const h of [.22,.94])f.box(0,h,0,1.87,.056,.061,blue)
  for(let k=-3;k<=3;k++){
   const u=.256*k
   f.cyl(u,.58,0,.036,.71,blue)
   for(const d of [-1,1])f.rod(u,.73,0,u+d*.128,.94,0,.033,blue)
  }
 }
 art.level('land')
}
