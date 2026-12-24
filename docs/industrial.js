// Промышленная. Корпуса 3А, 12, 12А и 14 сверены по снимкам сверху.
// Для остальных зданий размеры берутся из контуров. Детали входов ориентировочные.
const metal='#717e81',trim='#dad7cc',glass='#40545d',baseColor='#69665f'
const factory='Мебельная фабрика «Биштау» · Промышленная, 14'
const school='Спортивная школа им. Г. А. Романенко · Промышленная, 3А'
const walls={
 14876:['#c1b7a7','#a45140'],
 1784:['#c9c3af','#859393'],13848:['#c2c3be','#a1a6a6'],
 2667:['#a6a399','#736f68'],3344:['#c5c7c0','#655f59'],
 1783:['#dbd9ca','#7e9297'],2521:['#c7c1a9','#868783'],2528:['#aea999','#8d8a82'],
 2780:['#c2c4be','#868c89'],5363:['#d4d3cb','#8b8881']
}
export function industrialStyle(id,row){
 if(id===2783||!row[4].startsWith('Промышленная улица'))return
 if(row[0]==='private'&&id!==14876)return {wall:'#c6bca7',roof:'#827368',house:true}
 const [wall,roof]=walls[id]??['#bcb9af','#858984']
 return {wall,roof}
}
export function northPins(places){
 for(const item of [[factory,196,-4947,'pin'],[school,507,-4659,'sight'],
  ['Часовня на въезде в Кисловодск',698,-4569,'sight'],
  ['Дворец торжеств · проспект Победы, 140А',763,-4555,'pin'],
  ['White Horse · проспект Победы, 140А',760,-4558,'food'],
  ['Снежный барс · проспект Победы, 140',788,-4607,'food'],
  ['Школа № 16 · улица Андрея Губина, 53',-492,-2010,'pin'],
  ['Гостиница «Бештау» · Курортный бульвар, 10',-296,-58,'hotel'],
  ['Грин Парк · Шаумяна, 31/33',-570,-158,'pin']]){
  const old=places.find(p=>p[0]===item[0]||p[0]==='Снежный барс'&&item[0].startsWith(p[0]))
  if(old)old.splice(0,4,...item)
  else places.push(item)
 }
}
function roofPanels(p,length,width,rise,color){
 const tilt=Math.atan2(rise,width/2)
 for(const side of [-1,1]){
  p.box(0,rise/2,-width/2+side*width/4,length+.34,.14,width/2/Math.cos(tilt)+.27,color,0,0,0,side*tilt)
  for(let x=-length/2+1;x<length/2;x+=3.2)
   p.box(x,rise/2+.1,-width/2+side*width/4,.06,.052,width/2/Math.cos(tilt),metal,0,0,0,side*tilt)
 }
 p.box(0,rise+.06,-width/2,length+.38,.15,.29,metal)
 for(const sign of [-1,1])for(let i=0;i<24;i++){
  const h=rise*(1-Math.abs(i-11.5)/12)
  p.box(sign*length/2,h/2,-width*(i+.5)/24,.14,h+.06,width/24+.01,color)
 }
}
function windows(p,x,y,width,h,count){
 p.box(x,y,.11,width,h,.23,trim)
 p.box(x,y,.25,width-.18,h-.19,.11,glass)
 for(let j=1;j<count;j++)p.box(x-width/2+j*width/count,y,.33,.085,h-.12,.075,trim)
 p.box(x,y-h/2,.3,width+.14,.11,.25,metal)
}
function door(p,x,width,h){
 p.box(x,h/2,.16,width+.31,h+.28,.33,metal)
 p.box(x,h/2,.35,width,h,.1,'#9a9f9d')
 for(let y=.29;y<h;y+=.31)p.box(x,y,.42,width,.027,.046,'#656c6c')
 p.box(x,h+.29,.89,width+.78,.14,1.9,metal)
}
export function industrialFront(art,row,id,base,top,style){
 const ring=row[5],h=top-base,faces=new Set()
 const plant=id===1784,sports=id===13848
 art.level(style.house?'private':'public',950)
 art.identify(plant?factory:sports?school:row[4])
 let area=0
 for(let i=0;i<ring.length-2;i+=2)area+=ring[i]*ring[i+3]-ring[i+1]*ring[i+2]
 for(let i=0;i<ring.length-2;i+=2){
  const [x,z,u,v]=ring.slice(i,i+4),length=Math.hypot(u-x,v-z)
  if(length<.1)continue
  const edge=i/2,angle=Math.atan2(v-z,u-x)+(area>0?Math.PI:0)
  const p=art.place((x+u)/2,base,(z+v)/2,angle)
  faces.add(edge)
  p.box(0,h-.08,0,length+.15,.28,.44,style.roof)
  p.box(0,.22,.02,length,.9,.14,baseColor)
  if(style.house){
   const count=Math.max(1,Math.round(length/3.1)),step=length/count
   for(let j=0;j<count;j++){
    const t=(j+.5)*step-length/2
    if(edge===0&&j===0){
     p.box(t,1.21,.13,1.27,2.48,.24,'#635646')
     p.box(t,2.65,.58,1.86,.18,1.31,trim)
    }else windows(p,t,1.87,1.47,1.57,2)
    if(h>5)windows(p,t,4.92,1.47,1.57,2)
   }
   continue
  }
  if(id===14876){
   if(length>10){
    for(let j=0;j<5;j++)windows(p,(j-2)*length/5,2.14,3.7,1.68,3)
    p.box(0,h-.04,.4,length,.27,1.16,'#9e4939')
   }else door(p,0,3.17,2.76)
   continue
  }
  if(length<3)continue
  const long=length>30
  const bays=Math.max(1,Math.round(length/(long?6:4.2))),step=length/bays
  for(let j=0;j<bays;j++){
   const a=(j+.5)*step-length/2
   if(j)p.box(a-step/2,h/2,.04,.23,h,.17,trim)
   if(sports){
    if(edge===0&&Math.abs(a)<3.5)continue
    for(const y of [2.23,5.32,8.08])windows(p,a,y,step*.74,1.61,3)
    continue
   }
   if(h>5.6)windows(p,a,h-1.62,step-.74,1.35,Math.max(2,Math.round(step/1.3)))
   if(plant&&edge===0)continue
   if((long&&j===1&&!plant)||(plant&&edge===4&&j===bays-2))door(p,a,step*.74,Math.min(3.9,h-.75))
   else if(!long||plant||j%3!==1)windows(p,a,2.21,step*.65,1.77,3)
   if(h>8&&plant)windows(p,a,5.14,step*.72,1.56,4)
  }
  if(sports&&edge===0){
   p.box(0,1.58,.36,5.6,3.17,.49,glass)
   for(const u of [-2.66,0,2.66])p.box(u,1.57,.67,.12,3.1,.14,trim)
   p.box(0,3.57,1.71,7.75,.28,3.58,'#943e30')
   for(const u of [-3.5,3.5])p.cyl(u,1.71,3.14,.27,3.47,metal)
   p.sign(0,4.12,3.56,7.6,.65,'СПОРТИВНАЯ ШКОЛА','#fff4dc','#813b33',true)
  }
  if(plant&&edge===4){
   p.box(0,3.82,1.03,27,.24,2.13,'#9d493a')
   p.box(0,3.6,2.06,27,.33,.15,'#874235')
   for(let x=-12.5;x<13;x+=5)p.box(x,1.8,1.96,.14,3.66,.14,metal)
  }
  if(plant&&edge===0){
   const ridge=p.frame(0,h,0)
   // Северный скат темнее. Низкий конёк идёт вдоль старого цеха.
   roofPanels(ridge,length,19.8,1.43,style.roof)
   for(const x of [-55,-17,32,61]){
    ridge.box(x,1.49,-10,2.8,1.23,2.6,trim)
    ridge.box(x,2.17,-10,3.1,.16,3.02,metal)
   }
  }
  if(sports&&edge===0){
   const ridge=p.frame(0,h,0)
   roofPanels(ridge,length,25,1.04,style.roof)
   ridge.box(0,1.45,-7,12.4,1.24,12,'#984c3c')
   ridge.box(0,2.09,-7,12.9,.16,12.3,'#ad6654')
  }
  if((id===2667||id===3344)&&edge===0){
   const ridge=p.frame(0,h,0)
   const depth=id===2667?48:34
   for(const x of [-length*.27,length*.19])for(const z of [-.32,-.64])
    ridge.box(x,.24,depth*z,length*.32,.48,3.9,'#a7a59c')
   for(const x of [-.43,-.05,.42])for(const z of [-.21,-.8])
    ridge.cyl(x*length,.45,depth*z,1.7,.9,metal)
  }
 }
 art.identify(null)
 return faces
}
