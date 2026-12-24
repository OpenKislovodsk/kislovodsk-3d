// Средняя часть Крупской. Цвета и размеры оград оценены по панорамам.
export function krupMid(art,height,r,p,b){
 const a=r[595][2],iron='#393738',red='#9f4033',chalk='#e5dfce',sand='#caab76',peach='#e5ac89'
 // X задаёт границы участков между существующими домами. Юг справа.
 function point(x,s){
  let i=0
  while(a[i+2]<x)i+=2
  const m=(a[i+3]-a[i+1])/(a[i+2]-a[i])
  return a[i+1]+m*(x-a[i])+s*6.25*Math.hypot(1,m)
 }
 function run(x,u,s,col,h,kind='',cap=col){
  const gate=['gate','forge','porch'].includes(kind),metal=gate||kind==='sheet'
  const count=gate?1:Math.ceil((u-x)/2.3)
  for(let j=0;j<count;j++){
   const l=x+(u-x)*j/count,q=x+(u-x)*(j+1)/count,z=point(l,s),v=point(q,s)
   const w=Math.hypot(q-l,v-z),cx=(l+q)/2,cz=(v+z)/2
   const f=art.place(cx,height(cx,cz),cz,Math.atan2(v-z,q-l))
   const d=metal?.12:.38
   f.box(0,h/2-.28,0,w+.03,h+.56,d,col)
   f.box(0,h,0,w+.06,.1,d+.14,cap)
   if(metal){
    const n=Math.ceil(w/.23)
    for(let k=1;k<n;k++)f.box(w*(k/n-.5),h/2,-s*.07,.035,h,.04,col)
    f.box(-w/2,h/2-.2,0,.13,h+.52,.19,iron)
   }
   if(kind==='stone'||kind==='block'){
    const step=kind==='stone'?.2:.38
    for(let k=1;k*step<h;k++){
     f.box(0,h-k*step,-s*.194,w,.023,.02,kind==='stone'?'#97805f':'#b4ac9e')
     f.box((k%2?-.21:.21)*w,h-(k-.5)*step,-s*.194,.021,step,.02,'#ad9b83')
    }
   }
   if(gate){
    f.box(w/2,h/2-.2,0,.15,h+.52,.19,iron)
    f.box(0,h/2,-s*.1,.046,h,.045,iron)
    for(const t of [-1,1])f.box(t*.13,1,-s*.13,.045,.28,.06,iron)
   }
   if(kind==='porch'||kind==='sheet'){
    f.box(0,h+.11,-s*.19,w+.09,.13,.96,cap)
    f.box(0,h+.04,-s*.65,w+.09,.12,.065,cap)
   }
   if(kind==='forge'){
    for(let k=-5;k<=5;k++){
     const m=k*w/12
     f.rod(m,h,0,m,h+.46,0,.045,iron)
     for(const t of [-1,1])f.rod(m,h+.38,0,m+t*w/24,h+.1,0,.037,iron)
    }
    f.box(0,h+.36,0,w,.043,.06,iron)
   }
   if(kind==='gas'||kind==='forge'){
    const y=height(cx,cz)
    f.rod(-w/2,3.12+height(l,z)-y,-.32,w/2,3.12+height(q,v)-y,-.32,.093,'#d9a538')
    if(j%3===0)f.box(-w/2,1.36,-.32,.075,3.6,.075,iron)
   }
  }
 }
 run(-1431,-1416,-1,peach,1.94,'',red)
 run(-1416,-1412,-1,red,2.26,'gate')
 run(-1412,-1402,-1,peach,1.94,'',red)
 run(-1424,-1416,1,'#46403f',1.88,'sheet',iron)
 run(-1407,-1382,1,'#494342',1.84,'sheet',iron)
 run(-1386,-1375,-1,'#b7a58a',.84,'stone')
 run(-1356,-1349,-1,'#b7a58a',.9,'stone')
 run(-1371,-1356,1,'#784f3d',1.96,'sheet','#d8bf99')
 run(-1331,-1306,-1,chalk,1.53,'block')
 run(-1306,-1302,-1,'#6c7144',2.05,'gate')
 run(-1302,-1283,-1,chalk,1.58,'block')
 run(-1334,-1303,1,'#bbb091',1.69,'gas')
 run(-1303,-1299,1,'#355f48',1.73,'forge',iron)
 run(-1299,-1270,1,'#c0ae90',1.64,'gas')
 run(-1283,-1246,-1,sand,1.48,'stone')
 run(-1246,-1242,-1,red,2.29,'gate')
 run(-1242,-1215,-1,sand,1.78,'stone')
 run(-1216,-1202,1,chalk,1.87,'block')
 run(-1202,-1198,1,'#782c34',2.21,'porch','#662d32')
 run(-1198,-1194,1,chalk,1.87,'block')
 // Крупской 23, северная грань.
 const [,h,,,,poly]=b[7121],x=(poly[0]+poly[6])/2,z=poly[1],w=poly[0]-poly[6]
 let y=0
 for(let i=0;i<8;i+=2)y+=height(poly[i],poly[i+1])/4
 const f=art.place(x,y,z)
 f.box(0,h/2-.45,-.06,w,h+.9,.14,peach)
 f.box(0,h-.1,-.17,w+.26,.18,.4,'#92543d')
 for(const u of [-1.7,1.7]){
  f.box(u,1.9,-.17,1.51,1.68,.12,chalk)
  f.box(u,1.9,-.25,1.28,1.45,.07,'#465866')
  f.box(u,1.9,-.3,.07,1.48,.06,chalk)
  f.box(u,1.05,-.24,1.68,.1,.35,chalk)
 }
}
