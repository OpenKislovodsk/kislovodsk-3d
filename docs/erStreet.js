// Southern Yermolova, from Kabardinskaya uphill. All offsets are to
// the right of travel. Easting locates sites on the first winding part.
const {atan2,cos,sin,PI,hypot}=Math
function at(r,n,d=0){
 const k=n<0?0:1,a=r[k?3138:166][2]
 let i=2
 while(i<a.length-2&&(k?a[i+1]<n:a[i]>n))i+=2
 const dx=a[i]-a[i-2],dz=a[i+1]-a[i-1],t=atan2(dz,dx)
 const u=(n-a[i+k])/(k?dz:dx)
 return [a[i]+u*dx-d*sin(t),a[i+1]+u*dz+d*cos(t),t]
}
const point=(...args)=>at(...args).slice(0,2)
export const erWall={6135:'#76716e',6099:'#a95640',14954:'#b96348',6168:'#b6aa95',16618:'#a69c90',16617:'#9c968b',6141:'#afa89a',6138:'#9f9b90',6186:'#888680',16609:'#e0af96',6180:'#dcaa90',3587:'#d1b27d',3588:'#d1b27d',6178:'#dec89d',6194:'#a99c7f'}
export const erRoof={6135:'#77706b',6099:'#69534a',6168:'#858884',16618:'#858884',16617:'#858884',6141:'#858884',6186:'#93928d',16609:'#6d6258',6180:'#6d6258',3587:'#868279',3588:'#868279'}
export function prepareEr(map,city){
 for(const i of [6186,16609,3587,3588,6178]){
  city.b[i][1]=6.8;city.b[i][2]=2
 }
}
export function erBays(r){
 // Retain just the gravel apron where the elevation grid slopes over 29%.
 return [[-891,4.32],[-898,4.32],[-905,4.32],[1424,-4.5]].map(([n,d])=>{
  const [x,z,t]=at(r,n,d)
  return [x,z,(d>0?PI/2:-PI/2)-t,0,'hillside']
 })
}
const bins=[[-796,4.13],[-964,-4.36],[1332,4.23],[1511,-4.34]]
function strip(r,a,b,d){
 const p=[]
 for(let n=a;n<b;n++)p.push(...point(r,n,d))
 return p.concat(point(r,b,d))
}
const walks=r=>[strip(r,-776,-743,-3.77),strip(r,-943,-917,3.77)]
export function erWalks(map){
 const r=map.r.slice(),p=map.p.slice()
 r[166]=[r[166][0],'',r[166][2]]
 for(const a of walks(r))p.push([1.23,'',a])
 return {...map,r,p}
}
export function paintEr(c,r,real,fine){
 c.save();c.setLineDash([]);c.lineJoin='round';c.lineCap='butt'
 function line(a,w,col){
  c.beginPath()
  for(let j=0;j<a.length;j+=2)c.lineTo(a[j],a[j+1])
  c.lineWidth=w;c.strokeStyle=col;c.stroke()
 }
 for(const b of walks(r))line(b,1.37,'#aba597')
 for(const [a,b,d] of [[-841,-796,-4.26],[-910,-886,4.32],[1420,1428,-4.5]])line(strip(r,a,b,d),3.63,'#a99f8d')
 for(const [n,d] of bins)line(strip(r,n-1.7,n+1.7,d),2.38,'#98968c')
 const road=real?'#817f78':'#97948c'
 for(const id of [166,3138]){
  const a=r[id][2]
  line(a,6.58,'#aea795')
  line(a,5.61,road)
  if(id===3138){
   c.lineCap='round'
   line(a.slice(-10),6.58,'#a39a87')
   c.lineCap='butt'
  }
  if(!fine)continue
  for(let j=2;j<a.length;j+=2){
   const dx=a[j]-a[j-2],dz=a[j+1]-a[j-1],l=hypot(dx,dz)
   for(let u=.2;u<l;u+=.48){
    const v=sin(j*27+u*19)*2.77
    c.beginPath();c.arc(a[j-2]+(dx*u-dz*v)/l,a[j-1]+(dz*u+dx*v)/l,.054+.038*cos(u*j),0,PI*2)
    c.fillStyle='#514e433d';c.fill()
   }
  }
 }
 line([...point(r,1457,-2.59),...point(r,1457,2.59)],.56,'#353538')
 for(let j=-2.35;j<2.4;j+=.52)line([...point(r,1457,j),...point(r,1457,j+.22)],.37,'#d8ac49')
 c.restore()
}
export function erStreet(art,height,r){
 art.level('land',355)
 function place(n,d){
  const [x,z,t]=at(r,n,d)
  return art.place(x,height(x,z),z,t)
 }
 for(const [n,d] of bins){
  const f=place(n,d)
  for(const s of [-1,1]){
   const body=s===1?'#b54123':'#1d493f',lid=s===1?'#db6533':'#253d35'
   const a=f.frame(.71*s,0,0)
   a.box(0,.59,0,1.22,.95,.97,body)
   a.box(0,1.12,0,1.27,.14,1.05,lid)
   a.box(0,1.23,0,1.18,.093,.74,lid)
   for(const x of [-.49,.49])for(const z of [-.38,.38])a.part('orb',x,.124,z,.164,.243,.238,'#333433')
   for(const x of [-.54,-.21,.21,.54])a.box(x,.57,-Math.sign(d)*.491,.064,.79,.046,lid)
  }
 }
 // Speed hump and the two approaches. The yellow inserts follow the grade.
 for(let j=0;j<10;j++){
  const f=place(1457,-2.34+j*.52)
  f.box(0,.017,0,.48,.076,.52,'#2c2b29')
  f.box(0,.058,0,.32,.012,.215,'#ecc149')
 }
 for(const s of [-1,1]){
  const f=place(1457-s*1.74,s*3.55).frame(0,0,0,s*PI/2)
  f.cyl(0,1.23,0,.071,3.07,'#787d7e')
  f.box(0,2.23,0,.86,.86,.072,'#245895')
  for(let i=0;i<16;i++)f.box(0,2.56-.043*i,.053,.046+.046*i,.046,.051,'#fff9ec')
  f.part('orb',0,2.078,.082,.393,.163,.046,'#23262b')
  f.box(0,2.021,.096,.496,.038,.039,'#23262b')
 }
 const f=place(1514,-3.52).frame(0,0,0,-PI/2)
 f.cyl(0,1.18,0,.064,3.13,'#767b78')
 for(const [w,z,col] of [[.72,0,'#343631'],[.68,.036,'#fbfaef'],[.5,.061,'#edb22b']])f.box(0,2.23,z,w,w,.04,col,0,PI/4)
}
