import * as T from './three.module.min.js'
import {terrainSurface} from './clearance.js?v=2125'

const {PI,atan2,cos,sin,hypot,max,min,round}=Math
const white='#f9f7ed',cream='#f4e6ce',gold='#b28c4e',iron='#393739'
const blue='#54798f',glass='#39566a',clay='#905c51',stone='#ad6854'
const fountain=[171,-718,4.7],pavilions=[[151,-714,4.3],[198,-706,4.3]]
const buildings=new Map([
 [1835,[20.3,6,'f4e5cc','c1b6a6',180,-761]],
 [2802,[16.8,5,'976053','b3ada1',370,-617]],
 [2804,[16.8,5,'986052','b6afa1',480,-590]],
 [2807,[27.6,8,'c69a8d','b7b2a7',420,-590]],
 [15216,[8.7,2,'d5ad68','726456',392,-563]],
 [15217,[9.4,2,'e7dac0','925448',462,-564]],
 [15218,[8.8,2,'f0dcbb','863f32',529,-561]]
])

export function prepareElectronicsNarzan(city,atlas){
 for(const [id,[height,floors,wall,roof,x,z]] of buildings){
  const b=city.b[id]
  b[1]=height;b[2]=floors;b[3]='model'
  Object.assign(atlas.facades.get(id),{wall,roof,campus:{datum:{x,z}}})
 }

}

// Keep the forecourt level at the pool, easing back into the hillside.
export function electronicsNarzanGrade(x,z,original){
 const edge=max(0,151-x,x-196,-725-z,z+707)
 const t=max(0,1-edge/16)
 return original+(-41.6-original)*t*t*(3-2*t)
}
export function electronicsNarzanBlocked(x,z){
 return [fountain,...pavilions].some(([u,v,r])=>hypot(x-u,z-v)<r+.08)
}
export function electronicsNarzanClear(x,z){
 return (x>140&&x<220&&z>-831&&z<-695)||(x>345&&x<540&&z>-653+(x-365)*.2&&z<-555)
   ||hypot(x-558,z+555)<9
}

function edges(art,base,poly,visit){
 for(let i=0;i<poly.length-2;i+=2){
  const [x,z,u,v]=poly.slice(i,i+4),length=hypot(u-x,v-z)
  if(length<2.3)continue
  visit(art.place((x+u)/2,base,(z+v)/2,atan2(z-v,x-u)),length,i/2)
 }
}

function glazing(f,x,y,z,w,h,n,rows,frame=white,tint=blue){
 f.box(x,y,z,w,h,.11,tint,0,0,1)
 for(let i=0;i<=n;i++)f.box(x+w*(i/n-.5),y,z+.06,.055,h+.08,.055,frame)
 for(let j=0;j<=rows;j++)f.box(x,y+h*(j/rows-.5),z+.06,w,.055,.055,frame)
}

function balcony(f,x,y,w,d=1.3){
 f.box(x,y,d/2,w,.24,d,white)
 f.box(x,y+.4,d,w,.63,.16,white)
 f.box(x,y+.98,d,w,.08,.09,white)
 const n=max(2,round(w/1.8))
 for(let i=0;i<=n;i++)f.box(x+w*(i/n-.5),y+.6,d,.12,.8,.2,white)
 for(const s of [-1,1])f.box(x+s*w/2,y+.48,d/2,.14,.8,d,white)
}

function clock(f,y){
 f.box(0,y,.18,3.1,3.1,.36,white)
 const face=f.frame(0,y,.38)
 for(let i=0;i<12;i++){
  const a=i*PI/6
  face.box(sin(a)*1.21,cos(a)*1.21,0,.076,.23,.035,iron,0,-a)
 }
 face.rod(0,0,.04,-.63,.52,.04,.09,iron)
 face.rod(0,0,.05,.88,.72,.05,.07,iron)
 for(const s of [-1,1])for(const x of [2.6,4.4]){
  for(let i=0;i<5;i++){
   const a=i*PI*.4
   face.box(x*s+.24*sin(a),.24*cos(a),0,.24,.61,.1,gold,0,-a)
  }
 }
}

