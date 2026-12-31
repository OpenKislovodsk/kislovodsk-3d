import * as T from './three.module.min.js'
import {roadMesh} from './jilyTerrain.js?v=21323'
import {village} from './gum.js?v=21323'
import {railNorth,railSouth,railYard,railPlatforms,railBridges,railCrossings,railHouses} from './rail-data.js?v=5'
import {terminalName,terminalPoint,terminalYaw,terminalPlatform,stationBuildings,platformHeight,railElevation} from './rail-corridor.js?v=4'

const {atan2,hypot,PI}=Math
const steel='#59616a',cream='#fff3db',olive='#3d6358',glass='#34546a',yellow='#e2b865'
const routeName='Железная дорога Кисловодск — Минеральные Воды'

// Repeat the sleeper pattern along measured track length rather than
// allocating a separate object for each of the 170,000 sleepers.
function bedMaterial(){
 const canvas=document.createElement('canvas')
 canvas.width=128
 canvas.height=32
 const c=canvas.getContext('2d')
 c.fillStyle='#776f67'
 c.fillRect(0,0,128,32)
 c.fillStyle='#b2a998'
 c.fillRect(7,10,114,12)
 c.fillStyle='#4b4541'
 c.fillRect(7,22,114,2)
 for(const x of [31,97]){
  c.fillStyle='#453d38'
  c.fillRect(x-6,8,12,16)
  c.fillStyle='#b7b6ab'
  c.fillRect(x-3,0,6,32)
 }
 const map=new T.CanvasTexture(canvas)
 map.colorSpace=T.SRGBColorSpace
 map.wrapT=T.RepeatWrapping
 map.anisotropy=4
 return new T.MeshLambertMaterial({map,side:T.DoubleSide})
}
function track(group,art,axis,material,main){
 const rows=[[-2.65,-.76],[-1.51,.24],[1.51,.24],[2.65,-.76]]
 const wire=[[-.045,6.38],[.045,6.38]]
 const color='#817b73'
 let distance=0,post=0
 for(let i=0;i<axis.length-1;i+=64){
  const part=axis.slice(i,i+65)
  const bed=roadMesh(part,rows,[color,color,color,color])
  bed.name=routeName
  const surface=roadMesh(part,[[-1.46,.32],[1.46,.32]],['#fff','#fff'])
  const uv=[]
  for(const [j,[x,z]] of part.entries()){
   if(j)distance+=hypot(x-part[j-1][0],z-part[j-1][1])
   uv.push(0,distance/.64,1,distance/.64)
  }
  surface.geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  surface.material=material
  surface.name=routeName
  group.add(bed,surface)
  if(!main)continue
  const cable=roadMesh(part,wire,[steel,steel])
  cable.name=routeName
  group.add(cable)
  for(const side of [-1,1]){
   const rail=roadMesh(part,[[side*.76-.065,.46],[side*.76+.065,.46]],['#cacbcb','#d9d9d9'])
   rail.name=routeName
   group.add(rail)
  }
 }
 if(!main)return
 for(let i=1;i<axis.length;i++){
  const [x,z,h]=axis[i-1],[u,v,y]=axis[i],len=hypot(u-x,v-z)
  if(!len)continue
  while(post<len){
   const t=post/len
   const f=art.place(x+(u-x)*t,h+(y-h)*t-880,z+(v-z)*t,-atan2(u-x,v-z))
   const side=axis===railNorth?-1:1
   const dx=side*3.5
   f.cyl(dx,3.42,0,.19,8.5,'#909894')
   f.box(dx*.5,7.14,0,3.86,.09,.1,steel)
   f.rod(dx,5.66,0,dx*.35,7.14,0,.077,steel)
   f.rod(dx*.35,7.14,0,0,6.38,0,.052,steel)
   post+=48
  }
  post-=len
 }
}
function bridges(art){
 for(const [i,j] of railBridges){
  for(let k=i;k<j;k++){
   const [x,z,h]=railNorth[k],[u,v,y]=railNorth[k+1]
   const len=hypot(x-u,z-v),f=art.place((x+u)/2,(h+y)/2-880,(z+v)/2,-atan2(u-x,v-z))
   const slope=atan2(h-y,len)
   f.box(2.35,-.74,0,10.8,1.3,len+.1,'#a09d91',0,0,0,slope)
   for(const side of [-1,1]){
    f.box(2.35+side*5.25,.44,0,.28,1.08,len+.07,'#b6b3a8',0,0,0,slope)
    f.box(2.35+side*5.25,1.08,0,.13,.12,len+.07,steel,0,0,0,slope)
   }
  }
 }
}
function platforms(group,art){
 for(const [name,outline] of [...railPlatforms,['Минеральные Воды',terminalPlatform]]){
  const label=name==='Минеральные Воды'?terminalName:name
  const top=new T.ShapeGeometry(new T.Shape(outline.map(([x,z])=>new T.Vector2(x,-z))))
  top.rotateX(-PI/2)
  const {position}=top.attributes
  for(let i=0;i<position.count;i++)position.setY(i,platformHeight(name,position.getX(i),position.getZ(i)))
  top.computeVertexNormals()
  const mesh=new T.Mesh(top,new T.MeshLambertMaterial({color:'#c5beb1',side:T.DoubleSide}))
  mesh.name=label
  group.add(mesh)
  art.identify(label)
  let edge=0,start,end
  for(let i=1;i<outline.length;i++){
   const [x,z]=outline[i-1],[u,v]=outline[i],length=hypot(u-x,v-z)
   const y=platformHeight(name,x,z),h=platformHeight(name,u,v)
   const f=art.place((x+u)/2,(y+h)/2,(z+v)/2,atan2(v-z,u-x))
   f.box(0,-.55,0,length,1.1,.14,'#9e9789',0,atan2(h-y,length))
   if(length>edge){edge=length;start=outline[i-1];end=outline[i]}
   if(length<12)continue
   f.box(0,.025,0,length,.05,.17,'#f3d352',0,atan2(h-y,length))
   for(let k=12;k<length;k+=32)f.cyl(k-length/2,2.4,0,.09,4.8,steel)
  }
  const a=start,b=end
  const x=(a[0]+b[0])/2,z=(a[1]+b[1])/2
  const f=art.place(x,platformHeight(name,x,z),z,atan2(b[1]-a[1],b[0]-a[0]))
  for(const side of [-1,1]){
   f.cyl(side*2.8,1.6,0,.1,3.2,steel)
   f.frame(0,2.82,0,side===1?0:PI).sign(0,0,.09,5.8,.87,name.toUpperCase(),cream,'#244561')
  }
  if(edge>40){
   f.box(0,4.16,0,24,.22,3.8,olive)
   for(const u of [-10,-5,0,5,10]){
    f.cyl(u,2,0,.17,4.2,steel)
    f.box(u,.55,0,2.7,.15,.54,'#916641')
   }
  }
 }
}
function stationBuildingsAt(art,terrain){
 for(const [name,x,z,w,d,a] of stationBuildings){
  const base=terrain.surface(x,z,true)
  const f=art.place(x,base,z,a)
  const large=w>50
  const height=large?8.9:5.3
  const color=name==='Пятигорск'?'#debf99':name==='Ессентуки'?'#d2c5ab':'#eabf73'
  art.identify('Станция '+name)
  f.box(0,height/2-1,0,w,height+2,d,color)
  f.box(0,height,0,w+.6,.4,d+.7,cream)
  f.part('pyr',0,height+1.5,0,w+1.3,3,d+1.1,olive)
  for(const side of [-1,1]){
   const front=f.frame(0,0,side*d/2,side===1?0:PI)
   const columns=Math.floor(w/3.4)
   for(let i=0;i<columns;i++){
    const u=(i+.5)*w/columns-w/2
    for(let j=0;j<(large?2:1);j++){
     const y=j*3.78+2.41
     front.box(u,y,.08,2.3,3.28,.23,cream)
     front.box(u,y,.23,2,2.92,.13,glass)
     front.box(u,y,.3,.1,3.1,.09,cream)
    }
   }
   front.box(0,3.1,1.65,10,6.2,3.34,color)
   front.box(0,5.91,2.2,12,.45,4.5,cream)
   front.box(0,2.4,3.36,6.4,4.8,.23,glass)
   for(const u of [-4.8,4.8])front.box(u,2.92,4.16,.56,5.78,.56,cream)
   front.sign(0,5.32,3.36,8.6,.87,name.toUpperCase(),cream,'#37506a')
  }
 }
}
function station(art){
 const [x,z]=terminalPoint
 const h=railNorth.at(-1)[2]-880
 const f=art.place(x,h,z,terminalYaw)
 art.identify(terminalName)
 f.box(0,-.31,36,154,.98,52,'#b6b7af')
 for(const side of [-1,1]){
  for(const u of [24,38,52,66]){
   const q=f.frame(side*u,.18,30,0)
   q.box(0,.12,0,5,.24,3.7,'#988b7b')
   q.box(0,.23,0,4.68,.12,3.38,'#524b39')
   q.cyl(0,1.95,0,.31,3.5,'#66543e')
   q.part('hedge',0,4.7,0,4.6,4.82,4.6,'#587b3b')
   q.part('hedge',.63,5.93,.42,2.9,3.23,3.1,'#77964c')
   q.box(0,.55,2.6,3.22,.13,.62,'#955d36')
   q.box(0,.97,2.31,3.22,.73,.1,'#9c673c')
   for(const k of [-1,1])q.box(k*1.3,.27,2.6,.12,.56,.53,steel)
  }
  for(const u of [15,45,75]){
   const q=f.frame(side*u,.18,51,0)
   q.cyl(0,2.8,0,.15,5.6,steel)
   q.cyl(0,.45,0,.38,.9,steel)
   q.part('orb',0,5.7,0,.68,.68,.68,cream,0,0,1)
  }
 }
 f.box(0,-.22,-18,136,1.1,19,'#c1bbaa')
 f.box(57,.02,-23.5,284,1.88,23,'#b4ae9e')
 f.box(0,4.83,0,96,10.5,17,yellow)
 f.box(0,5.8,0,35,12.4,21,'#f1ce81')
 for(const side of [-1,1]){
  const wing=f.frame(side*32,0,0,0)
  wing.part('pyr',0,11.84,0,34,3.64,18.6,olive)
  for(const z of [-8.58,8.58]){
   for(const y of [2.8,7.35]){
    for(let i=-4;i<=4;i++){
     wing.box(i*3.38,y,z,2.04,3.34,.2,cream)
     wing.box(i*3.38,y,z+Math.sign(z)*.16,1.66,2.95,.17,glass)
     wing.box(i*3.38,y,z+Math.sign(z)*.27,.09,3.05,.06,cream)
    }
   }
   for(const y of [1.05,5.16,9.77,10.45])wing.box(0,y,z,32.6,.32,.68,cream)
  }
  const portico=f.frame(0,0,side*10.5,side===1?0:PI)
  const white='#f5f2e9',bronze='#554e43'
  // The deep semicircular colonnade wraps the entrance on both sides.
  for(let i=0;i<7;i++){
   const u=(i-3)*4.12
   portico.box(u,3.42,.14,3.36,6.3,.28,white)
   portico.box(u,3.44,.33,2.72,5.94,.18,glass)
   portico.part('orb',u,6.41,.35,2.74,2.74,.22,glass)
   portico.box(u,3.2,.48,.12,5.64,.09,white)
   portico.box(u,5.61,.48,2.74,.14,.08,white)
  }
  const entry=portico.frame(0,0,.6,0)
  for(let i=0;i<=16;i++){
   const a=(i-8)*PI/16
   const col=entry.frame(14.94*Math.sin(a),0,14.94*Math.cos(a),a)
   col.cyl(0,4.99,0,.85,8.94,white)
   col.cyl(0,.46,0,1.12,.79,'#a0988a')
   col.box(0,9.5,0,1.25,.57,1.28,white)
   col.box(0,9.81,0,1.42,.12,1.45,white)
   if(i===16)continue
   const arc=entry.frame(15*Math.sin(a+PI/32),0,15*Math.cos(a+PI/32),a+PI/32)
   for(const [y,h,w,d,color] of [[9.98,.32,3.1,1.84,white],[10.64,1,3.09,1.62,'#e5e2d7'],[11.25,.27,3.2,2.15,white]]){
    arc.box(0,y,0,w,h,d,color)
   }
   arc.box(0,11.34,-6.84,3.03,.37,13.99,'#dad8d0')
   for(let j=0;j<4;j++)arc.box((j-1.5)*.72,10.79,.85,.34,.43,.15,white)
  }
  for(let i=0;i<5;i++)portico.box(0,.08+i*.12,15.9-i*.58,30,.2,1.14,'#bdb6a6')
  for(const [u,text] of [[-5.4,'МИНЕРАЛЬНЫЕ'],[6.8,'ВОДЫ']]){
   const a=u/15
   const sign=entry.frame(15*Math.sin(a),0,15*Math.cos(a),a)
   sign.sign(0,12.52,.8,text==='ВОДЫ'?6.2:12.2,1.6,text,'#235575','#f1f1ec')
  }
  const monument=entry.frame(0,0,7,0)
  monument.box(0,.38,0,3.52,.76,3.52,'#756861')
  monument.box(0,1.78,0,2.28,2.12,2.28,'#865443')
  monument.box(0,2.94,0,2.65,.24,2.65,'#a4896d')
  monument.part('orb',0,3.62,0,1.15,1.28,1.57,bronze)
  monument.part('orb',0,4.29,.22,.62,.81,.6,bronze)
  for(const k of [-1,1]){
   monument.box(k*.95,4.36,0,1.82,.36,.76,bronze,0,k*.82)
   monument.box(k*1.86,5.27,0,.85,.21,.74,bronze,0,k*.68)
  }
 }
 f.part('pyr',0,13.32,0,36,3.8,22,olive)
 f.cyl(0,15.05,0,10,2.65,cream)
 f.cyl(0,17.22,0,8.8,3.84,yellow)
 for(let i=0;i<16;i++){
  const a=i*PI/8
  const q=f.frame(0,0,0,a)
  q.box(0,17.43,4.34,1.12,2.73,.28,glass)
  q.cyl(.8,17.36,4.6,.25,3.92,cream)
 }
 f.cyl(0,19.21,0,10,.49,cream)
 f.part('ringRoof',0,20.32,0,10.1,3.62,10.1,'#899093')
 f.cyl(0,22.7,0,1.43,1.94,cream)
 f.part('spire',0,25.3,0,1.88,5.12,1.88,'#aaa99d')
 f.part('orb',0,27.82,0,.57,.57,.57,'#d3ae4d')
 art.identify(null)
}
export function buildRail(group,art,terrain){
 const mat=bedMaterial()
 art.level('land',660)
 for(const axis of [railNorth,railSouth])track(group,art,axis,mat,true)
 for(const [,axis] of railYard)track(group,art,axis,mat,false)
 bridges(art)
 for(const [x,z] of railCrossings){
  const y=railElevation(x,z,8)
  if(y==null)continue
  const f=art.place(x,y,z,0)
  f.box(0,.02,0,7,.09,7,'#646566')
 }
 art.level('public',1700)
 platforms(group,art)
 stationBuildingsAt(art,terrain)
 station(art)
 village(art,(x,z)=>terrain.surface(x,z,true),railHouses)
}
