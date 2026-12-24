// Survey of the east end of Osipenko, from #6 to the approach to Kislovodskaya.
export function osipEast(art,height,roads){
 const {atan2,ceil,cos,hypot,sin}=Math
 const avenue=roads[1082][2]
 const rust='#765348',blueIron='#546f70',tan='#a49a81',cap='#b8af99'
 function curb(x,offset){
  let i=0
  while(i+4<avenue.length&&x>avenue[i+2])i+=2
  const dx=avenue[i+2]-avenue[i],dz=avenue[i+3]-avenue[i+1]
  const angle=atan2(dz,dx),z=avenue[i+1]+(x-avenue[i])*dz/dx
  return [x-offset*sin(angle),z+offset*cos(angle),angle]
 }
 function at(x,offset){
  const [u,z,a]=curb(x,offset)
  return art.place(u,height(u,z),z,a)
 }
 function strip(from,to,offset,span,draw){
  const n=ceil((to-from)/span)
  for(let i=0;i<n;i++){
   const [x,z]=curb(from+(to-from)*i/n,offset)
   const [u,v]=curb(from+(to-from)*(i+1)/n,offset)
   const y=height(x,z),rise=height(u,v)-y,length=hypot(u-x,v-z)
   draw(art.place((x+u)/2,y+rise/2,(z+v)/2,atan2(v-z,u-x)),length,rise,i)
  }
 }

 art.level('public',320)
 // The raised strip preserves the existing footway toward the next junction.
 strip(876,922,-3.03,2.2,(p,w,rise)=>{
  p.part('box',0,.06,0,hypot(w,rise)+.028,.15,.17,'#817e74',0,atan2(rise,w))
 })

 // Sheet-metal boundary in front of the plantings, with a break before #4.
 strip(926,934,-6.35,2.3,(p,w,rise)=>{
  p.part('box',0,.7,0,hypot(w,rise)-.028,1.44,.069,'#a3a19a',0,atan2(rise,w))
  p.box(-w/2,.72-rise/2,0,.085,1.62,.09,rust)
 })
 for(const x of [925,936,960,982,992]){
  const tree=at(x,x>960?-6.5:-8.65)
  tree.cyl(0,1.83,0,.19,4,'#ccc8af')
  for(const y of [.72,1.35,2.4,3.1])tree.box(.067,y,.048,.075,.065,.079,'#544e45')
  tree.part('orb',0,4.67,0,2.76,3.66,2.51,'#63733e')
  tree.part('orb',.78,4.24,-.25,1.67,2.19,1.75,'#607345')
 }

 // Garage frontage and clearance marker at the private access, off the roadway.
 const garage=at(938,8.55)
 garage.box(0,1.33,1.19,6.3,2.82,3.1,'#a3a398')
 garage.box(0,2.79,1.19,6.6,.17,3.35,'#929187')
 for(const x of [-1.58,1.51]){
  garage.box(x,1.23,-.403,2.48,2.04,.075,'#7d7f76')
  garage.box(x,1.68,-.461,2.24,.64,.05,'#4b5756')
  for(const y of [1.34,1.99])garage.box(x,y,-.496,2.28,.043,.064,'#b1aea2')
  for(const u of [-.76,0,.76])garage.box(x+u,1.68,-.496,.037,.66,.062,'#b1aea2')
 }
 for(const [from,to] of [[932.9,941.0],[944.7,947.8]])strip(from,to,5.35,2.9,(p,w,rise)=>{
  for(const h of [.22,1.36])p.rod(-w/2,h-rise/2,0,w/2,h+rise/2,0,.054,blueIron)
  const n=ceil(w/.164)
  for(let i=0;i<=n;i++){
   const t=i/n-.5
   p.box(w*t,.79+t*rise,0,.028,1.28,.035,blueIron)
  }
 })
 const gate=at(943,5.75)
 for(const u of [-1.76,1.76])gate.cyl(u,1.69,0,.09,3.44,blueIron)
 gate.rod(-1.76,3.36,0,1.76,3.36,0,.087,blueIron)
 gate.box(0,3.27,-.07,1.33,.25,.08,'#eee6d7')
 for(let i=-2;i<=2;i++)gate.part('box',i*.235,3.27,-.117,.083,.24,.012,'#a4473b',0,-.62)

 strip(957,1013,3.96,2.65,(p,w,rise,i)=>{
  const pitch=atan2(rise,w),span=hypot(w,rise),h=.92+.06*(i%3)
  p.part('box',0,h*.5-.09,0,span+.036,h+.18,.39,tan,0,pitch)
  p.part('box',0,h+.021,0,span+.045,.075,.46,cap,0,pitch)
  p.box(-w/2,h*.5-rise/2,-.196,.031,h*.83,.024,'#8a8372')
 })
 art.level('land',420)
 for(const [x,o,s] of [[874,5.9,.83],[878,10.2,.97],[882,7.6,1.06],[888,11.8,1.19],[895,6.1,.96],[902,10.2,1.08],[910,7.8,.91],[920,11.5,1.12],[963,6.3,.74],[979,6.7,.96],[989,6.5,1.05],[1003,6.8,.92]]){
  const p=at(x,o)
  p.cyl(0,1.81,0,.27*s,3.62*s,'#64513e')
  p.part('orb',0,4.7*s,0,3.62*s,4.23*s,3.48*s,'#3e6338')
  p.part('orb',.26,3.66*s,1.08*s,2.28*s,2.65*s,2.08*s,'#507447')
  p.part('hedge',-.76,.49,0,1.44,1.06,1.39,'#527349')
 }
 art.level('land')
}
