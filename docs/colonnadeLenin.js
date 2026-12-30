import * as T from './three.module.min.js'
import {terrainSurface} from './clearance.js?v=2125'

// Photo references: https://rutraveller.ru/place/157573
// Local +Z faces the square. The figure's right hand is on the lapel.
const bronze='#665444',dark='#4e4035',light='#78624d',granite='#805e54'
const foot=4.16
function sculpture(){
 const positions=[],indices=[]
 // Each section is [height, centre X, centre Z, half width, half depth].
 // The folds follow the changing sections instead of separate cylinders.
 function form(rows,fold=0){
  const n=24,first=positions.length/3
  for(const [y,x,z,w,d] of rows){
   for(let j=0;j<n;j++){
    const a=j*Math.PI*2/n
    const r=1+fold*(Math.cos(6*a+y*1.5)+.5*Math.cos(11*a-y*2.7))
    positions.push(x+w*r*Math.sin(a),y,z+d*r*Math.cos(a))
   }
  }
  for(let i=1;i<rows.length;i++)for(let j=0;j<n;j++){
   const a=first+(i-1)*n+j,b=first+(i-1)*n+(j+1)%n
   indices.push(a,b,a+n,b,b+n,a+n)
  }
  for(let j=2;j<n;j++){
   const end=first+(rows.length-1)*n
   indices.push(first,first+j,first+j-1,end,end+j-1,end+j)
  }
 }
 form([[1.42,0,-.08,.41,.24],[1.54,0,-.06,.43,.26],[1.89,0,-.01,.385,.247],
  [2.12,0,0,.37,.255],[2.44,0,0,.454,.28],[2.66,0,-.04,.47,.23],
  [2.74,0,-.04,.37,.19],[2.83,0,0,.16,.16]],.024)
 for(const s of [-1,1]){
  const step=-s
  form([[.1,.17*s,.23*step,.125,.14],[.22,.17*s,.23*step,.15,.17],
   [.29,.17*s,.21*step,.145,.16],[.58,.18*s,.16*step,.158,.172],
   [.9,.175*s,.12*step,.144,.163],[1.02,.18*s,.09*step,.165,.18],
   [1.38,.175*s,.02*step,.188,.22],[1.64,.17*s,0,.195,.22]],.041)
 }
 // The right elbow is bent forward. The other sleeve hangs by the hip.
 form([[1.97,-.55,.085,.147,.138],[2.09,-.56,.058,.158,.156],
  [2.23,-.55,.011,.159,.159],[2.48,-.49,-.031,.148,.169],
  [2.64,-.423,-.04,.139,.135],[2.72,-.38,-.05,.078,.09]],.036)
 form([[1.56,.52,.08,.103,.108],[1.67,.55,.03,.12,.133],[1.88,.59,-.04,.128,.13],
  [2.03,.595,-.05,.156,.149],[2.21,.565,-.04,.157,.16],[2.54,.47,-.04,.149,.149],
  [2.68,.41,-.045,.122,.132],[2.73,.38,-.04,.065,.09]],.032)
 // Tapered jaw, cheekbones and high forehead. The head turns slightly left.
 form([[2.72,0,0,.12,.135],[2.87,0,.02,.127,.15],[2.91,.018,.06,.142,.153],
  [3,.027,.054,.157,.171],[3.11,.035,.053,.188,.207],[3.17,.038,.05,.183,.202],
  [3.23,.036,.042,.174,.201],[3.32,.034,.032,.184,.208],[3.43,.03,.029,.157,.183],
  [3.5,.026,.035,.104,.125],[3.535,.02,.04,.032,.038]])
 const mesh=new T.BufferGeometry()
 mesh.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 mesh.setIndex(indices)
 mesh.computeVertexNormals()
 return mesh
}
function figure(p){
 const oval=(x,y,z,w,h,d,c=bronze)=>p.part('orb',x,y,z,w,h,d,c)
 const ridge=(a,b,w,c=bronze)=>p.rod(...a,...b,w,c)
 p.part('leninFigure',0,0,0,1,1,1,bronze)
 for(const s of [-1,1]){
  const z=-.23*s
  oval(.17*s,.093,z+.064,.292,.18,.459,dark)
  oval(.17*s,.105,z+.126,.281,.172,.393,bronze)
  ridge([.17*s,.048,z-.11],[.17*s,.048,z+.264],.08,dark)
  // Creases and the split of the open jacket.
  ridge([s*.17,1.43,.244],[s*.185,1.04,z*.4+.175],.021,light)
  ridge([s*.185,1.04,z*.4+.175],[s*.17,.26,z+.155],.017,bronze)
  ridge([s*.18,2.77,.129],[s*.33,2.56,.199],.093,light)
  ridge([s*.33,2.56,.199],[s*.11,2.12,.263],.095,light)
  ridge([s*.11,2.12,.25],[s*.23,1.45,.13],.037,bronze)
  ridge([s*.26,1.7,.136],[s*.402,1.71,.01],.042,bronze)
  oval(.035+s*.178,3.105,.071,.075,.144,.091,bronze)
  oval(.035+s*.081,3.205,.226,.113,.041,.067,dark)
  ridge([.035+s*.029,3.234,.249],[.035+s*.139,3.198,.201],.039,light)
  oval(.035+s*.07,3.179,.234,.071,.031,.036,bronze)
  oval(.035+s*.08,3.27,-.08,.222,.231,.212,dark)
 }
 // Tie, waistcoat, buttons and the raised right hand holding the coat.
 ridge([0,2.715,.169],[0,2.25,.281],.08,dark)
 for(let i=0;i<5;i++)oval(0,2.17-i*.118,.257,.044,.047,.044,light)
 ridge([-.552,2.01,.09],[-.415,2.18,.345],.247,bronze)
 oval(-.48,2.079,.216,.285,.285,.361,bronze)
 oval(-.325,2.228,.317,.218,.264,.245,bronze)
 oval(-.229,2.353,.298,.201,.236,.182,light)
 oval(.52,1.49,.118,.194,.241,.218,bronze)
 for(let i=0;i<4;i++){
  ridge([-.2,2.316+.034*i,.38],[-.254,2.314+.032*i,.366],.037,bronze)
  ridge([.445+i*.036,1.527,.185],[.44+i*.036,1.401,.159],.039,dark)
 }
 // The protruding nose, moustache and pointed beard give the profile its shape.
 oval(.048,3.138,.261,.082,.148,.114,bronze)
 oval(.043,3.065,.25,.184,.057,.071,dark)
 oval(.043,2.994,.207,.15,.155,.133,dark)
 p.part('spire',.046,2.942,.225,.137,.175,.135,dark,0,0,0,Math.PI)
}
export function colonnadeLenin(studio,ground,rec,height){
 studio.geometry('leninFigure',sculpture())
 studio.identify(rec.n)
 studio.level('land',1700)
 const p=ground.frame(0,0,0,-1.24)
 const slab=(y,w,h,d,c,z=0)=>p.box(0,y-h/2,z,w,h,d,c)
 // A low platform bridges the slope, with steps on the square side.
 slab(.13,10.4,1.55,7.6,'#84736b')
 const base=p.world(0,0,0)[1]
 const grade=(x,z)=>{
  const [u,,v]=p.world(x,0,z)
  return terrainSurface(height,u,v)-base
 }
 // Sloping approach to the existing promenade, sampled along the paving.
 const paving=new T.PlaneGeometry(4.72,9.3,8,18).rotateX(-Math.PI/2).translate(0,0,10.25)
 const points=paving.attributes.position
 for(let i=0;i<points.count;i++)points.setY(i,grade(points.getX(i),points.getZ(i))+.105)
 paving.computeVertexNormals()
 studio.geometry('leninPaving',paving)
 p.part('leninPaving',0,0,0,1,1,1,'#c9b9a5')
 slab(.36,9.72,.24,7.3,granite)
 slab(.61,9.32,.25,6.86,'#947065')
 slab(.83,8.96,.22,6.4,granite)
 slab(1.05,6.48,.22,5.88,'#926e63')
 const landing=grade(0,5.6)+.14
 const count=Math.ceil((1.14-landing)/.2)
 for(let i=0;i<count;i++){
  const top=landing+(1.14-landing)*(i+1)/count
  const edge=5.6-i*2.6/count
  slab(top,4.7,top-landing+.32,edge-2.8,granite,(edge+2.8)/2)
 }
 slab(1.14,6.6,.09,6.06,'#b59281')
 slab(1.3,2.76,.16,2.31,'#674943')
 slab(2.03,2.62,.73,2.21,granite)
 slab(2.24,2.55,.21,2.12,dark)
 slab(2.3,2.48,.06,2.09,light)
 slab(3.79,2.29,1.49,1.94,'#765449')
 for(const y of [2.95,3.59])slab(y,2.294,.015,1.945,'#bd9684')
 for(const s of [-1,1]){
  for(const x of [-.73,.73])p.box(x,3.27,s*.973,.015,.63,.006,'#b58c79')
  for(const x of [-.47,.47])p.box(x,1.65,s*1.108,.015,.68,.012,'#b58c79')
  for(const x of [-1.15,1.15])p.box(x,3.27,s*.315,.012,.63,.014,'#b58c79')
  for(let j=-5;j<=5;j++){
   const a=.42*j
   p.part('orb',j*.18,2.143+.05*Math.cos(a),s*1.069,.26,.075,.064,light,0,-s*a*.45)
  }
 }
 for(const s of [-1,1]){
  for(const x of [-.53,.53]){
   p.box(x,2.63,s*.975,.015,.63,.01,'#b58c79')
   p.box(x,3.69,s*.975,.015,.19,.01,'#b58c79')
  }
 }
 p.part('mansard',0,3.9,0,2.15,.22,1.83,'#89655a')
 slab(foot,1.52,.15,1.26,dark)
 p.sign(0,3.27,.977,1.39,.32,'В. И. ЛЕНИН','#efce8b','#765449',true)
 figure(p.frame(0,foot,0))
 studio.level('trees',750)
 for(const s of [-1,1]){
  for(let j=0;j<10;j++){
   const x=s*(2.82+j*.32),z=4.05
   p.part('hedge',x,grade(x,z)+.34,z,.63,.86,.72,j%2?'#3f6936':'#4c7438')
  }
 }
 studio.identify(null)
 Object.assign(rec,{top:7.7,a:1.24,p:.15,r:42,alias:'Памятник Ленину Колоннада площадь Ленина'})
}
