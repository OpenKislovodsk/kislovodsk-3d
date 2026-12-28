import * as T from './three.module.min.js'
import {reliefNoise} from './relief-noise.js?v=206'

const {PI,sin,cos,sqrt}=Math
const size=256,inside=.5/size,atlasHeight=384

// Each spray covers a short branch with three staggered shoots. The leaf
// size is a fraction of the whole spray, independent of the clump radius.
let atlas,parkAtlas
function twigTexture(park){
 const cached=park?parkAtlas:atlas
 if(cached)return cached
 const n=size,height=park?atlasHeight:n,data=new Uint8Array(n*height*4)
 const shoots=[-.27,0,.25]
 const stem=(x,k)=>.5+k*Math.min(1,x*2.2)+.04*sin(x*(6+k*9))
 // Extend the colour outside each cutout so that lower mip levels
 // keep their brightness when the transparent margins are filtered.
 for(let k=0;k<data.length;k+=4){
  data[k]=175
  data[k+1]=192
  data[k+2]=162
 }
 const paint=(x,y,red,green,blue,coverage)=>{
  const k=(y*n+x)*4
  const alpha=Math.round(255*T.MathUtils.clamp(coverage,0,1))
  if(alpha<=data[k+3])return
  data[k]=Math.min(255,Math.round(red))
  data[k+1]=Math.min(255,Math.round(green))
  data[k+2]=Math.min(255,Math.round(blue))
  data[k+3]=alpha
 }
 for(const shoot of shoots){
  for(let i=0;i<n;i++){
   const x=(i+.5)/n,y=stem(x,shoot)*n-.5
   const width=(.008-.004*x)*n
   for(let j=Math.floor(y-width);j<=Math.ceil(y+width);j++){
    paint(i,j,142,125,87,width+.5-Math.abs(j-y))
   }
  }
  // Rasterise only the rectangle around each leaf. Coordinates along
  // the midrib define the taper, lateral veins and two different halves.
  for(let i=0;i<12;i++){
   const x=.09+i*.069,y=stem(x,shoot)
   const angle=(i%2?1:-1)*(.94+.32*sin(i*2.3+shoot*12))
   const c=cos(angle),s=sin(angle),length=.116+.032*sin(i*1.68+shoot*8)
   const width=.036+.008*cos(i*1.44+shoot*18)
   const tone=.76+.11*sin(i*3.37+shoot*11)
   const x1=x+c*length,y1=y+s*length
   const startX=Math.max(0,Math.floor(n*(Math.min(x,x1)-width)))
   const endX=Math.min(n,Math.ceil(n*(Math.max(x,x1)+width)))
   const startY=Math.max(0,Math.floor(n*(Math.min(y,y1)-width)))
   const endY=Math.min(n,Math.ceil(n*(Math.max(y,y1)+width)))
   for(let j=startY;j<endY;j++)for(let k=startX;k<endX;k++){
    const dx=(k+.5)/n-x,dy=(j+.5)/n-y
    const t=(dx*c+dy*s)/length
    if(t<=0||t>=1)continue
    const side=(dy*c-dx*s)/width
    const contour=sin(PI*t)**.68*(1+.036*sin(t*15*PI+i))
    const coverage=.5+n*width*(contour-Math.abs(side))
    if(coverage<=0)continue
    const midrib=1-T.MathUtils.smoothstep(Math.abs(side),.015,.13)
    const branch=Math.abs(sin(PI*(t*5-1.24*Math.abs(side))))
    const vein=(1-T.MathUtils.smoothstep(branch,.04,.35))*(1-Math.abs(side))
    const value=tone+.13*t+.13*side+.23*midrib+.09*vein
    paint(k,j,255*value*(.88+.1*t),255*value,230*value,coverage)
   }
  }
 }
 // A second strip carries individual leaves for the close park shrubs.
 // The two silhouettes differ in their taper and vein angles.
 if(park)for(let variant=0;variant<2;variant++){
  for(let j=0;j<128;j++)for(let i=0;i<128;i++){
   const t=(i+.5)/128,side=(j-63.5)/51
   const width=sin(PI*t)**(variant?.78:.56)*(1+.06*sin(19*t+variant))
   const margin=width-Math.abs(side)
   if(margin<-.02)continue
   const vein=Math.abs(sin(PI*(t*7-1.75*Math.abs(side))))
   const midrib=1-T.MathUtils.smoothstep(Math.abs(side),.01,.06)
   const shade=.68+.19*t+.11*side+.19*midrib+.09*(1-T.MathUtils.smoothstep(vein,.03,.27))
   paint(i+128*variant,n+j,shade*219,shade*255,shade*195,.5+margin*51)
  }
 }
 // The support texel needs a small opaque margin to survive mipmapping.
 // The first leaf UV sits beyond this corner.
 for(let i=0;i<3;i++)data.fill(255,i*n*4,(i*n+3)*4)
 const texture=new T.DataTexture(data,n,height)
 texture.generateMipmaps=true
 texture.magFilter=T.LinearFilter
 texture.minFilter=T.LinearMipmapLinearFilter
 texture.needsUpdate=true
 if(park)parkAtlas=texture
 else atlas=texture
 return texture
}

