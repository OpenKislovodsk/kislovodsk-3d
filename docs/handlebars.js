import * as T from './three.module.min.js'

// One vertex-coloured mesh per ride, drawn in camera space after the street.
// Local grip axis is X. The palms curl over the grips towards negative Z.
function cockpit(moto){
 const positions=[],normals=[],colors=[]
 const rubber=0x20262b,graphite=0x343b43,steel=0xa9bac4,dark=0x11161d
 const enamel=moto?0xa82e21:0x138983,trim=moto?0xe59149:0x57caba
 const v=p=>new T.Vector3(...p)
 function part(g,color,at=[0,0,0],rot=[0,0,0]){
  g.rotateX(rot[0]);g.rotateY(rot[1]);g.rotateZ(rot[2]);g.translate(...at)
  const {position:p,normal:n}=g.attributes,c=new T.Color(color)
  for(let i=0;i<(g.index?.count??p.count);i++){
   const j=g.index?g.index.getX(i):i
   positions.push(p.getX(j),p.getY(j),p.getZ(j))
   normals.push(n.getX(j),n.getY(j),n.getZ(j))
   colors.push(c.r,c.g,c.b)
  }
  g.dispose()
 }
 function oval(at,size,col,rot){part(new T.SphereGeometry(1,16,10).scale(...size),col,at,rot)}
 function rod(a,b,r,col,end=r){
  const axis=v(b).sub(v(a))
  const q=new T.Quaternion().setFromUnitVectors(v([0,1,0]),axis.clone().normalize())
  part(new T.CylinderGeometry(end,r,axis.length(),16).applyQuaternion(q),col,v(a).lerp(v(b),.5).toArray())
 }
 function tube(path,r,col){part(new T.TubeGeometry(new T.CatmullRomCurve3(path.map(v)),20,r,8),col)}
 for(const s of [-1,1]){
  const p=(x,y,z)=>[x*s,y,z]
  tube([p(0,-.06,-.12),p(.22,-.06,-.12),p(.4,.014,-.06),p(.58,.035,0),p(.84,.035,0)],moto?.042:.032,moto?steel:graphite)
  rod(p(.54,.035,0),p(.875,.035,0),.057,rubber)
  for(const x of [.53,.56,.854,.875])rod(p(x,.035,0),p(x+.014,.035,0),.063,x===.875?steel:dark)
  rod(p(.44,.03,-.034),p(.52,.03,-.01),.069,dark)
  oval(p(.48,.082,.026),[.023,.014,.024],s>0&&moto?enamel:steel)
  tube([p(.47,.032,-.065),p(.53,.045,-.17),p(.64,.042,-.193),p(.845,.026,-.175)],.015,steel)
  oval(p(.846,.026,-.175),[.021,.021,.021],steel)
  tube([p(.45,.01,-.065),p(.36,-.12,-.23),p(.06,-.24,-.26),p(-.10,-.33,-.14),p(-.028,-.52,.04)],.009,dark)
  // Jacket, cuff and separate thumb on the inside of the bar.
  rod(p(.704,.013,.105),p(1.11,-1.2,.84),.106,moto?graphite:0x244656,.16)
  rod(p(.708,.003,.1),p(.754,-.132,.188),.114,dark)
  rod(p(.744,-.093,.165),p(.75,-.112,.178),.118,trim)
  oval(p(.703,.048,.069),[.126,.081,.135],rubber,[.39,0,0])
  oval(p(.585,.006,.052),[.048,.052,.095],graphite,[.82,0,-s*.38])
  for(let i=0;i<4;i++){
   const x=.61+i*.061,h=.111-i*.004
   tube([p(x,.084,.085),p(x,h,-.007),p(x,.084,-.057),p(x,.026,-.075),p(x,-.022,-.042)],.031-i*.001,rubber)
   oval(p(x,h+.014,.012),[.029,.018,.046],graphite,[.16,0,0])
  }
  oval(p(.709,.084,.135),[.098,.023,.058],graphite,[.57,0,0])
  for(const x of [.677,.707,.737])rod(p(x,.113,.121),p(x+.015,.09,.157),.005,trim)
  rod(p(.087,-.072,-.128),p(.087,-.011,-.128),.05,graphite)
  rod(p(.087,-.01,-.128),p(.087,.004,-.128),.017,steel)
 }
 if(moto){
  oval([0,-.59,.22],[.36,.41,.48],enamel)
  rod([0,-.212,.27],[0,-.162,.27],.086,steel)
  rod([0,-.162,.27],[0,-.158,.27],.064,graphite)
  for(const s of [-1,1]){
   const x=s*.133
   rod([x,-.06,-.12],[x,.082,-.33],.036,graphite)
   rod([x,.082,-.33],[x,.128,-.226],.126,dark)
   rod([x,.128,-.226],[x,.134,-.213],.118,steel)
   rod([x,.134,-.213],[x,.138,-.204],.105,0x18232a)
  }
 }else{
  rod([0,-1.4,.05],[0,-.06,-.12],.061,enamel)
  rod([0,-.08,-.12],[0,-.015,-.12],.067,graphite)
  rod([0,-.015,-.12],[0,-.003,-.12],.035,steel)
  rod([-.345,.006,-.062],[-.345,.077,-.062],.017,graphite)
  oval([-.345,.075,-.062],[.059,.047,.059],steel)
  rod([-.345,.105,-.062],[-.345,.128,-.062],.015,dark)
 }
 const geometry=new T.BufferGeometry()
 for(const [name,data] of [['position',positions],['normal',normals],['color',colors]])geometry.setAttribute(name,new T.Float32BufferAttribute(data,3))
 const model=new T.Mesh(geometry,new T.MeshPhongMaterial({vertexColors:true,shininess:24}))
 model.userData.update=rideInstruments(model,moto)
 return model
}

