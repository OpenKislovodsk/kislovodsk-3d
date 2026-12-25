import * as T from './three.module.min.js'
import {observatoryRoads,observatoryFences,observatoryBuildings} from './observatory-data.js?v=1'

export const hotelName='Гостиница «Обсерватория»'
export const stationName='Горная астрономическая станция ГАО РАН'
export const universityName='Кавказская горная обсерватория ГАИШ МГУ'
export const telescopeName='Телескоп SAI25 · Шаджатмаз'

const {sin,cos,atan2,hypot,ceil}=Math
const metal='#95a1a5',white='#eceeea',glass='#344854',roof='#495854'
const instruments=new Map([
 [411560856,telescopeName],[499778613,'Купол телескопа · ГАИШ МГУ'],
 [499778614,'Купол телескопа · ГАИШ МГУ'],[662836128,'Внезатменный коронограф Цейсс'],
 [662836125,'Фотогелиограф'],[232043112,'Телескоп МАСТЕР']
])

function dome(f,r,h,large=false){
 f.cyl(0,h/2,0,2*r,h,white)
 f.cyl(0,h-.35,0,2*r+.26,.38,metal)
 f.cyl(0,h,0,2*r+.45,.22,white)
 f.part('orb',0,h,0,2*r,2*r,2*r,white)
 // The two sliding shutters meet along the meridian.
 for(let i=0;i<16;i++){
  const a=i*Math.PI/16,b=(i+1)*Math.PI/16
  f.rod(r*cos(a),h+r*sin(a),0,r*cos(b),h+r*sin(b),0,.085,metal)
 }
 if(!large)return
 for(let i=0;i<32;i++){
  const a=i*Math.PI/16,b=(i+1)*Math.PI/16
  const x=(r+1.05)*cos(a),z=(r+1.05)*sin(a)
  f.box(x,h-.82,z,.075,1.06,.075,metal)
  for(const y of [h-.37,h-.83])f.rod(x,y,z,(r+1.05)*cos(b),y,(r+1.05)*sin(b),.07,metal)
  f.box(r*cos(a),h*.43,r*sin(a),.1,h*.86,.1,'#aeb9bb')
 }
 f.cyl(0,h-1.39,0,2*r+2.3,.25,metal)
 f.box(0,1.42,r,1.55,2.9,.25,glass)
 for(const side of [-1,1])f.box(side*(r-.12),h*.6,0,.39,1.1,1.35,glass)
}

function pavilion(f,w,d,h=3.7){
 f.box(0,h/2-1.8,0,w,h+3.6,d,white)
 f.box(0,h,0,w+.26,.21,d+.26,metal)
 for(const side of [-1,1]){
  for(let i=1;i<w;i+=.9)f.box(i-w/2,h/2,side*(d/2+.02),.035,h,.04,metal)
  for(let j=1;j<h;j+=.85)f.box(0,j,side*(d/2+.02),w,.035,.045,metal)
  for(let i=0;i<=w;i+=1.4)f.box(i-w/2,h+.54,side*d/2,.045,1.1,.045,metal)
  for(const y of [h+.48,h+1.03])f.box(0,y,side*d/2,w,.047,.047,metal)
 }
 f.box(-w*.3,1.35,d/2+.05,1.45,2.65,.1,'#31393d')
 for(const u of [-.11,.04,.24,.39]){
  f.box(u*w,1.69,d/2+.04,1.13,1.04,.15,'#afb9bc')
  f.box(u*w,1.69,d/2+.13,.97,.84,.04,glass)
 }
 for(let i=0;i<5;i++)f.box(-w*.3,.09*i,d/2+1.2-i*.24,2.14,.21,.34,'#999a92')
 for(const side of [-1,1])f.rod(-w*.3+side,1.3,d/2,-w*.3+side,.85,d/2+1.4,.06,metal)
}

