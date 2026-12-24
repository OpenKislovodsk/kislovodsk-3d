// Trading House of N. Ter-Pogosov, Prospekt Mira 12. OSM footprint;
// facade details follow the post-restoration street photographs.
export const pioneersBuilding=2286
export const pioneersView=[-435,419,30,1.52,.12]
export const pioneersName='Дом пионеров · торговый дом Тер-Погосова'

export function pioneersHouse(art,height){
 const [x,z]=pioneersView
 const base=Math.max(height(-424,404),height(-421,434))
 const stone='#a29584',wall='#e7d8ba',edge='#f0e3c7',rail='#303637',roof='#696561'
 art.level('public',850)
 art.identify(pioneersName)
 const f=art.place(x,base,z,-1.646)
 f.box(0,1.4,0,35.8,2.9,20.9,stone)
 f.box(0,-2.2,0,35.8,4.4,20.9,stone)
 f.box(0,6.2,0,35.8,6.8,20.9,wall)
 f.part('mansard',0,10.3,0,36.4,1.8,21.55,roof)
 for(const [h,w,d] of [[2.93,.19,.29],[6.29,.16,.19],[9.15,.11,.19],[9.55,.36,.53]]){
  f.box(0,h,0,35.85+d,w,20.93+d,h<3?stone:edge)
 }
 const front=10.48
 function window(frame,x,y,z,w,h){
  frame.box(x,y,z,w+.26,h+.25,.105,edge)
  frame.box(x,y,z+.08,w,h,.045,'#37464d')
  frame.box(x,y,z+.11,.062,h,.035,'#e1cab0')
  frame.box(x,y+h*.22,z+.11,w,.06,.035,'#e1cab0')
  frame.box(x,y-h/2-.05,z+.14,w+.32,.12,.35,edge)
 }
 for(const u of [-14.1,-9.4,-4.7,0,4.7,9.4,14.1]){
  for(const y of [4.71,7.76])window(f,u,y,front,1.68,2.21)
  if(u!==4.7)window(f,u,1.63,front,2.78,1.98)
 }
 for(const u of [-16.8,-11.75,-7.05,-2.35,2.35,7.05,11.75,16.8])
  f.box(u,6.15,front,.29,6.11,.22,edge)
 for(const u of [-9.4,0,9.4])for(const y of u===0?[3.43,6.48]:[6.48]){
  f.box(u,y,front+.6,3.2,.2,1.39,stone)
  f.box(u,y+.92,front+1.24,3.15,.055,.08,rail)
  for(const side of [-1,1]){
   f.box(u+side*1.54,y+.92,front+.63,.055,.055,1.29,rail)
   f.rod(u+side*1.06,y-.13,front+1.09,u+side*1.06,y-.63,front-.01,.075,rail)
  }
  for(let j=-8;j<=8;j++){
   const a=u+j*.18
   f.box(a,y+.48,front+1.24,.034,.85,.043,rail)
   if(j%2===0){
    f.rod(a-.071,y+.47,front+1.25,a+.071,y+.65,front+1.25,.028,rail)
    f.rod(a-.071,y+.65,front+1.25,a+.071,y+.47,front+1.25,.028,rail)
   }
  }
 }
 f.box(4.7,1.46,front+.04,2.28,2.94,.18,'#b0a18d')
 f.box(4.7,1.35,front+.15,1.62,2.7,.11,'#49362a')
 for(const u of [4.32,5.08])for(const y of [.55,1.24,1.98])
  f.box(u,y,front+.22,.47,.52,.035,'#5d4533')
 f.box(4.7,.07,front+.5,2.19,.14,.94,stone)
 f.sign(7.1,2.31,front+.16,1.9,.35,'Дом пионеров',edge,'#563f36',true)
 for(const side of [-1,1]){
  const end=f.frame(side*17.9,0,0,-side*Math.PI/2)
  for(const u of [-6.7,0,6.7])for(const y of [4.71,7.76])window(end,u,y,.02,1.45,2.13)
 }
 art.identify(null)
}
