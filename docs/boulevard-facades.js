const {PI,atan2,hypot,cos,sin}=Math
const ivory='#fff6e1',stone='#bda98e',glass='#455b67',iron='#353438',wood='#714636'
const burgundy='#802b34',gold='#c59857',white='#fffdf7'

function pane(p,x,y,w,h,frame=ivory,arched=false){
 p.box(x,y,.065,w+.24,h+.26,.14,frame)
 p.box(x,y,.152,w,h,.07,glass,0,0,1)
 p.box(x,y,.2,.06,h,.05,frame)
 p.box(x,y+h*.25,.2,w,.06,.05,frame)
 p.box(x,y-h/2-.15,.14,w+.44,.14,.33,frame)
 if(!arched)return
 for(let i=0;i<12;i++){
  const a=(i+.5)*PI/12
  p.box(x+cos(a)*w*.5,y+h*.5+sin(a)*w*.5,.09,w*.14,.22,.19,frame,0,a+PI/2)
  p.box(x+cos(a)*w*.25,y+h*.5+sin(a)*w*.25,.16,w*.29,.23,.08,glass)
 }
}

function rails(p,w,depth){
 for(const side of [-1,1]){
  p.box(side*w/2,.5,depth/2,.06,1,depth,iron)
  for(let i=1;i<4;i++)p.box(side*w/2,.5,i*depth/4,.055,1,.05,iron)
 }
 for(const y of [.12,.95])p.box(0,y,depth,w,.07,.07,iron)
 const n=Math.round(w/.22)
 for(let i=0;i<=n;i++){
  const x=(i/n-.5)*w
  p.box(x,.5,depth,.04,.92,.045,iron)
  if(i<n&&i%2===0)for(const s of [-1,1]){
   p.rod(x,.53,depth,x+w/n,.53+.31*s,depth,.037,iron)
   p.rod(x+2*w/n,.53,depth,x+w/n,.53+.31*s,depth,.037,iron)
  }
 }
}

function balcony(p,x,y,w,d=1.05){
 const q=p.frame(x,y,0)
 q.box(0,-.1,d/2,w+.22,.21,d+.12,ivory)
 q.box(0,-.24,d/2,w,.11,d,stone)
 rails(q,w,d)
 for(const s of [-1,1])q.rod(s*w*.4,-.22,d*.84,s*w*.4,-.73,.06,.17,stone)
}

function door(p,x,y,w,h,frame=wood){
 p.box(x,y+h/2,.1,w+.3,h+.18,.2,frame)
 p.box(x,y+h/2,.23,w-.19,h-.14,.07,glass,0,0,1)
 p.box(x,y+h/2,.29,.085,h,.08,frame)
 p.box(x,y+h*.76,.29,w,.09,.08,frame)
 p.box(x,y+.25,.3,w,.49,.09,frame)
 for(const s of [-1,1])p.box(x+s*.15,y+1,.36,.035,.32,.07,gold)
}

function steps(p,x,y,w,n){
 for(let i=0;i<n;i++){
  const z=.37*i
  p.box(x,y-.09-.16*i,z+.22,w,.19,.46,'#938579')
  p.box(x,y-.04-.16*i,z+.42,w+.08,.08,.12,stone)
 }
}

function awning(p,x,y,w,color,striped=false){
 const n=striped?16:1
 for(let i=0;i<n;i++){
  const u=x+w*((i+.5)/n-.5),c=striped&&i%2?ivory:color
  p.box(u,y,.65,w/n,.095,1.36,c,0,0,0,.31)
  p.box(u,y-.3,1.29,w/n,.23,.08,c)
 }
}

