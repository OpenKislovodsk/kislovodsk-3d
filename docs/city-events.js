import * as T from './three.module.min.js'

// Festive days: a concert in front of the Narzan Gallery, a fair by the
// main tree, flags or lights over the boulevard and fireworks. The places are
// real, the stage, the stalls and the programme are conventional.
export const cityEvents=['none','newyear','cityday','concert','salute']
const plans={
 newyear:{fair:true,launch:[220,-830],lights:true,fireworks:true},
 cityday:{stage:true,fair:true,flags:true,fireworks:true},
 concert:{stage:true},
 salute:{fireworks:true}
}
// Where to look, and the hour and season that suit the event.
export const eventViews={
 newyear:{view:[-245.5,-99,30,-.74,.1],time:23.5,season:'winter',sky:'clear'},
 cityday:{view:[-240,-90,33,3.83,.27],time:16,season:'summer',sky:'clear'},
 concert:{view:[-230,-82,22,3.3,.24],time:21},
 salute:{view:[-205,-150,330,3.2,.13],time:22,sky:'clear'}
}
const {abs,cos,sin,PI,floor,max,min,hypot}=Math
const hash=i=>{const f=sin(i*127.13+31.79)*43758.55;return f-floor(f)}
export const stagePlace={x:-229,z:-77,width:10,depth:5}
const deck=.95
// Stalls stand along the west side of the square and face the boulevard.
export const stalls=[-109.5,-104.8,-100.1,-95.4].map(z=>({x:-259,z}))
// The guided walk along the boulevard passes just north of the audience.
const crowdArea=[-237,-87.4,-221.4,-79.8]
const inside=(x,z,[l,t,r,b],m=0)=>x>l-m&&x<r+m&&z>t-m&&z<b+m
const stageArea=[stagePlace.x-stagePlace.width/2,stagePlace.z-stagePlace.depth/2,stagePlace.x+stagePlace.width/2,stagePlace.z+stagePlace.depth/2]
const stallArea=({x,z})=>[x-1.3,z-1.7,x+1.4,z+1.7]

// Band on the deck, listeners in loose rows in front of it. The music stands,
// the stage faces north, so the listeners look south.
export function listeners(mobile){
 const {x,z}=stagePlace,list=[
  {x,z:z-1.5,y:deck,yaw:PI,woman:true,kind:.12,clip:'drink',pace:3.1},
  {x:x-2.7,z:z-.9,y:deck,yaw:PI+.2,kind:.32,clip:'camera',pace:2.4},
  {x:x+2.6,z:z-.9,y:deck,yaw:PI-.2,kind:.05,clip:'camera',pace:2.7},
  {x:x+.3,z:z+1.3,y:deck-.08,yaw:PI,kind:.55,clip:'sit',pace:1.3}
 ]
 const rows=mobile?4:5,across=mobile?6:8
 for(let r=0;r<rows;r++)for(let c=0;c<across;c++){
  const i=r*17+c*5+3
  if(hash(i+2)<.17)continue
  const u=(c-(across-1)/2)*(mobile?2.1:1.75)+(hash(i)-.5)*1.1,v=-4.2-r*1.32-(hash(i+7)-.5)*.8
  const child=hash(i+9)<.12,lift=hash(i+11)
  list.push({x:x+u,z:z+v,yaw:Math.atan2(-u*.8,-v)+(hash(i+13)-.5)*.5,woman:hash(i+4)<.55,kind:hash(i+5),child,
   clip:child?lift<.5?'play':'kidIdle':lift<.2?'toss':lift<.6?'look':'idle',pace:3+4*hash(i+6),dye:floor(hash(i+8)*9)})
 }
 return list
}
export function customers(){
 return stalls.flatMap(({x,z},i)=>[
  {x:x-.35,z,yaw:PI/2,y:.1,woman:true,kind:hash(i+61),clip:'hold',pace:5+i,seller:true},
  {x:x+2.3,z:z-.35,yaw:-PI/2,woman:i%2===0,kind:hash(i+71),clip:i%2?'drink':'idle',pace:4+i,dye:i*2},
  ...i%2?[{x:x+2.7,z:z+.75,yaw:-PI/2-.3,child:true,woman:i===1,kind:.3,clip:'kidIdle',pace:4,dye:7}]:[{x:x+3.1,z:z+.6,yaw:-PI/2-.4,kind:hash(i+81),clip:'look',pace:6,dye:i+3}]
 ])
}
const clothes=[0xffffff,0x4a6d8c,0x8c4640,0xffffff,0x5d7552,0xc9a45c,0x6d5a86,0xffffff,0x3f8583]

