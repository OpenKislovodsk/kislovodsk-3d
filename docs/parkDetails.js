// Lower Park. Dimensions are estimated from map footprints and oblique photographs.
// Stonework stays in the monument models. The water is a separate seasonal layer.
import * as T from './three.module.min.js'
import {raised} from './raised-letters.js?v=1'
const {PI,cos,sin,hypot,atan2}=Math
const white='#fffaf0',trim='#d7d4ca',graphite='#414b4e',bronze='#805837',patina='#62452e'
const frogX=-261,frogZ=-2,colX=-264,colZ=151
const frogAngles=[.78,PI-.78,PI+.78,-.78]

// The basin has four curved lobes separated by the short straight sections
// at the corners. Its shallow, tan floor is visible through the water.
function basinOutline(){
 const points=[]
 for(let i=0;i<4;i++){
  const a=i*PI/2
  for(let j=-9;j<=9;j++){
   const t=j*PI/18
   const u=3.65*sin(t),v=4.65+1.88*cos(t)
   points.push([u*cos(a)-v*sin(a),u*sin(a)+v*cos(a)])
  }
 }
 return points
}
function rim(p,points,y,w,h,color){
 for(let i=0;i<points.length;i++){
  const [x,z]=points[i],[X,Z]=points[(i+1)%points.length]
  const l=hypot(X-x,Z-z)
  p.box((x+X)/2,y,(z+Z)/2,l+w*.62,h,w,color,atan2(Z-z,X-x))
 }
}
function frog(p){
 const ball=(x,y,z,w,h,d,c=bronze)=>p.part('orb',x,y,z,w,h,d,c)
 p.cyl(0,.09,0,1.12,.19,patina)
 p.part('stone',0,.17,0,1.1,.24,.94,bronze)
 ball(0,.48,-.1,.64,.52,.77)
 ball(0,.7,.19,.67,.42,.53)
 ball(0,.625,.36,.56,.2,.35,patina)
 for(const s of [-1,1]){
  ball(s*.21,.875,.23,.19,.18,.2)
  ball(s*.21,.89,.315,.091,.091,.058,'#30291d')
  ball(s*.32,.34,-.13,.36,.38,.59,patina)
  p.rod(s*.26,.46,.13,s*.34,.26,.24,.113,bronze)
  p.rod(s*.34,.26,.24,s*.31,.19,.43,.106,bronze)
  ball(s*.31,.21,.42,.16,.078,.21)
  for(let j=-1;j<=1;j++)p.rod(s*.31,.202,.43,s*.31+.06*j,.19,.55,.031,bronze)
 }
 p.box(0,.69,.485,.36,.035,.066,'#432c1d')
}
export function frogCourt(s,height){
 const p=s.place(frogX,height(frogX,frogZ)+.21,frogZ)
 const points=basinOutline()
 rim(p,points,.04,.42,.66,'#b59376')
 rim(p,points,.382,.49,.105,'#dbbda0')
 rim(p,points,.34,1.05,.066,'#d9bf9a')
 // The bronze work stands on a low stone plinth with a fluted stem.
 p.cyl(0,.31,0,2.68,.38,'#aa9b87')
 p.cyl(0,.52,0,2.2,.14,bronze)
 p.part('cup',0,.65,0,1.65,.18,1.65,patina)
 p.cyl(0,1,0,.62,.56,bronze)
 p.cyl(0,1.34,0,.88,.21,patina)
 p.part('cup',0,1.55,0,3.22,.42,3.22,bronze)
 p.cyl(0,1.78,0,3.28,.11,patina)
 p.cyl(0,1.845,0,3.08,.022,'#9eb9ad')
 p.cyl(0,2.84,0,.51,2,bronze)
 for(let j=0;j<16;j++){
  const a=j*PI/8,q=p.frame(0,0,0,a)
  q.cyl(.25,2.87,0,.064,1.82,'#9a7047')
  q.part('orb',.68,.75,0,.45,.41,.25,patina,0,.63)
  q.part('orb',1.26,1.56,0,.67,.19,.28,'#a47e53',0,.55)
 }
 for(const y of [2,2.96,3.55,3.83])p.cyl(0,y,0,.75,.1,patina)
 p.part('cup',0,4.09,0,2.12,.49,2.12,bronze)
 p.cyl(0,4.36,0,2.19,.11,patina)
 p.cyl(0,4.425,0,2.04,.022,'#9eb9ad')
 p.part('orb',0,4.62,0,.47,.5,.47,patina)
 p.cyl(0,4.99,0,.145,.36,bronze)
 for(const a of frogAngles)frog(p.frame(4.82*cos(a),.31,4.82*sin(a),a+PI/2))
}