function gable(p,y,w,d,rise,color){
 const length=hypot(w/2,rise),angle=atan2(rise,w/2)
 for(const side of [-1,1]){
  p.box(side*w/4,y+rise/2,-d/2,length+.45,.19,d+.72,color,0,-side*angle)
  p.box(side*w/4,y+rise/2-.1,.36,length+.45,.15,.12,ivory,0,-side*angle)
 }
 p.box(0,y+rise+.065,-d/2,.19,.15,d+.76,color)
 // Fill the triangular ends between the eaves.
 for(let i=0;i<18;i++){
  const h=rise/18
  p.box(0,y+(i+.5)*h,-d/2,w*(1-(i+.5)/18),h+.015,d,color)
 }
}

function shop(p,w,title,color){
 const span=(w-2.5)/2
 for(const s of [-1,1]){
  const x=s*(1.25+span/2)
  pane(p,x,1.75,span-.42,2.56,wood)
  p.box(x,1.75,.24,span-.45,.08,.09,wood)
  for(const u of [-.26,.26])p.box(x+span*u,1.75,.25,.045,2.56,.07,wood)
 }
 door(p,0,.12,2.05,2.86,ivory)
 steps(p,0,.12,2.7,1)
 p.sign(0,3.55,.38,w*.8,.64,title,color,ivory,true)
}

function hotel(p,w,h){
 // Former Hotel Rossiya. The two ranks of balconies sit under the
 // mansard and the taller central dormer.
 const step=w/5
 for(let i=-2;i<=2;i++){
  const x=step*i
  p.box(x,5.45,.1,.63,9.7,.25,ivory)
  if(i===0){
   door(p,0,.2,2.2,3.2)
   steps(p,0,.2,3.3,2)
   p.sign(0,3.8,.32,3.45,.55,'Курортная поликлиника',iron,ivory)
  }else{
   pane(p,x,1.67,step-.7,2.75)
   awning(p,x,3.25,step-.38,iron)
   for(const j of [-1,0,1])pane(p,x+j*.65,4.12,.42,.83,ivory,true)
  }
  pane(p,x,6.6,1.54,2.55)
  pane(p,x,9.78,1.51,2.12)
  for(const y of [8.58,11.05]){
   p.box(x,y,.23,2.28,.19,.51,ivory)
   for(const s of [-1,1])p.rod(x+s*1.08,y+.1,.36,x,y+.43,.36,.14,ivory)
  }
  if(i===0||Math.abs(i)===2)balcony(p,x,5.36,2.37)
  balcony(p,x,8.73,2.18,.82)
 }
 p.box(0,h+.76,-1.21,w,1.53,2.4,'#687078')
 p.box(0,h+1.35,-1.2,4.45,2.74,2.39,'#717b84')
 p.box(0,h+2.76,-1.2,4.68,.2,2.66,stone)
 for(const s of [-1,1]){
  p.box(s*(w/2-.31),h*.49,.13,.54,h,.34,ivory)
  for(let i=0;i<21;i++)p.box(s*(w/2-.31),.5+i*.51,.28,.64,.11,.24,ivory)
 }
}

function centerHotel(p,w,h){
 const step=w/11
 for(let i=-5;i<=5;i++){
  const x=step*i
  for(const y of [5.5,8.91])pane(p,x,y,1.21,2.17,ivory,y<6)
  if(Math.abs(i)<2)pane(p,x,11.72,1.15,1.53,ivory,true)
  p.box(x,10.39,.14,1.63,.19,.32,ivory)
 }
 for(const x of [-3.6,0,3.6]){
  balcony(p,x,7.76,4.74)
  if(!x)balcony(p,x,10.88,4.48,.86)
 }
 balcony(p,0,4.26,w-.48,.84)
 p.box(0,h+.27,-.21,6.67,.62,.68,'#e8aa71')
 for(const s of [-1,1]){
  p.box(s*1.65,h+1.13,.12,3.6,.24,.42,ivory,0,-s*.36)
  p.box(s*3.39,h+.63,.05,.51,1.57,.62,ivory)
  p.box(s*(w/2-.3),h*.57,.14,.51,h+.46,.37,ivory)
  for(let i=0;i<13;i++)p.box(s*(w/2-.3),.44+i*.84,.28,.62,.15,.19,ivory)
 }
 p.box(0,h+1.66,.1,1.73,.4,.48,ivory)
 for(const x of [-6.3,5.9]){
  pane(p,x,1.82,5.7,2.89,wood)
  awning(p,x,3.46,5.98,burgundy,true)
 }
 door(p,-1.95,.18,2.11,3.12)
 door(p,1.1,.18,2.01,3.12,ivory)
 p.sign(-6.26,3.93,.38,4.81,.55,'КАФЕ',ivory,wood,true)
 p.sign(4.8,3.93,.38,4.98,.54,'НА БУЛЬВАРЕ',wood,ivory,true)
 p.sign(-.52,2.87,.43,.58,.42,'17',ivory,'#214c69',true)
}

