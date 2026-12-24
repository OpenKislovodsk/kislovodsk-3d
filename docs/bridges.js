import {lowerRails} from './lowerAlley.js?v=1'
import {prudRails} from './prudBridge.js?v=1'
import {yanRails} from './yanBridge.js?v=1'
import {overpassRails} from './northExit.js?v=1'
import {podkumokRails} from './podkumok.js?v=2'
import {squareSurface} from './liebknecht.js?v=3'
import {castleCrossings} from './castleGorge.js?v=1'
import * as T from './three.module.min.js'

const {abs,min,max,hypot,ceil,floor,atan2,cos,sin,PI}=Math
const tile=(x,z)=>floor(x/64)*1024+floor(z/64)

// The western through lane runs straight past the painted island.
// Keep the junction nodes shared by map, traffic, footpaths and road markings.
export function postOfficeJunction(d,city){
 const changes=new Map()
 for(const [w,n,a] of d.r){
  for(let j=0;j<a.length;j+=2){
   const x=a[j],z=a[j+1]
   if(x< -368||x> -351||z< -630||z> -610)continue
   if(!['-355,-630','-356,-623','-360,-618','-361,-615','-364,-610'].includes(x+','+z))continue
   const key=a.join()
   a[j]=-346-(z+657)*30/77
   changes.set(key,a)
  }
 }
 for(const row of city.lines){
  const line=changes.get(row[1].join())
  if(line)row[1]=line
 }
 // The circulating lanes are one way even where the source lacks lane counts.
 for(const i of [12,1399,1473]){
  const a=d.r[i]?.[2]
  if(!a||a[0]< -363||a[0]> -320||a[1]< -629||a[1]> -594)continue
  const row=city.lines.find(v=>v[1].join()===a.join())
  if(row)row[0]=1
 }
}
export function paintPostOffice(c,x,z,b,real){
 if(abs(x+341)>b+36||abs(z+616)>b+46)return
 c.save()
 c.setLineDash([])
 c.fillStyle=real?'#606267':'#878b90'
 c.beginPath()
 const points=[[-353,-648],[-338,-633],[-328,-633],[-321,-613],[-317,-601],[-311,-593],[-318,-582],[-345,-589],[-359,-587],[-373,-576],[-379,-581]]
 for(const p of points)c.lineTo(...p)
 c.closePath();c.fill()
 // Flat painted island. Keep the centre asphalt and hatch the annulus.
 c.strokeStyle='#efece0';c.lineWidth=.21
 for(const radius of [8.12,10.72]){
  c.beginPath();c.arc(-341,-616,radius,0,PI*2);c.stroke()
 }
 c.beginPath();c.lineWidth=.4
 for(let j=0;j<26;j++){
  const t=j*PI/13
  c.moveTo(-341+8.12*cos(t),-616+8.12*sin(t))
  c.lineTo(-341+10.72*cos(t+.13),-616+10.72*sin(t+.13))
 }
 c.stroke()
 // Guide cars around the island and mark the two yield approaches.
 c.setLineDash([1.1,2.2]);c.lineWidth=.155
 c.beginPath();c.arc(-341,-616,15.7,0,PI*2);c.stroke()
 c.fillStyle='#f4f0dd'
 for(const [u,v,a] of [[-318,-600,-1.31],[-353.8,-636,3.48],[-354,-589,.35]]){
  c.save();c.translate(u,v);c.rotate(a)
  for(let j=-3;j<=3;j++){
   c.beginPath();c.moveTo(j-.33,0);c.lineTo(j+.33,0);c.lineTo(j,.82);c.fill()
  }
  c.restore()
 }
 c.setLineDash([3,5]);c.lineWidth=.14
 c.beginPath();c.moveTo(-349.5,-648);c.lineTo(-375.2,-582);c.stroke()
 c.restore()
}

