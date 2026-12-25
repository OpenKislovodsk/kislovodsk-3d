// https://uzbekistan-kmv.ru/gallery — вход с воротами, балконы, двор и лестница.
// https://narzantravel.ru/sanatorii-uzbekistan-kislovodsk/ — этажность корпусов.
// Размеры деталей оценочные. Контуры корпусов 1 и 3 имеют противоположный обход.
export function uzbekistan(art,b,id,base,h,height){
 const wall='#f4dba3',white='#fff9ed',steel='#48545b',glass='#548487',yellow='#f6cb29'
 const a=b[5],tower=id===2282,gate=id===15085
 function window(o,x,y,w,t,z=.12){
  o.box(x,y,z,w+.15,t+.13,.16,white)
  o.box(x,y,z+.1,w,t,.07,glass,0,0,1)
  for(const s of [-1,1])o.box(x+s*w*.23,y,z+.14,.07,t,.06,white)
  o.box(x,y+t*.25,z+.14,w,.059,.07,white)
  o.box(x,y-t/2-.085,z+.06,w+.24,.11,.26,white)
 }
 function rail(o,x,y,w,z){
  for(const dy of [.21,.46,.71,.96])o.box(x,y+dy,z,w,.044,.052,steel)
  for(const s of [-.48,0,.48])o.box(x+s*w,y+.5,z,.054,1.04,.05,steel)
 }
 for(let i=0;i<a.length-2;i+=2){
  const [x,z,u,v]=a.slice(i,i+4),w=Math.hypot(u-x,v-z),side=i/2
  if(w<3)continue
  const o=art.place((x+u)/2,base,(z+v)/2,Math.atan2(v-z,u-x)+(tower?0:Math.PI))
  o.box(0,.43,.09,w,.92,.24,'#c2a37b')
  o.box(0,h-.13,.24,w+.18,.24,.65,white)
  if(tower&&w<20){
   o.box(0,h/2,.16,w,h,.33,'#d7c69b')
   for(let j=-7;j<=7;j++)o.box(j*w/16,h/2,.38,.34,h,.51,white)
   continue
  }
  if(gate&&side===0){
   // Кованые двустворчатые ворота сбоку от корпуса и навес над проходом.
   const g=o.frame(-11.34,0,1.44)
   const [gx,,gz]=g.world(0,0,0),ground=height(gx,gz)-base
   for(const s of [-1,1]){
    g.box(s*2.55,ground+1.55,0,.58,3.2,.69,wall)
    g.box(s*2.55,ground+3.21,0,.72,.18,.81,white)
    const panel=g.frame(s*1.14,ground,0)
    for(let j=-3;j<=3;j++){
     const pos=j*.35,len=2.23-.28*Math.abs(pos)
     panel.cyl(pos,.08+len/2,0,.045,len,steel)
    }
    for(const y of [.13,1.25,1.82])panel.box(0,y,0,2.21,.054,.06,steel)
    for(const q of [-1,1]){
     panel.rod(0,2.25,0,q*1.11,1.92,0,.074,steel)
     for(const y of [.63,1.51])panel.rod(0,y-.34,0,q*.57,y,0,.048,steel)
    }
   }
   g.box(0,ground+4.71,-1.79,5.81,2.23,3.34,wall)
   for(let j=-2;j<=2;j++)window(g,j*1.08,ground+4.67,.76,1.61,-.08)
   g.part('orb',0,ground+5.85,-1.79,2.15,1.34,2.15,'#4388a7')
   g.cyl(0,ground+6.69,-1.79,.074,.72,steel)

   for(const s of [-1,1]){
    window(o,s*5,2.26,1.12,2.83)
    window(o,s*5,5.34,1.11,1.95)
    window(o,s*5,h-.94,1.17,.88)
    o.box(s*6.63,4.16,.21,.21,6.21,.24,'#c8b6a0')
   }
   window(o,0,2.23,2.16,2.87)
   window(o,0,5.37,2.35,1.85)
   window(o,0,h-.94,2.14,.88)
   o.box(0,4.18,.73,3.58,.29,1.53,white)
   rail(o,0,4.39,3.48,1.45)
   o.sign(0,h+.79,.54,14,1.36,'УЗБЕКИСТАН','#548e37','#f5e3c5',true)
   continue
  }
  if(id===1726&&side===0){
   // Панно в сине-золотых тонах. Узор упрощён.
   o.box(0,h*.51,.19,w,h*.89,.22,'#597387')
   for(let j=-5;j<=5;j++){
    const x=j*w/12
    o.box(x,h*.48,.33,w/12-.12,h*.67,.08,j%2?'#869896':'#dec59c')
    for(let k=0;k<4;k++)o.box(x,h*(.31+.124*k),.4,.47,.57,.075,k%2?'#497796':'#dec18e',0,Math.PI/4)
   }
   continue
  }
  const entrance=id===1726&&side===1
  const n=tower?9:gate?2:5,step=h/n
  const cols=entrance?11:Math.max(1,Math.round(w/3.28)),pitch=w/cols
  for(let k=0;k<cols;k++){
   const pos=(k+.5-cols/2)*pitch
   const central=entrance&&k===5
   for(let floor=0;floor<n;floor++){
    const y=floor*step
    if(central&&!floor)continue
    const balcony=!gate&&floor>0
    window(o,pos,y+step*.55,pitch*(central?.99:.79),step*.68)
    if(!balcony)continue
    const depth=central?1.97:1.33
    o.box(pos,y+.08,depth*.5,pitch,.17,depth,central?wall:white)
    rail(o,pos,y+.18,pitch,depth)
    if(floor<n-1&&!central)o.box(pos+pitch*.12,y+.57,depth+.04,pitch*.58,.73,.083,yellow)
    if(floor===n-1&&!central)continue
    o.box(pos-pitch/2,y+step/2,depth*.5,.158,step,depth,central?wall:white)
   }
  }
  if(!entrance)continue
  // Высокий центральный портал с козырьком и ступенями.
  for(const s of [-1,1])o.box(s*2.87,h/2,1.04,.41,h,2.06,wall)
  o.box(0,3.55,1.95,6.24,.22,3.98,wall)
  for(let j=-2;j<=2;j++)o.cyl(j,3.42,3.12,.21,.04,white,1)
  window(o,0,2.01,4.47,2.76)
  o.box(0,.59,1.43,6.21,1.26,2.86,white)
  const [xx,,zz]=o.world(0,0,6.1),ground=height(xx,zz)-base
  for(let j=0;j<10;j++){
   const t=(j+1)/10,y=1.21+(ground-1.21)*t
   o.box(0,y-.83,3.04+j*.34,5.84,1.66,.38,'#a9a39e')
   o.box(0,y+.005,3.04+j*.34,5.89,.038,.37,'#d9d2c5')
   for(const s of [-1,1])o.box(s*3.12,y-.78,3.04+j*.34,.45,2.03,.37,white)
  }
  for(const s of [-1,1]){
   o.rod(s*2.41,2.13,2.86,s*2.41,ground+.89,6.3,.064,steel)
   for(let j=0;j<=4;j++)o.cyl(s*2.41,1.61+(ground-1.21)*j/4,2.86+j*.86,.055,1.04,steel)
   const lion=o.frame(s*3.15,ground+.42,6.04)
   lion.part('orb',0,.33,0,.43,.67,.59,white)
   lion.part('orb',0,.75,.12,.52,.49,.46,'#d4d3cc')
   lion.part('orb',0,.75,.24,.33,.31,.29,white)
   for(const d of [-1,1])lion.cyl(d*.12,.21,.23,.117,.42,white)
  }
 }
}
