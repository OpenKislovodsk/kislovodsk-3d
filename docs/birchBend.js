// Approximate street-edge details from 2025 panoramas. Keep the narrow lane unstriped.
export function libraryBays(){
 return Array.from({length:5},(_,i)=>[-324-i*3.15,141.4+i*1.155,-.59,2])
}
export function paintBend(c,r,real){
 c.save()
 c.lineCap='butt';c.lineJoin='round'
 function line(a,w,col,dash=[]){
  c.beginPath()
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.strokeStyle=col;c.lineWidth=w;c.setLineDash(dash);c.stroke()
 }
 const stone='#cfbfa9',white='#fff9ec'
 line([-319,141,-339,148.4],6,real?'#68676a':'#898d91')
 line([-318,145,-338,152.4],1.9,stone)
 line([-619,639,-603,619,-588,602,-571,587,-559,579,-542,574,-535,574],2,stone)
 line([-613,644,-596,624,-581,608,-567,594,-555,587,-542,582,-529,581,-517,584],1.8,stone)
 line(r[1390][2].slice(4,18),.17,white)
 line([-542,578,-529,577],.17,white,[1,.7])
 line(r[2972][2].slice(0,4),.17,white)
 line(r[2972][2].slice(2),.17,white,[1,.7])
 c.restore()
}
export function birchBend(art,h){
 art.level('land',560)
 const at=(x,z,a=0)=>art.place(x,h(x,z),z,a)
 const iron='#423d38',cream='#f4e3c6',red='#c93b30'
 function edge(x,z,u,v,wall){
  const n=Math.ceil(Math.hypot(u-x,v-z)/1.8)
  for(let i=0;i<n;i++){
   const a=x+(u-x)*i/n,b=z+(v-z)*i/n,dx=(u-x)/n,dz=(v-z)/n
   const p=at(a,b),dy=h(a+dx,b+dz)-h(a,b)
   p.rod(0,.97,0,dx,.97+dy,dz,.07,iron)
   p.rod(0,.24,0,dx,.24+dy,dz,.075,iron)
   p.cyl(0,.46,0,.065,1.06,iron)
   for(const s of [0,1])p.rod(0,.25+s*.7,0,dx,.95-s*.7+dy,dz,.034,iron)
   if(wall)p.rod(0,-.12,0,dx,-.12+dy,dz,.58,'#978974')
  }
 }
 for(const s of [-1,1])edge(-553+2*s,369+2.5*s,-561+2*s,375.4+2.5*s,true)
 edge(-549,584,-529,580.6,true)
 edge(-529,580.6,-518,583,true)
 edge(-558,579,-547,575,false)
 for(const [x,z] of [[-559,365],[-565,371],[-562,382],[-607,636],[-598,625],[-589,615],[-578,606],[-569,597],[-563,593],[-557,590],[-551,588],[-549,570],[-553,569]]){
  const p=at(x,z)
  p.cyl(0,2.45,0,.38,5.3,'#665445')
  for(let j=0;j<3;j++)p.part('hedge',j*.5-.5,5+j*1.8,0,4-j*.55,5.8,3.8,j===1?'#46602c':'#607d38')
  p.part('hedge',0,.4,0,1.7,1,1.5,'#617d42')
 }
 // Street fronts along existing building edges, local +Z faces the road.
 function front(x,z,u,v,col,label,floors,balcony=false){
  const width=Math.hypot(u-x,v-z),p=at((u+x)/2,(v+z)/2,Math.atan2(v-z,u-x))
  const n=Math.floor(width/3.3)
  p.box(0,1.5*floors-.35,.065,width,3*floors+.7,.16,col)
  p.box(0,3*floors-.1,.2,width,.21,.41,cream)
  for(let i=0;i<n;i++){
   const a=width*((i+.5)/n-.5)
   for(let j=0;j<floors;j++){
    const y=j*3+1.46
    p.box(a,y,.19,1.62,2,.12,cream)
    p.box(a,y,.27,1.35,1.78,.08,'#46535a')
    p.box(a,y,.32,.065,1.78,.06,cream)
    p.box(a,y+.45,.32,1.4,.065,.06,cream)
    if(j&&balcony){
     p.box(a,y-.98,.79,2.55,.13,1.2,iron)
     p.box(a,y-.1,1.33,2.55,.06,.06,iron)
     for(let k=-7;k<=7;k++)p.cyl(a+k*.175,y-.52,1.33,.037,.86,iron)
    }
   }
  }
  p.box(0,1.1,.42,1.5,2.52,.16,'#714e38')
  p.box(0,1.45,.53,1.18,1.46,.065,'#334853')
  p.sign(0,2.63,.56,Math.min(width*.8,5),.59,label,cream,balcony?'#813966':'#4a4937')
 }
 front(-597,630,-615,649,'#e4c184','WILDBERRIES',2,true)
 front(-580,611,-597,630,'#d8b58b','САНТЕХНИКА',2)
 front(-592,599,-576,588,'#a59275','18',2)
 front(-575,586,-557,573,'#bb7666','16',1)
 const bakery=at(-539,568,-.11)
 bakery.box(0,1.32,0,9,3.8,6,'#62917b')
 bakery.box(0,3.27,0,9.45,.22,6.35,iron)
 front(-543.15,571.48,-534.2,570.49,'#62917b','ПЕКАРНЯ',1)
 front(-532,562,-507,576,'#d4bf9c','КОФЕЙНЯ',2)
 front(-487,585,-479,590,'#b78752','ХАНТ',1)
 for(const x of [-484,-482,-480]){
  const chimney=at(x,584)
  chimney.box(0,5.15,0,.66,4,.66,iron)
  chimney.box(0,7.17,0,.8,.12,.8,iron)
 }
 const garage=at(-615,631,-.88)
 garage.box(0,1.7,0,6,4,5,'#a89579')
 garage.box(0,1.4,2.54,4.5,3,.13,'#2b5270')
 garage.part('mansard',0,4.4,0,6.5,1.55,5.5,'#76695d')
 garage.sign(0,3.36,2.58,5,.51,'АВТОМОБИЛЬНЫЕ КРАСКИ')
 const sign=at(-583,608,.8)
 sign.cyl(0,1.4,0,.075,2.85,cream)
 for(const [w,c,d] of [[.53,red,.05],[.42,cream,.1]]){
  sign.box(0,2.53-w*.57,d,2*w,.07,.04,c)
  for(const s of [-1,1])sign.rod(s*w,2.53-w*.57,d,0,2.53+w*1.16,d,.08,c)
 }
 sign.cyl(0,2.68,.16,.12,.12,iron)
 for(const s of [-1,1])sign.rod(0,2.52,.16,s*.14,2.36,.16,.05,iron)
 const p=at(-528,581,1.65)
 p.cyl(0,1.62,0,.078,3.32,iron)
 for(const [w,c,d] of [[.72,cream,.06],[.57,'#f6bd34',.1]])p.box(0,3.1,d,w,w,.055,c,0,Math.PI/4)
 for(const [w,c,d] of [[.8,red,.08],[.65,cream,.13]])p.part('cyl',0,2.19,d,w,.05,w,c,0,0,0,Math.PI/2)
 p.box(.09,2.12,.18,.06,.32,.04,iron)
 p.box(-.04,2.27,.18,.31,.06,.04,iron)
 for(const s of [-1,1])p.rod(-.2,2.27,.19,-.09,2.27+s*.11,.19,.05,iron)
 p.rod(-.24,2.45,.23,.24,1.93,.23,.075,red)
 art.level('land')
}
