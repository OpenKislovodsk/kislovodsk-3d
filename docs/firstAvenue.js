// Local survey of Oktyabrskaya square and Pervomaysky, December 2026.
// Keep the asphalt and furniture separate from the routed centrelines.
const {PI,hypot,atan2,ceil,sin,cos}=Math
const white='#faf6e7',steel='#777b79',glass='#354955',sand='#dbc6a1'
const bays=[
 [-320,-762,-322.6,-744,7,1.42],
 [-323.7,-706,-321,-681,9,1.69],
 [-318,-641,-314.6,-618,9,1.71],
 [-372,-603,-379,-585,3,-.36],
 [-397,-531,-400,-511,4,-.15],
 [-404,-495,-411,-433,21,-1.72]
]
export function firstBays(){
 const cars=[]
 for(const [x,z,u,v,n,a] of bays)for(let i=0;i<n;i++){
  const t=i/(n-1)
  cars.push([x+(u-x)*t,z+(v-z)*t,a,0])
 }
 return cars
}
export function paintFirst(c,real){
 const road=real?'#606267':'#878b90'
 c.save()
 function path(coords){
  c.beginPath()
  for(let i=0;i<coords.length;i+=2)c.lineTo(coords[i],coords[i+1])
 }
 function line(coords,w,col=white,dashes=[]){
  path(coords);c.lineWidth=w;c.strokeStyle=col;c.setLineDash(dashes);c.stroke()
 }
 function slab(coords,col=road){
  path(coords);c.closePath();c.fillStyle=col;c.fill()
 }
 function hatch(coords,dir){
  c.save();slab(coords);c.clip()
  const x=coords[0],z=coords[1]
  for(let i=-48;i<=48;i+=2.5)line([x+i-24,z-dir*24,x+i+24,z+dir*24],.44)
  c.restore();line([...coords,coords[0],coords[1]],.16)
 }
 slab([-330,-707,-322,-706,-320,-679,-332,-678])
 slab([-327,-644,-317,-643,-312,-615,-323,-610])
 slab([-327,-763,-320,-762,-322,-742,-329,-742])
 slab([-360,-664,-351,-659,-367,-620,-378,-623],'#c9bca9')
 slab([-320,-673,-312,-670,-310,-642,-318,-642],'#c9bca9')
 for(const [x,z,u,v,n,a] of bays){
  const side=sin(a)>0?1:-1
  line([x+side*2,z,u+side*2,v],6.7,'#c7bca8')
  line([x-side,z,u-side,v],6.4,road)
 }
 // Rumble strips and diverging lanes north of the Kuibysheva turn.
 for(let i=0;i<5;i++)line([-338.3,-749+i*.46,-332,-748+i*.46],.13)
 line([-335.3,-746,-336.9,-734],.16)
 for(const x of [-338,-335]){
  line([x,-742,x-.48,-737],.22)
  slab([x-1.16,-738.5,x-.5,-736.5,x+.35,-738.4],white)
  const s=x===-338?-1:1
  line([x-.3,-740.3,x+s,-739.6],.25)
 }
 slab([-344,-705,-332,-705,-324,-650,-320,-626,-349,-635,-349,-672])
 line([-340,-704,-339.5,-675,-346,-650,-352,-634],.16,white,[3,5])
 line([-331,-704,-328,-676,-324,-648,-321,-628],.16,white,[3,5])
 hatch([-338.9,-673,-338,-664,-334.6,-660],1)
 hatch([-341,-641,-335,-658,-332,-639],-1)
 line([-329,-638,-316,-620],.15,white,[1,2])
 hatch([-364,-590,-361,-600,-355,-595],1)
 hatch([-330,-597,-323,-604,-318,-595],-1)
 line([-355,-630,-354,-606,-338,-592,-321,-587],.16,white,[1,2])
 line([-370,-579,-363,-588,-352,-593,-337,-602],.17,white,[1.4,2.2])
 // The west lane becomes a parking strip by the shops.
 line([-384,-560,-390,-541,-393,-519,-396,-493,-403,-441,-405,-424],8.36,road)
 line([-382,-560,-388,-541,-391,-519,-394,-493,-401,-441,-403.6,-424],.16)
 line([-385.5,-560,-391.5,-541,-394.5,-519,-397.5,-493,-404.5,-441,-407,-424],.14,white,[3,5])
 const stop=[]
 for(let i=0;i<=14;i++)stop.push(-395-.25*i+(i%2)*2,-466+i*1.46)
 line(stop,.18,'#e4b341')
 c.restore()
}
function fence(at,x,z,u,v,flowers){
 const a=atan2(v-z,u-x),len=hypot(u-x,v-z),n=ceil(len/2.15),w=len/n
 for(let j=0;j<n;j++){
  const p=at(x+(u-x)*j/n,z+(v-z)*j/n,a)
  p.cyl(0,.48,0,.09,1.14,steel)
  for(const y of [.17,.94]){
   p.box(w/2,y,0,w+.03,.064,.066,steel)
   p.rod(0,y,0,w,1.11-y,0,.044,steel)
  }
  if(flowers&&j%2===0){
   p.box(w/2,.98,0,1.54,.27,.38,'#27493b')
   for(let k=0;k<7;k++)p.part('hedge',w/2-.6+k*.2,1.16,.03,.26,.23,.31,j%6?'#f1be34':flowers)
  }
 }
}
function southShops(art,height){
 const at=(x,z,a=-1.42)=>art.place(x,height(x,z),z,a)
 // Storefront centres lie on the eastern edges of the mapped footprints.
 function shop(x,z,w,d,h,col,label,banner,rows=2){
  art.identify(label)
  const p=at(x,z)
  p.box(0,h/2-1,-d/2,w,h+2,d,col)
  const count=Math.round(w/3)
  for(let i=0;i<count;i++){
   const u=w*((i+.5)/count-.5)
   for(let j=0;j<rows;j++){
    const y=j?4.75+(j-1)*3.23:1.63
    p.box(u,y,.09,w/count-.35,j?2.45:2.96,.18,glass)
    p.box(u,y,.22,.078,2.67,.1,steel)
    p.box(u,y+.76,.22,w/count-.3,.08,.1,steel)
   }
  }
  p.box(0,3.29,.3,w,.52,.74,banner)
  p.sign(0,3.36,.72,Math.min(10,w*.82),.92,label,white,banner)
  p.box(0,h,-d/2,w+.56,.38,d+.52,'#a29a89')
  return p
 }
 shop(-402,-540,6,5,4,sand,'MOOD','#58362b',1)
 shop(-404,-519,31,14,10.3,'#d5c2a6','СУМКИ ЦЕНТР','#674d42',3)
 shop(-410,-488,15,8,4.29,sand,'ЕвроОБУВЬ','#984334',1)
 const o=shop(-413,-462,27,11,7,'#e4d3af','PROVENCE','#634333')
 o.part('mansard',0,8.18,-5.5,28,3,12,'#643939')
 for(let j=-2;j<=2;j++){
  const p=o.frame(j*5,7.3,-.7)
  p.box(0,.32,0,3,1.6,1.4,glass)
  for(let k=0;k<12;k++){
   const a=k*PI/12,b=(k+1)*PI/12
   p.rod(1.55*cos(a),.66+1.55*sin(a),.75,1.55*cos(b),.66+1.55*sin(b),.75,.26,white)
  }
 }
 const cafe=shop(-418,-436,18,12,7.66,'#673a26','РЕСТОРАН КОМБИНАТ','#60362b')
 for(let i=-2;i<=2;i++){
  cafe.box(i*4.3,3.6,.68,.64,8.1,.74,'#663a28')
  for(let j=0;j<9;j++)cafe.part('hedge',i*4.3,j+.21,1,.83,1.46,.84,j%2?'#465d28':'#556d36')
  cafe.part('orb',i*4.3,1.27,1.72,1.68,1.96,1.53,'#467038')
 }
 const wine=at(-403,-370,1.69)
 art.identify('Первомайский проспект, 10А')
 wine.box(0,3.7,-4.5,24,10.6,8.6,glass)
 for(let i=-6;i<=6;i++){
  const a=i*.094,p=wine.frame(21*sin(a),0,21*cos(a)-20.6,-a)
  p.box(0,4.4,0,2.06,8.9,.22,glass)
  p.box(.95,4.4,.14,.12,9,.22,'#513a29')
  for(const y of [3.44+i*.24,8.83])p.box(0,y,0,2.13,.41,.69,white)
 }
 wine.sign(0,2.84,.67,10,.83,'RADOST  WINE & KITCHEN',white,glass)
 art.identify(null)
}
export function firstAvenue(art,height){
 art.level('public',760)
 southShops(art,height)
 const at=(x,z,a=0)=>art.place(x,height(x,z),z,a)
 for(const row of [
  [-341,-749,-343.4,-731],[-355,-703,-351,-682],
  [-353,-662,-369,-622,white],[-369,-622,-370,-619,white],
  [-367,-571,-378,-544,white],[-378,-544,-382,-518,white],
  [-415.2,-410,-419,-382,'#ab81c7'],[-419,-382,-425,-341,'#ab81c7'],
  [-403,-408,-412.6,-342],[-320,-705,-316,-673],[-309,-637,-306,-609,'#f7d859']
 ])fence(at,...row)
 for(let j=0;j<12;j++){
  const p=at(-325.5+j*.11,-724+j*1.35)
  p.part('hedge',0,.39,0,1.8,.97,1.68,'#638638')
  p.part('orb',0,1.16,0,1.62,1.91,1.61,'#713641')
 }
 for(const [x,z,a] of [[-317,-691,0],[-313,-627,0],[-395,-439,PI],[-409,-490,PI]]){
  const p=at(x,z,a)
  p.cyl(0,1.35,0,.066,2.76,steel)
  const speed=z===-691
  p.sign(0,2.52,.08,.71,.75,speed?'40':'P',speed?'#252626':white,speed?white:'#265a95')
 }
 for(const [x,z,a] of [[-343,-727,-.14],[-411,-418,-.14]]){
  const p=at(x,z,a)
  p.cyl(0,3,0,.15,6.2,steel)
  p.rod(0,5.99,0,7,6.33,0,.13,steel)
  p.rod(0,5.13,0,2.3,6.1,0,.081,steel)
  p.box(6.6,6.32,0,1.25,1.25,.18,'#cfdf43')
  for(const s of [-1,1])p.frame(6.6,6.32,0,s<0?PI:0).sign(0,0,.11,1,1,'▲',white,'#20568b')
 }
 for(const [x,z] of [[-313,-706],[-310,-641],[-303,-627],[-302,-615],[-380,-515],[-378,-503],[-384,-485],[-386,-474],[-386,-432],[-407,-319],[-432,-324],[-435,-314]]){
  const p=at(x,z)
  p.cyl(0,3,0,.47,6.7,'#66503b')
  for(let j=0;j<5;j++)p.part('hedge',2.1*cos(j*1.9),6.2+j*.87,2.1*sin(j*1.9),6.2,7,6.6,j%2?'#436833':'#557a38')
 }
 for(let j=0;j<25;j++)at(-388-j*.14,-462+j*1.61).part('spire',0,1,0,2.28,3.46,2.18,'#355735')
 for(let j=0;j<7;j++)at(-395-j*.26,-458+j*2).cyl(0,.39,0,.11,.82,'#a6342c')
 const stop=at(-391,-460,1.72)
 stop.box(0,2.85,0,8.2,.26,2.6,'#443e35')
 stop.box(0,1.39,-1,8,2.82,.09,'#90a3a2')
 for(const x of [-3.9,0,3.9])stop.box(x,1.37,-.92,.14,3,.14,steel)
 stop.box(0,.56,-.5,7,.22,.57,'#795340')
 stop.sign(0,2.67,1.32,3,.57,'ЦЕНТР',white,'#2a5783')
}
