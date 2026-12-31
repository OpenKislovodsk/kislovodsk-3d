// Road signs of GOST R 52290 drawn into one shared atlas. A sign is a thin
// plate: the front shows its cell, the back is bare metal. All plates of a
// neighbourhood share a single draw call, and the cell number travels in the
// instance colour, so no extra attribute or material is needed.
import * as T from './three.module.min.js'
import {dropCanvas} from './memory-diet.js?v=2125'

const {PI,sqrt,cos,sin}=Math
export const signKinds=['crossing','crossingBright','hump','humpBright','humpInfo','children','childrenBright','yield',
 'priority','stop','noEntry','noStopping','noParking','parking','bus','roundabout',
 'limit20','limit30','limit40','limit50','limit60','bend','deadEnd','noTraffic',
 'residential','straight','right','signals']
const grid=8,index=new Map(signKinds.map((name,i)=>[name,i]))
const red='#c8202b',blue='#1b56a5',white='#fbfaf5',ink='#17191b',yellow='#f6b714',bright='#d3e62f'

const cells=new Map()
function cell(kind){
 if(!cells.has(kind)){
  const i=index.get(kind)
  if(i===undefined)throw new Error('Unknown road sign '+kind)
  cells.set(kind,new T.Color((i%grid)/255,Math.floor(i/grid)/255,0))
 }
 return cells.get(kind)
}
// `p` is a studio frame whose +w axis points at the approaching driver.
export function roadSign(p,kind,y,z=.05,size=.76,u=0){
 p.part('roadSign',u,y,z,size,size,size,cell(kind))
}

