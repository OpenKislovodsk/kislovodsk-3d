import {bench,lamp} from './kurortNorth.js?v=2'
const {abs,PI,hypot,atan2,sin,cos}=Math
const iron='#34373b',blue='#25556b',stone='#c8ad87',white='#f0e6d2'
// Walk the original centreline toward the gallery. Positive offsets face the uphill side.
function axis(roads){
 const [,name,a]=roads[158]
 if(name!=='улица Алексея Реброва')throw Error('Rebrova centreline changed')
 const edges=[]
 for(let j=6;j<a.length;j+=2){
  const x=a[j-2],z=a[j-1],dx=a[j]-x,dz=a[j+1]-z,len=hypot(dx,dz)
  edges.push({x,z,dx,dz,len,a:atan2(dz,dx)})
 }
 return edges
}
export function paintRebrova(c,roads){
 const edges=axis(roads)
 for(const {x,z,len,a} of edges){
  c.save()
  c.translate(x,z);c.rotate(a)
  const walk=z<=-44
  const west=z>=-44&&z<=85?7.35:6.1
  c.fillStyle=walk?'#ba9083':'#ac8068'
  c.fillRect(-.35,-west,len+.7,west+6.3)
  for(let i=0;i<len;i+=1.2){
   for(const d of [-1,1]){
    c.fillStyle=walk?'#d9bcaa':'#c29a74'
    c.fillRect(i,d*(3.98+.68*cos(i*7)),.66,.62)
    c.fillRect(i+.6,d*5.2,.59,.63)
   }
  }
  if(walk){
   c.fillStyle='#dfc0a7'
   for(const w of [-3.1,3.1])c.fillRect(0,w,len,.27)
   c.fillRect(.2,-3,.3,6.2)
  }
  c.restore()
 }
 c.save()
 c.translate(-45,187.7);c.rotate(.838)
 c.fillStyle='#91887f';c.fillRect(-6,-3.5,12,6.1)
 c.restore()
 // Continuous strokes avoid exposing wedges of the old street on bends.
 c.save()
 c.beginPath();c.moveTo(edges[0].x,edges[0].z)
 for(const {x,z,dx,dz} of edges){
  if(z<=-44)break
  c.lineTo(x+dx,z+dz)
 }
 c.lineJoin='round'
 for(const [width,color] of [[5.92,'#dbc4a7'],[5.5,'#91887f']]){
  c.lineWidth=width;c.strokeStyle=color;c.stroke()
 }
 c.restore()
}
function bollard(p){
 p.cyl(0,.34,0,.145,.89,blue)
 for(const [y,d] of [[.06,.23],[.25,.18],[.67,.19],[.8,.17]])p.cyl(0,y,0,d,.065,blue)
 p.part('orb',0,.873,0,.154,.15,.154,blue)
}
function railing(p,len,h,color){
 for(const y of [h+.06,h+.78])p.box(0,y,0,len,.065,.064,color)
 for(let j=-len/2;j<len/2;j+=.75){
  p.box(j,h+.43,0,.053,.85,.053,color)
  p.rod(j,h+.06,0,j+.75,h+.78,0,.042,color)
  p.rod(j,h+.78,0,j+.75,h+.06,0,.042,color)
 }
}
function recess(p){
 const dark='#927653'
 p.box(0,1.1,-.48,6.1,5.8,.58,stone)
 p.box(0,4,0,6.22,.18,1.03,'#d4bb98')
 p.box(0,.8,-.15,5.34,2.74,.13,dark)
 for(const s of [-1,1]){
  p.box(s*2.89,1,.09,.47,5.8,.75,stone)
  for(let j=0;j<10;j++){
   const u=j*PI/20,v=(j+1)*PI/20
   p.rod(s*2.69*cos(u),2.12+1.37*sin(u),.14,s*2.69*cos(v),2.12+1.37*sin(v),.14,.24,'#ddc29a')
   if(s>0)p.box(0,2.12+1.37*sin(u),-.15,5.35*cos(u),.22,.13,dark)
  }
  p.box(s*1.6,.2,.18,.22,.57,.39,stone)
 }
 p.box(0,.48,.21,4.2,.16,.58,'#b49b7b')
 railing(p,6,4.1,white)
}
export function noStop(p){
 p.cyl(0,1.36,0,.068,2.84,'#818386')
 for(const [z,d,c] of [[.04,.71,white],[.07,.67,'#c12d2b'],[.1,.56,'#295589']])
  p.part('cyl',0,2.67,z,d,.033,d,c,0,0,0,PI/2)
 for(const s of [-1,1])p.rod(-.21,2.67+.21*s,.13,.21,2.67-.21*s,.13,.061,'#c12d2b')
 p.box(0,2.11,.06,.67,.32,.042,white)
 p.box(0,2.11,.09,.33,.18,.04,iron)
 p.part('cyl',0,2.11,.122,.13,.04,.13,white,0,0,0,PI/2)
}
export function rebrova(art,height,roads){
 brickRow(art,height)
 const edges=axis(roads)
 function at(z,w,turn=0){
  const e=edges.find(o=>o.z>=z&&o.z+o.dz<=z)
  const x=e.x+e.dx*(z-e.z)/e.dz-w*sin(e.a),v=z+w*cos(e.a)
  return art.place(x,height(x,v),v,e.a+turn)
 }
 art.level('land',650)
 art.identify('Улица Алексея Реброва')
 let travel=0
 for(const e of edges){
  for(;travel<e.len;travel+=2){
   const z=e.z+travel*e.dz/e.len
   if(z<29||z>197)continue
   if(z<151)bollard(at(z,-3.18))
   if(z<184&&![36,85,107,129].some(k=>abs(z-k)<2.1))bollard(at(z,3.18))
  }
  travel-=e.len
 }
 for(let z=-32;z<11;z+=6){
  const p=at(z,-3.67)
  p.box(0,.22,0,1.17,.53,.65,white)
  p.part('hedge',0,.59,0,1.07,.57,.72,'#577331')
 }
 for(const [a,b] of [[-30,9],[38,74]])for(let z=a;z<b;z+=z<10?3:2.29){
  const p=at(z,-7)
  p.box(0,-.49,0,3.16,2.08,.39,stone)
  p.box(0,.58,0,3.16,.12,.53,'#dfc7a6')
  railing(p,3,.63,iron)
 }
 for(const z of [-24,-9,6,46,66])bench(at(z,-6.26))
 for(const z of [-28,-14,1,41,58,72,117,168])lamp(at(z,-5.08))
 for(const side of [-1,1]){
  for(const z of [81,85.6,90.2,94.8,99.4]){
   if(side>0&&abs(z-85)<4)continue
   recess(at(z,side*5.79,side>0?PI:0))
  }
  for(let z=155;z<197;z+=2.2){
   if(side>0&&z>183)continue
   if(side<0&&abs(z-158)<3.6)continue
   const p=at(z,side*7.16)
   p.box(0,.83,0,3.22,4.84,.57,stone)
   p.box(0,3.25,0,3.23,.17,.73,'#e1c49d')
  }
 }
 for(let z=119;z<=138;z+=2.14){
  const p=at(z,-5.73)
  p.box(0,-.18,0,3.12,1.22,.4,stone)
  railing(p,3,.44,white)
  p.box(-1.4,.58,0,.31,1.98,.39,stone)
 }
 const shelter=at(168,6.03,PI)
 bench(shelter)
 for(const x of [-1.22,1.22])shelter.cyl(x,1,-.44,.072,2.27,iron)
 for(let i=-4;i<=4;i++){
  const a=i*.28
  shelter.box(0,1.9+.68*cos(a),.08+.68*sin(a),2.72,.087,.219,iron,0,0,0,a)
 }
 const cafe=at(33,7.18,PI)
 cafe.box(0,1.24,-1.45,6.55,5.1,3,'#974432')
 cafe.box(0,3.83,-1.45,6.81,.25,3.38,'#51382a')
 cafe.box(0,1.72,.13,5.91,2.65,.14,'#344243')
 for(let i=-3;i<=3;i++)cafe.box(i*.96,1.72,.24,.083,2.68,.097,iron)
 cafe.box(0,3.11,.81,6.56,.1,1.74,'#513328',0,0,0,.21)
 cafe.sign(0,3.3,1.68,2.71,.49,'СОЮЗ',white,'#543329')
 cafe.box(0,-.37,1.59,6.38,1.16,3.24,'#946d4e')
 for(const x of [-2,0,2]){
  cafe.cyl(x,.56,1.86,.08,.83,iron)
  cafe.cyl(x,.98,1.86,.87,.064,'#75492f')
  for(const k of [-1,1]){
   cafe.cyl(x+k*.63,.36,1.86,.081,.46,iron)
   cafe.cyl(x+k*.63,.61,1.86,.46,.07,iron)
   cafe.box(x+k*.83,.88,1.86,.08,.49,.42,iron)
  }
 }
 noStop(at(68,-3.84,PI/2))
 noStop(at(196,-3.74,-PI/2))
 const bar=art.place(-34,height(-34,210),210,-.76)
 bar.box(0,.49,0,.31,1.17,.36,'#ba522e')
 bar.box(1.92,.91,0,3.84,.095,.092,white)
 for(let i=0;i<6;i++)bar.box(.36+i*.61,.91,0,.33,.1,.1,'#bf382b')
 art.identify(null)
}