function narzanEntrance(f,height){
 const landing=1.03,depth=28
 f.box(0,landing-3.2,depth/2,21,6.4,depth,stone)
 f.box(0,landing+.02,depth/2,20.8,.04,depth,cream)
 glazing(f,0,2.54,.1,9,3,8,2,gold,glass)
 glazing(f,0,10.14,.1,8.66,10.1,7,6,gold,glass)
 for(const s of [-1,1]){
  glazing(f,s*6.86,13.6,.08,3.1,2.5,3,2,gold,blue)
  f.box(s*7.25,17.74,.65,6.25,4.8,1.35,cream)
  f.box(s*7.25,20.2,.71,6.25,.24,1.54,white)
 }
 const [x,,z]=f.world(0,0,depth+4)
 const rise=landing+f.world(0,0,0)[1]-terrainSurface(height,x,z)
 const count=max(8,round(rise/.155))
 for(let i=0;i<count;i++){
  const y=landing-rise*(i+1)/count+.06
  f.box(0,y-1.4,depth+4*(i+.5)/count,10,2.8,4/count+.02,stone)
  f.box(0,y+.02,depth+4*(i+.5)/count,3.3,.05,4/count+.02,iron)
 }
 for(const s of [-1,1]){
  f.box(s*7.6,landing-1.4,depth+1.7,5.2,2.8,3.4,stone)
  f.box(s*7.6,landing+.28,depth+1.7,5.2,.56,3.4,clay)
  f.cyl(s*4.86,landing+1.9,depth+3.9,.28,4,gold)
  f.box(s*7.6,4.5,depth,5.5,1.4,.42,cream)
  f.sign(s*7.6,4.5,depth+.23,5.24,1.1,s<0?'ЦЕЛЕБНЫЙ НАРЗАН':'TSELEBNY NARZAN','#976324',cream)
 }
 // Faceted barrel vault. The glazing is set back from the bronze ribs.
 const r=4.86,n=14,d=depth+4
 for(let i=0;i<n;i++){
  const a=PI*(i+.5)/n,u=r*cos(a),y=4.86+r*sin(a)
  f.box(r*cos(a-PI/(2*n)),4.86+r*sin(a-PI/(2*n)),d/2,.14,.15,d,gold,0,a+PI/2)
  for(let j=0;j<=10;j++)f.box(u,y,d*j/10,r*PI/n+.1,.16,.13,gold,0,a+PI/2)
 }
 peacock(f,d)
 const heart=f.frame(-7,landing+.12,depth+2)
 for(const side of [-1,1]){
  heart.part('orb',side*.48,1.79,0,1.2,1.17,.37,'#c72832')
  heart.box(side*.32,1.22,0,.89,1.21,.3,'#c72832',0,-side*.7)
 }
 heart.box(0,.34,0,.16,.84,.16,iron)
 clock(f,16.8)
}

