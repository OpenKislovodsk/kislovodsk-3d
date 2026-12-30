import {terrainSurface} from './clearance.js?v=2125'

// Museum at 1 Shalyapina. The stone shell uses the original city polygon.
// Local +Z faces the street, +X goes uphill along the long white facade.
const {PI,sin,cos,atan2,hypot}=Math
const plaster='#f3e8d6',trim='#fffaf0',stone='#bb936b',mortar='#977451'
const timber='#46342e',oak='#77503a',rail='#312e2b',glass='#40515a'
const copper='#318881',seam='#24615c',ridge='#73b4a5',wine='#8f3832',gold='#d4ad63'

function arch(p,x,y,z,r,color,width=.105){
 for(let i=0;i<12;i++){
  const a=PI*i/12,b=PI*(i+1)/12
  p.rod(x+r*cos(a),y+r*sin(a),z,x+r*cos(b),y+r*sin(b),z,width,color)
 }
}

function windowBay(p,x,round=true){
 const sill=2.32,spring=4.91,w=1.26
 p.box(x,3.61,.055,w+.24,2.74,.15,trim)
 p.box(x,3.61,.15,w,2.62,.09,timber)
 p.box(x,3.61,.21,w-.16,2.46,.045,glass,0,0,1)
 if(round){
  p.part('cyl',x,spring,.11,1.46,.12,1.46,trim,0,0,0,PI/2)
  p.part('cyl',x,spring,.19,w,.08,w,timber,0,0,0,PI/2)
  p.part('cyl',x,spring,.24,1.09,.04,1.09,wine,0,0,0,PI/2)
  arch(p,x,spring,.28,.74,trim,.15)
  for(const s of [-1,1])p.rod(x,spring,.285,x+s*.41,spring+.38,.285,.055,rail)
  p.box(x,5.68,.29,.25,.31,.19,trim,0,PI/4)
 }else p.box(x,5.04,.18,1.59,.2,.26,trim)
 p.box(x,spring,.285,w,.095,.09,timber)
 p.box(x,3.86,.27,w,.074,.07,timber)
 for(const u of [-.32,0,.32])p.box(x+u,3.59,.26,.054,2.59,.07,rail)
 p.box(x,sill-.1,.21,w+.44,.16,.43,trim)
 p.box(x,1.73,.1,1.28,.58,.13,trim)
 p.box(x,1.73,.18,1.1,.43,.07,plaster)
 p.box(x,1.73,.24,.27,.27,.085,trim,0,PI/4)
}

// Gabled sheet metal roofs. Separate verge boards and open timber trusses.
function gable(p,w,rise,d,wood=false){
 const half=w/2,len=hypot(half,rise)
 for(const s of [-1,1]){
  p.box(s*half/2,rise/2,0,len+.09,.16,d,copper,0,-s*atan2(rise,half))
  p.rod(0,rise,d/2,s*half,0,d/2,.19,timber)
  if(wood)p.rod(0,.16,d/2,s*half*.62,rise*.36,d/2,.085,oak)
 }
 p.box(0,rise+.075,0,.16,.15,d+.16,ridge)
 p.box(0,rise*.54,d/2,.105,rise*1.38,.12,timber)
 p.part('orb',0,rise*1.25,d/2,.15,.22,.15,gold)
}

function dormer(p){
 p.box(0,.13,0,1.92,1.24,1.84,timber)
 p.box(0,.24,.94,1.36,.82,.06,glass)
 for(const x of [-.67,0,.67])p.box(x,.24,1,.07,.91,.09,oak)
 p.box(0,.24,.99,1.4,.06,.08,oak)
 gable(p.frame(0,.66,0),2.64,1.25,2.32,true)
}

function lantern(p){
 // Tiered lantern on the glazed corner, with a slender iron finial.
 p.part('mansard',0,.74,0,5.15,1.6,5.15,copper)
 p.box(0,0,0,5.28,.19,5.28,timber)
 p.part('ringRoof',0,1.93,0,3.27,.94,3.27,seam)
 p.cyl(0,2.79,0,1.92,1.35,oak)
 for(let j=0;j<8;j++){
  const f=p.frame(0,0,0,j*PI/4)
  f.box(0,2.81,.96,.64,1.02,.075,glass)
  f.box(.36,2.81,.95,.1,1.24,.13,timber)
  f.rod(-.3,2.31,1,.3,3.26,1,.055,oak)
 }
 p.cyl(0,3.49,0,2.68,.17,timber)
 p.part('spire',0,4.86,0,2.76,2.74,2.76,copper)
 for(let j=0;j<3;j++)p.cyl(0,4+j*.77,0,2.43-j*.73,.135,seam)
 p.cyl(0,6.63,0,.083,1.65,rail)
 p.part('orb',0,6.29,0,.36,.45,.36,gold)
 for(const y of [6.76,7.1])p.box(0,y,0,.7,.055,.06,rail)
}