// Brick houses on the uphill side. Origins follow their street-facing edges.
function brickRow(art,height){
 art.level('public',1250)
 const green='#306656'
 for(const [x,z,u,v,depth,brick,label] of [
  [-120,105,-112,115,14.8,'#efe0bf','7/18'],
  [-112,115,-107,121,9,'#d9a958','7'],
  [-101,128,-94,136,14.6,'#ba6043','7А']
 ]){
  const a=atan2(v-z,u-x),w=hypot(u-x,v-z),mid=(x+u)/2,b=(z+v)/2
  art.identify('Алексея Реброва, '+label)
  const p=art.place(mid,height(mid,b),b,a),trim=label==='7'?green:white
  p.box(0,2.2,-depth/2,w,10,depth,brick)
  p.part('mansard',0,8,-depth/2,w+.63,1.78,depth+.72,label==='7'?green:'#8e6350')
  p.box(0,.06,.02,w,1.72,.19,'#a68260')
  for(const h of [3.74,7.1])p.box(0,h,0,w+.31,.21,.44,trim)
  const count=Math.floor(w/3)
  for(let j=0;j<count;j++){
   const t=(j+.5)*w/count-w/2
   for(const h of [2.06,5.26]){
    p.box(t,h,.07,1.86,2.2,.14,trim)
    p.box(t,h,.16,1.55,1.92,.08,'#414951',0,0,1)
    p.box(t,h,.21,.08,1.94,.07,trim)
    p.box(t,h+.47,.21,1.61,.09,.07,trim)
    p.box(t,h-1.06,.18,2.05,.11,.45,trim)
   }
   if(label==='7'){
    const [tx,,tz]=p.world(t-1.2,0,.82)
    art.place(tx,height(tx,tz),tz).part('spire',0,3,0,1.37,6.59,1.37,'#35502d')
   }
  }
 }
 art.identify(null)
}

export function rebrovaBays(){
 // Perpendicular parking along the wooded side of the last bend.
 return [0,1,2,3].map(i=>[-48+1.98*i,184.4+2.2*i,-.84,0])
}
