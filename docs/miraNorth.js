// North approach from the Colonnade. Relief, foliage and ornament are estimates.
const {sin,cos,PI,atan2,hypot}=Math
const iron='#303236',stone='#c4a373',ivory='#faefd9',wood='#64402f',pane='#425668'
function arch(p,x,y,z,r,c,w){
 for(let j=0;j<12;j++){
  const point=a=>[x+r*cos(a*PI/12),y+r*sin(a*PI/12),z]
  p.rod(...point(j),...point(j+1),w,c)
 }
}
function frontage(p,cafe){
 const n=cafe?6:8,w=n*3.1,h=cafe?9.66:6.72
 p.box(0,h/2-.75,0,w,h+1.5,1.9,cafe?'#e6ad86':'#f3dbb7')
 p.box(0,-.26,.99,w,1.4,.19,'#8c6750')
 p.box(0,h,1.31,w+.32,.24,2.95,ivory)
 for(let j=0;j<n;j++){
  const x=3.1*(j-(n-1)/2)
  p.box(x,1.61,1,1.98,2.63,.18,wood)
  p.box(x,1.64,1.11,1.77,2.37,.09,pane,0,0,1)
  p.box(x,1.64,1.19,.085,2.45,.088,wood)
  if(cafe){
   arch(p,x,2.09,1.21,.93,wood,.115)
   p.box(x,2.1,1.21,1.85,.085,.1,wood)
  }
  for(let f=1;f<=(cafe?2:1);f++){
   const y=f*3.17+.17
   p.box(x,y+1.41,1.1,2.8,2.76,.2,cafe?wood:ivory)
   p.box(x,y+1.4,1.21,2.55,2.56,.08,pane,0,0,1)
   p.box(x,y+1.4,1.27,.094,2.56,.085,cafe?wood:ivory)
   p.box(x,y+2,1.27,2.55,.083,.09,cafe?wood:ivory)
   const c=cafe?ivory:iron
   p.box(x,y,1.8,3.11,.17,1.79,ivory)
   p.box(x,y+.99,2.57,3.11,cafe?.13:.06,.16,c)
   for(let k=-4;k<=4;k++){
    const u=x+k*.343
    p.cyl(u,y+.51,2.57,cafe?.095:.046,.95,c)
    if(cafe)p.part('cup',u,y+.61,2.57,.17,.48,.17,c)
   }
  }
  if(!cafe)p.cyl(x-1.46,3.08,2.58,.24,7.06,ivory)
 }
 if(cafe){
  p.box(4.65,3.02,2.08,3,.22,2.5,wood)
  p.sign(0,6.36,2.76,9,.73,'Сыто-Пьяно café',ivory,wood)
  p.sign(4.65,3.04,3.35,3,.42,'СЕКРЕТЫ КАВКАЗА',wood,ivory)
 }else{
  p.cyl(w/2,3.08,2.58,.24,7.06,ivory)
  p.sign(0,3.23,2.77,5.7,.55,'КОЛОННАДА',ivory,wood)
 }
}
export function miraNorth(art,height,roads){
 // Attach façades to the road-facing edges of city.b 2283 and 3532.
 art.level('public',880)
 for(const [x,z,cafe] of [[-346,222,true],[-364.5,239,false]]){
  art.identify(cafe?'Сыто-Пьяно':'Гостиница «Колоннада»')
  frontage(art.place(x,height(x,z),z,-PI/4),cafe)
 }
 art.identify(null)
 const line=roads[117][2]
 function edge(z,d){
  let j=0
  while(j+3<line.length-2&&line[j+3]<z)j+=2
  const slope=(line[j+2]-line[j])/(line[j+3]-line[j+1])
  const x=line[j]+slope*(z-line[j+1])+hypot(1,slope)*d
  return [x,height(x,z),z]
 }
 function strip(start,end,d,width,fn){
  const stops=[start]
  for(let j=3;j<line.length;j+=2)if(line[j]>start+1&&line[j]<end-1)stops.push(line[j])
  stops.push(end)
  let index=0
  for(let j=1;j<stops.length;j++){
   const [x,y,z]=edge(stops[j-1],d),[u,v,w]=edge(stops[j],d)
   const a=atan2(w-z,u-x),l=hypot(w-z,u-x),n=Math.max(1,Math.round(l/width))
   for(let k=0;k<n;k++){
    const t=(k+.5)/n
    fn(art.place(x+(u-x)*t,y+(v-y)*t,z+(w-z)*t,a),l/n,index++,(v-y)/n)
   }
  }
 }
 art.level('land',490)
 strip(153,185,4.09,2.4,(p,l,i,dy)=>{
  const s=l/2
  p.cyl(-s,.33-dy/2,0,.105,.82,iron)
  p.cyl(-s,.08-dy/2,0,.23,.18,iron)
  p.part('orb',-s,.76-dy/2,0,.17,.17,.17,iron)
  p.rod(-s,.66-dy/2,0,0,.37,0,.042,iron)
  p.rod(0,.37,0,s,.66+dy/2,0,.042,iron)
  p.cyl(s,.33+dy/2,0,.084,.8,iron)
 })
 art.level('land',750)
 strip(199,255,8.65,4.3,(p,l,i,dy)=>{
  const s=l/2
  p.box(0,-.05,0,l+.12,1.03,.43,stone)
  p.box(-s,1.26,0,.49,3.53,.49,'#ebddc6')
  p.box(-s,3.02,0,.58,.15,.58,ivory)
  for(const y of [.66,1.12,2.35])p.rod(-s,y-dy/2,0,s,y+dy/2,0,.064,iron)
  let prev
  for(let k=-7;k<=7;k++){
   const x=k*l/16,h=2.42+.36*cos(k*PI/15)+dy*k/16
   p.box(x,(h+.41)/2,0,.047,h-.41,.047,iron)
   if(k>-7)p.rod(x-l/16,prev,0,x,h,0,.058,iron)
   prev=h
  }
  for(const b of [-1,1]){
   p.rod(0,1.33,0,b*.72,1.78,0,.061,iron)
   p.rod(0,2.23,0,b*.72,1.78,0,.061,iron)
  }
  art.level('lamps',600)
  p.part('orb',-s,3.24,0,.33,.33,.33,ivory,0,0,1)
  art.level('land',750)
 })
 for(const [start,end,d,h] of [[255,320,11.4,4.1],[257,260,-10.7,2.1],[281,296,-10.7,2.1]]){
  strip(start,end,d,7.2,(p,l,i)=>{
   p.box(0,h/2-.6,0,l+.22,h+1.2,.65,stone)
   p.box(0,.12,0,l+.23,.64,.79,'#998464')
   p.box(0,h,0,l+.2,.21,.83,'#a0886b')
   if(d>0&&l>4)arch(p,0,.44,.37,Math.min(l*.43,3.08),'#987754',.19)
   art.level('trees',720)
   for(const b of [-1,0,1])p.part('hedge',b*l*.31,h+.25,-Math.sign(d)*.32,l*.51,1.45,1.6,(i+b)%2?'#507335':'#71874b')
   art.level('land',750)
  })
 }
 art.level('trees',920)
 for(let z=201;z<256;z+=6){
  const p=art.place(...edge(z,12.6+sin(z))),h=10+2.3*sin(z*2)
  p.cyl(0,h*.35,0,.42,h*.8,wood)
  for(let j=0;j<6;j++){
   const w=5.2-j*.63
   p.part('spire',0,h*(.34+.112*j),0,w,h*.39,w,j%2?'#254e3c':'#335e47')
  }
 }
 art.level('land')
}