function house(f,w,d,h,wall,shade){
 f.box(0,h/2-2,0,w,h+4,d,wall)
 const rise=Math.min(3.1,d*.24)
 const slope=atan2(2*rise,d)
 for(const side of [-1,1]){
  f.box(0,h+rise*.5,side*d*.25,w+.55,.2,hypot(d*.5,rise)+.46,shade,0,0,0,side*slope)
  f.box(0,h-.08,side*(d*.5+.15),w+.5,.17,.18,shade)
  for(let j=0;j<Math.floor(w/3.4);j++){
   const u=(j+.5)*w/Math.floor(w/3.4)-w*.5
   for(let floor=0;floor<Math.round(h/3.2);floor++){
    const y=1.68+3.2*floor
    f.box(u,y,side*(d/2+.065),1.43,1.58,.14,white)
    f.box(u,y,side*(d/2+.145),1.24,1.37,.04,glass)
    f.box(u,y,side*(d/2+.19),.07,1.42,.05,white)
   }
  }
 }
 for(const end of [-1,1]){
  for(let j=0;j<12;j++){
   const t=(j+.5)/12
   f.box(end*(w/2-.08),h+rise*t,0,.18,rise/12+.015,d*(1-t),wall)
  }
 }
 f.box(0,h+rise,0,w+.55,.17,.29,shade)
 f.box(-w*.5-.05,1.16,0,.14,2.31,1.32,glass)
}

function courtyard(road,ground,outline,color){
 const shape=outline.map(([x,z])=>new T.Vector2(x,z))
 const geometry=new T.BufferGeometry()
 const points=[]
 // Subdivide long triangles to follow the terrain inside the court.
 function triangle(a,b,c){
  if(Math.max(a.distanceTo(b),b.distanceTo(c),c.distanceTo(a))<=3){
   for(const {x,y:z} of [a,b,c])points.push(x,ground(x,z)+.13,z)
   return
  }
  const ab=a.clone().lerp(b,.5),bc=b.clone().lerp(c,.5),ca=c.clone().lerp(a,.5)
  triangle(a,ab,ca)
  triangle(ab,b,bc)
  triangle(ca,bc,c)
  triangle(ab,bc,ca)
 }
 for(const [a,b,c] of T.ShapeUtils.triangulateShape(shape,[]))triangle(shape[a],shape[b],shape[c])
 geometry.setAttribute('position',new T.Float32BufferAttribute(points,3))
 geometry.computeVertexNormals()
 const mesh=new T.Mesh(geometry,new T.MeshLambertMaterial({color,side:T.DoubleSide}))
 mesh.name='Двор обсерватории'
 road.add(mesh)
}

function instrumentsAtHotel(art,ground){
 for(const [x,z] of [[-5375,17739],[-5356,17736],[-5338,17731]]){
  const f=art.place(x,ground(x,z),z,.26)
  f.box(0,1,0,3.4,2.8,3.5,white)
  f.cyl(0,2.5,0,4.1,1.55,white)
  f.part('orb',0,3.1,0,4.1,3.3,4.1,white)
  f.box(0,3,1.94,.19,1.6,.21,metal)
 }
 const f=art.place(-5392,ground(-5392,17743),17743)
 dome(f,2.6,5.8)
 for(const x of [-5375,-5336]){
  const post=art.place(x,ground(x,17723),17723)
  post.cyl(0,6,0,.12,13,metal)
 }
}

function fences(art,ground){
 for(const line of observatoryFences)for(let i=2;i<line.length;i+=2){
  const a=line[i-2],b=line[i-1],dx=line[i]-a,dz=line[i+1]-b
  const count=ceil(hypot(dx,dz)/5)
  const base=art.place(a,0,b)
  for(let j=0;j<count;j++){
   const u=dx*j/count,v=dz*j/count,x=u+dx/count,z=v+dz/count
   const h=ground(a+u,b+v),y=ground(a+x,b+z)
   base.box(u,h+.94,v,.065,2,.065,'#505957')
   for(const level of [.32,1.86])base.rod(u,h+level,v,x,y+level,z,.037,'#5a625f')
  }
 }
}

