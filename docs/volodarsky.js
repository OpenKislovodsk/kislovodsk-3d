// Local axes: along Volodarskogo from the Cascade junction, then back
// east past the construction site. Positive offset is on the right.
function point(a,start,end,key,d,vertical=false){
 const axis=vertical?1:0,sign=Math.sign(a[end+axis]-a[start+axis])
 let j=start
 while(j+2<end&&sign*(key-a[j+2+axis])>0)j+=2
 const dx=a[j+2]-a[j],dz=a[j+3]-a[j+1],length=Math.hypot(dx,dz)
 const t=(key-a[j+axis])/(vertical?dz:dx)
 return [a[j]+dx*t-dz*d/length,a[j+1]+dz*t+dx*d/length,Math.atan2(dz,dx)]
}
function axes(r){
 const a=r[156][2],b=r[67][2]
 return {
  north:(x,d)=>point(a,0,18,x,d),
  bend:(z,d)=>point(a,18,24,z,d,true),
  east:(x,d)=>point(a,30,48,x,d),
  avenue:(z,d)=>point(b,0,20,z,d,true)
 }
}
export function volBays(r){
 const {north,bend,east,avenue}=axes(r),bays=[]
 function row(site,from,to,step,d,cross=false){
  for(let i=from;i<=to;i+=step){
   const [x,z,t]=site(i,d)
   bays.push([x,z,(cross?0:Math.PI/2)-t,cross?2:0,'hillside'])
  }
 }
 row(north,499,531,6.35,-4.33)
 row(north,424,447,3.1,-5.88,true)
 row(north,438,445,6.35,4.37)
 row(north,458,466,6.35,4.37)
 row(bend,115,133,6.1,4.41)
 row(east,472,536,6.3,4.44)
 row(east,574,586,3.1,6.07,true)
 row(east,596,635,6.32,-4.41)
 row(avenue,-111,-6,6.5,4.62)
 row(avenue,8,15,6.5,4.62)
 row(avenue,-99,-81,6.3,-4.61)
 row(avenue,-67,-57,6.3,-4.61)
 row(avenue,-44,-6,6.3,-4.61)
 row(avenue,9,15,6.3,-4.61)
 return bays
}
const walks=[
 [535,53,499,55,474,57,452,60,442,61,420,63,411,62],
 [544,18,544,3,543,-17,546,-33,552,-53,559,-75,569,-111,576,-122],
 [564,20,564,0,563,-16,566,-29,572,-49,579,-72,591,-116],
 [543,37,533,38,474,42,453,44,421,46,397,50],
 [339,109,337,130,336,144,340,153,350,158,426,168,457,177,492,187,534,203],
 [585,205,607,197,628,195,643,197]
]
export function volPaths(map){
 const r=map.r.slice(),p=map.p.slice()
 for(const id of [156,67]){
  const [w,,a]=r[id]
  r[id]=[w,'',a]
 }
 // Replace generated walks inside the new parking strips; retain the
 // original endpoints of paths that also serve an adjoining street.
 p[1012]=[2,'',[451,46,443,45,435,47,394,50,377,67,326,92,325,108,323,115,323,134,326,140,326,146,327,162,330,165]]
 p[1181]=[2,'',[452,59,442,61,420,63,410,61,...p[1181][2].slice(4,36),591,194,594,185,608,182,628,181,642,184,644,192]]
 p[2438]=[2,'',[...p[2438][2].slice(0,-4),531,39,472,43,456,44,451,46]]
 for(const a of [walks[0].slice(0,10),walks[1],walks[2],walks[5]])p.push([1.65,'',a])
 return {...map,r,p}
}
export function paintVol(c,r,real,fine){
 const asphalt=real?'#686869':'#86888b',paving=real?'#bda58c':'#dec8af'
 const {east,avenue}=axes(r)
 c.save();c.lineJoin='round';c.lineCap='butt';c.setLineDash([])
 function stroke(a,w,col){
  c.beginPath()
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.strokeStyle=col;c.lineWidth=w;c.stroke()
 }
 function strip(site,from,to,d,w,col){
  const a=[]
  for(let i=from;i<=to;i++)a.push(...site(i,d).slice(0,2))
  stroke(a,w,col)
 }
 for(const [i,a] of walks.entries())stroke(a,i===1||i===2?2.65:1.95,i===2?'#ad7866':paving)
 strip(avenue,-111,-12,-6.75,1.48,'#718a47')
 strip(east,463,531,-4.18,2.31,paving)
 strip(east,354,452,-4.23,2.36,'#bea382')
 stroke([325,110,325,133],2.5,paving)
 stroke([414,59,444,57,475,55],6.82,paving)
 stroke([566,214,578,208,592,202],12.8,asphalt)
 stroke([598,197,608,192,626,190,642,192],5.5,asphalt)
 for(const [x,z,a,k] of volBays(r)){
  c.save();c.translate(x,z);c.rotate(-a)
  c.fillStyle=asphalt;c.fillRect(k?-1.66:-1.78,-3.32,k?3.32:3.56,6.64)
  c.restore()
 }
 // Preserve the driving surface at the three driveways across the footways.
 for(const id of [3064,3067,3068])stroke(r[id][2],3.4,asphalt)
 const a=r[156][2]
 stroke(a.slice(4,20),5.42,asphalt)
 c.setLineDash([2.86,4.3])
 stroke(a.slice(4,18),.14,'#eee9d9')
 c.setLineDash([])
 const b=r[67][2]
 stroke(b.slice(4,18),5.46,asphalt)
 stroke(b.slice(10,18),.15,'#f4efdf')
 c.setLineDash([1,1.6]);stroke(b.slice(8,12),.15,'#f4efdf')
 c.setLineDash([])
 // Transverse storm drain at the low point of the hairpin.
 c.translate(348,100.15);c.rotate(-.511)
 c.fillStyle='#393e41';c.fillRect(-.24,-2.75,.48,5.5)
 if(fine){
  c.fillStyle='#94928b'
  for(let j=0;j<41;j++)c.fillRect(-.24,-2.73+j*.134,.48,.046)
 }
 c.restore()
}
export function volEast(art,h,r){
 const {east,avenue,north}=axes(r),iron='#333c3b',blue='#24529c',white='#fffbee',red='#c53932'
 function at([x,z,t]){return art.place(x,h(x,z),z,t)}
 art.level('land',510)
 // White pierced block wall, stepped along the grade, with overhanging ivy.
 for(let i=0;i<23;i++){
  const x=462+i*2.61,[u,v,t]=east(x,-5.78),[w,q]=east(x+2.61,-5.78)
  const p=art.place(u,h(u,v),v,t),l=Math.hypot(w-u,q-v),dy=h(w,q)-h(u,v)
  const y=2.01+dy*.5
  p.box(l/2,y*.5-.21,0,l+.03,y+.42,.26,i%2?'#d9d7c5':'#d0d0bf')
  p.box(l/2,y,0,l+.04,.11,.34,'#b6b3a1')
  p.box(0,1,0,.31,2.37,.36,'#eee8d6')
  for(const z of [.66,1.43])p.box(.44,z+dy/2,.141,.21,.081,.022,'#726f62')
  if(i%3===1)p.part('hedge',l*.4,1.85,.21,1.05,1.49,.48,'#648036')
 }
 function tree(x,d,pine=false){
  const p=at(east(x,d)),y=7.55+Math.sin(x*1.7)*1.61
  p.cyl(0,y*.38,0,.34,y*.85,'#584538')
  if(pine){
   for(let k=0;k<7;k++){
    const l=5.42-k*.66
    p.part('spire',0,y*.48+k*1.18,0,l,4.32,l,k%2?'#28503b':'#36583e')
   }
  }else{
   for(const s of [-1,1]){
    p.rod(0,2.88,0,s*1.86,y-.58,.85*s,.203,'#574637')
    p.part('stone',1.69*s,y-.7,s*.8,5.63,5.17,5.75,s===1?'#56783b':'#426831')
   }
   p.part('stone',0,y+1.13,0,6.23,5.31,5.88,'#6c8b47')
  }
 }
 art.level('trees',730)
 for(let x=468;x<530;x+=5){
  tree(x,-8.49,x%4===0);tree(x,8.32,x%3===0)
  at(east(x,-6.54)).part('hedge',0,2.35,0,6.4,2.31,2.81,'#597a32')
 }
 for(let x=478;x<550;x+=7)tree(x,15.34,true)
 for(let x=597;x<644;x+=5){
  tree(x,-8.24,x%3===0);tree(x,7.14,x%4===0)
  at(east(x,5.9)).part('hedge',0,1.55,0,7.1,3.8,3.3,'#396030')
 }
 for(const x of [532,539,545,554,574,581,589])tree(x,12.66,x%2===0)
 for(const x of [541,550,578,584])tree(x,-12.32,true)
 art.level('lamps',550)
 for(const x of [477,504,524,553,589,624]){
  const p=at(east(x,x===553?-4.15:6.56))
  p.cyl(0,2.27,0,.12,4.84,iron)
  p.cyl(0,.32,0,.27,.89,iron)
  p.part('cup',0,4.84,0,.54,.59,.54,'#fbf0c7',0,0,1)
  p.part('spire',0,5.29,0,.71,.37,.71,iron)
 }
 art.level('land',470)
 function post([x,z,t],reverse=false){
  const p=art.place(x,h(x,z),z,t+(reverse?-1:1)*Math.PI/2)
  p.cyl(0,1.44,0,.074,3.06,'#757777')
  return p
 }
 for(const [pos,flip] of [[east(573,8.91),false],[avenue(14,6.42),false],[avenue(-81,-6.64),true],[north(467,6.19),false]]){
  post(pos,flip).sign(0,2.57,.085,.74,.9,'P',white,blue,true)
 }
 for(const [pos,flip] of [[east(562,-4.6),false],[east(592,4.2),true],[north(339,-3.85),true],[avenue(-54,6.57),false]]){
  const p=post(pos,flip)
  for(const [z,d,col] of [[.07,.758,red],[.11,.635,blue]])p.part('cyl',0,2.5,z,d,.038,d,col,0,0,0,Math.PI/2)
  for(const s of [-1,1])p.box(0,2.5,.14,.66,.068,.036,red,0,s*Math.PI/4)
  p.box(0,1.93,.074,.64,.23,.054,white)
  p.box(0,1.93,.115,.43,.041,.022,iron)
 }
 for(let x=542;x<559;x+=2.4){
  const p=at(east(x,-3.52))
  p.cyl(0,.32,0,.123,.82,iron);p.cyl(0,.63,0,.148,.058,'#d3b16e')
 }
 art.level('land')
}
