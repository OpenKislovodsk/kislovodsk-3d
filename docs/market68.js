// Площадки остановок у Аллейного переулка.
const stops=[[319,-3046,-1,.267],[339.69,-3123,1,.227]]
export function paintMarket68(c){
 for(const [x,z,s,a] of stops){
  c.save()
  c.translate(x,z);c.rotate(a)
  const w=s>0?10:5,u=s>0?6.66:-11.66
  c.fillStyle='#d3c4a5'
  c.fillRect(u,-11,w,21)
  c.fillStyle='#bcae93'
  for(let i=0;i<28;i++)c.fillRect(u,-11+i*.75,w,.035)
  for(let i=1;i<w*2;i++)c.fillRect(u+i*.5,-11,.035,21)
  c.restore()
 }
 c.fillStyle='#b9b4a9'
 c.fillRect(349,-3118,18,11)
}
export function market68(art,height){
 art.level('public',550)
 const steel='#37464c',white='#f6f3e9',green='#327256'
 const at=(x,z,a=0)=>art.place(x,height(x,z),z,a)
 for(const [x,z,s,a] of stops){
  const axis=art.place(x,0,z,a)
  function side(u,v){
   const [X,,Z]=axis.world(s*u,0,v)
   return at(X,Z,a+(s<0?Math.PI:0))
  }
  const p=side(s<0?7.02:7.18,0)
  for(const u of [-.405,.405])p.box(u,1.45,0,.056,3.1,.085,steel)
  p.box(0,1.58,0,.8,2.78,.09,white)
  for(const a of [0,Math.PI]){
   const f=p.frame(0,0,0,a)
   f.sign(0,2.59,.055,.73,.68,'А',green,white,true)
   f.sign(0,2.11,.055,.77,.24,'РЫНОК',white,green,true)
   f.sign(0,1.89,.055,.77,.21,'МИНУТКА',white,green,true)
   for(let j=0;j<14;j++){
    f.box(0,1.64-.084*j,.052,.62,.013,.008,j%4?'#adaea7':green)
    f.box(-.27,1.6-.084*j,.052,.08,.036,.01,green)
   }
  }
  const b=side(7.2,s*3.3)
  b.cyl(0,1.5,0,.083,3.3,steel)
  b.box(0,3.05,0,.72,1.02,.064,'#235bb0')
  b.box(0,3.16,.04,.58,.57,.03,white)
  b.box(0,3.16,.07,.49,.22,.04,steel)
  for(let i=-2;i<=2;i++)b.box(i*.09,3.2,.1,.066,.083,.02,white)
  for(const u of [-.15,.15])b.part('orb',u,3.04,.08,.093,.093,.05,steel)
 }
 const k=at(354.5,-3128,Math.PI/2+.227)
 k.box(0,1.22,0,4.45,2.83,3.05,'#5394b5')
 for(let i=-9;i<=9;i++)k.box(i*.22,1.3,1.54,.026,2.62,.04,'#447ba2')
 k.box(0,2.61,0,4.93,.21,3.61,'#b0472e')
 k.part('pyr',0,3,0,5,.67,3.67,'#bc5139')
 k.box(0,1.59,1.59,1.89,1.16,.12,white)
 k.box(0,1.59,1.67,1.74,1,.07,steel)
 k.box(0,1.59,1.72,.07,1,.06,white)
 k.box(0,1.02,1.84,2,.09,.54,white)
 // Двухэтажный магазин на углу.
 const store=at(359,-3114)
 store.box(0,3.24,0,14,8,12,'#ede5d4')
 store.box(0,7.28,0,14.38,.22,12.34,'#a49e93')
 for(let i=0;i<4;i++){
  const w=i%2?12:14,d=i%2?7:6,face=store.frame(0,0,0,i*Math.PI/2)
  for(const y of [1.73,5.19])for(let j=-2;j<=2;j++){
   const x=j*w/5
   face.box(x,y,d+.05,w/5-.28,2.76,.14,'#37434a')
   face.box(x,y,d+.14,.06,2.76,.06,'#96958b')
   face.box(x,y+.52,d+.14,w/5-.28,.06,.06,'#96958b')
  }
 }
 const door=store.frame(0,0,6)
 door.box(0,1.32,.19,2.6,2.9,.13,'#263a43')
 door.box(0,1.32,.27,.09,2.9,.06,white)
 door.box(0,3.11,.71,4,.15,1.45,steel)
 art.level('trees',620)
 for(const [x,z] of [[353,-3124],[355.9,-3132]]){
  const t=at(x,z)
  t.cyl(0,1,0,.22,2.5,'#624b33')
  for(let i=0;i<6;i++)t.part('hedge',.23*Math.sin(i),2+i*.88,.24*Math.cos(i),2.51-i*.25,3,2.31-i*.22,i%2?'#415c32':'#365133')
 }
}
