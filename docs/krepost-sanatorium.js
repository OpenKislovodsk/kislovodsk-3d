// Mira 9. The southwest facade and the service wings follow the official
// aerial panorama. Block positions and orientations follow the mapped outlines.
// Ракурсы со стороны входа: https://www.kurort26.ru/sanatorium/kislovodsk/krepost_kislovodsk/gallery/
export const krepostBuildings=new Set([1758,1763,1769])
const wall='#e0dbce',cream='#f1eee1',stone='#b9b4a7',roof='#555e5b'
const glass='#53666a',deepGlass='#34484d',ivory='#f4f0e4'

function window(f,x,y,z,w,h,mullions=1){
 f.box(x,y,z,w+.14,h+.15,.12,ivory)
 f.box(x,y,z+.064,w,h,.045,glass)
 for(let i=1;i<=mullions;i++)f.box(x-w/2+i*w/(mullions+1),y,z+.096,.068,h,.046,ivory)
 f.box(x,y+h*.25,z+.097,w,.066,.047,ivory)
}

function frontBalconies(f,length,depth){
 const bays=8,step=length/bays,face=depth/2
 for(let i=0;i<=bays;i++){
  const x=(i-bays/2)*step
  f.box(x,21.9,face+.1,.23,28.6,.43,ivory)
 }
 for(let floor=0;floor<8;floor++){
  const base=8.35+3.45*floor
  f.box(0,base+.27,face+.48,length,.47,1.25,cream)
  for(let i=0;i<bays;i++){
   const x=(i+.5-bays/2)*step,span=step-.24
   window(f,x,base+1.39,face+.116,span-.46,1.91,3)
   f.box(x,base+.66,face+1.032,span,.53,.16,wall)
   f.box(x,base+.955,face+1.093,span,.082,.12,ivory)
   // The solid arch is above the opening; the visible glass sits deeper in the bay.
   const pieces=16,top=base+3.22
   for(let j=0;j<pieces;j++){
    const u=(j+.5)/pieces*2-1
    const bottom=base+1.60+.94*Math.sqrt(1-u*u)
    f.box(x+u*span/2,(top+bottom)/2,face+1.01,span/pieces+.007,top-bottom,.18,wall)
   }
   for(const s of [-1,1])f.box(x+s*span*.48,base+1.71,face+.65,.135,2.81,1.01,wall)
  }
 }
 f.box(0,37.23,face+.11,length,2.78,.3,wall)
 for(let i=0;i<8;i++)window(f,(i-3.5)*step,39.86,face+.16,step-.28,2.61,4)
}

function wing(art,height,x,z,a,length,depth,top,lower=false){
 const f=art.place(x,height(x,z),z,a)
 f.box(0,top/2-2,0,length,top+4,depth,wall)
 if(lower){
  f.box(0,top+.09,0,length+.5,.47,depth+.55,roof)
  f.box(length*.28,top+.38,0,length*.25,.33,depth*.54,'#767f75')
 }else{
  f.part('mansard',0,top+1.37,0,length+.72,3,depth+.6,roof)
 }
 for(const side of [0,1]){
  const front=f.frame(0,0,0,side*Math.PI)
  const count=Math.floor(length/3.65)
  for(let i=0;i<count;i++){
   const u=(i+.5-count/2)*length/count
   for(const y of [2.2,5.7,top-1.75])window(front,u,y,depth/2+.062,length/count-.42,1.63,2)
  }
  front.box(0,top-3.41,depth/2+.072,length,.23,.22,cream)
 }
 for(const side of [-1,1]){
  const end=f.frame(side*length/2,0,0,-side*Math.PI/2)
  end.box(0,top-2.19,.105,depth*.85,.24,.26,cream)
  for(let i=-2;i<=2;i++)for(const y of [3.85,top-1.64])window(end,i*depth*.16,y,.09,depth*.137,1.68,2)
 }
 return f
}

