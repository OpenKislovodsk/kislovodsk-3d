// Approximate kerb offsets from 2025 street views. X increases toward Sanatornaya.
const {sin,cos,PI}=Math
const east=x=>-69+(x-819)*37/135
const centre=x=>-126+(x-608)*43/161
export function herzenBays(){
 const bays=[[533,-145.7,PI/2,0],[539,-145.8,PI/2,0],[545,-145.8,PI/2,0],[551,-145.3,1.31,0],[557,-143.6,1.31,0]]
 for(let i=0;i<6;i++){
  const x=617+i*3
  bays.push([x,centre(x)-5.85,PI-.26,2])
 }
 for(const x of [829,835,853,859,865,871,877,898,904,910,916,922,928,934,940])
  bays.push([x,east(x)-3.25,1.303,0])
 return bays
}
export function herzenLamp(x,z){
 if(x>411&&x<576&&Math.abs(z-Math.max(-141,-55-(x-401)*76/116))<6)return true
 return x>611&&x<949&&Math.abs(z-(x<819?centre(x):east(x)))<6
}
export function paintHerzen(c,r,real){
 const stone='#cdbda6',asphalt=real?'#606267':'#898d91'
 c.save()
 c.lineCap='butt';c.lineJoin='round'
 function stroke(a,width,color,dash=[]){
  c.beginPath()
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.lineWidth=width;c.strokeStyle=color;c.setLineDash(dash);c.stroke()
 }
 stroke([411,-69,512,-135],5.8,stone)
 stroke([416,-59,519,-126],3.15,stone)
 stroke([409,-60.2,510,-126.4],.16,'#fff7e3')
 stroke([530,-147.6,549,-148,567,-143],5.4,stone)
 stroke([529,-143.6,548,-144.9,562,-141.1],4.8,asphalt)
 stroke([550,-140.72,571,-134.84],.16,'#fff7e3')
 stroke([613,-130,635,-124],7.3,asphalt)
 stroke([608,-135,644,-125.4,802,-83],2.7,stone)
 stroke([642,-111.4,666,-105,670,-94],2.6,stone)
 stroke([669,-110,665,-95],6,asphalt)
 stroke([677,-99.7,801,-66.7],2.45,stone)
 stroke([826,east(826)-3.1,944,east(944)-3.1],3.4,asphalt)
 stroke([827,east(827)+6.2,910,east(910)+6.2],2.15,stone)
 stroke([919,east(919)+5,939,east(939)+5],4.6,stone)
 stroke([946,-28,958,-25],3.4,stone)
 c.restore()
}
const white='#fff9ed',red='#c93930',blue='#204e94',iron='#485254'
export function herzen(art,height){
 art.level('land',560)
 function post(x,z,a){
  const p=art.place(x,height(x,z),z,a)
  p.cyl(0,1.45,0,.07,3,iron)
  return p
 }
 function disk(p,y,z,d,col){p.part('cyl',0,y,z,d,.05,d,col,0,0,0,PI/2)}
 function noStop(p){
  disk(p,2.62,.04,.83,red)
  disk(p,2.62,.084,.68,blue)
  for(const s of [-1,1])p.box(0,2.62,.13,.75,.071,.035,red,0,s*PI/4)
  p.box(0,2,.04,.78,.31,.08,white)
  p.box(.12,1.99,.1,.33,.085,.04,iron)
  p.rod(-.3,1.94,.1,-.17,2.09,.1,.04,iron)
  p.rod(-.17,2.09,.1,.05,2.06,.1,.04,iron)
 }
 const entry=post(950,-37.7,-1.31)
 disk(entry,2.61,.06,.86,white)
 disk(entry,2.61,.1,.8,red)
 entry.box(0,2.61,.14,.62,.166,.04,white)
 for(const x of [809,949])for(const side of x===809?[-1,1]:[1])noStop(post(x,east(x)+side*3.65,-1.31))
 for(const [x,z,a] of [[601,-132,-1.31],[570,-131,1.83]]){
  const p=post(x,z,a)
  for(const [w,col,d] of [[.5,red,.05],[.39,white,.09]]){
   p.box(0,3,d,w*2,.09,.04,col)
   for(const s of [-1,1])p.rod(s*w,3,d,0,3-.87*w/.5,d,.095,col)
  }
 }
 for(const [x,z,a] of [[578,-149,.27],[593,-116,3.41]]){
  const p=post(x,z,a)
  for(const [w,col,d] of [[.75,white,.04],[.59,'#ffca35',.09]])p.box(0,2.65,d,w,w,.047,col,0,PI/4)
 }
 for(const [x,z,a] of [[529,-147,1.5],[636,-125,-1.31],[894,-54,1.83]])post(x,z,a).sign(0,2.64,.07,.76,.86,'P',white,blue)
 for(let j=0;j<7;j++){
  const x=941+j*1.8,z=east(x)-5.3
  art.place(x,height(x,z),z).part('orb',0,.03,0,.53,.59,.53,'#ae9480')
 }
 art.level('land')
}
