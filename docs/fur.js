// Fine hair for the small animals. Strands are drawn in the coordinates of
// each joint, so they follow the moving limbs and need no extra triangles.
export function fur(material,{length=1,contrast=.3,relief=.0022}={}){
 material.roughness=.92
 material.onBeforeCompile=shader=>{
  shader.uniforms.hair={value:[length,contrast,relief]}
  shader.vertexShader='varying vec3 vHair;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvHair=position;')
  shader.fragmentShader=`varying vec3 vHair;
uniform vec3 hair;
float hairHash(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float hairNoise(vec3 x){
 vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
 return mix(mix(mix(hairHash(i),hairHash(i+vec3(1,0,0)),f.x),mix(hairHash(i+vec3(0,1,0)),hairHash(i+vec3(1,1,0)),f.x),f.y),
  mix(mix(hairHash(i+vec3(0,0,1)),hairHash(i+vec3(1,0,1)),f.x),mix(hairHash(i+vec3(0,1,1)),hairHash(i+vec3(1,1,1)),f.x),f.y),f.z);
}
`+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
vec3 strand=vHair*vec3(170.,120.,34.)/hair.x;
strand.xy+=1.7*sin(vHair.zz*vec2(31.,23.)/hair.x);
// Blend the strands into a flat tone once they shrink below a pixel.
float hairFade=1.-smoothstep(.45,1.5,max(max(fwidth(strand.x),fwidth(strand.y)),fwidth(strand.z)));
float hairs=mix(.5,hairNoise(strand)*.62+hairNoise(strand*2.3+7.)*.38,hairFade);
diffuseColor.rgb*=1.+hair.y*2.*(hairs-.5)+.16*(hairNoise(vHair*vec3(13.,13.,9.)/hair.x)-.5);`)
   .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
{
 float h=hairs*hair.z*hairFade;
 vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition);
 vec3 r1=cross(py,normal),r2=cross(normal,px);
 float det=dot(px,r1);
 vec3 slope=sign(det)*(dFdx(h)*r1+dFdy(h)*r2);
 normal=normalize(abs(det)*normal-slope);
}`)
 }
 material.customProgramCacheKey=()=>'fur'
}
