import * as T from './three.module.min.js'
import {elbrusBounds as bounds,summit} from './elbrus-places.js?v=4'
import {lodges,valleyPaths,forest} from './elbrus-sites.js?v=2'
import {roundRibbon} from './road-bends.js?v=1'
import {cableways} from './elbrus-lifts.js?v=1'
import {elbrusLife} from './elbrus-life.js?v=2'

const {west,east,north,south}=bounds
const step=20,cols=(east-west)/step+1,rows=(south-north)/step+1
const clamp=T.MathUtils.clamp

export function elbrusTerrain(bytes){
 const samples=new Uint16Array(bytes)
 if(samples.length!==cols*rows)throw Error('Invalid Elbrus elevation grid')
 const at=(i,j)=>samples[j*cols+i]*.1-880
 function surface(x,z){
  if(x<west||x>east||z<north||z>south)return
  const u=(x-west)/step,v=(z-north)/step
  const i=Math.min(cols-2,Math.floor(u)),j=Math.min(rows-2,Math.floor(v)),a=u-i,b=v-j
  const p=at(i+1,j),q=at(i,j+1)
  return a+b<=1?at(i,j)*(1-a-b)+p*a+q*b:at(i+1,j+1)*(a+b-1)+p*(1-b)+q*(1-a)
 }
 return {surface,at}
}

// A common edge on all patches prevents cracks when the more detailed
// summit patches come into view. Only the interior changes sampling density.
function patch(terrain,i0,j0,i1,j1,stride){
 const pos=[],uv=[],indices=[]
 const n=Math.ceil((i1-i0)/stride),m=Math.ceil((j1-j0)/stride)
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
  const u=Math.min(i1,i0+i*stride),v=Math.min(j1,j0+j*stride)
  const x=west+u*step,z=north+v*step
  let height=terrain.at(u,v)
  // Interpolate only at shared borders, using the same edge vertices
  // on the 20 m and 80 m grids. Interior samples preserve the full DEM.
  if(stride===1&&(i===0||i===n)&&j%4){
   height=T.MathUtils.lerp(terrain.at(u,v-j%4),terrain.at(u,Math.min(j1,v-j%4+4)),j%4/4)
  }
  if(stride===1&&(j===0||j===m)&&i%4){
   height=T.MathUtils.lerp(terrain.at(u-i%4,v),terrain.at(Math.min(i1,u-i%4+4),v),i%4/4)
  }
  pos.push(x,height,z)
  uv.push(u/(cols-1),1-v/(rows-1))
  const a=j*(n+1)+i
  if(i&&j)indices.push(a-n-2,a-1,a-n-1,a-n-1,a-1,a)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 g.setIndex(indices)
 g.computeVertexNormals()
 return g
}

function rocks(art,ground){
 art.level('land',2500)
 art.identify('Скалы Пастухова')
 // The outcrops run up the southern slope in narrow, broken bands.
 const stone=['#5b5753','#454443','#766e67','#504d4a']
 for(let i=0;i<114;i++){
  const f=i/113
  const x=-20982-66*f+Math.sin(i*.46)*6,z=63316-474*f
  const side=Math.sin(i*3.27)
  const width=5+7*(.5+.5*Math.cos(i*2.42))
  for(const k of [-1,1]){
   const u=x+side*width*.55+k*6,v=z+Math.cos(i*1.13)*3
   const h=3.3+Math.abs(Math.sin(i*1.29))*6
   const q=art.place(u,ground(u,v),v,-.15+Math.sin(i)*.24)
   q.part('stone',0,.28*h,0,width*1.48,h,12,stone[(i+k+1)%4],.55*Math.sin(i),.12)
   q.part('stone',1.6,.32*h,1.4,width*.8,h*.68,9.4,stone[(i+2)%4],.14,-.26)
  }
 }
 art.identify('Эльбрус · Западная вершина')
 const [x,z]=summit
 const q=art.place(x,ground(x,z),z)
 for(let i=0;i<13;i++)q.part('stone',Math.sin(i*2.3)*1.15,.24,Math.cos(i*2.3)*1.15,.94,.84,1.3,stone[i%4])
 q.cyl(0,1.66,0,.045,3.28,'#4c5358')
 q.box(.53,2.89,0,1.06,.49,.05,'#bd443b')
 art.identify(null)
}