// The open fan before the porch: horseshoe ribs shrink towards the doors.
const fan={span:1.32*PI,n:18,rings:9}
const fanPoint=(depth,i,k)=>{
 const a=PI/2-fan.span/2+i*fan.span/fan.n,r=6.3-k*.17
 return [r*cos(a),6.7+r*sin(a)-k*.06,depth+1.1-k*1.15]
}
// Стёкла между рёбрами веера и свода. Отдельная прозрачная сетка, рёбра остаются в общей отрисовке.
export function canopyGlass(f,depth){
 const points=[]
 const pane=(a,b,c,d)=>{for(const p of [a,b,c,a,c,d])points.push(...f.world(...p))}
 for(let k=0;k<fan.rings-1;k++)for(let i=0;i<fan.n;i++)
  pane(fanPoint(depth,i,k),fanPoint(depth,i+1,k),fanPoint(depth,i+1,k+1),fanPoint(depth,i,k+1))
 // Свод продолжает веер до витража над дверями.
 const end=depth+1.1-(fan.rings-1)*1.15,n=14,r=4.92
 const arc=(i,z)=>[r*cos(PI*i/n),4.86+r*sin(PI*i/n),z]
 for(let j=0;j<8;j++)for(let i=0;i<n;i++){
  const a=.3+(end-.3)*j/8,b=.3+(end-.3)*(j+1)/8
  pane(arc(i,a),arc(i+1,a),arc(i+1,b),arc(i,b))
 }
 return new Float32Array(points)
}
let canopy=null
function peacock(f,depth){
 const {n,rings}=fan,at=(i,k)=>fanPoint(depth,i,k)
 canopy=[f,depth]
 for(let k=0;k<rings;k++)for(let i=0;i<n;i++){
  f.rod(...at(i,k),...at(i+1,k),k?.13:.32,k?gold:'#cdbb8c')
  if(k<rings-1)f.rod(...at(i,k),...at(i,k+1),.11,'#c8b27a')
 }
 for(let k=0;k<rings-1;k++)f.rod(...at(n,k),...at(n,k+1),.11,'#c8b27a')
 for(const s of [-1,1]){
  f.rod(s*4.9,-.9,depth+1.1,s*4.9,3.1,depth+1.1,.34,'#cdbb8c')
  f.rod(s*5.2,2.9,depth+1.1,-s*5.2,5.6,depth-6,.1,gold)
 }
 f.rod(-5.3,3.2,depth+1.1,5.3,3.2,depth+1.1,.2,'#cdbb8c')
 f.cyl(0,4.9,depth-3,.5,.5,'#fff3cf')
}
// Blue glazed attic with a raking roof line; the peak stands at the front.
function prow(f,l,y,peak){
 const n=round(l/1.7),w=l/n
 for(let i=0;i<n;i++){
  const t=(i+.5)/n,k=peak>0?t:1-t,h=.5+k*3.3,x=(t-.5)*l
  f.box(x,y+h/2,-.5,w+.01,h,1,i%2?'#4f7f98':'#5f90a8',0,0,1)
  f.box(x-w/2,y+h/2,.03,.07,h,.09,'#8a7d55')
  for(let j=1;j<h/1.1;j++)f.box(x,y+j*1.1,.03,w,.06,.08,'#8a7d55')
  f.part('box',x,y+h+.05,-.5,w*1.05,.1,1.3,'#3b4348',0,(peak>0?1:-1)*atan2(3.3,l))
 }
}

function narzan(art,b,base,height){
 edges(art,base,b[5],(f,l,i)=>{
  f.box(0,-.8,.06,l,7.2,.12,clay)
  f.box(0,20.18,.08,l,.35,.26,white)
  if(i===21){
   narzanEntrance(f,height)
   return
  }
  const wing=i===20||i===22
  if(wing){
   glazing(f,0,18.6,.09,l,2.8,round(l/1.6),2,gold)
   // The end closer to the fountain carries the peak.
   const [,,za]=f.world(-l/2,0,0),[,,zb]=f.world(l/2,0,0)
   prow(f,l,20.3,zb>za?1:-1)
   for(let i=0;i<round(l/1.4);i++)f.part('box',(i+.5)*1.4-l/2,16.2,1.5,.1,.12,2.6,white,0,0,0,.5)
   f.box(0,17.08,.23,l,.26,.5,white)
  }
  if(i===19||i===23){
   // Penthouse glazing returns across half of the end wall.
   const inner=i===19?-1:1,span=l*.55
   f.box(inner*(l-span)/2,22.1,-.6,span,3.6,1,'#5788a0',0,0,1)
   for(let k=0;k<=6;k++)f.box(inner*(l-span)/2+(k/6-.5)*span,22.1,-.05,.08,3.6,.1,'#8a7d55')
   f.box(inner*(l-span)/2,24,-.6,span+.5,.14,1.7,'#3b4348')
   f.box(0,1.9,.3,l,2.3,.5,'#c9a67c')
  }
  const n=max(1,round(l/3.8)),w=l/n
  for(let j=0;j<n;j++){
   const x=(j+.5)*w-l/2
   if((i===19||i===23)&&j!==1&&j!==n-2)continue
   for(let k=0;k<(wing?4:5);k++){
    const y=4.7+k*3.18
    glazing(f,x,y,.08,min(w-.5,wing?2.45:1.62),wing?2.23:1.56,2,1)
    if(wing||((i===19||i===23)&&j===1&&k<4)){
     balcony(f,x,y-1.2,w-.18)
     f.box(x,y+1.32,.76,w-.18,.09,1.5,white)
    }
   }
  }
 })
}