// The street modules place a clump at each branch tip. Build the clump
// around a small forked skeleton, leaving gaps all the way to its centre.
export function gardenCrown(detail=2){
 const groups=detail<=1?5:9,sprays=detail<=1?6:8
 const count=groups*(2+sprays)*6
 const position=new Float32Array(3*count),normal=new Float32Array(3*count)
 const color=new Float32Array(3*count),uv=new Float32Array(2*count)
 const direction=new T.Vector3(),tangent=new T.Vector3(),axis=new T.Vector3()
 const base=new T.Vector3(),tip=new T.Vector3(),side=new T.Vector3()
 const edge=new T.Vector3(),along=new T.Vector3(),out=new T.Vector3()
 const origin=new T.Vector3(0,-.17,0),fork=new T.Vector3()
 let at=0
 function strip(start,end,across,light,wood=false){
  for(const [u,v] of [[0,0],[1,0],[0,1],[0,1],[1,0],[1,1]]){
   edge.copy(u?end:start).addScaledVector(across,(2*v-1)*(wood&&u?.56:1))
   if(!wood&&u===v)edge.addScaledVector(direction,.035)
   edge.toArray(position,3*at)
   direction.toArray(normal,3*at)
   color.fill(light,3*at,3*at+3)
   uv[2*at]=wood?inside:.015+.97*u
   uv[2*at+1]=wood?inside:.015+.97*v
   at++
  }
 }
 for(let i=0;i<groups;i++){
  const y=1-(2*i+.7)/groups,a=i*2.4,span=sqrt(1-y*y)
  direction.set(span*cos(a),y,span*sin(a))
  tangent.set(-sin(a),0,cos(a))
  axis.crossVectors(direction,tangent)
  const reach=.31+.05*sin(i*2.31)
  fork.copy(direction).multiplyScalar(reach).addScaledVector(tangent,.035)
  strip(origin,fork,side.copy(tangent).multiplyScalar(.018),1,true)
  strip(origin,fork,side.copy(axis).multiplyScalar(.016),1,true)
  for(let j=0;j<sprays;j++){
   // Inner sprays overlap at the fork. Outer ones fan out in different
   // planes and extend beyond the old clump, breaking its outline.
   const angle=j*2.4+i*.9
   along.copy(tangent).multiplyScalar(cos(angle)).addScaledVector(axis,sin(angle))
   const outer=j%2===0
   const spread=outer?.14:.23
   base.lerpVectors(origin,fork,outer?.78:.52)
   tip.copy(fork).multiplyScalar(outer?1.44:1.17).addScaledVector(along,spread)
   tip.y+=.055*sin(i*1.9+j*2.7)
   out.subVectors(tip,base).normalize()
   side.crossVectors(out,along).normalize().multiplyScalar(.17+.035*cos(angle))
   side.addScaledVector(along,.11*sin(angle*1.7))
   const shade=.84+.18*y+.12*sin(i*1.8+j)+(outer?.16:0)
   strip(base,tip,side,shade)
  }
 }
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.BufferAttribute(position,3))
 geometry.setAttribute('normal',new T.BufferAttribute(normal,3))
 geometry.setAttribute('color',new T.BufferAttribute(color,3))
 geometry.setAttribute('uv',new T.BufferAttribute(uv,2))
 return geometry
}