// Round sharp corners inside the available approach and exit lengths.
// Keep the road ends fixed so adjoining sections meet at their junctions.
// Follow the survey with a continuous ribbon. The Baksan data extends
// well beyond the height grid, so clip at the last in-bounds point.
export function valleyRibbon(points,ground,width,water){
 const vertices=[],indices=[],shades=[]
 const color=new T.Color(water?'#608590':'#676665')
 const trim=new T.Color(water?'#37636b':'#b09e82')
 const samples=[]
 for(let i=1;i<points.length;i++){
  const [x,z]=points[i-1],[u,v]=points[i]
  const length=Math.hypot(u-x,v-z)
  if(!length||ground(x,z)==null)continue
  const end=ground(u,v)==null?T.MathUtils.clamp((east-x)/(u-x),0,1):1
  const count=Math.ceil(length*end/7)
  for(let k=0;k<=count;k++){
   if(!k&&samples.length)continue
   const t=end*k/count
   samples.push([x+(u-x)*t,z+(v-z)*t])
  }
  if(end!==1)break
 }
 if(samples.length<2)return
 for(let i=0;i<samples.length;i++){
  const [x,z]=samples[i]
  const [a,b]=samples[Math.max(0,i-1)],[u,v]=samples[Math.min(i+1,samples.length-1)]
  const length=Math.hypot(u-a,v-b)
  if(!length)continue
  const ax=(v-b)/length,az=(a-u)/length
  const base=vertices.length/3
  for(const offset of [-1,-.86,0,.86,1]){
   const px=Math.min(east,x+ax*offset*width/2),pz=z+az*offset*width/2
   const h=ground(px,pz)??ground(x,z)
   vertices.push(px,h+(Math.abs(offset)===1?-.18:.23),pz)
   const shade=Math.abs(offset)===1?trim:color
   shades.push(shade.r,shade.g,shade.b)
  }
  if(base)for(let j=0;j<4;j++){
   const a=base+j
   indices.push(a-5,a,a-4,a-4,a,a+1)
  }
 }
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 geometry.setAttribute('color',new T.Float32BufferAttribute(shades,3))
 geometry.setIndex(indices)
 geometry.computeVertexNormals()
 return geometry
}

function valley(group,art,ground){
 const colors=['#bea58a','#d8d4c3','#978878','#c7bdac']
 const roofs=['#574c49','#3b5057','#834837','#454644']
 art.level('public',4200)
 for(const [i,[x,z,w,d,a,levels]] of lodges.entries()){
  const h=(levels??(w*d>150?3:1))*3.1
  const base=ground(x,z)
  if(base==null)continue
  const q=art.place(x,base,z,a)
  const district=Math.hypot(x+19250,z-70415)<780||Math.hypot(x+16582,z-71552)<550
  art.identify(district?(x< -18000?'Поляна Азау':'Терскол'):null)
  // Anchor buildings to both the uphill and downhill corners.
  let foot=base-2
  for(const u of [-w/2,w/2])for(const v of [-d/2,d/2]){
   const y=ground(x+u*Math.cos(a)-v*Math.sin(a),z+u*Math.sin(a)+v*Math.cos(a))
   foot=Math.min(foot,y??base)
  }
  q.box(0,(h+foot-base)/2,0,w,h+base-foot,d,colors[i%4])
  q.part('mansard',0,h+.82,0,w+.65,1.8,d+.62,roofs[(i*3)%4])
  for(const side of [-1,1])for(let j=0;j<h/3.1;j++){
   if(!district){
    q.box(0,1.82+3.1*j,d*.5*side,w*.82,1.27,.18,'#394e56')
    continue
   }
   const count=Math.max(1,Math.floor(w/3.4))
   const spacing=w/count
   for(let n=0;n<count;n++){
    const u=(n+.5-count/2)*spacing
    const y=1.82+3.1*j
    const depth=d*.5*side
    q.box(u,y,depth,spacing*.7,1.63,.15,'#e9e0d0')
    q.box(u,y,depth+side*.11,spacing*.61,1.36,.12,'#394e56',0,0,(j+n+i)%4===0?2:1)
    q.box(u,y,depth+side*.19,.07,1.4,.08,'#dfd4c8')
    if(j&&n%2===1&&w>11){
     q.box(u,y-.94,depth+side*.61,spacing*.86,.14,1.17,'#55443a')
     q.box(u,y-.5,depth+side*1.18,spacing*.86,.77,.09,'#775941')
    }
   }
  }
 }
 art.identify(null)
 const channel=new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,shininess:24})
 const road=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 for(const [kind,points] of valleyPaths){
  const water=kind==='river',w=water?8:kind==='primary'?7.2:4
  const geometry=valleyRibbon(water?points:roundRibbon(points,w),ground,w,water)
  if(!geometry)continue
  const mesh=new T.Mesh(geometry,water?channel:road)
  mesh.name=water?'Река · Баксанское ущелье':'Дорога · Баксанское ущелье'
  group.add(mesh)
 }
 art.level('trees',1650)
 for(let i=0;i<forest.length;i+=2){
  const x=forest[i],z=forest[i+1]
  const y=ground(x,z)
  if(y>1980||y<1030)continue
  const h=13+4*Math.sin(i*.73)
  const q=art.place(x,y,z)
  q.cyl(0,h*.22,0,.42,h*.5,'#64513f')
  q.part('spire',0,h*.64,0,h*.61,h*.91,h*.61,i%4?'#335437':'#3a563e')
  if(i%6===0){
   q.part('spire',0,h*.44,0,h*.71,h*.39,h*.71,'#2a4736')
   q.part('hedge',1.4,.45,-1.5,1.7,1.15,1.8,'#608043')
  }
 }
}