const kislovodskayaRoadName='Кисловодская улица'
const kislovodskayaFootways=new Map([
 ['1412,-1863,1417,-1926',[1407.26,-1871.87,1409.16,-1895.80]],
 ['1392,-1865,1397,-1927',[1398.04,-1872.60,1399.94,-1896.53]],
])

export function alignKislovodskayaBridgePaths(map){
 const road=map.r[178]
 if(road?.[1]!==kislovodskayaRoadName||road[2].join()!=='1407,-1927,1402,-1864')return
 for(const [, ,a] of map.p){
  const approach=kislovodskayaFootways.get(a.join())
  if(approach)a.splice(2,0,...approach)
 }
}

// Crossings are inferred from local linework. Index the streams first so
// each road segment only checks watercourses in the cells it traverses.
export function crossings(map){
 const grid=new Map(),all=castleCrossings()
 if(map.r[2005]?.[2][0]===769&&map.r[2005][2][1]===-4827){
  const length=hypot(19,96)
  all.push({x:770.55,z:-4812,dx:19/length,dz:-96/length,width:20.2,
   road:true,pobeda:true,overpass:true,walk:2.1,half:48})
 }
 function cells(x,z,u,v,visit){
  for(let i=floor(min(x,u)/64);i<=floor(max(x,u)/64);i++)
   for(let j=floor(min(z,v)/64);j<=floor(max(z,v)/64);j++)visit(i*1024+j)
 }
 for(const [name,a] of map.w){
  for(let j=2;j<a.length;j+=2){
   const x=a[j-2],z=a[j-1],u=a[j],v=a[j+1]
   const line={name,x,z,dx:u-x,dz:v-z}
   cells(x,z,u,v,k=>{
    if(!grid.has(k))grid.set(k,[])
    grid.get(k).push(line)
   })
  }
 }
 // The named footbridge spans the entire recorded path, including
 // the stone approach steps on the western bank.
 all.push({x:55.7,z:822,dx:1,dz:0,half:6.3,width:2.16,special:true})
 for(const road of [true,false])for(const [w,name,a] of road?map.r:map.p){
  if(name==='Мостик «Дамский каприз»')continue
  for(let j=2;j<a.length;j+=2){
   const x=a[j-2],z=a[j-1],u=a[j]-x,v=a[j+1]-z,L=hypot(u,v)
   if(!L)continue
   cells(x,z,x+u,z+v,k=>{
    for(const r of grid.get(k)||[]){
     const det=u*r.dz-v*r.dx
     if(!det)continue
     const f=((r.x-x)*r.dz-(r.z-z)*r.dx)/det,g=((r.x-x)*v-(r.z-z)*u)/det
     if(f<0||f>1||g<0||g>1)continue
     const cross=abs(det)/(L*hypot(r.dx,r.dz))
     const X=x+f*u,Z=z+f*v
     if(cross<.58||Z< -7300||Z>6250||abs(X)>6800)continue
     // Kirova spans the Berezovaya on one continuous paved deck.
     // Separate inferred bridges put railings between the traffic lanes.
     if(r.name==='Берёзовая'&&abs(X+301)<6&&abs(Z+590)<22){
      if(!all.some(b=>b.kirov)){
       const l=hypot(46,5)
       all.push({x:-301,z:-590,dx:46/l,dz:5/l,width:44,walk:6.4,
        half:8.65,road:true,kirov:true})
      }
      continue
     }
     // The Olkhovka passes beneath the paved colonnade forecourt.
     // A footpath on top of this slab requires no separate span or railings.
     if(!road&&hypot(X+264,Z-151)<21)continue
     // Both Centre driveways share a single paved parking deck over the river.
     if(r.name==='Берёзовая'&&(hypot(X+208,Z+1017)<3||hypot(X+187,Z+1062)<3))continue
     // Kislovodskaya has a single slab with sidewalks at its outer edges.
     if(r.name==='Белая'&&hypot(X-1403.60,Z+1884.20)<15){
      if(road&&name===kislovodskayaRoadName&&!all.some(b=>b.kislovodskaya)){
       all.push({x:X,z:Z,dx:u/L,dz:v/L,width:w+5.5,walk:2.75,
        half:12,road:true,kislovodskaya:true})
      }
      if(!road||name===kislovodskayaRoadName)continue
     }
     // Both Pobedy bridges carry their mapped footways on the road deck.
     const avenue=road&&name==='проспект Победы'
     if(avenue&&r.name==='Подкумок'&&hypot(X-745.2,Z+4676.3)<6){
      if(!all.some(b=>b.podkumok)){
       const length=hypot(42,229)
       all.push({x:745.9,z:-4680,dx:42/length,dz:-229/length,width:23.4,
        road:true,pobeda:true,podkumok:true,walk:3.7,half:54})
      }
      continue
     }
     const belaya=avenue&&r.name==='Белая'&&hypot(X-65,Z+2072)<1
     const pobeda=belaya||avenue&&hypot(X-11.4,Z+1868.1)<1
     const vokzal=road&&name==='Вокзальная улица'&&hypot(X+323,Z+332)<2
     const first=road&&name==='Первомайский проспект'&&hypot(X+409,Z+402)<2
     if(!road&&(hypot(X+323,Z+332)<9||hypot(X+409,Z+402)<11))continue
     const prud=road&&name==='Прудная улица'&&hypot(X+118,Z-1203)<2
     if(!road&&all.some(b=>(b.prud||b.castle)&&hypot(X-b.x,Z-b.z)<8))continue
     const walk=prud?4.5:first?5.9:vokzal?4.15:belaya?3.9:pobeda?3.5:0
     const width=prud||pobeda||vokzal||first?w+2*walk:road?w+2.15:max(1.8,w)
     if(!road&&all.some(b=>b.pobeda&&abs((X-b.x)*b.dx+(Z-b.z)*b.dz)<=b.half&&abs((Z-b.z)*b.dx-(X-b.x)*b.dz)<=b.width/2))continue
     if(all.some(b=>hypot(b.x-X,b.z-Z)<max(4,(width+b.width)/2)))continue
     all.push({x:X,z:Z,dx:u/L,dz:v/L,width,road,pobeda,belaya,walk,vokzal,first,prud,half:prud?8.2:vokzal?10:belaya?14:pobeda?17:(r.name==='Подкумок'?12:road?7:5.2)/cross})
    }
   })
  }
 }
 return all
}