// A shrub grows from several stems at lawn level. The lower levels retain
// the same broad silhouette and reuse the spray pattern of tree crowns.
export function parkShrub(detail=1){
 const close=detail>=4,large=detail>=3
 const groups=close?9:large?7:5,sprays=large?8:5,leaves=close?9:large?2:0
 const position=[],normal=[],color=[],uv=[],shoots=[]
 const up=new T.Vector3(0,1,0),edge=new T.Vector3()
 function strip(base,tip,side,normalDir,light,wood=false,leaf=-1){
  for(const [u,v] of [[0,0],[1,0],[0,1],[0,1],[1,0],[1,1]]){
   edge.copy(u?tip:base).addScaledVector(side,(v*2-1)*(wood&&u?.48:1))
   if(!wood&&u===v)edge.addScaledVector(normalDir,leaf>=0?.009:.025)
   position.push(edge.x,edge.y,edge.z)
   normal.push(normalDir.x,normalDir.y,normalDir.z)
   const shade=wood?1:light*(u?1:.76)
   color.push(shade*.94,shade,shade*.91)
   if(wood)uv.push(inside,inside)
   else if(leaf>=0)uv.push((leaf+.025+.95*u)*.5,(size+128*(.025+.95*v))/atlasHeight)
   else uv.push(.015+.97*u,(.015+.97*v)*size/atlasHeight)
  }
 }
 for(let i=0;i<groups;i++){
  const a=i*2.399963,radial=new T.Vector3(cos(a),0,sin(a))
  const tangent=new T.Vector3(-sin(a),0,cos(a))
  const rise=.16+.24*cos(i*3.72+.65)
  const spread=.28-.35*rise+.04*sin(i*4.2)
  const base=radial.clone().multiplyScalar(.06+.04*sin(i*1.87))
  base.y=-.41
  const joint=radial.clone().multiplyScalar(spread*.63)
  joint.addScaledVector(tangent,.036*sin(i*5.7))
  joint.y=rise*.58-.109
  const fork=radial.clone().multiplyScalar(spread)
  fork.y=rise
  const grow=fork.clone().sub(base).normalize()
  const cross=new T.Vector3().crossVectors(grow,tangent)
  strip(base,joint,tangent.clone().multiplyScalar(.024),cross,1,true)
  strip(base,joint,cross.clone().multiplyScalar(.02),tangent,1,true)
  strip(joint,fork,tangent.clone().multiplyScalar(.014),cross,1,true)
  const branch=joint.clone().lerp(fork,.63).addScaledVector(tangent,.12).addScaledVector(radial,.06)
  branch.y+=.06
  if(large)strip(joint,branch,radial.clone().multiplyScalar(.012),up,1,true)
  shoots.push({radial,tangent,joint,fork,branch})
 }
 const woodCount=position.length/3
 for(const [i,{radial,tangent,joint,fork,branch}] of shoots.entries()){
  for(let j=0;j<sprays;j++){
   const angle=j*2.4+i*.94
   const base=j%3===1&&large?branch:joint.clone().lerp(fork,j%2?.35:.87)
   const tip=base.clone().addScaledVector(radial,.145+.065*cos(angle))
   tip.addScaledVector(tangent,.17*sin(angle))
   tip.y+=.14+.09*cos(angle*.67)
   if(j%2)tip.y-=.16
   const axis=tip.clone().sub(base).normalize()
   const side=new T.Vector3().crossVectors(axis,up).normalize()
   side.addScaledVector(up,.68*sin(angle*1.8)).multiplyScalar(.125+.03*cos(angle))
   const normalDir=new T.Vector3().crossVectors(axis,side).normalize()
   if(normalDir.y<0)normalDir.negate()
   strip(base,tip,side,normalDir,.84+.14*cos(angle)+.18*tip.y)
  }
  // Close foliage breaks up the silhouette with free, isolated leaves.
  for(let j=0;j<leaves;j++){
   const angle=j*2.4+i*1.73
   const base=j%3===1?branch:joint.clone().lerp(fork,.7+.28*sin(angle))
   const tip=base.clone().addScaledVector(tangent,.135*sin(angle))
   tip.addScaledVector(radial,.105+.062*cos(angle))
   tip.y+=.055+.105*cos(angle*1.63)
   const axis=tip.clone().sub(base).normalize()
   const side=new T.Vector3().crossVectors(axis,up).normalize()
   side.addScaledVector(up,.72*sin(angle)).multiplyScalar(.053+.014*sin(angle))
   const normalDir=new T.Vector3().crossVectors(axis,side).normalize()
   if(normalDir.y<0)normalDir.negate()
   strip(base,tip,side,normalDir,.93+.19*cos(angle),false,j%2)
  }
 }
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(position,3))
 geometry.setAttribute('normal',new T.Float32BufferAttribute(normal,3))
 geometry.setAttribute('color',new T.Float32BufferAttribute(color,3))
 geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geometry.userData.woodCount=woodCount
 return geometry
}