// Boxes and tubes share two draw calls per scene.
function kit(name){
 const group=new T.Group(),boxes=[],tubes=[],q=new T.Object3D()
 group.name=name
 const place=(list,x,y,z,w,h,d,color,[a=0,b=0,c=0]=[])=>{
  q.position.set(x,y,z);q.rotation.set(a,b,c,'YXZ');q.scale.set(w,h,d);q.updateMatrix()
  list.push([q.matrix.clone(),color])
 }
 return {group,box:(...a)=>place(boxes,...a),tube:(...a)=>place(tubes,...a),
  finish(){
   const paint=new T.Color()
   for(const [list,geometry] of [[boxes,new T.BoxGeometry()],[tubes,new T.CylinderGeometry(.5,.5,1,14)]])if(list.length){
    const mesh=new T.InstancedMesh(geometry,new T.MeshLambertMaterial(),list.length)
    for(const [i,[m,c]] of list.entries()){mesh.setMatrixAt(i,m);mesh.setColorAt(i,paint.set(c))}
    mesh.castShadow=mesh.receiveShadow=true
    mesh.computeBoundingSphere()
    group.add(mesh)
   }
   return group
  }}
}
function banner(lines,width,height,ground,ink){
 if(typeof document==='undefined'||!document.createElement)return null
 const canvas=document.createElement('canvas')
 canvas.width=1024;canvas.height=Math.round(1024*height/width)
 const c=canvas.getContext('2d')
 if(!c)return null
 c.fillStyle=ground;c.fillRect(0,0,canvas.width,canvas.height)
 c.fillStyle=ink;c.textAlign='center';c.textBaseline='middle'
 lines.forEach(([text,size],i)=>{c.font=`700 ${size}px Georgia,serif`;c.font=`700 ${floor(size*min(1,930/c.measureText(text).width))}px Georgia,serif`;c.fillText(text,512,canvas.height*(i+.5)/lines.length)})
 const map=new T.CanvasTexture(canvas)
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 return new T.Mesh(new T.PlaneGeometry(width,height),new T.MeshBasicMaterial({map}))
}