function electronicsEntry(f,height,north){
 const [x,y,z]=f.world(0,0,5.8)
 const low=terrainSurface(height,x,z),rise=north?.98:1.18
 const landing=low-y+rise
 const length=north?4.25:3.1
 const width=north?14.5:6.7
 const count=north?7:8
 f.box(0,landing-1.5,1,width,3,2,clay)
 for(let j=0;j<count;j++){
  const top=landing-rise*(j+1)/count
  f.box(0,top-.72,2+(j+.5)*length/count,width,1.44,length/count+.01,'#d5cbc3')
 }
 for(const s of [-1,1]){
  const u=s*(width/2+.22)
  f.box(u,landing-.4,2.9,.45,2.2,5.8,clay)
  f.rod(u,landing+.81,1.7,u,landing-rise+.81,2+length,.08,white)
  f.box(s*width*.42,landing+1.9,3.7,.33,3.8,.3,white)
 }
 const color=north?white:'#773d37'
 f.box(0,landing+3.97,2,width+.5,.62,4,color)
 f.box(0,landing+3.59,2,width+.54,.17,4.04,white)
 for(let j=0;j<8;j++){
  const a=(j+.5)*PI/8
  const turn=-atan2(1.35*cos(a),width*.5*sin(a))
  const span=hypot(1.35*cos(a),width*.5*sin(a))*PI/8+.03
  f.box(width*.5*cos(a),landing+3.96,4+1.35*sin(a),span,.64,.22,color,turn)
  f.box(width*.5*cos(a),landing+3.63,4+1.35*sin(a),span,.14,.24,white,turn)
  f.box(width*.5*cos(a),landing+4.21,4+.68*sin(a),width*PI/16+.02,.14,1.39,color)
 }
 glazing(f,0,landing+1.56,.14,width*.76,3,8,2,white,glass)
 if(north){
  const ramp=f.frame(width/2+1.47,landing,2)
  ramp.box(0,-rise/2,4.7,1.95,.21,9.46,'#ede2d1',0,0,0,Math.atan(rise/9.4))
  for(const u of [-.94,.94]){
   ramp.rod(u,.92,0,u,.92-rise,9.4,.07,white)
   for(let j=0;j<=4;j++)ramp.box(u,.44-rise*j/4,2.35*j,.062,.92,.07,white)
  }
 }else f.sign(0,landing+3.95,4.27,4.85,.51,'ЭЛЕКТРОНИКА',white,color)
}

function electronics(art,b,id,base,height){
 edges(art,base,b[5],(f,l,i)=>{
  const tower=id===2807
  f.box(0,-.62,.07,l,6.88,.16,clay)
  f.box(0,b[1]-.25,.11,l,.56,.27,white)
  if(tower&&i===5){
   f.box(0,10.55,.08,l,13.5,.17,cream)
   glazing(f,-3,10.54,.24,30,12.3,31,14,iron,glass)
   glazing(f,-3,22.4,.16,30,6.5,31,7,iron,blue)
   glazing(f,20.3,11.5,.24,9.5,12.2,10,14,iron,blue)
   for(let k=1;k<=3;k++)balcony(f,-6,4.3+k*3.1,23,1.5)
   for(const x of [14,16.4])for(let k=0;k<4;k++)glazing(f,x,5.5+k*3.2,.22,1.05,1.9,1,2)
   for(let j=0;j<14;j++)glazing(f,(j-6.5)*3.4,1.85,.17,1.44,2.3,1,2)
   electronicsEntry(f.frame(-11,0,0),height,false)
   return
  }
  if(tower&&i===2){
   glazing(f,0,15.2,.09,l-4,20,round(l-4),20,iron)
   electronicsEntry(f.frame(2,0,0),height,true)
   for(const x of [-14,14]){
    f.box(x,1.56,.08,9.6,3.24,.21,clay)
    glazing(f,x,1.78,.22,9.5,1.44,7,1,white,glass)
   }
   return
  }
  const front=i===0||(id===2804&&i===4)||(id===2802&&(i===8||i===10))
  const n=max(1,round(l/3.4)),w=l/n
  for(let j=0;j<n;j++){
   const x=(j+.5)*w-l/2
   for(let k=0;k<(tower?8:5);k++){
    const y=1.94+k*3.18
    glazing(f,x,y,.11,min(w-.31,front?2.52:1.84),2.18,2,2)
   }
  }
  if(!front||tower)return
  if(i===0){
   f.box(0,1.48,.13,l,3.24,.25,clay)
   glazing(f,0,1.73,.27,l-.22,1.54,n*2,1,white,glass)
  }
  for(let k=1;k<=4;k++)balcony(f,0,k*3.18+.37,l-.1,1.45)
  for(const x of [-l/2+.45,0,l/2-.45])f.box(x,8.4,1.17,.64,16.8,.74,'#865049')
  if(id===2802&&i===8)electronicsEntry(f.frame(-l*.23,0,0),height,false)
 })
}

