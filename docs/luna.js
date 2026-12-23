// Narrow gravel driveways. Keep the source axes intact for the survey IDs.
export const lunaLane=id=>id===597||id===598||id===1019
const end=[-763,33,-736,36.58]
export function lunaWalks(map){
 const r=map.r.slice(),p=map.p.slice()
 for(const id of [597,598,1019]){
  const [,name,a]=r[id]
  r[id]=[0,name,a]
  p.push([2.3,name,id===1019?end:a])
 }
 p.push([1.65,'',steps])
 return {...map,r,p}
}
function offset(a,d){
 const line=[]
 for(let i=0;i<a.length;i+=2){
  const prev=Math.max(0,i-2),next=Math.min(a.length-2,i+2)
  const dx=a[next]-a[prev],dz=a[next+1]-a[prev+1],k=d/Math.hypot(dx,dz)
  line.push(a[i]-k*dz,a[i+1]+k*dx)
 }
 return line
}
export function addLuna(add,r){
 add(steps,'#a79984',2.4)
 const lane=r[597][2],cross=r[598][2]
 for(const a of [lane,cross,end]){
  add(a,'#837657',4.65)
  add(a,'#af9c80',4.08)
 }
 for(const a of [lane,cross,end]){
  add(a,'#beac94',3.51)
  for(const side of [-1,1])add(offset(a,side*.85),'#a0907a',.57)
 }
 for(const a of [[-1185.4,-.4,-1181,0],[-1171.4,40,-1164.1,37],[-851,7,-850,3.2],[-1024,-4,-1025,-8]]){
  add(a,'#b4a389',3.76)
 }
 // Small gravel shoulder at the veranda.
 add([-1031,-3,-1022,.2],'#a99880',2.87)
}

// A pedestrian stair descends to Chkalova beside the garage.
// Interpolate the risers from the terrain, leaving a landing at the street.
const steps=[-742,36,-739,32.5,-733,32.6,-730,36.8,-665,45.5]
export function lunaSteps(art,h){
 art.level('land',340)
 const t=Math.atan2(8.7,65)
 const z=x=>36.8+(x+730)*8.7/65
 for(let i=0;i<130;i++){
  const x=-729.75+i*.5,v=z(x)
  const q=art.place(x,h(x,v),v,t)
  q.box(0,-.097,0,.513,.426,2.38,i%4?'#b8ac96':'#aea18c')
  q.box(.237,.115,0,.054,.014,2.36,'#e0d6be')
  if(i%4===0){
   const X=x+.75,Z=z(X)
   const f=art.place(X,h(X,Z),Z,t)
   f.box(0,.71,-1.44,2.04,2.82,.4,'#938062')
   f.box(0,2.17,-1.44,2.05,.125,.52,'#baab92')
   f.cyl(-.75,.5,1.07,.064,1.35,'#454138')
   f.rod(-.75,1.19,1.07,1.27,1.19+h(x+2,z(x+2))-h(x,v),1.07,.076,'#454138')
  }
  if(i%12===4){
   const f=art.place(x,h(x,v-3.9),v-3.9,t)
   f.cyl(0,2.21,0,.24,5.3,'#584535')
   f.part('hedge',0,5,0,5.45,6.8,5.35,i%24===4?'#45602e':'#5c7436')
  }
 }
 art.level('land')
}
