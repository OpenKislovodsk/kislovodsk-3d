import * as T from './three.module.min.js'

// Parts for rooms. Everything of one material is merged into a single mesh,
// so a furnished hall takes about a dozen draw calls. Patterns are painted
// on canvases when the visitor comes in, nothing is downloaded.
const {abs,cos,sin,PI,floor,min,max,hypot}=Math
export const tau=2*PI
export const hash=i=>{const f=sin(i*127.13+31.79)*43758.55;return f-floor(f)}

function canvas(w,h,paint,repeat=true){
 if(typeof document==='undefined'||!document.createElement)return null
 const el=document.createElement('canvas')
 el.width=w;el.height=h
 const c=el.getContext('2d')
 if(!c)return null
 paint(c,w,h)
 const map=new T.CanvasTexture(el)
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
 if(repeat)map.wrapS=map.wrapT=T.RepeatWrapping
 return map
}
// Tiles wrap: every stroke is repeated across the borders.
const wrapped=(c,w,h,draw)=>{for(const x of [-w,0,w])for(const y of [-h,0,h]){c.save();c.translate(x,y);draw();c.restore()}}
export const patterns={
 marble:()=>canvas(1024,1024,(c,w,h)=>{
  c.fillStyle='#ddd8cd';c.fillRect(0,0,w,h)
  for(let i=0;i<70;i++){
   const x=hash(i)*w,y=hash(i+90)*h,r=60+170*hash(i+40)
   wrapped(c,w,h,()=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,i%3?'#c9c1b24d':'#ece8df55');g.addColorStop(1,'#d5cfc300');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)})
  }
  for(let i=0;i<46;i++){
   let x=hash(i+7)*w,y=hash(i+17)*h,a=hash(i+27)*tau
   const points=[[x,y]]
   for(let j=0;j<16;j++){a+=(hash(i*31+j)-.5)*1.3;x+=cos(a)*26;y+=sin(a)*26;points.push([x,y])}
   wrapped(c,w,h,()=>{c.strokeStyle=['#8f857480','#a2977f70','#f4f1ea99'][i%3];c.lineWidth=1+2.4*hash(i+3);c.beginPath();points.forEach(([u,v],j)=>j?c.lineTo(u,v):c.moveTo(u,v));c.stroke()})
  }
  c.strokeStyle='#8d847555';c.lineWidth=2
  for(const x of [0,512])for(const y of [0,512])c.strokeRect(x,y,512,512)
 }),
 stoneFloor:()=>canvas(1024,1024,(c,w,h)=>{
  for(let i=0;i<8;i++)for(let j=0;j<8;j++){
   const v=126+30*hash(i*13+j*7)
   c.fillStyle=`rgb(${v},${v*.96},${v*.91})`;c.fillRect(i*128,j*128,128,128)
   for(let k=0;k<26;k++){const s=hash(i*91+j*57+k);c.fillStyle=k%2?'#ffffff12':'#00000012';c.fillRect(i*128+s*110,j*128+hash(s*99+k)*120,18,3+5*s)}
   c.strokeStyle='#5d594f66';c.strokeRect(i*128,j*128,128,128)
  }
 }),
 parquet:()=>canvas(1024,1024,(c,w,h)=>{
  c.fillStyle='#4a2c18';c.fillRect(0,0,w,h)
  const s=128
  for(let i=-1;i<9;i++)for(let j=-1;j<9;j++)for(let k=0;k<4;k++){
   const v=hash(((i+8)%8)*31+((j+8)%8)*17+k*5),across=(i+j)%2===0
   c.fillStyle=`rgb(${128+44*v},${78+30*v},${42+18*v})`
   if(across)c.fillRect(i*s+2,j*s+k*32+1,s-4,30);else c.fillRect(i*s+k*32+1,j*s+2,30,s-4)
  }
  c.fillStyle='#2f1a0e'
  for(let i=0;i<9;i++)for(let j=0;j<9;j++){c.save();c.translate(i*s,j*s);c.rotate(PI/4);c.fillRect(-11,-11,22,22);c.restore()}
 }),
 tiles:()=>canvas(512,512,(c)=>{
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){const v=hash(i*7+j*13);c.fillStyle=`rgb(${196+18*v},${180+16*v},${150+14*v})`;c.fillRect(i*128,j*128,128,128);c.strokeStyle='#8c7f68';c.lineWidth=5;c.strokeRect(i*128,j*128,128,128)}
 }),
 plaster:()=>canvas(256,256,(c)=>{
  c.fillStyle='#fff';c.fillRect(0,0,256,256)
  for(let i=0;i<900;i++){c.fillStyle='#00000005';c.fillRect(hash(i)*256,hash(i+.5)*256,1+3*hash(i+2),1+3*hash(i+3))}
 }),
 wood:()=>canvas(256,512,(c)=>{
  c.fillStyle='#e8ded4';c.fillRect(0,0,256,512)
  for(let i=0;i<120;i++){c.strokeStyle=i%3?'#6b4a3033':'#ffffff33';c.lineWidth=1+3*hash(i);const x=hash(i+5)*256;c.beginPath();c.moveTo(x,0);c.bezierCurveTo(x+14*(hash(i+8)-.5),170,x-14*(hash(i+9)-.5),340,x,512);c.stroke()}
 }),
 // Soft contact shadow, laid flat under furniture.
 shade:()=>canvas(128,128,(c)=>{const g=c.createRadialGradient(64,64,6,64,64,64);g.addColorStop(0,'#000000c0');g.addColorStop(.55,'#00000062');g.addColorStop(1,'#00000000');c.fillStyle=g;c.fillRect(0,0,128,128)},false)
}
// A sheet of small paintings, documents and labels: 8 by 8 cells.
export function sheet(cells,mural){
 return canvas(2048,2048,c=>{
  c.fillStyle='#d8cfb8';c.fillRect(0,0,2048,2048)
  cells.forEach((draw,i)=>{c.save();c.translate(i%8*256,floor(i/8)*256);c.beginPath();c.rect(0,0,256,256);c.clip();draw(c,i);c.restore()})
  if(mural){c.save();c.translate(0,1024);mural(c);c.restore()}
 },false)
}
export const cells={
 text:(lines,ground='#f4efe2',ink='#7c2320',font='Georgia,serif')=>c=>{
  c.fillStyle=ground;c.fillRect(0,0,256,256);c.fillStyle=ink;c.textAlign='center';c.textBaseline='middle'
  let size=Math.min(64,190/lines.length)
  c.font=`700 ${size}px ${font}`
  size*=min(1,232/max(...lines.map(l=>c.measureText(l).width)))
  c.font=`700 ${size}px ${font}`
  lines.forEach((l,i)=>c.fillText(l,128,128+(i-(lines.length-1)/2)*size*1.25))
 },
 landscape:seed=>c=>{
  const g=c.createLinearGradient(0,0,0,150);g.addColorStop(0,'#7fa3c4');g.addColorStop(1,'#efe2c6');c.fillStyle=g;c.fillRect(0,0,256,256)
  for(const [n,color] of ['#8fa0ad','#6f8a78','#4e6d42'].entries()){
   c.fillStyle=color;c.beginPath();c.moveTo(0,256)
   for(let x=0;x<=256;x+=16)c.lineTo(x,95+n*42-(46-n*13)*abs(sin(x*.021*(1+n*.5)+seed*2.3+n))-10*hash(seed+x+n))
   c.lineTo(256,256);c.fill()
  }
  for(let i=0;i<16;i++){c.fillStyle='#2f4c2bcc';const x=hash(seed*9+i)*256,s=12+22*hash(i+seed);c.beginPath();c.moveTo(x,235-s*1.8);c.lineTo(x-s*.4,240);c.lineTo(x+s*.4,240);c.fill()}
 },
 photo:seed=>c=>{
  c.fillStyle='#efe6d2';c.fillRect(0,0,256,256)
  const g=c.createRadialGradient(128,110,20,128,128,150);g.addColorStop(0,'#bda98a');g.addColorStop(1,'#5b4a38');c.fillStyle=g;c.fillRect(24,24,208,208)
  const people=1+floor(3*hash(seed))
  for(let i=0;i<people;i++){const x=128+(i-(people-1)/2)*58,s=people===1?1.35:.9;c.fillStyle='#2f261e';c.beginPath();c.ellipse(x,214,36*s,72*s,0,PI,tau);c.fill();c.fillStyle='#d8c3a0';c.beginPath();c.ellipse(x,214-88*s,15*s,20*s,0,0,tau);c.fill();c.fillStyle='#3b2d22';c.beginPath();c.ellipse(x,214-97*s,16*s,14*s,0,PI,tau);c.fill()}
 },
 papers:seed=>c=>{
  c.fillStyle='#8b5a3a';c.fillRect(0,0,256,256)
  for(let i=0;i<9;i++){const x=12+(i%3)*82,y=12+floor(i/3)*82,v=hash(seed*3+i);c.fillStyle=['#efe5cd','#d9c9a8','#b7a78c'][i%3];c.fillRect(x+4*v,y,62+8*v,66);c.fillStyle='#4a3d3088';if(v>.45)c.fillRect(x+10,y+9,50,36);else for(let j=0;j<6;j++)c.fillRect(x+10,y+10+j*8,46-14*hash(j+i),2.5)}
 },
 map:()=>c=>{
  c.fillStyle='#e8d9a8';c.fillRect(0,0,256,256)
  c.fillStyle='#c7b877';c.beginPath();c.moveTo(0,150);c.bezierCurveTo(60,110,130,190,256,130);c.lineTo(256,256);c.lineTo(0,256);c.fill()
  c.strokeStyle='#3e7ba6';c.lineWidth=5;c.beginPath();c.moveTo(20,256);c.bezierCurveTo(90,170,70,110,150,90);c.bezierCurveTo(190,80,200,40,256,30);c.stroke()
  c.strokeStyle='#a33b2b';c.lineWidth=3;c.setLineDash([9,6]);c.beginPath();c.moveTo(0,60);c.lineTo(110,130);c.lineTo(256,190);c.stroke()
  c.fillStyle='#8c241c';for(let i=0;i<8;i++){c.beginPath();c.arc(20+220*hash(i),40+170*hash(i+4),5,0,tau);c.fill()}
 },
 // A musical evening: a singer by the grand piano in a full drawing room.
 // Painted 2048 by 1024 across the lower half of the sheet.
 evening:c=>{
  const dab=(x,y,w,h,a,color)=>{c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,a,0,tau);c.fill()}
  const g=c.createLinearGradient(0,0,0,1024);g.addColorStop(0,'#4a2a20');g.addColorStop(.55,'#8a5233');g.addColorStop(1,'#3d2118');c.fillStyle=g;c.fillRect(0,0,2048,1024)
  for(let i=0;i<900;i++)dab(hash(i)*2048,hash(i+.4)*620,18+46*hash(i+2),5+9*hash(i+3),hash(i+4)*3,['#a8683c30','#d39a5528','#5d301f3a','#c47f4a28','#6b4a3a30'][i%5])
  for(const x of [360,1690]){const w=c.createLinearGradient(x-90,0,x+90,0);w.addColorStop(0,'#c79a5a');w.addColorStop(.5,'#f3ddb0');w.addColorStop(1,'#c79a5a');c.fillStyle=w;c.fillRect(x-90,70,180,390);c.fillStyle='#5a3422';for(const u of [-92,-4,86])c.fillRect(x+u,66,8,398);c.fillRect(x-92,240,186,8);for(let i=0;i<40;i++)dab(x+(i%2?-125:125)+18*hash(i),70+i*10,34,12,.4,i%3?'#7d2a2a':'#983a34')}
  for(let r=90;r>10;r-=8)dab(1020,120,r*3,r*1.4,0,'#ffdf9a12')
  for(let i=0;i<9;i++)dab(940+i*20,120+14*sin(i*.8),5,11,0,'#fff0c4')
  const person=(x,y,s,i,back)=>{
   const cloth=['#26212a','#efe3cd','#6d2b2f','#34506a','#c7a05c','#4c5a42','#8a6f86','#3a2a26'][i%8],skin=['#dcae88','#cf9b74','#e6bd9a'][i%3],hair=['#2a1b14','#6b4428','#8d8378','#17120f'][i%4]
   dab(x,y+150*s,64*s,120*s,0,cloth);dab(x,y+70*s,56*s,34*s,0,cloth)
   for(let j=0;j<26;j++)dab(x+(hash(i*9+j)-.5)*100*s,y+(70+150*hash(i*5+j))*s,9*s,26*s,.5-hash(j+i),j%2?'#ffffff16':'#0000002a')
   dab(x,y+32*s,13*s,22*s,0,skin);dab(x,y,25*s,32*s,.05,skin)
   if(back)dab(x,y-3*s,27*s,32*s,0,hair)
   else{dab(x-2*s,y-16*s,27*s,19*s,-.1,hair);dab(x+8*s,y+6*s,14*s,18*s,0,'#b9744a30');for(const u of [-9,8])dab(x+u*s,y-1*s,3.4*s,2*s,0,'#3a241a');dab(x,y+15*s,6*s,2*s,0,'#9c4a40')}
   if(i%8===0)dab(x,y+62*s,13*s,30*s,0,'#f4eee2')
  }
  for(let i=0;i<19;i++)person(60+i*108+22*hash(i),470+36*hash(i+9),.82,i+3)
  // Grand piano with its lid up.
  c.fillStyle='#140f10';c.beginPath();c.moveTo(1130,640);c.lineTo(1610,560);c.lineTo(1600,360);c.bezierCurveTo(1480,370,1260,470,1130,600);c.fill()
  c.beginPath();c.moveTo(1100,640);c.lineTo(1640,625);c.lineTo(1640,720);c.lineTo(1100,730);c.fill();c.fillStyle='#d8b06a55';c.fillRect(1100,640,540,5);c.fillStyle='#efe6d2';c.fillRect(1090,705,40,14)
  for(const x of [1150,1600]){c.fillStyle='#140f10';c.fillRect(x,720,26,190)}
  person(1040,560,1.08,7);person(930,360,1.5,8)
  dab(1010,560,58,15,-.5,'#26212a');dab(1064,528,14,12,0,'#dcae88');dab(855,590,18,68,.25,'#26212a')
  for(let i=0;i<13;i++)person(70+i*165+40*hash(i+5),730+50*hash(i+3),1.3,i*3+1,i%4!==1)
  for(let i=0;i<700;i++)dab(hash(i+.3)*2048,hash(i+.8)*1024,8+20*hash(i),2+4*hash(i+1),hash(i+2)*3,i%2?'#ffd9a014':'#20100c1c')
 }
}