// Match the 20 m triangulated near terrain including the diagonal.
function terrain(height,x,z){
 const u=floor(x/20)*20,v=floor(z/20)*20,a=(x-u)/20,b=(z-v)/20
 const p=height(u+20,v),q=height(u,v+20)
 return (a+b<=1?height(u,v)*(1-a-b)+p*a+q*b:height(u+20,v+20)*(a+b-1)+p*(1-b)+q*(1-a))+.05
}

export function buildBridges(scene,art,map,height){
 const spans=crossings(map),index=new Map()
 const xyz=[],rgb=[],color=new T.Color()
 function quad(a,b,c,d,paint){
  color.setHex(paint)
  for(const v of [a,b,c,c,d,a]){xyz.push(...v);rgb.push(color.r,color.g,color.b)}
 }
 function point(b,s,w,h=0){
  const x=b.x+b.dx*s-b.dz*w,z=b.z+b.dz*s+b.dx*w
  return [x,b.level(x,z,s)+h,z]
 }
 const edge='#ded8c7',iron='#303944',stone='#8e8377'
 for(const b of spans){
  const {half,width,road,special}=b,r=width/2
  const prof=road&&(hypot(b.x-76.79,b.z-969.42)<1||hypot(b.x-123.72,b.z-978.37)<1||hypot(b.x-966.78,b.z-1183.88)<1)
  const reach=half+r+2
  for(let i=floor((b.x-reach)/64);i<=floor((b.x+reach)/64);i++)
   for(let j=floor((b.z-reach)/64);j<=floor((b.z+reach)/64);j++){
    const k=i*1024+j
    if(!index.has(k))index.set(k,[])
    index.get(k).push(b)
   }
  // Keep both feet and tyres on the same surface as the mesh.
  const base=terrain(height,52,822)
  b.level=(x,z,s)=>{
   const ground=terrain(height,x,z)
   if(b.castle)return ground+.065+1.2*(1-(s/half)**2)
   if(b.overpass)return ground+.033+5.75*(1-(s/half)**2)**2
   if(special){
    if(x<52)return ground+.17*max(0,min(8,1+floor((x-49.4)*8/2.6)))
    const t=min(1,max(0,(x-52)/10))
    return (base+1.36)*(1-t)+(terrain(height,62,822)+.08)*t+3.74*t*(1-t)
   }
   return ground+.033+(road?.28:.56)*max(0,1-(s/half)**2)
  }
  const steps=special?82:ceil(2*half/1.55),start=special?-3.7:-half,step=(half-start)/steps
  art.level('land',1200)
  for(let j=0;j<steps;j++){
   const a=start+j*step,e=a+step
   const strip=(u,v,h,c)=>quad(point(b,a,u,h),point(b,e,u,h),point(b,e,v,h),point(b,a,v,h),c)
   const sections=ceil(width/2.1)
   for(let i=0;i<sections;i++){
    const color=b.kislovodskaya?0x888075:prof?0xa69a86:road?0x616467:special?0x877b6d:b.castle?0x9b8266:j%2?0xa58059:0xb08c67
    strip(-r+width*i/sections,-r+width*(i+1)/sections,0,color)
   }
   if(special&&a>=-3.7){
    const tint=[0xa19380,0xb1a28d,0x988b7b,0xa99b8a,0x9d9385,0xb0a390][(j*11+floor(j/4))%6]
    quad(point(b,a+.013,-r,.012),point(b,e-.012,-r,.012),point(b,e-.012,r,.012),point(b,a+.013,r,.012),tint)
   }
   if(b.kirov){
    for(const k of [3.36,3.69])strip(k,k+.15,.021,0xf4f0df)
    if(j%4<2)for(const k of [-9.46,-.24,7.73])strip(k,k+.14,.021,0xf4f0df)
    strip(-5.99,-3.8,.045,0x768643)
   }else if(b.podkumok||b.overpass){
    for(const side of [-1,1]){
     strip(side*.1,side*.28,.018,0xf8f6eb)
     if(j%6<2)strip(side*4.41,side*4.59,.018,0xf8f6eb)
    }
   }else if(b.first){
    strip(-1.69,-1.51,.018,0xf8f6eb)
    if(j%4<2)strip(1.52,1.68,.018,0xf8f6eb)
   }else if(road&&!b.kislovodskaya&&width>8&&(b.prud||b.pobeda||j%4<2))strip(-.067,.067,.014,0xf7f3dc)
   for(const side of [-1,1]){
    if(b.prud||b.pobeda||b.vokzal||b.first||b.kirov||b.kislovodskaya){
     const curb=side*(r-b.walk)
     strip(curb,side*r,.12,b.kislovodskaya?0xaaa396:0xc6bfb2)
     quad(point(b,a,curb),point(b,e,curb),point(b,e,curb,.12),point(b,a,curb,.12),0xaaa394)
    }else if(road){
     strip(side*(r-1),side*r,.075,0xc6bfb2)
     if(!prof)strip(side*(r-1.18),side*(r-1.05),.012,0xf5f2e4)
    }
    const w=side*r,top=b.prud||b.pobeda||b.vokzal||b.first||b.kirov||b.kislovodskaya?.12:0
    if(b.overpass&&(a< -22||a>=10)){
     const foot=s=>{const [x,y,z]=point(b,s,w);return [x,terrain(height,x,z)-.34,z]}
     quad(point(b,a,w),point(b,e,w),foot(e),foot(a),0xaba698)
    }
    if(b.castle){
     const intrados=s=>-.25-1.9*(Math.abs(s)/half)**2
     quad(point(b,a,w),point(b,e,w),point(b,e,w,intrados(e)),point(b,a,w,intrados(a)),0xa48a69)
     if(side<0)quad(point(b,a,-r,intrados(a)),point(b,e,-r,intrados(e)),point(b,e,r,intrados(e)),point(b,a,r,intrados(a)),0x8f785c)
    }else quad(point(b,a,w,top),point(b,e,w,top),point(b,e,w,-.44),point(b,a,w,-.44),road?0x898784:0x383d41)
   }
  }
  if(b.kirov){
   for(let j=0;j<10;j++){
    const s=-half+(j+.5)*half/5
    const p=art.place(...point(b,s,-3.88),atan2(b.dz,b.dx))
    p.box(0,.25,0,half/5,.64,.39,j%2?'#616264':'#e3dfce')
   }
  }
  if(b.castle){
   const count=ceil(half*2/1.42),step=2*half/count,angle=atan2(b.dz,b.dx)
   for(const side of [-1,1])for(let i=0;i<count;i++){
    const s=-half+(i+.5)*step,w=side*(r-.13)
    const p=art.place(...point(b,s,w),angle)
    const rise=point(b,s+.5*step,w)[1]-point(b,s-.5*step,w)[1]
    p.box(0,.29,0,step+.045,.55,.44,'#ac8f6b',0,atan2(rise,step))
    p.box(0,.62,0,.49,.53,.56,'#be9e77')
    p.box(0,.92,0,.62,.10,.64,'#c1aa89')
   }
   continue
  }
  if(special){lady(art,b,point,height);continue}
  if(road&&hypot(b.x-22,b.z-619)<3){lowerRails(art,b,point);continue}
  if(b.road&&hypot(b.x+452,b.z-90)<5){yanRails(art,b,point);continue}
  if(prof){
   const t=atan2(b.dz,b.dx),n=8,delta=2*half/n
   for(const side of [-1,1]){
    const d=side*(r-.21)
    for(let k=0;k<n;k++){
     const s=-half+k*delta,a=point(b,s,d,.075),f=art.place(...a,t)
     const rise=point(b,s+delta,d,.075)[1]-a[1]
     f.box(delta/2,.17+rise/2,0,delta+.03,.46,.35,'#958470')
     f.box(0,.58,0,.088,1.12,.088,'#544e3c')
     f.rod(0,1.09,0,delta,1.09+rise,0,.102,'#716751')
     for(let j=1;j<6;j++)f.box(j*delta/6,.69+rise*j/6,0,.042,.82,.042,'#504e40')
    }
   }
   continue
  }
  if(b.kislovodskaya){
   kislovodskayaRails(art,b,point)
   continue
  }
  if(b.prud){prudRails(art,b,point);continue}
  if(b.overpass){overpassRails(art,b,point);continue}
  if(b.podkumok){podkumokRails(art,b,point);continue}
  if(b.belaya){belayaRails(art,b,point);continue}
  if(b.pobeda){pobedaRails(art,b,point);continue}
  if(b.vokzal)for(const side of [-1,1])for(let i=0;i<10;i++){
   const p=art.place(...point(b,-9+i*2,side*4,.12),atan2(b.dz,b.dx))
   p.box(0,.3,0,2,.61,.43,i%3?'#efeae1':'#555456')
  }
  const n=ceil(2*half/2.3)
  for(const side of [-1,1]){
   const w=side*(r-.11)
   for(let j=0;j<=n;j++){
    const s=-half+j*2*half/n,q=point(b,s,w)
    const p=art.place(...q,atan2(b.dz,b.dx))
    p.box(0,.53,0,.105,1.22,.115,iron)
    if(!j||j===n){
     p.box(0,.37,0,.5,1.42,.37,stone)
     p.box(0,1.12,0,.55,.12,.45,edge)
    }
    if(j<n){
     const end=point(b,s+2*half/n,w)
     for(const h of [.36,.72,1.1])p.rod(0,h,0,2*half/n,h+end[1]-q[1],0,h>1?.105:.056,h>1?edge:iron)
    }
   }
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 g.computeVertexNormals()
 const mesh=new T.Mesh(g,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}))
 mesh.name='Переправы через реки';mesh.receiveShadow=true
 scene.add(mesh)
 function at(x,z,margin=0,roadsOnly=false){
  for(const b of index.get(tile(x,z))||[]){
   if(roadsOnly&&!b.road)continue
   const u=x-b.x,v=z-b.z,s=u*b.dx+v*b.dz,w=v*b.dx-u*b.dz
   if(abs(s)<=b.half+margin&&abs(w)<=b.width/2+margin)return b
  }
 }
 function deck(x,z,roadsOnly=false){
  if(!roadsOnly){
   const level=squareSurface(x,z)
   if(level!==undefined)return level
  }
  const b=at(x,z,0,roadsOnly)
  if(b){
   const sidewalk=(b.prud||b.pobeda||b.vokzal||b.first||b.kirov||b.kislovodskaya)&&!roadsOnly&&abs((z-b.z)*b.dx-(x-b.x)*b.dz)>b.width/2-b.walk
   return b.level(x,z,(x-b.x)*b.dx+(z-b.z)*b.dz)+(sidewalk?.12:0)
  }
 }
 function passage(x,z){
  if(squareSurface(x,z)!==undefined)return true
  const b=at(x,z)??at(x,z,1.65)
  if(!b)return
  const w=abs((z-b.z)*b.dx-(x-b.x)*b.dz)
  if(w<b.width/2-.23)return true
  if(w<=b.width/2+.12&&abs((x-b.x)*b.dx+(z-b.z)*b.dz)<b.half-.25)return false
 }
 return {spans,deck,at,passage,mesh}
}

