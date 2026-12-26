// Корпуса у проспекта Ленина и улицы Реброва. Фасады по фотографиям:
// https://voensan-kislovodsk-kmvkis.ru/o-sanatorii/fotogalereya/
// https://istochnikspa.ru/kislovodsk/about/
const {abs,atan2,cos,sin,PI,max,min,hypot,round}=Math
const ivory='#fff2d9',stone='#be9e77',glass='#415463',bronze='#664936'
const blocks={
 1642:[8,29.3,'e5d6c6','d2cbbd'],
 1524:[4,15.6,'f3e3cb','957451'],1526:[4,14.4,'e8c7a9','978b7a'],
 1824:[4,14.5,'edcba9','9a8b79'],176:[3,11.4,'ead6c1','887b6b'],
 3658:[2,7.6,'f1e4cc','a18f80']
}
export function prepareCentralResorts(city,atlas,places){
 for(const [key,x,z,r,a,p,top] of [['r13',154,387,162,-.89,.46,31],['r16',710,-212,70,-.4,.56,19]]){
  const rec=atlas.keys.get(key)
  Object.assign(rec,{x,z,r,a,p,top})
  places[rec.i].splice(1,2,x,z)
 }
 for(const [id,[floors,h,wall,roof]] of Object.entries(blocks)){
  city.b[id].splice(0,4,'spa',h,floors,'model')
  Object.assign(atlas.facades.get(+id),{wall,roof})
 }
}

// Сглаживаем перепад высот под двором, сохраняя уклон за пределами участка.
export function centralResortGrade(x,z,original){
 if(x<65||x>310||z<260||z>495)return original
 const edge=max(93-x,x-280,280-z,z-463)
 const t=min(1,max(0,edge/30))
 return -8+(original+8)*t*t*(3-2*t)
}

function pane(f,x,y,w,h,light,frame){
 f.box(x,y,.06,w+.17,h+.17,.15,frame)
 f.box(x,y,.15,w,h,.06,glass,0,0,light)
 f.box(x,y,.195,.065,h,.045,frame)
 f.box(x,y+h*.25,.195,w,.052,.05,frame)
}

function facade(f,w,n,h,modern,balconies){
 const bays=max(1,round(w/(modern?3.8:3.5))),step=w/bays
 const ground=modern?4.2:3.6,storey=(h-ground-.42)/(n-1)
 f.box(0,.37,.045,w,.74,.16,stone)
 f.box(0,h-.2,.13,w+.12,.4,.54,ivory)
 if(modern)f.box(0,ground,.12,w,.29,.55,bronze)
 for(let j=0;j<bays;j++){
  const x=(j+.5-bays/2)*step
  const width=min(step*.76,modern?2.4:1.65)
  pane(f,x,ground*.5+.25,modern?step*.84:width,ground-1.22,0,modern?bronze:ivory)
  if(modern)f.box(x-step/2,(ground+h)/2,.07,.38,h-ground,.2,ivory)
  for(let k=0;k<n-1;k++){
   const y=ground+k*storey
   pane(f,x,y+storey*.55,width,storey*.7,(j+k*2)%7===0?1:0,modern?bronze:ivory)
   f.box(x,y+.46,.19,width+.21,.11,.24,ivory)
   if(!modern)continue
   f.box(x,y+.81,.27,width,.06,.06,bronze)
   for(let m=0;m<6;m++)f.box(x+(m-2.5)*width/6,y+.55,.27,.025,.53,.042,bronze)
  }
 }
 if(balconies)for(let j=0;j<n-1;j++){
  const y=ground+j*storey
  f.box(0,y,1.02,w,.24,2.09,ivory)
  f.box(0,y+1.03,2.01,w,.12,.09,bronze)
  for(let m=0;m<w;m+=.29)f.box(m-w/2,y+.54,2.01,.045,.91,.054,bronze)
  for(let m=0;m<=bays;m++)f.box((m-bays/2)*step,y+storey/2,1.44,.24,storey,1.41,ivory)
 }
}

