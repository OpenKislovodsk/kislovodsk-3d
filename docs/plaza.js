import * as T from './three.module.min.js'
// Local metres. Origin at the north-west corner, street along X.
export function plaza(scene){
 const site=new T.Group(),house=new T.Group(),garden=new T.Group(),trees=new T.Group(),lamps=new T.Group()
 site.position.set(994,12,-92);site.rotation.y=-.262;scene.add(site);site.add(house,garden,trees,lamps)
 const cream='#fff8e9',white='#ffffff',terra='#c27a5c',slate='#63707a',glass='#7098ae',steel='#50595e',stone='#decdbb'
 const cube=new T.BoxGeometry(),cylinder=new T.CylinderGeometry(.5,.5,1,24),ball=new T.SphereGeometry(.5,10,7),cone=new T.ConeGeometry(.5,1,10)
 const paving=cube.clone(),shell=cube.clone(),pane=cube.clone()
 const batches=new Map(),lits=[],obj=new T.Object3D()
 let parent=house
 let litIndex=0
 function add(geo,x,y,z,w,h,d,color,lit=0,rz=0){
  if(parent===house&&lit===1&&litIndex++%5)lit=4
  let key=parent.id+'-'+geo.id+'-'+lit
  if(!batches.has(key))batches.set(key,{geo,parent,lit,parts:[]})
  obj.position.set(x,y,z);obj.scale.set(w,h,d);obj.rotation.set(0,0,rz);obj.updateMatrix()
  batches.get(key).parts.push([obj.matrix.clone(),new T.Color(color)])
 }
 const box=(...v)=>add(cube,...v),round=(x,y,z,w,h,c,l)=>add(cylinder,x,y,z,w,h,w,c,l)
 function panel(x,y,z,width,height,rot,text,lit=false){
  let canvas=document.createElement('canvas');canvas.width=1024;canvas.height=256
  let c=canvas.getContext('2d')
  c.fillStyle='#ffdc78';c.textAlign='center';c.font='bold 155px Arial'
  c.shadowColor='#443820';c.shadowBlur=12;c.shadowOffsetY=3;c.fillText(text,512,135,1005)
  c.font='85px Arial';c.fillText('★ ★ ★ ★ ★',512,235)
  let map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace
  let mat=new T.MeshBasicMaterial({map,transparent:true,side:T.FrontSide,depthWrite:false})
  let mesh=new T.Mesh(new T.PlaneGeometry(width,height),mat);mesh.position.set(x,y,z);mesh.rotation.y=rot;house.add(mesh)
 }
 function wall(x,z,w,h,d,c){box(x,h/2-2,z,w,h+4,d,c)}
 function wing(x,side){
  add(shell,x,10.25,33.5,20,28.5,67,cream)
  box(x,24.55,33.5,19.5,.18,66.4,'#bbaea4')
  for(let dir of [-1,1]){
   let a=x+dir*10
   box(a,24.6,33.5,.4,.7,67,white)
   box(a,22.94,33.5,.27,.25,67,white)
   for(let j=0;j<20;j++){
    let z=1.92+j*3.31+(j%2?-.32:.32)
    for(let f=0;f<7;f++){
     let y=1.83+f*3.32,bal=dir===side&&side<0&&(f===6||f===5&&j<4)
     if(dir===side&&(j>=15||side<0&&j===3))continue
     let light=Math.sin(j*139.19+f*17.78+side*7.13+dir*11.11)>.24
     box(a+dir*.06,y,z, .16,2.38,2.18,'#e1dbce')
     add(pane,a+dir*.16,y,z,.12,2.17,1.98,light?'#9badb4':'#7192a6',light?1:0)
     box(a+dir*.245,y,z,.08,2.2,.085,white)
     box(a+dir*.24,y+.48,z,.08,.07,2.03,white)
     box(a+dir*.27,y-1.11,z,.58,.13,2.26,white)
     if(bal||f>1&&j%2===0){
      let reach=bal?.92:.34
      box(a+dir*reach,y-.36,z,.09,.07,2.28,steel)
      for(let b=-2;b<=2;b++)box(a+dir*reach,y-.76,z+b*.52,.042,.8,.046,steel)
      if(bal)box(a+dir*.56,y-1.14,z,1.17,.14,3.3,white)
     }
    }
   }
  }
  // Narrow vertical window bay on each street-facing end wall.
  box(x,12.1,-.05,2.38,23.9,.18,'#e1dbcf')
  for(let f=0;f<7;f++){
   let y=1.88+f*3.32
   add(pane,x,y,-.15,1.52,2.11,.15,'#364654',f%3===0?1:0)
   box(x,y,-.27,.09,2.12,.09,white)
   box(x,y-1.11,-.26,1.85,.13,.36,white)
  }
  for(let end of [0,67])box(x,24.58,end,20,.7,.42,white)
  for(let f=0;f<7;f++)for(let j of [-7,-4,4,7]){
   add(pane,x+j,1.8+3.32*f,67.1,1.72,2.25,.25,glass,(f+j)%3===0?1:0)
   box(x+j,1.8+3.32*f,67.25,.1,2.25,.1,white)
  }
  // Projecting glazed stairwells with terracotta cladding.
  const a=x+side*12.7
  wall(a,56.9,8.4,28.2,12.2,terra)
  box(a,28.22,56.9,8.7,.32,12.5,'#c7b9ac')
  wall(a+side*4.22,56.8,.26,28.15,5,glass,0)
  box(a,14,50.69,4.6,28,.32,glass,3)
  for(let j=-2;j<=2;j++){
   box(a+j*1.12,14,50.47,.085,28,.13,white)
   box(a+side*4.45,14,56.8+j*1.18,.1,28,.09,white)
  }
  for(let f=0;f<=8;f++){
   box(a,f*3.5,56.9,8.61,.19,12.63,white)
   box(a+side*4.48,f*3.5,56.9,.13,.16,5.1,white)
  }
  box(x,26.26,56.9,18,3.54,11.9,terra)
  box(x,28.19,56.9,18.3,.29,12.2,'#c7b9ac')
  box(x-side*3,26.29,63.4,12,3.52,4.6,terra)
  box(x-side*3,28.2,63.4,12.3,.3,4.85,'#c7b9ac')
  box(x,24.87,29,.72,.54,40,'#b1aaa0')
  for(let j=0;j<4;j++)box(x+3,25.1,22+j*6,1.25,1.1,1.75,'#dfdcd6')
  // A is on the pool side. Only A carries the rooftop sign.
  if(side<0){
   box(x-10.4,13.4,11.8,1.28,26.8,3.4,glass,3)
   for(let j=0;j<=8;j++)box(x-10.4,j*3.33,11.8,1.4,.15,3.55,white)
   box(x-7,25.65,11.8,7.2,2.24,3.7,terra)
   box(x-7,26.86,11.8,7.4,.2,3.88,'#c7b9ac')
   for(let j of [-1,0,1])box(x-11.07,13.4,11.8+j*1.6,.12,26.9,.12,white)
   for(let z of [1,4.9,9.5])box(x-10.9,20.05,z,.26,6.6,.27,cream)
   for(let y of [16.95,20.28,23.61])box(x-10.61,y,5,1.28,.3,10,white)
   for(let z of [1,5,9])box(x-9.83,26.18,z,.09,3.3,.09,steel)
   panel(x-10.09,26.65,5.08,9.95,3.35,-Math.PI/2,'PLAZA SPA')
  }else{
   box(x-1.2,26.05,5,12.7,3,8.4,terra)
   box(x-1.2,27.61,5,12.95,.26,8.66,'#c7c0b5')
  }
 }
 wing(10,1);wing(94,-1)
 // Glass gallery and stepped terraces
 wall(52,58,65,6,17,cream)
 box(52,6.12,58,64,.28,16,'#b5aaa1')
 // The open rear terrace occupies only the left part of the gallery roof.
 for(let x of [51,58,65,72])for(let z of [53.5,59.7]){
  round(x,7.51,z,.1,2.53,steel)
  round(x,7,z,1.8,.12,stone)
  for(let dx of [-1.25,1.25])for(let dz of [-.67,.67]){
   box(x+dx,6.65,z+dz,.66,.68,.77,'#876044')
   box(x+dx*1.23,7.02,z+dz,.1,.56,.77,'#77503a')
  }
  add(cone,x,8.94,z,4.32,.93,4.32,'#fff0ce')
  round(x,8.5,z,4.3,.1,'#faf0d7')
 }
 for(let [x,w] of [[37,14],[62,21]]){
  box(x,9.43,63.7,w,.26,4.4,'#eadac8')
  for(let dx of [-.49,0,.49])for(let z of [61.6,65.8])box(x+dx*w,7.83,z,.13,3.2,.13,white)
 }
 box(52,3.12,49.29,53,4.6,.5,glass,3)
 for(let i=26;i<79;i+=1.75)box(i,3.1,48.95,.11,4.75,.18,white)
 for(let z of [49.3,66]){box(52,7.26,z,62,.09,.12,steel);for(let i=22;i<84;i+=2)box(i,6.7,z,.08,1.14,.08,steel)}
 box(52,5.6,47.73,54,.28,3.35,white)
 for(let j=0;j<5;j++)box(52,.28+j*.15,44.9+j*.63,49,.16,1.1,stone)
 for(let j=0;j<6;j++){
  let x=32+j*8;round(x,8.25,65,.09,4,white);box(x+.79,9.66,65,1.55,.86,.06,['#4582ca','#fffdde','#a74e3f'][j%3])
 }
 wall(25,29.8,10,6,39.4,cream)
 box(25,6.12,29.8,10,.26,39.4,'#b0a399')
 box(29.2,6.26,30,1.6,.18,38,'#493f37')
 box(30.12,3,27,.37,4.75,31,glass,3)
 box(31.3,5.55,27,3,.18,32,'#a8bccc')
 for(let z=12;z<43;z+=1.65)box(30.4,3,z,.14,5.2,.14,white)
 // Enclosed veranda of building B.
 wall(27,10,14,5.8,7,cream)
 box(27,5.92,10,14.2,.24,7.34,'#b4a69e')
 wall(22.7,5.42,5.3,6.8,2.3,terra)
 box(22.7,6.89,5.42,5.56,.23,2.6,white)
 for(let j=0;j<3;j++)box(21+j*1.66,4.9,4.21,1.38,1.8,.17,glass,3)
 for(let j=0;j<5;j++)box(34.1,3.16,7.3+j*1.31,.2,3.92,1.1,glass,3)
 for(let j=0;j<6;j++)box(21+j*2.35,3.25,6.42,2,3.65,.21,glass,3)
 // Vaulted entrance canopy and entrance walk.
 for(let i=0;i<15;i++){
  const u=(i-7)/7
  box(66+u*3.4,5.9-1.12*u*u,43.6,.68,.16,12.6,'#9bafb9',0,Math.atan(-.66*u))
  for(let z of [37.3,40.5,43.65,46.8,49.8])box(66+u*3.4,6.03-1.12*u*u,z,.65,.1,.125,steel,0,Math.atan(-.66*u))
 }
 for(let x of [62.5,69.5])for(let z of [37.6,43.7,49])round(x,2.5,z,.23,5,steel)
 add(paving,66,.24,18,6.9,.15,39,'#c4b8ac')
 box(53,.33,41.55,15,.36,4.7,white)
 box(53,.54,41.55,14.4,.12,4.2,'#75bbc8')
 // Eastern annex with barrel roof
 wall(114,34,20,6.8,39,cream)
 box(124.11,3.45,34,.35,5.3,36,'#519fb0',3)
 for(let i=0;i<16;i++)box(124.35,3.4,16+i*2.35,.14,5.7,.1,white)
 for(let j=0;j<18;j++){
  let t=(j+.5)/18-0.5
  box(114+20*t,6.94+2.35*(1-4*t*t),34,1.62,.26,39,slate,0,Math.atan(-.94*t))
 }
 parent=garden
 add(paving,52,-2.61,32,65,5.38,68,'#d9d2c4')
 add(paving,52,.1,26,40,.11,35,'#ebdfce')
 for(let [x,z,w,d] of [[51,31,16,13],[77,27,9,24],[46,6,25,6],[77,5,11,4]]){
  box(x,.24,z,w+.5,.4,d+.5,white);box(x,.45,z,w,.16,d,'#78a84d')
  for(const s of [-1,1]){
   box(x+s*(w/2-.27),.65,z,.39,.39,d-.35,'#52753e')
   box(x,.65,z+s*(d/2-.27),w-.35,.39,.39,'#52753e')
   for(let j=0;j<12;j++){
    const u=x+(j-5.5)*(w-1.6)/12
    add(ball,u,.65,z+s*(d/2-.78),.54,.34,.45,j%4?'#b84d59':'#f9dba3')
   }
  }
  for(let i=-1;i<=1;i++)add(ball,x+i*w*.29,.94,z,2.6,1.62,2.6,'#46763d')
 }
 for(let [diam,y,c] of [[10,.45,'#38723c'],[8.55,.49,white],[7.3,.54,'#bba888'],[6.7,.58,'#67c4cf']])round(40.9,y,18,diam*.72,.68,c)
 for(let i=0;i<32;i++){
  const a=i*Math.PI/16
  obj.position.set(40.9+2.53*Math.sin(a),.97,18+2.53*Math.cos(a))
  obj.rotation.set(0,a,0);obj.scale.set(.482,.21,.23);obj.updateMatrix()
  batches.get(garden.id+'-'+cube.id+'-0').parts.push([obj.matrix.clone(),new T.Color('#e4d6be')])
 }
 round(40.9,1.38,18,.4,1.42,'#edfaff',3)
 for(let i=0;i<12;i++){
  let a=i*Math.PI/6
  for(let j=0;j<7;j++)add(ball,40.9+Math.cos(a)*j*.31,1+Math.sin(j*.5)*1.12,18+Math.sin(a)*j*.31,.16,.3,.16,'#dbfbff')
 }
 for(let z of [15,21,27,33,39]){
  round(33,1.02,z,1.55,.15,'#faf1dc');round(33,.6,z,.19,1,steel)
  for(let k of [-1,1])box(33,.65,z+k*1.2,.72,.92,.62,'#92775a')
  box(60,.63,z,1,.62,3.05,'#8e6240');box(60.48,1.02,z,.16,1.04,3.05,'#8e6240')
 }
 for(let [x,w] of [[41,42],[77,14]]){
  for(let j=0;j<=w;j+=.55)box(x-w/2+j,1.22,-1.7,.065,2.4,.08,steel)
  for(let y of [.41,2.25])box(x,y,-1.7,w,.09,.11,steel)
 }
 box(60,1.63,.88,4.1,3.2,3.94,cream)
 box(60,1.87,-1.12,3,1.41,.2,glass,3)
 for(let i=0;i<2;i++)box(58.78+i*2.44,3.65,.88,2.85,.18,4.68,'#b55139',0,i?-.38:.38)
 // Pavement, verge and break for the entrance from Prospekt Lenina.
 box(52,-.46,-2.8,105,1.04,5.96,'#dbd2c4')
 box(66,.11,-3.25,7.1,.14,6.35,'#c4b8ac')
 for(let [x,w] of [[30.5,61],[87.9,32.2]]){
  box(x,.13,-4.41,w,.21,2.29,stone)
  box(x,.27,-4.41,w-.27,.12,2.12,'#719141')
 }
 parent=trees
 for(let x of [5,14,22,32,41,50,59,75,84,93,102]){
  let h=3+Math.sin(x)*.5
  round(x,h*.48,-4.3,.24,h,'#684d33')
  for(let j=0;j<4;j++)add(ball,x+Math.cos(j*2.36)*.89,h+.36+j*.42,-4.3+Math.sin(j*2.36)*.75,2.72,3.02,2.61,['#688c41','#78974a','#7f9b51','#99ad59'][j])
 }
 for(let x=1;x<104;x+=1.36)if(x<60||x>73)add(ball,x,.61,-4.64,1.45,.95,1.28,'#567437')
 for(let j=0;j<=12;j++)for(let z of [25,37])add(ball,43.6+j*1.22,.93,z,1.63,1.3,1.55,j%4===0?'#799145':'#597738')
 for(let j=0;j<9;j++)for(let x of [43.7,58.4])add(ball,x,.87,26+j*1.28,1.69,1.17,1.62,'#6a8c3d')
 for(let [x,z,h] of [[77,13,9],[76,19,7],[37,5,6],[41,5,6],[45,5,6],[49,5,6],[53,5,6],[57,5,6],[77,40,9],[39,31,4],[119,59,12],[113,58,10]]){
  round(x,h*.27,z,.43,h*.73,'#694633')
  for(let i=0;i<3;i++)add(cone,x,h*(.45+i*.17),z,h*(.47-i*.08),h*.51,h*(.47-i*.08),['#255842','#306a50','#48805b'][i])
 }
 // Clipped hedges, planted border and entrance trees.
 for(let i=0;i<27;i++){
  const z=9+i*1.35
  add(ball,72,.89,z,1.8,1.85,1.8,'#508038')
  add(ball,76,.92,z,1.72,1.82,1.74,'#4d793a')
  if(i<14)for(let k of [-1,1])add(ball,35+i*1.45,.78,5+k*1.9,1.8,1.3,1.6,'#548444')
  for(let j=0;j<4;j++)add(ball,71,.69,z+j*.31,.47,.45,.51,['#efc7b9','#d86847','#f7f1cf'][i%3])
 }
 for(let [x,z,r] of [[15,-1,4],[26,1,3],[81,2,4],[100,-1,3.8],[5,-1,4],[115,9,4],[112,10,3],[30,-1,3.2]]){
  round(x,3.6,z,.49,8,'#64503d')
  for(let j=0;j<9;j++){
   let ang=j*2.39
   add(ball,x+Math.cos(ang)*r*.58,6+r*(j%3)*.4,z+Math.sin(ang)*r*.58,r*1.48,r*1.38,r*1.42,['#548143','#658f42','#7c9f49'][j%3])
  }
 }
 parent=lamps
 let canvas=document.createElement('canvas');canvas.width=canvas.height=96
 let c=canvas.getContext('2d'),g=c.createRadialGradient(48,48,0,48,48,48)
 g.addColorStop(0,'#ffecb8');g.addColorStop(.4,'#ffcb7c80');g.addColorStop(1,'#ffbd6500');c.fillStyle=g;c.fillRect(0,0,96,96)
 let halo=new T.MeshBasicMaterial({map:new T.CanvasTexture(canvas),transparent:true,blending:T.AdditiveBlending,depthWrite:false})
 function pool(x,z,r){
  let mesh=new T.Mesh(new T.PlaneGeometry(r,r),halo);mesh.rotation.x=-Math.PI/2;mesh.position.set(x,.63,z);lamps.add(mesh)
 }
 for(let i=0;i<7;i++)pool(31+i*7,44,13)
 pool(40.9,18,12)
 for(let x of [16,25,32,49,62,70,83,98])pool(x,-3,9)
 for(let z=6;z<41;z+=7){
  for(let x of [62.5,69.5]){
   pool(x,z,6);round(x,.62,z,.14,1.12,steel);add(ball,x,1.17,z,.36,.33,.36,'#ffecb3',2)
  }
 }
 parent=house
 for(let x of [3,17,87,101])for(let y of [5,23])box(x,y,-.19,.43,.25,.24,'#ffe9b8',2)
 parent=lamps
 
 for(let x of [38,61,78])for(let z of [9,24,41]){
  pool(x,z,15);round(x,2,z,.17,3.7,steel);add(ball,x,4,z,.84,1,.84,'#fff6d5',2)
 }
 for(let {geo,parent,lit,parts} of batches.values()){
  let mat=new T.MeshLambertMaterial(),m=new T.InstancedMesh(geo,mat,parts.length)
  if(geo===paving)courtyard(mat)
  if(geo===shell||geo===pane)facadeSDF(mat,geo===shell?'wall':'pane')
  m.castShadow=m.receiveShadow=true
  parts.forEach(([matrix,col],i)=>{m.setMatrixAt(i,matrix);m.setColorAt(i,col)})
  if(lit)lits.push([mat,lit,parent===house])
  parent.add(m)
 }
 return {house,site,update(on,night,buildingLight,late){
  dark.value=night
  halo.opacity=.83*night;house.visible=on.houses&&on.spa;trees.visible=on.trees;lamps.visible=on.lights
  for(let [mat,lit,building] of lits){mat.emissive.set(lit===3?'#ffe9b2':'#ffd78b');mat.emissiveIntensity=(building?buildingLight:night)*(lit===2?2:lit===4?1.24*(1-late):lit===1?1.24:.58)}
 }}
}
// SDF coordinates in metres, measured on the instanced architecture.
const style={value:[1,.85,.77,.65]}, dark={value:0}
function facadeSDF(mat,kind){
 mat.customProgramCacheKey=()=> 'plazaSDF'+kind
 mat.onBeforeCompile=shader=>{
  shader.uniforms.uDetail=style
  shader.uniforms.uNight=dark
  shader.vertexShader='varying vec3 vLocalP,vSizeP,vEyeP,vFaceP; varying float vSeedP;\n'+shader.vertexShader.replace('#include <project_vertex>',`
   #include <project_vertex>
   vSizeP=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
   vLocalP=position*vSizeP;
   vEyeP=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz-(instanceMatrix*vec4(position,1.)).xyz;
   vFaceP=normal;
   vSeedP=fract(dot(instanceMatrix[3].xyz,vec3(.317,.831,.447)));
  `)
  shader.fragmentShader=`
  varying vec3 vLocalP,vSizeP,vEyeP,vFaceP;
  varying float vSeedP;
  uniform vec4 uDetail;
  uniform float uNight;
  float sdPlaza(vec2 p,vec2 size,float r){
   vec2 d=abs(p)-size+r;
   return length(max(d,0.))+min(max(d.x,d.y),0.)-r;
  }
  float insideP(float d,float aa){return 1.-smoothstep(-aa,aa,d);}
  `+shader.fragmentShader.replace('#include <emissivemap_fragment>',`
   #include <emissivemap_fragment>
   vec3 e=normalize(vEyeP);
   bool sideP=abs(vFaceP.x)>.5;
   vec2 p=vec2(sideP?vLocalP.z:vLocalP.x,vLocalP.y);
   vec2 sz=vec2(sideP?vSizeP.z:vSizeP.x,vSizeP.y);
   float aa=max(.002,.52*max(fwidth(p.x),fwidth(p.y)));
   float lodP=1.-smoothstep(.16,.68,aa);
   if(uDetail.x>0. && abs(vFaceP.y)<.5){
   `+(kind==='wall'?`
    vec2 g=p+sz*.5;
    float y=g.y-5.83;
    float row=clamp(floor(y/3.32+.5),0.,6.);
    vec2 q=vec2(g.x-1.92,y-row*3.32);
    float pair=clamp(floor((q.x+1.655)/6.62),0.,9.);
    q.x-=pair*6.62;
    q.x-=q.x<1.655?.32:2.99;
    if(!sideP)q=vec2(vFaceP.z<0.?p.x:abs(p.x)-(abs(p.x)>5.5?7.:4.),g.y-5.88-row*3.32);
    vec2 rect=sideP?vec2(1.09,1.19):vec2(vFaceP.z<0.?.79:.86,1.09);
    float d=sdPlaza(q,rect,.05);
    float ledge=sdPlaza(q+vec2(.03,1.23),vec2(rect.x+.03,.09),.05);
    float ao=.32*exp(-max(0.,d)*6.)+.35*exp(-max(0.,ledge)*5.);
    float seam=min(abs(fract((g.x+.26)/1.655)-.5)*1.655,abs(fract(y/3.32)-.5)*3.32);
    float edge=insideP(seam-.009,aa)*min(1.,.017/aa);
    float trim=insideP(abs(d-.085)-.06,aa);
    float ground=.19*(1.-smoothstep(3.9,6.6,g.y));
    diffuseColor.rgb*=1.-ground*uDetail.x-lodP*(ao*uDetail.x+edge*.28*uDetail.w);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.99,.97,.94),trim*.69*lodP*uDetail.w);
   `:`
    vec2 halfP=sz*.5;
    float d=sdPlaza(p,halfP-.054,.041);
    float rim=1.-insideP(d,aa);
    float facing=abs(dot(e,vFaceP));
    vec2 look=vec2(sideP?e.z:e.x,e.y);
    vec2 room=p-.19*look/max(.38,facing);
    float gap=.26+.63*vSeedP;
    float fold=.5+.5*cos(room.x*37.+vSeedP*4.)*(1.-smoothstep(.028,.12,aa));
    float curtain=(1.-insideP(sdPlaza(room,vec2(gap,2.),.07),aa))*uDetail.z;
    float occlusion=exp(min(0.,d)*6.)*.59+exp(-abs(p.y-halfP.y)*4.)*.29;
    float sky=smoothstep(-.32,.42,-e.y+.12*p.y+.055*sin(p.x*3.+vSeedP));
    vec3 tint=mix(vec3(.033,.065,.071),vec3(.36,.58,.74),sky);
    float fresnel=.14+.69*pow(1.-facing,3.);
    vec3 interior=mix(vec3(.035,.06,.085),vec3(.57,.53,.45)*(.56+.44*fold),curtain);
    vec3 pane=mix(interior,tint,clamp(.24+fresnel*uDetail.y,0.,.92));
    pane*=1.-min(.82,occlusion)*uDetail.x;
    float strength=min(1.,.51*uDetail.x+.49*uDetail.y)*lodP;
    diffuseColor.rgb=mix(diffuseColor.rgb,mix(pane,vec3(.81,.8,.75),rim),strength);
    totalEmissiveRadiance*=mix(1.,(.66+.26*vSeedP+.27*curtain*fold)*(1.-rim)*(1.-.6*occlusion),strength);
    totalEmissiveRadiance+=tint*(1.-rim)*(.26+fresnel)*uDetail.y*(1.-uNight)*lodP;
   `)+`
   }
  `)
 }
}
// Saint Nicholas only. Distances use the cathedral's original design units.
export function cathedralSDF(mat,geo){
 mat.customProgramCacheKey=()=> 'nikol-'+geo
 mat.onBeforeCompile=shader=>{
  shader.uniforms.uNight=dark
  const vary='varying vec3 vPlan,vSpan,vSide,vCenter;\n'
  shader.vertexShader=vary+shader.vertexShader.replace('#include <project_vertex>',`
   #include <project_vertex>
   vSpan=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz))/1.2;
   vPlan=position*vSpan;
   vSide=normal;
   vec3 delta=instanceMatrix[3].xyz-vec3(-239.,0.,712.);
   vCenter=vec3(dot(delta,normalize(instanceMatrix[0].xyz)),0.,dot(delta,normalize(instanceMatrix[2].xyz)));
  `)
  shader.fragmentShader=vary+`
   uniform float uNight;
   float archDistance(vec2 p,float r,float h){
    vec2 d=vec2(abs(p.x)-r,-p.y);
    return p.y>h?length(p-vec2(0.,h))-r:length(max(d,0.))+min(max(d.x,d.y),0.);
   }
  `+shader.fragmentShader.replace('#include <emissivemap_fragment>',`
   #include <emissivemap_fragment>
   vec2 xy=vPlan.xy;
   float aa=max(.002,.52*max(fwidth(xy.x),fwidth(xy.y)));
   float fade=1.-smoothstep(.15,.55,aa);
   if(abs(vSide.z)>.9 && vSpan.z<.18 && vSpan.y>2.){
    vec2 edge=.5*vSpan.xy-abs(xy);
    float border=min(edge.x,edge.y);
    float bar=abs(fract(xy.y/1.26+.5)-.5)*1.26;
    float stripe=abs(abs(xy.x)-vSpan.x*.25);
    bool door=vSpan.x>4.;
    float frame=1.-smoothstep(.018-aa,.018+aa,min(bar,stripe));
    float ao=exp(-max(0.,border)*6.);
    if(door){
     vec2 q=abs(xy)-vSpan.xy*.25;
     float panel=max(abs(q.x)-1.04,abs(q.y)-.92);
     diffuseColor.rgb*=1.-fade*(.41*exp(-abs(panel)*13.)+.28*ao);
    }else{
     float sky=smoothstep(-.4,.5,xy.y/vSpan.y);
     diffuseColor.rgb*=1.-fade*.7*ao;
     diffuseColor.rgb+=fade*vec3(.11,.12,.13)*frame;
     totalEmissiveRadiance+=fade*(1.-ao)*(1.-frame)*mix(vec3(.016,.047,.085)*sky,vec3(.085,.04,.008),uNight);
    }
   }
   if(max(abs(vSide.z),abs(vSide.x))>.9 && vSpan.z>8. && vSpan.y>15.){
    float y=xy.y+vSpan.y*.5;
    float d=100.;
    if(abs(vSpan.x-14.)<.1 && vSide.z>.9){
     d=min(archDistance(vec2(xy.x,y-1.38),2.755,4.775),
       min(archDistance(vec2(xy.x,y-11.),.885,9.115),
       archDistance(vec2(abs(xy.x)-3.1,y-11.),.885,7.315)));
    }else if(abs(vSpan.x-9.)<.1){
     float q=abs(vSide.z)>.9?xy.x*sign(vCenter.x):vPlan.z*sign(vCenter.z);
     d=archDistance(vec2(q-1.11,y-7.),1.07,8.14);

    }
    float moulding=1.-smoothstep(.05-aa,.05+aa,abs(d-.36));
    float seam=abs(fract(y/.71+.5)-.5)*.71;
    float line=(1.-smoothstep(.009-aa,.009+aa,seam))*min(1.,.017/aa);
    diffuseColor.rgb*=1.-fade*(.38*exp(-abs(d-.11)*4.8)+.145*line+.15*exp(-max(0.,y-1.)*.7));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.98,.91),.55*fade*moulding);
   }
   if(vSpan.z>5. && vSpan.x>5. && vSpan.y<11. && vSide.y>0. && diffuseColor.r>diffuseColor.b*2.){
    vec3 n=normalize(vSide);
    float az=atan(n.z,n.x+.00001);
    float arc=length(vPlan.xz)*abs(sin(az*16.))/16.;
    float lat=asin(clamp(n.y,0.,1.))*vSpan.x*.5;
    float seam=min(arc,abs(fract(lat/.55+.5)-.5)*.55);
    float groove=(1.-smoothstep(.012-aa,.012+aa,seam))*min(1.,.025/aa);
    float glint=pow(max(0.,dot(normalize(normal),normalize(vec3(-.44,.55,.72)))),24.);
    diffuseColor.rgb*=1.-fade*.32*groove;
    totalEmissiveRadiance+=vec3(.94,.63,.17)*(.045+.72*glint)*(1.-.8*uNight);
   }
  `)
 }
}

