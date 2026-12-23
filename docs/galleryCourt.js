import {bench,lamp} from './kurortNorth.js?v=2'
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
 const brown='#794d34',sand='#d6b58a',iron='#30363a'
 const entrance=art.place(-237,height(-239,-8),53)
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
