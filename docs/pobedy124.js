// Проспект Победы, 124. Дом серии АНС16, 1987 г.
// Северный и южный фасады, боковой вид и крыша по фотографиям квартала:
// https://domophoto.ru/photo/364871/ · https://domophoto.ru/photo/335022/
// https://domophoto.ru/photo/335028/
const panel='#a5b0b0',seam='#777e7d',concrete='#b9b9ac',white='#e7e3d9'
const glass=['#465459','#59666a','#344045','#657277']
const cladding=['#b7b2a0','#c0bbac','#c9c5b8','#a59e91']
const frames=['#e5e6e2','#eae8df','#c7c6bf','#8d684e']

// Ширина секций вдоль исходного контура. Отрицательное значение — глухая
// панель, w — окно, b — лоджия, s — открытая лестничная площадка.
const bays=[
 [-3.8,'w','w','b','w','w','b','w','w',-1.6],
 [-4.8,'w','s'],[-2,'b','w','w','b'],['w','b','w'],[-1],
 ['b','w'],[-1],['w','b'],[-1],['w'],['b','w'],[-1],
 ['w','b','w',-3.3],['b'],['b','w'],[-4.4,'w','b','w','b','w'],
 ['s','w'],[-1],['s',-3.8],[-1],['w'],['b','w'],[-1],
 ['b','w','b','w'],[-1],['w']
]

function window(f,y,width,index,level){
 const w=Math.min(1.65,width-.22),tint=glass[(index+level)%glass.length]
 f.box(0,y,0,w+.14,1.74,.18,white)
 f.box(0,y,.1,w,1.58,.09,tint,0,0,(level+index)%7===1?2:0)
 f.box(0,y,.16,.081,1.58,.09,white)
 if((index+level)%4===1)f.box(0,y+.4,.16,w,.063,.09,white)
 f.box(0,y-.87,.19,w+.25,.09,.24,'#e4dfd1')
 if((index+level*3)%17===1){
  const a=f.frame(.51,y-.97,.28)
  a.box(0,-.24,0,.81,.57,.32,'#cacac2')
  a.part('cyl',-.14,-.24,.18,.39,.045,.39,'#6d7776',0,0,0,Math.PI/2)
  a.rod(.26,-.52,.1,.44,-.94,-.16,.04,seam)
 }
}

function balcony(f,y,width,index,level){
 const variation=(index*7+level*3)%19
 const infill=variation===3?'#955e49':cladding[(level+index)%4]
 const frame=frames[variation%4]
 const w=width-.05
 f.box(0,y+.07,.47,w,.14,1.03,concrete)
 f.box(0,y+1.64,.13,w-.12,2.78,.1,'#384347')
 f.box(0,y+.61,.98,w,.94,.12,infill)
 f.box(0,y+1.09,1.02,w,.068,.17,frame)
 for(const side of [-1,1])f.box(side*w*.5,y+1.56,.51,.104,2.84,1.02,infill)
 if(variation===7||variation===12){
  for(let j=0;j<7;j++)f.box(w*(j/7-.43),y+.6,1.051,.035,.85,.03,seam)
  return
 }
 const n=Math.max(2,Math.round(w/.64))
 f.box(0,y+1.99,.96,w-.12,1.71,.055,glass[(index+level)%4],0,0,variation===9?2:0)
 for(let j=0;j<=n;j++)f.box(w*(j/n-.5),y+1.97,1.02,j===0||j===n?.085:.06,1.79,.096,frame)
 f.box(0,y+2.83,1.03,w,.092,.106,frame)
 if(variation%3===0)f.box(0,y+2.37,1.03,w,.06,.11,frame)
 if(variation===5){
  f.box(-.26,y+.65,1.1,w*.5,.77,.058,'#f4eee5')
  f.box(.72,y+.81,1.1,.44,.46,.06,'#884442')
 }
}

function stair(f,y,width){
 f.box(0,y+1.55,.045,width,2.92,.13,'#333b3b')
 f.box(0,y+.52,.64,width,1.05,.2,'#b0aa9b')
 f.box(0,y+.12,.27,width,.24,.83,concrete)
 f.box(0,y+1.04,.64,width,.09,.25,'#d0c9b9')
 for(const side of [-1,1])f.box(side*width*.5,y+1.51,.31,.13,3,.68,'#93988e')
}

function roofBlock(art,x,z,top,angle,width,height){
 const f=art.place(x,top,z,angle)
 f.box(0,height*.5,0,width,height,4.15,concrete)
 f.box(0,height+.06,0,width+.9,.22,4.86,seam)
 f.box(0,height-.36,0,width+.83,.84,4.77,'#869294')
 for(const side of [-1,1]){
  f.box(0,height-1.21,side*2.095,width-.61,.81,.08,'#40494a')
  for(let j=-3;j<=3;j++)f.box(j*(width-.61)/7,height-1.21,side*2.15,.075,.83,.08,panel)
  for(let j=0;j<14;j++)f.box(width*(j/14-.465),height-.34,side*2.4,.039,.81,.054,'#a5adab')
 }
 f.cyl(0,height+1.45,0,.062,2.84,seam)
 for(let j=0;j<5;j++)f.box(0,height+1.82+.16*j,0,1.1,.027,.037,seam)
 f.box(1.6,height+.31,-.6,.36,.69,.42,'#835f4c')
}

