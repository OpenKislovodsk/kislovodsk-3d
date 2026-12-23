// Курортный бульвар, 19. Фасад со стороны Карла Маркса поднимается к вокзалу.
const {PI,cos,sin}=Math
const stucco='#f0b887',white='#fff6e8',glass='#496171',iron='#362e31',roof='#809091'
function windowBay(p,arched,door){
 const base=door?-1.54:-1.02,top=arched?.62:1.08
 p.box(0,(base+top)/2,.06,1.48,top-base,.16,glass,0,0,1)
 p.box(0,(base+top)/2,.18,.075,top-base,.09,white)
 p.box(0,.48,.18,1.49,.08,.09,white)
 p.box(0,base,.17,1.88,.15,.47,white)
 for(const s of [-1,1])p.box(s*.81,(base+top)/2,.12,.18,top-base+.11,.25,white)
 if(!arched)p.box(0,1.12,.14,1.82,.19,.34,white)
 else{
  for(let j=0;j<8;j++){
   const a=PI*j/8,b=PI*(j+1)/8
   p.rod(.81*cos(a),top+.81*sin(a),.14,.81*cos(b),top+.81*sin(b),.14,.18,white)
  }
  for(let j=0;j<4;j++)p.box(0,top+.09+j*.17,.07,1.49*cos(Math.asin((j+.5)*.21)),.18,.14,glass,0,0,1)
  p.box(0,.96,.18,.075,.74,.09,white)
 }
 p.box(0,arched?1.46:1.21,.22,.28,.31,.24,white)
}
function balcony(p,w){
 p.box(0,0,.65,w+.22,.22,1.42,white)
 p.box(0,-.14,.6,w+.07,.09,1.29,stucco)
 for(const y of [.22,1.04]){
  p.box(0,y,1.29,w,.057,.054,iron)
  for(const s of [-1,1])p.box(s*w/2,y,.65,.054,.057,1.3,iron)
 }
 const n=Math.round(w/.25)
 for(let j=0;j<=n;j++){
  const x=w*(j/n-.5)
  p.box(x,.59,1.29,.035,.95,.035,iron)
  if(j%3===1)p.part('orb',x,.63,1.29,.11,.23,.08,iron)
 }
 for(const s of [-1,1])for(let j=1;j<5;j++)p.box(s*w/2,.59,j*.258,.035,.95,.035,iron)
}
function shop(p,w,name){
 p.box(0,1.75,.08,w-.63,3.55,.19,iron)
 p.box(0,1.49,.19,w-.91,2.78,.085,'#30424c',0,0,1)
 p.box(0,1.5,.25,.09,2.91,.07,iron)
 p.box(0,2.43,.25,w-.89,.09,.07,iron)
 for(const s of [-1,1])for(let j=0;j<7;j++)p.box(s*(w/2-.19),.27+j*.54,.12,.36,.46,.32,white)
 p.box(0,-.49,.33,w-.35,1.27,.77,iron)
 if(name){
  p.box(0,3.38,.63,w-.27,.09,1.15,iron,0,0,0,.19)
  p.sign(0,3.25,1.23,w-.35,.42,name,white,iron)
 }
}
function entrance(p){
 p.box(0,3.79,1.18,16,.19,2.45,iron)
 p.sign(0,4.24,2.44,15.79,.83,'САНАТОРИЙ НАРЗАН',iron,white)
 for(let i=-7;i<=7;i++){
  p.rod(i-.5,3.69,2.38,i,3.31,2.38,.058,iron)
  p.rod(i,3.31,2.38,i+.5,3.69,2.38,.058,iron)
 }
 for(let i=-2;i<=2;i++){
  p.cyl(i*3.68,1.78,2.23,.105,3.93,iron)
  p.rod(i*3.68,2.92,2.23,i*3.68,3.78,.98,.09,iron)
 }
 const t=p.frame(4.12,0,2.24)
 t.box(0,-.26,1.78,7.17,.99,3.62,'#603e2b')
 t.box(0,3.16,1.67,7.32,.14,3.53,'#814c34',0,0,0,.22)
 for(const x of [-3.46,0,3.46])t.cyl(x,1.49,3.31,.105,2.67,iron)
 t.box(0,1.18,3.4,7.1,.12,.16,'#744229')
 for(let i=-16;i<=16;i++)t.box(i*.21,.72,3.4,.06,.91,.07,iron)
 for(const x of [-2.37,0,2.37]){
  t.box(x,.59,3.67,1.71,.53,.49,'#623c2a')
  for(let j=-3;j<=3;j++){
   t.part('hedge',x+j*.23,.9,3.67,.39,.34,.47,'#486937')
   t.part('orb',x+j*.23,1.05,3.72,.19,.18,.21,j%2?'#df5657':'#fff3dc')
  }
 }
}
export function narzanHotel(art,height){
 art.identify('Санаторий «Нарзан»')
 const y=height(-210,-94)
 function wing(x,z,angle,width,depth,h,count,names,backStart=0){
  const p=art.place(x,y,z,angle),w=width/count
  art.level('spa',3200)
  p.box(0,h/2-2,-depth/2,width,h+4,depth,stucco)
  p.part('mansard',0,h+.86,-depth/2,width+.49,1.79,depth+.5,roof)
  for(const v of [h-.51,h-.07])p.box(0,v,-depth/2,width+.62,.24,depth+.62,white)
  art.level('spa',950)
  for(let j=0;j<count;j++){
   const u=(j+.5)*w-width/2,q=p.frame(u,0,0)
   const [gx,,gz]=q.world(0,0,.7),ground=height(gx,gz)-y
   const floors=Math.floor((h-3.53-ground)/3.55),lintel=h-3.55*floors
   shop(q.frame(0,ground,0),w,names[j])
   q.box(0,lintel,.16,w,.28,.44,white)
   if(lintel>ground+4.32)q.box(0,ground+3.89,.14,w,.17,.35,white)
   q.box(0,h-7.42,.12,w,.18,.29,white)
   for(let i=0;i<floors;i++){
    const v=h-2.06-3.55*i
    const long=i===1&&j%6>=1&&j%6<=3&&j-j%6+3<count
    const single=(j%6===0||j===count-1)&&i>0
    windowBay(q.frame(0,v,0),i<2,long||single)
    if(long&&j%6===2)balcony(q.frame(0,v-1.55,0),w*2+2.66)
    if(single)balcony(q.frame(0,v-1.55,0),2.63)
    if(j>=backStart){
     q.box(0,v,-depth,1.58,2.21,.18,white)
     q.box(0,v,-depth-.11,1.36,2.03,.09,glass,0,0,1)
    }
   }
  }
 }
 wing(-209,-94,0,28,13,18.65,8,{1:'ЛЯ ГУРМЭ',7:'ОПТИКА'},4)
 wing(-226.92,-117,PI/2-.045,40,16.48,18.62,11,{2:'СЫРЫ КАВКАЗА',8:'ЗДОРОВЬЕ'},3)
 wing(-161.5,-91.5,-.044,67.95,14,19.06,19,{2:'Dr. Koffer',14:'Harizma'})
 // Окна торцов уступа и бокового фасада со стороны вокзала.
 for(const [x,z,az,h] of [[-127.56,-93,-PI/2-.044,19.06],[-195.44,-90,PI/2-.044,19.06]]){
  const side=art.place(x,y,z,az)
  for(let i=0;i<3;i++)for(let j=0;j<(x< -180?1:4);j++){
   const u=x< -180?-2:1.76+j*3.46
   windowBay(side.frame(u,h-2.06-3.55*i,0),i<2,false)
  }
 }
 art.level('spa',3000)
 const corner=art.place(-223,y,-97)
 corner.cyl(0,7.32,0,6.38,22.66,stucco)
 corner.part('ringRoof',0,19.46,0,6.84,1.94,6.84,roof)
 for(const v of [4.45,18.17,18.66])corner.cyl(0,v,0,6.74,.24,white)
 art.level('spa',900)
 for(const angle of [PI/8,3*PI/8]){
  const p=corner.frame(0,0,0,angle).frame(0,0,3.15)
  for(let i=0;i<4;i++)windowBay(p.frame(0,16.59-3.55*i,0),i<2,false)
 }
 entrance(art.place(-206,height(-206,-92),-94))
 art.identify(null)
}