// Draw in a unit square, x to the right and y down.
function triangle(c,scale=1,down=false){
 const h=.86*scale,w=h/sqrt(3)*1.0,y=down?-1:1
 c.beginPath()
 c.moveTo(0,-y*h*.56);c.lineTo(w*.98,y*h*.44);c.lineTo(-w*.98,y*h*.44);c.closePath()
}
function warning(c,down=false){
 c.lineJoin='round'
 triangle(c,.92,down);c.fillStyle=c.strokeStyle=red;c.lineWidth=.07;c.fill();c.stroke()
 c.save();c.translate(0,down?-.022:.022);triangle(c,.66,down);c.fillStyle=white;c.fill();c.restore()
}
function disc(c,fill,rim=red){
 c.beginPath();c.arc(0,0,.485,0,2*PI);c.fillStyle=white;c.fill()
 c.beginPath();c.arc(0,0,.47,0,2*PI);c.fillStyle=rim;c.fill()
 c.beginPath();c.arc(0,0,.375,0,2*PI);c.fillStyle=fill;c.fill()
}
function rounded(c,w,h,r,fill){c.beginPath();c.roundRect(-w/2,-h/2,w,h,r);c.fillStyle=fill;c.fill()}
function board(c,fill=blue,w=.94,h=.94){rounded(c,w,h,.06,white);rounded(c,w-.05,h-.05,.045,fill)}
function limbs(c,lines,width){
 c.strokeStyle=ink;c.lineCap=c.lineJoin='round';c.lineWidth=width
 for(const line of lines){c.beginPath();for(const p of line)c.lineTo(...p);c.stroke()}
}
function walker(c,x,y,k,mirror=1){
 c.save();c.translate(x,y);c.scale(k*mirror,k)
 c.fillStyle=ink;c.beginPath();c.arc(.03,-.4,.085,0,2*PI);c.fill()
 limbs(c,[[[.01,-.24],[-.03,.02]]],.15)
 limbs(c,[[[-.03,.04],[.13,.2],[.17,.42]],[[-.03,.04],[-.1,.24],[-.24,.4]],
  [[.02,-.26],[.17,-.12],[.25,-.02]],[[-.01,-.26],[-.15,-.14],[-.17,.02]]],.075)
 c.restore()
}
function bump(c,y,k){
 c.fillStyle=ink;c.beginPath();c.moveTo(-.3*k,y)
 c.bezierCurveTo(-.17*k,y,-.15*k,y-.2*k,0,y-.2*k)
 c.bezierCurveTo(.15*k,y-.2*k,.17*k,y,.3*k,y);c.closePath();c.fill()
}
function zebra(c){
 c.fillStyle=white;c.beginPath();c.moveTo(0,-.4);c.lineTo(.4,.33);c.lineTo(-.4,.33);c.closePath();c.fill()
 c.fillStyle=ink
 for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(i*.085-.02,.2);c.lineTo(i*.085+.02,.2);c.lineTo(i*.135+.036,.31);c.lineTo(i*.135-.036,.31);c.fill()}
 walker(c,.01,-.02,.46)
}
function lettering(c,text,size,color,y=0){
 c.fillStyle=color;c.textAlign='center';c.textBaseline='middle'
 c.font='700 '+size+'px Arial';c.fillText(text,0,y+size*.045)
}
function arrow(c,points,color=white,width=.12){
 c.strokeStyle=color;c.lineWidth=width;c.lineCap='butt';c.lineJoin='round'
 c.beginPath();for(const p of points)c.lineTo(...p);c.stroke()
 const [a,b]=points.slice(-2),angle=Math.atan2(b[1]-a[1],b[0]-a[0])
 c.save();c.translate(...b);c.rotate(angle);c.fillStyle=color
 c.beginPath();c.moveTo(.15,0);c.lineTo(-.03,-.15);c.lineTo(-.03,.15);c.fill();c.restore()
}
const inner=(c,k,draw)=>{rounded(c,1,1,.03,bright);c.save();c.scale(k,k);draw(c);c.restore()}
const drawings={
 crossing(c){board(c);zebra(c)},
 crossingBright(c){inner(c,.8,drawings.crossing)},
 hump(c){warning(c);bump(c,.24,.78)},
 humpBright(c){inner(c,.86,drawings.hump)},
 humpInfo(c){board(c);c.fillStyle=white;c.beginPath();c.moveTo(0,-.4);c.lineTo(.4,.33);c.lineTo(-.4,.33);c.fill();bump(c,.25,.8)},
 children(c){warning(c);walker(c,-.1,.1,.37);walker(c,.12,.12,.31)},
 childrenBright(c){inner(c,.86,drawings.children)},
 yield(c){warning(c,true)},
 priority(c){
  c.save();c.rotate(PI/4);rounded(c,.68,.68,.06,ink);rounded(c,.665,.665,.055,white);rounded(c,.49,.49,.03,yellow);c.restore()
 },
 stop(c){
  for(const [r,color] of [[.5,white],[.47,red]]){c.beginPath();for(let i=0;i<8;i++)c.lineTo(r*1.04*cos((i+.5)*PI/4),r*1.04*sin((i+.5)*PI/4));c.fillStyle=color;c.fill()}
  lettering(c,'STOP',.31,white)
 },
 noEntry(c){disc(c,red);c.fillStyle=white;c.fillRect(-.33,-.085,.66,.17)},
 noStopping(c){disc(c,blue);c.strokeStyle=red;c.lineWidth=.085;c.beginPath();for(const s of [-1,1]){c.moveTo(-.28,-.28*s);c.lineTo(.28,.28*s)}c.stroke()},
 noParking(c){disc(c,blue);c.strokeStyle=red;c.lineWidth=.085;c.beginPath();c.moveTo(-.28,-.28);c.lineTo(.28,.28);c.stroke()},
 parking(c){board(c);lettering(c,'P',.78,white)},
 bus(c){
  board(c,blue,.7,.98);rounded(c,.52,.52,.02,white)
  rounded(c,.42,.24,.045,ink)
  c.fillStyle=white;for(let i=-2;i<=2;i++)c.fillRect(i*.076-.029,-.085,.058,.085)
  c.fillStyle=ink;for(const s of [-1,1]){c.beginPath();c.arc(s*.12,.125,.05,0,2*PI);c.fill()}
 },
 roundabout(c){disc(c,blue,white);for(let i=0;i<3;i++){c.save();c.rotate(i*2*PI/3);c.strokeStyle=white;c.lineWidth=.075;c.beginPath();c.arc(0,0,.21,-.5,1);c.stroke();c.fillStyle=white;c.translate(.21*cos(-.5),.21*sin(-.5));c.rotate(-.55);c.beginPath();c.moveTo(-.1,.01);c.lineTo(.1,.01);c.lineTo(0,-.14);c.fill();c.restore()}},
 bend(c){warning(c);arrow(c,[[-.09,.3],[-.09,.12],[.04,.0],[.04,-.1]],ink,.07)},
 deadEnd(c){board(c);c.fillStyle=white;c.fillRect(-.065,-.16,.13,.52);c.fillStyle=red;c.fillRect(-.24,-.3,.48,.15)},
 noTraffic(c){disc(c,white)},
 residential(c){board(c);c.fillStyle=white;c.beginPath();c.moveTo(0,-.1);c.lineTo(.2,-.32);c.lineTo(.4,-.1);c.lineTo(.4,.3);c.lineTo(0,.3);c.fill();c.fillStyle=blue;c.fillRect(.14,.02,.12,.12);rounded(c,0,0,0,white);c.save();c.translate(-.2,.02);c.fillStyle=white;c.beginPath();c.arc(0,-.2,.065,0,2*PI);c.fill();c.fillRect(-.07,-.1,.14,.4);c.restore()},
 straight(c){disc(c,blue,white);arrow(c,[[0,.27],[0,-.12]])},
 right(c){disc(c,blue,white);arrow(c,[[-.13,.27],[-.13,-.02],[.09,-.02]],white,.11)},
 signals(c){warning(c);rounded(c,0,0,0,ink);for(const [y,col] of [[-.1,red],[.05,yellow],[.2,'#25924a']]){c.beginPath();c.arc(0,y,.066,0,2*PI);c.fillStyle=col;c.fill()}}
}
for(const n of [20,30,40,50,60])drawings['limit'+n]=c=>{disc(c,white);lettering(c,''+n,.46,ink)}