// The curved wings leave a central east-west passage beneath the upper
// gallery. Keep the inner courtyard open on the city side.
const colAngle=PI/2+.34,plazaHeight=-56.131
// The terrain grid is too coarse for the level forecourt. Blend its
// elevation into the surrounding hillside at existing terrain nodes.
export function parkGrade(x,z,raw){
 const d=Math.max(Math.abs(x-colX),Math.abs(z-colZ))
 if(d>=55)return raw
 const u=Math.min(1,Math.max(0,(55-d)/28))
 return raw+(plazaHeight-raw)*u*u*(3-2*u)
}
// A roof footprint cannot describe an open arcade. Override only the
// two pool rims and the paved court leading to the central passage.
export function parkWalkable(x,z){
 if(hypot(x-frogX,z-frogZ)<7.15)return false
 const dx=x-colX,dz=z-colZ
 if(Math.abs(dx)>30||Math.abs(dz)>30)return
 const r=hypot(dx,dz)
 if(r<5.72)return false
 const u=dx*cos(colAngle)+dz*sin(colAngle),v=dz*cos(colAngle)-dx*sin(colAngle)
 if(Math.abs(u)<.63&&v<0&&v>-27)return true
 if(r<9.06||v>0&&r<20.5&&Math.abs(u)<12)return true
}
function col(p,x,z){
 p.box(x,.12,z,.91,.24,.91,trim)
 p.cyl(x,.31,z,.735,.16,white)
 p.cyl(x,2.55,z,.55,4.34,white)
 p.cyl(x,4.74,z,.71,.16,trim)
 p.part('cup',x,4.98,z,.89,.35,.89,white)
 for(const u of [-1,1])for(const v of [-1,1])p.part('orb',x+u*.27,5.12,z+v*.27,.36,.39,.38,white)
 p.box(x,5.25,z,.91,.14,.91,white)
}
function arch(p,x,z,w,h,c=white){
 const half=w/2
 for(let i=0;i<10;i++){
  const a=i*PI/10,b=a+PI/10
  p.rod(x+half*cos(a),h+half*sin(a),z,x+half*cos(b),h+half*sin(b),z,.15,c)
 }
}
function parapet(p,width,z,gap=.31){
 p.box(0,6.14,z,width,.17,.45,white)
 p.box(0,7.11,z,width,.15,.48,white)
 const n=Math.ceil(width/gap)
 for(let j=0;j<n;j++){
  const x=(j+.5)*width/n-width/2
  p.cyl(x,6.68,z,.105,.82,white)
  p.part('orb',x,6.55,z,.215,.46,.215,white)
 }
 for(const s of [-1,1]){
  p.box(s*width/2,6.64,z,.26,.98,.43,white)
  p.box(s*width/2,7.14,z,.32,.14,.5,trim)
 }
}
export function parkColonnade(studio,at){
 studio.level('public',3100)
 const p=at(colX,colZ,colAngle)
 p.cyl(0,-2.4,0,45,5.18,'#c7b29a')
 const base=p.frame(0,.19,0)
 // The granite-edged fountain stands on its own low circular apron.
 base.cyl(0,.09,0,13.42,.18,'#b9b5a8')
 base.cyl(0,.4,0,10.72,.68,'#717375')
 base.cyl(0,.761,0,9.47,.05,'#5a9a9e')
 for(let i=0;i<48;i++){
  const f=base.frame(0,0,0,i*PI/24)
  f.box(5.05,.736,0,.71,.14,.68,i%2?'#929391':'#a1a29e',0,0,0,.12)
  f.box(5.355,.394,0,.06,.66,.706,'#777979')
  f.box(6.7,.127,0,.056,.14,.895,trim)
  if(i%2===0)f.cyl(4.6,.79,0,.16,.1,graphite)
 }
 base.cyl(0,.83,0,1.13,.17,'#464e4c')
 for(let i=0;i<7;i++){
  const f=base.frame(0,0,0,i*PI*2/7)
  f.part('stone',.4,.93,0,.47,.41,.39,graphite)
 }
 // Open arcades at the ends, pavilions behind the inner colonnade.
 for(const s of [-1,1]){
  const step=PI/18
  for(let i=0;i<9;i++){
   const a=s*(.66+i*step)
   const q=base.frame(0,0,0,a)
   col(q,0,-13.45)
   if(i>6||i<1)col(q,0,-16.02)
   col(q,0,-25.35)
   if(i===8)continue
   const wing=base.frame(0,0,0,a+s*step/2)
   const w=2*13.45*Math.tan(step/2)
   wing.box(0,-1.96,-19.33,4.54,4.14,13.17,'#d8c6ab')
   wing.box(0,5.53,-19.3,4.66,.47,13.47,white)
   wing.box(0,5.97,-19.3,4.7,.32,13.63,trim)
   // Терраса на крыше: тёмный настил, балюстрада с обеих сторон.
   wing.box(0,6.16,-19.3,4.63,.08,13.32,'#8b5c4a')
   parapet(wing,2*25.5*Math.tan(step/2),-25.62,.42)
   if(i%2)wing.box(0,6.5,-20.5,.42,.62,.42,white)
   wing.box(0,5.19,-25.55,4.5,.16,.42,trim)
   wing.box(0,5.85,-13.02,w+.07,.4,.36,white)
   wing.box(0,5.19,-13.42,w+.08,.16,.42,trim)
   parapet(wing,2*12.94*Math.tan(step/2),-12.96)
   if(i<7){
    // Задняя стена отступает от наружного ряда колонн.
    wing.box(0,2.71,-23.9,4.25,5.46,.3,'#efe9da')
    wing.box(0,2.6,-24.08,1.7,3.4,.1,'#475659')
    wing.box(0,2.6,-24.15,.08,3.4,.08,white)
    wing.box(0,2.71,-17.35,3.17,5.46,.25,'#e0d6c1')
    wing.box(0,2.66,-17.2,2.42,4.36,.08,'#475659')
    for(let j=-2;j<=2;j++)wing.box(j*.49,2.68,-17.08,.069,4.37,.13,white)
    wing.box(0,3.71,-17.08,2.42,.076,.13,white)
   }
   if(i%2===1){
    const pot=wing.frame(0,0,-11.7)
    pot.box(0,.36,0,1.06,.7,.87,white)
    for(let j=-1;j<=1;j++)pot.part('hedge',j*.33,.83,0,.52,.46,.83,'#578040')
    for(let j=0;j<6;j++)pot.part('orb',j*.175-.45,1.06,.21*sin(j*3),.36,.33,.46,i===3?'#d98744':'#bd465f')
   }
  }
  const end=base.frame(0,0,0,s*(.66+8*step))
  // Открытый торец: два пилона с каннелюрами и три колонны между ними.
  for(const w of [-14.1,-25.1]){
   end.box(0,2.95,w,1.7,5.9,1.7,white)
   end.box(0,.4,w,1.95,.8,1.95,trim)
   end.box(0,5.2,w,1.9,.2,1.9,trim)
   for(const u of [-.55,-.2,.2,.55]){
    end.box(s*.88,3,w+u,.06,4.2,.12,trim)
    end.box(u,3,w+(w>-20?.88:-.88),.12,4.2,.06,trim)
   }
  }
  for(const w of [-16.9,-19.6,-22.3])col(end,0,w)
  end.box(0,5.6,-19.6,1.1,.5,12.6,white)
  parapet(end.frame(0,0,-19.6,PI/2),12.8,0,.36)
  end.box(0,6.1,-19.54,.5,.23,13.3,trim)
  for(let i=0;i<3;i++)end.box(0,-.19,-13.6+i*.6,.63,.43,.7,trim)
 }
 const hall=base.frame(0,0,-15.8)
 hall.box(0,5.67,0,18.72,.83,5.84,white)
 hall.box(0,6.15,0,19.08,.24,6.07,trim)
 hall.box(0,10.68,0,17.1,.32,5.46,white)
 hall.box(0,10.93,0,17.55,.2,5.86,trim)
 hall.box(0,11.24,0,17,.47,5.21,'#718582')
 for(const side of [-1,1]){
  const f=hall.frame(0,0,side*2.81,side===1?0:PI)
  if(side===1)for(let j=-4;j<4;j++)col(f,(j+.5)*2.37,0)
  else{
   // Со стороны парка галерею несут три большие арки.
   for(const u of [-7.6,-2.55,2.55,7.6]){
    f.box(u,1.75,0,1.05,3.5,.8,white)
    f.box(u,3.36,0,1.25,.22,1,trim)
   }
   for(const c of [-5.07,0,5.07]){
    for(let j=0;j<14;j++){
     const u=(j+.5)*.3-2.1,y=3.4+Math.sqrt(Math.max(0,2.02**2-u*u))
     f.box(c+u,(y+5.9)/2,0,.31,5.9-y,.7,white)
    }
    arch(f,c,.4,4.04,3.4,trim)
    f.box(c,5.55,.42,.34,.5,.2,trim)
   }
   for(const u of [-2.55,2.55])f.box(u,4.6,0,1.05,2.6,.7,white)
  }
  for(let j=-5;j<=5;j++){
   const x=j*1.31
   f.box(x,8.05,-.2,1.27,3.66,.37,'#78868a')
   f.box(x,8.96,.028,.067,2.87,.08,trim)
   f.box(x,8.1,.049,1.21,.078,.11,trim)
   f.box(x+.65,8.03,.082,.19,3.64,.19,white)
   arch(f,x,.06,1.16,9.47)
  }
  f.box(0,10.25,0,16.12,.79,.43,white)
  f.box(0,6.52,.15,16.28,.27,.39,trim)
  for(let j=-5;j<=5;j++)f.box(j*1.31,10.39,.25,.31,.54,.25,trim)
  const tower=hall.frame(side*9.33,0,0)
  tower.box(0,5.77,0,3.84,11.54,6.32,white)
  tower.box(0,11.54,0,4.25,.34,6.69,trim)
  tower.box(0,11.87,0,4.98,.24,7.38,white)
  for(let j=0;j<4;j++){
   // Руст по всей высоте и сухарики под карнизом.
   const q=tower.frame(0,0,0,j*PI/2),d=j%2?1.93:3.17,w=2*(j%2?3.16:1.92)
   for(let k=0;k<13;k++)q.box(0,.65+k*.42,d,w,.07,.05,trim)
   for(let k=0;k<7;k++)q.box((k-3)*w/7,11.3,d+.2,.2,.24,.42,white)
  }
  tower.part('mansard',0,12.22,0,4.9,.5,7.3,'#7f8c88')
  for(let j=0;j<4;j++){
   const q=tower.frame(0,0,0,j*PI/2),d=j%2?1.93:3.17
   for(let k=0;k<11;k++)q.box(0,6.47+k*.395,d,.1+2*(j%2?3.16:1.92),.078,.075,trim)
   for(let k of [-1,1]){
    q.box(k*.68,8.23,d+.05,1.11,2.87,.1,graphite)
    q.part('orb',k*.68,9.63,d+.08,1.11,1.11,.11,graphite)
    arch(q,k*.68,d+.16,1.19,9.61)
    q.box(k*.68,8.47,d+.15,.076,3.24,.087,trim)
    q.box(k*.68,8.99,d+.15,1,.12,.1,trim)
   }
  }
 }
 // Красная рукописная вывеска на фризе.
 raised(hall,'Колоннада',0,5.42,3.06,1.05,.11,'#c22f2a',{first:1.15,gap:.14,slant:.28,lit:1})
 for(let i=0;i<8;i++)hall.rod(2.2+i*.42,6.25+.16*sin(i*.45),3.06,2.62+i*.42,6.25+.16*sin((i+1)*.45),3.06,.07,'#c22f2a',1)
 // Вазоны с красными цветами перед фонтаном, круглые кусты у крыльев.
 studio.level('land',620)
 for(const u of [-7.2,-2.4,2.4,7.2])for(const v of [12.2,16.4]){
  const q=base.frame(u,0,v)
  q.box(0,.3,0,1.3,.6,.9,'#ece7da')
  q.box(0,.6,0,1.4,.08,1,white)
  q.part('hedge',0,.98,0,1.35,.85,1.05,'#c2303a')
  for(let j=0;j<5;j++)q.part('orb',.45*sin(j*2.4),1.12+.12*cos(j),.34*cos(j*2.4),.5,.4,.46,j%2?'#d9434a':'#a92431')
 }
 for(const s of [-1,1]){
  const q=base.frame(s*14.4,0,14)
  q.cyl(0,.05,0,5.4,.14,'#6f9450')
  q.part('orb',0,1.15,0,2.6,2.3,2.6,'#4e7a35')
 }
 // Flower boxes and lightweight tables along the inner passage.
 studio.level('land',520)
 for(const s of [-1,1])for(let i=0;i<4;i++){
  const q=base.frame(0,0,0,s*(.86+i*.36))
  q.cyl(0,.72,-9.7,1.05,.068,white)
  q.cyl(0,.36,-9.7,.097,.74,graphite)
  for(const side of [-1,1]){
   q.box(.72*side,.43,-9.7,.47,.11,.48,white)
   q.box(.95*side,.62,-9.7,.1,.63,.48,white)
   for(const v of [-1,1])q.box(.75*side,.18,-9.7+v*.19,.041,.39,.049,graphite)
  }
  if(i%2===0){
   q.cyl(0,1.5,-9.7,.075,3,graphite)
   q.part('spire',0,2.58,-9.7,3.2,.7,3.2,'#eee4d2')
  }
 }
}