function kislovodskayaRails(art,b,point){
 const panels=ceil(b.half*2/2.15),step=b.half*2/panels,angle=atan2(b.dz,b.dx)
 for(const side of [-1,1]){
  const w=side*(b.width/2-.12)
  for(let i=0;i<=panels;i++){
   const s=-b.half+i*step,q=point(b,s,w,.12),p=art.place(...q,angle)
   p.box(0,.48,0,.092,.96,.09,'#636454')
   if(i===panels)continue
   const rise=point(b,s+step,w,.12)[1]-q[1]
   p.rod(0,.95,0,step,.95+rise,0,.07,'#888570')
   p.rod(0,.19,0,step,.19+rise,0,.034,'#626151')
   for(let j=1;j<10;j++)p.box(j*step/10,.57+rise*j/10,0,.036,.74,.037,'#686857')
  }
 }
}

// Лестница и ажурное ограждение по фотографиям национального парка.
// Меш настила и пешеходная поверхность используют тот же профиль.
function lady(art,b,point,height){
 const black='#393d3b',white='#f1eee1',wood='#955d36',cream='#c5b295'
 const base=terrain(height,52,822),p=art.place(52,base,822)
 const y=x=>point(b,x-3.7,0)[1]-base
 art.identify('Мостик «Дамский каприз»')
 for(let j=0;j<8;j++){
  const x=-2.6+(j+.5)*.325,h=.17*(j+1)
  p.box(x,h*.5-.08,0,.335,h+.16,2.14,cream)
  p.box(x,h-.02,0,.35,.045,2.17,'#d7c5a7')
  for(const side of [-1,1]){
   p.box(x,h*.5,1.31*side,.36,h+.38,.46,'#9d8871')
   for(let k=0;k<3;k++){
    const v=side*(1.27+.09*sin(k*5))
    p.part('stone',x+.09*cos(j*k),h+.096+k*.087,v,.46,.28,.43,k%2?'#99846a':cream,j,.2)
   }
  }
 }
 for(const [x,depth] of [[-.13,.88],[9.84,.64]]){
  const bottom=min(-1.22,y(x)-1.27)
  p.box(x,(bottom+y(x)-.075)/2,0,depth,y(x)-.075-bottom,2.45,'#9a8a76')
  for(const side of [-1,1])for(let j=0;j<4;j++)for(let k=0;k<3;k++){
   const X=x+(k-1)*depth*.32+(j%2-.5)*.07
   p.box(X,y(x)-.22-j*.26,side*1.22,depth*.32,.229,.121,j%2?cream:'#aa977d')
  }
 }
 for(const side of [-1,1]){
  const w=side*1.012,count=12,step=10/count
  for(let j=0;j<=count;j++){
   const x=j*step,h=y(x)
   p.box(x,h+.54,w,.049,1.11,.05,white)
   p.box(x,h+1.076,w,.079,.084,.083,white)
   if(j===0||j===count)p.box(x,h+.51,w,.104,1.06,.105,black)
   if(j===count)continue
   const u=x+step,m=(x+u)/2
   p.rod(x,h-.065,w,u,y(u)-.065,w,.173,black)
   p.rod(x,h-.32,w,u,y(u)-.32,w,.087,black)
   p.rod(x,h-.32,w,m,y(m)-.067,w,.061,black)
   p.rod(m,y(m)-.067,w,u,y(u)-.32,w,.061,black)
   p.rod(x,h+.098,w,u,y(u)+.098,w,.043,white)
   p.rod(x,h+1.10,w,u,y(u)+1.10,w,.044,white)
   p.rod(x,h+1.166,w,u,y(u)+1.166,w,.081,wood)
   art.level('land',470)
   // Twinned spirals with a continuous stem and a small central rosette.
   for(const sign of [-1,1]){
    let previous=[m,y(m)+.15,w]
    for(let k=0;k<=16;k++){
     const a=-1.34+k*.46,r=.163*(1-k/21)
     const X=m+sign*(.159+r*cos(a))
     const next=[X,y(X)+.666+r*1.92*sin(a),w]
     p.rod(...previous,...next,.022,white)
     previous=next
    }
    p.rod(m,y(m)+.47,w,m+sign*.252,y(m+sign*.252)+.28,w,.019,white)
   }
   p.part('orb',m,y(m)+.56,w,.079,.105,.055,white)
   art.level('land',1200)
  }
 }
 art.identify('Грот любви')
 // Каменная ниша имеет открытый свод и заглублённую стенку.
 const q=art.place(66.45,terrain(height,66.45,822),822,PI/2)
 const palette=['#9e896e','#ae977a','#b9a58a','#8f7c65','#a39078']
 q.box(0,1.36,-2.2,4.31,2.72,.34,'#68604f')
 for(const side of [-1,1]){
  q.box(side*2.26,1.2,-.91,.84,2.4,2.78,'#877660')
  for(let i=0;i<8;i++)for(let k=0;k<3;k++){
   const x=side*(2.05+k*.57)+.12*sin(i*7+k)
   q.part('stone',x,.35+i*.42,.45+.32*cos(i+k*3),.94,.64,.99,palette[(i+2*k)%5],.32*cos(i*2),.28*sin(k+i))
  }
 }
 for(let i=0;i<=14;i++){
  const t=i*PI/14,x=2.17*cos(t),h=1.23+1.78*sin(t)
  q.part('stone',x,h,.44,.67,.62,1.16,palette[i%5],.17*sin(i),t-PI/2)
  if(i%2===0)q.part('stone',x,h+.42,-.38,.99,.72,1.8,palette[(i+2)%5],.18*i,.15)
 }
 q.box(0,2.72,-.97,3.17,.37,2.21,'#8e7d68')
 q.box(0,.11,-1.27,3.52,.22,2.16,'#baaa8d')
 q.box(0,.61,-1.86,2.62,.10,.32,wood)
 for(const side of [-1,1])q.box(side*.91,.36,-1.86,.2,.47,.3,black)
 q.seat(0,.665,-1.82)
 art.identify(null)
}