function veranda(p,w){
 p.box(0,4.38,0,w,4.39,.27,timber)
 const n=Math.round(w/.78),step=(w-.18)/n
 for(let i=0;i<n;i++){
  const x=(i+.5-n/2)*step
  p.box(x,4.08,.155,step-.085,2.92,.07,glass,0,0,1)
  p.box(x,5.92,.155,step-.085,.68,.07,i%2?wine:'#b17941')
  p.box(x,4.38,.21,.036,2.94,.04,oak)
  for(const s of [-1,1])p.rod(x,5.48,.23,x+s*step*.46,6.01,.23,.057,timber)
  p.box(x-step/2,4.39,.2,.095,4.28,.14,timber)
  for(const s of [-1,1])p.box(x+s*.14,2.25,.19,.083,.69,.09,oak)
 }
 for(const y of [2,2.65,4.93,5.51,6.31,6.58])p.box(0,y,.215,w+.15,.113,.16,timber)
}

function balcony(p){
 p.box(0,0,.86,4.74,.26,1.98,timber)
 for(const s of [-1,1]){
  p.rod(s*1.66,-1.28,.12,s*1.66,0,1.68,.24,timber)
  p.box(s*2.12,1.34,1.64,.21,2.89,.22,timber)
  p.box(s*2.12,.97,.92,.13,.14,1.83,oak)
 }
 for(const y of [.14,1.07])p.box(0,y,1.74,4.68,.15,.18,timber)
 for(let i=-7;i<=7;i++){
  const x=i*.279
  p.box(x,.62,1.73,.066,.96,.11,oak)
  for(const s of [-1,1])p.rod(x,.21,1.72,x+s*.14,.62,1.72,.054,timber)
 }
 gable(p.frame(0,2.48,-.95),5.6,2.59,6.26,true)
 p.box(0,2.44,2.07,5.02,.18,.18,timber)
 for(const s of [-1,1]){
  p.rod(0,2.44,2.08,s*1.54,3.57,2.08,.13,oak)
  p.rod(s*2.1,1.65,1.68,s*1.4,2.51,1.68,.12,timber)
 }
}