// Water is drawn in two local groups. The stream curves are static, with
// glints travelling from each nozzle to its landing point.
export function parkWater(scene,height){
 const groups=[]
 const water=new T.MeshBasicMaterial({color:0xb4edee,opacity:.63,transparent:true,depthWrite:false})
 const sparkle=new T.PointsMaterial({color:0xf5ffff,size:.084,opacity:.83,transparent:true,depthWrite:false})
 const jets=[],sample=new T.Vector3()
 function basin(x,z,name){
  const group=new T.Group()
  group.name=name
  group.position.set(x,height(x,z),z)
  scene.add(group)
  groups.push(group)
  return group
 }
 function jet(group,angle,from,y0,to,y1,rise,width){
  const point=(t,vector=new T.Vector3())=>vector.set(
   cos(angle)*(from+(to-from)*t),
   y0+(y1-y0)*t+4*rise*t*(1-t),
   sin(angle)*(from+(to-from)*t)
  )
  const curve=new T.CatmullRomCurve3(Array.from({length:9},(_,i)=>point(i/8)))
  const stream=new T.Mesh(new T.TubeGeometry(curve,12,width,5,false),water)
  group.add(stream)
  jets.push({point,group})
 }
 const frogs=basin(frogX,frogZ,'Лягушки')
 frogs.position.y+=.21
 const shape=new T.Shape(basinOutline().map(([x,z])=>new T.Vector2(x,-z)))
 const pool=new T.Mesh(new T.ShapeGeometry(shape),
  new T.MeshLambertMaterial({color:0x7aaca1,side:T.DoubleSide}))
 pool.rotation.x=-PI/2
 pool.position.y=.294
 frogs.add(pool)
 for(const a of frogAngles)jet(frogs,a,4.34,1,1.25,1.85,1.29,.023)
 for(let i=0;i<10;i++){
  const a=i*PI/5
  jet(frogs,a,1.04,4.4,1.49,1.85,.07,.024)
  jet(frogs,a,1.6,1.84,2.23,.3,.12,.026)
 }
 for(let i=0;i<5;i++)jet(frogs,i*PI*.4,.062,5.14,.75,4.43,.51,.021)
 const colon=basin(colX,colZ,'Колоннада')
 for(let i=0;i<24;i++)jet(colon,i*PI/12,4.6,1.024,1.3,.95,1.8,.018)
 for(let i=0;i<7;i++)jet(colon,i*PI*2/7,.24,1.23,1.21,.95,2.45,.032)
 const glints=groups.map(group=>{
  const streams=jets.filter(j=>j.group===group)
  const geometry=new T.BufferGeometry()
  const pos=new T.BufferAttribute(new Float32Array(streams.length*9),3)
  geometry.setAttribute('position',pos)
  const mesh=new T.Points(geometry,sparkle)
  mesh.frustumCulled=false
  group.add(mesh)
  return {pos,streams}
 })
 return (t,winter=false)=>{
  for(const group of groups)group.visible=!winter
  if(winter)return
  for(const {streams,pos} of glints){
   streams.forEach(({point},i)=>{
    for(let j=0;j<3;j++){
     const v=point((t*.00069+i*.31+j/3)%1,sample)
     pos.setXYZ(3*i+j,v.x,v.y,v.z)
    }
   })
   pos.needsUpdate=true
  }
 }
}

