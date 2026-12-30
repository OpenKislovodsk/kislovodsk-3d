// Kislovodsk National Park. The mapped forest, rather than a rectangle
// around the city, controls path surfacing and additional planting.
// https://kispark.ru/routes/terrenkur-1/
// https://dslov.ru/geo/229/g229_1.htm
import {terrenkurPathMatches} from './terrenkur.js?v=21130'
import {bashkirName,gymGround} from './bashkir-route.js?v=1'

const {abs,min,max,floor,ceil,hypot}=Math
function contains(poly,x,z){
 let odd=false
 for(let i=0,j=poly.length-2;i<poly.length;j=i,i+=2){
  const a=poly[i+1],b=poly[j+1]
  if((z>a)!==(z>b)&&x<poly[i]+(poly[j]-poly[i])*(z-a)/(b-a))odd=!odd
 }
 return odd
}
function parkBoundary(woods){
 // The main park polygon contains both the Rose Valley and the Air Temple.
 return woods.find(([ring])=>contains(ring,1456,451)&&contains(ring,1328,331))
}
const ochre='#b4775a',sand='#c58c6a',earth='#8b624e'
const routeEdge='#a46b52',routeSand='#c98763'
const walks=/Двушка|Косыгина|Круг "340 м"|Ореховый путь|Аллея роз|Аллея Желаний|Тактильная тропа/
function isParkPath(poly,name,a){
 if(name&&!walks.test(name))return false
 const i=floor(a.length/4)*2,x=a[i],z=a[i+1]
 if(!poly||x< -275||x>4548||z< -175||z>3940)return false
 if(name&&walks.test(name))return true
 if(!contains(poly[0],x,z)||poly.slice(1).some(h=>contains(h,x,z)))return false
 // Keep the stone stair landings, fountain paving and western entrance.
 return !(abs(x-562)<22&&z<206||x< -155&&z<177||hypot(x+116,z-353)<13)
}
export function addParkPaths(add,paths,woods){
 const boundary=parkBoundary(woods),trails=[]
 const {byPath}=terrenkurPathMatches(paths)
 if(paths.some(([,name])=>name===bashkirName))add(gymGround,ochre)
 for(const [width,name,line] of paths){
  const w=max(1.9,width)
  if(name===bashkirName||isParkPath(boundary,name,line))trails.push([line,w,byPath.has(line)])
  else add(line,'#f4e3ba',w)
 }
 // Paint by band so junctions have a continuous worn centre, with no
 // brown crossbars where map ways end or begin.
 for(const [line,w] of trails)add(line,earth,w+.42)
 for(const [line,w,route] of trails)add(line,route?routeEdge:ochre,w+.14)
 for(const [line,w,route] of trails)add(line,route?routeSand:sand,w*.72)
 return trails.length
}
function random(seed){
 return ()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
}
// A repeating metre-scale mineral texture. Terrain canvases already use
// a world-space transform, so grains stay fixed when new tiles are loaded.
const fields=new WeakMap()
export function parkPaint(ctx,color,scale){
 if(scale<2||color!==ochre&&color!==sand&&color!==routeEdge&&color!==routeSand)return color
 let cache=fields.get(ctx)
 if(!cache)fields.set(ctx,cache=new Map())
 if(cache.has(color))return cache.get(color)
 const tile=typeof document==='undefined'?new OffscreenCanvas(192,192):document.createElement('canvas')
 tile.width=tile.height=192
 const c=tile.getContext('2d'),sample=random(color===sand||color===routeSand?881:673)
 c.fillStyle=color;c.fillRect(0,0,192,192)
 for(let i=0;i<450;i++){
  c.fillStyle=sample()<.5?'#ffdf9820':'#6c321418'
  c.fillRect(sample()*192,sample()*192,2+sample()*12,1+sample()*9)
 }
 for(let i=0;i<15200;i++){
  const size=.6+sample()**5*1.6
  c.fillStyle=sample()<.48?'#743b253d':'#ffe4aa55'
  c.fillRect(sample()*192,sample()*192,size,size*.8)
 }
 const pattern=ctx.createPattern(tile,'repeat')
 pattern.setTransform(new DOMMatrix().scale(.052))
 cache.set(color,pattern)
 return pattern
}

