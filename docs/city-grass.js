import * as T from './three.module.min.js'
import {carriageway} from './crosswalks.js?v=2125'
import {bladeMaterial} from './grass-blades.js?v=2'

// Three connected triangles per shoot. Several blades share each root,
// leaving irregular gaps between groups of grass on the same patch.
export function lawnGeometry(count=48){
 const points=[],colors=[],indices=[],roots=[]
 for(let i=0;i<count;i++){
  const j=Math.floor(i/3)
  const a=j*2.399963+.23*Math.sin(j*5.2)
  const r=.49*Math.sqrt((j+.5)/Math.ceil(count/3))
  const dx=Math.cos(a+i*2.09),dz=Math.sin(a+i*2.09)
  const x=r*Math.cos(a)+.019*dx,z=r*Math.sin(a)+.019*dz
  const h=.57+.32*Math.cos(i*4.83)+.1*Math.sin(i*1.23)
  const width=.01+.005*Math.cos(i*1.43)
  const bend=.035+.027*Math.cos(i*2.8)
  const u=x+dx*bend*.38,v=z+dz*bend*.38
  const k=points.length/3
  points.push(x-width*dz,-.07,z+width*dx,x+width*dz,-.07,z-width*dx,
   u-.58*width*dz,h*.53,v+.58*width*dx,u+.58*width*dz,h*.53,v-.58*width*dx,
   x+dx*bend,h,z+dz*bend)
  indices.push(k,k+1,k+2,k+1,k+3,k+2,k+2,k+3,k+4)
  for(let n=0;n<5;n++)roots.push(x,z)
  const tint=.9+.1*Math.cos(i*4.4)
  for(const light of [.48,.52,.92,.92,1.22])colors.push(light*tint*.91,light*tint,light*tint*.76)
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(points,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 geo.setAttribute('grassRoot',new T.Float32BufferAttribute(roots,2))
 geo.setIndex(indices)
 geo.computeVertexNormals()
 return geo
}

// Match the ground's actual painted layers. Custom sidewalks and courtyards
// need not have a matching road record. Avoid reading the canvas back to CPU.
function lawnMaterial(clock,reach,near,mobile,levels,focus){
 const material=bladeMaterial(clock,reach)
 const compile=material.onBeforeCompile
 material.customProgramCacheKey=()=>'cityGrass'+mobile+levels.map(l=>l.span).join(',')
 material.onBeforeCompile=shader=>{
  compile(shader)
  shader.uniforms.lawnMap={get value(){return near.material.map}}
  shader.uniforms.lawnOrigin={value:near.position}
  shader.uniforms.lawnFocus={value:focus}
  let decl='uniform sampler2D lawnMap; uniform vec3 lawnOrigin; uniform vec2 lawnFocus; attribute vec2 grassRoot; attribute float innerGrass;\n'
  let sample=mobile?
   'vec3 lawn=texture2D(lawnMap,vec2(.5,.4375)+foot/vec2(16000.,-16000.)).rgb;':
   'vec3 lawn=texture2D(lawnMap,.5+(foot-lawnOrigin.xz)/vec2(3200.,-3200.)).rgb;'
  levels.forEach(({span,center,map},i)=>{
   shader.uniforms['lawnOrigin'+i]=center
   shader.uniforms['lawnMap'+i]=map
   decl+='uniform sampler2D lawnMap'+i+'; uniform vec2 lawnOrigin'+i+';\n'
   sample+='{vec2 st=(foot-lawnOrigin'+i+')/vec2('+span+'.,-'+span+'.);'
   sample+='float mixLevel=1.-smoothstep(.33,.49,max(abs(st.x),abs(st.y)));'
   sample+='vec3 layer=texture2D(lawnMap'+i+',st+.5).rgb;'
   sample+='if(mixLevel>0.&&dot(layer,layer)>.000001)lawn=mix(lawn,layer,mixLevel);}'
  })
  shader.vertexShader=decl+shader.vertexShader.replace('float tip=max(position.y,0.);',`
   vec2 foot=(instanceMatrix*vec4(grassRoot.x,0.,grassRoot.y,1.)).xz;
   ${sample}
   // A neutral surface, blue water or a brown path has no grass.
   float green=lawn.g-max(lawn.r,lawn.b);
   float growing=smoothstep(.012,.046,green)*smoothstep(.02,.06,lawn.g);
   // Taper around the visible ground rather than the eye. At an oblique
   // angle the near and far sides of the patch are at different depths.
   float edge=smoothstep(.55*bladeReach,bladeReach,distance(root.xz,lawnFocus));
   float nearFactor=1.-smoothstep(7.,15.,range);
   fade=(1.-edge)*mix(1.,nearFactor,innerGrass)*growing;
   float shade=smoothstep(.04,.24,lawn.g);
   vColor.rgb*=mix(vec3(.59,.71,.68),vec3(1.),shade);
   vColor.rgb=mix(vColor.rgb,lawn,edge*.82);
   float tip=max(position.y,0.);`)
 }
 return material
}

export function cityGrass(scene,height,mobile,near,d,blocked,levels=[]){
 const clock={value:0},reach={value:0},focus=new T.Vector2()
 const step=mobile?1.53:1.43,range=mobile?21:30
 const extent=Math.ceil((range+2)/step)
 const innerExtent=Math.ceil(16/step)
 const count=(2*extent+1)**2+(2*innerExtent+1)**2
 const mesh=new T.InstancedMesh(lawnGeometry(mobile?30:48),lawnMaterial(clock,reach,near,mobile,levels,focus),count)
 const inner=new T.InstancedBufferAttribute(new Float32Array(count),1)
 mesh.geometry.setAttribute('innerGrass',inner.setUsage(T.DynamicDrawUsage))
 mesh.name='Газоны Кисловодска'
 mesh.frustumCulled=false
 mesh.receiveShadow=true
 mesh.visible=false
 mesh.count=0
 mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
 scene.add(mesh)
 const dummy=new T.Object3D(),color=new T.Color(),look=new T.Vector3()
 const green=new T.Color(),dry=new T.Color()
 let paths,previous='',cells=new Map()
 function plant(a,b){
  const seed=Math.imul(a,7717)^Math.imul(b,491)
  const x=step*(a+.28*Math.sin(seed*3.4)),z=step*(b+.28*Math.cos(seed*1.7))
  if(x< -6050||x>6820||z< -7300||z>6250||paths(x,z)||blocked(x,z))return null
  const y=height(x,z)
  if(!Number.isFinite(y))return null
  const dx=height(x+1,z)-y,dz=height(x,z+1)-y
  if(!Number.isFinite(dx+dz)||Math.hypot(dx,dz)>.64)return null
  const lush=.52+.24*Math.sin(x*.37+Math.cos(z*.49))+.18*Math.cos(z*.53-x*.32)
  const size=step*(1.05+.11*Math.sin(seed*1.3))
  const h=.14+.19*lush+.038*Math.sin(seed)
  return {x,y,z,dx,dz,lush,size,h,seed}
 }
 return (cam,season,enabled,time=0)=>{
  const eye=cam.position
  mesh.visible=false
  if(!enabled||season==='winter'||!near.visible||!near.material.map||
    eye.x< -6150||eye.x>6920||eye.z< -7400||eye.z>6350)return
  const altitude=eye.y-height(eye.x,eye.z)
  if(!Number.isFinite(altitude)||altitude>=70)return
  clock.value=time
  // At an oblique angle the patch belongs around the point of interest,
  // not behind the viewer directly underneath the camera.
  if(cam.getWorldDirection)cam.getWorldDirection(look)
  const offset=Math.min(145,Math.max(0,altitude-3)/Math.max(.3,-look.y))
  focus.set(eye.x+look.x*offset,eye.z+look.z*offset)
  const i=Math.round(focus.x/step),j=Math.round(focus.y/step)
  reach.value=range*(1-T.MathUtils.smoothstep(altitude,45,70))
  mesh.visible=mesh.count>0
  const key=i+','+j+season
  if(key===previous)return
  previous=key
  paths??=carriageway({r:[...d.r,...d.p,...d.w.map(([,line])=>[10,'',line])]},1.35,0)
  green.set(season==='fall'?'#a98f40':season==='spring'?'#83b743':'#6e9d3d')
  dry.set(season==='fall'?'#cfaa50':season==='spring'?'#9eb856':'#a6ad56')
  const active=new Map()
  mesh.count=0
  for(let a=i-extent;a<=i+extent;a++)for(let b=j-extent;b<=j+extent;b++){
   if((a-i)**2+(b-j)**2>extent*extent)continue
   const cell=a*65536+b
   const item=cells.has(cell)?cells.get(cell):plant(a,b)
   active.set(cell,item)
   if(!item)continue
   const {x,y,z,dx,dz,lush,size,h,seed}=item
   dummy.position.set(x,y,z)
   const layers=(a-i)**2+(b-j)**2<=innerExtent*innerExtent?2:1
   for(let n=0;n<layers;n++){
    dummy.rotation.y=seed*2.4+n*1.3
    dummy.scale.set(size,h*(n?.74:1),size)
    dummy.updateMatrix()
    const m=dummy.matrix.elements
    m[1]=dx*m[0]+dz*m[2];m[9]=dx*m[8]+dz*m[10]
    inner.setX(mesh.count,n)
    mesh.setMatrixAt(mesh.count,dummy.matrix)
    color.copy(green).lerp(dry,.42*(1-lush)).multiplyScalar(.85+.16*Math.sin(seed*1.21+n))
    mesh.setColorAt(mesh.count++,color)
   }
  }
  cells=active
  mesh.visible=mesh.count>0
  if(mesh.visible)for(const attr of [mesh.instanceMatrix,mesh.instanceColor,inner]){
   attr.clearUpdateRanges()
   attr.addUpdateRange(0,mesh.count*attr.itemSize)
   attr.needsUpdate=true
  }
 }
}