function porcelain(p,w,h){
 const step=w/5
 for(let i=-2;i<=2;i++){
  pane(p,step*i,5.8,1.48,2.51)
  p.box(step*i,7.25,.16,1.86,.16,.34,ivory)
 }
 balcony(p,0,4.48,4.63)
 p.sign(0,7.71,.32,7.8,.52,'КИСЛОВОДСКИЙ ФАРФОР',burgundy,ivory,true)
 door(p,0,.19,1.93,3.04,white)
 steps(p,0,.18,2.3,1)
 for(const s of [-1,1]){
  const x=s*3.79
  pane(p,x,1.89,4.12,2.92,ivory)
  p.box(x,1.54,.23,4.1,.1,.06,ivory)
  awning(p,x,3.51,4.59,burgundy)
  p.sign(x,3.28,1.36,3.69,.25,s>0?'El Coffee':'КОФЕЙНЯ · ЧАЙНАЯ',ivory,burgundy,true)
  p.box(s*6.02,1.86,.25,.13,2.77,.12,gold,0,0,1)
  p.box(s*1.62,1.86,.25,.13,2.77,.12,gold,0,0,1)
  p.box(s*(w/2-.32),h*.51,.1,.55,h,.29,ivory)
  p.box(s*(w/2-.68),h+.39,-.26,.97,.81,.98,ivory)
 }
 for(let i=0;i<10;i++){
  const a=(i+.5)*PI/10
  p.box(cos(a)*1.15,3.06+sin(a)*1.15,.66,.39,.15,1.23,burgundy,0,a+PI/2)
 }
 p.box(0,h+.35,-.25,4.6,.66,.81,ivory)
 p.box(0,h+.76,-.3,2.88,.24,.71,ivory)
 for(let i=-16;i<=16;i++)p.box(i*.36,h+.24,.2,.047,.46,.06,iron)
 p.box(0,h+.47,.2,12,.05,.06,iron)
}

function post(p,h){
 for(const s of [-1,1]){
  const x=s*2.86
  pane(p,x,2.55,2.36,2.3,white)
  for(const j of [-1,1])p.box(x+j*.57,2.55,.23,.052,2.35,.08,white)
  p.box(x,3.93,.2,2.82,.16,.32,ivory)
  p.box(s*1.33,2.25,.25,.21,3.82,.27,ivory)
  p.box(s*1.91,.43,2.54,.42,.98,.49,stone)
  p.part('cup',s*1.91,1.02,2.54,.65,.65,.65,ivory)
  p.part('hedge',s*1.91,1.4,2.54,.62,.35,.59,'#557f47')
 }
 door(p,0,1.06,2.13,2.81,white)
 steps(p,0,1.06,3.39,7)
 p.box(0,4.12,.72,3.33,.17,1.56,ivory)
 p.sign(0,4.37,1.53,3.03,.57,'ПОЧТА РОССИИ',white,'#284d85',true)
 p.sign(-1.02,2.01,.34,.55,.52,'357744',white,'#224072',true)
 p.box(1.65,1.93,.24,.41,.68,.42,'#234c88')
 p.box(1.65,2.07,.46,.32,.057,.06,iron)
 p.box(0,h+.19,-.25,2.21,.45,.75,stone)
 p.cyl(0,h+.53,-.24,.91,.24,ivory)
}

