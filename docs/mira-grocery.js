// Проспект Мира, 14. Контур 1720. Геометрия окон и витрин условная.
// https://yandex.com/maps/11062/kislovodsk/house/prospekt_mira_14/YEsYcQZkTEQDQFppfXR4dHViZQ==/
// https://restaurantguru.ru/Magnit-Kislovodsk-7
export function formerGrocery(art,height){
 // Отсчёт от середины уличного ребра (-423,468) — (-426,436).
 const x=-424.5,z=452,a=Math.atan2(-32,-3),w=Math.hypot(3,32),d=33.1
 const base=height(-420.2,451.5)+1.29
 const o=art.place(x,base,z,a),stone='#afa493',trim='#ede5d7',metal='#535654'
 art.level('public',850)
 art.identify('Бывший гастроном · проспект Мира, 14')
 o.box(0,3.68,-d/2,w,11.45,d,'#dec9aa')
 o.box(0,-1.62,-d/2,w+.12,3.25,d+.21,stone)
 o.box(0,9.44,-d/2,w+.37,.39,d+.35,'#a09b90')
 o.box(0,9.68,-d/2,w-.21,.17,d-.26,'#b0a79e')
 for(const x of [-11,-4.3,4.1,11.1])o.box(x,10.31,-21,.63,1.1,.7,'#807b71')
 for(const side of [0,1,2,3]){
  const t=o.frame(0,0,-d/2,side*Math.PI/2),span=side%2?d:w,depth=(side%2?w:d)/2
  for(const y of [5.12,7.91]){
   t.box(0,y,depth+.06,span-.91,2.21,.16,'#4c5f65',0,0,1)
   t.box(0,y+.58,depth+.19,span-.87,.057,.08,trim)
   for(let j=0;j<=12;j++)t.box((j/12-.5)*(span-.9),y,depth+.18,.073,2.23,.069,trim)
   t.box(0,y-1.16,depth+.15,span-.78,.14,.35,trim)
  }
  if(side!==0){
   for(let j=-5;j<=5;j++){
    t.box(j*2.72,1.49,depth+.08,1.88,2.21,.17,'#4f6366')
    t.box(j*2.72,1.49,depth+.17,.065,2.24,.07,trim)
   }
  }
 }
 for(let i=0;i<12;i++){
  const x=(i-5.5)*w/12
  o.box(x,1.44,.06,w/12-.12,2.76,.18,'#435e67',0,0,1)
  o.box(x,1.38,.18,.069,2.69,.065,trim)
  o.box(x,2.07,.18,w/12-.1,.067,.066,trim)
  if(i!==3&&i!==9)continue
  o.box(x,1.24,.22,2.01,2.46,.1,'#39484c')
  for(const s of [-1,1]){
   o.box(x+s*.52,1.22,.28,.96,2.34,.052,'#657475')
   o.box(x+s*.14,1.11,.34,.084,.28,.076,trim)
  }
  o.box(x,2.49,.32,2.05,.105,.082,trim)
 }
 o.box(0,3.29,.27,w+.13,.79,.39,'#b11e2c')
 o.sign(-5.27,3.29,.49,8.29,.68,'МАГНИТ','#fff4e6','#b11e2c',true)
 o.sign(7.4,3.29,.49,10.4,.68,'МАГНИТ КОСМЕТИК','#fff4e6','#b11e2c',true)
 o.box(0,4.04,.86,w+.2,.23,1.78,trim)
 for(let i=-15;i<=15;i++)o.box(i,4.61,1.65,.042,.91,.05,metal)
 for(const y of [4.36,4.63,5.04])o.box(0,y,1.65,w,.054,.053,metal)
 o.box(0,-.83,1.51,w,1.54,2.81,stone)
 for(const s of [-1,1]){
  for(let i=0;i<7;i++){
   const v=.185*i
   o.box(s*(w/2+2.67-i*.38),v-.65,1.51,.43,1.3+v,2.79,'#bba991')
   o.cyl(s*(w/2+2.67-i*.38),v-.68,2.85,.063,1.09,metal)
  }
  o.rod(s*(w/2+2.67),-.18,2.85,s*(w/2+.39),.93,2.85,.061,metal)
 }
 for(let i=-8;i<=8;i++)o.box(i*1.92,-.49,2.88,.024,1.17,.038,metal)
 art.identify(null)
}