// Raised bedding is set back from the gallery paving and the public paths.
export function parkPlantings(art,height){
 art.level('trees',460)
 const petals=['#e53e63','#a82448','#f76b82','#f7acba']
 for(const side of [-1,1]){
  const z0=frogZ+side*8.5
  for(let j=0;j<10;j++){
   const z=z0+side*j*.94,x=frogX+(j%2)*.06
   const bed=art.place(x,height(x,z),z)
   bed.box(0,0,0,10.8,.34,.98,'#68743b')
   for(let i=-6;i<=6;i++){
    const u=i*.81
    bed.part('hedge',u,.31,0,.91,.45,1.1,'#437539')
    if(Math.abs(i)<6)bed.part('orb',u,.56,.12*cos(i),.88,.32,.91,petals[(j+Math.abs(i))%4])
   }
  }
  for(const x of [-265.8,-256.2]){
   const z=frogZ+side*17
   const tree=art.place(x,height(x,z),z)
   art.tree(tree,'beech',4.4,1.48,Math.floor(x+z),true)
  }
  for(let j=0;j<5;j++){
   const x=-256+j*.88,z=frogZ+side*6.14
   const p=art.place(x,height(x,z),z)
   p.part('parkShrub',0,.32,0,.92,.78,1.04,j%2?'#617c3d':'#517236')
   for(let i=0;i<5;i++)p.part('shrubFlower',.27*sin(i),.62,.29*cos(i),.21,.19,.22,petals[(j+i)%4],i,.32)
  }
 }
}

