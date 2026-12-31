import {lowerRails} from './lowerAlley.js?v=2'
import {prudRails} from './prudBridge.js?v=1'
import {yanRails} from './yanBridge.js?v=1'
import {overpassRails} from './northExit.js?v=1'
import {podkumokRails} from './podkumok.js?v=2'
import {squareSurface} from './liebknecht.js?v=21320'
import {castleCrossings} from './castleGorge.js?v=2'
import {guardrail} from './guardrail.js?v=1'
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
 // Paved forecourt of the communications house, seen on satellite images.
 const court=[[-363,-575],[-352,-582.5],[-341,-582.5],[-317,-577.5],[-306,-575],[-309,-551],[-330,-553],[-363,-557]]
 c.fillStyle='#c4b6a0'
 c.beginPath()
 for(const p of court)c.lineTo(...p)
 c.closePath();c.fill()
 c.save();c.clip()
 c.strokeStyle='#a89b87';c.lineWidth=.09
 c.beginPath()
 for(let i=0;i<30;i++){
  const q=i*2.2
  c.moveTo(-365+q,-590);c.lineTo(-361+q,-545)
  c.moveTo(-365,-585+q);c.lineTo(-300,-579.5+q)
 }
 c.stroke()
 c.restore()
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
// Use the same straight approach on both sides of each narrow span.
// In the survey a bend was placed on the bridge rather than on the bank.
export function alignParkCrossings(map){
 for(const [id,from,to] of [
  [15,[63,834],[66,834]],
  [37,[2832,130],[2832,124]],
  [37,[2838,139],[2840,138]],
  [103,[3477,855],[3482,855]],
  [24,[3053,932],[3053,934]]
 ]){
  const path=map.p[id]?.[2]
  if(!path)continue
  for(let i=0;i<path.length;i+=2){
   if(path[i]===from[0]&&path[i+1]===from[1])path.splice(i,2,...to)
  }
 }
}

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
     // These decks and railings are built in birchSpan and birchRavine.
     if(r.name==='Берёзовая'&&X< -740&&Z>820&&Z<1120)continue
     // The gorge tracks have fords. Only the mapped footbridges have decks.
     if(!road&&r.name==='Берёзовая'&&Z>1400&&hypot(X+2121,Z-2085)>6)continue
     if(!road&&r.name==='Аликоновка'&&X< -4500&&hypot(X+5979,Z-695)>6)continue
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

const ladyLanding=[[62,1.07,.092],[62.35,1.53,.081],[63.2,2.04,.065],[64.1,2.07,.05],[64.9,1.87,.036]]

function ladyLandingAt(x,z,inset=0){
 if(x<ladyLanding[0][0]||x>ladyLanding.at(-1)[0]||abs(z-822)>2.07)return
 for(let i=1;i<ladyLanding.length;i++){
  const [start,w,h]=ladyLanding[i-1],[end,v,j]=ladyLanding[i]
  if(x<start||x>end)continue
  const t=(x-start)/(end-start)
  if(abs(z-822)<=w+(v-w)*t-inset)return h+(j-h)*t
 }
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
    const color=b.kislovodskaya?0x888075:prof?0xa69a86:road?0x616467:special?0x8a7d71:b.castle?0x9b8266:j%2?0xa58059:0xb08c67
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
    }else if(special){
     quad(point(b,a,w),point(b,e,w),point(b,e,w,-.074),point(b,a,w,-.074),0x655347)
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
  if(special){lady(art,b,point,height,quad);continue}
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
  if(road&&barrierBridge(b))crashBarriers(art,b,point)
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
  if(!roadsOnly){
   const landing=ladyLandingAt(x,z)
   if(landing!==undefined)return terrain(height,x,z)+landing
  }
 }
 function passage(x,z){
  if(squareSurface(x,z)!==undefined)return true
  if((x>=62&&ladyLandingAt(x,z,.24)!==undefined)||
     (x>=61.76&&x<=63.3&&abs(z-822)<=4.1))return true
  const b=at(x,z)??at(x,z,1.65)
  if(!b)return
  const w=abs((z-b.z)*b.dx-(x-b.x)*b.dz)
  if(w<b.width/2-.23)return true
  if(w<=b.width/2+.12&&abs((x-b.x)*b.dx+(z-b.z)*b.dz)<b.half-.25)return false
 }
 return {spans,deck,at,passage,mesh}
}

