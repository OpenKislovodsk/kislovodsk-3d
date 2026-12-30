// Карла Маркса. Витрины спускаются от Вокзальной к Нарзанной галерее.
// Оси каждой секции направлены вдоль ряда и наружу на пешеходную улицу.
const {PI,sin,cos,atan2,hypot}=Math
const trim='#fff5df',iron='#383234',brick='#ab493b',sand='#e6c996',red='#a93843'
const frames=['#6c5248','#396865','#593d58','#a7966e','#714448']
function lintel(p,w,frame){
 for(let i=0;i<12;i++){
  const a=i*PI/12,b=(i+1)*PI/12
  const x=w*.38*cos(a),u=w*.38*cos(b),y=4.04+1.02*sin(a),v=4.04+1.02*sin(b)
  p.rod(x,y,.09,u,v,.09,.19,trim)
  p.box((x+u)/2,(y+v)/4+1.99,-.15,x-u+.02,(y+v)/2-3.94,.4,sand)
  p.rod(.84*x,3.91+.82*(y-4),.13,.84*u,3.91+.82*(v-4),.13,.078,frame)
 }
}
function awning(p,w,color){
 const width=w-.46
 p.box(0,3.12,.8,width,.11,1.6,color,0,0,0,.31)
 for(const side of [-1,1]){
  const x=side*(width/2-.07)
  p.rod(x,2.29,.14,x,2.88,1.52,.046,iron)
 }
 p.box(0,2.82,1.55,width,.22,.08,color)
 for(let j=-5;j<=5;j++)p.part('orb',j*width/11,2.72,1.55,width/11,.2,.07,color)
}
function veranda(p,w){
 const r=w*.47,cloth='#d3b889'
 for(let j=0;j<9;j++){
  const a=j*PI/9,b=(j+1)*PI/9
  const x=r*cos(a),u=r*cos(b),y=3.24+sin(a)*1.26,v=3.24+sin(b)*1.26
  p.box((x+u)/2,(y+v)/2,1.08,hypot(u-x,v-y)+.03,.084,2.12,cloth,0,atan2(v-y,u-x))
  p.rod(x,y,2.16,u,v,2.16,.088,trim)
  p.rod(x,y,2.16,0,3.22,2.16,.035,trim)
 }
 p.box(0,3.22,2.17,r*2,.1,.1,trim)
 for(const s of [-1,1]){
  p.cyl(s*r,1.56,2.14,.11,3.36,trim)
  p.rod(s*r,2.67,2.14,s*(r-.61),3.22,2.14,.068,trim)
  p.box(s*r,1,1.18,.065,.065,2,trim)
  for(let i=1;i<=6;i++)p.cyl(s*r,.54,.3*i,.044,.96,trim)
 }
}
function windowBay(p,w,index,isRed,label){
 const frame=isRed?trim:label==='ШКАТУЛКА'?'#624569':frames[index%frames.length]
 p.box(0,1.78,.04,w-.55,2.93,.13,index%2?'#3d5361':'#324754',0,0,1)
 for(const x of [-.44,-.12,.12,.44])p.box(w*x,1.81,.15,.084,2.97,.14,frame)
 for(const h of [.29,2.56,3.24])p.box(0,h,.14,w-.48,.097,.15,frame)
 p.box(0,1.16,.23,.05,.45,.07,'#dab876')
 p.box(0,.04,.37,w*.34,.27,.74,'#ab9681')
 for(const s of [-1,1]){
  const x=s*(w/2-.22)
  p.box(x,1.87,.08,.39,3.51,.29,isRed?brick:trim)
  for(const h of [.45,3.49])p.box(x,h,.15,.52,.21,.43,trim)
  if(isRed)for(let j=0;j<5;j++)p.box(x,.83+j*.53,.16,.41,.26,.21,trim)
 }
 if(!isRed)lintel(p,w,frame)
 if(label==='БОГЕМИЯ ПРЕСТИЖ')veranda(p,w)
 else if(label==='СТАРЫЙ БАКУ'||label==='PARFUMER'||label==='ЛАКОМКА')
  awning(p,w,isRed?label==='PARFUMER'?iron:red:'#d9bc85')
 if(label==='ЛАКОМКА'){
  p.part('cup',w*.43,.32,.65,.57,.73,.57,'#b7a285')
  p.part('spire',w*.43,1.69,.65,.69,2.51,.69,'#44622b')
 }
 if(label==='СТАРЫЙ БАКУ')for(const s of [-1,1]){
  p.box(s*w*.29,.93,.37,w*.28,.26,.42,'#735240')
  for(let i=-3;i<=3;i++)p.part('hedge',s*w*.29+i*.23,1.13,.41,.32,.28,.35,i%2?'#b8445a':'#fbe0cc')
 }
 if(label)p.sign(0,label==='БОГЕМИЯ ПРЕСТИЖ'?2.91:3.66,.32,w*.82,.46,label,trim,isRed?'#893b34':'#34534a')
}
// «Центральный», угол Карла Маркса и Реброва. Фото пресс-службы города:
// https://news.1777.ru/121248-zdanie-magazina-centralnyy-v-kislovodske-mozhet-stat-obektom-kulturnogo-naslediya
const grocery='Гастроном «Центральный»',plaster='#fff1d7',oxide='#a8402a',copper='#456356'
function canopy(p,w){
 const cloth='#cb3526'
 p.box(0,3.32,.72,w,.1,1.69,cloth,0,0,0,.44)
 for(const side of [-1,1]){
  const x=side*(w/2-.04)
  p.rod(x,2.54,.15,x,2.95,1.48,.055,iron)
  p.rod(x,3.64,.1,x,2.95,1.48,.058,plaster)
 }
 p.box(0,2.91,1.48,w,.23,.08,cloth)
 for(let j=-2;j<=2;j++){
  const x=j*w/5
  p.part('orb',x,2.82,1.48,w/5,.49,.1,plaster)
  p.part('orb',x,2.84,1.51,w/5-.035,.44,.1,cloth)
 }
}
// Белый лепной цветок с листьями по сторонам.
function rosette(p,y,r){
 for(let i=0;i<8;i++){
  const a=i*PI/4
  p.part('orb',r*.62*cos(a),y+r*.62*sin(a),.3,r*.9,r*.36,.14,plaster,0,a)
 }
 p.part('orb',0,y,.36,r*.55,r*.55,.16,'#fffaf0')
 for(const s of [-1,1])for(let i=0;i<4;i++){
  p.part('orb',s*r*(1.35+i*.42),y-r*.35+i*.02,.27,r*.62,r*.24,.12,plaster,0,s*(.5-i*.25))
  if(i<3)p.part('orb',s*r*(1.25+i*.4),y+r*.12-i*.08,.27,r*.5,r*.2,.12,plaster,0,-s*.5)
 }
}
// Аттик над углом и крайними окнами. На углу он выше, с плечами и полукругом.
function crest(p,w,corner){
 const h=corner?2.35:1.75,y=5
 p.box(0,y+h/2,-.05,w,h,.42,oxide)
 for(const s of [-1,1]){
  p.box(s*(w/2-.17),y+h/2,.08,.34,h,.42,plaster)
  p.box(s*(w/2-.17),y+h+.14,.08,.56,.26,.62,plaster)
  p.box(s*(w/2-.17),y+h+.3,.08,.46,.1,.52,copper)
  p.rod(s*(w/2-.34),y+h-.12,.16,s*w*.2,y+h+.42,.16,.2,plaster)
 }
 const r=w*.2
 for(let j=0;j<5;j++)p.box(0,y+h-.05+j*.13,-.05,2*r*Math.sqrt(1-(j/5)**2)+.1,.14,.4,oxide)
 for(let j=0;j<8;j++){
  const a=PI*j/8,b=a+PI/8
  p.rod(r*cos(a),y+h+.42+.42*sin(a),.16,r*cos(b),y+h+.42+.42*sin(b),.16,.2,plaster)
  p.rod(r*cos(a),y+h+.53+.42*sin(a),.12,r*cos(b),y+h+.53+.42*sin(b),.12,.1,copper)
 }
 p.box(0,y+.12,.2,w-.1,.16,.3,plaster)
 rosette(p,y+h*.56,corner?.66:.46)
 if(corner){
  p.box(0,4.45,.2,w-.3,.86,.14,plaster)
  p.sign(0,4.43,.29,w-.5,.62,'ЦЕНТРАЛЬНЫЙ','#4a3029',plaster,true)
 }
}
function central(art,height){
 art.identify(grocery)
 // Общая отметка карниза и непрерывный парапет на обоих фасадах.
 const base=height(-199,-77)
 function side(x,z,u,v,count,door=-1,arch=-1){
  const length=hypot(u-x,v-z),w=length/count,a=atan2(v-z,u-x)
  const face=art.place((x+u)/2,base,(z+v)/2,a)
  art.level('public',1700)
  face.box(0,1.54,-3.42,length+.08,6.92,6.84,oxide)
  face.box(0,5.03,-3.42,length+.12,.15,6.91,copper)
  for(const y of [3.98,4.79,5.01])face.box(0,y,.09,length+.06,.15,.38,plaster)
  face.box(0,4.39,.03,length,.44,.14,'#eacba3')
  face.box(0,4.37,.12,length-.19,.31,.08,oxide)
  face.box(0,.2,.04,length,.4,.15,'#92705e')
  art.level('public',880)
  for(let i=0;i<count;i++){
   const p=face.frame((i+.5-count/2)*w,0,0),entry=i===door,gate=i===arch
   const width=entry||gate?w-.85:Math.min(w-.85,w*.5),low=entry||gate?0:.62
   p.box(0,1.78+low/2,.045,width,2.93-low,.12,entry?'#45342a':'#44332b')
   p.box(0,1.77+low/2,.12,width-.23,2.79-low,.06,entry?'#302720':'#3d4d4f',0,0,entry?0:1)
   if(!entry&&!gate){
    // Кремовые шторы за стеклом, белая рама и красный цоколь.
    for(const s of [-1,1])p.box(s*width*.36,1.95,.16,width*.16,2.2,.03,'#e6d4ab',0,0,1)
    p.box(0,.38,.1,width+.5,.72,.12,oxide)
    for(const s of [-1,1])p.box(s*(width/2+.3),1.9,.1,.24,3,.16,'#b7462f')
   }else if(entry)for(let j=0;j<16;j++)p.box(0,.5+j*.17,.16,width-.3,.03,.05,'#5b4a3a')
   for(const k of [-1,1]){
    const x=k*width/2
    p.box(x,1.81+low/2,.15,.16,3.03-low,.19,plaster)
    p.box(x*.42,1.81+low/2,.17,.052,2.78-low,.1,'#725742')
    for(let j=0;j<6;j++)p.box(k*(w/2-.24),.95+j*.47,.14,.48,.24,.26,plaster)
    p.box(k*(w/2-.2),5.3,0,.36,.66,.42,plaster)
    p.box(k*(w/2-.2),5.65,0,.52,.16,.55,copper)
   }
   if(entry||gate){
    for(let j=0;j<3;j++)p.box(0,.11-j*.13,.28+j*.23,width+.25+j*.2,.22,.57,'#ac9680')
    p.box(0,1.62,.19,.075,2.77,.09,'#664634')
    for(const s of [-1,1])p.box(s*.14,1.36,.25,.05,.51,.09,'#ccad71')
   }else{
    p.box(0,.8,.19,width+.34,.14,.38,plaster)
    p.box(0,2.66,.2,width,.075,.08,'#765332')
   }
   if(gate){
    for(let j=0;j<12;j++){
     const a=j*PI/12,b=(j+1)*PI/12
     p.rod(width*.5*cos(a),3.2+.91*sin(a),.19,width*.5*cos(b),3.2+.91*sin(b),.19,.18,plaster)
    }
    for(const k of [-1,0,1])p.cyl(k*.63,5.46,.21,.22,.91,plaster)
    for(const k of [-1,1])p.rod(k*1.25,5.9,.24,0,6.36,.24,.15,plaster)
   }else canopy(p,width+.5)
   if(entry)canopy(p,width+.3)
   if(entry||count===1)crest(p,w,entry)
   if(i===0&&count===3||i===count-1&&count===6)crest(p,w,false)
   if(!entry&&!gate&&count>1)for(const k of [-1,1])p.cyl(k*(w/2-.62),4.4,.14,.25,.09,plaster)
   if(entry||gate)for(const k of [-1,1]){
    p.part('cup',k*(w/2-.24),.28,.77,.64,.63,.65,'#ad6944')
    p.part('spire',k*(w/2-.24),1.51,.77,.78,2.19,.78,'#405730')
   }
  }
 }
 side(-168,-81,-198,-81,6)
 side(-198,-81,-201,-77,1,0)
 side(-201,-77,-197,-62,3)
 side(-197,-62,-197,-54,2,-1,0)
 side(-197,-54,-200,-46,2)
 // Внутренние стыки крыльев и карниз со стороны двора.
 for(const [x,z,a] of [[-197,-62,1.44],[-197,-54,1.75]]){
  const joint=art.place(x,base,z,a)
  joint.box(0,1.54,-4.48,2.75,6.92,4.52,oxide)
  joint.box(0,5.03,-4.48,2.75,.15,4.52,copper)
 }
 const rear=art.place(-183,base,-74.16)
 rear.box(0,4.91,0,30,.25,.28,plaster)
 for(let i=0;i<7;i++){
  const u=(i-3)*4.3
  rear.box(u,1.84,.04,2.54,2.35,.16,plaster)
  rear.box(u,1.84,.14,2.29,2.17,.08,'#465a56')
  rear.box(u,1.84,.2,.08,2.19,.1,plaster)
  rear.box(u,2.38,.2,2.32,.07,.08,plaster)
  rear.box(u,.64,.19,2.7,.14,.28,plaster)
 }
 // Кованая ограда летней площадки, между стеной и пешеходной зоной.
 const patio=art.place(-199,base,-69,atan2(15,4))
 for(const h of [.18,.94])patio.box(0,h,2.16,10.5,.054,.07,iron)
 for(let j=-10;j<=10;j++){
  patio.box(j*.52,.51,2.16,.05,1,.06,iron)
  if(j%2===0)patio.part('orb',j*.52,1.04,2.16,.15,.16,.15,iron)
 }
 for(const x of [-3,0,3]){
  patio.cyl(x,.41,1.46,.085,.84,iron)
  patio.cyl(x,.84,1.46,.85,.078,iron)
 }
}