// Победы, 423-0 и 423-1. Пролёты с кольцами между белыми парапетами.
function pobedaRails(art,b,point){
 const iron='#262e33',white='#f5f2e8',step=b.half/8
 for(const side of [-1,1]){
  const w=side*(b.width/2-.21)
  for(let i=-8;i<=8;i++){
   const s=i*step,q=point(b,s,w),p=art.place(...q,atan2(b.dz,b.dx))
   p.box(0,.66,0,.12,1.25,.12,iron)
   if(i%6===0){
    p.cyl(0,2,0,.105,4,iron)
    p.cyl(0,.54,0,.23,.88,iron)
    p.cyl(0,3.95,0,.31,.13,iron)
    p.part('orb',0,4.23,0,.5,.5,.5,'#fff6d2',0,0,.4)
    for(const d of [-1,1]){
     p.rod(0,3.58,0,d*.58,3.58,0,.05,iron)
     p.rod(d*.52,3.58,0,d*.52,3.08,0,.025,iron)
     p.part('cup',d*.52,3,0,.46,.24,.46,iron)
     p.part('hedge',d*.52,3.14,0,.56,.25,.56,'#507338')
     for(let k=0;k<7;k++){
      const a=2*PI*k/7
      p.part('stone',d*.52+.22*cos(a),3.16+.06*sin(3*a),.22*sin(a),.18,.21,.18,k%2?'#e43360':'#ff8aae')
     }
    }
   }else p.part('orb',0,1.35,0,.2,.2,.2,white)
   if(i===8)continue
   const dy=point(b,s+step,w)[1]-q[1]
   if(i< -6||i>=6){
    p.box(step/2,.62+dy/2,0,step,1.26,.38,white,0,atan2(dy,step))
    continue
   }
   for(const h of [.3,1.1,1.2])p.rod(0,h,0,step,h+dy,0,h>1.1?.1:.045,h>1.1?white:iron)
   for(let j=0;j<4;j++){
    const x=.39+j*(step-.78)/3
    const arc=a=>[x+.38*cos(a),.7+dy*x/step+.38*sin(a),0]
    for(let k=0;k<16;k++)p.rod(...arc(k*PI/8),...arc((k+1)*PI/8),.032,iron)
   }
  }
 }
}

