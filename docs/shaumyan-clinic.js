// Шаумяна 31/33. В нижнем уровне сохраняем контур city.b, над ним — три корпуса.
// Двор и ступенчатые террасы: https://greenpark26.ru/greenpark/a/307/photo/a8.jpg
// Вид со стороны галереи: https://www.greenpark26.ru/parts/img/jk/1.jpg
const ivory='#f0e4d4',tan='#cca588',stone='#8f8c86',glass='#36566d',metal='#494747'
const {PI,atan2,hypot,round}=Math

function edges(art,row,base,build){
 const ring=row[5],done=new Set()
 let area=0
 for(let i=0;i<ring.length-2;i+=2)area+=ring[i]*ring[i+3]-ring[i+1]*ring[i+2]
 for(let i=0;i<ring.length-2;i+=2){
  const [x,z,u,v]=ring.slice(i,i+4),w=hypot(u-x,v-z)
  if(w<.1)continue
  const p=art.place((x+u)/2,base,(z+v)/2,atan2(v-z,u-x)+(area>0?PI:0))
  done.add(i/2)
  build(p,w,i/2)
 }
 return done
}

function pane(p,x,y,w,h,z=.16){
 p.box(x,y,z,w+.18,h+.18,.17,ivory)
 p.box(x,y,z+.1,w,h,.1,glass,0,0,1)
 p.box(x,y,z+.17,.07,h,.05,ivory)
 p.box(x,y+h*.22,z+.17,w,.06,.05,ivory)
}

function arch(p,x,y,w,h){
 const r=w*.5
 p.box(x,y+h*.5,.13,w+.23,h,.18,ivory)
 p.box(x,y+h*.5,.25,w,h,.1,glass)
 p.part('orb',x,y+h,.13,w+.23,w+.23,.2,ivory)
 p.part('orb',x,y+h,.26,w,w,.12,glass)
 p.box(x,y+h*.5,.36,.085,h+w,.13,ivory)
 p.box(x,y+h,.36,w,.085,.13,ivory)
 for(const s of [-1,1])p.box(x+s*r*.5,y+h*.5,.35,.05,h,.09,ivory)
}

function tower(p,w,d,levels,step,terrace){
 const h=levels*step
 p.box(0,h/2,0,w,h,d,tan)
 for(let side=0;side<4;side++){
  const length=side%2?d:w
  const face=p.frame(0,0,0,side*PI/2).frame(0,0,(side%2?w:d)/2)
  const count=round(length/3.55),pitch=length/count
  const main=side===0
  face.box(0,h,.12,length+.4,.42,.8,ivory)
  for(let i=0;i<count;i++){
   const x=(i+.5)*pitch-length/2,loggia=main&&i%2===0
   if(loggia){
    const bay=face.frame(x,0,0)
    bay.box(0,h/2,.53,pitch-.74,h,.96,glass)
    for(const s of [-1,1]){
     bay.box(s*(pitch-.73)/2,h/2,.6,.17,h,1.18,ivory)
     bay.box(s*(pitch-.73)/4,h/2,1.04,.055,h,.07,metal)
    }
    for(let j=0;j<levels;j++)bay.box(0,j*step+.15,.64,pitch-.55,.29,1.03,ivory)
   }else{
    face.box(x-pitch/2,h/2,.16,.28,h,.36,ivory)
    for(let j=0;j<levels;j++){
     const y=(j+.55)*step
     face.box(x,y,.11,pitch*.71,step*.64,.24,glass,0,0,1)
     face.box(x,y,.25,.075,step*.64,.06,ivory)
     if(main)face.box(x,j*step+.13,.48,pitch-.08,.22,1.05,ivory)
    }
   }
  }
  if(terrace){
   face.box(0,h+.52,.06,length,.87,.08,glass)
   face.box(0,h+.99,.06,length+.13,.07,.12,metal)
  }
 }
}

