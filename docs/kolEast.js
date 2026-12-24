// Кольцова у Мира. Габариты эркеров и шаг окон оценены по видам с улицы.
const {atan2,hypot,PI,sin,cos}=Math
const ivory='#f3e7d4',ink='#302f31',glass='#4d6067',wine='#864539',oak='#554037'
export function prepareKolEast(city){
 // Выступ дома 32 относится к балкону второго этажа, не к тротуару.
 city.b[3565][5].splice(6,4,-320.22,750.81,-323.06,748.92)
}
export function kolEast(art,height,r,p,b){
 art.level('land',495)
 function wall(id,i,j,tone,baseColor){
  const [,h,,,,a]=b[id],x=a[i],z=a[i+1],u=a[j]-x,v=a[j+1]-z,w=hypot(u,v)
  let y=0
  for(let n=0;n<a.length-2;n+=2)y+=height(a[n],a[n+1])
  y/=a.length/2-1
  const g=art.place(x+u/2,y,z+v/2,atan2(-v,-u))
  g.box(0,h/2-.89,.02,w,h+1.78,.15,tone)
  g.box(0,-.26,.09,w,2.1,.12,baseColor)
  g.box(0,h-.12,.19,w+.16,.23,.49,ivory)
  if(h>5)g.box(0,3.43,.13,w,.13,.23,baseColor)
  return g
 }
 function sash(g,x,y,c=ivory,trim=false){
  g.box(x,y,.19,1.48,2.03,.17,c)
  g.box(x,y,.29,1.28,1.81,.09,glass,0,0,1)
  g.box(x,y,.36,.061,1.82,.06,c)
  g.box(x,y+.41,.36,1.32,.078,.06,c)
  g.box(x,y-1.02,.22,1.64,.16,.41,c)
  if(trim){
   g.box(x,y+1.07,.21,1.79,.14,.35,c)
   for(const side of [-1,1])g.box(x+.55*side,y+.93,.29,.16,.26,.16,c)
  }
 }
 function bay(g,c,legs=false){
  g.box(0,4.73,.83,3.6,2.95,1.68,c)
  g.box(0,6.27,.91,3.89,.21,2,'#5d5041')
  for(let k=-2;k<=2;k++){
   const x=k*.695
   g.box(x,5.09,1.695,.613,1.83,.09,glass)
   g.box(x,5.56,1.76,.64,.06,.07,c)
   g.box(x,3.77,1.7,.57,.46,.08,'#694332')
  }
  for(const side of [-1,1]){
   g.box(side*1.815,5.09,1.01,.07,1.84,1.11,glass)
   if(legs){
    g.cyl(side*1.65,1.14,.64,.093,4.36,oak)
    g.rod(side*1.65,1.22,.64,0,3.32,.64,.07,oak)
   }
  }
 }
 function balcony(g,x,red=false){
  const c=red?wine:ink
  g.box(x,3.47,.86,3.54,.19,1.49,red?wine:ivory)
  for(const h of [3.66,4.49]){
   g.box(x,h,1.59,3.46,.07,.07,c)
   for(const s of [-1,1])g.box(x+1.69*s,h,.9,.071,.071,1.39,c)
  }
  for(let k=-6;k<=6;k++){
   const u=x+k*.28
   g.cyl(u,4.03,1.59,.042,.91,c)
   if(k<6)for(const s of [-1,1]){
    g.rod(u,4.04,1.59,u+.14,4.04+s*.31,1.59,.031,c)
    g.rod(u+.28,4.04,1.59,u+.14,4.04+s*.31,1.59,.031,c)
   }
  }
  for(const s of [-1,1])for(let k=1;k<=4;k++)g.cyl(x+1.69*s,4,.22+k*.27,.045,.97,c)
 }
 function passage(g,arch){
  g.box(0,.84,.31,2.88,3.9,.18,'#322b28')
  for(const s of [-1,1])g.box(s*1.46,.85,.34,.23,3.91,.21,arch?ivory:oak)
  if(arch){
   for(let k=0;k<16;k++){
    const point=i=>[1.46*cos(i*PI/16),2.69+.68*sin(i*PI/16),.48]
    const [x,y]=point(k+.5)
    g.box(x,2.6+(y-2.6)/2,.31,.3,y-2.56,.14,'#322b28')
    g.rod(...point(k),...point(k+1),.23,ivory)
   }
   g.box(0,3.32,.54,.38,.47,.22,ivory)
  }else{
   for(let j=-7;j<=7;j++)g.cyl(j*.177,1.29,.47,.048,2.97,ink)
   for(const h of [.19,2.39])g.box(0,h,.47,2.89,.09,.08,ink)
  }
 }
 const cream='#ece1c9'
 const a=wall(3569,0,10,cream,'#a2735f')
 for(const x of [-5.51,-2.95,2.95,5.51])for(const y of [1.88,5.02])sash(a,x,y,oak)
 bay(a.frame(0,0,1.05),oak,true)
 const canopy=a.frame(8.16,0,-1.55)
 canopy.box(0,3.08,0,1.97,.17,3.92,oak)
 for(const z of [-1.74,1.74])canopy.cyl(.83,1.09,z,.09,4.14,oak)
 const gate=art.place(-346.25,height(-346.25,734.38),734.38,-2.554)
 gate.box(0,.85,0,3.58,2.69,.14,'#974637')
 for(let k=-11;k<=11;k++)gate.box(.15*k,.99,.089,.038,2.42,.055,'#853829')
 const d=wall(3568,0,20,'#eee0c6','#974f43')
 for(const x of [-3.71,-1.18,1.33,4.04,7.46])sash(d,x,1.88)
 for(const x of [-4.42,-1.87,1.08,7.46])sash(d,x,5.04,oak,true)
 bay(d.frame(3.88,0,1.21),wine)
 bay(d.frame(-6.26,0,1.31),wine)
 passage(d.frame(-6.26,0,1.02),false)
 const e=wall(3565,12,0,'#e2bb99','#967263')
 for(const x of [-5.36,-2.38,.54,3.52,6.4]){
  sash(e,x,5.06,ivory,true)
  if(x!==6.4)sash(e,x,1.84,ivory,true)
 }
 balcony(e,.54,true)
 e.box(6.4,1.13,.35,2.03,2.97,.28,oak)
 e.box(6.4,2.65,.82,2.61,.13,1.46,oak,0,0,0,.16)
 const f=wall(3564,0,4,'#d8b571','#b39674')
 for(const x of [-5.95,-3.09,0,3.09,5.95]){
  sash(f,x,5.01,ivory,true)
  if(x!==-5.95)sash(f,x,1.77,ivory,true)
  if(x===0||Math.abs(x)>5)balcony(f,x)
 }
 for(const x of [-7.25,-4.5,-1.55,1.55,4.5,7.25]){
  f.box(x,3.59,.21,.3,5.88,.26,ivory)
  for(const y of [.84,3.31,6.22])f.box(x,y,.28,.54,.24,.34,ivory)
 }
 passage(f.frame(10.35,0,.39),true)
 passage(f.frame(-7.63,0,.32),true)
 const gray=wall(3570,0,2,'#948a7c','#726859')
 for(let k=-2;k<=2;k++)sash(gray,k*2.9,1.78)
 art.level('land')
}
