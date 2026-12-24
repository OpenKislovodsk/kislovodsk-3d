import {bench,lamp} from './kurortNorth.js?v=5'
const {PI,cos,sin}=Math
// South entrance and forecourt. Keep the survey polyline for navigation,
// but don't draw an asphalt loop through the mineral spring pavilion.
export function paintCourts(c,r,x,z,b,fine){
 c.save()
 function path(a){
  c.beginPath()
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
 }
 function fill(a,col){path(a);c.closePath();c.fillStyle=col;c.fill()}
 function stroke(a,w,col,dash=[]){
  path(a);c.strokeStyle=col;c.lineWidth=w;c.setLineDash(dash);c.stroke()
 }
 if(Math.abs(x+238)<b+38&&Math.abs(z-64)<b+38){
  const court=[-271,37,-205,37,-204,77,-224,85,-246,90,-262,95,-268,93,-272,50]
  fill(court,'#bbb2a1')
  c.save();c.clip()
  if(fine){
   for(let i=0;i<89;i++){
    const v=37+i*.69
    stroke([-274,v,-200,v],.031,'#71665999')
    stroke([-274+(i%2)*.52,v+.34,-200,v+.34],.67,'#75685d69',[.032,1.04])
   }
  }
  for(const offset of [0,1.3]){
   stroke([-272,57+offset,-254,57+offset,-248,63+offset,-226,63+offset,-220,57+offset,-201,57+offset],.58,'#d8c4a2')
  }
  for(const u of [-241,-237,-233]){
   fill([u-1.8,53,u+1.8,53,u+1.8,60,u+1.22,61,u-1.22,61,u-1.8,60],'#ae8d79')
   if(fine)for(let v=54;v<61;v+=.5)stroke([u-1.56,v,u+1.56,v],.043,'#896c58')
  }
  // The forecourt has its own paving border, interrupted at the two
  // approaches and at the open passage to the south door.
  for(const v of [42,47,52,67,72,77,82]){
   stroke([-269,v,-207,v],.14,'#ddcbb4')
  }
  for(const u of [-263,-253,-243,-233,-223,-213]){
   stroke([u,38,u,89],.14,'#ddcbb4')
  }
  stroke([-269,82,-208,66],.43,'#514a43')
  if(fine)stroke([-269,82,-208,66],.39,'#98948a',[.045,.107])
  c.restore()
 }
 if(Math.abs(x+41)<b+31&&Math.abs(z-194)<b+35){
  fill([-51,183,-41,176,-30,187,-14,190,-7,201,-21,216,-38,211,-47,205,-39,199],'#98948d')
  stroke([-45,204,-39,209,-23,216],.4,'#dac9ac')
 }
 if(Math.abs(x+111)<b+27&&Math.abs(z+60)<b+17){
  fill([-121,-75,-101,-74,-88,-67,-87,-56,-99,-57,-116,-62],'#b79175')
  if(fine)for(let i=0;i<27;i++){
   const v=-72+i*.36
   stroke([-118,v,-99,v],.34,'#e8c49d8c',[.33,.39])
  }
  stroke(r[920][2].slice(0,12),3.6,'#878179')
 }
 if(Math.abs(x+84)<b+43&&Math.abs(z+195)<b+76){
  stroke(r[1077][2].slice(12),5.32,'#c3bbab')
  stroke(r[1077][2].slice(12),4.87,'#85807a')
  fill([-113,-208,-82,-215,-80,-189,-100,-166,-110,-168],'#a49e91')
 }
 c.restore()
}
export function galleryCourt(art,height){
 const at=(x,z,t=0)=>art.place(x,height(x,z),z,t)
 art.level('land',520)
 // Side plantings and a display board for the exhibition hall. Leave
 // the central entrance, the spring and the transverse promenade clear.
 art.level('trees',540)
 for(const [x,z] of [[-257,72],[-216,73],[-257,78],[-216,86]]){
  const flower=at(x,z)
  flower.box(0,.04,0,3.92,.19,1.36,'#796543')
  for(const side of [-1,1]){
   flower.box(0,.14,side*.69,4.05,.22,.16,'#d5c6aa')
   flower.box(side*1.96,.14,0,.17,.23,1.4,'#d5c6aa')
  }
  for(let i=0;i<9;i++){
   const u=i*.42-1.68
   flower.part('hedge',u,.26,0,.51,.45,1.23,i%2?'#608546':'#416633')
   for(const v of [-.35,0,.35]){
    const y=.51+.075*cos(v+i)
    flower.part('orb',u,y,v,.21,.17,.2,(i+z)%3?'#f2d287':'#c9554c')
   }
  }
 }
 art.level('public',570)
 art.identify('Выставочный зал Нарзанной галереи')
 const board=at(-215,51,.26)
 for(const x of [-.58,.58]){
  board.cyl(x,.79,0,.08,1.59,'#443630')
  board.cyl(x,.08,0,.21,.16,'#70614b')
 }
 board.box(0,1.42,0,1.48,1.16,.12,'#735942')
 board.sign(0,1.81,.07,1.36,.28,'ВЫСТАВОЧНЫЙ ЗАЛ','#f3e7d3','#49392e',true)
 for(let i=-1;i<=1;i++){
  const u=i*.44
  board.box(u,1.28,.065,.39,.62,.03,'#f2ecdc')
  board.box(u,1.36,.084,.32,.35,.02,['#557863','#ca9152','#859fb2'][i+1])
  for(let j=0;j<3;j++)board.box(u,1.13-j*.043,.085,.28,.012,.016,'#867661')
 }
 art.identify(null)
 art.level('land',520)
 const brown='#794d34',sand='#d6b58a',iron='#30363a'
 const entrance=art.place(-237,height(-239,-8),53)
 // Three glazed doors, brass pulls and a semicircular fanlight.
 for(const x of [-4,0,4]){
  const f=entrance.frame(x,0,.32)
  for(const u of [-1.47,1.47]){
   f.box(u,2.95,0,.11,3.9,.12,'#805a39')
   f.box(u,1.12,0,.23,.13,.31,'#ecd8b8')
  }
  for(const u of [-.69,.69]){
   f.box(u,1.97,.09,1.29,1.57,.08,'#684733')
   f.box(u,2.02,.14,1.06,1.19,.058,'#925d3a')
   f.box(u,2.07,.187,.85,1.04,.048,'#795037')
   f.rod(u-.42,2.54,.212,u+.42,1.58,.212,.04,'#b18155')
   f.rod(u-.42,1.58,.212,u+.42,2.54,.212,.04,'#b18155')
  }
 }
 // Timber transoms, arch tracery and handles on the three recessed doors.
 for(const x of [-4,0,4]){
  const f=entrance.frame(x,0,.26)
  for(const u of [-1.42,-.71,0,.71,1.42])f.box(u,3.12,0,.083,4.39,.095,brown)
  for(const y of [1.09,4.22,5.24])f.box(0,y,.02,2.96,.108,.105,brown)
  for(const s of [-1,1]){
   f.box(s*.15,2.13,.146,.052,.53,.064,'#bc985a')
   for(let j=0;j<9;j++){
    const p=t=>[s*1.45*(1-t**1.65),5.31+1.6*t,.02]
    f.rod(...p(j/9),...p((j+1)/9),.089,brown)
   }
  }
 }
 for(const side of [-1,1]){
  const f=entrance.frame(side*12,0,-5.04)
  for(const x of [-3,0,3]){
   for(const u of [-.96,-.46,0,.46,.96])f.box(x+u,2.94,0,.073,3.4,.13,brown)
   for(const y of [1.31,3.46,4.55])f.box(x,y,0,2.01,.1,.14,brown)
   for(let j=0;j<12;j++){
    const arc=t=>[x+.97*cos(t),4.51+.71*sin(t),.04]
    f.rod(...arc(PI*j/12),...arc(PI*(j+1)/12),.12,brown)
   }
  }
  for(const u of [-4.78,4.78]){
   f.box(u,2.59,.15,.54,6.59,.64,sand)
   f.box(u,5.91,.13,.75,.25,.81,'#f1dbb8')
   f.part('pyr',u,6.57,.13,.68,1.13,.69,'#897560')
  }
 }
 for(let i=-17;i<=17;i++){
  entrance.box(i*.35,8.77,.11,.039,1.09,.045,iron)
  if(i%4===0)entrance.part('spire',i*.35,9.43,.11,.13,.33,.13,iron)
 }
 for(const y of [8.34,8.99,9.24])entrance.box(0,y,.1,12.13,.052,.072,iron)
 function tree(x,z,scale){
  const f=art.place(x,height(x,z),z,0,scale)
  f.cyl(0,2.48,0,.45,5.68,'#66503a')
  for(let k=0;k<5;k++){
   const a=x+k*2.39,u=1.73*cos(a),v=1.73*sin(a)
   f.rod(0,2.55,0,u,5.5,v,.17,'#655039')
   f.part('stone',u,6+k*.48,v,5.21,5.75,5.29,k%2?'#638439':'#486832',a)
  }
 }
 for(const [x,z] of [[-267,62],[-264,76],[-255,87],[-217,82],[-208,61]]){
  tree(x,z,1.17)
  const f=at(x,z)
  for(let i=0;i<20;i++){
   const a=i*PI/10
   f.box(1.56*cos(a),.04,1.56*sin(a),.5,.23,.19,'#d4c4ac',a+PI/2)
  }
  f.cyl(0,.024,0,2.99,.082,'#80684d')
 }
 for(const [x,z,t] of [[-261,75,-1.36],[-253,84,3],[-219,79,3.05]])bench(at(x,z,t))
 for(const x of [-259,-215])lamp(at(x,69))
 // Broadleaf canopy and planting strips flank Rebrova below the brick row.
 for(const z of [148,155,163,170,178,185,193]){
  const x=-79+(z-158)*.9
  tree(x-5.18,z+3.45,1.12)
  if(z<183)tree(x+4.61,z-3.2,1)
 }
 art.level('land')
}
