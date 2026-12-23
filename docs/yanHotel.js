// Александр 1803. Контур корпуса 3521, декор и размеры по виду со стороны переулка.
const {sin,cos,PI,atan2,hypot}=Math
const plaster='#efcf8f',trim='#fff2ce',iron='#373438',glass='#516474',stone='#39393c'
function balcony(p,y,r){
 p.cyl(0,y,0,r*2,.22,trim)
 for(let i=0;i<12;i++){
  const a=(i-6)*PI/12,b=a+PI/12
  const x=r*sin(a),z=r*cos(a)
  p.cyl(x,y+.53,z,.044,1,iron)
  p.rod(x,y+1,z,r*sin(b),y+1,r*cos(b),.06,iron)
  p.rod(x,y+.18,z,r*sin(b),y+.18,r*cos(b),.035,iron)
 }
}
function light(p,y,arched){
 p.box(0,y,0,1.69,2.07,.17,trim)
 p.box(0,y,.09,1.47,1.9,.08,glass,0,0,1)
 p.box(0,y,.15,.068,1.94,.08,trim)
 p.box(0,y+.5,.15,1.51,.068,.08,trim)
 p.box(0,y-1.06,.02,1.88,.14,.37,trim)
 if(arched){
  for(const [r,z,c] of [[1.68,0,trim],[1.44,.095,glass]])
   p.part('cyl',0,y+.94,z,r,.1,r,c,0,0,0,PI/2)
  p.box(0,y+1.31,.16,.06,.73,.06,trim)
  p.box(0,y+1.72,.04,.33,.36,.22,trim)
 }else p.box(0,y+1.14,.035,1.88,.14,.34,trim)
}
function wall(p,w,n,front){
 p.box(0,8.78,.01,w,17.61,.18,plaster)
 p.box(0,-.52,.01,w,2.81,.32,stone)
 for(const y of [.24,.57])p.box(0,y,.19,w,.046,.08,'#242529')
 for(const y of [4.24,4.46,10.84,17.16,17.57])p.box(0,y,.07,w+.26,.16,.49,trim)
 for(let i=0;i<n;i++){
  const a=p.frame(w*((i+.5)/n-.5),0,.18)
  const bay=front&&(i===3||i===11)
  for(let f=0;f<5;f++){
   const y=2.05+f*3.37
   if(f&&bay){
    a.cyl(0,y,0,2.96,3.4,plaster)
    for(const s of [-1,0,1]){
     const b=a.frame(1.4*sin(s),y,1.4*cos(s),-s)
     b.box(0,0,0,1.18,2.3,.13,trim)
     b.box(0,0,.1,1.03,2.12,.09,glass,0,0,1)
     b.box(0,0,.16,.065,2.16,.05,trim)
     b.box(0,.56,.16,1.1,.06,.05,trim)
    }
    balcony(a,y-1.44,1.75)
   }else{
    light(a,y,f===0||f===4)
    if(f>0&&f<4&&i%3===1){
     a.box(0,y-.98,.19,2,.14,.68,trim)
     a.box(0,y-.23,.49,1.94,.059,.06,iron)
     for(let j=-5;j<=5;j++)a.cyl(j*.186,y-.6,.49,.034,.77,iron)
    }
   }
  }
  if(bay)a.cyl(0,17.52,0,3.3,.47,trim)
 }
}
function gate(p){
 for(let i=-2;i<=2;i++){
  p.box(i*2.7,1.17,0,.27,2.84,.27,'#244c43')
  p.part('pyr',i*2.7,2.69,0,.36,.27,.36,'#254b40')
 }
 for(let i=-36;i<=36;i++){
  const x=i*.15,y=2.16+.23*cos(x*PI/2.7)
  p.cyl(x,y/2+.13,0,.028,y,iron)
  p.part('spire',x,y+.2,0,.09,.19,.09,iron)
  if(i<36)p.rod(x,y,0,x+.15,2.16+.23*cos((x+.15)*PI/2.7),0,.051,iron)
 }
 for(const y of [.15,.56,1.83])p.box(0,y,0,10.8,.046,.058,iron)
}
function lantern(p){
 p.cyl(0,1.45,0,.09,3,iron)
 p.cyl(0,.39,0,.18,.83,iron)
 for(const s of [-1,1]){
  p.rod(0,2.33,0,s*.49,2.84,0,.058,iron)
  p.part('cup',s*.49,3,0,.32,.47,.32,'#f8dfaa',0,0,2)
  p.part('pyr',s*.49,3.34,0,.43,.22,.43,iron)
  p.cyl(s*.49,3.47,0,.051,.17,iron)
 }
}
export function yanHotel(art,height,roads){
 const outline=[[-430,92],[-381,90],[-380,116],[-390,117],[-390,112],[-429,113]]
 const base=outline.reduce((a,[x,z])=>a+height(x,z),0)/outline.length
 art.level('hotel',680)
 art.identify('Александр 1803')
 for(const [i,[x,z]] of outline.entries()){
  const [u,v]=outline[(i+1)%outline.length]
  const p=art.place((x+u)/2,base,(z+v)/2,atan2(z-v,x-u))
  wall(p,hypot(x-u,z-v),[14,7,3,1,11,6][i],i===0)
  if(!i){
   const door=p.frame(-15.75,0,.63)
   door.box(0,1.89,0,3.14,4.2,.46,stone)
   for(const s of [-1,1]){
    door.box(s*.65,1.74,.26,1.21,3.21,.08,glass)
    door.cyl(s*1.88,1.98,1.77,.42,4.41,trim)
    door.cyl(s*1.88,.32,1.77,.61,.86,stone)
   }
   door.cyl(0,4.38,0,5.55,.7,trim)
   door.sign(0,4.38,2.79,4.72,.58,'АЛЕКСАНДР 1803','#725436',trim)
  }
 }
 art.identify(null)
 art.level('land',550)
 const at=(x,z,a=0)=>art.place(x,height(x,z),z,a)
 gate(at(-432,105.5,PI/2))
 const fountain=at(-401.6,88)
 fountain.cyl(0,.12,0,3.2,.51,'#897c70')
 fountain.cyl(0,.39,0,3.28,.11,'#c4b7a2')
 fountain.cyl(0,.455,0,2.99,.042,'#77c5cd')
 fountain.cyl(0,1.02,0,.26,1.38,'#cfbda4')
 for(const [y,w] of [[.94,1.77],[1.58,1]]){
  fountain.part('cup',0,y,0,w,.28,w,'#bdad9b')
  fountain.cyl(0,y+.15,0,w*.94,.04,'#83cbd3')
  for(let j=0;j<8;j++){
   const a=j*PI/4
   fountain.rod(w*.5*sin(a),y+.15,w*.5*cos(a),w*.59*sin(a),y-.48,w*.59*cos(a),.026,'#aaecf1')
  }
 }
 for(const x of [-404.35,-398.78]){
  for(const z of [86.2,89.47]){
   const b=at(x,z,PI/2)
   for(const s of [-1,1])b.box(.59*s,.24,0,.085,.58,.48,iron)
   for(const y of [.52,.73,.92])b.box(0,y,-.23,1.53,.153,.06,'#9d6540')
   b.box(0,.47,0,1.53,.1,.53,'#b87f53')
  }
 }
 art.level('lamps',550)
 for(const [x,z] of [[-405,86.4],[-397,85],[-416,89.15],[-413,90.32]])lantern(at(x,z,PI/2))
 art.level('land')
}