function courtyard(mat){
 mat.customProgramCacheKey=()=> 'plaza-pavers'
 mat.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 yard;\n'+s.vertexShader.replace('#include <project_vertex>',`
   #include <project_vertex>
   yard=(instanceMatrix*vec4(position,1.)).xyz;
  `)
  s.fragmentShader='varying vec3 yard;\n'+s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   {
   vec2 p=yard.xz;
   float aa=max(.002,length(fwidth(p))*.45);
   float radius=length(p-vec2(40.9,18.));
   float ring=abs(radius-4.1)-.37;
   float border=abs(abs(p.x-66.)-3.1)-.13;
   float edge=min(ring,max(border,abs(p.y-18.)-19.5));
   vec2 uv=p/vec2(.84,.46);
   uv.x+=.5*mod(floor(uv.y),2.);
   vec2 q=abs(fract(uv)-.5)*vec2(.84,.46)-vec2(.392,.202);
   float joint=length(max(q,0.))+min(max(q.x,q.y),0.)-.02;
   float fade=1.-smoothstep(.07,.38,aa);
   float tone=fract(sin(dot(mod(floor(uv),32.),vec2(8.13,3.83)))*543.2);
   diffuseColor.rgb*=1.-fade*(.085*tone+.32*smoothstep(-aa,aa,joint));
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.39,.245,.155),.69*(1.-smoothstep(-aa,aa,edge)));
   }
  `)
 }
}