function villa(art,b,id,base){
 const brick=id===15216,trim=brick?'#efe0a3':cream,roof=brick?'#6e6253':'#904630'
 edges(art,base,b[5],(f,l,i)=>{
  const n=max(2,round(l/3.25))
  for(let k=0;k<n;k++){
   const x=l*((k+.5)/n-.5)
   f.box(x-l/(2*n),b[1]/2,.15,.25,b[1],.32,trim)
   for(const y of [2.15,5.75])glazing(f,x,y,.1,1.46,2.45,2,2,trim,glass)
  }
  for(const y of [.54,3.76,b[1]-.38])f.box(0,y,.16,l,.21,.34,trim)
  if(brick&&i===1){
   const r=3.8
   for(let j=0;j<12;j++){
    const a=PI*(j+.5)/12,x=r*cos(a),z=r*sin(a)
    f.box(x,3.7,z,1.04,.28,.4,trim,PI/2+a)
    f.box(x,4.61,z,1.02,.07,.09,iron,PI/2+a)
    f.box(x,4.18,z,.062,.89,.062,iron)
    f.box(x,7.2,z,1.08,.14,.4,cream,PI/2+a)
    f.box(x/2,3.7,z/2,1.08,.26,r,trim,a-PI/2)
    f.box(x/2,7.24,z/2,1.08,.2,r,cream,a-PI/2)
   }
   return
  }
  if(i===1||i===3){
   f.box(0,3.7,1,l*.56,.19,2.05,trim)
   f.box(0,4.61,2,l*.56,.08,.11,iron)
   for(let j=-8;j<=8;j++)f.box(j*l*.032,4.24,2,.05,.74,.05,iron)
   for(const s of [-1,1])f.box(s*l*.255,3.42,1.75,.21,6.84,.21,trim)
   f.box(0,7.26,1,l*.56,.19,2.05,roof,0,0,0,.17)
  }
 })
 const [x,z,u,v]=b[5]
 const f=art.place((x+u+b[5][4]+b[5][6])/4,base+b[1],(z+v+b[5][5]+b[5][7])/4,atan2(v-z,u-x))
 f.part('mansard',0,.76,0,hypot(u-x,v-z)+.66,1.56,hypot(u-b[5][4],v-b[5][5])+.68,roof)
 if(id===15217){
  f.cyl(-4,1.04,7,4.4,2.4,trim)
  f.part('spire',-4,3.5,7,5.3,3.1,5.3,roof)
 }
}

export function electronicsNarzanFacade(art,entry,b,id,base,top,height){
 if(!buildings.has(id))return false
 art.level('spa',1600)
 art.identify(entry.rec.n)
 if(id===1835)narzan(art,b,base,height)
 else if(id<3000)electronics(art,b,id,base,height)
 else villa(art,b,id,base)
 art.identify(null)
 art.level('land')
 return true
}

