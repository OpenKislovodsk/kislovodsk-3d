// Northern Kirova. Distances are estimates along the road and its two sidewalks.
export function kirovNorth(art,height,r,p,b){
 const a=r[25][2],{PI,hypot,atan2,ceil}=Math
 const ivory='#f8f1dc',metal='#494a48',red='#c4392b',wood='#906346',green='#285c48'
 function point(n,d){
  let i=0
  while(i<a.length-4&&-a[i+3]<n)i+=2
  const k=(a[i+2]-a[i])/(a[i+1]-a[i+3])
  return [a[i]+(n+a[i+1])*k+d*hypot(1,k),-n,atan2(-1,k)]
 }
 function at(n,d,turn=0){
  const [x,z,t]=point(n,d)
  return art.place(x,height(x,z),z,t+turn)
 }
 function wall(start,end,d,style){
  const [x,z]=point(start,d),[X,Z]=point(end,d)
  const length=hypot(X-x,Z-z),count=ceil(length/2.35),w=length/count
  for(let i=0;i<count;i++){
   const u=x+(X-x)*(i+.5)/count,v=z+(Z-z)*(i+.5)/count
   const f=art.place(u,height(u,v),v,atan2(Z-z,X-x))
   if(style==='rail'){
    for(const y of [.24,.98])f.box(0,y,0,w+.02,.063,.054,'#aeafad')
    f.box(-w/2,.44,0,.085,1.19,.085,'#a4a7a6')
    for(const s of [-1,1])f.rod(-s*w/2,.24,0,s*w/2,.98,0,.042,'#969b9d')
   }else if(style==='wood'){
    f.box(0,.68,0,w+.02,2.23,.115,wood)
    f.box(-w/2,.81,0,.135,2.18,.17,'#564236')
    for(let k=-4;k<=4;k++)f.box(k*w/9,.76,.073,w/9-.021,2.08,.056,k%2?'#96694b':'#885a40')
   }else{
    const tint=style==='green'?green:metal
    f.box(0,.02,0,w+.02,1.05,.34,'#98826b')
    f.box(0,.58,0,w+.03,.1,.39,'#bda88c')
    f.box(-w/2,.92,0,.12,2.25,.12,tint)
    for(const y of [.77,1.84])f.box(0,y,0,w+.02,.06,.061,tint)
    for(let k=-5;k<=5;k++)f.box(k*w/11,1.29,0,.033,1.36,.03,tint)
   }
  }
 }
 art.level('land',470)
 wall(761,779,17.9,'green')
 wall(798,830,16.6,'iron')
 wall(844,859,17.2,'iron')
 wall(975,986,-10.1,'wood')
 wall(990,1002,-10.1,'wood')
 wall(1065,1091,-8,'wood')
 wall(1091,1114,-8,'wood')
 wall(1128,1140,-4.3,'rail')
 // Pharmacy and awning on the existing shop facades.
 function front(id,i,j){
  const t=b[id][5],x=(t[i]+t[j])/2,z=(t[i+1]+t[j+1])/2
  return art.place(x,height(x,z),z,atan2(t[j+1]-t[i+1],t[j]-t[i]))
 }
 const rx=front(3730,0,6)
 rx.box(0,3.03,.24,8.84,.87,.59,'#d8c09d')
 rx.box(0,2.55,.65,8.94,.14,1.35,'#805b48')
 for(let i=-2;i<=2;i++)rx.box(i*1.68,1.34,.1,1.56,2.18,.16,'#405057')
 for(const s of [-1,1])rx.box(2.8,3.14,.6,s>0?.3:1.15,s>0?1.15:.3,.14,red,0,0,1)
 const shop=front(2799,2,0)
 for(let i=-4;i<=4;i++){
  shop.box(i*1.94,1.36,.15,1.81,2.39,.2,'#465762')
  shop.box(i*1.94,3,.96,1.95,.11,2.03,i%2?'#d56b2b':'#ec9245',0,0,0,.25)
  shop.box(i*1.94,2.64,1.91,1.95,.27,.09,'#bb5420')
 }
 const stall=at(752,12.6,PI)
 for(const side of [-1,1])for(const v of [-1,1])stall.cyl(side*1.91,1.08,v*.9,.076,2.86,metal)
 for(let i=-4;i<=4;i++){
  const c=i%2?'#dbad52':ivory
  stall.box(i*.5,2.54,0,.505,.092,2.54,c,0,0,0,.13)
  stall.box(i*.5,2.24,1.23,.505,.27,.08,c)
 }
 stall.box(0,.31,.54,3.83,1.08,.72,wood)
 for(let j=0;j<5;j++){
  const x=(j-2)*.73
  stall.box(x,.92,.54,.7,.18,.64,'#c79454')
  for(let k=-1;k<=1;k++)for(const s of [-1,1])
   stall.part('stone',x+.2*k,1.05,.54+s*.14,.2,.2,.2,['#ba412a','#e79628','#8da441','#f3c14e','#ad4232'][j])
 }
 // Suspended festival panel, clear of the traffic lanes.
 const banner=at(813,0,PI/2)
 for(const s of [-1,1])banner.cyl(s*9.2,3.21,0,.17,8.26,'#746555')
 banner.box(0,6.32,0,18.61,1.95,.15,ivory)
 for(const s of [-1,1]){
  banner.box(0,6.43,s*.09,6.9,1.63,.045,red)
  for(let j=0;j<4;j++)banner.box(5+j*.8,6.32,s*.09,.49,.49,.043,red,0,PI/4)
  for(let j=0;j<3;j++)banner.box(-5.93,5.97+j*.29,s*.09,4.1,.24,.04,[red,'#417ba8','#e5cc86'][j])
  banner.part('orb',0,6.44,s*.13,1.19,1.19,.09,'#f5c460')
 }
 function stop(n,d){
  const f=at(n,d,PI/2)
  f.cyl(0,1.32,0,.076,3.22,metal)
  f.box(0,2.57,0,.68,.97,.07,'#23578a')
  for(const s of [-1,1]){
   f.box(0,2.66,s*.05,.56,.65,.031,ivory)
   f.box(0,2.61,s*.074,.47,.23,.027,metal)
   for(let i=-1;i<=1;i++)f.box(i*.145,2.65,s*.095,.114,.092,.02,ivory)
   for(const x of [-.15,.15])f.part('orb',x,2.48,s*.082,.1,.1,.039,metal)
  }
 }
 stop(807,-8.7)
 const bin=at(805.8,-8.7)
 bin.cyl(0,.31,0,.49,.79,green)
 bin.cyl(0,.71,0,.41,.025,'#262724')
 stop(1110,6.84)
 const shelter=at(1106,7.4,PI)
 for(const side of [-1,1])shelter.box(side*1.82,1.06,-.68,.09,2.94,.12,red)
 shelter.box(0,2.53,0,4.02,.16,1.97,red)
 shelter.box(0,2.37,.93,4.04,.22,.085,'#a83227')
 shelter.box(0,1.38,-.7,3.64,1.94,.082,'#5a7177')
 for(const s of [-1,1])shelter.box(s*1.22,.11,-.34,.11,.67,.44,metal)
 shelter.box(0,.49,-.34,3.37,.12,.51,wood)
 art.level('land')
}