// Crash barriers separate the traffic from the footway or the outer railing.
// The podkumok and overpass spans already model theirs, Kirova is a paved
// square with an island, and the narrow park spans have stone kerbs.
function barrierBridge(b){
 return !b.podkumok&&!b.overpass&&!b.kirov&&!b.prud&&!b.vokzal
}
function crashBarriers(art,b,point){
 const count=max(2,ceil(b.half/2))
 for(const side of [-1,1]){
  const w=side*(b.width/2-(b.walk?b.walk-.16:.62)),line=[]
  for(let i=0;i<=count;i++)line.push(point(b,-b.half+.3+(2*b.half-.6)*i/count,w,b.walk?.1:.05))
  guardrail(art,line,-side)
 }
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

// Ольховка у «Дамского каприза». По дневным снимкам с обоих берегов
// виден один стальной решётчатый пролёт и самостоятельная лестница.
function lady(art,b,point,height,quad){
 const steel='#343833',white='#e3e1d5',wood='#72513b'
 const pink='#c0a99a'
 const stone=['#8a7f68','#a6987f','#b4a58a','#9e927a','#c5b599']
 const base=terrain(height,52,822),p=art.place(52,base,822)
 const y=x=>point(b,x-3.7,0)[1]-base
 art.identify('Мостик «Дамский каприз»')
 for(let j=0;j<8;j++){
  const x=-2.6+(j+.5)*.325,h=.17*(j+1)
  p.box(x,h*.5-.09,0,.319,h+.16,2.13,pink)
  p.box(x,h-.017,0,.327,.057,2.15,j%2?'#cec0ad':'#c8b29d')
  for(const side of [-1,1]){
   for(let k=0;k<2;k++)for(let row=0;row<1+ceil(h/.34);row++){
    const t=.4+.6*row/(1+ceil(h/.34)),z=side*(1.31+k*.31+(1-t)*.10)
    const v=min(h+.16,t*h)+.047*sin(k+j*4+row)
    p.part('stone',x+.057*cos(k*5+row),v,z,.43+.145*sin(k*3),.33,.52,stone[(j+row*2+k)%5],j*1.37+k,.31*cos(row+k))
   }
  }
 }
 const bottom=min(-1.11,y(-.17)-1.26)
 p.box(-.17,(bottom+y(-.17)-.082)/2,0,.99,y(-.17)-.082-bottom,2.23,'#af9d7e')
 for(const side of [-1,1])for(let row=0;row<4;row++)for(let j=0;j<3;j++){
  const X=-.17+(j-1)*.317+(row%2-.5)*.074
  p.box(X,y(-.17)-.193-row*.253,side*1.115,.327,.235,.093,stone[(j+row)%5])
 }
 // East footing carries both trusses. It then widens into the stone
 // landing joining the two mapped bank walks and the grotto entrance.
 const east=terrain(height,62,822),e=art.place(62,east,822)
 e.box(-.78,-.52,0,1.73,1.20,2.44,'#a38d73')
 for(let row=0;row<4;row++)for(let j=-2;j<=2;j++){
  const z=j*.48+(row%2-.5)*.11
  e.part('stone',-1.64,-.91+row*.26,z,.32,.35,.60,stone[(j+row+5)%5],.12*j,.045*row)
 }
 for(const side of [-1,1]){
  for(let i=0;i<7;i++){
   const x=60.72+.07*i+.035*sin(i*6),z=822+side*(1.23+i*.60)
   const wall=art.place(x,terrain(height,x,z),z)
   for(let row=0;row<3;row++){
    wall.part('stone',.095*row,.30*row-.31,.088*(row%2),.93,.39,.78,
     stone[(row+i)%5],.11*cos(row+i),.065*sin(i*2))
   }
  }
 }
 for(let i=1;i<ladyLanding.length;i++){
  const [x,w,h]=ladyLanding[i-1],[u,v,j]=ladyLanding[i]
  const step=(x,z,h)=>[x,terrain(height,x,z)+h,z]
  for(let k=-2;k<2;k++){
   const q=(k+1)*.5,t=k*.5
   quad(step(x,822+w*t,h),step(u,822+v*t,j),step(u,822+v*q,j),step(x,822+w*q,h),
    [0xbaab93,0xb6a48c,0xab9b86,0xb3a58e][(k+i+2)%4])
  }
 }
 // Both arch trusses remain visibly open below the timber deck.
 const n=26,dt=10/n
 for(const side of [-1,1]){
  const z=side*.826
  for(let i=0;i<n;i++){
   const x=i*dt,u=(i+1)*dt,h=y(x),H=y(u)
   p.rod(x,h-.103,z,u,H-.103,z,.097,steel)
   p.rod(x,h-.426,z,u,H-.426,z,.086,steel)
   if(i%2===0)p.rod(x,h-.102,z,u,H-.427,z,.050,steel)
   else p.rod(x,h-.427,z,u,H-.103,z,.050,steel)
   if(side===1&&i%2===0){
    p.rod(x,h-.215,-z,x,h-.215,z,.057,steel)
    p.rod(x,h-.264,-z,u,H-.264,z,.047,steel)
   }
  }
 }
 // One bent wooden cap rises from each end of the white openwork.
 function railHeight(x){
  return .146+.91*Math.pow(max(0,sin(PI*x/10)),.43)
 }
 const cells=11,step=10/cells
 for(const side of [-1,1]){
  const z=side*1.012
  for(let i=0;i<60;i++){
   const x=i/6,u=(i+1)/6
   p.rod(x,y(x)+railHeight(x),z,u,y(u)+railHeight(u),z,.086,wood)
   p.rod(x,y(x)+railHeight(x)-.064,z,u,y(u)+railHeight(u)-.064,z,.036,white)
   p.rod(x,y(x)+.071,z,u,y(u)+.071,z,.062,white)
  }
  for(let i=0;i<=cells;i++){
   const x=i*step,h=railHeight(x)
   const lean=(x-5)*.032
   p.rod(x-lean,y(x)+.075,z,x+lean,y(x)+h-.045,z,.045,white)
   if(i===cells)break
   const m=x+step/2
   const hAt=(u,v)=>y(u)+.083+v*(railHeight(u)-.163)
   for(const dir of [-1,1]){
    let prev=[m,hAt(m,.045),z]
    for(let j=0;j<=19;j++){
     const t=j/19,r=.205*(1-t*.78),theta=-1.61+t*6.15
     const X=m+dir*(.183+r*cos(theta)),H=hAt(X,.51+r*2.12*sin(theta))
     p.rod(...prev,X,H,z,.022,white);prev=[X,H,z]
    }
    for(let j=0;j<9;j++){
     const k=j*PI/9,l=(j+1)*PI/9
     const X=m+dir*(.233+.139*cos(k)),U=m+dir*(.233+.139*cos(l))
     p.rod(X,hAt(X,.86-.21*sin(k)),z,U,hAt(U,.86-.21*sin(l)),z,.016,white)
    }
   }
   p.part('orb',m,hAt(m,.518),z,.075,.094,.059,white)
  }
 }
 art.identify('Грот любви')
 // The masonry mouth sits behind the far landing, facing the bridge.
 const x=65.05,z=822.08,q=art.place(x,terrain(height,x,z),z,PI/2)
 q.box(0,1.34,-1.99,5.24,2.68,.37,'#514c40')
 for(const side of [-1,1]){
  q.box(side*3.01,1.14,-.85,.94,2.37,2.6,'#837963')
  for(let row=0;row<8;row++)for(let k=0;k<3;k++){
   const u=side*(2.78+k*.61)+.16*sin(row*7+k)
   q.part('stone',u,.19+row*.455,.34+.33*cos(row+k*3),.98,.76,.98,stone[(row+2*k)%5],.36*cos(row*2),.31*sin(k+row))
  }
 }
 for(let i=0;i<=23;i++){
  const t=i*PI/23,u=3.18*cos(t),h=1.08+2.16*sin(t)
  q.part('stone',u,h,.52,.65+.09*cos(i*5),.64+.12*sin(i*3),1.43,stone[i%5],.27*sin(i),t-PI/2)
  if(i%2===0)q.part('stone',u,h+.44,-.41,1.18,.80,1.92,stone[(i+2)%5],.274*i,.25)
 }
 for(let row=0;row<5;row++)for(let j=-4;j<=4;j++)
  q.part('stone',j*.59+.14*sin(row+j),.34+row*.40,-1.68+.08*cos(row*j),.65,.48,.44,stone[(row+j+9)%5],j*.42,row*.24)
 q.box(0,.08,-.77,4.79,.22,2.40,'#a99c83')
 q.box(0,.61,-1.72,3.39,.09,.29,'#726049')
 for(const side of [-1,1])q.box(side*1.18,.36,-1.72,.23,.47,.28,steel)
 q.seat(0,.656,-1.69)
 art.identify(null)

 // Broad, low limestone beds partly cover the banks and the shallow
 // margins beneath the span. Leave the winding central channel open.
 for(const [x,z,w,d,a,lift] of [[56.32,816.26,2.21,4.05,-.22,.20],[56.3,820.0,2.16,3.51,.23,.29],
  [55.55,824.4,3.17,2.89,.23,.42],[56.25,827.38,2.69,3.45,.24,.28],[56.62,831.36,2.11,2.97,.28,.18],
  [60.37,815.74,1.58,3.53,-.03,.17],[60.44,818.88,1.94,4.57,.20,.25],[60.78,824.49,2.37,3.08,-.2,.27],
  [60.65,828.13,1.86,4.91,-.13,.21],[61.27,831.77,2.47,3.39,-.28,.28]]){
  const ledge=art.place(x,terrain(height,x,z),z,a)
  for(let j=0;j<3;j++){
   ledge.part('stone',.24*sin(j),lift-.30+.133*j,-.17*j,w-.29*j,.42,d-.36*j,
    stone[j+2],.145*j,.039*cos(j))
  }
 }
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
