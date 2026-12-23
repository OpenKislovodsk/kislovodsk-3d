// Approximate facades facing Kirova, based on 2025 street views.
// The front edge, rather than the uphill rear wall, sets the entrance level.
const pale='#f3e8d5',cream='#debf8c',bronze='#543832',glass='#40515a',iron='#393c3a',tile='#93483c'
const {PI,sin,cos}=Math
function arch(p,x,y,z,r,metal=bronze,trim=pale){
 for(let j=-6;j<=6;j++){
  const u=j*r/6.5,v=Math.sqrt(r*r-u*u)
  p.box(x+u,y+v/2,z,r/6.4,v,.082,metal)
 }
 for(let j=0;j<16;j++){
  const a=PI*j/16,b=a+PI/16
  p.rod(x+r*cos(a),y+r*sin(a),z+.06,x+r*cos(b),y+r*sin(b),z+.06,.17,trim)
 }
}
function sash(p,x,y,z,w,h,rounded=false){
 p.box(x,y,z,w+.28,h+.25,.18,pale)
 p.box(x,y,z+.115,w,h,.085,glass,0,0,1)
 p.box(x,y,z+.18,.064,h,.062,bronze)
 p.box(x,y+h*.23,z+.17,w,.077,.065,bronze)
 p.box(x,y-h*.5-.12,z+.086,w+.49,.13,.41,pale)
 if(rounded)arch(p,x,y+h*.5,z+.131,w*.5)
}
function hotel(art,h){
 art.level('public',1250)
 art.identify('Чинара · улица Кирова 1')
 const p=art.place(-210,h(-210,-616)+.21,-616,-.565)
 p.box(0,3.18,-7.2,35.1,10.5,14.4,cream)
 p.box(0,-.68,-7.2,35.2,2.04,14.49,'#907862')
 p.box(-11.65,3,-16.74,11.73,10.57,4.71,cream)
 p.box(-11.65,8.43,-16.76,12,.32,5.28,tile)
 for(const y of [3.63,7.48,8.38])p.box(0,y,-7.2,35.52,.21,14.89,pale)
 for(const s of [-1,1]){
  p.box(0,10.42,-7.2+s*3.82,35.92,.28,8.73,tile,0,0,0,s*.49)
  const g=p.frame(s*17.56,0,-7.2,-s*PI/2)
  for(let j=0;j<15;j++)g.box(0,8.55+j*.252,0,14.82-j*.976,.269,.19,cream)
  for(const x of [-4.9,0,4.9])for(const y of [2.07,5.39])sash(g,x,y,.055,1.64,2.12)
 }
 p.box(0,12.5,-7.2,36,.31,.38,bronze)
 for(let j=-4;j<=4;j++){
  const x=j*3.81,portal=Math.abs(j)===3
  sash(p,x,1.85,.077,2.52,2.56)
  sash(p,x,2.04,-14.53,1.91,2.18)
  if(portal){
   p.box(x,7.5,.33,3.77,7.83,.94,pale)
   arch(p,x,11.36,.51,1.86,pale,pale)
   sash(p,x,7.52,.86,1.84,6.25,true)
   for(const s of [-1,1])p.box(x+s*1.52,7.54,.92,.39,8.25,.29,'#fff9ea')
   p.box(x,7.67,1.08,2.1,.15,.31,bronze)
  }else{
   sash(p,x,5.32,.08,2.17,1.8,true)
   p.box(x,8.94,-1.43,3.15,2.83,3.36,cream)
   arch(p,x,10.19,.27,1.52,cream,tile)
   sash(p,x,9.26,.32,1.94,2.01,true)
   p.box(x,8.22,.73,2.61,.152,.91,pale)
   p.box(x,8.97,1.07,2.62,.126,.163,pale)
   for(let n=-5;n<=5;n++)p.cyl(x+.231*n,8.58,1.07,.113,.72,pale)
  }
  const rear=p.frame(x,0,-14.44,PI)
  sash(rear,0,5.58,.03,1.86,2.31)
 }
 p.sign(-2.1,3.58,.49,8.73,.67,'ГЛАЗНАЯ КЛИНИКА',bronze,pale)
 p.sign(7.26,7.96,1.18,3.32,.59,'ОТЕЛЬ',bronze,pale)
 p.sign(0,7.96,1.18,5.02,.59,'ЧИНАРА',bronze,pale)
 art.identify(null)
 const q=art.place(-234.32,h(-234,-601),-601.13,-.565)
 q.box(0,1,-10.15,21.81,6.68,20.14,'#ddd7cc')
 q.box(0,4.33,-10.15,22.12,.28,20.47,'#a99988')
 for(let j=-3;j<=3;j++){
  const x=j*2.95
  sash(q,x,1.6,.03,2.31,2.82)
  q.box(x+1.37,1.76,.14,.33,3.77,.34,pale)
 }
 q.box(0,3.81,.21,21.83,1.29,.33,'#efece2')
 q.sign(.34,3.85,.4,4.38,.72,'КЛИНИКА','#362b29','#efece2')
}
function shop(art,h,x,z,t,w,index){
 const p=art.place(x,h(x,z)+.18,z,t),ink=index?'#c78878':'#ddb7a3'
 art.identify(index?'улица Кирова 4Б':'улица Кирова 6')
 p.box(0,2.4,-5.64,w,9.56,11.28,ink)
 p.box(0,7.26,-5.64,w+.4,.22,11.59,'#635652')
 p.box(0,.04,.18,w,.44,.88,'#a98d7c')
 for(let j=0;j<6;j++){
  const u=w*((j+.5)/6-.5)
  p.box(u,1.81,.03,w/6-.17,3.1,.18,'#29343b',0,0,1)
  p.box(u,5.36,.06,w/6-.19,2.62,.22,glass,0,0,1)
  p.box(u,5.46,.21,w/6,.082,.076,iron)
  p.box(u,1.81,.19,.081,3.12,.066,iron)
  if(j===2)continue
  p.box(u,.4,.79,w/6-.51,.49,.58,bronze)
  for(let i=-3;i<=3;i++)p.part('hedge',u+i*.336,.73,.81,.44,.32,.34,i%3?'#bf353d':'#58803a')
 }
 p.box(0,3.61,.74,w,.17,1.7,index?bronze:'#884737',0,0,0,.173)
 p.box(0,3.74,.11,w,.67,.21,bronze)
 art.identify(null)
}
export function kirovFront(art,h,roads){
 hotel(art,h)
 shop(art,h,-116.5,-642.5,PI-.482,23.24,false)
 shop(art,h,-96,-652.5,PI-.463,19.17,true)
 const a=roads[397][2]
 function pos(x,d){
  let j=0
  while(a[j+2]<x)j+=2
  const k=(a[j+3]-a[j+1])/(a[j+2]-a[j]),t=Math.atan(k)
  return [x-d*sin(t),a[j+1]+(x-a[j])*k+d*cos(t),t]
 }
 function at(x,d){
  const [u,v,t]=pos(x,d)
  return art.place(u,h(u,v),v,t)
 }
 art.level('land',550)
 for(let j=0;j<23;j++){
  const x=-227+j*1.58,p=at(x,3.65),q=at(x,8.18)
  q.box(.86,1.37,0,2.09,4.27,.48,'#c1aa83')
  q.box(.86,3.51,0,2.12,.16,.65,pale)
  p.cyl(0,.46,0,.082,1.21,iron)
  for(const y of [.27,.98])p.box(.94,y,0,2,.06,.067,iron)
  for(const s of [-1,1])p.rod(.93,.32,0,.93+s*.91,.96,0,.039,iron)
  if(j%2===0){
   p.box(.92,1,0,1.62,.29,.36,'#44604b')
   for(let k=-3;k<=3;k++)p.part('hedge',.92+k*.214,1.21,0,.32,.29,.31,k%3?'#f9ca38':'#617731')
  }
 }
 for(let j=0;j<8;j++){
  const q=at(-160+j*3.33,8.31).frame(0,0,0,PI)
  q.box(0,1.52,0,4.21,4.39,.33,'#c0b295')
  q.box(0,.87,.2,2.87,2.31,.12,'#5c554e')
  arch(q,0,2,.23,1.43,'#5c554e','#a19785')
  q.box(0,1.62,.34,.047,3.58,.05,iron)
 }
 art.level('trees',650)
 for(const x of [-224,-217,-210,-202,-194]){
  const p=at(x,10.53)
  p.cyl(0,3.14,0,.59,7.42,'#554432')
  for(const s of [-1,1])p.part('stone',s*1.85,8.41+sin(x),s,7.12,7.77,6.5,s===1?'#3f602c':'#4f7534')
 }
 art.level('land')
}
