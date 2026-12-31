import * as T from './three.module.min.js'

// A folded leaf has two sides, a raised central vein and a single pointed
// tip. Every root is independent. The golden angle avoids radial spokes.
export function bladeGeometry(count=36){
 const points=[],colors=[],uv=[],indices=[]
 for(let i=0;i<count;i++){
  const angle=i*2.399963+.34*Math.sin(3.7*i)
  const x=Math.cos(angle),z=Math.sin(angle)
  const radius=.32*Math.sqrt((i+.5)/count)
  const length=.57+.27*Math.sin(5.2*i+.2)+.12*Math.cos(1.9*i)
  const width=.016+.006*Math.cos(i*2.1)
  const lean=.045+.16*radius+.08*(1+Math.sin(i*4.7))
  const light=.9+.16*Math.cos(i*5.7)
  const start=points.length/3
  for(const t of [0,.36,.73,1]){
   const twist=angle+.72*Math.sin(i*3.6)*t
   const dx=Math.cos(twist),dz=Math.sin(twist)
   const offset=radius+lean*t*t
   const lateral=.05*Math.sin(i*2.7)*t
   const cx=x*offset-z*lateral,cz=z*offset+x*lateral
   const half=width*(1-.65*t)
   const height=length*t-.08*(1-t)
   const shade=light*(.49+.77*t)
   for(const side of t===1?[0]:[-1,0,1]){
    const fold=side===0&&t<1?half*.44:0
    points.push(cx+dx*fold-dz*half*side,height,cz+dz*fold+dx*half*side)
    const dry=.5+.5*Math.sin(i*2.9+1.3)
     colors.push(shade*(.82+.2*t+.2*dry*t),shade*(1.02+.12*t),shade*(.6+.12*t-.1*dry))
    uv.push(.5+.5*side,t)
   }
  }
  for(const row of [start,start+3]){
   for(let k=row;k<row+2;k++)indices.push(k,k+3,k+1,k+1,k+3,k+4)
  }
  indices.push(start+6,start+9,start+7,start+7,start+9,start+8)
 }
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(points,3))
 geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 geometry.setIndex(indices)
 geometry.computeVertexNormals()
 return geometry
}

// Both levels use the same wind phase and distance interval. At the outer
// edge the folded leaves recede into the soil as the textured sprays take over.
export const bladeFade='1.-smoothstep(.52*bladeReach,bladeReach,range)'
export const bladeWind=`
 float phase=meadowTime*1.55+root.x*.18+root.z*.13;
 float breeze=sin(phase)+.32*sin(2.63*phase+position.z*2.5);
 transformed.xz+=vec2(.048,.026)*breeze*tip*tip*fade;
`
export function bladeMaterial(clock={value:0},reach=17){
 const material=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 material.onBeforeCompile=shader=>{
  shader.uniforms.meadowTime=clock
  shader.uniforms.bladeReach=typeof reach==='number'?{value:reach}:reach
  shader.vertexShader='uniform float meadowTime,bladeReach;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   vec3 root=(modelMatrix*instanceMatrix[3]).xyz;
   float range=distance(root,cameraPosition);
   float fade=${bladeFade};
   float tip=max(position.y,0.);
   ${bladeWind}
   transformed.y*=fade;
   transformed.xz*=sqrt(fade);
  `)
  shader.fragmentShader=shader.fragmentShader.replace('#include <normal_fragment_begin>',`
   #include <normal_fragment_begin>
   vec3 skyward=normalize(mat3(viewMatrix)*vec3(0.,1.,0.));
   normal=normalize(normal*faceDirection*.48+skyward);
  `).replace('#include <opaque_fragment>',`
   // Deep shade inside the clump and a narrow highlight along each tip.
   outgoingLight+=reflectedLight.indirectDiffuse*vec3(.12,.21,.08);
   outgoingLight*=1.09;
   #include <opaque_fragment>
  `)
 }
 return material
}