function rebrov(p,w,h){
 const count=Math.round(w/2.62)
 for(let i=0;i<count;i++){
  const x=w*((i+.5)/count-.5)
  if(i===Math.floor(count/2)){
   door(p,x,.85,1.55,2.71,'#94482a')
   steps(p,x,.85,2.13,6)
   p.sign(x-1.16,2.87,.31,.71,.4,'У. Д. Алиев',ivory,'#1f3545')
   p.sign(x-1.13,2.24,.3,.49,.34,'3',ivory,'#294258')
  }else pane(p,x,2.46,1.44,2.33,wood)
  pane(p,x,6.05,1.37,2.38,wood,true)
  p.box(x,7.92,.14,1.96,.17,.28,ivory)
  if(i%3===1)balcony(p,x,4.83,2.35)
  p.box(x+w/2/count,4.38,.08,.35,8.6,.16,ivory)
 }
 for(const x of [-w*.28,w*.28]){
  p.box(x,h+.31,-.25,3.75,.58,.7,stone)
  for(const s of [-1,1])p.rod(x+s*1.91,h+.5,.11,x,h+1.4,.11,.24,ivory)
 }
}

function perv(p,w,h){
 const n=Math.floor(w/3.3)
 for(let i=0;i<n;i++){
  const x=w*((i+.5)/n-.5)
  for(const y of [1.88,5.05,8.57])pane(p,x,y,1.55,2.3,ivory,y>8&&i%4===0)
  if(i%4===1)balcony(p,x,3.79,2.75)
  p.box(x+w/2/n,h/2,.1,.5,h,.22,'#e7c887')
 }
 p.box(0,h+.08,-.21,w+.2,.18,.65,'#6f6158')
}

function kolos(p,w,h,id,front){
 const upper=id===7968
 const entrance=id===7967&&front&&w<16
 const n=Math.max(1,Math.floor(w/3))
 for(let i=0;i<n;i++){
  const x=w*((i+.5)/n-.5)
  if(entrance&&Math.abs(x)<3.25)continue
  for(const y of upper?[1.96,5.29,8.45]:[1.96,5.16])pane(p,x,y,1.47,1.9,white)
  if(upper&&i%2===0)balcony(p,x,4.14,2.14,.89)
 }
 if(entrance){
  p.box(0,3.5,.16,6.42,6.96,.16,'#f6e7d2')
  const entry=p.frame(0,0,.24)
  door(entry,0,.88,2.56,2.89,wood)
  steps(p,0,.86,4.2,6)
  for(const s of [-1,1]){
   p.box(s*2.22,1.04,1.14,.23,2.02,2.38,'#864537')
   p.box(s*2.22,2.08,1.15,.28,.12,2.42,stone)
  }
  pane(entry,0,5.1,2.55,1.26,wood,true)
  entry.sign(0,6.85,.32,2.98,.75,'КОЛОС',burgundy,ivory,true)
 }
 if(upper&&front&&w>27){
  for(let i=0;i<5;i++){
   const x=w*((i+.5)/5-.5)
   p.box(x,h+.33,-.6,6.27,.61,1.2,wood)
   for(const s of [-1,1])p.rod(x+s*3.4,h+.55,.11,x,h+2.51,.11,.27,wood)
  }
 }
}