export function paintElectronicsNarzan(c,x,z,b,fine){
 c.save()
 if(Math.abs(x-175)<b+41&&Math.abs(z+718)<b+34){
  c.beginPath()
  for(const p of [[147,-732],[174,-741],[201,-729],[202,-700],[177,-694],[160,-699],[142,-704]])c.lineTo(...p)
  c.closePath()
  c.fillStyle='#d3b89c'
  c.fill()
  c.lineWidth=.52
  c.strokeStyle='#a36956'
  c.stroke()
  if(fine){
   c.clip()
   c.lineWidth=.034
   c.strokeStyle='#ad9178'
   c.beginPath()
   for(let u=142;u<203;u+=.6){c.moveTo(u,-741);c.lineTo(u,-694)}
   for(let v=-741;v<-694;v+=.6){c.moveTo(142,v);c.lineTo(203,v)}
   c.stroke()
  }
  for(const [u,v,r] of [fountain,...pavilions]){
   c.beginPath()
   c.arc(u,v,r+1,0,2*PI)
   c.strokeStyle='#b0765e'
   c.lineWidth=.6
   c.stroke()
  }
 }
 c.restore()
 if(Math.abs(x-425)>b+116||Math.abs(z+598)>b+42)return
 c.save()
 c.fillStyle='#d1b87e'
 c.beginPath()
 for(const p of [[352,-638],[393,-629],[413,-623],[440,-619],[474,-609],[507,-601],[507,-596],[440,-609],[411,-614],[390,-623],[351,-631]])c.lineTo(...p)
 c.fill()
 c.restore()
}

function pavilion(f){
 for(let i=0;i<3;i++)f.cyl(0,.12*i-.17,0,8.6-.48*i,.58,cream)
 for(let i=0;i<8;i++){
  const side=f.frame(0,0,0,PI*i/4)
  side.cyl(0,2,3.55,.32,3.78,cream)
  const window=side.frame(1.255,0,3.03,-PI/8)
  window.box(0,3.87,0,2.74,.34,.46,gold)
  window.box(0,2.1,0,2.57,3.23,.09,blue)
  for(const u of [-.73,0,.73])window.box(u,2.1,.08,.07,3.22,.1,white)
  window.box(0,2.5,.08,2.58,.08,.12,white)
 }
 f.part('ringRoof',0,4.49,0,8.45,1.06,8.45,'#bf9a73')
 f.cyl(0,5.03,0,1.5,.19,cream)
}

function flags(art,height){
 const colors=['#d5aa38','#379647','#eed39e','#4e7da7','#db6b46','#f9f2e1','#218364']
 for(let i=0;i<7;i++)for(const s of [-1,1]){
  const x=171+s*(10.3+.85*i),z=-704-i*3.1
  const f=art.place(x,terrainSurface(height,x,z),z,.23)
  f.cyl(0,3.66,0,.085,7.64,'#a8a4a1')
  f.cyl(0,.24,0,.3,.71,iron)
  for(let j=0;j<3;j++){
   const color=i===3?[white,'#2858bc','#d62e36'][j]:colors[i]
   f.box(.72,7.08-j*.38,0,1.39,.39,.04,color)
  }
 }
}

function garden(art,height){
 const tree=(x,z,h)=>{
  const f=art.place(x,terrainSurface(height,x,z),z)
  f.cyl(0,h*.38,0,.28,h*.88,'#6b533d')
  for(let i=0;i<5;i++){
   const w=h*(.37-i*.058)
   f.part('spire',0,h*(.37+i*.13),0,w,h*.35,w,i%2?'#3c6446':'#274e39')
  }
 }
 art.level('trees',980)
 for(const [x,z,h] of [[155,-734,8],[162,-739,6],[191,-730,7],[196,-735,8],
  [391,-595,10],[406,-583,12],[425,-570,11],[432,-572,12],[444,-568,8],
  [485,-570,9],[502,-565,11],[515,-576,9]])tree(x,z,h)
 for(const [x,z] of [[146,-726],[152,-730],[158,-731],[196,-724],[199,-719],[202,-714],
  [396,-584],[402,-580],[452,-573],[478,-570],[484,-568],[490,-566],[496,-564]]){
  const f=art.place(x,terrainSurface(height,x,z),z)
  for(let i=0;i<5;i++)f.part('hedge',i*.63-1.2,.42,0,.95,.95,.93,i%2?'#596d35':'#466138')
 }
 art.level('spa',920)
 for(const [x,z,a] of [[159,-722,1.36],[184,-713,-1.37],[180,-729,.22],[426,-573,3.3],[490,-573,3.3]]){
  const f=art.place(x,terrainSurface(height,x,z),z,a)
  for(const s of [-1,1])f.box(s*.82,.2,0,.13,.54,.53,iron)
  for(let i=0;i<4;i++)f.box(0,.46,i*.14-.17,2,.09,.13,'#935c3b')
  for(let i=0;i<3;i++)f.box(0,.62+i*.13,-.28,2,.09,.08,'#935c3b')
  f.seat(0,.5,0)
 }
}