export function buildElbrus(scene,art,terrain,refresh){
 const group=new T.Group()
 const map=new T.TextureLoader().load(new URL('./elbrus.jpg?v=1',import.meta.url).href,refresh)
 group.userData.map=map
 map.colorSpace=T.SRGBColorSpace
 map.anisotropy=4
 const material=new T.MeshLambertMaterial({map,side:T.DoubleSide})
 material.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 slopePos;\n'+s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n slopePos=position;')
  s.fragmentShader='varying vec3 slopePos;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
   // Keep crags and snow ripples legible below the satellite pixel scale.
   vec2 p=slopePos.xz+.39*slopePos.y;
   float fade=1.-smoothstep(90.,1100.,length(vViewPosition));
   vec2 cell=floor(p*4.);
   float noise=fract(52.982*fract(dot(cell,vec2(.06711056,.00583715))))-.5;
   float ripple=sin(p.x*.43+sin(p.y*.24))*cos(p.y*.36);
   outgoingLight*=1.+fade*(.12*noise+.05*ripple);
   float snowline=smoothstep(1950.,3200.,slopePos.y);
   outgoingLight+=diffuseColor.rgb*mix(.7,.12,snowline);
   outgoingLight+=vec3(.018,.026,.015)*(1.-snowline);
   #include <opaque_fragment>`)
 }
 // Use 20 m detail across the caldera and the upper glacier, with wider
 // sampling on the distant valleys. Match the outermost grid at the seams.
 for(let j=(54000-north)/step;j<rows-1;j+=100)for(let i=0;i<cols-1;i+=100){
  const x=west+(i+50)*step,z=north+(j+50)*step
  const summitArea=Math.hypot(x-summit[0],z-summit[1])<5800
  const stride=summitArea||Math.hypot(x+18700,z-69000)<6500||Math.hypot(x+15000,z-72300)<5100?1:4
  const mesh=new T.Mesh(patch(terrain,i,j,Math.min(cols-1,i+100),Math.min(rows-1,j+100),stride),material)
  mesh.name='Эльбрус'
  group.add(mesh)
 }
 scene.add(group)
 rocks(art,terrain.surface)
 valley(group,art,terrain.surface)
 const lifts=cableways(group,art,terrain.surface)
 const life=elbrusLife(group,art,terrain.surface,refresh)
 group.userData.active=false
 group.userData.update=(time,cam,on,people,season,night,day)=>{
  const {x,z}=cam.position
  group.userData.active=x> -25500&&x< -10500&&z>61000&&z<77000&&cam.position.y<9500
  if(group.userData.active)lifts(time)
  life(time,cam.position,on,people,season,night,day,group.userData.active)
 }
 return group
}