function militaryPortico(art,base){
 const rot=atan2(12,47),p=art.place(709.5,base,-208,rot)
 p.box(0,7.8,.16,18,15.6,.34,'#f3e3cb')
 for(const side of [-1,1]){
  const a=p.frame(5.6*side,0,0)
  a.box(0,10.2,.36,3.02,9.8,.5,stone)
  a.box(0,14.81,.73,3.84,.52,.89,ivory)
  a.part('cyl',0,13.52,.66,1.46,.18,1.46,ivory,0,0,0,PI/2)
  pane(a.frame(0,0,.65),0,10.36,1.7,3.18,0,bronze)
  for(let i=0;i<16;i++){
   const x=side*(i+.5)*.57
   const y=19.12-abs(x)*.4
   p.box(x,(y+15.6)/2,.15,.58,y-15.6,.64,'#f3e3cb')
   p.box(x,y,.27,.68,.33,1.42,stone,0,-side*.38)
  }
 }
 pane(p.frame(0,0,.44),0,10.4,3.24,4.38,0,bronze)
 for(let i=0;i<16;i++){
  const a=(i+.5)*PI/16
  p.box(1.7*cos(a),12.46+1.7*sin(a),.63,.38,.21,.23,ivory,0,a+PI/2)
  p.box(3.6*cos(a),14.8+3.6*sin(a),.58,.76,.32,.24,stone,0,a+PI/2)
 }
 p.box(0,15.5,.48,18.6,.39,.86,ivory)
 p.box(0,1.12,2.22,13.9,2.26,4.5,stone)
 for(let i=0;i<9;i++)p.box(0,1.94-i*.23,4.37+i*.32,6.8,.62,.42,ivory)
 p.box(0,6.63,2.07,14.6,.36,4.52,ivory)
 p.cyl(0,6.62,0,10.15,.33,ivory)
 p.box(0,4.34,.34,5.7,4,.24,bronze)
 for(const i of [-1,0,1])pane(p.frame(0,0,.45),i*1.87,4.33,1.68,3.9,0,bronze)
 for(let i=0;i<=28;i++){
  const a=i*PI/28,x=7*cos(a),z=4.95*sin(a)
  p.box(x,6.58,z,.85,.54,.76,stone)
  p.box(x,7.62,z,.89,.13,.28,ivory)
  p.cyl(x,7.14,z,.13,.92,ivory)
  if(i%4===0){
   p.cyl(x,4.32,z,.55,4.2,ivory)
   p.box(x,6.23,z,.78,.48,.78,stone)
   p.box(x,2.4,z,.8,.39,.8,stone)
  }
 }
 p.sign(0,5.82,5.15,7.5,.62,'ВОЕННЫЙ САНАТОРИЙ',bronze,ivory,true)
}

function sourceCourt(art,base){
 // Вдоль подхода со стороны Реброва — небольшие туи, в глубине двора
 // — прямоугольные посадки и светлая дорожка к навесу между корпусами.
 const p=art.place(141,base,401,.89)
 p.box(0,.06,-23.9,28,.14,11.3,'#d3c8b7')
 p.box(0,.07,0,28,.15,37,'#d3c8b7')
 const approach=art.place(121,base,385.5,atan2(5,20))
 approach.box(0,.044,0,20.8,.14,4.4,'#c2bcb0')
 approach.box(0,.118,0,20.5,.025,4.03,'#dedbd4')
 for(let j=-9;j<=9;j++)approach.box(j,.134,0,.028,.016,4.03,'#b7b3ac')
 // Продолжение дорожки к крыльцу идёт по краю мощения, мимо клумб.
 p.box(-14.5,.065,-.43,3.28,.13,4.23,'#d3c8b7')
 for(const side of [-1,1]){
  p.box(side*7,.17,0,7.6,.18,31,'#798c4c')
  for(let i=0;i<5;i++){
   const z=6*i-12
   p.box(side*7,.32,z,6.6,.19,1.2,'#5d794b')
   for(let k=-3;k<=3;k++)p.part('hedge',side*7+k*.9,.5,z,.83,.52,.82,i%2?'#b44d3d':'#e7b452')
   const bench=p.frame(side*7,.16,z+2.1,side*PI/2)
   bench.box(0,.48,0,2.1,.11,.52,bronze)
   bench.box(0,.85,-.21,2.1,.59,.09,bronze)
   for(const s of [-1,1])bench.box(.85*s,.22,0,.095,.45,.48,'#414746')
  }
  for(let i=-10;i<=10;i+=2)approach.box(i,.126,side*2.08,.095,.15,.23,'#b8b6ae')
 }
 art.level('trees',780)
 for(const side of [-1,1]){
  for(let j=-8;j<=6;j+=3.5){
   const f=approach.frame(j,0,side*3.35),h=1.78+.24*sin(j)
   f.cyl(0,.29,0,.12,.58,bronze)
   f.part('hedge',0,h*.45,0,.94,h*.72,.98,'#28562f')
   f.part('spire',0,h*.76,0,.84,h*.7,.85,'#306638')
  }
 }
 art.level('spa',1750)
}
export function centralResortFacade(art,entry,b,id,base,top){
 if(!blocks[id])return false
 art.level('spa',1750)
 const a=b[5],modern=id===1642
 for(let i=0;i<a.length-2;i+=2){
  const [x,z,u,v]=a.slice(i,i+4),w=hypot(u-x,v-z)
  if(w<2)continue
  const f=art.place((x+u)/2,base,(z+v)/2,atan2(z-v,x-u))
  const front=id===1524&&x===733
  if(front){
   for(const side of [-1,1])facade(f.frame(side*(w+18)/4,0,0),(w-18)/2,b[2],top-base,false,false)
  }else facade(f,w,b[2],top-base,modern,(id===1526||id===1824)&&w>24)
  if(modern&&x===173&&u===151){
   f.box(0,4.37,1.56,15,.32,3.21,bronze)
   f.sign(0,4.6,3.19,9,.76,'ИСТОЧНИК',ivory,bronze,true)
   for(const side of [-1,1])f.box(side*6.8,2.12,2.89,.32,4.24,.32,ivory)
  }
 }
 if(id===1524)militaryPortico(art,base)
 if(modern)sourceCourt(art,base)
 return true
}