// Дворовые дома. Сохранены исходные контуры и этажность; отделка оценочная.
function courtyard(art,height,buildings){
 for(const id of [3217,14855]){
  const [,h,floors,,name,points]=buildings[id]
  const [x,z,u,v,b,c,d,e]=points
  const w=hypot(u-x,v-z),depth=hypot(b-u,c-v),a=atan2(v-z,u-x)
  const y=(height(x,z)+height(u,v)+height(b,c)+height(d,e))/4
  const block=art.place((x+b)/2,y,(z+c)/2,a)
  const wall=id===3217?'#d9b88a':'#e1cfb6',roof=id===3217?'#705b50':'#647571'
  art.identify(name)
  art.level('public',1450)
  block.box(0,h/2-1.5,0,w,h+3,depth,wall)
  block.box(0,.18,0,w+.08,.68,depth+.08,'#978879')
  block.box(0,h-.07,0,w+.52,.24,depth+.52,plaster)
  block.part('mansard',0,h+1.08,0,w+.62,2.16,depth+.62,roof)
  block.box(0,h+2.12,0,w*.34,.11,depth*.34,roof)
  block.box(-w*.14,h+2,0,.74,1.82,.82,'#b87b5c')
  block.box(-w*.14,h+2.91,0,.95,.15,1,plaster)
  art.level('public',760)
  for(let i=0;i<4;i++){
   const width=i%2?depth:w
   const f=block.frame(0,0,0,i*PI/2).frame(0,0,(i%2?w:depth)/2)
   const n=Math.round(width/3.2)
   if(floors>1)f.box(0,3.35,.05,width,.19,.21,plaster)
   for(let j=0;j<n;j++){
    const u=(j+.5-n/2)*width/n
    for(let floor=0;floor<floors;floor++){
     const v=1.93+floor*3.18
     const door=i===0&&j===1&&v<3
     const q=f.frame(u,v,0)
     q.box(0,0,.045,1.9,2.4,.14,plaster)
     q.box(0,0,.131,1.6,2.11,.08,door?'#52382a':'#364f59',0,0,door?0:(i+j)%3===0?1:0)
     q.box(0,.42,.21,1.65,.08,.09,plaster)
     q.box(0,0,.21,.08,2.1,.09,plaster)
     q.box(0,-1.19,.18,2.06,.13,.31,plaster)
     if(door){
      q.box(0,-.91,.15,1.59,.86,.09,'#52382a')
      q.box(0,-1.68,.47,2.1,.35,.84,'#978879')
      q.box(0,1.32,.53,2.42,.13,1.17,roof)
      for(const s of [-1,1])q.rod(s,.63,.14,s,1.27,1.03,.08,iron)
     }
    }
   }
  }
 }
}

