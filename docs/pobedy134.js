// Проспект Победы, 134. План и этажность — по контуру дома и паспорту.
// https://prawdom.ru/dom.php?hm=victory12_134
// Северный и западный фасады — по панораме со стороны Садовой, 2025.
// https://yandex.com/maps/11062/kislovodsk/?l=stv%2Csta&panorama%5Bdirection%5D=183.767011%2C31.994007&panorama%5Bfull%5D=true&panorama%5Bpoint%5D=42.730131%2C43.940961&z=17
import {terrainSurface} from './clearance.js?v=2125'

const {PI,atan2,hypot}=Math
const plaster='#e8e7df',trim='#f6f5ed',stone='#8a8c89',graphite='#51565b',metal='#72787a'
const glass=['#455866','#526776','#637883','#3c4e58']

function windows(face,x,y,z,w,h,count,tint){
 face.box(x,y,z,w+.13,h+.13,.13,trim)
 face.box(x,y,z+.075,w,h,.06,glass[tint%glass.length],0,0,1)
 for(let i=1;i<count;i++)face.box(x+w*(i/count-.5),y,z+.114,.052,h,.032,trim)
 face.box(x,y+h*.22,z+.114,w,.045,.028,trim)
 face.box(x,y-h/2-.04,z+.083,w+.22,.075,.18,metal)
}

function loggias(face,x,storey,side){
 const w=4.68
 for(let pair=0;pair<6;pair++){
  const shift=(pair%2===0?1:-1)*side
  const u=x+shift*.26,y=pair*2*storey
  const depth=pair%2===0?.98:.82
  face.box(u,y+storey,depth/2,w,storey*2-.06,depth,graphite)
  for(let row=0;row<2;row++){
   const bottom=y+row*storey
   face.box(u,bottom+.5,depth+.026,w-.24,.84,.09,row?stone:'#697074')
   windows(face,u,bottom+1.86,depth+.04,w-.4,1.84,4+(pair+row)%2,pair+row+side+1)
   face.box(u,bottom+.08,depth*.52,w+.14,.16,depth+.16,trim)
   for(const s of [-1,1])face.box(u+s*(w/2-.07),bottom+storey/2,depth+.04,.14,storey,.09,graphite)
  }
  if(pair===5)face.box(u,y+2*storey-.05,depth/2,w+.13,.14,depth+.18,trim)
 }
}

function entrance(face,height){
 const [x,y,z]=face.world(0,0,2)
 const ground=terrainSurface(height,x,z)+.05-y
 const floor=ground+.35
 face.box(0,floor+1.24,.12,2.62,2.49,.28,graphite)
 face.box(0,floor+1.19,.29,1.87,2.28,.12,metal)
 face.box(0,floor+1.68,.36,1.5,.79,.07,glass[0])
 face.box(0,floor+1.16,.41,.07,2.2,.04,graphite)
 face.box(.19,floor+1.05,.45,.04,.37,.07,trim)
 face.box(0,floor+2.62,.89,4.12,.23,1.99,graphite)
 face.box(0,floor+2.75,.89,4.22,.09,2.06,trim)
 for(const s of [-1,1]){
  face.box(s*1.83,floor+1.28,1.74,.13,2.53,.14,graphite)
  face.rod(s*1.36,floor+.88,.52,s*1.36,ground+.83,2.4,.05,metal)
  for(const v of [.56,1.65,2.39])face.cyl(s*1.36,ground+.45,v,.06,.9,metal)
 }
 for(let i=0;i<3;i++){
  const rise=(3-i)*.35/3
  face.box(0,ground+rise/2-.09,1.38+i*.38,3.23,rise+.18,.42,stone)
 }
 face.box(0,floor-.18,.64,3.25,.36,1.29,stone)
 face.sign(-1.69,floor+1.98,.32,.65,.37,'134',trim,'#3d576a',true)
}

export function pobedy134(art,footprint,base,top,height){
 const storey=(top-base)/12
 const edges=new Set()
 art.level('apart',1450)
 art.identify('проспект Победы 134')
 for(let i=0;i<4;i++){
  // Обходим контур в обратном направлении, чтобы фасады смотрели наружу.
  const [x,z,u,v]=footprint.slice(i*2,i*2+4)
  const w=hypot(x-u,z-v)
  const face=art.place((x+u)/2,base,(z+v)/2,atan2(z-v,x-u))
  edges.add(i)
  face.box(0,-.26,.022,w,.53,.06,stone)
  face.box(0,top-base+.16,.14,w+.29,.33,.32,trim)
  face.box(0,top-base+.34,.13,w+.35,.06,.38,metal)
  for(let j=1;j<12;j++)face.box(0,j*storey,.024,w,.053,.06,'#bfc2bd')
  for(let j=-2;j<=2;j++)face.box(j*w/6,(top-base)/2,.027,.036,top-base,.06,'#c9cac5')
  for(const s of [-1,1]){
   face.box(s*(w/2-.19),(top-base)/2,.047,.38,top-base,.1,trim)
   loggias(face,s*w*.29,storey,s)
  }
  for(let row=0;row<12;row++){
   if(i===1&&row===0)continue
   const h=(row+.56)*storey
   if(i===3){
    windows(face,0,h,.094,w*.24,1.4,4,row)
    continue
   }
   for(const s of [-1,1])windows(face,s*1.67,h,.094,1.85,1.42,2,row+1+s)
  }
  if(i===1){
   entrance(face,height)
   // От ступеней до дворового проезда.
   const [px,,pz]=face.world(0,0,3.7)
   const y=terrainSurface(height,px,pz)-base
   face.box(0,y+.01,3.7,2.55,.12,3.3,'#b2aba2')
   for(const side of [-1,1])face.box(side*1.28,y+.06,3.7,.09,.16,3.3,'#cccbc4')
  }
 }
 const roof=art.place((footprint[0]+footprint[4])/2,top,(footprint[1]+footprint[5])/2,
  atan2(footprint[3]-footprint[1],footprint[2]-footprint[0]))
 roof.box(0,1.03,0,6.44,2.11,5.12,plaster)
 roof.box(0,2.12,0,6.68,.14,5.35,metal)
 for(const x of [-1.45,1.45])roof.box(x,1.48,2.61,1.16,.49,.16,graphite)
 // Светлая надстройка примыкает к центральному объёму с северо-востока.
 roof.box(2.3,1.43,-3.77,3.18,2.91,2.42,trim)
 roof.box(2.3,2.96,-3.77,3.43,.18,2.65,plaster)
 art.identify(null)
 art.level('land')
 return edges
}