// Instrument faces are generated at the handlebar scale, with no external assets.
function rideInstruments(model,moto){
 const faces=[]
 for(const x of moto?[-.133,.133]:[0]){
  const el=document.createElement('canvas')
  el.width=el.height=256
  const c=el.getContext('2d'),map=new T.CanvasTexture(el)
  map.colorSpace=T.SRGBColorSpace
  const face=new T.Mesh(moto?new T.CircleGeometry(.107,48):new T.PlaneGeometry(.184,.213),new T.MeshBasicMaterial({map,transparent:true}))
  face.position.set(x,moto?.15:.04,moto?-.175:.049)
  face.rotation.x=-.42;model.add(face)
  faces.push({c,map,tach:x>0})
 }
 let last=-1
 return speed=>{
  const k=Math.round(speed)
  if(last===k)return
  last=k
  for(const {c,map,tach} of faces){
   c.fillStyle='#10171c';c.fillRect(0,0,256,256)
   c.textAlign='center';c.textBaseline='middle'
   if(moto){
    c.fillStyle='#eee6d4';c.font='bold 22px Arial'
    const a=tach?Math.min(1,.12+k*.0082):Math.min(1,k/120)
    for(let i=0;i<13;i++){
     const rad=-2.24+i*4.48/12,s=Math.sin(rad),v=-Math.cos(rad)
     c.strokeStyle=tach&&i>9?'#ff6439':'#dedbd0'
     c.lineWidth=4;c.beginPath();c.moveTo(128+98*s,128+98*v);c.lineTo(128+119*s,128+119*v);c.stroke()
     if(i%2===0)c.fillText(i*(tach?1:10),128+78*s,128+78*v)
    }
    c.font='18px Arial';c.fillText(tach?'×1000':'km/h',128,180)
    c.save();c.translate(128,128);c.rotate(-2.24+4.48*a)
    c.fillStyle='#ff5231';c.fillRect(-3,-107,6,128);c.restore()
    c.beginPath();c.arc(128,128,11,0,Math.PI*2);c.fillStyle='#cccccb';c.fill()
   }else{
    c.fillStyle='#b9ccae';c.fillRect(15,21,226,194)
    c.fillStyle='#223429';c.font='bold 24px monospace';c.fillText('SPEED',128,51)
    c.font='bold 108px monospace';c.fillText(k,128,126)
    c.font='bold 24px monospace';c.fillText('km/h',128,190)
    c.fillStyle='#697378';c.fillRect(43,228,68,11);c.fillRect(145,228,68,11)
   }
   map.needsUpdate=true
  }
 }
}

export function handlebars(){
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(53.13,1,.05,6)
 const sky=new T.HemisphereLight(0xfff8ec,0x9aabbf,1.8),sun=new T.DirectionalLight(0xfff3dc,2)
 sun.position.set(-2,4,1);scene.add(sky,sun)
 const models=new Map()
 let model,last,angle=0
 return {
  select(id){
   if(model)scene.remove(model)
   if(!models.has(id))models.set(id,cockpit(id==='moto'))
   model=models.get(id);scene.add(model)
   last=angle=0
  },
  draw(gl,t,aspect,night,turn,kph,gaze){
   const dt=last?Math.min(.1,(t-last)/1000):0
   last=t;angle+=(turn-angle)*(1-Math.exp(-dt*8))
   if(camera.aspect!==aspect){camera.aspect=aspect;camera.updateProjectionMatrix()}
   camera.rotation.set(gaze.pitch,gaze.yaw,0,'YXZ')
   const scale=Math.min(.91,aspect*.94)
   model.scale.setScalar(scale)
   const room=Math.min(.65,Math.max(.39,410/gl.domElement.clientHeight))
   model.position.set(0,-1+room+.10*scale,-2)
   model.rotation.set(0,angle*.22,angle*.09)
   model.userData.update(kph)
   sky.intensity=1.8-1.08*night;sun.intensity=2-1.7*night
   const auto=gl.autoClear
   gl.autoClear=false
   try{gl.clearDepth();gl.render(scene,camera)}finally{gl.autoClear=auto}
  }
 }
}
