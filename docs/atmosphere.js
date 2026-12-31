import {reliefNoise} from './relief-noise.js?v=206'
import * as T from './three.module.min.js'

// Observer-centred dome. All directions use the same local coordinates as the terrain.
export function atmosphere(scene){
 const uniforms={cloudField:{value:reliefNoise()},sunDir:{value:new T.Vector3()},moonDir:{value:new T.Vector3()},light:{value:new T.Vector3()},
  cover:{value:new T.Vector4()},haze:{value:new T.Color()},drift:{value:0}}
 let dome=new T.Mesh(new T.SphereGeometry(64000,56,28),new T.ShaderMaterial({
  uniforms,depthWrite:false,side:T.BackSide,
  vertexShader:`
   varying vec3 ray;
   void main(){
    ray=position;
    gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
    gl_Position.z=gl_Position.w; // Sky only where terrain has written no depth, including beyond 64 km.
   }`,
  fragmentShader:`
   varying vec3 ray;
   uniform vec3 sunDir,moonDir,light,haze;
   uniform vec4 cover; // cloud, mist, storm, lightning
   uniform float drift;
   float hash(vec2 p){
    vec3 u=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
    u+=dot(u,u.yzx+33.33);
    return fract((u.x+u.y)*u.z);
   }
   uniform sampler2D cloudField;
   float field(vec2 p){
    return texture2D(cloudField,p/16.).r;
   }
   void main(){
    vec3 d=normalize(ray);
    float h=max(.0,d.y),zen=1.-exp(-h*4.);
    float daylight=light.x,twilight=light.y,morning=light.z;
    float toSun=max(0.,dot(d,sunDir));
    float glow=pow(toSun,6.);
    vec3 night=mix(vec3(.135,.177,.308),vec3(.018,.035,.111),zen);
    vec3 noon=mix(vec3(.86,.917,.94),vec3(.245,.571,.805),zen);
    vec3 dusk=mix(vec3(.98,.669,.72),vec3(.325,.505,.814),smoothstep(.046,.167,h));
    dusk=mix(dusk,vec3(.197,.369,.693),smoothstep(.14,.55,h));
    dusk+=vec3(.15,.077,.047)*exp(-abs(h-.077)*72.)*(.6+glow);
    vec3 dawn=mix(vec3(1.,.894,.743),vec3(.376,.65,.90),smoothstep(.005,.34,h));
    dawn=mix(dawn,vec3(.85,.919,.966),.6*(1.-glow)*exp(-h*7.));
    vec3 sky=mix(night,noon,daylight);
    sky=mix(sky,mix(dusk,dawn,morning),twilight);
    sky+=vec3(.26,.163,.085)*glow*(.35+.65*twilight)*smoothstep(-.16,.0,sunDir.y);
    // Two cloud decks, projected onto the dome with perspective compression at the horizon.
    vec2 p=d.xz/(h+.09);
    float broad=field(p*vec2(1.43,1.05)+7.1);
    float wisp=field(p*vec2(2.6,4.7)+broad*.8);
    float detail=field(p*6.2+vec2(broad,wisp)*2.8);
    float density=broad*.65+wisp*.23+detail*.12;
    float cloud=smoothstep(.43,.557,density)*(1.-.49*morning*twilight)*smoothstep(.008,.09,h);
    // Compare the cloud bank to a sample offset towards the sun for bright rims.
    float lit=field(p*vec2(1.43,1.05)+7.1+.14*sunDir.xz-.08*d.xz);
    float billow=clamp(.53+(broad-lit)*2.85+.9*(detail-.5)+.52*(wisp-.5),0.,1.);
    vec3 edge=mix(vec3(.22,.269,.416),vec3(1.),daylight);
    vec3 shade=mix(vec3(.056,.085,.19),vec3(.48,.586,.685),daylight);
    edge=mix(edge,mix(vec3(.949,.864,.931),vec3(1.,.92,.8),morning),twilight);
    shade=mix(shade,mix(vec3(.227,.365,.625),vec3(.58,.65,.82),morning),twilight);
    vec3 clouds=mix(edge,shade,smoothstep(.43,.745,density-.12*glow));
    clouds=mix(clouds,mix(shade,vec3(1.,.992,.97),billow),daylight*(1.-twilight)*.85);
    clouds+=vec3(.09,.1,.12)*(wisp-.46);
    clouds=mix(clouds,sky,.43*exp(-h*12.));
    float evening=twilight*(1.-morning);
    if(evening>.001){
     // High, wind-stretched cirrus behind the darker foreground banks.
     float west=pow(toSun,3.);
     float band=exp(-h*4.);
     float silk=field(p*vec2(1.7,8.6)+vec2(wisp,broad)*1.6);
     float streak=smoothstep(.43,.69,silk+.13*(detail-.5))*smoothstep(.01,.12,h);
     vec3 rose=mix(vec3(.99,.597,.625),vec3(.69,.627,.867),smoothstep(.07,.38,h));
     vec3 horizon=mix(vec3(.976,.603,.691),vec3(1.,.729,.517),west);
     vec3 gradient=mix(horizon,vec3(.594,.526,.813),smoothstep(.015,.184,h));
     gradient=mix(gradient,vec3(.186,.344,.682),smoothstep(.10,.51,h));
     gradient+=vec3(.27,.173,.07)*west*exp(-abs(h-.045)*10.);
     gradient=mix(gradient,rose,streak*(.25+.46*band+.16*west));
     sky=mix(sky,gradient,evening);
     // Warm light across the lower faces, a narrow peach rim, cool shaded tops.
     float thin=1.-smoothstep(.423,.625,density);
     float lightness=clamp(.65*billow+.43*thin+.22*band,0.,1.);
     vec3 violet=mix(vec3(.225,.285,.536),vec3(.526,.428,.645),band);
     vec3 bank=mix(violet,rose,lightness*lightness);
     bank=mix(bank,vec3(1.,.794,.566),west*(.21+.76*thin)*(.34+.66*billow));
     bank+=vec3(.19,.109,.063)*thin*(.4+west);
     bank=mix(bank,gradient,.55*exp(-h*13.));
     clouds=mix(clouds,bank,evening);
     cloud*=1.-evening*(.13+.44*streak);
    }
    sky=mix(sky,clouds,cloud);
    sky+=vec3(.57,.426,.223)*smoothstep(.99965,.99999,toSun)*smoothstep(-.03,.024,sunDir.y);
    // Stars and a textured moon. The light source follows this same vector.
    vec2 st=d.xz/(.39+h)*102.;
    float star=smoothstep(.987,1.,hash(floor(st)))*(1.-smoothstep(.012,.19,length(fract(st)-.5)));
    float md=distance(d,moonDir);
    float disc=1.-smoothstep(.0175,.0195,md);
    float dark=(1.-daylight)*(1.-twilight);
    sky+=dark*star*.87*(1.-cloud)*(1.-disc);
    // The projected sun vector sets the tilt of the terminator, including
    // above the daytime horizon. Below it there is no lunar disc or halo.
    if(moonDir.y>-.0195){
     float fraction=.5-.5*dot(sunDir,moonDir);
     float halo=(.32*exp(-md*18.)+.31*exp(-md*53.))*fraction*dark;
     vec3 lunar=vec3(.65,.801,1.)*halo;
     if(disc>0.){
      vec3 offset=(d-moonDir*dot(d,moonDir))/.0185;
      vec3 normal=offset-moonDir*sqrt(max(0.,1.-dot(offset,offset)));
      float sunlight=smoothstep(-.032,.08,dot(normal,sunDir));
      float marks=field(vec2(dot(d,normalize(cross(moonDir,vec3(0,1,0)))),d.y)*164.);
      lunar+=vec3(.82,.85,.86)*(.53+.56*marks)*disc*(sunlight+.036*dark);
     }
     sky+=lunar*(1.-.84*cloud)*(1.-.67*daylight)*smoothstep(-.0195,.008,moonDir.y)*smoothstep(-.012,.003,d.y);
    }
    if(cover.x>.001){
     // A closed, slowly moving deck that melts into the fog at the horizon.
     vec2 q=d.xz/(h+.16)*.8+drift*vec2(.013,.007);
     float low=field(q*vec2(1.,1.3)+3.7),fine=field(q*3.3+low*1.9+drift*.011);
     float bank=smoothstep(.34,.66,low*.64+fine*.36);
     vec3 deck=haze*mix(1.1,mix(.8,.5,cover.z),bank);
     deck=mix(deck,haze,clamp(exp(-h*7.)+cover.y*cover.y*exp(-h*.9),0.,1.));
     sky=mix(sky,deck,cover.x);
     sky+=cover.w*vec3(.4,.45,.58)*(.35+.65*(1.-bank));
    }
    sky+=(hash(gl_FragCoord.xy)-.5)/255.;
    gl_FragColor=vec4(sky,1.);
   }`
 }))
 dome.frustumCulled=false;dome.renderOrder=990;scene.add(dome)
 const show=(east,alt,south,moon,day,dusk,morning,weather)=>{
  uniforms.sunDir.value.set(east,alt,south).normalize()
  uniforms.moonDir.value.copy(moon)
  uniforms.light.value.set(day,dusk,morning)
  if(weather){
   uniforms.cover.value.set(weather.cloud,weather.mist,weather.storm,uniforms.cover.value.w)
   weather.haze.getRGB(uniforms.haze.value,T.SRGBColorSpace)
  }
 }
 show.weather=(t,flash)=>{uniforms.drift.value=t%100000;uniforms.cover.value.w=flash}
 return show
}

