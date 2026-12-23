// Based on the mapped twin flights, two landings and the semicircular
// belvedere. Heights follow the local DEM, which smooths out the hill.
const {PI,sin,cos,abs,max}=Math
const stone='#e0c4a2',edge='#faebd0',base='#946f61',pool='#418a99',foam='#bcf0e6',iron='#354543'

function lamp(p){
 p.cyl(0,.36,0,.32,.82,iron)
 p.cyl(0,1.82,0,.105,3,iron)
 p.cyl(0,3.28,0,.53,.085,iron)
 p.part('cup',0,3.63,0,.45,.68,.45,'#ffe9bb',0,0,2)
 for(const side of [-1,1])p.rod(side*.12,3.3,0,side*.209,3.98,0,.04,iron)
 p.part('pyr',0,4.12,0,.67,.38,.67,iron)
 p.cyl(0,4.34,0,.065,.22,iron)
}
function fir(p,i){
 p.cyl(0,1,0,.27,2,'#6d5538')
 for(let k=0;k<8;k++){
  const w=(8-k)*.38+1
  p.part('spire',0,1.9+k*.83,0,w,3.58,w,k%2?'#2a5648':'#31634b',i+k)
  for(let j=0;j<6;j++){
   const q=p.frame(0,1.18+k*.83,0,j*PI/3+k*1.2)
   q.part('hedge',.33*w,.18,0,.53*w,.56,.28*w,k%2?'#37654c':'#477956',0,-.33)
  }
 }
}
function bloom(p,r,t,i){
 const x=sin(t)*r,z=cos(t)*r
 p.part('hedge',x,.14,z,.49,.34,.49,'#476531')
 p.part('hedge',x,.31,z,.42,.24,.42,['#db3f37','#fff1cf','#ffd265','#cf3d55'][i%4])
}
function bowl(p,i){
 p.cyl(0,-.26,0,5.9,1.19,base)
 p.cyl(0,.38,0,6.1,.18,edge)
 p.cyl(0,.49,0,5.54,.095,pool)
 p.part('cup',0,.96,0,.98,.9,.98,stone)
 p.part('cup',0,1.47,0,1.98,.34,1.98,edge)
 p.cyl(0,1.65,0,1.83,.06,'#6ec6cc')
 p.cyl(0,2.34,0,.067,1.59,foam)
 for(let n=0;n<18;n++){
  const q=p.frame(0,0,0,n*PI/9)
  q.rod(.91,1.65,0,1.15,1.47,0,.056,foam)
  q.rod(1.15,1.47,0,1.31,.55,0,.064,foam)
  q.part('orb',1.3,.55,0,.39,.09,.34,foam)
 }
 for(let n=0;n<44;n++)bloom(p,3.27,n*PI/22,(i+n%2))
}
export function staircase(studio,height){
 const centre=z=>560+(z-48)*.022
 const top=z=>height(centre(z),z)+.97
 const at=(x,y,z)=>studio.place(centre(z)+x,y,z,-.022)
 studio.level('public',3100)
 const risers=[18,16,16,16,16,16,12,10,12,12,12,14]
 const landings=[48,59,70,81,92,103,114,125,136,143,150,157,168]
 const spread=z=>z<70?1.93:z<81?1.93+(z-70)*.34:z<125?5.67:z<136?5.67+(z-125)*.29:z<157?8.86:8.86-(z-157)*.45
 for(let i=0;i<risers.length;i++){
  const a=landings[i],b=landings[i+1],steps=risers[i],w=(b-a-1.5)/steps
  const rise=(top(b)-top(a))/steps
  for(const side of [-1,1]){
   const width=i<2?3.86:3.55
   for(let n=0;n<steps;n++){
    const z=a+w*(n+.5),y=top(a)+(n+1)*rise
    const p=at(side*spread(z),y,z)
    p.box(0,-1,0,width+.06,2,w+.026,n%2?stone:'#e6cdb2')
    p.box(0,.013,-w*.41,width+.09,.049,.105,edge)
   }
   const end=at(side*spread(b),top(b),b)
   end.box(0,-1,-.745,width+.15,2,1.53,stone)
   for(const k of [-1,1]){
    if(k<0&&i<2)continue
    const x=z=>side*(spread(z)+k*width*.5)
    const p=at(x(a),top(a),a),q=at(x(b),top(b),b)
    const scene=studio.place(0,0,0)
    for(const [h,size,col] of [[-.23,.95,base],[.38,.49,stone],[.68,.52,edge]])
     scene.rod(...p.world(0,h,0),...q.world(0,h,0),size,col)
    p.box(0,-.22,0,.88,2.45,.88,stone)
    p.box(0,1.08,0,.99,.18,.99,edge)
    if(k===1&&i%2===0)lamp(p.frame(0,1.14,0))
    else p.part('orb',0,1.36,0,.52,.53,.52,edge)
   }
   studio.level('trees',1700)
   const tx=side*(i<8?10.44:13.22)
   if(side===-1||a<126||a>151)fir(at(tx,height(centre(a)+tx,a),a),i)
   for(let j=0;j<5;j++){
    const z=a+(b-a)*j/5,x=side*max(8.37,spread(z)+3.05)
    const p=at(x,height(centre(z)+x,z),z)
    p.part('hedge',0,.58,0,1.47,1.62,2.36,j%2?'#416431':'#537837')
    if(!j)p.part('orb',0,1.78,0,1.85,1.85,1.85,'#54823e')
   }
   studio.level('public',3100)
  }
 }
 // Lower circular fountains separated by clipped parterres.
 for(const [i,z] of [83,94,105,116].entries()){
  const p=at(0,top(z),z)
  const grade=(top(z+5)-top(z-5))*.1
  p.box(0,-1.21,0,7.22,2.42,11.03,'#607f3e',0,0,0,-Math.atan(grade))
  bowl(p,i)
  for(const s of [-1,1])for(let k=-4;k<=4;k++)bloom(p.frame(k*.75,grade*s*4.43,s*4.43),.05,k,i+1)
 }
 for(let j=0;j<3;j++){
  const z=126+j*1.52
  at(0,top(z),z).box(0,-.81,0,16+j*1.47,1.64,1.54,j%2?edge:stone)
 }
 // Upper stair flanks a broad succession of stone weirs rather than a ramp.
 for(let j=0;j<6;j++){
  const z=132+5*j,y=top(z)+.24,p=at(0,y,z)
  const w=12.7-abs(j-2)*1.49
  p.box(0,-.91,0,w+1.06,2,5.12,base)
  p.box(0,.1,0,w,.06,4.99,pool)
  for(const side of [-1,1]){
   p.box(side*(w/2+.27),.17,0,.61,.59,5.13,stone)
   p.box(side*(w/2+.27),.49,0,.72,.085,5.16,edge)
  }
  const drop=y-top(z-5)-.24
  p.box(0,.1,-2.49,w,.19,.45,edge)
  if(j)for(let k=-12;k<=12;k++){
   const x=k*w/31
   p.rod(x,.19,-2.43,x,.12-drop,-2.84,.145,k%3?'#80c9d2':foam)
   p.part('orb',x,.14-drop,-2.91,.54,.12,.48,foam)
  }
 }
 const crown=at(0,top(168)+.1,178)
 for(let k=0;k<3;k++)crown.cyl(0,-1.21+k*.17,0,22.3-k*.77,2.34,stone)
 crown.cyl(0,.34,0,18.57,.19,edge)
 for(let i=0;i<8;i++){
  const a=(i/7-.5)*PI
  const q=crown.frame(8.56*sin(a),.43,8.56*cos(a),-a)
  q.box(0,.12,0,1.32,.28,1.32,edge)
  q.cyl(0,3.26,0,.84,6.14,'#faf8e9')
  for(const [y,d,h] of [[.42,1.04,.26],[6.1,1,.16],[6.31,1.17,.21]])q.cyl(0,y,0,d,h,edge)
  q.box(0,6.49,0,1.39,.19,1.39,edge)
 }
 for(let i=0;i<56;i++){
  const a=((i+.5)/56-.5)*PI
  const p=crown.frame(8.56*sin(a),0,8.56*cos(a),-a)
  p.box(0,7.34,0,.605,.73,1.81,edge)
  p.box(0,7.83,0,.637,.25,2.14,'#fdf9ea')
  p.box(0,8,0,.624,.105,2.07,'#beb49f')
  p.box(0,7.41,-.926,.17,.33,.15,stone)
 }
}
