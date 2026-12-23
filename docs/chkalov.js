// Approximate positions along Chkalova, 2025 street views.
export function chkalovBays(){
 return [[-666,-15,.077,0],[-665.5,-8,.077,0],[-674,80,-.28,0],
  [-681.4,150,3.05,0],[-678,235,.18,0],[-675,251,.18,0],[-673.8,258,.18,0]]
}
export function chkalov(art,h){
 art.level('land',460)
 const white='#fff9ee',red='#cd352e',iron='#475056',blue='#285b9e'
 function post(x,z,a){
  const p=art.place(x,h(x,z),z,a)
  p.cyl(0,1.5,0,.076,3.1,iron)
  return p
 }
 for(const [x,z,a] of [[-635,-322.2,-1.16],[-684.2,118,2.86]]){
  const p=post(x,z,a)
  for(const [w,col,d] of [[.74,white,.05],[.59,'#ffcd36',.09]])p.box(0,2.66,d,w,w,.047,col,0,Math.PI/4)
 }
 const bus=post(-658,-24,.08)
 bus.box(0,2.65,.07,.77,1.04,.07,blue)
 bus.box(0,2.76,.12,.63,.68,.04,white)
 bus.box(0,2.76,.15,.5,.25,.04,iron)
 for(let i=-1;i<=1;i++)bus.box(.145*i,2.8,.18,.115,.099,.02,white)
 for(const s of [-1,1])bus.part('orb',s*.16,2.63,.18,.095,.095,.05,iron)
 for(const [x,z,a] of [[-667.9,60,2.86],[-688,180,3.31]]){
  const p=post(x,z,a)
  for(const [w,col,d] of [[.49,red,.05],[.39,white,.1]]){
   p.box(0,2.61-w*.57,d,w*2,.09,.04,col)
   for(const s of [-1,1])p.rod(s*w,2.61-w*.57,d,0,2.61+w*1.12,d,.09,col)
  }
  if(z===60){
   p.part('orb',0,2.47,.15,.43,.2,.04,iron)
   p.part('cyl',0,1.85,.06,.76,.05,.76,red,0,0,0,Math.PI/2)
   p.part('cyl',0,1.85,.1,.61,.05,.61,white,0,0,0,Math.PI/2)
   p.sign(0,1.85,.14,.45,.32,'40',iron,white)
  }else p.sign(0,2.62,.14,.16,.34,'!',iron,white)
 }
 for(const side of [-1,1])for(const dir of [-1,1]){
  for(let i=0;i<5;i++){
   const z=212+dir*(3+i*1.9),x=-678+(z-212)*.19+side*3.68
   const dz=dir*1.9,dx=dz*.19,dy=h(x+dx,z+dz)-h(x,z)
   const p=art.place(x,h(x,z),z)
   for(const y of [.23,1]){
    p.rod(0,y,0,dx,y+dy,dz,.063,'#aab0b3')
    p.rod(0,y,0,dx,1.23-y+dy,dz,.034,'#bec3c5')
   }
   p.cyl(0,.48,0,.075,1.1,iron)
   if(i===4)p.cyl(dx,.48+dy,dz,.075,1.1,iron)
  }
 }
}
export function paintChkalov(c,real){
 for(const [x,z,a] of chkalovBays()){
  c.save()
  c.translate(x,z)
  c.rotate(-a)
  c.fillStyle=real?'#606267':'#878b90'
  c.fillRect(-1.26,-3.55,2.84,7.1)
  c.fillStyle='#beb6a9'
  c.fillRect(-1.44,-3.55,.18,7.1)
  c.restore()
 }
}