// Change the materials in place. Preserve road markings and the existing colour switch.
export function seasonMaterials(scene,surfaces,hills,complex,carGroup,near,regional=[]){
 const snow={value:0},spring={value:0},fall={value:0},lighting={value:0},natural={value:1},wet={value:0},wetSky={value:new T.Color()},visited=new Set()
 scene.traverse(m=>{
  if(!m.isMesh||!m.material.isMeshLambertMaterial||m.parent===carGroup||visited.has(m.material))return
  const mat=m.material,terrain=surfaces.includes(m),far=m===hills||regional.includes(m),plaza=m.parent===complex.house
  const canopy=mat.userData.crown===true||!!m.geometry.attributes.leafUV
  visited.add(mat)
  const before=mat.onBeforeCompile,prior=mat.customProgramCacheKey()
  mat.customProgramCacheKey=()=>prior+'season'+[terrain,far,plaza,m===near,canopy].join(',')
  mat.onBeforeCompile=(s,r)=>{
   before.call(mat,s,r)
   s.uniforms.natural=natural
   if(terrain||far||plaza||m.isInstancedMesh){
    s.vertexShader='varying vec3 groundPos;\n'+s.vertexShader.replace('#include <project_vertex>',`
     vec4 pWorld=vec4(transformed,1.);
     #ifdef USE_INSTANCING
       pWorld=instanceMatrix*pWorld;
     #endif
     groundPos=(modelMatrix*pWorld).xyz;
     #include <project_vertex>`)
    s.fragmentShader='uniform float natural; varying vec3 groundPos;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
      if(natural>.5){
       vec2 grid=groundPos.xz+groundPos.y*vec2(.73,.41);
       float fade=1.-smoothstep(80.,660.,length(vViewPosition));
       vec3 grain=fract(vec3(floor(grid*4.2).xyx)*vec3(.1031,.103,.0973));
       grain+=dot(grain,grain.yzx+33.33);
       float n=fract((grain.x+grain.y)*grain.z)-.5;
       float leaves=step(diffuseColor.r*1.065,diffuseColor.g)*step(diffuseColor.b*1.15,diffuseColor.g);
       float pattern=sin(grid.x*.53+sin(grid.y*.64))*cos(grid.y*.77+sin(grid.x*.86));
       ${terrain?'outgoingLight*=1.+fade*(.085*n+.045*pattern);':far?'outgoingLight*=vec3(.68,.77,.71);':''}
       outgoingLight*=mix(vec3(1.),vec3(.79,.88,.85)*(1.+fade*(n*.28+pattern*.11)),leaves);
      }
      #include <opaque_fragment>`)
   }
   s.uniforms.snow=snow;s.uniforms.spring=spring;s.uniforms.fall=fall;s.uniforms.lighting=lighting;s.uniforms.wet=wet;s.uniforms.wetSky=wetSky
   if(plaza){
    s.vertexShader='varying vec3 sitePos;\n'+s.vertexShader.replace('#include <project_vertex>',`
     sitePos=(instanceMatrix*vec4(transformed,1.)).xyz;
     #include <project_vertex>`)
   }
   s.fragmentShader='uniform float snow,lighting,spring,fall,wet;uniform vec3 wetSky;\nfloat puddle(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec4 h=fract(sin(vec4(dot(i,vec2(12.7,31.1)),dot(i+vec2(1,0),vec2(12.7,31.1)),dot(i+vec2(0,1),vec2(12.7,31.1)),dot(i+1.,vec2(12.7,31.1))))*4375.85);return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);}\n'+(plaza?'varying vec3 sitePos;\n':'')+s.fragmentShader.replace('#include <opaque_fragment>',`
    if(spring+fall>0.){
     vec3 color=diffuseColor.rgb;
     float green=smoothstep(.01,.12,color.g-max(color.r,color.b));
     float leaf=green*smoothstep(.045,.21,color.g);
     vec3 fresh=vec3(1.25,1.18,.82);
     vec3 autumn=mix(vec3(1.68,.78,.49),vec3(2.36,1.32,.36),smoothstep(.12,.42,color.g));
     outgoingLight*=mix(vec3(1.),fresh,spring*leaf);
     outgoingLight*=mix(vec3(1.),autumn,fall*leaf);
    }
    if(wet>.001){
     // Wet ground is darker and mirrors the sky at a low angle. On paving
     // the water gathers in shallow puddles; grass only gets deeper colour.
     vec3 damp=diffuseColor.rgb;
     float level=smoothstep(.6,.96,inverseTransformDirection(normal,viewMatrix).y);
     float grassy=smoothstep(.0,.07,damp.g-max(damp.r,damp.b));
     outgoingLight*=1.-wet*(.1+.26*level*(1.-.5*grassy));
     float graze=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
     ${terrain?`
     vec2 basin=groundPos.xz;
     float pool=0.;
     float away=length(vViewPosition);
     if(away<170.){
      vec2 shape=basin*vec2(.31,.27)+.35*sin(basin.yx*.9);
      float amount=.66*puddle(shape)+.34*puddle(shape*3.1+7.);
      pool=smoothstep(.69,.74,amount)*(1.-smoothstep(70.,170.,away));
     }
     `:'float pool=0.;'}
     outgoingLight=mix(outgoingLight,wetSky,wet*level*(1.-grassy)*min(.82,.05+.42*graze+pool*(.1+1.3*graze)));
     outgoingLight*=1.-.22*pool*wet*level*(1.-grassy)*(1.-graze);
    }
    if(snow>0.){
     vec3 tone=diffuseColor.rgb;
     float up=inverseTransformDirection(normal,viewMatrix).y;
     float foliage=step(tone.r*1.12,tone.g)*step(tone.b*1.21,tone.g);
     // Keep snow continuous across forests and dark roof texels while
     // preserving river strokes and more rock on steep slopes.
     ${terrain||far?`
     float water=smoothstep(.025,.12,tone.b-tone.r)*smoothstep(.012,.075,tone.g-tone.r);
     float mask=mix(.77,.95,smoothstep(.22,.86,up))*(1.-water*.96);
     ${m===near?`
     // Cleared asphalt and painted pedestrian crossings retain their markings.
     float chroma=max(tone.r,max(tone.g,tone.b))-min(tone.r,min(tone.g,tone.b));
     float asphalt=(1.-smoothstep(.035,.085,chroma))*(1.-smoothstep(.27,.48,tone.r));
     float stripe=smoothstep(.47,.81,tone.r)*smoothstep(.16,.5,tone.g);
     mask*=1.-.89*max(asphalt,stripe);
     `:''}
     vec3 frost=vec3(.82,.89,.96)*(reflectedLight.indirectDiffuse+reflectedLight.directDiffuse)/max(tone,vec3(.00001));
     `:`
     float mask=max(smoothstep(.32,.85,up),foliage*clamp(.42+up,.0,1.));
     ${canopy?`
     // A crown is porous. Keep shaded needles and bare twigs visible.
     float needle=smoothstep(.01,.085,tone.g-tone.r);
     float drift=sin(dot(groundPos.xz,vec2(1.84,.92))+groundPos.y*.64)*.12;
     mask*=clamp(.12+needle*(.54+drift),.07,.74);
     `:''}
     vec3 frost=vec3(.81,.9,1.)*reflectedLight.indirectDiffuse/max(tone,vec3(.03));
     frost+=vec3(.93,.95,1.)*reflectedLight.directDiffuse/max(tone,vec3(.03));
     `}
     ${terrain||far?`
     // In shade the snow still has wind-packed ridges and a granular crust.
     // Fade the smallest details first to avoid shimmer in motion.
     vec2 driftUV=groundPos.xz+groundPos.y*vec2(.19,-.36);
     float wind=sin(dot(driftUV,vec2(.71,.29))+sin(driftUV.y*.63));
     float drift=sin(dot(driftUV,vec2(.46,-.83))+wind)*.5+.5;
     vec3 crystal=fract(vec3(floor(driftUV*8.).xyx)*vec3(.1031,.103,.0973));
     crystal+=dot(crystal,crystal.yzx+33.33);
     float flakes=fract((crystal.x+crystal.y)*crystal.z)-.5;
     float snowRange=length(vViewPosition);
     float crust=(1.-smoothstep(7.,33.,snowRange))*.14*flakes;
     float relief=(1.-smoothstep(38.,185.,snowRange))*(.1*(drift-.5)+.045*wind);
     frost*=1.+(crust+relief)*natural;
     `:''}
     outgoingLight=mix(outgoingLight,frost,snow*clamp(mask,0.,.925));
    }
    ${plaza?`
    vec3 q=sitePos;
    float across=abs(fract((q.x-1.)/6.)-.5);
    float border=abs(fract((q.z-.8)/6.6)-.5);
    float down=exp(-abs(q.y-22.9)*.26);
    float foot=exp(-abs(q.y-4.)*.31);
    float bands=mix(exp(-10.*border),exp(-9.*across),step(.88,abs(inverseTransformDirection(normal,viewMatrix).z)));
    outgoingLight+=lighting*(1.-smoothstep(.35,.8,abs(inverseTransformDirection(normal,viewMatrix).y)))*diffuseColor.rgb*(vec3(.98,.52,.19)*(foot+down)*(.16+.96*bands)+vec3(.045,.13,.39)*exp(-abs(q.y-13.)*.14));
    `:''}
    #include <opaque_fragment>`)
  }
 })
 return (winter,light,real,bloom=0,autumn=0,damp=0,haze)=>{
  wet.value=damp;if(haze)wetSky.value.copy(haze)
  natural.value=+real;snow.value=+winter;lighting.value=light
  spring.value=bloom;fall.value=autumn
 }
}