export function buildObservatory(road,art,terrain,roadMesh,indexRoad){
 const ground=(x,z)=>terrain.surface(x,z,true)
 const tracks=[]
 for(const [width,,axis] of observatoryRoads){
  const path=[]
  for(let i=2;i<axis.length;i+=2){
   const a=axis[i-2],b=axis[i-1],dx=axis[i]-a,dz=axis[i+1]-b
   const count=ceil(hypot(dx,dz)/2)
   for(let j=0;j<count;j++){
    const x=a+dx*j/count,z=b+dz*j/count
    path.push([x,z,ground(x,z)+880])
   }
  }
  const x=axis.at(-2),z=axis.at(-1)
  path.push([x,z,ground(x,z)+880])
  const w=width/2,shade=width<2?'#c6a789':'#98968d'
  const mesh=roadMesh(path,[[-w-.6,-.18],[-w,.09],[0,.14],[w,.09],[w+.6,-.18]],
   ['#a99d83',shade,shade,shade,'#a99d83'])
  mesh.name='Дорога к обсерваториям'
  road.add(mesh)
  tracks.push([path,width<2])
 }
 for(const [path,foot] of tracks)indexRoad(path,foot)
 // The paved court wraps the three wings; the two round islands remain grass.
 courtyard(road,ground,[[-3954,17985],[-3937,17957],[-3902,17954],[-3880,17962],
  [-3853,17976],[-3847,17995],[-3863,18014],[-3862,18058],[-3904,18059],
  [-3925,18046],[-3948,18025],[-3954,18004]],'#c3ad9c')
 courtyard(road,ground,[[-5366,17624],[-5314,17615],[-5301,17632],[-5332,17641],[-5358,17638]],'#b4ad9b')
 courtyard(road,ground,[[-4238,18201],[-4224,18196],[-4211,18200],[-4208,18215],
  [-4221,18218],[-4229,18212],[-4235,18209]],'#b7ac9d')
 art.level('land',1800)
 for(const [x,z,r] of [[-3895,18032,5.6],[-3886,18043,3.8]]){
  const island=art.place(x,ground(x,z),z)
  island.cyl(0,.2,0,r*2,.44,'#7b8a55')
  island.cyl(0,.12,0,r*2+.25,.22,'#c2bdb0')
 }
 for(const [x,z] of [[-5349,17632],[-5356,17631],[-5363,17628]]){
  const table=art.place(x,ground(x,z),z,.25)
  for(const side of [-1,1]){
   table.box(side*.92,.38,0,.09,.83,.6,metal)
   table.box(0,.43,side*.65,2.4,.08,.29,'#805943')
  }
  table.box(0,.82,0,2.38,.09,.78,'#855d43')
 }
 fences(art,ground)
 for(const [id,x,z,w,d,angle] of observatoryBuildings){
  const hotel=x< -5200,university=x> -4300&&z>17740
  const name=instruments.get(id)||(hotel?hotelName:university?universityName:stationName)
  art.identify(name)
  const f=art.place(x,ground(x,z),z,angle)
  if(id===411560856){
   const tower=art.place(-4218.6,ground(-4218.6,18215.5),18215.5,.08)
   dome(tower,6.1,9.4,true)
   pavilion(tower.frame(0,0,-9,Math.PI),11.4,8.5,5.2)
  }else if(id===499778613||id===499778614){
   pavilion(f,w,d,3.5)
   dome(f.frame(0,3.55,0),2.52,.72)
  }else if(id===662836128||id===662845999||id===662846000||id===662846005||id===662836132){
   dome(f,d*.5,4.2)
  }else if(id===499778617||id===499778615||id===499778616||id===662836125){
   pavilion(f,w,d)
   if(id===499778615||id===499778616)f.box(0,4.17,0,w+.25,1,d+.25,metal)
  }else if(id===499778604||id===499778605||id===499778611){
   // The campus buildings have offset wings and separate pitched roofs.
   const parts=id===499778604?[[-3927,18027,35,11,.8],[-3912,18049,19,11,2.36]]:
    id===499778605?[[-3904,18002,36,11,.8],[-3885,18012,19,14,0]]:
    [[-3885,17978,33,12,.74]]
   for(const [u,v,l,b,a] of parts)house(art.place(u,ground(u,v),v,a),l,b,6.5,'#d2d2ca',roof)
  }else if(id===499778612){
   house(f,41,10.5,7.2,'#d9dcd2',roof)
   house(art.place(-3853.5,ground(-3853.5,18056),18056,1.57),15,11,5.4,'#d6d6d1',roof)
  }else{
   const h=w>20?6.4:3.7
   house(f,w,d,h,hotel?'#d4d7b9':university?'#dadbd7':'#cbc8b6',hotel?'#63403b':roof)
  }
 }
 art.identify(hotelName)
 instrumentsAtHotel(art,ground)
 art.identify(null)
}
