import {reliefNoise} from './relief-noise.js?v=206'

// Shared by the city shells and the instanced architectural details.
const daylight={value:1},snow={value:0}

export function cityDaylight(value,coverage){
 daylight.value=value
 snow.value=coverage
}

export function architectureMaterial(material){
 material.onBeforeCompile=shader=>{
  shader.uniforms.cityDaylight=daylight
  shader.uniforms.citySnow=snow
  shader.uniforms.cityGrain={value:reliefNoise()}
  shader.vertexShader='varying vec3 cityPosition;\n'+shader.vertexShader.replace('#include <project_vertex>',`
   #include <project_vertex>
   vec4 cityPoint=vec4(transformed,1.);
   #ifdef USE_INSTANCING
    cityPoint=instanceMatrix*cityPoint;
   #endif
   cityPosition=(modelMatrix*cityPoint).xyz;
  `)
  // A foundation uses metre coordinates instead of an atlas cell. Leave
  // the window texture and its night lights out of these triangles.
  shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
   #include <map_fragment>
   #if defined(USE_MAP) && !defined(USE_INSTANCING)
    if(vMapUv.x<0.)diffuseColor.rgb=vec3(.63,.65,.66);
   #endif
  `).replace('#include <emissivemap_fragment>',`
   #include <emissivemap_fragment>
   #if defined(USE_MAP) && !defined(USE_INSTANCING)
    if(vMapUv.x<0.)totalEmissiveRadiance=vec3(0.);
   #endif
  `)
  shader.fragmentShader=`varying vec3 cityPosition;
   uniform float cityDaylight,citySnow;
   uniform sampler2D cityGrain;
   `+shader.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 cityView=normalize(vViewPosition);
    vec3 cityNormal=normal*mat3(viewMatrix);
    float proximity=1.-smoothstep(65.,410.,length(vViewPosition));
    // Project onto the dominant face to keep plaster grain off the edges.
    vec2 surfaceUV=abs(cityNormal.y)>.6?cityPosition.xz:
     vec2(abs(cityNormal.z)>abs(cityNormal.x)?cityPosition.x:cityPosition.z,cityPosition.y);
    float grain=texture2D(cityGrain,surfaceUV*.26).r-.5;
    float weather=texture2D(cityGrain,surfaceUV*.046).r-.5;
    float glazing=smoothstep(.012,.095,diffuseColor.b-diffuseColor.r)
     *(1.-smoothstep(.18,.36,diffuseColor.g))*(1.-smoothstep(.32,.7,abs(cityNormal.y)));
    outgoingLight*=1.+(1.-glazing)*(.16*weather+.28*grain*proximity);
    float fine=1.-smoothstep(12.,74.,length(vViewPosition));
    if(fine>.01&&glazing<.9){
     vec2 grainUV=surfaceUV*1.8;
     float aggregate=texture2D(cityGrain,grainUV).r;
     float pores=texture2D(cityGrain,grainUV*3.4).r;
     outgoingLight*=1.+fine*(1.-glazing)*(.19*(aggregate-.5)+.22*(pores-.5));
    }
    #ifndef USE_INSTANCING
     // Raised seams on the pitched surfaces follow the fall of each roof.
     #ifdef USE_MAP
      // Dirt collects below sills and in the seams between the window and plaster.
      vec2 pane=fract(vMapUv*8.);
      // Stagger the vertical joints and keep every course level on slopes.
      if(vMapUv.x<0.){
       vec2 block=-vMapUv/vec2(.86,.4);
       block.x+=.5*mod(floor(block.y),2.);
       vec2 joint=abs(fract(block+.5)-.5);
       vec2 aa=max(fwidth(block),vec2(.001));
       vec2 mortar=1.-smoothstep(vec2(.008,.018),vec2(.008,.018)+aa,joint);
       float fade=1.-smoothstep(.05,.32,max(aa.x,aa.y));
       float tint=texture2D(cityGrain,floor(block)*.13).r-.5;
       float seam=max(mortar.x,mortar.y);
       outgoingLight*=1.+fade*(.22*tint-.38*seam);
       outgoingLight*=1.-.23*(1.-smoothstep(.0,.14,-vMapUv.y));
      }
      float sill=1.-smoothstep(.09,.24,abs(pane.x-.5));
      float streak=(1.-smoothstep(.02,.18,pane.y))*sill;
      float recessed=1.-smoothstep(.025,.085,abs(pane.y-.835));
      float trim=smoothstep(.18,.26,pane.x)*(1.-smoothstep(.74,.82,pane.x));
      float wall=1.-smoothstep(.18,.52,abs(cityNormal.y));
      if(vMapUv.x>=0.)outgoingLight*=1.-wall*proximity*(.14*streak*(.7+weather)+.15*recessed*trim);
     #endif
     float pitch=length(cityNormal.xz);
     if(cityNormal.y>.45&&pitch>.06){
      vec2 tangent=vec2(-cityNormal.z,cityNormal.x)/pitch;
      float seam=dot(cityPosition.xz,tangent)/.62;
      float ridge=1.-smoothstep(.02,.1,abs(fract(seam)-.5));
      float detail=1.-smoothstep(.08,.38,fwidth(seam));
      float valley=1.-smoothstep(.025,.13,abs(fract(seam+.095)-.5));
      float panel=texture2D(cityGrain,vec2(floor(seam)*.13,0.)).r-.5;
      float seamLight=dot(tangent,vec2(.67,.74));
      outgoingLight*=1.+detail*(.17*ridge-.105*valley)*(.76+.24*seamLight)+panel*.1*proximity;
      outgoingLight*=1.+proximity*(.13*grain+.1*weather);
     }
     float drift=smoothstep(.46,.92,cityNormal.y)*citySnow;
     outgoingLight=mix(outgoingLight,outgoingLight*.36+vec3(.68,.74,.82)*(.15+.85*cityDaylight),drift);
    #else
     float capSnow=smoothstep(.54,.92,cityNormal.y)*citySnow;
     outgoingLight=mix(outgoingLight,outgoingLight*.36+vec3(.68,.74,.82)*(.15+.85*cityDaylight),capSnow);
    #endif
    // Glass catches a slightly different part of the sky in each pane.
    // Retain the window's transmitted light and a dark interior at night.
    vec3 reflected=reflect(-cityView,normal)*mat3(viewMatrix);
    float sky=smoothstep(-.29,.4,reflected.y);
    float grazing=pow(1.-clamp(dot(normal,cityView),0.,1.),3.);
    if(glazing>.01){
     vec3 glassTint=mix(vec3(.038,.053,.048),vec3(.32,.49,.68),sky);
     float reflectedClouds=texture2D(cityGrain,reflected.xz*.56+reflected.y*.74).r;
     float reflectance=.11+.54*grazing;
     #if defined(USE_MAP) && !defined(USE_INSTANCING)
      vec2 cell=floor(vMapUv*8.);
      float phase=fract(dot(cell,vec2(.372,.183)));
      reflectance*=.76+.34*phase;
      float recessShade=smoothstep(.035,.21,min(abs(pane.x-.235),abs(pane.x-.765)));
      outgoingLight*=1.-.24*(1.-recessShade)*glazing*proximity;
     #endif
     glassTint+=vec3(.29,.28,.24)*smoothstep(.48,.72,reflectedClouds)*sky;
     outgoingLight+=glassTint*glazing*cityDaylight*reflectance*(.56+.44*proximity);
    }
    #include <opaque_fragment>
   `)
 }
 return material
}