const worldScale={marble:.42,floor:.5,wall:.5,wood:.7}
export function roomKit({floorPattern='stoneFloor',gloss=60,art=[],mural=null}={}){
 const lots=new Map(),point=new T.Vector3(),normal=new T.Vector3(),paint=new T.Color(),textures=[]
 const tex=make=>{const map=make();if(map)textures.push(map);return map}
 const materials={
  marble:()=>new T.MeshPhongMaterial({map:tex(patterns.marble),vertexColors:true,shininess:40,specular:0x2c2a26}),
  floor:()=>new T.MeshPhongMaterial({map:tex(patterns[floorPattern]),vertexColors:true,shininess:gloss,specular:0x57524a}),
  wall:()=>new T.MeshLambertMaterial({map:tex(patterns.plaster),vertexColors:true}),
  wood:()=>new T.MeshPhongMaterial({map:tex(patterns.wood),vertexColors:true,shininess:35,specular:0x2a221a}),
  plain:()=>new T.MeshLambertMaterial({vertexColors:true}),
  polish:()=>new T.MeshPhongMaterial({vertexColors:true,shininess:90,specular:0x6a6a66}),
  leaf:()=>new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),
  art:()=>new T.MeshLambertMaterial({map:tex(()=>sheet(art,mural))}),
  glow:()=>new T.MeshBasicMaterial({vertexColors:true}),
  stained:()=>new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}),
  glass:()=>new T.MeshPhongMaterial({color:0xdfeef2,transparent:true,opacity:.16,shininess:140,specular:0xffffff,depthWrite:false,side:T.DoubleSide}),
  shade:()=>new T.MeshBasicMaterial({map:tex(patterns.shade),color:0,transparent:true,opacity:.55,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2})
 }
 function add(mat,geometry,matrix,color=0xffffff){
  if(!materials[mat])throw Error('Нет материала '+mat)
  if(!lots.has(mat))lots.set(mat,{position:[],normal:[],uv:[],color:[]})
  const lot=lots.get(mat),g=geometry.index?geometry.toNonIndexed():geometry
  const turn=new T.Matrix3().getNormalMatrix(matrix),{position,normal:n,uv}=g.attributes,scale=worldScale[mat]
  paint.set(color)
  for(let i=0;i<position.count;i++){
   point.fromBufferAttribute(position,i).applyMatrix4(matrix);normal.fromBufferAttribute(n,i).applyMatrix3(turn).normalize()
   lot.position.push(point.x,point.y,point.z);lot.normal.push(normal.x,normal.y,normal.z);lot.color.push(paint.r,paint.g,paint.b)
   if(scale){
    const x=abs(normal.x),y=abs(normal.y),z=abs(normal.z)
    if(y>x&&y>z)lot.uv.push(point.x*scale,point.z*scale)
    else if(x>z)lot.uv.push(point.z*scale,point.y*scale)
    else lot.uv.push(point.x*scale,point.y*scale)
   }else lot.uv.push(uv?uv.getX(i):0,uv?uv.getY(i):0)
  }
 }
 const unitBox=new T.BoxGeometry(),spin=new T.Object3D()
 function parts(base){
  const put=(mat,geometry,x,y,z,sx=1,sy=1,sz=1,color,[a=0,b=0,c=0]=[])=>{
   spin.position.set(x,y,z);spin.rotation.set(a,b,c,'YXZ');spin.scale.set(sx,sy,sz);spin.updateMatrix()
   add(mat,geometry,base.clone().multiply(spin.matrix),color)
  }
  const kit={
   put,
   box:(mat,x,y,z,w,h,d,color,turn)=>put(mat,unitBox,x,y,z,w,h,d,color,turn),
   tube:(mat,x,y,z,top,bottom,h,color,n=16,turn,open=false)=>put(mat,new T.CylinderGeometry(top,bottom,h,n,1,open),x,y,z,1,1,1,color,turn),
   ball:(mat,x,y,z,r,color,sy=1,n=14)=>put(mat,new T.SphereGeometry(r,n,Math.ceil(n*.7)),x,y,z,1,sy,1,color),
   lathe:(mat,x,y,z,profile,color,n=24)=>put(mat,new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),n),x,y,z,1,1,1,color),
   // A rod between two points.
   rod(mat,a,b,r,color,n=6){
    const from=new T.Vector3(...a),to=new T.Vector3(...b),way=to.clone().sub(from),length=way.length()
    const m=new T.Matrix4().compose(from.add(to).multiplyScalar(.5),new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),way.normalize()),new T.Vector3(1,1,1))
    add(mat,new T.CylinderGeometry(r,r,length,n),base.clone().multiply(m),color)
   },
   faces(mat,triangles,color){
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(triangles.flat(2),3));g.computeVertexNormals()
    add(mat,g,base,color)
   },
   // Cell `i` of the art sheet, facing local +z. `ratio` trims its height.
   picture(x,y,z,w,h,i,frame=0x5a3a22,turn,span=[1,1]){
    const g=new T.PlaneGeometry(1,1),uv=g.attributes.uv,e=.004
    for(let j=0;j<4;j++)uv.setXY(j,(i%8+e+uv.getX(j)*(span[0]-2*e))/8,1-(floor(i/8)+e+(1-uv.getY(j))*(span[1]-2*e))/8)
    const group=kit.at(x,y,z,...(turn??[0]))
    if(frame!==null)group.box('wood',0,0,.012,w+.09,h+.09,.03,frame)
    group.put('art',g,0,0,.03,w,h,1)
   },
   shadow:(x,z,w,d,turn=0)=>put('shade',new T.PlaneGeometry(1,1),x,.012,z,w,d,1,0xffffff,[-PI/2,0,turn]),
   at(x,y,z,ry=0){return parts(base.clone().multiply(new T.Matrix4().makeRotationY(ry).setPosition(x,y,z)))},
   // The inner face runs from a to b, the wall grows outwards to the right.
   wall(mat,a,b,height,color,holes=[],depth=.4){
    const dx=b[0]-a[0],dz=b[1]-a[1],length=hypot(dx,dz)
    const m=new T.Matrix4().makeBasis(new T.Vector3(dx/length,0,dz/length),new T.Vector3(0,1,0),new T.Vector3(-dz/length,0,dx/length)).setPosition(a[0],0,a[1])
    const shape=new T.Shape([[0,0],[length,0],[length,height],[0,height]].map(p=>new T.Vector2(...p)))
    for(const h of holes)shape.holes.push(outline(h))
    const side=parts(base.clone().multiply(m))
    side.put(mat,new T.ExtrudeGeometry(shape,{depth,bevelEnabled:false,curveSegments:10}),0,0,0,1,1,1,color)
    side.length=length
    return side
   }
  }
  return kit
 }
 const root=parts(new T.Matrix4())
 return Object.assign(root,{
  finish(){
   const group=new T.Group(),used={}
   for(const [name,lot] of lots){
    const g=new T.BufferGeometry()
    for(const [k,size] of [['position',3],['normal',3],['uv',2],['color',3]])g.setAttribute(k,new T.Float32BufferAttribute(lot[k],size))
    const mesh=new T.Mesh(g,used[name]=materials[name]())
    mesh.name=name
    mesh.castShadow=!['glow','stained','glass','shade'].includes(name);mesh.receiveShadow=!['glow','stained','shade'].includes(name)
    if(name==='shade')mesh.renderOrder=1
    if(name==='glass')mesh.renderOrder=3
    group.add(mesh)
   }
   return {group,materials:used,dispose(){for(const m of group.children){m.geometry.dispose();m.material.dispose()}textures.forEach(t=>t.dispose())}}
  }})
}
export function outline({at,y,w,h,arch=false},grow=0){
 const l=at-w/2-grow,r=at+w/2+grow,b=y-grow,p=new T.Path()
 const top=arch?y+h-w/2:y+h+grow
 p.moveTo(l,b);p.lineTo(l,top)
 if(arch)p.absarc(at,top,w/2+grow,PI,0,true)
 else p.lineTo(r,top)
 p.lineTo(r,b);p.closePath()
 return p
}
// Shape of the opening itself, for panes and stained glass.
export const opening=hole=>new T.Shape(outline(hole).getPoints(10))
