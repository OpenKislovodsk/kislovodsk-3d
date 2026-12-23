// Approximate channel connecting the visible banks at Yanovsky and Shaumyana.
// Use the same channel for bridge detection and the ground texture.
export function yanChannel(map){
 const channel=map.w.find(([n,p])=>n==='Берёзовая'&&p[0]===-450&&p[1]===62)
 if(!channel)return
 map.w.unshift(['Берёзовая',[-562,370,-581,361,-593,351,-598,335,-589,309,-580,296,-578.8,278,-581,272,-581,264,-571,258,-572,245,-579,229,-578,213,-570,193,-567,167,-551,137,-529,121,-489,105,-467,101,-453,94,-451,83,-450,62,-451.8,57],.55])
}
export function yanBays(){
 return [[-424,82.9,1.7976,0],[-417.5,81.4,1.7976,0],[-411,79.9,1.7976,0],
  [-385.8,84.1,-.22,2],[-382.6,83.4,-.22,2],[-379.4,82.7,-.22,2],
  [-439,170,.53,0],[-442.3,164.3,.53,0],[-445.6,158.6,.53,0]]
}
export function paintYan(c,r,real){
 const pavement='#c4bdad',road=real?'#656567':'#898d91'
 c.save()
 c.lineCap='butt';c.lineJoin='round'
 function line(a,w,col){
  c.beginPath()
  for(let j=0;j<a.length;j+=2)c.lineTo(a[j],a[j+1])
  c.strokeStyle=col;c.lineWidth=w;c.stroke()
 }
 line([-575.1,3,-557.3,85],1.32,pavement)
 line([-565,110,-592,166,-595,183,-594,203,-587,264,-590,294,-603,334,-613,351],1.47,pavement)
 line([-453,131,-428,174],1.6,pavement)
 line([-450,150,-437,173],3.1,road)
 line([-429,84,-405,78.5],3.2,road)
 line([-393,85,-376,82],7.8,road)
 line([-438,94,-394,85],2.1,pavement)
 function area(a,col){
  c.beginPath()
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.fillStyle=col;c.fill()
 }
 area([-430,91.5,-395,83.35,-394,90.6,-430,92],pavement)
 area([-414,88.8,-406,86.8,-406,89.9,-414,90.25],'#789b44')
 line([-458,118,-443,97],9.5,road)
 c.restore()
}
export function yanovsky(art,h){
 const at=(x,z,a=0)=>art.place(x,h(x,z),z,a)
 art.level('land',540)
 const trim='#f5ecdc',metal='#454144'
 // Concrete riverside parapet with inset pairs of openings.
 for(let j=0;j<7;j++){
  const x=-465+j*1.94,z=119-j*2.55,p=at(x,z,-.92)
  p.box(0,.43,0,.31,1.44,.46,'#a09786')
  for(const y of [.25,1])p.box(1.6,y,0,3.24,.23,.39,'#b1a795')
  for(const u of [.44,1.57,2.76])p.box(u,.61,0,.39,.59,.31,'#aa9f8c')
 }
 // Chestnut trees along the narrow pavement and willow by the hotel.
 art.level('trees',680)
 for(const [x,z] of [[-429,79],[-423,76],[-415,74],[-406,72],[-437,73],[-458,79],[-470,99],[-478,96],[-484,96],[-466,112],[-469,121],[-451,118],[-443,138],[-438,149],[-433,157],[-427,169]]){
  const p=at(x,z)
  p.cyl(0,2.95,0,.39,6.4,'#554538')
  for(let i=0;i<5;i++){
   const u=Math.sin(i*2.51)*2,w=Math.cos(i*2.51)*2
   p.rod(0,3,0,u,6,w,.16,'#655241')
   p.part('hedge',u,6+i*.55,w,4.8,x===-451?8:5.2,4.7,['#536e31','#396333','#65873d'][i%3])
  }
 }
 art.level('land',600)
 // 6A and the side wall of the Tambiev mansion.
 function side(x,z,u,v,levels,col){
  const w=Math.hypot(u-x,v-z),p=at((x+u)/2,(z+v)/2,Math.atan2(v-z,u-x))
  p.box(0,levels*1.54-.42,.075,w,levels*3.12+.9,.16,col)
  p.box(0,.42,.21,w,1.2,.22,'#a57d67')
  p.box(0,levels*3.08,.2,w,.24,.41,trim)
  for(let i=-w/2+1.7;i<w/2-1;i+=3.55){
   for(let j=0;j<levels;j++){
    const y=1.97+j*3
    p.box(i,y,.19,1.71,1.94,.17,trim)
    p.box(i,y,.31,1.38,1.65,.1,'#53616b')
    p.box(i,y,.39,.06,1.67,.07,trim)
    p.box(i,y+.38,.39,1.4,.075,.07,trim)
    p.box(i,y-1,.33,1.89,.13,.39,trim)
   }
  }
  for(const i of [-1,1])p.cyl(i*(w/2-.25),levels*1.54,.33,.13,levels*3.13,'#83796c')
 }
 side(-450,156,-456,146,2,'#decbac')
 side(-446,142,-425,177,3,'#e8cd88')
 side(-375,63,-395,70,3,'#eadbad')
 const shop=at(-385,66.5,-.337)
 shop.sign(0,3.01,.55,4,.69,'СЕРЖ',trim,'#694446')
 const gate=at(-434,84)
 gate.cyl(0,2.3,0,.11,4.65,trim)
 for(let i=0;i<6;i++)gate.cyl(0,.45+i*.72,0,.115,.26,'#b53428')
 gate.box(0,.53,0,.43,1.19,.38,metal)
 for(const [x,z] of [[-456,128],[-431,168],[-408,76]]){
  const p=at(x,z)
  p.cyl(0,3.64,0,.135,7.5,'#868382')
  p.rod(0,7.31,0,-1.7,7.68,0,.08,metal)
  p.box(-1.8,7.7,0,.8,.13,.28,metal)
 }
 art.level('land')
}
