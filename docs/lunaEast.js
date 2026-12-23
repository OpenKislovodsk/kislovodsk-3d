// Луначарского, восточный спуск. Габариты и отступы оценены по панорамам.
export function lunaEast(art,height,r,p,b){
 const iron='#352f2d',rust='#88573e',cream='#e3d8bf',brown='#613829'
 // Anchor both sides to the original bend even if the through road is cut.
 function side(x,d,turn=0){
  const slope=x<-763?43/148:13/98
  const z=33+(x+763)*slope+d*Math.hypot(1,slope)
  return art.place(x,height(x,z),z,Math.atan(slope)+turn)
 }
 art.level('land',420)
 const gate=side(-850,-3.7)
 for(let j=-2;j<=2;j++){
  const f=gate.frame(j*1.1,0,0)
  f.box(0,1,0,1.09,2.68,.14,brown)
  f.box(0,1.24,.082,.79,1.32,.042,'#b4703e')
  for(const y of [.21,2.13])f.box(0,y,.085,1.1,.09,.07,iron)
  for(const s of [-1,1])f.rod(0,2.33,.08,s*.43,2.02,.08,.04,cream)
 }
 gate.box(0,2.42,0,5.78,.13,.62,brown)
 for(let j=0;j<6;j++){
  const f=side(-856+j*2.4,4.1)
  f.cyl(-1.25,.8,0,.067,2.04,rust)
  for(let i=0;i<6;i++)for(const s of [-1,1])
   f.rod(-1.25+i*.416,.18,0,-1.25+i*.416+s*.42,1.53,0,.014,iron)
  f.box(0,1.54,0,2.51,.04,.04,iron)
 }
 side(-848,3.37).cyl(0,2.64,0,.14,5.76,rust)
 for(let j=0;j<9;j++){
  const f=side(-803+2*j,-3.63)
  f.box(0,.79,0,2.1,2.38,.09,'#939896')
  for(let i=-5;i<=5;i++)f.box(i*.19,.8,.055,.04,2.33,.05,'#777d7d')
  f.cyl(-1,1,0,.096,2.55,rust)
 }
 for(const d of [-3.39,3.27]){
  for(let j=0;j<8;j++){
   const f=side(-759+j*2,d)
   if(d<0){
    f.box(0,.04,0,2.04,.85,.32,'#c2ac8b')
    f.part('orb',-1,1.77,0,.3,.3,.3,cream)
   }
   f.box(-1,.71,0,.092,1.84,.092,iron)
   for(const y of [.47,1.4])f.box(0,y,0,2.03,.052,.08,iron)
   for(let i=-4;i<=4;i++)f.box(i*.215,d<0?1:.71,0,.034,d<0?1.11:1.7,.034,iron)
  }
 }
 const end=side(-735,0,Math.PI/2)
 end.box(0,1.12,0,6.44,3.03,.32,'#e5dfd3')
 for(const s of [-1,1]){
  end.box(s*1.06,1,.2,2.09,2.53,.13,'#898a84')
  end.box(s*.12,1.1,.31,.046,.3,.09,iron)
 }
 end.box(0,2.67,0,6.69,.12,.84,'#676968')
 side(-737,-2.98).cyl(0,2.74,0,.23,6.05,'#9f998b')
 art.level('trees',520)
 for(const x of [-754,-751,-748,-745]){
  const f=side(x,-4.53)
  f.part('spire',0,2,0,1.58,4,1.58,'#315b35')
  f.part('stone',0,1,0,1.44,2.21,1.44,'#355f39')
 }
 for(const x of [-867,-862,-857,-842,-836,-830,-821,-798,-793,-788,-783,-778,-771]){
  const f=side(x,5.72),h=5.3+Math.sin(x)
  f.cyl(0,h*.41,0,.36,h*.91,'#574735')
  f.part('stone',0,h,0,6.3,6.6,5.88,'#40632e')
  f.part('hedge',1,h+1.6,.57,5.4,5,5.3,'#507937')
  f.part('hedge',-1,.71,-.66,3.6,2.8,2.55,'#537a3a')
 }
 art.level('land')
}