// Draw one sign centred in a square. Also used by the tests.
export function drawSign(c,kind,size){
 c.save();c.scale(size,size);drawings[kind](c);c.restore()
}
export function signAtlas(size=1024){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=size
 const c=canvas.getContext('2d'),step=size/grid
 for(const [i,kind] of signKinds.entries()){
  c.save();c.translate((i%grid+.5)*step,(Math.floor(i/grid)+.5)*step)
  c.beginPath();c.rect(-step/2,-step/2,step,step);c.clip()
  drawSign(c,kind,step*.94);c.restore()
 }
 return canvas
}

export function signPlate(){
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute([
  -.5,-.5,.012, .5,-.5,.012, .5,.5,.012, -.5,.5,.012,
  -.5,-.5,-.012, .5,-.5,-.012, .5,.5,-.012, -.5,.5,-.012],3))
 g.setAttribute('normal',new T.Float32BufferAttribute([0,0,1,0,0,1,0,0,1,0,0,1,0,0,-1,0,0,-1,0,0,-1,0,0,-1],3))
 g.setAttribute('uv',new T.Float32BufferAttribute([0,1,1,1,1,0,0,0, 0,1,1,1,1,0,0,0],2))
 g.setIndex([0,1,2,0,2,3,5,4,7,5,7,6])
 return g
}
export function signMaterial(compact=false){
 const map=new T.CanvasTexture(signAtlas())
 map.flipY=false;map.colorSpace=T.SRGBColorSpace;map.anisotropy=compact?4:8
 if(!compact)dropCanvas(map)
 const material=new T.MeshLambertMaterial({map,alphaTest:.45})
 material.onBeforeCompile=shader=>{
  shader.vertexShader='varying float signFront;\n'+shader.vertexShader
   .replace('#include <uv_vertex>','#include <uv_vertex>\nsignFront=step(0.,normal.z);')
   .replace('#include <color_vertex>',`#include <color_vertex>
    vMapUv=(floor(instanceColor.rg*255.+.5)+uv*.94+.03)/${grid}.;
    vColor.rgb=vec3(1.);`)
  shader.fragmentShader='varying float signFront;\n'+shader.fragmentShader
   .replace('#include <map_fragment>',`#include <map_fragment>
    diffuseColor.rgb=mix(vec3(.27,.285,.29),diffuseColor.rgb,signFront);`)
   // The film returns some light to the driver after dark.
   .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
    totalEmissiveRadiance+=diffuseColor.rgb*.13*signFront;`)
 }
 return material
}

// Every marked crossing carries 5.19 on both approaches. Leave the ones that
// were already placed by hand from panoramas.
export function crossingSigns(art,sites,height,existing,blocked=()=>false){
 let count=0
 art.level('land',420)
 for(const [x,z,w,a] of sites){
  for(const side of [-1,1]){
   const along=-2.75*side,across=(w/2+.85)*side
   const u=x+cos(a)*along-sin(a)*across,v=z+sin(a)*along+cos(a)*across
   if(existing.some(([p,q])=>(p-u)**2+(q-v)**2<11**2)||blocked(u,v))continue
   const p=art.place(u,height(u,v),v,a+side*PI/2)
   p.cyl(0,1.5,0,.062,3.1,'#8e9496')
   roadSign(p,'crossing',2.65,.05,.72)
   count++
  }
 }
 art.level('land')
 return count
}