export function marksArcade(art,height,buildings){
 function row(x,z,X,Z,count,labels={},isRed=false){
  const a=atan2(Z-z,X-x),w=hypot(X-x,Z-z)/count
  for(let i=0;i<count;i++){
   const t=(i+.5)/count,u=x+t*(X-x),v=z+t*(Z-z)
   const p=art.place(u,height(u,v),v,a)
   art.identify(labels[i]||'Торговые ряды')
   art.level('public',1700)
   p.box(0,.92,-3.28,w+.04,6.25,6.56,isRed?brick:sand)
   p.box(0,4.11,-3.28,w+.04,.16,6.59,isRed?'#8c6556':'#977e70')
   p.box(0,.06,.04,w,.55,.21,'#907966')
   for(const h of [3.36,3.98])p.box(0,h,.08,w,.13,.28,trim)
   art.level('public',650)
   windowBay(p,w,i,isRed,labels[i])
  }
 }
 row(6,-119,-30,-99,7,{5:'СТАРЫЙ БАКУ'})
 row(-30,-99,-59,-91,5)
 row(-59,-91,-118,-81,11,{4:'ШКАТУЛКА',6:'БОГЕМИЯ ПРЕСТИЖ'})
 row(-125,-81,-166,-81,7,{2:'PARFUMER',4:'ТАМБУКАНСКАЯ ГРЯЗЬ'},true)
 central(art,height)
 courtyard(art,height,buildings)
 art.identify(null)
}
