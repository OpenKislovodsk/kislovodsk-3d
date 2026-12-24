// Local metres, aligned to the OSM branches in map.json. The street
// furniture is an original approximation, not surveyed street assets.
const {sin,cos,PI,hypot,atan2}=Math
const blue='#24576a',iron='#26373c',rim='#dad5c3',white='#fff9ed'
export function stationStreet(art,height){
 const at=(x,z,a=0)=>art.place(x,height(x,z),z,a)
 art.level('public',460)
 // Short panels follow the terrain independently. Leave the breaks at
 // both crossings and the entrance to the parking area open.
 function railing(x,z,u,v,n,flowers=false){
  const a=atan2(v-z,u-x),w=hypot(u-x,v-z)/n
  for(let i=0;i<n;i++){
   const t=(i+.5)/n,p=at(x+(u-x)*t,z+(v-z)*t,a)
   for(const y of [.25,.91])p.box(0,y,0,w,.055,.05,blue)
   for(let j=0;j<=+(i===n-1);j++){
    const r=(j-.5)*w
    p.cyl(r,.44,0,.09,1.22,iron)
    p.part('orb',r,1.09,0,.145,.15,.145,iron)
   }
   for(let k=-3;k<=3;k++){
    const r=w*k/8
    p.cyl(r,.58,0,.025,.66,blue)
    p.part('orb',r,.63,0,.065,.105,.065,blue)
   }
   for(const s of [-1,1])for(const h of [-1,1])
    p.rod(s*w*.27,.58,0,s*w*.42,.58+h*.32,0,.032,blue)
   if(flowers&&i%2===0){
    p.box(0,.99,0,1.38,.22,.34,'#dfcfa7')
    for(let j=-4;j<=4;j++){
     p.part('hedge',j*.145,1.15,.045*cos(j),.27,.23,.29,'#587333')
     p.part('orb',j*.146,1.27+.05*sin(j*7),.08*sin(j),.16,.15,.16,j%3?'#ffbd27':'#fff4bf')
    }
   }
  }
 }
 railing(69,-104.3,126,-102.65,22,true)
 railing(81,-108.06,111,-107.45,12)
 railing(111,-111.6,130,-107.9,8)
 railing(132,-107.75,145,-105.1,5)
 railing(157,-94.6,166,-91.5,4)
 // Cast iron three-arm lanterns on the station promenade.
 for(const [x,z] of [[112,-114],[124,-112],[137,-109.7],[153,-105.3]]){
  const p=at(x,z,.16)
  p.cyl(0,.25,0,.43,.72,iron)
  p.cyl(0,1.98,0,.14,3.3,blue)
  for(const s of [-1,0,1]){
   const y=s?3.62:4.04
   p.rod(0,2.91,0,s*.64,y-.22,0,.085,blue)
   p.cyl(s*.64,y-.21,0,.32,.1,iron)
   p.part('cup',s*.64,y+.03,0,.42,.41,.42,'#ffecca',0,0,1)
   p.part('pyr',s*.64,y+.34,0,.61,.24,.61,blue)
   p.part('orb',s*.64,y+.5,0,.094,.14,.094,'#be9857')
  }
 }
 const shelter=at(171,-89.1,.297)
 for(const x of [-2.4,2.4]){
  for(const z of [-.8,.8])shelter.cyl(x,1.09,z,.096,2.52,iron)
  shelter.box(x,1.14,0,.05,1.86,1.48,'#71878a')
 }
 for(let k=-5;k<=5;k++){
  const a=k*.118
  shelter.box(0,1.06+1.83*cos(a),1.83*sin(a),5.34,.09,.225,'#354c43',0,0,0,a)
 }
 for(let i=-2;i<=2;i++)shelter.box(i*.96,1.14,.83,.9,1.93,.05,'#5b7275')
 for(const x of [-1.78,0,1.78])shelter.box(x,.22,.39,.11,.58,.55,iron)
 for(let i=0;i<4;i++)shelter.box(0,.54,.18+.13*i,4.32,.08,.115,'#a86a3c')
 shelter.box(0,.93,.69,4.32,.36,.09,'#935835')
 shelter.frame(0,0,0,PI).sign(0,2.26,.94,4.99,.32,'ЖЕЛЕЗНОДОРОЖНЫЙ ВОКЗАЛ',white,iron)
 const stop=at(165,-92.4,.29)
 stop.cyl(0,1.41,0,.075,3.14,iron)
 stop.box(0,2.58,0,.66,.93,.087,'#1d5a9a')
 stop.box(0,2.64,-.05,.55,.52,.04,white)
 stop.box(0,2.64,-.08,.41,.24,.04,iron)
 stop.box(0,2.69,-.11,.33,.086,.025,white)
 for(const s of [-1,1])stop.cyl(.135*s,2.51,-.08,.073,.105,iron)
 const island=at(153,-97.86,.24)
 island.box(0,-.06,0,5.6,.41,1.23,rim)
 island.box(0,.15,0,5.39,.055,1.04,'#c28f6b')
 const sign=island.frame(1.58,0,0,-PI/2)
 sign.cyl(0,1.31,0,.076,2.35,iron)
 sign.box(0,1.03,0,.44,1.45,.088,white)
 for(let i=0;i<4;i++)sign.box(0,.56+.31*i,.052,.474,.15,.026,'#bb3731',0,.54)
 for(const s of [-1,1]){
  sign.part('cyl',.41*s,2.26,0,.83,.087,.83,white,0,0,0,PI/2)
  sign.part('cyl',.41*s,2.26,.05,.765,.036,.765,s===-1?'#bc2924':'#1658ad',0,0,0,PI/2)
 }
 sign.box(-.41,2.26,.081,.58,.132,.022,white)
 sign.rod(.22,2.45,.082,.58,2.09,.082,.077,white)
 sign.box(.49,2.09,.082,.25,.078,.077,white)
 sign.box(.58,2.18,.082,.078,.25,.077,white)
}

// A 20 m terrain sample includes the retaining slope behind the lot.
// Blend a single mild forecourt grade back into the surrounding hills.
export function forecourtHeight(x,z,original){
 if(x<=20||x>=170||z<=-160||z>=-52)return original
 // От башни к фасаду площадь почти горизонтальна. Перепад высоты
 // начинается у тротуара и не должен проходить через оконные проёмы.
 const s=Math.max(0,Math.min(1,(x-20)/20,(132-x)/28,(z+160)/20,(-103-z)/20))
 const level=-44.6+.018*(z+146)
 original+=(level-original)*s*s*(3-2*s)
 if(x<=30||z<=-140)return original
 const t=Math.min(1,(x-30)/30,(170-x)/30,(z+140)/20,(-52-z)/28)
 const plane=-37.6-.032*(x-100)+.042*(z+100)
 return original+(plane-original)*t*t*(3-2*t)*(1-s*s*(3-2*s))
}