export function greenPark(art,row,base,top,height){
 art.level('apart',1700)
 art.identify('Грин Парк · Шаумяна 31/33')
 const root=art.place(-582,base,-139.5,atan2(25,26))
 const h=top-base
 const done=edges(art,row,base,(p,w,i)=>{
  p.box(0,h-.12,.14,w+.3,.34,.85,ivory)
  p.box(0,.28,.06,w,.75,.24,stone)
  if(i===1)return
  const count=Math.max(1,round(w/3.8)),pitch=w/count
  for(let j=0;j<count;j++){
   const x=(j+.5)*pitch-w/2
   p.box(x-pitch/2,h/2,.17,.34,h,.35,ivory)
   if(i===8||i===16)arch(p,x,2.7,pitch*.72,1.9)
   else pane(p,x,h*.73,pitch*.68,1.55)
   pane(p,x,1.5,pitch*.68,2.44)
  }
 })
 const step=2.91
 const center=root.frame(0,h,9)
 tower(center,38,18,13,step,true)
 const cap=center.frame(0,13*step,0)
 cap.box(0,step*.5,0,24,step,13,glass)
 cap.box(0,step,0,25,.32,14,ivory)
 cap.part('ringRoof',0,step+1.55,0,16,3.1,11,'#45535a')
 cap.cyl(0,step+4,0,.16,2.4,metal)
 cap.sign(0,step+.81,7.1,12,1.45,'GREEN PARK','#bad694','#354146')
 for(const s of [-1,1]){
  // Секции понижаются к дальнему краю двора. Лоджии смотрят внутрь.
  const wing=root.frame(s*28,h,-6,s*PI/2)
  tower(wing,34,18,12,step,true)
  const roof=wing.frame(0,12*step,0)
  roof.box(0,step*.5,0,28,step,15,glass)
  roof.box(0,step,0,29,.44,16,ivory)
  roof.part('mansard',0,step+1.25,0,27,2.5,15,'#765a4c')
  const end=root.frame(s*29,h,-31,PI)
  tower(end,17,16,7,step,true)
  for(let k=0;k<5;k++){
   // У каждой площадки свой передний край, общий только задний торец.
   const depth=14-2.5*k,front=depth-8,mid=front-depth/2
   const y=(7+k+.5)*step,deck=y+step/2
   end.box(0,y,mid,16,step,depth,tan)
   end.box(0,y,front+.1,13,1.8,.22,glass)
   for(const side of [-1,1]){
    end.box(side*8.1,y,mid,.21,1.83,depth*.73,glass)
    end.box(side*8.25,y,mid,.12,1.83,.13,ivory)
   }
   end.box(0,deck,mid,16.4,.31,depth+.36,ivory)
   end.box(0,deck+.5,front,16,.93,.07,glass)
   end.box(0,deck+.99,front,16.1,.07,.12,metal)
  }
 }
 const court=root.frame(0,0,0,PI)
 court.box(0,h*.5,.35,35.8,h,.8,ivory)
 court.box(0,h+.31,.64,36.4,.57,1.66,ivory)
 for(const x of [-13,-7,0,7,13]){
  const w=x===0?6.3:3.9
  arch(court.frame(0,0,.78),x,2.64,w,1.6)
  pane(court,x,1.42,w,2.47,.77)
 }
 court.box(0,2.82,1.24,30,.27,1.45,ivory)
 for(const x of [-15,-10,-4,4,10,15])court.box(x,1.38,1.74,.37,2.76,.37,ivory)
 const [x,,z]=court.world(0,0,10)
 const pad=height(x,z)-base
 const n=Math.max(1,round((2.68-pad)/.16))
 for(let i=0;i<n;i++){
  const y=pad+(2.68-pad)*(i+1)/n
  court.box(0,(pad+y)/2,2.02+(n-i)*.33,5.3,y-pad,.35,stone)
 }
 for(const s of [-1,1])court.rod(s*2.58,3.55,2,s*2.58,pad+.9,2+n*.33,.09,metal)
 const [fx,,fz]=court.world(0,0,24)
 const fountain=art.place(fx,height(fx,fz),fz)
 fountain.cyl(0,.16,0,9,.4,stone)
 fountain.cyl(0,.37,0,8.3,.14,'#6eabb6')
 fountain.cyl(0,.46,0,1.4,.36,ivory)
 for(let i=0;i<12;i++){
  const jet=fountain.frame(0,0,0,i*PI/6)
  jet.rod(0,.64,.54,0,1.88,1.61,.06,'#caebef')
  jet.rod(0,1.88,1.61,0,.45,2.43,.055,'#caebef')
 }
 return done
}

