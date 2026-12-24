// Двор филармонии и восточный край площади у Нарзанной галереи.
// Шаг секций и размеры навесов приблизительные.
export function paintSafCourt(c,r,fine){
 c.save();c.lineJoin='round';c.lineCap='butt';c.setLineDash([])
 function line(a,w,col){
  c.beginPath()
  for(let j=0;j<a.length;j+=2)c.lineTo(a[j],a[j+1])
  c.strokeStyle=col;c.lineWidth=w;c.stroke()
 }
 line([-199,-339,-199,-357],5.94,'#968f82')
 line([-199,-356,-199,-366],3.8,'#968f82')
 const turn=r[1077][2].slice(2,20)
 line(turn,4.03,'#c6b99f')
 line(turn,3.53,'#868077')
 line([-58.8,-253,-62.4,-241.7],3.51,'#a59c8b')
 line([-204,39,-204,65,-202,71],5.7,'#a99d8b')
 // Paved open-air audience area, before the west service drive.
 c.beginPath()
 for(const [x,z] of [[-115,-214],[-97,-214],[-101,-199],[-101,-187],[-91,-171],
  [-94,-166],[-110,-168],[-114,-183],[-116,-201],[-115,-214]])c.lineTo(x,z)
 c.fillStyle='#b9b2a7';c.fill()
 if(fine){
  for(let i=0;i<19;i++)line([-206.7,40+1.4*i,-201.3,40+1.4*i],.044,'#867b6a')
  line([-206.7,39,-206.7,66],.26,'#d5c6b1')
 }
 c.restore()
}
export function safCourt(art,height){
 const {PI,cos,sin}=Math
 art.level('land',380)
 const at=(x,z,a=0)=>art.place(x,height(x,z),z,a)
 // Small open stalls facing west onto the square.
 for(let i=0;i<4;i++){
  const f=at(-202.3,45+i*4.4,PI/2)
  const wood='#67462f',trim='#cfaf80',cloth=['#3c5951','#8e5941','#5a655b','#7e5143'][i]
  f.box(0,.95,-.93,4.18,3.26,.18,wood)
  for(const u of [-2,2]){
   for(const v of [-.88,1.07])f.box(u,1.22,v,.13,3.08,.13,wood)
   f.box(u,1.18,0,.13,2.86,2.07,wood)
  }
  f.box(0,2.78,0,4.33,.16,2.43,'#4b4741')
  f.box(0,2.59,1.42,4.28,.11,1.12,cloth,0,0,0,.27)
  f.box(0,2.36,1.94,4.29,.19,.075,cloth)
  f.box(0,2.45,1.97,4.31,.048,.039,trim)
  f.box(0,.33,.78,3.78,1,.63,wood)
  f.box(0,.87,.78,3.89,.095,.76,trim)
  for(const y of [1.14,1.78]){
   f.box(0,y,-.61,3.86,.08,.57,trim)
   for(let j=-5;j<=5;j++)f.cyl(j*.32,y+.17,-.52,.19,.26,['#8e5941','#c4ab75','#e7ddcc'][(j+5+i)%3])
  }
 }
 for(let i=0;i<5;i++){
  const f=at(-202+i*1.88,65.9+i*.57,.29)
  f.box(0,.17,0,2,.95,.61,'#9f856d')
  f.box(0,.68,0,2.03,.13,.72,'#c7ad8d')
  f.part('hedge',0,1.22,-1.43,3.09,2.6,2.49,'#426633')
 }
 // White cast-iron lamp by the bend, inside the fence.
 const f=at(-69.8,-255.4)
 for(const [y,w,h] of [[.28,.48,1.19],[.99,.34,.53],[2.49,.129,3.38],[3.98,.31,.22]])f.cyl(0,y,0,w,h,'#d1cfc1')
 f.part('orb',0,4.32,0,.54,.64,.54,'#faedcb',0,0,1)
 for(let j=0;j<8;j++){
  const t=j*PI/4
  f.cyl(.217*cos(t),.47,.217*sin(t),.052,.8,'#e6ddc9')
 }
}
