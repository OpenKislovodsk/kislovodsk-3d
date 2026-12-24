// Верх Героев Медиков. Пристройки привязаны к граням домов,
// ограды — к продольному профилю проезда. Размеры приблизительные.
export function medNorth(art,height,r,p,b){
 const {atan2,hypot,ceil,sin,cos}=Math
 const cream='#eee9dd',zinc='#6b706d',green='#24594e',slate='#686053'
 function face(id,j,k){
  const a=b[id][5]
  let y=0
  for(let i=0;i<a.length-2;i+=2)y+=height(a[i],a[i+1])
  return art.place(a[j],y/(a.length/2-1),a[j+1],atan2(a[k+1]-a[j+1],a[k]-a[j]))
 }
 // Вдоль западного фасада дома 54 чередуются открытые и закрытые балконы.
 art.level('land',435)
 const f=face(118,0,6)
 for(let i=0;i<8;i++){
  const x=5.1+i*12.25
  for(let k=1;k<b[118][2];k++){
   const y=k*b[118][1]/b[118][2]+.12,closed=(3*i+k)%5<3
   f.box(x,y,.63,3.36,.19,1.42,'#bdb7aa')
   f.box(x,y+1.07,.08,1.12,2.19,.14,cream)
   f.box(x,y+1.47,.16,.92,1.14,.058,'#475967')
   f.box(x,y+.62,1.28,3.17,1.02,.11,closed?(i%2?'#e4ded2':'#cfbaa0'):'#a89d89')
   f.box(x,y+1.16,1.28,3.25,.081,.15,closed?cream:slate)
   for(const s of [-1,1])f.box(x+s*1.55,y+.62,.65,.087,1.06,1.27,'#c7bda9')
   if(closed){
    f.box(x,y+2.03,1.26,3.16,1.68,.1,'#65808f')
    for(let j=-2;j<=2;j++)f.box(x+j*.776,y+2.03,1.33,.074,1.76,.07,cream)
    f.box(x,y+2.92,.67,3.33,.13,1.42,zinc)
    for(const s of [-1,1])f.box(x+s*1.55,y+2.02,.66,.087,1.72,1.21,'#536773')
   }else{
    for(const s of [-1,1])f.box(x+s*1.55,y+1.16,.67,.08,.081,1.34,slate)
   }
  }
 }
 const front=face(16002,4,2)
 front.box(5,3.24,.08,10.08,6.48,.15,'#d1d0c5')
 for(let j=0;j<24;j++)front.box(5,.25+j*.26,.18,10.06,.025,.046,'#afaea7')
 for(const x of [2.1,7.9])for(const y of [1.56,4.61]){
  front.box(x,y,.21,1.74,1.63,.09,cream)
  front.box(x,y,.27,1.55,1.45,.047,'#52636c')
  front.box(x,y,.31,.076,1.48,.054,cream)
  front.box(x,y-.85,.31,1.87,.08,.38,zinc)
 }
 const road=r[1730][2]
 function edge(z,d){
  let j=2
  while(j<road.length-2&&road[j+1]>z)j+=2
  const dx=road[j]-road[j-2],dz=road[j+1]-road[j-1],a=atan2(dz,dx)
  const x=road[j]+dx*(z-road[j+1])/dz-d*sin(a),v=z+d*cos(a)
  return art.place(x,height(x,v),v,a)
 }
 const steps=edge(-1962,-5.4)
 for(let j=0;j<6;j++)steps.box(0,-.23+j*.086,-j*.39,2.23,.68+j*.14,.405,'#bcb7a9')
 for(const s of [-1,1]){
  for(const i of [0,2,5])steps.cyl(s, .51+.157*i,-i*.39,.068,1.11,green)
  steps.rod(s,1.012,.12,s,1.86,-2.02,.076,green)
  steps.rod(s,.54,.12,s,1.39,-2.02,.048,green)
 }
 // Площадка поворачивает к торцевой двери дома 43.
 steps.box(0,.24,-4.87,2.23,1.3,5.48,'#bcb7a9')
 steps.box(1.95,.24,-6.51,1.7,1.3,2.2,'#bcb7a9')
 for(const s of [-1,1]){
  const end=s<0?-7.59:-5.38
  for(const z of [-3.69,end])steps.cyl(s,1.32,z,.067,1.06,green)
  for(const y of [1.38,1.855])steps.rod(s,y,-2.02,s,y,end,.067,green)
 }
 const door=steps.frame(2.79,.89,-6.51,Math.PI/2-.026)
 door.box(0,1.09,0,1.56,2.18,.14,cream)
 door.box(0,1.065,.084,1.37,2.13,.062,green)
 door.box(0,1.43,.127,1.15,1.03,.036,'#465966')
 door.box(.49,.79,.166,.046,.48,.065,cream)
 door.box(0,2.36,.63,2.16,.12,1.46,zinc)
 for(const s of [-1,1])door.rod(s,1.8,0,s,2.33,1.04,.064,green)
 // Ворота и цоколи следуют уклону, с просветами у въездов.
 art.level('land',380)
 function run(z0,z1,d,kind){
  const a=edge(z0,d).world(0,0,0),b=edge(z1,d).world(0,0,0)
  const n=ceil(hypot(a[0]-b[0],a[2]-b[2])/2.45),w=hypot(a[0]-b[0],a[2]-b[2])/n
  for(let j=0;j<n;j++){
   const t=(j+.5)/n,o=edge(z0+(z1-z0)*t,d)
   if(kind==='low'||kind==='bank'){
    const h=kind==='low'?.69:1.25
    o.box(0,h/2-.34,0,w+.024,h+.68,.31,j%3?'#9a9183':'#92897b')
    o.box(0,h,0,w+.025,.113,.34,'#b2ab9c')
   }else if(kind==='brick'){
    o.box(0,.65,0,w+.04,2.48,.26,'#dbc5a1')
    o.box(0,1.89,0,w,.096,.3,'#92644e')
    o.box(-w/2,.85,0,.38,2.59,.4,'#e3cda6')
    for(const h of [.52,1.63,1.87])o.box(-w/2,h,0,.39,.105,.413,'#9f5946')
    o.box(-w/2,2.16,0,.49,.124,.5,'#765147')
   }else{
    const gate=kind==='gate',color=gate?'#693e2c':'#347668'
    if(!gate){
     o.box(0,.03,0,w+.028,.98,.35,'#948770')
     for(let u=0;u<3;u++)o.box((u-1)*w/3,.25,-.18,w/3-.015,.29,.066,u===j%3?'#746653':'#ab9d83')
    }
    o.box(0,gate?.89:1.22,0,w,gate?1.94:1.53,.11,color)
    for(let i=-4;i<=4;i++)o.box(i*w/9,gate?.89:1.22,gate?.064:-.064,.043,gate?1.94:1.53,.05,gate?'#83533c':'#478679')
    o.box(-w/2,.76,0,.124,2.64,.13,gate?slate:green)
   }
  }
 }
 run(-1978,-1989,-6.4,'bank')
 run(-2011,-2020,-6.4,'bank')
 run(-2020,-2024,-6.4,'gate')
 run(-2024,-2035,-6.4,'bank')
 run(-2069,-2074,-6,'gate')
 run(-2074,-2087,-6,'bank')
 run(-2118,-2135,5.85,'sheet')
 run(-2138,-2157,5.85,'sheet')
 run(-2162,-2171,5.85,'brick')
 run(-2171,-2175,5.85,'gate')
 run(-2175,-2198,5.85,'brick')
 run(-2169,-2183,-5.4,'bank')
 run(-2195,-2206,-5.4,'bank')
 run(-2227,-2242,4.46,'low')
}