export function boulevardFacade(art,id,row,base,top,height){
 const [kind,,floors,,name,ring]=row
 const h=top-base
 art.identify(name)
 art.level(kind,1400)
 let area=0
 for(let i=0;i<ring.length-2;i+=2)area+=ring[i]*ring[i+3]-ring[i+1]*ring[i+2]
 const direction=area>0?-1:1
 for(let i=0;i<ring.length-2;i+=2){
  const [x,z,u,v]=ring.slice(i,i+4)
  const w=hypot(u-x,v-z)
  if(w<2.5)continue
  const p=art.place((x+u)/2,base,(z+v)/2,atan2((v-z)*direction,(u-x)*direction))
  p.box(0,.45,.06,w,.93,.15,stone)
  p.box(0,h-.15,.08,w+.18,.28,.32,ivory)
  p.box(0,h+.03,.08,w+.2,.11,.42,stone)
  for(let level=1;level<floors;level++)p.box(0,level*h/floors,.09,w+.15,.17,.26,ivory)
  const west=p.world(0,0,1)[0]<(x+u)/2-.5
  const east=p.world(0,0,1)[0]>(x+u)/2+.7
  if(id===1539&&west)hotel(p,w,h)
  else if(id===1545&&west)centerHotel(p,w,h)
  else if(id===12008&&east&&w>10)porcelain(p,w,h)
  else if(id===1778&&west)continue
  else if((id===1786||id===3838)&&west&&w>12)rebrov(p,w,h)
  else if(id===4029)perv(p,w,h)
  else if(id===7967||id===7968||id===7969)kolos(p,w,h,id,east)
  else{
   const shops=id===15486||id===15487||id===1588
   const n=Math.max(1,Math.round(w/3.1))
   for(let j=0;j<n;j++){
    const a=w*((j+.5)/n-.5)
    for(let floor=shops?1:0;floor<floors;floor++)pane(p,a,(floor+.54)*h/floors,1.51,1.92)
   }
   if(shops&&w>6&&west){
    shop(p,w,id===15486?'КИСЛОВОДСКИЕ СУВЕНИРЫ':id===15487?'МАГАЗИН':'ЛАВКА ЧУДЕС',wood)
    awning(p,0,3.92,w,'#48604c')
   }
  }
 }
 if(id===7967){
  const p=art.place(-480,base,154.5,-1.144)
  gable(p,h,14,36,3.45,'#795343')
 }
 if(id===7968){
  const p=art.place(-482.5,base,118.5,-1.18)
  gable(p,h,18,56,3.91,'#80564a')
  p.box(0,h+1.25,.12,7.63,2.51,.28,'#eed3c4')
  pane(p,0,h+1.17,3.57,1.67,white)
  p.sign(0,h-.57,.29,3.35,.75,'КОЛОС',burgundy,ivory,true)
  for(const side of [-1,1]){
   p.rod(side*1.76,h-1.01,.26,side*.62,h-1.83,.23,.13,gold)
   p.rod(side*.62,h-1.83,.23,0,h-1.97,.22,.13,gold)
   for(let i=0;i<7;i++){
    const x=side*(.54+i*.16),y=h-1.89+i*.129
    p.box(x,y,.27,.1,.32,.1,gold,0,-side*.47)
   }
  }
 }
 if(id===4029){
  const p=art.place(-377.7,base,63.94,-.337)
  p.box(0,5.46,.045,3.9,10.82,.09,'#e5c286')
  pane(p,0,7.21,1.71,3.17,ivory,true)
  door(p,0,.26,1.55,2.86,ivory)
  steps(p,0,.26,2.4,2)
  p.sign(1.36,2.33,.39,.59,.32,'3',ivory,'#254961',true)
  p.box(0,h+.34,.1,4.12,.52,.74,ivory)
 }
 if(id===1545){
  const p=art.place(-203,base,-157.02,PI-.049)
  shop(p,12,'ВИНА ПРАСКОВЕИ',burgundy)
 }
 if(id===1778){
  const p=art.place(-163.5,base,163.5,1.314)
  post(p,h)
  const [x,,z]=p.world(0,0,6.5)
  const y=height(x,z)-base
  p.box(0,y-.11,4.6,3.79,.22,4.09,'#c7b89f')
 }
 art.identify(null)
}
