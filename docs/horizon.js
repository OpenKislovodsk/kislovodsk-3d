import {readImage} from './asset-store.js?v=1'
import * as T from './three.module.min.js'

// NASA Earth Observatory, Blue Marble shaded relief and bathymetry, GIBS EPSG:4326.
// Ray coordinates are east, up, south. Work in Earth radii to avoid far-plane clipping.
export function horizon(scene,camera,refresh,height,imagery){
 const spin=new T.Quaternion(),view=new T.Quaternion(),matrix=new T.Matrix4()
 const uniforms={solar:{value:new T.Vector3()},wind:{value:0},globe:{value:new T.Matrix3()},...imagery,inv:{value:camera.projectionMatrixInverse},basis:{value:camera.matrixWorld},sunlight:{value:1}}
 // Seed once, so the sky and both cloud layers remain stable between frames.
 let seed=34197
 const bytes=new Uint8Array(256*256)
 for(let i=0;i<bytes.length;i++){
  seed=(Math.imul(seed,1664525)+1013904223)>>>0
  bytes[i]=seed>>>24
 }
 const noise=new T.DataTexture(bytes,256,256,T.RedFormat)
 noise.generateMipmaps=true
 noise.minFilter=T.LinearMipmapLinearFilter
 noise.magFilter=T.LinearFilter
 noise.wrapS=noise.wrapT=T.RepeatWrapping
 noise.needsUpdate=true
 uniforms.noiseMap={value:noise}
 let ready=0
 let requested=false
 function loadDistantMaps(){
  requested=true
  for(const key of ['world','caucasus']){
   const tx=new T.Texture()
   readImage(new URL(key+'.jpg?v=1',import.meta.url)).then(image=>{
    tx.image=image
    tx.needsUpdate=true
    ready++
    refresh()
   }).catch(error=>console.warn('Текстура горизонта',key,error))
   tx.colorSpace=T.SRGBColorSpace
   if(key==='world')tx.wrapS=T.RepeatWrapping
   uniforms[key]={value:tx}
  }
 }
 const mat=new T.ShaderMaterial({
  transparent:true,depthTest:false,depthWrite:false,uniforms,
  vertexShader:`
   uniform mat4 inv,basis;
   varying vec3 direction;
   void main(){
    gl_Position=vec4(position.xy,0.,1.);
    direction=mat3(basis)*(inv*vec4(position.xy,0.,1.)).xyz;
   }`,
  fragmentShader:`
   uniform sampler2D world,caucasus,regionMap;
   uniform float regionReady;
   uniform float sunlight,wind;
   uniform mat3 globe;
   uniform vec3 solar;
   varying vec3 direction;
   uniform sampler2D noiseMap;
   // Fixed celestial coordinates keep stars in place during turns.
   vec3 seed3(vec2 p){
    vec3 v=fract(p.xyx*vec3(.1031,.1030,.0973));
    v+=dot(v,v.yxz+33.33);
    return fract((v.xxy+v.yzz)*v.zyx);
   }
   vec3 stars(vec2 p,float scale,float density,float pixel){
    vec2 g=p*scale;
    vec3 r=seed3(floor(g));
    vec2 delta=fract(g)-.16-.68*r.xy;
    float bright=smoothstep(1.-density,1.,r.z);
    float radius=clamp(pixel*scale,.016,.105);
    float q=dot(delta,delta)/(radius*radius);
    vec3 tint=mix(vec3(.48,.69,1.),vec3(1.,.79,.57),r.x*r.x);
    return tint*bright*(exp(-q*2.7)+.035*exp(-q*.16));
   }
   float grain(vec2 uv){return textureLod(noiseMap,uv/256.,0.).r;}
   float filteredField(vec2 p,float widthPx){
    mat2 rot=mat2(1.69,1.14,-1.14,1.69);
    float value=0.,amp=.51;
    for(int i=0;i<6;i++){
     value+=amp*textureLod(noiseMap,p/256.,max(0.,log2(max(.001,widthPx)))).r;
     widthPx*=2.04;
     p=rot*p+vec2(5.3,17.1);
     amp*=.5;
    }
    return value;
   }
   float field48(vec2 p){return filteredField(p,0.);}
   vec3 firmament(vec3 ray,float pixel){
    vec2 p=ray.xz/(1.-ray.y)*2.;
    float band=p.y+.48*p.x-.36;
    float dust=field48(3.2*p);
    float milky=exp(-19.*band*band)*smoothstep(.19,.85,dust);
    vec3 sky=vec3(.00065,.0012,.0038)+milky*vec3(.009,.013,.028);
    sky+=stars(p,91.,.29,pixel)*(.31+milky*.7);
    sky+=stars(p+3.,36.,.17,pixel)*1.25;
    sky+=stars(p-5.,17.,.12,pixel*1.52)*2.;
    // A small distant waxing moon, shaded across the terminator.
    vec3 moon=normalize(vec3(.424,-1.,.21));
    vec3 right=normalize(cross(moon,vec3(0.,0.,1.)));
    vec2 uv=vec2(dot(ray,right),dot(ray,cross(right,moon)))/.016;
    float r=length(uv);
    if(dot(ray,moon)>.99){
     sky+=vec3(.017,.026,.043)*exp(-r*.85);
     if(r<1.12){
      vec3 normal=vec3(uv,sqrt(max(0.,1.-r*r)));
      float moonSun=max(0.,dot(normal,normalize(vec3(.73,.38,.54))));
      float maria=smoothstep(.35,.68,field48(uv*3.4+11.));
      vec3 lunar=vec3(.94,.955,1.)*(.032+moonSun*(.93-.4*maria));
      sky=mix(sky,lunar,1.-smoothstep(.935,1.04,r));
     }
    }
    return sky;
   }
   // Smooth 3D noise across the entire sphere, filtered by projected pixel footprint.
   float volumeNoise(vec3 v,float sizePx){
    float z=floor(v.z),u=fract(v.z);
    vec2 uv=v.xy+z*vec2(37.,113.);
    float lod=max(0.,log2(max(.001,sizePx)));
    float a=textureLod(noiseMap,uv/256.,lod).r;
    float b=textureLod(noiseMap,(uv+vec2(37.,113.))/256.,lod).r;
    return mix(a,b,u*u*(3.-2.*u));
   }
   // Two translucent samples on concentric shells. No volume or ray marching.
   float deck(vec3 eye,vec3 ray,float b,float det,float km,float phase,float pixel){
    float dh=km/6371.;
    float t=-b-sqrt(max(0.,det+dh*(2.+dh)));
    vec3 n=globe*(eye+ray*t);
    float away=length(n.xz)*6371.;
    float clearZone=n.y<0.?1.:smoothstep(17.,46.,away);
    if(clearZone<=0.||t<0.)return 0.;
    vec3 pole=vec3(0.,.6934,-.7205);
    float theta=wind*(km<5.?.00039:.00087);
    vec3 p=n*cos(theta)+cross(pole,n)*sin(theta)+pole*dot(pole,n)*(1.-cos(theta));
    float size=km<5.?14.:19.;
    vec3 q=p*size+phase;
    float footprint=t*pixel*size/max(.29,sqrt(det));
    vec3 curl=vec3(volumeNoise(q*.62,footprint*.62),volumeNoise(q*.62+14.,footprint*.62),volumeNoise(q*.62-9.,footprint*.62));
    q+=1.36*(curl-.5);
    float density=0.,amp=.54;
    for(int i=0;i<6;i++){
     density+=amp*volumeNoise(q,footprint);
     q=2.06*q.yzx+vec3(5.,7.,13.);
     footprint*=2.06;
     amp*=.47;
    }
    return clearZone*smoothstep(.474,.704,density);
   }
   void main(){
    const float R=6371000.;
    vec3 d=normalize(direction);
    float h=max(1.,cameraPosition.y+880.);
    vec3 eye=vec3(cameraPosition.x/R,1.+h/R,cameraPosition.z/R);
    float b=dot(eye,d);
    float c=(h/R)*(2.+h/R)+dot(eye.xz,eye.xz);
    float det=b*b-c;
    float orbital=smoothstep(18000.,85000.,h);
    float pixel=length(dFdx(d));
    vec3 space=vec3(.0006,.0014,.004);
    float limb=max(.00001,fwidth(det));
    if(b>=0.||det<0.){
     space=firmament(d,pixel);
     float glow=b<0.?exp(min(0.,det)*130.):0.;
     gl_FragColor=vec4(space+vec3(.045,.19,.44)*glow,orbital);
    }else{
     float t=c/(-b+sqrt(det));
     vec3 n=normalize(globe*(eye+t*d));
     float phi=radians(43.90);
     float lat=degrees(asin(clamp(n.y*sin(phi)-n.z*cos(phi),-1.,1.)));
     float lon=42.72+degrees(atan(n.x,n.y*cos(phi)+n.z*sin(phi)));
     vec2 localUV=(vec2(lon,lat)-vec2(37.72,41.2))/vec2(10.,5.4);
     vec2 rim=abs(localUV-.5);
     float regional=1.-smoothstep(.36,.495,max(rim.x,rim.y));
     vec3 land=mix(textureLod(world,vec2(lon/360.+.5,lat/180.+.5),clamp(log2(max(.01,t*1.1)),0.,5.)).rgb,
                   texture2D(caucasus,localUV).rgb,regional);
     vec2 patchUV=n.xz*R/vec2(32000.,-40000.);
     float inPatch=1.-smoothstep(.365,.495,max(abs(patchUV.x),abs(patchUV.y)));
     // Feather the exposed view through the cloud gap into the regional mosaic.
     float viewRadius=length(n.xz)*R;
     inPatch=mix(inPatch,1.-smoothstep(3900.,15900.,viewRadius),smoothstep(15000.,48000.,h));
     inPatch*=1.-smoothstep(42000.,185000.,h);
     land=mix(land,texture2D(regionMap,patchUV+.5).rgb*1.55,regionReady*inPatch);
     if(h>11000.){
      float low=deck(eye,d,b,det,3.8,7.3,pixel)*.80;
      float cirrus=deck(eye,d,b,det,9.6,81.2,pixel)*.42;
      float opacity=(low+cirrus*(1.-low))*smoothstep(11000.,42000.,h);
      land=mix(land,mix(vec3(.71,.81,.94),vec3(1.),low),opacity);
     }
     float mist=1.-exp(-t*R*.000007*(1.-orbital));
     mist=mix(mist,.12+.68*pow(1.-clamp(sqrt(det),0.,1.),4.),orbital);
     // Both vectors use the Kislovodsk geographic basis, independent of the drag.
     float mu=dot(n,solar);
     float daylight=smoothstep(-.105,.115,mu);
     float terminator=1.-smoothstep(.0,.145,abs(mu));
     vec3 light=mix(vec3(.021,.034,.069),vec3(.48+.64*sqrt(max(mu,0.))),daylight);
     light*=mix(vec3(1.),vec3(1.13,.73,.58),terminator);
     vec3 color=mix(land,vec3(.34,.55,.79),mist)*mix(vec3(sunlight),light,orbital);
     float range=length(n.xz)*R;
     float blend=max(smoothstep(16400.,40000.,range)*smoothstep(3100.,7600.,h-880.),smoothstep(8200.,18000.,h));
     color=mix(space+vec3(.045,.19,.44),color,smoothstep(0.,limb,det)*orbital+1.-orbital);
     gl_FragColor=vec4(color,blend);
    }
    #include <colorspace_fragment>
   }`
 })
 const layer=new T.Mesh(new T.PlaneGeometry(2,2),mat)
 layer.frustumCulled=false;layer.renderOrder=10000;layer.visible=false;scene.add(layer)
 const dial=document.getElementById('altitude'),readout=dial.querySelector('strong')
 const label=dial.querySelector('span')
 let agl=false
 dial.onclick=()=>{
  agl=!agl
  dial.setAttribute('aria-pressed',String(agl))
  label.textContent=agl?'Над землёй':'Над уровнем моря'
  dial.title=agl?'Показать высоту над уровнем моря':'Показать высоту над землёй'
  refresh()
 }
 function update(night,active,returning){
  const y=camera.position.y,m=Math.round(agl?Math.max(0,y-height(camera.position.x,camera.position.z)):y+880)
  if(!requested&&y>1500)loadDistantMaps()
  if(y<2000000)spin.identity()
  const fraction=T.MathUtils.smoothstep(y,2000000,8500000)*(1-T.MathUtils.smoothstep(returning,0,.24))
  view.identity().slerp(spin,fraction)
  uniforms.globe.value.setFromMatrix4(matrix.makeRotationFromQuaternion(view))
  uniforms.sunlight.value=1-.86*night
  layer.visible=ready===2&&active&&y>3100
  if(dial.parentElement.classList.contains('guided')){
   readout.textContent=m<100000?m.toLocaleString('ru-RU')+' м':Math.round(m/1000).toLocaleString('ru-RU')+' км'
   dial.style.setProperty('--angle',(m%1000)*.36+'deg')
  }
 }
 const turn=new T.Quaternion(),coastAxis=new T.Vector3()
 let rate=0,last=0
 update.brake=()=>{rate=0}
 update.tick=(t,solar,night)=>{
  uniforms.wind.value=t*.001
  uniforms.solar.value.copy(solar).normalize()
  uniforms.sunlight.value=1-.86*night
  if(!rate||t<=last)return
  const dt=(t-last)*.001,decay=Math.exp(-dt/1.16)
  last=t
  spin.multiply(turn.setFromAxisAngle(coastAxis,rate*1.16*(1-decay))).normalize()
  uniforms.globe.value.setFromMatrix4(matrix.makeRotationFromQuaternion(spin))
  rate*=decay
  if(rate<.003)rate=0
 }
 update.grab=(e,canvas)=>{
  if(!layer.visible||e.button!==0||e.pointerType!=='mouse')return
  const centre=new T.Vector3(0,-6371880,0).project(camera)
  const ratio=6371000/(6371880+camera.position.y)
  const radius=ratio/Math.sqrt(1-ratio*ratio),m=camera.projectionMatrix.elements
  const rx=m[0]*radius,ry=m[5]*radius
  if(Math.abs(centre.x)+rx>1||Math.abs(centre.y)+ry>1)return
  const rect=canvas.getBoundingClientRect()
  const x=(e.clientX-rect.left)*2/rect.width-1-centre.x
  const y=1-(e.clientY-rect.top)*2/rect.height-centre.y
  if(Math.hypot(x/rx,y/ry)>1)return
  const scale=2/(ry*rect.height),axis=new T.Vector3()
  let prev=e
  const samples=[e]
  const move=event=>{
   const dx=event.clientX-prev.clientX,dy=event.clientY-prev.clientY
   if(!dx&&!dy)return
   axis.set(-dy,-dx,0).normalize().applyQuaternion(camera.quaternion)
   spin.multiply(turn.setFromAxisAngle(axis,Math.hypot(dx,dy)*scale)).normalize()
   samples.push(event);prev=event
   while(samples.length>2&&samples[1].timeStamp<event.timeStamp-100)samples.shift()
   refresh()
  }
  move.release=event=>{
   if(event.timeStamp-prev.timeStamp>110)return
   const first=samples[0],dx=prev.clientX-first.clientX,dy=prev.clientY-first.clientY
   if(Math.hypot(dx,dy)<2)return
   coastAxis.set(-dy,-dx,0).normalize().applyQuaternion(camera.quaternion)
   rate=Math.min(2.3,Math.hypot(dx,dy)*scale*1000/Math.max(32,event.timeStamp-first.timeStamp))
   last=performance.now()
  }
  return move
 }
 return update
}