function emblem(art,height){
 const f=art.place(558,terrainSurface(height,558,-555),-555,.23)
 f.cyl(0,-.34,0,14,1.2,stone)
 f.cyl(0,.27,0,13.4,.09,cream)
 f.cyl(0,.35,0,12.1,.12,'#354e38')
 f.cyl(0,.43,0,7.5,.07,white)
 f.box(0,.49,0,3.7,.07,3.6,'#285640')
 for(const s of [-1,1]){
  for(let i=0;i<7;i++){
   const a=(i+.5)*PI/8
   f.box(s*4.4*sin(a),.48,4.4*cos(a),.48,.17,1.6,gold,-s*a)
   f.box(s*(.75+i*.27),.56,-.3+i*.14,.38,.12,2.6-i*.22,gold,s*.36)
  }
 }
}

export function electronicsNarzanWater(scene,height,art){
 art.identify('Целебный Нарзан')
 const [x,z,r]=fountain
 const y=terrainSurface(height,x,z)
 art.level('spa',940)
 const f=art.place(x,y,z)
 f.cyl(0,.09,0,r*2,1.39,stone)
 f.cyl(0,.84,0,r*2+.16,.16,'#d69881')
 f.cyl(0,.95,0,r*2-.58,.08,'#51a3ab')
 f.cyl(0,1.06,0,.93,.25,cream)
 for(let i=0;i<3;i++){
  const section=f.frame(0,0,0,i*PI*2/3)
  section.cyl(0,1.03,2,3.45,.25,stone)
  section.cyl(0,1.17,2,3.16,.05,'#61b1ba')
 }
 for(const [u,v] of pavilions)pavilion(art.place(u,terrainSurface(height,u,v),v,.23))
 flags(art,height)
 art.identify(null)
 garden(art,height)
 art.identify('Электроника')
 emblem(art,height)
 art.identify(null)
 const jets=[]
 for(const [count,ring,rise,span] of [[1,0,4.6,.28],[12,1.5,2.6,1.85],[24,3,1.27,.89]]){
  for(let i=0;i<count;i++){
   const a=2*PI*i/count
   jets.push({x:cos(a),z:sin(a),ring,rise,span})
  }
 }
 const drops=24,g=new T.BufferGeometry()
 const points=new T.BufferAttribute(new Float32Array(3*drops*jets.length),3)
 g.setAttribute('position',points)
 const stream=new T.Points(g,new T.PointsMaterial({color:0xe3ffff,size:.14,transparent:true,opacity:.86,depthWrite:false}))
 stream.position.set(x,y+1,z)
 scene.add(stream)
 // Фасад строится позже фонтана, поэтому стекло появляется, как только известен вход.
 let glazed=false
 const glaze=()=>{
  if(glazed||!canopy)return
  glazed=true
  const shell=new T.BufferGeometry()
  shell.setAttribute('position',new T.BufferAttribute(canopyGlass(...canopy),3))
  shell.computeVertexNormals()
  const pane=new T.Mesh(shell,new T.MeshPhongMaterial({color:0x8fc3d8,specular:0xffffff,shininess:90,
   transparent:true,opacity:.48,side:T.DoubleSide,depthWrite:false}))
  pane.name='Остекление «Целебного Нарзана»'
  scene.add(pane)
 }
 glaze()
 return (t,winter)=>{
  glaze()
  stream.visible=!winter
  if(winter)return
  let i=0
  for(const {x,z,ring,rise,span} of jets){
   for(let j=0;j<drops;j++){
    const p=(t/(530*rise**.5)+j/drops)%1
    const d=ring+span*p
    points.setXYZ(i++,x*d,4*rise*p*(1-p),z*d)
   }
  }
  points.needsUpdate=true
 }
}