export function gardenMaterial(park=false){
 const material=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,map:twigTexture(park),alphaTest:.25})
 material.userData.crown=true
 material.customProgramCacheKey=()=>park?'parkShrub':'gardenCrown'
 material.onBeforeCompile=shader=>{
  shader.uniforms.gardenNoise={value:reliefNoise()}
  shader.vertexShader='varying vec3 leafPoint;\n'+shader.vertexShader.replace('#include <project_vertex>',`
   #include <project_vertex>
   leafPoint=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
  `)
  shader.fragmentShader='varying vec3 leafPoint; uniform sampler2D gardenNoise;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   // Keep the woody fork brown when the instance colour changes with the season.
   if(max(vMapUv.x,vMapUv.y)<.005){
    vec2 bark=leafPoint.xz*vec2(2.6,3.4)+leafPoint.y*.5;
    float grain=texture2D(gardenNoise,bark).r;
    diffuseColor.rgb=vec3(.14,.085,.048)*(.62+.8*grain);
   }
  `).replace('#include <normal_fragment_begin>',`
   #include <normal_fragment_begin>
   // Both sides of each spray share the outward-facing crown normal.
   normal*=faceDirection;
   if(vMapUv.x>.005){
    // Leaf undersides admit scattered sky light. Retain enough of the
    // branch orientation to keep the crown three-dimensional.
    vec3 skyward=mat3(viewMatrix)*vec3(0.,1.,0.);
    normal=normalize(normal*.62+skyward*.78);
   }
  `).replace('#include <opaque_fragment>',`
   vec2 uv=leafPoint.xz+leafPoint.y*vec2(.57,-.74);
   float bunch=texture2D(gardenNoise,uv*.85).r;
   float leaf=texture2D(gardenNoise,uv*4.2).r;
   float shade=1.+.48*(bunch-.5)+.32*(leaf-.5);
   if(vMapUv.x>.005){
    // The inner foliage is occluded by the outer spray. Blend the
    // light through the tip with a small amount of canopy transmission.
    float tip=smoothstep(.02,.92,${park?'vMapUv.y>.6667?fract(vMapUv.x*2.):vMapUv.x':'vMapUv.x'});
    outgoingLight*=shade*mix(.92,1.24,tip);
    outgoingLight+=reflectedLight.indirectDiffuse*vec3(.16,.24,.1)*tip;
   }else outgoingLight*=shade;
   #include <opaque_fragment>
  `)
 }
 return material
}