function stage(ground){
 const {x,z,width:w,depth:d}=stagePlace,k=kit('Сцена на Пятачке')
 k.group.position.set(x,ground(x,z),z)
 const steel=0x9aa2a8,dark=0x24282d
 k.box(0,deck/2-.35,0,w,deck+.7,d,0x31363c);k.box(0,deck+.02,0,w+.15,.09,d+.15,0x6d5340)
 for(const s of [-1,1]){
  // Lattice towers and the beam across.
  for(const f of [-1,1]){
   for(const e of [-.16,.16])k.tube(s*(w/2-.3)+e,deck+2.5,f*(d/2-.3),.05,5,.05,steel)
   for(let i=0;i<9;i++)k.tube(s*(w/2-.3),deck+.4+i*.54,f*(d/2-.3),.03,.6,.03,steel,[0,0,(i%2?1:-1)*.6])
  }
  k.box(s*(w/2-.3),deck+4.9,0,.14,.14,d-.6,steel)
  // Line arrays on the towers and bass bins below.
  for(let i=0;i<4;i++)k.box(s*(w/2-.85),deck+4.2-i*.36,-d/2+.15,.72,.33,.42,dark,[-.05-i*.05,0,0])
  k.box(s*(w/2-.9),deck+.45,-d/2+.45,.9,.85,.7,dark)
  k.box(s*1.2,deck+.18,-d/2+.35,.55,.3,.36,dark,[-.5,0,0])
 }
 for(const f of [-1,1])for(const y of [0,.32])k.box(0,deck+4.85+y,f*(d/2-.3),w-.6,.07,.07,steel)
 for(let i=0;i<16;i++)k.tube(-w/2+.75+i*.57,deck+5.01,-d/2+.3,.03,.44,.03,steel,[0,0,i%2?.8:-.8])
 for(let i=0;i<6;i++)k.tube(-3.75+i*1.5,deck+4.62,-d/2+.3,.24,.34,.24,dark,[.5,0,0])
 // Microphone, guitars, keyboard and drums.
 k.tube(0,deck+.72,-1.98,.03,1.35,.03,0x15181b);k.tube(0,deck+.05,-1.98,.34,.03,.34,0x15181b)
 k.tube(.0,deck+1.42,-1.86,.05,.16,.05,0x55595e,[1.2,0,0])
 for(const [u,tint] of [[-2.7,0x9c3b26],[2.6,0x274f78]]){
  k.box(u,deck+1.0,-1.2,.42,.31,.07,tint,[0,0,.25]);k.box(u+.42,deck+1.13,-1.2,.62,.055,.04,0x5b3a22,[0,0,.25])
 }
 k.tube(.3,deck+.36,.55,.6,.42,.6,0xb0282f,[PI/2,0,0]);k.tube(.3,deck+.36,.33,.55,.02,.55,0xf0ebe0,[PI/2,0,0])
 for(const [u,v,r,h] of [[-.32,.85,.38,.62],[.92,.85,.4,.58],[.05,.62,.32,.86],[.55,.62,.32,.86]]){k.tube(u,deck+h,v,r,.2,r,0xb0282f);k.tube(u,deck+h+.11,v,r,.02,r,0xf0ebe0)}
 for(const [u,v,h] of [[-.62,.6,1.12],[1.2,.6,1.2]]){k.tube(u,deck+h/2,v,.025,h,.025,steel);k.tube(u,deck+h,v,.52,.012,.52,0xd2a94a,[.12,0,.1])}
 // Rail between the stage and the listeners, steps at the side.
 for(let i=0;i<6;i++){k.box(-w/2+w/12+i*w/6,.95,-d/2-.95,w/6-.08,.05,.05,steel);k.box(-w/2+w/12+i*w/6,.3,-d/2-.95,w/6-.08,.05,.05,steel);for(let j=0;j<7;j++)k.tube(-w/2+.15+i*w/6+j*.235,.55,-d/2-.95,.022,.8,.022,steel)}
 for(let i=0;i<4;i++)k.box(w/2+.18+i*.28,(deck-.2*(i+1))/2-.2,1.2,.3,deck-.2*(i+1)+.4,1.2,0x545b62)
 k.finish()
 const sign=banner([['КИСЛОВОДСК',150]],5.6,.95,'#1d5a4c','#f4e7c5')
 if(sign){sign.position.set(0,deck+5.72,-d/2+.22);sign.rotation.y=PI;k.group.add(sign);const back=new T.Mesh(sign.geometry,new T.MeshLambertMaterial({color:0x24493f}));back.position.set(0,deck+5.72,-d/2+.25);k.group.add(back)}
 // The screen behind the band: slow waves of colour, dim by day.
 const pulse={time:{value:0},night:{value:0}}
 const screen=new T.Mesh(new T.PlaneGeometry(7.4,3.1),new T.ShaderMaterial({uniforms:pulse,
  vertexShader:'varying vec2 at;void main(){at=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`uniform float time,night;varying vec2 at;
  void main(){
   float bar=floor(at.x*28.),level=.3+.24*sin(time*2.3+bar*.7)+.2*sin(time*3.7-bar*1.3);
   vec3 sky=mix(vec3(.05,.03,.16),vec3(.32,.08,.34),at.y+.15*sin(time*.5+at.x*5.));
   vec3 tint=mix(vec3(1.,.5,.18),vec3(.2,.6,1.),.5+.5*sin(time*.3+at.x*3.));
   float on=step(abs(at.y-.5)*2.,level)*step(.16,fract(at.x*28.));
   gl_FragColor=vec4((sky+tint*on)*(.4+.6*night),1.);
   #include <colorspace_fragment>
  }`}))
 screen.position.set(0,deck+2.35,d/2-.32);screen.rotation.y=PI;k.group.add(screen)
 const back=new T.Mesh(new T.BoxGeometry(7.6,3.3,.12),new T.MeshLambertMaterial({color:0x1c2024}))
 back.position.set(0,deck+2.35,d/2-.24);back.castShadow=true;k.group.add(back)
 // Sweeping beams of coloured light, seen only after dusk.
 const cone=new T.CylinderGeometry(.09,1.25,8,20,1,true).translate(0,-4,0),fade=new Float32Array(cone.attributes.position.count*3)
 for(let i=0;i<fade.length/3;i++)fade.fill(cone.attributes.position.getY(i)>-1?1:0,i*3,i*3+3)
 cone.setAttribute('color',new T.BufferAttribute(fade,3))
 const beams=[0xff5a48,0xffc04a,0x55b8ff,0xc06aff,0x5dffb0,0xff6bb5].map((color,i)=>{
  const beam=new T.Mesh(cone,new T.MeshBasicMaterial({color,vertexColors:true,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,fog:false}))
  beam.position.set(-3.75+i*1.5,deck+4.6,-d/2+.3);beam.renderOrder=6;k.group.add(beam)
  return beam
 })
 k.group.userData.update=(t,night)=>{
  pulse.time.value=t;pulse.night.value=night
  for(const [i,b] of beams.entries()){
   b.visible=night>.05
   b.material.opacity=.3*night*(.7+.3*sin(t*2.1+i*1.7))
   b.rotation.set(-.62+.28*sin(t*.8+i*1.1),0,.34*sin(t*.62+i*2.3))
  }
 }
 return k.group
}

function fair(ground){
 const k=kit('Ярмарка на Пятачке'),roofs=[0xa8322d,0x2f6a52,0xb98a2e,0x2d5a86],glow=[]
 for(const [i,{x,z}] of stalls.entries()){
  const y=ground(x,z)
  k.box(x,y+.02,z,2.3,.24,3,0x6b4a30)
  k.box(x+1.02,y+.6,z,.16,1.1,2.9,0x9a6b42);k.box(x+1.12,y+1.17,z,.5,.07,3.05,0xc79a63)
  k.box(x-1.05,y+1.25,z,.12,2.4,2.9,0x8a5d38)
  for(const s of [-1,1]){k.box(x,y+.6,z+s*1.42,2.1,1.1,.1,0x9a6b42);for(const u of [-1,1])k.box(x+u*1.02,y+1.25,z+s*1.42,.13,2.5,.13,0x5c3d26)}
  // Pitched roof with a striped awning.
  for(const s of [-1,1])k.box(x,y+2.83,z+s*.86,2.7,.09,1.95,roofs[i%4],[s*.42,0,0])
  k.box(x,y+3.22,z,2.72,.1,.16,0x5c3d26)
  for(let j=0;j<9;j++)k.box(x+1.5,y+2.3,z-1.4+j*.35,.72,.045,.35,j%2?0xf3ead8:roofs[i%4],[0,0,-.45])
  // Goods: mugs, jars, buns and a kettle of hot narzan tea.
  for(let j=0;j<8;j++){
   const v=z-1.2+j*.34,u=x+1.05+(j%2)*.18
   if((i+j)%3===0)k.tube(u,y+1.3,v,.13,.2,.13,[0xc9812c,0x8f2f35,0x5f7a37][j%3])
   else if((i+j)%3===1)k.box(u,y+1.26,v,.24,.12,.2,0xd09a55)
   else k.tube(u,y+1.27,v,.1,.13,.1,0xf2ece0)
  }
  k.tube(x-.55,y+.85,z+.85,.42,.5,.42,0xc28a3a);k.box(x-.55,y+.4,z+.85,.5,.5,.5,0x5c3d26)
  glow.push([x+1.0,y+2.28,z])
 }
 k.finish()
 const warm=new T.MeshBasicMaterial({color:0xffd590}),bulbs=new T.InstancedMesh(new T.OctahedronGeometry(.055),warm,glow.length*9),m=new T.Matrix4()
 glow.forEach(([x,y,z],i)=>{for(let j=0;j<9;j++)bulbs.setMatrixAt(i*9+j,m.makeTranslation(x+.82,y-.2,z-1.4+j*.35))})
 bulbs.computeBoundingSphere();k.group.add(bulbs)
 k.group.userData.update=(t,night)=>warm.color.setRGB(1,.72,.38).multiplyScalar(.75+1.7*night)
 return k.group
}

// Lines across the boulevard between slender poles. Flags by day, bulbs in winter.
export function boulevardLines(){
 const lines=[]
 for(let i=0;i<9;i++)lines.push({z:-114-i*14.4,west:-244.7,east:-225.6})
 return lines
}
function overhead(ground){
 const k=kit('Праздничные гирлянды'),flags=[],bulbs=[]
 for(const {z,west,east} of boulevardLines()){
  const a=ground(west,z),b=ground(east,z),top=6.4
  for(const [x,y] of [[west,a],[east,b]]){k.tube(x,y+top/2-.2,z,.09,top+.4,.09,0x39424a);k.tube(x,y+top+.06,z,.17,.17,.17,0xc7a35a)}
  const n=30,at=i=>{const u=i/n;return [west+(east-west)*u,a+(b-a)*u+top-1.15*4*u*(1-u)]}
  for(let i=0;i<n;i++){
   const [x,y]=at(i),[u,v]=at(i+1)
   k.tube((x+u)/2,(y+v)/2,z,.018,hypot(u-x,v-y)+.01,.018,0x4d5358,[0,0,Math.atan2(v-y,u-x)-PI/2])
   flags.push([(x+u)/2,(y+v)/2,z,i]);bulbs.push([x,y-.06,z],[(x+u)/2,(y+v)/2-.06,z])
  }
 }
 k.finish()
 const cloth=new T.BufferGeometry()
 cloth.setAttribute('position',new T.Float32BufferAttribute([-.21,0,0,.21,0,0,0,-.52,0],3))
 cloth.setAttribute('normal',new T.Float32BufferAttribute([0,0,1,0,0,1,0,0,1],3))
 const flagMesh=new T.InstancedMesh(cloth,new T.MeshLambertMaterial({side:T.DoubleSide}),flags.length),q=new T.Object3D(),paint=new T.Color()
 flags.forEach(([x,y,z,i],n)=>{q.position.set(x,y,z);q.rotation.set((hash(n)-.5)*.5,(hash(n+9)-.5)*.35,0);q.updateMatrix();flagMesh.setMatrixAt(n,q.matrix);flagMesh.setColorAt(n,paint.set([0xf6f4ee,0x2c62b4,0xc6303a,0xf0c24a][i%4]))})
 const warm=new T.MeshBasicMaterial(),bulbMesh=new T.InstancedMesh(new T.OctahedronGeometry(.07),warm,bulbs.length),m=new T.Matrix4()
 bulbs.forEach((p,i)=>{bulbMesh.setMatrixAt(i,m.makeTranslation(...p));bulbMesh.setColorAt(i,paint.set([0xffd27a,0xff8a5c,0xffe9b8][i%3]))})
 for(const mesh of [flagMesh,bulbMesh]){mesh.computeBoundingSphere();k.group.add(mesh)}
 k.group.userData.update=(t,night,plan)=>{
  flagMesh.visible=!!plan.flags;bulbMesh.visible=!!plan.lights
  warm.color.setScalar(.7+1.7*night)
 }
 return k.group
}

// Every shell is a pure function of time on the graphics card: no particle is
// moved here, and one constant buffer holds the whole display.
export const saluteAt=[-150,720],shellPeriod=11,shellRise=1.9
const place=`
 float h(float n){return fract(sin(n*91.345+7.13)*4758.5453);}
`
export function burstTimes(shells,from,to){
 const out=[]
 for(let k=0;k<shells;k++){
  const shift=k*shellPeriod/shells
  for(let c=Math.ceil((from+shift-shellRise)/shellPeriod);;c++){
   const at=c*shellPeriod-shift+shellRise
   if(at>=to)break
   if(at>=from)out.push(at)
  }
 }
 return out.sort((a,b)=>a-b)
}
function salute(ground,mobile){
 const shells=mobile?9:14,sparks=mobile?90:170,trail=mobile?2:3,n=shells*(sparks*trail+1)
 const way=new Float32Array(n*4),shell=new Float32Array(n*3)
 let i=0
 for(let k=0;k<shells;k++){
  way.set([0,0,0,0],i*4);shell.set([k,-1,0],i*3);i++
  for(let j=0;j<sparks;j++){
   const y=1-2*(j+.5)/sparks,r=Math.sqrt(1-y*y),a=j*2.39996+k
   for(let l=0;l<trail;l++){way.set([r*cos(a),y,r*sin(a),.82+.18*hash(j*3+k*7)],i*4);shell.set([k,l,j%2],i*3);i++}
  }
 }
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3))
 geometry.setAttribute('way',new T.BufferAttribute(way,4))
 geometry.setAttribute('shell',new T.BufferAttribute(shell,3))
 const base=ground(...saluteAt)
 const uniforms={time:{value:0},height:{value:900},strength:{value:1},base:{value:new T.Vector3(saluteAt[0],max(base,20),saluteAt[1])}}
 const material=new T.ShaderMaterial({uniforms,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
  vertexShader:`attribute vec4 way;attribute vec3 shell;uniform float time,height;uniform vec3 base;varying vec4 paint;varying float soft;
  ${place}
  vec3 dye(float c){
   if(c<.2)return vec3(1.,.72,.3);
   if(c<.38)return vec3(1.,.24,.2);
   if(c<.55)return vec3(.35,.62,1.);
   if(c<.7)return vec3(.35,1.,.5);
   if(c<.85)return vec3(.85,.42,1.);
   return vec3(1.,.95,.86);
  }
  void main(){
   float k=shell.x,clock=time+k*${(shellPeriod/shells).toFixed(5)},turn=floor(clock/${shellPeriod}.),t=mod(clock,${shellPeriod}.);
   float s=mod(turn*17.+k*5.,997.),top=112.+96.*h(s+1.),kind=h(s+2.);
   vec3 start=base+vec3((h(s+3.)-.5)*330.,0.,(h(s+4.)-.5)*140.);
   vec3 centre=start+vec3((h(s+5.)-.5)*30.,top,0.);
   float age=t-${shellRise.toFixed(2)},lag=shell.y*.075,a=age-lag;
   vec3 p=centre;float size=0.,light=0.;soft=0.;
   if(shell.y<0.){
    // The flash that lights up the smoke.
    light=age>0.?exp(-age*5.)*.5:0.;size=light>.01?95.:0.;soft=1.;
   }else if(age<0.){
    // The rising shell leaves a short tail.
    if(way.y>.93){
     float u=clamp((t-lag*1.6-(1.-way.y)*3.)/${shellRise.toFixed(2)},0.,1.);
     p=mix(start,centre,1.-(1.-u)*(1.-u));size=2.2;light=.8*step(.02,u);
    }
   }else if(a>0.){
    float life=kind<.24?4.3:2.9,u=a/life;
    vec3 d=way.xyz;
    if(kind>.82){d.y*=.14;d=normalize(d);float q=(h(s+6.)-.5)*1.6;d=vec3(d.x,d.y*cos(q)-d.z*sin(q),d.y*sin(q)+d.z*cos(q));}
    float reach=(kind<.24?46.:58.)*(.8+.4*h(s+7.))*way.w;
    p=centre+d*reach*(1.-exp(-2.3*a))-vec3(0.,(kind<.24?5.2:3.)*a*a*(1.-.25*u),0.);
    light=u<1.?(1.-u*u)*(1.-.32*shell.y):0.;
    if(u>.55)light*=.45+.55*step(.45,h(floor(time*13.)+dot(way,vec4(37.,91.,53.,11.))));
    size=kind<.24?2.3:2.9;
   }
   vec3 tint=dye(kind<.24?.1:h(s+8.+(kind>.6?shell.z*3.:0.)));
   if(shell.y>=0.&&age>0.)tint=mix(vec3(1.,.96,.88),tint,smoothstep(0.,.35,age));
   paint=vec4(tint,light);
   gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
   float px=size*height*projectionMatrix[1][1]*.5/max(1.,gl_Position.w);
   gl_PointSize=soft>.5?min(px,420.):(size>0.?clamp(px,3.,26.):0.);
   if(light<.012||size<=0.)gl_Position=vec4(2.,2.,2.,1.);
  }`,
  fragmentShader:`uniform float strength;varying vec4 paint;varying float soft;
  void main(){
   float r=length(gl_PointCoord-.5)*2.;
   float a=soft>.5?pow(max(0.,1.-r),2.)*.55:smoothstep(1.,.1,r);
   gl_FragColor=vec4(paint.rgb*(soft>.5?1.:2.2),a*paint.a*strength);
  }`})
 const points=new T.Points(geometry,material)
 points.name='Праздничный салют';points.frustumCulled=false;points.renderOrder=993;points.visible=false
 return {points,uniforms,shells}
}

export function festivities(scene,mobile,{ground,boom}){
 let launch=saluteAt,kind='none',plan={},built={},last=null,crowd=[]
 const make={stage:()=>stage(ground),fair:()=>fair(ground),overhead:()=>overhead(ground),salute:()=>salute(ground,mobile)}
 const part=name=>{
  if(!built[name]){
   built[name]=make[name]()
   scene.add(built[name].points??built[name])
  }
  return built[name]
 }
 const pending=[]
 const api={active:false,guests:crowd,get kind(){return kind},
  set(next){
   if(!cityEvents.includes(next))next='none'
   if(next===kind)return false
   kind=next;plan=plans[kind]??{};launch=plan.launch??saluteAt;last=null;pending.length=0
   const wanted={stage:plan.stage,fair:plan.fair,overhead:plan.flags||plan.lights,salute:plan.fireworks}
   for(const [name,on] of Object.entries(wanted)){
    if(on)part(name)
    if(name==='salute'&&on)built[name].uniforms.base.value.set(launch[0],max(ground(...launch),20),launch[1])
    if(built[name])(built[name].points??built[name]).visible=!!on&&name!=='salute'
   }
   crowd=[...plan.stage?listeners(mobile):[],...plan.fair?customers():[]].map((p,i)=>({...p,index:i,y:ground(p.x,p.z)+(p.y??0),color:clothes[p.dye??0]}))
   api.guests=crowd
   return true
  },
  // Solid parts stop everyone, the audience is only walked around.
  solid:(x,z)=>!!plan.stage&&inside(x,z,stageArea,.3)||!!plan.fair&&stalls.some(s=>inside(x,z,stallArea(s),.25)),
  crowded:(x,z)=>!!plan.stage&&inside(x,z,crowdArea,.6)||!!plan.fair&&stalls.some(({x:u,z:v})=>inside(x,z,[u+1.2,v-1.4,u+3.6,v+1.4])),
  update(t,camera,night,height){
   api.active=false
   if(kind==='none')return
   const near=hypot(camera.position.x+230,camera.position.z+180)<1500
   for(const name of ['stage','fair','overhead']){
    const wanted=name==='overhead'?plan.flags||plan.lights:plan[name]
    if(!wanted)continue
    built[name].visible=near
    if(near)built[name].userData.update(t,night,plan)
   }
   if(near&&(plan.stage||plan.fair))api.active=true
   if(!plan.fireworks)return
   const {points,uniforms,shells}=built.salute,strength=min(1,max(0,(night-.3)/.4))
   points.visible=strength>.01
   if(!points.visible){last=null;return}
   api.active=true
   uniforms.time.value=t;uniforms.height.value=height;uniforms.strength.value=strength
   const distance=hypot(camera.position.x-uniforms.base.value.x,camera.position.y-uniforms.base.value.y-150,camera.position.z-uniforms.base.value.z)
   if(last!==null&&t>last&&t-last<1)for(const at of burstTimes(shells,last,t))if(distance<4500)pending.push(at+min(4,distance/340))
   last=t
   while(pending.length&&pending[0]<=t){pending.shift();boom?.(distance)}
  }}
 return api
}