// The hotel's front is terraced into the slope. The two external flights
// meet on the curved landing above the central stone arch.
export function chessHouse(studio,at){
 studio.level('hotel',1400)
 studio.identify('Шахматный домик')
 const p=at(64,567,1.64).frame(0,-2.6,0)
 const cream='#eedda9',oak='#765433',rock='#a78563',light='#f9edcf',glass='#566264'
 const iron='#554a42',silver='#bcbcb6',rust='#a84830'
 const archWindow=(f,w,h,y,arched=true)=>{
  const r=w/2
  f.box(0,y+h/2,0,w,h,.19,glass)
  if(arched)f.part('orb',0,y+h,.025,w,w,.2,glass)
  f.box(0,y-.06,.05,w+.28,.15,.43,rock)
  for(let k=-2;k<=2;k++)f.box(k*w*.25,y+h*.5,.115,.075,h,.105,oak)
  for(const k of [-1,1])f.box(k*r,y+h*.5,.06,.125,h,.23,oak)
  for(const k of [.38,.82])f.box(0,y+h*k,.11,w,.078,.098,oak)
  if(!arched)return
  arch(f,0,.153,w,h+y,oak)
  for(let j=-2;j<=2;j++){
   const k=j*.33
   f.box(k*r,h+y+.43*r,.112,.054,Math.sqrt(1-k*k)*r,.1,oak)
  }
  f.box(0,h+y,.15,w,.079,.13,oak)
  for(let j=-2;j<=2;j++){
   const k=j*.33
   f.part('orb',k*r,y+h+.35*r,.119,.18*r,.18*r,.097,j%2?light:'#78a7b3')
  }
 }
 const band=(f,w,z,h)=> {
  f.box(0,h,z,w,.24,.43,light)
  f.box(0,h+.18,z,w+.11,.13,.58,silver)
 }
 const turret=(f,r,base,top)=>{
  f.cyl(0,(base+top)*.5,0,r*2,top-base,rock)
  for(let y=base+.26;y<top;y+=.42)f.cyl(0,y,0,r*2+.03,.054,'#9a7a57')
  f.cyl(0,top,0,r*2+.19,.37,light)
  f.cyl(0,top+.18,0,r*2+.2,.12,oak)
 }
 const railing=(f,w,z,y)=>{
  for(const v of [.28,.93])f.box(0,y+v,z,w,.061,.063,iron)
  for(let i=0;i<=Math.ceil(w/.38);i++){
   const x=(i/Math.ceil(w/.38)-.5)*w
   f.cyl(x,y+.49,z,.053,.96,iron)
  }
 }
 const lamps=(f,x,y,z)=>{
  f.box(x,y+.34,z,.44,.76,.46,rock)
  f.box(x,y+.75,z,.57,.135,.54,light)
  f.cyl(x,y+.83,z,.19,.21,iron)
  f.part('orb',x,y+1.11,z,.48,.47,.48,'#fff8dc',0,0,1)
 }
 // Rear hotel rooms and the upper terrace, set behind the low cafe wings.
 p.box(0,3.74,-2.36,41,10.12,10.26,cream)
 p.box(0,8.9,-2.36,41.46,.6,10.71,light)
 p.box(0,9.26,-2.36,41.71,.2,10.85,oak)
 p.box(0,9.4,-2.36,41.3,.13,10.55,'#77736c')
 for(let i=-6;i<=6;i++){
  const f=p.frame(3*i,0,2.88)
  if(Math.abs(i)>1)archWindow(f,1.74,2.4,5.48,false)
  archWindow(p.frame(i*3,0,-7.54,PI),1.82,2.34,5.41,false)
  archWindow(p.frame(i*3,0,-7.54,PI),1.82,2.63,1.05,false)
 }
 for(const sign of [-1,1]){
  for(let j=-1;j<=1;j++)archWindow(p.frame(sign*20.56,0,-2.36+j*3,-sign*PI/2),1.83,2.5,5.28,false)
  const wing=p.frame(sign*12.65,0,5.63)
  wing.box(0,-1.31,0,15.4,6.87,5.9,rock)
  wing.box(0,3.63,0,15.4,3,5.91,cream)
  wing.box(0,5.22,0,15.67,.27,6.18,light)
  band(wing,15.68,2.97,5.28)
  railing(wing,15.52,2.83,5.35)
  for(let j=-2;j<=2;j++){
   const f=wing.frame(j*3.02,0,2.99)
   archWindow(f,2.18,2.34,.46)
   f.box(0,.29,.11,2.73,.31,.37,rock)
   f.box(1.5,2.79,.09,.21,4.7,.32,light)
   if(j%2===0){
    const head=f.frame(0,5.4,.18)
    head.box(0,.18,0,2.38,.49,.22,silver)
    arch(head,0,.14,1.66,.44,silver)
    for(let i=-3;i<=3;i++)head.box(i*.2,.54,.05,.046,.71,.044,iron)
   }
  }
  for(const side of [-1,1]){
   const b=wing.frame(side*3.88,5.41,-.46)
   b.cyl(0,.4,0,.082,.8,iron)
   b.cyl(0,.82,0,1.14,.077,'#d6c397')
   for(const j of [-1,1]){
    b.box(j*.74,.4,0,.45,.087,.49,iron)
    b.box(j*.94,.67,0,.066,.67,.45,iron)
   }
  }
 }
 // Two differently shaped restaurant ends face the road.
 const end=p.frame(-18.05,0,7.2)
 turret(end,2.32,-4.6,7.43)
 end.part('cup',0,7.94,0,4.94,.9,4.94,cream)
 end.cyl(0,8.41,0,5.02,.21,oak)
 for(let i=0;i<12;i++){
  const q=end.frame(0,0,0,i*PI/6)
  q.box(0,8.62,2.27,.74,.48,.29,'#bb7755')
  q.part('pyr',0,8.98,2.27,.59,.34,.39,silver)
 }
 end.sign(0,4.53,2.36,3.07,.51,'СПОРТ-БАР',light,iron)
 const cafe=p.frame(17.2,0,7.48)
 cafe.cyl(0,-1.06,0,6.96,7.24,rock)
 cafe.cyl(0,3.74,0,7,2.46,cream)
 cafe.cyl(0,5.04,0,7.28,.22,light)
 for(let i=-2;i<=2;i++){
  const q=cafe.frame(0,0,0,i*.57)
  archWindow(q.frame(0,0,3.49),1.65,2.69,.5)
  q.box(0,.18,3.53,1.8,.19,.23,light)
  q.cyl(0,4.49,3.54,.29,.1,silver)
 }
 for(let i=-3;i<=3;i++){
  const q=cafe.frame(0,0,0,i*.46)
  q.box(0,6.29,3.29,1.54,.16,.17,light)
  for(let j=-3;j<=3;j++)q.cyl(j*.217,5.76,3.29,.04,1.04,iron)
 }
 // Portico and the four narrow, pointed windows on its upper level.
 const front=p.frame(0,0,8.23)
 front.box(0,1.64,-2.71,11.5,.32,5.48,rock)
 front.box(0,.52,-2.71,11.5,2,5.48,rock)
 front.box(0,5.18,-2.65,11.41,.34,5.52,cream)
 front.box(0,8.04,-2.65,11.42,5.87,5.54,cream)
 front.box(0,10.98,-2.65,11.63,.33,5.83,light)
 front.box(0,11.18,-2.64,11.71,.16,5.89,silver)
 for(let i=-2;i<=2;i++){
  const q=front.frame(i*1.94,0,0)
  q.box(0,11.49,0,.84,.47,.52,'#bf7c63')
  q.part('pyr',0,11.89,0,1.05,.36,.65,silver)
 }
 front.sign(0,10.31,.21,9.12,.76,'Шахматный домик',rust,cream)
 for(const s of [-1,1]){
  const tower=front.frame(s*5.46,0,.12)
  turret(tower,.74,-3.84,7.88)
  tower.cyl(0,9.66,0,1.49,3.5,cream)
  tower.cyl(0,11.42,0,1.74,.34,silver)
  tower.cyl(0,11.86,0,1.39,.61,'#d4d5ce')
  for(let i=0;i<11;i++)tower.cyl(.66*cos(i*PI/5.5),11.87,.66*sin(i*PI/5.5),.053,.58,iron)
  for(const u of [1.1,3.42]){
   const q=front.frame(s*u,0,.17)
   archWindow(q,1.38,1.88,6.23,false)
   for(const j of [-1,1]){
    q.rod(j*.69,8.08,.12,0,9.08,.12,.07,oak)
    q.rod(j*.4,8.09,.11,j*.37,8.63,.11,.044,oak)
   }
   for(let i=0;i<4;i++)q.box(0,8.18+i*.19,.055,1.31-i*.282,.22,.109,'#8198ab')
   for(let k=-2;k<=2;k++)q.part('orb',k*.21,5.88+.14*Math.abs(k),.066,.2,.2,.12,k%2?light:'#779aaf')
  }
 }
 for(let i=-1;i<=1;i++)archWindow(front.frame(i*3.36,0,-5.18),2.29,2.08,1.82)
 // The central plinth has an arched recess and a split stair wrapping
 // its outer ends. All lower slabs extend into the hillside.
 front.box(0,.18,1.8,4.86,3.12,3.62,rock)
 front.box(0,1.76,1.84,5.2,.21,3.84,light)
 front.box(0,.1,3.68,2.72,1.54,.14,'#4d4031')
 front.part('orb',0,.89,3.68,2.72,1.37,.13,'#4d4031')
 arch(front,0,3.76,2.81,.87,'#ad9171')
 for(const s of [-1,1]){
  for(let j=0;j<11;j++){
   const top=1.73-.179*j,x=s*(2.25+j*.302)
   front.box(x,top-2,1.8,.34,4,3.64,rock)
   front.box(x,top-.047,1.8,.34,.094,3.74,light)
  }
  for(let j=0;j<9;j++){
   const top=-.18-.179*j,z=3.71+j*.331
   front.box(s*4.21,top-1.7,z,2.28,3.4,.37,rock)
   front.box(s*4.21,top-.045,z,2.32,.09,.37,light)
  }
  for(const v of [.23,.88]){
   front.rod(s*2.36,1.81+v,3.58,s*5.32,.03+v,3.58,.073,iron)
   front.rod(s*5.27,.03+v,3.56,s*5.27,-1.63+v,6.48,.065,iron)
   front.rod(s*3.08,.03+v,3.56,s*3.08,-1.63+v,6.48,.065,iron)
  }
  for(let j=0;j<9;j++){
   const t=j/8
   front.cyl(s*(2.36+t*2.96),2.21-t*1.78,3.58,.054,.91,iron)
   for(const u of [3.08,5.27])front.cyl(s*u,.45-t*1.66,3.56+2.92*t,.051,.91,iron)
  }
  lamps(front,s*2.36,1.81,3.58)
  lamps(front,s*5.28,.03,3.58)
  lamps(front,s*5.28,-1.64,6.48)
 }
 studio.identify(null)
}