// Diffraction around distant lamps is kept in screen space, even at city scale.
export function lightPins(scene,sites,height){
 const vertices=[],colors=[]
 for(let i=0;i<sites.length;i++){
  const [x,z]=sites[i]
  vertices.push(x,height(x,z)+6.65,z)
  colors.push(...(i%8===0?[.32,.81,1]:i%3?[1,.545,.14]:[.86,.933,1]))
 }
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 const lum={value:0},reach={value:1e6}
 const obj=new T.Points(geometry,new T.ShaderMaterial({
  transparent:true,blending:T.AdditiveBlending,depthWrite:false,vertexColors:true,uniforms:{lum,reach},
  vertexShader:`
   varying vec3 tint;uniform float reach;
   void main(){
    vec4 pos=modelViewMatrix*vec4(position,1.);
    tint=color*(1.-smoothstep(2900.,7900.,-pos.z))*(1.-smoothstep(reach*.3,reach,-pos.z));
    gl_PointSize=clamp(7.3+3050./max(1.,-pos.z),5.,45.);
    gl_Position=projectionMatrix*pos;
   }`,
  fragmentShader:`
   varying vec3 tint;uniform float lum;
   void main(){
    float r=length(gl_PointCoord-.5);
    float intensity=.75*exp(-7.3*r)+1.-smoothstep(.015,.145,r);
    gl_FragColor=vec4(tint,lum*intensity);
   }`
 }))
 obj.onBeforeRender=()=>{if(scene.fog)reach.value=scene.fog.far}
 obj.renderOrder=120;scene.add(obj)
 return strength=>{obj.visible=strength>0;lum.value=strength}
}