function entrance(p,ground){
 p.box(0,4.48,0,4.01,8.96,3.98,plaster)
 p.box(0,8.95,0,4.63,.24,4.63,timber)
 p.part('pyr',0,10.92,0,4.74,4.02,4.74,copper)
 for(const s of [-1,1])for(const t of [-1,1]){
  p.rod(0,12.96,0,s*2.38,8.99,t*2.38,.095,seam)
  p.cyl(s*2.19,9.45,t*2.19,.108,1.36,timber)
  p.part('orb',s*2.19,10.18,t*2.19,.19,.26,.19,gold)
 }
 for(let i=0;i<4;i++){
  const f=p.frame(0,0,0,i*PI/2).frame(0,0,2)
  for(const y of [1.3,2.04,5.89,6.19])f.box(0,y,0,4.19,.15,.23,trim)
  for(const x of [-1.71,-1.31,1.31,1.71])f.rod(x,8.22,0,x,8.91,.37,.13,timber)
  gable(f.frame(0,8.92,-.39),1.84,1.47,1.44,true)
  f.part('cyl',0,7.13,.07,1.39,.19,1.39,trim,0,0,0,PI/2)
  f.part('cyl',0,7.13,.19,1.02,.1,1.02,glass,0,0,0,PI/2)
  for(const r of [0,PI/2])f.box(0,7.13,.28,1,.065,.065,timber,0,r)
 }
 const door=p.frame(0,0,2)
 windowBay(p.frame(2,0,0,-PI/2),0)
 for(const s of [-1,1]){
  door.box(s*.54,3.32,.13,1.07,3.67,.22,oak)
  door.box(s*.54,3.74,.27,.8,1.96,.09,glass)
  door.box(s*.54,2.03,.27,.71,.77,.08,timber)
  door.box(s*.54,2.03,.33,.56,.63,.06,oak)
  door.box(s*.14,3.02,.35,.05,.45,.07,gold)
  door.rod(s*1.42,4.3,.12,s*1.42,5.38,1.51,.14,timber)
 }
 arch(door,0,4.92,.28,1.12,timber,.16)
 gable(door.frame(0,5.4,.93),3.82,1.02,2.26,true)
 door.sign(-1.59,3.27,.23,.73,.56,'МУЗЕЙ',gold,timber,true)
 const [x,,z]=door.world(0,0,4.56)
 const bottom=ground(x,z),n=Math.max(2,Math.ceil((1.5-bottom)/.18))
 const run=3.42/n
 door.box(0,(bottom+1.5)/2,.59,2.99,1.5-bottom,1.22,stone)
 for(let i=0;i<n;i++){
  const h=(1.5-bottom)*(1-i/n),d=1.19+run*(i+.5)
  door.box(0,bottom+(h-.44)/2,d,2.91,h+.44,run+.01,stone)
  door.box(0,bottom+h,d,3,.069,run+.06,'#e1c39d')
 }
 for(const s of [-1,1]){
  const u=s*1.41
  door.rod(u,2.41,1.14,u,bottom+.96,4.62,.071,rail)
  for(let i=0;i<=8;i++)door.cyl(u,1.94+(bottom-1.45)*i/8,1.14+3.48*i/8,.048,.96,rail)
 }
 return [x,z]
}

function garden(art,p,base,ground,landing){
 // Connect the existing footpath and the statue to the bottom tread.
 const paving='#c9af91'
 function path([x,z],[u,v],width){
  const d=hypot(u-x,v-z),n=Math.ceil(d/1.4)
  for(let j=0;j<n;j++){
   const t=(j+.5)/n,a=x+(u-x)*t,b=z+(v-z)*t
   const y=ground(a,b),dy=ground(a+(u-x)/n/2,b+(v-z)/n/2)-ground(a-(u-x)/n/2,b-(v-z)/n/2)
   art.place(a,y-.035,b,atan2(v-z,u-x)).box(0,0,0,hypot(d/n,dy)+.1,.25,width,paving,0,atan2(dy,d/n))
  }
 }
 path([221,-100],landing,2.63)
 path(landing,[230,-123],2.52)
 art.place(230,ground(230,-123)-.12,-123,1.94).box(0,0,0,5.86,.37,4.12,paving)
 for(const [x,z] of [[219,-104],[220,-107],[221,-110],[223,-114],[226,-121],[228,-126],[232,-126],[224,-105],[226,-108]]){
  const q=art.place(x,ground(x,z),z)
  q.part('hedge',0,.63,0,2.05,1.43,1.84,'#4f723b')
  for(let j=0;j<7;j++)q.part('orb',.77*sin(j*4),1+.19*sin(j),.66*cos(j*4),.3,.31,.33,j%3?'#b93e55':'#f2af94')
 }
 // Short stepped limestone wall above the drive, with wrought iron panels.
 for(let j=0;j<=7;j++){
  const u=-.97+2.65*j,[x,,z]=p.world(u,0,1.89)
  const y=ground(x,z)-base
  const q=p.frame(u,y,1.89)
  q.box(0,.74,0,.47,2.22,.47,stone)
  q.box(0,1.89,0,.59,.15,.59,plaster)
  if(j===7)break
  q.box(1.33,.13,0,2.66,1.13,.34,stone)
  q.box(1.33,.7,0,2.66,.13,.45,'#e0c9a4')
  for(const h of [.84,1.63])q.box(1.33,h,0,2.63,.054,.054,rail)
  for(let i=0;i<11;i++){
   const x=.32+.2*i
   q.cyl(x,1.31,0,.033,1.06,rail)
   if(i%2===0)q.box(x,1.81,0,.095,.095,.048,rail,0,PI/4)
  }
 }
}