// Белая, 1001-0. Прямой поручень и овальные звенья чугунной решётки.
function belayaRails(art,b,point){
 const iron='#2d3230',cap='#494943',count=12,step=2*b.half/count
 for(const side of [-1,1]){
  const w=side*(b.width/2-.16)
  for(let j=0;j<=count;j++){
   const s=-b.half+j*step,q=point(b,s,w,.12)
   const p=art.place(...q,atan2(b.dz,b.dx))
   p.box(0,.55,0,.12,1.16,.12,iron)
   p.box(0,.12,0,.18,.24,.18,iron)
   p.box(0,1.11,0,.16,.065,.16,cap)
   p.part('orb',0,1.17,0,.13,.1,.13,cap)
   if(j===count)continue
   const slope=(point(b,s+step,w,.12)[1]-q[1])/step
   for(const h of [.13,.95,1.06])p.rod(0,h,0,step,h+slope*step,0,h>1?.084:.05,h>1?cap:iron)
   // Align the ovals to the local grade so both tips meet the rails.
   art.level('land',390)
   for(let k=0;k<4;k++){
    const centre=.06+(k+.5)*(step-.12)/4
    const arc=a=>{
     const x=centre+(step-.12)/8*cos(a)
     return [x,.54+.41*sin(a)+slope*x,0]
    }
    for(let m=0;m<16;m++)p.rod(...arc(m*PI/8),...arc((m+1)*PI/8),.036,iron)
   }
   art.level('land',1200)
  }
 }
}
