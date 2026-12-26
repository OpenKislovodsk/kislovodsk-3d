import * as T from './three.module.min.js'

// Follow the surveyed grades, including bridges. The width is adjusted in
// the vertex shader so that a distant hairpin stays legible in the overview.
export function mountainOverview(scene,routes){
 const group=new T.Group()
 const material=new T.ShaderMaterial({
  transparent:true,depthWrite:false,side:T.DoubleSide,
  uniforms:{pixels:{value:1},haze:{value:scene.fog.color},far:{value:0}},
  vertexShader:`
   attribute vec2 offset;
   uniform float pixels;
   varying float side;
   varying float depth;
   void main(){
    vec4 view=modelViewMatrix*vec4(position,1.);
    depth=-view.z;
    // Preserve the width on a grazing view. Expand perpendicular to the
    // projected road tangent, retaining the centre's depth for ridge occlusion.
    float lift=clamp((depth-280.)*.002,0.,8.);
    view+=modelViewMatrix*vec4(0.,lift,0.,0.);
    vec3 tangent=mat3(modelViewMatrix)*vec3(offset.y,0.,-offset.x);
    vec2 axis=tangent.xy+view.xy*tangent.z/max(depth,1.);
    vec2 normal=vec2(-axis.y,axis.x)/max(length(axis),.001);
    view.xy+=normal*clamp(2.65*depth/pixels,3.4,46.);
    gl_Position=projectionMatrix*view;
    side=uv.x;
   }`,
  fragmentShader:`
   uniform vec3 haze;
   uniform float far;
   varying float side;
   varying float depth;
   void main(){
    float opacity=smoothstep(280.,720.,depth)*(1.-smoothstep(7200.,11500.,depth));
    if(opacity<.01)discard;
    vec3 tint=mix(vec3(.065,.076,.09),vec3(.91,.78,.54),smoothstep(.44,.74,abs(side)));
    gl_FragColor=vec4(mix(tint,haze,smoothstep(.4*far,far,depth)),opacity);
    #include <colorspace_fragment>
   }`
 })
 for(const {prefix,points} of routes){
  const position=[],offset=[],uv=[],indices=[]
  const normal=(a,b)=>new T.Vector2(a[1]-b[1],b[0]-a[0]).normalize()
  for(let i=0;i<points.length;i++){
   const p=points[i],a=points[i-1]??p,b=points[i+1]??p
   const n=normal(a,p).add(normal(p,b)).normalize()
   for(const sign of [-1,1]){
    position.push(p[0],p[2]-879.55,p[1])
    offset.push(sign*n.x,sign*n.y)
    uv.push(sign,0)
   }
   const k=i*2
   if(i)indices.push(k-2,k-1,k,k,k-1,k+1)
  }
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(position,3))
  geometry.setAttribute('offset',new T.Float32BufferAttribute(offset,2))
  geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geometry.setIndex(indices)
  geometry.computeBoundingSphere()
  geometry.boundingSphere.radius+=50
  const mesh=new T.Mesh(geometry,material)
  mesh.name=prefix
  mesh.renderOrder=2
  group.add(mesh)
 }
 scene.add(group)
 return (camera,altitude)=>{
  group.visible=altitude>180
  if(!group.visible)return
  material.uniforms.pixels.value=innerHeight*.5*camera.projectionMatrix.elements[5]
  material.uniforms.far.value=scene.fog.far
 }
}

// One depth-tested draw call per population. Keep the colours and positions
// of actual objects when their full models are too small to read from the air.
export function distantObjects(scene,name,capacity,vehicle=false){
 const geometry=new T.BufferGeometry()
 const positions=new T.BufferAttribute(new Float32Array(capacity*3),3)
 const colors=new T.BufferAttribute(new Float32Array(capacity*3),3)
 geometry.setAttribute('position',positions)
 geometry.setAttribute('tint',colors)
 const material=new T.ShaderMaterial({
  transparent:true,depthWrite:false,uniforms:{vehicle:{value:vehicle}},
  vertexShader:`
   attribute vec3 tint;
   varying vec3 coat;
   varying float distanceM;
   void main(){
    coat=tint;
    vec4 view=modelViewMatrix*vec4(position,1.);
    distanceM=length(view.xyz);
    gl_Position=projectionMatrix*view;
    gl_PointSize=clamp(3.6+1450./max(1.,distanceM),3.,8.);
   }`,
  fragmentShader:`
   uniform bool vehicle;
   varying vec3 coat;
   varying float distanceM;
   void main(){
    vec2 p=abs(gl_PointCoord-.5)*2.;
    float r=vehicle?max(p.x,p.y*1.32):length(p);
    if(r>1.)discard;
    vec3 edge=dot(coat,vec3(.3,.6,.1))>.3?vec3(.04):vec3(.72,.62,.42);
    gl_FragColor=vec4(mix(coat,edge,smoothstep(.45,1.,r)),1.-smoothstep(4500.,6500.,distanceM));
    #include <colorspace_fragment>
   }`
 })
 const mesh=new T.Points(geometry,material)
 mesh.name=name
 mesh.frustumCulled=false
 mesh.visible=false
 mesh.renderOrder=3
 scene.add(mesh)
 let count=0
 const color=new T.Color()
 return {
  add(x,y,z,tint){
   if(count>=capacity)return
   positions.setXYZ(count,x,y,z)
   color.set(tint).toArray(colors.array,count*3)
   count++
  },
  finish(){
   mesh.visible=count>0
   geometry.setDrawRange(0,count)
   if(count)positions.needsUpdate=colors.needsUpdate=true
   count=0
  }
 }
}