export function chaliapinDacha(art,rec,b,base,top,height){
 const a=b[5],h=top-base,angle=atan2(9,16)
 const p=art.place(223,base,-97,angle)
 rec.top=h+6.73
 rec.front=angle
 art.level('public',2300)
 // Roof follows the long axis. The narrower service wing reaches uphill.
 p.part('mansard',9.57,h+1.48,-9.85,20.65,3.08,21.73,copper)
 p.part('pyr',9.57,h+3.94,-9.85,13.81,2.01,14.54,copper)
 p.box(9.57,h-.04,-9.85,20.66,.21,21.75,timber)
 p.part('mansard',17.65,h+.81,-22.2,4.59,1.76,9.85,seam)
 p.box(17.65,h-.04,-22.2,4.56,.15,9.85,timber)
 const bay=p.frame(1.34,0,-1.38)
 bay.box(0,2.38,0,4.34,7.1,4.33,stone)
 bay.box(0,6.69,0,4.37,2.06,4.37,timber)
 lantern(bay.frame(0,h,0))
 veranda(bay.frame(0,.51,2.19),4.43)
 veranda(bay.frame(-2.19,.51,0,PI/2),4.43)
 const ground=(x,z)=>terrainSurface(height,x,z,20)+.05
 const landing=entrance(p.frame(1.28,0,-17.93,PI/2),(x,z)=>ground(x,z)-base)
 art.level('public',1150)
 // Project each belt onto its surveyed edge, including the rear recess.
 for(let i=0;i<a.length-2;i+=2){
  const x=a[i],z=a[i+1],dx=a[i+2]-x,dz=a[i+3]-z,L=hypot(dx,dz)
  const f=art.place(x,base,z,atan2(dz,dx)+PI)
  f.box(-L/2,-.89,.054,L+.1,4.6,.15,stone)
  for(let j=0;j<9;j++)f.box(-L/2,1.25-.46*j,.137,L,.029,.036,mortar)
  for(const y of [1.42,2.01,6.51,7.34])f.box(-L/2,y,.095,L+.19,.16,.27,trim)
  for(const y of [2.45,2.93,3.41,3.89,4.37,4.85,5.33,5.81])f.box(-L/2,y,.04,L,.054,.096,trim)
  if(i===10||i===12||i===14||i===0){
   const slots=i===12?[2.38,4.33,9.14,11.09]:i===14?[5.14,7.07,9.06,11,12.98]:i===10?[2.6,5.03,8.68,11.13,14.78,17.26,21.31,23.58]:[5.7,8.02,10.19]
   for(const x of slots)windowBay(f,-x,i===14)
  }
 }
 balcony(p.frame(.17,6.41,-9.07,PI/2))
 for(const x of [6.04,10.38,15.11])dormer(p.frame(x,8.84,-.97))
 for(const z of [-4.16,-13.75])dormer(p.frame(.88,8.84,z,PI/2))
 for(const z of [-4.9,-10.3,-15.68])dormer(p.frame(18.38,8.84,z,-PI/2))
 for(const [x,z] of [[8.21,-3.98],[14.03,-14.53]]){
  p.box(x,10.77,z,.84,4.65,.91,trim)
  for(const y of [12.52,13.02])p.box(x,y,z,1.04,.19,1.1,plaster)
  for(const u of [-.2,.2])p.box(x+u,12.8,z+.47,.21,.28,.04,rail)
 }
 art.level('public',480)
 garden(art,p,base,ground,landing)
 for(const [x,z,rot,w] of [[1.34,.81,0,4.36],[-.85,-1.38,PI/2,4.36]]){
  const f=p.frame(x,0,z,rot)
  for(let i=0;i<8;i++)f.box(0,2.25-i*.42,.022,w,.022,.048,mortar)
  for(const u of [-1.07,1.07]){
   f.box(u,1.28,.05,.79,.93,.11,trim)
   f.box(u,1.28,.129,.65,.8,.065,glass)
   for(const x of [-.21,0,.21])f.box(u+x,1.29,.18,.036,.81,.04,rail)
  }
 }
 for(let i=0;i<=23;i++){
  const t=i/23
  for(const s of [-1,1]){
   const x=(t-.5)*20.65,z=(t-.5)*21.73
   p.rod(9.57+x,h,-9.85+s*10.865,9.57+x*.66,h+3.05,-9.85+s*7.17,.069,seam)
   p.rod(9.57+s*10.325,h,-9.85+z,9.57+s*6.82,h+3.05,-9.85+z*.66,.069,seam)
  }
 }
 art.level('land')
}
