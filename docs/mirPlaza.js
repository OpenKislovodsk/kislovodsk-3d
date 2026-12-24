// Подход к Колоннаде. Размеры цветников, разметка и отделка приблизительные.
export const mirColors={1765:'#debd82',3524:'#dfbd76',7951:'#d6b477',7995:'#d89b83',3596:'#dec392',14566:'#dec392'}
export function plazaBays(){
 return [160,163.4,166.8,170.2].map(z=>[-299.98+(z-160)*.082,z,Math.PI/2+.082,0,'hillside'])
}
export function paintMirPlaza(c,r,real,fine){
 c.save();c.lineJoin='round';c.lineCap='butt';c.setLineDash([])
 function line(a,w,color){
  c.beginPath()
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.lineWidth=w;c.strokeStyle=color;c.stroke()
 }
 const surface=real?'#777576':'#898d91'
 line([-300.18,158,-299.04,172],6.2,surface)
 line([-285,155,-284,170,-285,182,-290,190],9.1,'#c7b79d')
 line([-287,166,-272,169],19,'#c7b79d')
 // The south edge of the terrain rises through the level forecourt slab.
 c.beginPath();c.arc(-264,151,22.5,0,Math.PI*2);c.fillStyle='#e0ceb1';c.fill()
 for(const radius of [16,17.6,20.3]){
  c.beginPath();c.arc(-264,151,radius,0,Math.PI*2)
  c.strokeStyle='#b18e76';c.lineWidth=.22;c.stroke()
 }
 line([-296,192,-286,201],5.7,surface)
 line([-405.9,392,-402.7,426],4.6,'#b9ab97')
 line([-409,431.7,-401,431],5.5,'#b8afa0')
 line([-409,435,-406,455],4.3,'#aca393')
 if(fine){
  for(let j=0;j<=4;j++){
   const x=-303+ .2788*j,z=158.3+3.4*j
   line([x,z,x+5.57,z-.456],.105,'#dfdcd1')
  }
  for(let j=0;j<5;j++)line([-288+j*2,169,-290+j*2,185],.095,'#af977c')
  line([-408.6,436,-407,453],.25,'#484949')
  c.setLineDash([1,1])
  line([-408.6,436,-407,453],.26,'#e2dfd4')
 }
 c.restore()
}
export function mirPlaza(art,height){
 const at=(x,z,a=0)=>art.place(x,height(x,z),z,a)
 const metal='#303436',ivory='#f4edd7',leaf='#486635'
 art.level('land',530)
 for(const [x,z] of [[-281,176],[-281,181],[-286,196],[-292,201]]){
  const f=at(x,z)
  f.part('cup',0,.29,0,1.29,.66,1.29,'#c9bba3')
  f.cyl(0,.62,0,1.38,.11,ivory)
  f.part('hedge',0,.75,0,1.24,.44,1.24,leaf)
  for(let j=0;j<9;j++){
   const a=j*Math.PI*2/9
   f.part('orb',.48*Math.sin(a),.91,.48*Math.cos(a),.28,.24,.28,j%2?'#e05255':ivory)
  }
 }
 const ticket=at(-281,202,-2.5)
 ticket.box(0,1.22,0,3.4,3.05,2.47,'#d1c6a2')
 ticket.part('pyr',0,3.27,0,4.19,1.17,3.3,'#a14f3c')
 for(const side of [-1,1]){
  ticket.box(side*.79,1.65,1.26,1.43,1.59,.09,ivory)
  ticket.box(side*.79,1.65,1.33,1.27,1.45,.07,'#45575b')
  ticket.box(side*.79,1.65,1.38,.055,1.46,.065,ivory)
 }
 for(const x of [-284,-277]){
  const f=at(x,203)
  f.cyl(0,2,0,.42,4.5,'#564339')
  for(let i=0;i<6;i++)f.part('hedge',0,3.06+i,0,3-i*.27,3,3-i*.27,i%2?'#37553b':'#426341')
 }
 for(let i=0;i<10;i++){
  const f=at(-305+i*.067,157+i*1.93)
  f.part('hedge',0,.4,0,1.48,1.09,2.7,leaf)
  if(i===2||i===7){
   f.cyl(0,1.18,0,.29,2.6,'#59493e')
   for(let k=0;k<4;k++)f.part('hedge',0,1.8+k,0,1.85-k*.24,2.53,1.85-k*.24,k%2?'#507133':'#43632d')
  }
 }
 const f=at(-400.26,425.33,1.47)
 f.cyl(0,1.16,0,.082,2.4,metal)
 f.sign(0,2.12,.085,.51,.51,'5',metal,ivory)
 for(let j=0;j<18;j++){
  const a=j*Math.PI/9,b=a+Math.PI/9
  f.rod(.33*Math.cos(a),2.12+.33*Math.sin(a),.13,.33*Math.cos(b),2.12+.33*Math.sin(b),.13,.066,'#b23d32')
 }
}