// Первомайский проспект, 10. Вход по фотографии Яндекс Карт.
// https://yandex.ru/maps/org/gorodskaya_poliklinika_1/207860038328/
export function polyClinicFront(art,row,base,top,height){
 art.level('public',1250)
 art.identify(row[4])
 const h=top-base,step=h/row[2]
 const green='#248068',marble='#918f88',white='#f3f1ea'
 edges(art,row,base,(p,w,i)=>{
  const main=i===3,n=main?9:Math.max(1,round(w/3.2)),pitch=w/n
  p.box(0,.24,.07,w,1,.24,stone)
  p.box(0,h,.07,w+.12,.26,.34,marble)
  for(let j=0;j<n;j++){
   const x=(j+.5)*pitch-w/2
   const entrance=main&&Math.abs(j-4)<=1
   p.box(x-pitch/2,h*.5,.08,.54,h,.21,marble)
   for(let k=0;k<row[2];k++){
    if(entrance&&k===0)continue
    const y=step*(k+.52)
    pane(p,x,y,pitch*.72,step*.48)
    p.box(x,y-step*.24-.12,.23,pitch*.8,.12,.36,stone)
   }
  }
  if(!main)return
  const [x,,z]=p.world(0,0,3.3)
  const ground=height(x,z)-base,landing=ground+.68
  p.box(0,landing-.45,.78,pitch*3+.7,.9,1.58,stone)
  for(let k=0;k<4;k++){
   const rise=.17*(4-k)
   p.box(0,ground+rise/2,1.74+k*.33,pitch*3+.7,rise,.35,marble)
  }
  for(const s of [-1,1]){
   p.rod(s*1.35,landing+.93,1.5,s*1.35,ground+.89,3.15,.055,'#bcc3c5')
   p.cyl(s*1.35,landing+.45,1.5,.06,.91,'#bcc3c5')
   p.cyl(s*1.35,ground+.45,3.15,.06,.91,'#bcc3c5')
  }
  for(let k=-1;k<=1;k++){
   const x=k*pitch
   pane(p,x,landing+1.29,pitch*.63,2.58)
   p.cyl(x,landing+2.93,.19,.29,.23,white)
  }
  p.sign(0,landing+3.43,.23,1.8,.58,'ПЕРВОМАЙСКИЙ, 10',white,green,true)
  const canopy=step*2+.56
  for(const x of [-1.5,-.5,.5,1.5]){
   p.box(x*pitch,(canopy+landing)/2,.72,.57,canopy-landing,1.45,marble)
   for(let j=1;j<=5;j++)p.box(x*pitch,landing+j*(canopy-landing)/6,.72,.59,.032,1.47,'#74726d')
  }
  p.box(0,canopy,.81,pitch*3+.6,1.13,1.63,marble)
  p.sign(0,canopy-.12,1.66,pitch*2.14,.59,'ПОЛИКЛИНИКА №1',green,white,true)
  p.sign(0,canopy+.31,1.66,pitch*2.14,.25,'ГОРОДСКАЯ',white,'#4a9866',true)
  p.box(-pitch*1.29,canopy,1.68,.75,.25,.12,green)
  p.box(-pitch*1.29,canopy,1.68,.25,.75,.12,green)
  p.cyl(pitch*1.29,canopy,1.67,.19,.72,green)
  p.box(pitch*1.29,canopy+.17,1.67,.67,.11,.09,green)
 })
}

// Домовые карточки дают этажность. Отделка и оконный ритм здесь условны.
// https://dompassport.ru/ulica/kislovodsk/shaumyana/
export function shaumyanFront(art,row,base,top){
 art.level(row[0],950)
 art.identify(row[4])
 const h=top-base,step=h/row[2]
 return edges(art,row,base,(p,w,i)=>{
  const large=row[2]===4
  const street=large?i===2:i===8
  const n=Math.max(1,round(w/(large?3.15:2.75))),pitch=w/n
  p.box(0,.23,.09,w,.85,.24,stone)
  p.box(0,h,.13,w+.21,.29,.5,ivory)
  if(w<2.3)return
  for(let k=0;k<row[2];k++){
   const y=step*(k+.57)
   p.box(0,k*step+.18,.09,w,.13,.29,ivory)
   for(let j=0;j<n;j++){
    const x=(j+.5)*pitch-w/2
    if(street&&k===0&&j===Math.floor(n/2)){
     p.box(x,1.31,.15,1.65,2.62,.27,metal)
     p.box(x,2.18,.31,1.48,.63,.07,glass)
     p.sign(x,2.87,.28,1.12,.3,row[4].split(' ').at(-1),ivory,'#365b77',true)
    }else{
     pane(p,x,y,pitch*.56,step*.58)
     p.box(x,y-step*.3,.23,pitch*.68,.12,.4,ivory)
    }
   }
  }
 })
}
