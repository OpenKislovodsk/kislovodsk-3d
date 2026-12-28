// Верхняя дорога у «Зари». Ширина полос и высота древостоя оценены
// с дороги. Посадки глубже первой линии воспроизводят характер рощи.
export function zaryaPines(art,height,r,p,b,trees){
 const {hypot,cos,sin,floor}=Math
 let seed=69417
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223)>>>0)/4294967296
 // Index only the corridor. Include the inner area of building footprints.
 const cells=new Map()
 function cell(x,z){
  const k=x*512+z
  if(!cells.has(k))cells.set(k,[])
  return cells.get(k)
 }
 function index(x,z,X,Z,pad,test){
  if(X<1480||x>2280||Z<1490||z>1930)return
  for(let i=floor((x-pad)/24);i<=floor((X+pad)/24);i++)
   for(let j=floor((z-pad)/24);j<=floor((Z+pad)/24);j++)cell(i,j).push(test)
 }
 for(const paths of [r,p])for(const [width,,line] of paths){
  for(let i=2;i<line.length;i+=2){
   const x=line[i-2],z=line[i-1],X=line[i],Z=line[i+1]
   if(Math.max(x,X)<1480||Math.min(x,X)>2280||Math.max(z,Z)<1490||Math.min(z,Z)>1930)continue
   const u=X-x,v=Z-z,l=u*u+v*v||1
   index(Math.min(x,X),Math.min(z,Z),Math.max(x,X),Math.max(z,Z),width/2+4,(a,c,pad)=>{
    const t=Math.max(0,Math.min(1,((a-x)*u+(c-z)*v)/l))
    return (a-x-t*u)**2+(c-z-t*v)**2<(width/2+pad)**2
   })
  }
 }
 for(const [,,,,,v] of b){
  let x=Infinity,z=Infinity,X=-Infinity,Z=-Infinity
  for(let i=0;i<v.length;i+=2){
   x=Math.min(x,v[i]);X=Math.max(X,v[i]);z=Math.min(z,v[i+1]);Z=Math.max(Z,v[i+1])
  }
  index(x,z,X,Z,4,(u,w)=>u>x-4&&u<X+4&&w>z-4&&w<Z+4)
 }
 function reserve(x,z,gap){
  index(x,z,x,z,gap,(u,w,pad)=>(u-x)**2+(w-z)**2<(pad===2.35?2.35:gap)**2)
 }
 for(let i=0;i<trees.length;i+=2)reserve(trees[i],trees[i+1],3.8)
 function plant(x,z,kind){
  if(x<1533||z>1890||x>2150&&z>1848&&z<1882&&x<2214)return
  const bush=kind==='bush',spruce=kind==='spruce'
  const pad=spruce?3.85:bush?2.35:2.85
  if(cell(floor(x/24),floor(z/24)).some(test=>test(x,z,pad)))return
  reserve(x,z,bush?2.35:spruce?5.6:4.75)
  const q=art.place(x,height(x,z),z,rand()*6.28)
  if(bush){
   q.part('hedge',0,.72,0,2.88,2.1,2.75,rand()<.5?'#59732f':'#426330')
   return
  }
  const pine=kind==='pine',birch=kind==='birch'
  const h=spruce?14+rand()*5:pine?15+rand()*7:kind==='low'?9.6+rand()*1.6:10.6+rand()*4.3
  const species=spruce?'spruce':pine?'pine':birch?'birch':Math.floor(x+z)%2?'beech':'ash'
  const radius=spruce?2.55:pine?3.15:2.85
  art.tree(q,species,h,radius,Math.floor(x+z))
 }
 art.level('trees',880)
 for(let x=1535;x<1582;x+=6.2)plant(x,1655-(x-1535)*.205,'spruce')
 for(const id of [69,417]){
  const line=r[id][2]
  for(const side of [-1,1]){
   const bands=id===69&&side===1?[11,18,26,35,45,56,66]:[7.8,15,23,32]
   if(id===69&&side<0)bands.push(6.1)
   for(const d of bands){
    let s=rand()*5
    for(let i=2;i<line.length&&line[i-1]<1890;i+=2){
     const x=line[i-2],z=line[i-1],dx=line[i]-x,dz=line[i+1]-z,l=hypot(dx,dz)
     for(;s<l;s+=(d<7?2.84:6.62)*(.89+.44*rand())){
      const gap=side*(d+(rand()-.5)*Math.min(6,d*.34))
      const u=x+(dx*s-dz*gap)/l,v=z+(dz*s+dx*gap)/l
      if(id===417)plant(u,v,side<0&&v>1780?'pine':'low')
      else if(d<7)plant(u,v,'bush')
      else if(side>0&&u<1575&&d<=18)plant(u,v,'spruce')
      else if(side>0&&u>1640&&u<1900||side<0&&u<1640&&rand()<.31)plant(u,v,'pine')
      else plant(u,v,side<0&&rand()<.42?'birch':'leaf')
     }
     s-=l
    }
   }
  }
 }
 art.level('land')
}