export function pobedy124(art,building,base,top,height){
 const [,,floors,,name,outline]=building
 const h=top-base
 const step=(h-2.26)/floors
 art.level('apart',1450)
 art.identify(name)
 for(const [index,layout] of bays.entries()){
  const [x,z,u,v]=outline.slice(index*2,index*2+4)
  const length=Math.hypot(u-x,v-z),angle=Math.atan2(v-z,u-x)
  const facade=art.place((x+u)/2,base,(z+v)/2,angle)
  facade.box(0,h/2,0,length,h,.13,panel)
  facade.box(0,h-1.12,.12,length,2.23,.19,'#b8b8af')
  facade.box(0,h+.12,.1,length+.08,.28,.29,'#8c9595')
  const ground=height((x+u)/2,(z+v)/2)-base
  const bottom=Math.min(ground,-.4)
  facade.box(0,(bottom+.43)/2,.08,length,.43-bottom,.2,'#7e8583')
  for(let floor=1;floor<=floors;floor++){
   const y=step*floor
   facade.box(0,y,.095,length,.086,.155,seam)
  }
  const scale=length/layout.reduce((s,kind)=>s+(kind==='b'?2.87:kind==='s'?3.55:kind==='w'?2.02:-kind),0)
  let start=-length/2
  for(const [offset,kind] of layout.entries()){
   const width=scale*(kind==='b'?2.87:kind==='s'?3.55:kind==='w'?2.02:-kind)
   const column=facade.frame(start+width/2,0,.15)
   const i=index*17+offset
   start+=width
   if(kind<0){
    const count=Math.ceil(width/1.4)
    for(let n=1;n<count;n++)column.box(width*(n/count-.5),h*.5,.01,.031,h-.4,.044,'#8d999b')
    continue
   }
   column.box(0,h-1.21,.02,width-.23,.81,.07,'#c6c6bc')
   if(kind==='w')column.box(0,h-1.17,.085,.85,.38,.08,'#65706f')
   for(let floor=0;floor<floors;floor++){
    const y=floor*step
    if(kind==='s')stair(column,y,width)
    else if(kind==='b'&&floor>0)balcony(column,y,width,i,floor)
    else window(column,y+1.71,width,i,floor)
   }
  }
 }
 // Две отдельные надстройки с металлическими козырьками и антеннами.
 roofBlock(art,716,-4273,top,.25,7.4,3.56)
 roofBlock(art,730,-4254,top,.25,8.65,4.41)
 const entrance=art.place(713.4,height(713.4,-4260),-4260,.266)
 entrance.box(0,1.35,0,2.54,2.76,.3,'#626b69')
 entrance.box(0,1.29,.19,1.74,2.49,.13,'#3c494b')
 entrance.box(0,1.4,.28,.059,2.4,.06,white)
 entrance.box(0,2.77,1.14,3.88,.21,2.56,'#aab5b2')
 entrance.box(0,2.89,1.13,3.91,.06,2.66,'#768f88')
 for(const side of [-1,1]){
  entrance.cyl(side*1.59,1.35,2.24,.09,2.73,seam)
  entrance.rod(side*1.32,.43,.13,side*1.32,.25,1.23,.065,seam)
 }
 entrance.box(0,.11,.64,2.83,.23,1.58,concrete)
 entrance.sign(-1.59,1.87,.25,1.12,.51,'124',white,'#31516a',true)
 art.identify(null)
 art.level('land')
 yard(art,height)
}

// Игровой уголок севернее дома, между жилой башней и дворовым проездом.
function yard(art,height){
 const at=(x,z,a=.24)=>art.place(x,height(x,z),z,a)
 const red='#b84432',yellow='#dfad37',blue='#4b7780'
 art.level('land',490)
 const play=at(718,-4306)
 for(const u of [-1.13,1.13]){
  for(const v of [-.85,.85]){
   play.cyl(u,1.17,v,.112,2.43,red)
   play.box(u,.94,v,.16,.13,.16,yellow)
  }
  for(const t of [.96,1.51])play.box(u,t,0,.068,.077,1.84,blue)
 }
 play.box(0,1.02,0,2.4,.17,1.89,yellow)
 play.part('pyr',0,2.71,0,2.87,.98,2.35,red)
 for(const side of [-1,1]){
  play.rod(side*.52,1.17,.9,side*.52,.17,2.66,.08,red)
  play.rod(side*.52,1.23,-.9,side*.52,.17,-2.42,.064,blue)
 }
 play.box(0,.6,1.78,1.02,.087,2.11,yellow,0,0,0,.51)
 for(let i=0;i<5;i++)play.box(0,.22+i*.2,-2.32+i*.31,1.03,.068,.22,red)
 const swing=at(711,-4302)
 swing.box(0,2.06,0,3.7,.115,.124,blue)
 for(const u of [-1.63,1.63])for(const side of [-1,1])
  swing.rod(u,2.04,0,u,.035,side*.73,.077,blue)
 for(const u of [-.8,.8]){
  swing.box(u,.63,0,.78,.115,.36,red)
  for(const side of [-1,1])swing.rod(u+side*.34,2.07,0,u+side*.34,.65,0,.027,'#656261')
 }
 for(const [x,z] of [[709,-4299],[724,-4301]]){
  const b=at(x,z)
  b.box(0,.48,0,1.89,.098,.48,'#865d39')
  b.box(0,.74,-.21,1.89,.39,.08,'#875c36')
  for(const u of [-.79,.79])b.box(u,.22,0,.1,.48,.42,'#4e4b46')
  b.seat(0,.53,0)
 }
 art.level('trees',560)
 for(const [x,z,h] of [[708,-4306,7.7],[709,-4320,8.5],[713,-4325,9.1],[722,-4319,6.9],[727,-4310,8.4],[726,-4297,8.4]]){
  const f=at(x,z)
  f.cyl(0,h*.3,0,.31,h*.62,'#615145')
  f.part('hedge',0,h*.69,0,h*.67,h*.67,h*.67,'#496736')
  f.part('hedge',h*.13,h*.76,h*.08,h*.42,h*.48,h*.39,'#567947')
 }
 art.level('land')
}