export function krepostSanatorium(art,height,name){
 art.level('spa',1800)
 art.identify(name)
 const x=-223.5,z=525,a=1.264,w=43.2,d=22.3
 const f=art.place(x,height(x,z),z,a)
 f.box(0,18.7,0,w,43.4,d,wall)
 f.box(0,2.55,0,w+.2,9.5,d+.21,stone)
 f.box(0,6.55,d/2+.54,w+.78,3.03,1.43,cream)
 f.box(0,8.05,d/2+.62,w+.92,.39,1.78,roof)
 for(let i=0;i<30;i++)window(f,(i-14.5)*1.406,6.51,d/2+1.27,1.32,2.16)
 frontBalconies(f,w,d)
 const rear=f.frame(0,0,0,Math.PI)
 for(let floor=0;floor<10;floor++)for(let col=0;col<13;col++){
  const x=(col-6)*3.16,y=8.93+floor*3.36
  window(rear,x,y,d/2+.065,2.57,2.06,2)
  rear.box(x,y-1.04,d/2+.41,2.83,.18,.78,cream)
 }
 for(const side of [-1,1]){
  const end=f.frame(side*w/2,0,0,-side*Math.PI/2)
  end.box(0,21.5,.06,d,.24,.19,cream)
  for(let floor=0;floor<10;floor++)for(const x of [-6.37,-2.19,2.19,6.37])
   window(end,x,7.18+floor*3.2,.11,1.7,1.83,1)
 }
 f.box(0,40.66,0,w+.62,.69,d+.53,cream)
 f.box(0,41.05,0,w+.33,.15,d+.28,roof)
 f.box(-13.15,42.18,-3.92,8.11,2.35,6.53,'#d6d6cb')
 f.box(-13.15,43.4,-3.92,8.34,.18,6.76,roof)
 for(const x of [-3.1,4,10])f.box(x,41.32,-4.36,2.15,.58,2.72,stone)
 f.box(15.3,42.4,0,8.4,.06,1.64,'#72665c')
 for(const x of [11.46,19.14])f.rod(x,41,0,x,44.06,0,.09,'#6a665d')
 f.sign(15.3,43.2,.08,7.7,1.19,'КРЕПОСТЬ','#a74633','#eee5d3',true)

 wing(art,height,-231,490,-.308,53.7,23.9,12.4)
 const pavilion=wing(art,height,-282,515,1.291,31.5,21.3,10.4,true)
 pavilion.sign(0,5.9,10.78,8.3,.8,'САНАТОРИЙ «КРЕПОСТЬ»','#6e4330','#f1e8d8',true)
 // Сад у юго-западного фасада. Красные цветники и голубые шары
 // выделяют подход к крыльцу на фоне светлой облицовки.
 for(const [x,z,w] of [[-254,529,12],[-248,540,9],[-266,542,11]]){
  const bed=art.place(x,height(x,z),z,1.26)
  bed.box(0,.11,0,w,.31,3.8,stone)
  bed.box(0,.29,0,w-.3,.21,3.5,'#567236')
  for(let i=0;i<w*2;i++)for(let j=0;j<5;j++){
   const tone=['#b72e2a','#d23826','#dc5030'][(i+2*j)%3]
   bed.part('hedge',.5*i-w/2+.28,.52,.64*(j-2),.61,.51,.75,tone)
  }
  for(const s of [-1,1])bed.part('orb',s*w*.29,.8,0,1.12,1.01,1.03,'#50949f')
 }
 const entry=art.place(-288,height(-288,533),533,-.27)
 entry.box(0,2.75,0,8.25,.34,4.44,roof)
 for(const x of [-3.74,3.74])entry.box(x,1.32,1.73,.29,2.8,.29,stone)
 entry.box(0,1.31,-1.93,4.42,2.62,.18,deepGlass)
 for(const x of [-2.1,0,2.1])entry.box(x,1.31,-1.81,.09,2.63,.08,ivory)
 art.identify(null)
 art.level('land')
}