// Temporary metre-grid mask. Candidate trunks are tested at the same
// coordinates used for drawing, including the diagonal paths on steep hills.
const added=new WeakMap()
export function plantPark(city,map,places=[]){
 if(added.has(city))return 0
 const boundary=parkBoundary(city.woods)
 if(!boundary)return 0
 const x0=-280,z0=-180,width=1950,depth=1320,res=2
 const cells=new Uint8Array(width*depth)
 function polygon(a,flag){
  const cuts=[]
  let low=depth,high=-1
  for(let i=1;i<a.length;i+=2){
   const k=(a[i]-z0)/res
   low=min(low,ceil(k));high=max(high,floor(k))
  }
  for(let row=max(0,low);row<=min(depth-1,high);row++){
   const z=row*res+z0
   cuts.length=0
   for(let i=0,j=a.length-2;i<a.length;j=i,i+=2){
    const u=a[i+1],v=a[j+1]
    if((z>u)!==(z>v))cuts.push(a[i]+(z-u)*(a[j]-a[i])/(v-u))
   }
   cuts.sort((x,y)=>x-y)
   for(let k=1;k<cuts.length;k+=2){
    const l=max(0,ceil((cuts[k-1]-x0)/res)),r=min(width,ceil((cuts[k]-x0)/res))
    if(l<r)cells.fill(flag,row*width+l,row*width+r)
   }
  }
 }
 function disk(x,z,r){
  if(x<x0-r||x>x0+res*width+r||z<z0-r||z>z0+res*depth+r)return
  const first=max(0,ceil((z-r-z0)/res)),last=min(depth-1,floor((z+r-z0)/res))
  for(let j=first;j<=last;j++){
   const dx=Math.sqrt(max(0,r*r-(z0+j*res-z)**2))
   const a=max(0,ceil((x-x0-dx)/res)),b=min(width-1,floor((x-x0+dx)/res))
   if(a<=b)cells.fill(0,j*width+a,j*width+b+1)
  }
 }
 function corridor(a,r){
  for(let i=2;i<a.length;i+=2){
   const x=a[i-2],z=a[i-1],dx=a[i]-x,dz=a[i+1]-z
   if(max(x,x+dx)<x0-r||min(x,x+dx)>x0+width*res+r||max(z,z+dz)<z0-r||min(z,z+dz)>z0+depth*res+r)continue
   const steps=max(1,ceil(hypot(dx,dz)/r))
   for(let k=0;k<=steps;k++)disk(x+dx*k/steps,z+dz*k/steps,1.13*r)
  }
 }
 polygon(boundary[0],1)
 for(const hole of boundary.slice(1))polygon(hole,0)
 corridor(boundary[0],4.8)
 for(const [w,,a] of map.p)corridor(a,max(1,w/2)+3.3)
 for(const [w,,a] of map.r)corridor(a,w/2+5.8)
 for(const [,a] of map.w)corridor(a,8.8)
 for(const a of map.lake){polygon(a,0);corridor(a,6)}
 for(const [,,,,,a] of city.b){
  if(a[0]< -450||a[0]>3900||a[1]< -320||a[1]>2600)continue
  let left=Infinity,right=-Infinity,low=Infinity,high=-Infinity
  for(let i=0;i<a.length;i+=2){
   left=min(left,a[i]);right=max(right,a[i]);low=min(low,a[i+1]);high=max(high,a[i+1])
  }
  disk((left+right)/2,(low+high)/2,hypot(right-left,high-low)/2+5)
 }
 for(const [,x,z] of places)disk(x,z,14)
 for(const [x,z,r] of [[-257,149,69],[-116,353,34],[714,275,67],[562,147,91],
   [1328,331,42],[1373,227,47],[31,732,61],[63,822,38],[1456,451,174],[1519,635,29]])disk(x,z,r)
 const {trees}=city,initial=trees.length
 for(let i=0;i<initial;i+=2)disk(trees[i],trees[i+1],5.1)
 const sample=random(1984)
 for(let i=0;i<cells.length;i++){
  if(!cells[i])continue
  const x=x0+(i%width)*res,z=z0+floor(i/width)*res
  // Irregular clumps and breaks in the canopy preserve mountain views.
  const meadow=Math.sin(.038*x+.021*z)+Math.sin(.041*z-.009*x)
  if(meadow>1.61||sample()>(x<900?.026:.012))continue
  trees.push(x,z)
  disk(x,z,6+sample()*2.6)
 }
 added.set(city,[initial,trees.length])
 return (trees.length-initial)/2
}

// Understorey: small, uneven groups on the sheltered side of selected
// trunks. Offsets fit inside each new tree's guaranteed clear radius.
export function parkShrubs(art,city,height){
 if(!added.has(city))return 0
 const [start,end]=added.get(city),sample=random(209),a=city.trees
 const leaves=['#496634','#557634','#677f3b','#577454','#809044','#415d39']
 let count=0
 const tufts=[],grass=random(94)
 art.level('trees',366)
 for(let i=start;i<end;i+=2){
  if(sample()>(a[i]<1000?.68:.29))continue
  const angle=sample()*Math.PI*2
  const color=leaves[floor(sample()*leaves.length)]
  for(let k=-1;k<=1;k++){
   const phi=angle+.5*k,d=1.4+sample()*.72
   const x=a[i]+Math.sin(phi)*d,z=a[i+1]+Math.cos(phi)*d
   const p=art.place(x,height(x,z),z,phi)
   const h=(k===0?1.42:.76)*(.8+sample()*.62)
   p.part('parkShrub',0,h*.4,0,1.17+sample()*.72,h,1.21+sample()*.45,color)
   if(sample()<.19){
    for(const side of [-1,1])p.part('shrubFlower',side*.21,h*.71,.18,.14,.16,.15,k?'#f2dec4':'#de9677',phi,side*.6)
   }
   count++
  }
  if(a[i]<1200&&grass()<.58)tufts.push([a[i],a[i+1],angle])
 }
 // Use the same protected planting pockets. Keep the grass close to the
 // ground and draw it only at walking distance, in small irregular groups.
 art.level('trees',46)
 for(const [x,z,angle] of tufts){
  for(let i=0;i<9;i++){
   const phi=angle+1.76+grass()*2.8,d=1.45+grass()*1.36
   const u=x+Math.sin(phi)*d,v=z+Math.cos(phi)*d
   const p=art.place(u,height(u,v),v,phi)
   const h=.16+grass()*.21
   // Reuse the hillside blades at lawn scale within the tree's clear pocket.
   const width=.36+h*.42
   p.part('parkGrass',0,0,0,width,h,width,i%2?'#97b153':'#88a446')
  }
 }
 return count
}
