import {cathedralSDF} from './plaza.js?v=41'
import {cupola} from './architecture.js?v=19'
const {abs,min,max,floor,cos,sin,PI,hypot,atan2}=Math
const plaster='#fff9e9',stone='#dec094',slate='#637983',bronze='#645142',metal='#5c6765',water='#59c3cf',gold='#e6b959',leaf='#367345'
function col(o,x,z,h,r=.35,c=plaster){
 o.cyl(x,h*.5,z,r*2,h,c)
 for(let y of [.22,h-.22])o.cyl(x,y,z,2.77*r,.45,c)
 o.box(x,h,z,r*3.1,.22,r*3.1,c)
}
function arcade(o,r,t0,t1,n,h,second=false){
 const step=(t1-t0)/n
 for(let j=0;j<=n;j++){
  const a=t0+step*j
  for(let d of [r-1.42,r+1.42])col(o,d*sin(a),d*cos(a),h,.37)
  if(j===n)continue
  let q=a+step*.5,l=2*r*sin(abs(step)/2)
  let f=o.frame(r*sin(q),0,r*cos(q),-q)
  f.box(0,.1,0,l*1.25,1.18,4.7,stone)
  f.box(0,h+.25,0,l*1.25,.78,4.43,plaster)
  f.box(0,h+.76,0,l*1.19,.25,4.67,plaster)
  f.box(0,h+.94,0,l*1.22,.14,4.27,'#a4a497')
  if(second){
   for(let z of [-1.52,1.52]){
    f.box(0,h+1.95,z,l*1.3,.19,.27,plaster)
    for(let i=0;i<6;i++)f.cyl((i/6-.5)*l,h+1.43,z,.16,1.04,plaster)
   }
  }
 }
}
function gazebo(o,r,h,c=slate,count=8){
 o.cyl(0,.1,0,2*r+.97,1.06,stone)
 for(let i=0;i<count;i++){let a=2*PI*i/count;col(o,r*cos(a),r*sin(a),h,r*.066)}
 o.cyl(0,h+.16,0,2*r+.6,.41,plaster)
 o.part('orb',0,h+.27,0,2*r+.64,r*1.03,2*r+.64,c)
 o.cyl(0,h+r*.66,0,.1,1.52,gold)
}
function fountain(o,r,music=false){
 o.cyl(0,.22,0,2*r,.88,'#ead2ad')
 o.cyl(0,.69,0,1.86*r,.1,water)
 o.cyl(0,.9,0,r*.23,1.3,stone)
 if(!music)o.part('cup',0,1.52,0,r*.84,.51,r*.84,stone)
 for(let j=0;j<20;j++){
  const a=j*PI/10,c=music?['#45c8ea','#c882dd','#ec9344','#d5edff'][j%4]:'#caf4f4'
  const f=o.frame(0,0,0,a)
  for(let k=0;k<6;k++){
   let H=t=>1.35+r*.36*sin(t*PI)-.62*t
   f.rod(k*r*.126,H(k/6),0,(k+1)*r*.126,H((k+1)/6),0,.085,c,music?2:0)
  }
  if(music)f.cyl(r*.49,r*.23,0,.097,r*(.66+.21*cos(j*2.7)),c,2)
 }
}
function roses(studio,at){
 let angle=.252,px=1460,pz=441
 const map=(u,v)=>[px+u*cos(angle)-v*sin(angle),pz+u*sin(angle)+v*cos(angle)]
 const base=(u,v)=>at(...map(u,v),angle)
 const petals=['#b34c43','#ffbc9b','#e76572','#efbd56','#cc3c57','#f3e7d0','#d96a46']
 for(let j=-9;j<=10;j++){
  studio.level('land',1900)
  base(0,j*14).box(0,.13,0,8.5,.55,14.4,'#e1ceb0')
  studio.level('trees',1750)
  for(let k of [-1,1]){
   for(let i=0;i<4;i++){
    let u=k*(15+i*13),v=14*j
    if(abs(u-32)<22&&abs(v-37)<23)continue
    let f=base(u,v)
    f.box(0,.09,0,12.4,.58,12.87,'#558447')
    for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){
     let bush=base(u+a*2.2,v+b*2.2)
     bush.part('hedge',0,.6,0,2.06,1.46,2.06,'#537039')
     bush.part('hedge',0,1.1,0,1.61,.71,1.66,petals[(i*3+j+11+(k+1)*2)%7])
    }
   }
  }
 }
 for(let j=0;j<7;j++)for(let i=0;i<47;i++){
  const a=i/47*2*PI+.37*j,r=2+j*2.1+sin(a*5+j*.87)*1.71
  base(31+r*cos(a),37+r*sin(a)).part('orb',0,.86,0,2,1.16,2,j%2?'#b52f45':'#e66368')
 }
}
function cable(studio,height){
 const stops=[[1379,228,7],[1719,216,34],[2250,198,48],[2744,182,32],[3084,178,6]]
 studio.level('public',2700)
 const p=studio.place(0,0,0)
 for(let i=0;i<stops.length;i++){
  let [x,z,h]=stops[i],y=height(x,z)
  if(i&&i<4){
   let s=studio.place(x,y,z)
   for(let dir of [-1,1]){
    s.rod(-3,0,dir*3,0,h,dir,.44,metal);s.rod(3,0,dir*3,0,h,dir,.44,metal)
    for(let j=0;j<h-4;j+=4)s.rod((j%8?1:-1)*2,j,dir*2,(j%8?-1:1)*2,j+4,dir*2,.21,metal)
   }
   s.box(0,h,0,1,.76,9,metal)
  }
  if(!i)continue
  let [u,v,b]=stops[i-1],w=height(u,v)+b
  for(let k of [-1,1]){
   let coord=t=>[u+(x-u)*t,w+(y+h-w)*t-sin(t*PI)*7,v+(z-v)*t+3*k]
   for(let j=0;j<16;j++)p.rod(...coord(j/16),...coord((j+1)/16),.14,'#32383a')
   if(i===1&&k===1||i===4&&k===-1){
    const c=studio.place(...coord(i===1?.26:.74))
    c.cyl(0,-1.13,0,.2,2.5,metal);c.box(0,-3.22,0,5.66,2.97,2.72,'#eab02e')
    c.box(0,-2.97,0,5.76,1.37,2.8,'#385671')
    for(let j=-2;j<=2;j++)c.box(j,-3,0,.09,1.49,2.86,plaster)
   }
  }
 }
}
function colonnade(studio,at){
 studio.level('public',3100)
 let c=at(-264,151,-.42)
 c.cyl(0,-2.36,0,45,5.35,'#d8cbb1');c.cyl(0,.35,0,38.2,.24,'#eddfc7')
 arcade(c,20,-.16,3.24,21,5.16,true)
 let upper=c.frame(0,6.12,0)
 arcade(upper,20,1.09,2.05,7,3.66)
 for(let a of [-.16,3.24]){
  let f=c.frame(20*sin(a),0,20*cos(a),-a)
  f.box(0,3.11,0,5.5,6.52,6.44,plaster);f.box(0,6.53,0,6.05,.43,6.9,stone)
  for(const side of [-1,1]){
   const face=f.frame(0,0,3.24*side,side===1?0:PI)
   arched(face,0,.38,.06,3.26,4.82,stone,glass)
   for(let k of [-1,1])col(face,k*2.31,.17,5.92,.28)
   for(let j=-4;j<=4;j++)face.box(j*.54,5.76,.11,.31,.31,.24,stone)
  }
  f.box(0,6.85,0,6.24,.21,7.01,plaster)
  for(let x of [-2.55,2.55])for(let z of [-3,3]){
   f.cyl(x,7.18,z,.47,.62,plaster)
   f.part('orb',x,7.63,z,.62,.62,.62,plaster)
  }
 }
 fountain(c.frame(-5,.48,0),4.8)
 for(let j=0;j<7;j++){
  const a=1.09+(j+.5)*.96/7
  const f=upper.frame(20*sin(a),0,20*cos(a),-a)
  for(const z of [-1.42,1.42])for(let t=0;t<14;t++){
   const u=t*PI/14,v=(t+1)*PI/14
   f.rod(1.36*cos(u),2.32+1.31*sin(u),z,1.36*cos(v),2.32+1.31*sin(v),z,.21,plaster)
  }
  f.box(0,4.24,0,3.46,.12,4.71,'#849689')
 }
}
function cascade(studio,at,height){
 studio.level('public',3100)
 // Cascades rise south from the lower entrance to the twin colonnades.
 for(let j=0;j<106;j++){
  let z=79+j,o=at(561+.024*j,z)
  for(let x of [-7.7,7.7]){
   // 85 pairs of treads and 21 level landings.
   const landing=(j%26>=21||j===105)
   for(const dz of landing?[0]:[-.25,.25]){
    const rise=height(561+.024*j,z+dz)-height(561+.024*j,z)
    o.box(x,.13+rise,dz,4,.85,landing?1.01:.51,stone)
    o.box(x,.55+rise,dz-(landing?.47:.22),4,.07,.11,plaster)
   }
   for(let m of [-1,1])o.box(x+2*m,.62,0,.47,1.49,1.07,plaster)
   if(j%6===0)for(let m of [-1,1])o.part('orb',x+2*m,1.48,0,.63,.66,.63,plaster)
  }
  o.box(0,.14,0,9,.72,1.07,'#b4ac8b');o.box(0,.56,0,7.1,.27,1.08,water)
  if(j%13===4)fountain(o.frame(0,.64,0),3.41)
  if(j%3===0)for(let k of [-1,1]){
   studio.level('trees',1950)
   o.part('hedge',k*12,.89,0,3.37,2.34,3.61,leaf)
   o.part('hedge',k*11,.82,0,1.59,1.61,2.58,j%2?'#e67568':'#ffb74c')
   if(j%6===0){if(k<0||z<124||z>153){
    o.cyl(k*15.3,1.5,0,.36,3,'#635044')
    for(let tier=0;tier<6;tier++){
     const w=4.2-.48*tier
     o.part('spire',k*15.3,2.75+tier*1.12,0,w,3.76,w,tier%2?'#426e4a':'#375e46',tier)
    }
   }
   if(k<0?z>128:z<122||z>154)o.part('hedge',k*21,4.67,1.7,7.26,12.12,7.13,'#659046')}
   studio.level('public',3100)
  }
 }
 for(let k of [-1,1])arcade(at(563+7*k,180),9,k===1?-.04:-1.64,k===1?1.64:.04,6,6)
}
function main(studio,at,height){
 studio.level('public',3100)
 district(studio,at)
 // Travertine pavilion above the glass jet.
 let j=at(31,732,.2)
 j.cyl(0,.28,5,21.8,.82,stone);j.cyl(0,.72,5,21.3,.14,'#579594')
 for(let x of [-4,0,4])for(let z of [-2,2])col(j,x,z,4.6,.4,stone)
 for(let x of [-2,2])for(let i=0;i<12;i++){
  let a=i*PI/12
  j.box(x+1.97*cos(a),2.52+1.96*sin(a),2,.72,.44,.58,stone,0,a+PI/2)
 }
 j.box(0,4.66,0,9.3,.59,5.1,stone)
 j.box(0,4.97,0,9.64,.15,5.42,plaster)
 j.part('pyr',0,5.43,0,9.8,1.2,5.6,slate)
 j.box(0,1.59,0,8,1.8,2.4,'#a98c65')
 for(let x of [-2,2]){
  j.box(x,2.48,1.48,3.54,.18,.98,stone)
  for(let k=-15;k<=15;k++){
   let u=x+k*.107
   j.rod(u,2.51,1.97,u,2.26,2.32,.115,'#b3e1e3')
   j.rod(u,2.27,2.32,u,.83,2.68,.112,k%5?'#84c4d2':'#e7ffff')
   j.part('orb',u,.84,2.73,.19,.16,.29+.17*cos(k),plaster)
  }
  for(let r of [2.4,3.5,4.6])j.part('orb',x,.799,r,.98,.014,.09,'#b7e5df')
 }
 for(let k=0;k<37;k++){
  const a=k*2*PI/37
  j.box(10.73*sin(a),.83,5+10.73*cos(a),1.81,.18,.46,stone,-a)
 }
 
 // Corrugated bus terminal with covered bays, on the forecourt.
 const terminal=at(1072,-5320,-.96)
 terminal.box(0,2.52,0,33,7.28,12,'#c7c9c7')
 terminal.box(0,6.17,0,33.66,.47,12.56,slate)
 terminal.box(0,3.77,9.78,34,.47,8.4,plaster)
 for(let i=-5;i<=5;i++){
  terminal.box(i*2.83,1.86,6.09,2.59,3.19,.25,glass,0,0,i%3===0?1:0)
  terminal.box(i*2.83,4.93,6.09,2.41,1.13,.18,glass)
  for(let n=-4;n<=4;n++)terminal.box(i*2.83+n*.31,4.96,6.05,.08,2.31,.1,'#b3b3b0')
  if(i%2!==0)col(terminal,i*2.83,13.07,3.56,.23,metal)
 }
 terminal.sign(0,7.19,5.87,18,1.83,'АВТОВОКЗАЛ','#bc452e','#f3eee5')
 let l=at(-190,121,-.15)
 l.box(0,2.5,0,26,6.56,6,stone)
 for(let i=0;i<14;i++)for(let k of [-1,1])l.box(k*(13-.61*i),.18*i,4,1.2,1+.38*i,4.8,stone)
 l.box(0,1.76,3.07,4.55,3.63,.19,'#302d2d')
 l.part('orb',0,1.45,3.29,1.14,1.69,.75,bronze);l.part('orb',0,2.43,3.47,.73,.81,.62,bronze)
 for(let k of [-1,1])l.part('orb',k*.86,1.97,3.16,1.97,.41,.38,bronze,0,k*.74)
 for(let i=-6;i<=6;i++)l.box(.33*i,1.69,3.89,.079,3.59,.13,metal)
 for(let k=-3;k<=3;k++)col(l.frame(k*3.3,5.69,1),0,0,4.25,.29,stone)
 l.box(0,10.21,1,22.94,.42,3.73,stone)
 let bust=l.frame(-5,5.61,2.6)
 bust.box(0,.51,0,1.07,1.14,.91,stone);bust.part('orb',0,1.42,0,1.61,.91,.85,bronze);bust.part('orb',0,2,0,.71,.83,.72,bronze)
 // Historic fortress gate.
 let gate=at(-303,597,-.55)
 for(let k of [-1,1]){
  gate.box(10*k,2.52,0,14,6.65,2.16,'#c7ab87')
  gate.cyl(17*k,3,0,6.35,8.38,stone)
  for(let j=0;j<7;j++)gate.box(k*(3.28+j*2),6.21,0,1.03,1.4,2.1,stone)
  for(let j=0;j<3;j++)gate.box(k*(6+j*3),3.14,1.11,.26,1.6,.1,bronze)
 }
 gate.box(0,3.01,0,7,7.5,2.32,stone)
 gate.box(0,2.06,1.21,4.18,4.56,.14,'#825234')
 for(let i=0;i<17;i++)gate.box(i*.236-1.89,2.38+1.09*Math.sqrt(1-((i-8)/8)**2),1.32,.23,4.36,.1,'#77462b')
 let air=at(1328,331,1.6)
 gazebo(air,4.15,5.15,'#caae74',12)
 for(let s of [-1,1]){
  for(let i=0;i<=3;i++)for(let z of [-1.61,1.61])col(air,s*(4.4+i*2.15),z,4.44,.24)
  air.box(s*7.9,4.68,0,8.3,.48,4.19,plaster)
 }
 let src=at(-25,-725,.11)
 src.box(0,2.64,0,11.7,5.76,10.9,'#e1be94')
 src.part('orb',0,5.63,0,11.67,5.33,10.79,slate);src.box(0,1.45,5.54,2.83,3,.22,bronze)
 for(let x of [-3,-1.85,1.85,3])col(src,x,6.75,4.53,.25)
 src.part('pyr',0,5.32,6.32,8,1.72,3.5,plaster)
 let clk=at(-116,353,.12)
 clk.box(0,.72,0,17,1.72,10,leaf,0,0,0,-.17)
 let now=new Date(Date.now()+10800000)
 clk.sign(0,2.46,4.84,15,2.69,now.toLocaleString('ru-RU',{timeZone:'UTC',day:'numeric',month:'long'}).toUpperCase(),'#fff3c9','#497442')
 for(let i=-5;i<=5;i++)for(let j=-3;j<=3;j++)clk.part('hedge',i*1.4,1.9+j*.21,j*1.31,1.52,.68,1.33,(i+j)%2?'#ca4649':'#f3d37e')
 fountain(at(-190,-278),8.6,true);fountain(at(-172,-303),3.5);fountain(at(122,584),4.3)
 gazebo(at(-269,48),2.46,3.61)
 cupola(at(1696,-3581),2.8)
 cable(studio,height);roses(studio,at)
}
const glass='#6d858e'
function rocks(o,size,gray=false,opening=false){
 const tint=gray?['#8e8477','#ada89c','#716959']:['#b37855','#b65c39','#98513c','#d9a171']
 for(let j=0;j<21;j++){
  const u=(j-10)*.28
  if(opening&&abs(u)<.85)continue
  let h=size*(.81+.42*cos(j*22))
  o.part('stone',size*u,h*.1,size*.18*sin(j*9),size*(.84+.4*cos(j*5)),h*1.6,size*1.34,tint[j%tint.length],j,j*.63)
 }
 if(opening){
  for(let i=0;i<24;i++){
   let a=i*PI/12
   o.part('stone',size*.84*cos(a),size*(.86+.84*sin(a)),0,size*.68,size*.69,size,tint[i%tint.length],a,a*.73)
  }
  for(let k of [-1,1])for(let i=0;i<6;i++)o.part('stone',k*size*(1.15+.28*i),size*(1.34-i*.13),0,size*.98,size*.77,size*1.17,tint[i%tint.length],i)
 }
}
function bird(p,s,clr){
 p.part('orb',0,s*.23,0,s*.39,s*.71,s*.47,clr)
 p.part('orb',0,s*.64,s*.08,s*.3,s*.32,s*.3,clr)
 p.part('spire',0,s*.58,.27*s,.14*s,.32*s,.14*s,gold,0,0,0,PI/2)
 for(let k of [-1,1]){
  p.part('orb',s*k*.59,s*.55,0,s*1.34,s*.29,s*.63,clr,0,.49*k)
  for(let j=0;j<6;j++)p.part('orb',s*k*(.79+.065*j),s*.81,s*(j-2.5)*.11,s*.88,s*.115,s*.121,clr,0,k*(.64-j*.056))
 }
}
function animal(o,s,c,long=false){
 o.part('orb',0,s*.64,0,s*1.61,s*.78,s*.71,c)
 for(let i of [-1,1])for(let k of [-1,1])o.part('orb',s*.5*k,s*.33,s*.25*i,s*.27,s*.78,s*.21,c,0,.18*k)
 let h=long?1.86:1.04
 o.rod(s*.54,s*.66,0,s*.86,s*h,0,s*.29,c)
 o.part('orb',s*.93,s*h,0,s*.66,s*.53,s*.49,c)
 if(long)o.rod(0,s*.56,0,-s*1.98,s*.22,0,s*.26,c)
 else for(let k of [-1,1])o.part('orb',s*.79,s*1.28,s*.15*k,s*.183,s*.21,s*.17,c)
}
// Surveyed pitch centres and bearings in the local metre grid.
const pitches=[
 [3307,134,-.276,313,83,44,true],
 [210,-2274,-1.305,-82,90,48,true],
 [354,-4664,-1.55,-146,83,44,true],
 [453,-4662,-1.55,-148,56,36,false],
 [3487,435,.126,330,56,36,false]
]
export function sportsGrade(x,z,y){
 if(!(x>3080&&x<3650&&z> -40&&z<590||x>65&&x<570&&z< -2120&&z> -4820))return y
 for(let [cx,cz,a,l,w,d] of pitches){
  let dx=x-cx,dz=z-cz
  if(abs(dx)>143||abs(dz)>143)continue
  let edge=max(abs(dx*cos(a)+dz*sin(a))-w,abs(dz*cos(a)-dx*sin(a))-d)
  if(edge<0&&y===null)return true
  if(edge<30&&y!==null)y+=(l-y)*min(1,(30-edge)/24)
 }
 return y
}
function sports(studio){
 const white='#edece0',rail='#9ea9b0',blue='#366292'
 for(let [cx,cz,a,l,w,d,track] of pitches){
  studio.level('land',2100)
  const o=studio.place(cx,l+.45,cz,a)
  const b=o.box
  b(0,-2.14,0,w*2,4.2,d*2,'#748159')
  function line(x,z,X,Z,r=.16,h=.18,c=white){o.rod(x,h,z,X,h,Z,r,c)}
  function oval(r,run,c,t,h){
   for(let s of [-1,1]){
    if(run)line(-run,s*r,run,s*r,t,h,c)
    for(let i=0;i<32;i++){
     let u=PI*i/32,v=PI*(i+1)/32
     line(s*(run+r*sin(u)),r*cos(u),s*(run+r*sin(v)),r*cos(v),t,h,c)
    }
   }
  }
  if(track){
   // Semicircular ends and parallel straights share the same tangents.
   for(let [r,c,h] of [[d-1,'#ae5240',0],[d-10,'#548151',.045]]){
    b(0,h-1,0,2*(w-d),2,2*r,c)
    for(let s of [-1,1])o.cyl(s*(w-d),h-1,0,2*r,2,c)
   }
   for(let i=0;i<=7;i++)oval(d-1.6-i*1.14,w-d,'#f1cbaf',.095,.06)
  }
  let f=track?49:51,g=track?29:32
  for(let i=0;i<14;i++)b(((i+.5)/7-1)*f,.05,0,f/7+.01,.13,2*g,i%2?'#50884c':'#598f53')
  line(0,-g,0,g);oval(9.15,0,white,.16,.18)
  for(let s of [-1,1]){
   let X=f*s
   line(-f,g*s,f,g*s);line(X,-g,X,g)
   for(let [u,v] of [[16.5,20.15],[5.5,9.16]]){
    let xx=X-s*u;line(xx,-v,xx,v)
    for(let t of [-1,1])line(X,t*v,xx,t*v)
   }
   for(let t of [-1,1]){
    b(X,1.42,t*3.66,.17,2.52,.17,white)
    o.rod(X,2.64,t*3.66,X+2*s,.2,t*3.66,.11,rail)
    if(!track)continue
    let x=s*(w-19),z=t*(d-4)
    o.cyl(x,11,z,.55,23,rail)
    for(let j=-2;j<=2;j++)for(let k=0;k<3;k++)b(x+j*.87,22+k*.84,z,.77,.71,.43,white,0,0,2)
   }
   b(X,2.64,0,.18,.18,7.5,white)
  }
  if(!track)continue
  studio.level('public',1800)
  if(cx===210||cx===3307){
   const lodge=o.frame(cx===210?31:-56,0,-d-13)
   lodge.box(0,1.2,0,cx===210?143:123,12,12,'#d7d9d4')
   for(let j=-15;j<=15;j++)for(let y of [1.9,5.2])lodge.box(j*3.79,y,6.1,3,2.1,.3,'#485d6d',0,0,1)
  }
  const stand=o.frame(0,0,-d-1)
  for(let j=0;j<7;j++){
   stand.box(0,j*.22-1,-j*.91,75,2+j*.44,.99,'#b3b5ac')
   for(let k=-4;k<=4;k++)stand.box(k*8.15,.38+j*.44,-j*.91,7.45,.54,.67,(j+k)%3?blue:'#b34a42')
  }
  for(let i=-5;i<=5;i++){
   stand.box(i*7.3,3.8,-6.4,.28,10,.28,rail)
   stand.rod(i*7.3,5,-6.4,i*7.3,8.7,2,.22,rail)
  }
  stand.box(0,8.73,-2,77,.38,12,'#e1e6e9')
 }
}
function postOffice(studio,at){
 // Main glazing looks north towards the roundabout on Pervomaisky.
 const p=at(-353.5,-537,-2.974),{box,part,cyl,rod,sign}=p
 const panel='#e7e4d7',edge='#c7d0cd',frame='#edece5',glass='#4c6176',trim='#486b91',base='#a79583'
 studio.level('public',1800)
 box(0,-.8,0,43.6,4.6,22,base)
 box(0,4.46,0,43,6.12,21.8,glass)
 box(0,7.44,1,44.7,1.02,25,panel)
 box(-3,15.46,-1.7,35,15.04,18.3,panel)
 box(-3,23.08,-1.7,35.42,.34,18.77,metal)
 for(let k=0;k<4;k++){
  const front=k%2===0,f=p.frame(0,0,0,k*PI/2),w=front?43:21.8,z=front?10.95:21.54
  let bays=front?26:13
  for(let i=0;i<=bays;i++)f.box(w*(i/bays-.5),4.34,z,.1,5.83,.13,edge)
  for(let j=0;j<5;j++)f.box(0,1.59+j*1.35,z,w,.09,.13,edge)
  const q=p.frame(-3,0,-1.7,k*PI/2),len=front?35:18.3,v=front?9.19:17.54,N=front?34:18
  for(let i=0;i<=N;i++){
   let x=len*(i/N-.5)
   if(i%2===0)q.box(x,15.61,v,.035,14.7,.045,edge)
   if(i===N)break
   for(let j=0;j<3;j++){
    const y=10.4+3.68*j,H=j===1?2.45:1.88
    q.box(x+len/N/2,y,v+.05,len/N-.083,H,.12,(i+j)%3?'#617793':'#4e637b',0,0,(i+2*j)%5===0?1:0)
    if(j===1)q.box(x+len/N/2,y+.68,v+.13,len/N,.061,.09,frame)
   }
  }
  for(let i=-2;i<=2;i++)q.box(i*len*.18,20.72,v+.04,.46,.24,.1,metal)
 }
 box(-19.1,16,-7,4.1,17.4,8.5,'#b2c4cd')
 for(let j=0;j<5;j++)box(-19.1,10.36+3.25*j,-2.66,3.54,1.91,.16,glass)
 for(let j=0;j<11;j++)box(0,1.34-j*.22,11.31+j*.45,43.8,.34,.51,base)
 for(let x of [-4,-2,0,2,4])box(x,3.04,11.18,1.88,2.77,.23,'#34536b',0,0,1)
 sign(1,7.5,13.55,11.32,1.2,'ПОЧТА РОССИИ','#f8fbff','#688bbc')
 sign(0,8.48,12.72,38,.96,'poste telegraphe telephone     ◇     почта телеграф телефон',trim,edge)
 for(let x of [-19,-10,-1,8,13])box(x,23.74,6.38,.13,1.57,.14,metal)
 box(-3,25.17,6.38,34,1.58,.44,edge)
 for(let x of [-14,3,10]){
  cyl(x,25,-2,.14,x===3?10:6,metal)
  part('orb',x,25.82,-1.62,1.05,1.1,.38,frame)
 }
 const clock=p.frame(3.75,16.89,8.06)
 clock.box(0,0,0,6.21,6.2,1.1,'#ae894c')
 for(let j=0;j<36;j++){
  const a=j*PI/18
  clock.rod(.24*sin(a),.24*cos(a),.57,2.89*sin(a),2.89*cos(a),.57,.22,['#ab7951','#e1bf76','#dec5a4'][j%3])
  if(j%3===0)clock.box(2.46*sin(a),2.46*cos(a),.72,.29,.7,.14,'#48382e',0,-a)
 }
 clock.rod(0,0,.91,-1.61,.71,.91,.17,'#352f2c')
 clock.rod(0,0,.95,1.86,-1.02,.95,.12,'#352f2c')
 clock.part('orb',0,0,1,.41,.41,.26,bronze)
 studio.level('trees',1100)
 for(let i=-3;i<=3;i++){
  const x=i*6.4
  cyl(x,.01,17,.19,4.33,bronze)
  part('orb',x,2.61,17,3.32,2.48,3.33,'#516831')
  part('orb',x-.61,3.2,17,2.1,1.52,2.48,'#678443')
 }
}
function district(studio,at){
 postOffice(studio,at)
 const cream='#eeeae1',silver='#b8c2c8',glass='#476579',red='#a53b2c'
 studio.level('public',1850)
 const c=at(-24,-1552,1.81)
 c.cyl(0,0,0,45,7,'#adaca1')
 c.cyl(0,7,0,44.9,10,glass)
 c.cyl(0,12,0,47,.9,cream)
 c.part('orb',0,12,0,46.6,22,46.6,silver)
 for(let j=0;j<48;j++){
  const p=c.frame(0,0,0,j*PI/24)
  for(let n=0;n<9;n++){
   let point=i=>[0,12+11.1*sin(i*PI/18),23.4*cos(i*PI/18)]
   p.rod(...point(n),...point(n+1),.115,'#edf2f2')
  }
  p.rod(0,1,21.8,0,11.9,23.5,.44,cream)
  p.box(0,7,22.53,2.52,6,.24,['#476c80','#5d8390','#41627c'][j%3],0,0,1)
  for(let y of [4,9.9])p.box(0,y,22.75,3,.18,.28,silver)
  if(j%2)p.rod(0,1,22.4,2.7,11.8,23,.34,cream)
 }
 c.cyl(0,23,0,6,1.2,'#90989c')
 c.box(0,3.8,23.4,24,.65,6,cream)
 for(let j=-4;j<=4;j++){
  c.box(j*2.35,1.46,22.8,2.17,3.78,1.3,glass,0,0,1)
  c.box(j*2.35+1.1,1.8,23.6,.19,3.8,.22,silver)
 }
 for(let j=0;j<6;j++)c.box(0,-.17*j,24+j*.54,25,1,.62,'#bab5a9')
 c.sign(0,4.76,26.48,22,1.55,'КИСЛОВОДСКИЙ ГОСУДАРСТВЕННЫЙ ЦИРК','#ffedac',red)
 for(let j=0;j<4;j++){
  let x=(j-1.5)*2.65
  c.box(x,21,13,.15,4,.2,silver)
 }
 c.sign(0,23.1,14.4,11.4,3.8,'Ц И Р К','#ffea91','#be2726')
 function block(x,z,a,w,d,h,floors,n,color=cream,ink=red){
  const o=at(x,z,a),b=o.box
  b(0,h/2-3,0,w,h+6,d,color)
  b(0,h,0,w+.7,.59,d+.7,silver)
  b(0,h+.3,0,w-1,.17,d-1,'#858d90')
  for(let side of [0,1,2,3]){
   let f=o.frame(0,0,0,side*PI/2),l=side%2?d:w,v=(side%2?w:d)/2
   let count=Math.floor(l/3.3),dx=l/count,dy=h/floors
   for(let j=0;j<count;j++){
    let u=(j+.5)*dx-l/2
    for(let i=0;i<floors;i++){
     let wide=!i&&n!=='АДМИНИСТРАЦИЯ'
     f.box(u,(i+.5)*dy,v+.04,dx*(wide?.91:.64),dy*(wide?.81:.61),.18,glass,0,0,1)
     f.box(u,(i+.5)*dy,v+.15,.09,dy*.78,.1,cream)
    }
    if(side%2===0)f.box(u+dx/2,h/2,v+.14,.29,h,.35,cream)
   }
   for(let i=1;i<floors;i++)f.box(0,i*dy,v+.1,l,.28,.46,cream)
  }
  b(0,3.29,d/2+1,w*.43,.46,3,cream)
  for(let j of [-1,1])b(j*w*.19,1.4,d/2+2,.26,4,.26,silver)
  if(n)o.sign(0,4.28,d/2+1.46,min(w*.68,18),1.81,n,cream,ink)
  return o
 }
 const a=block(-208.5,-1381,-1.315,56,15.4,17.4,5,'АДМИНИСТРАЦИЯ','#f0efea','#3c5a77')
 for(let j=-3;j<=3;j++)a.box(j*1.72,8.7,8.37,.46,17.2,1.21,cream)
 a.box(0,10.7,9,6.6,11.8,.27,'#e1ded2')
 a.part('orb',0,13,9.21,3.15,3.21,.4,'#a77c3f')
 a.rod(-.71,12.34,9.5,.65,13.7,9.5,.21,gold)
 a.rod(.24,14.01,9.5,1.05,13.2,9.5,.37,gold)
 for(let j=0;j<12;j++){
  const t=-.2+j*.24
  a.rod(-.95*cos(t),13.3-.92*sin(t),9.54,-.95*cos(t+.24),13.3-.92*sin(t+.24),9.54,.18,gold)
 }
 for(let s of [-1,1])for(let j=0;j<4;j++){
  let t=a.frame(s*23,0,11+j*5)
  t.cyl(0,1,0,.4,3,bronze)
  for(let k=0;k<3;k++)t.part('spire',0,3.5+k*1.6,0,4.7-k,6.8-k,4.7-k,'#35594d')
 }
 a.cyl(0,20,0,.14,6,metal)
 for(let j=0;j<3;j++)a.box(1.43,22.6-.57*j,0,2.9,.58,.09,[cream,'#24559b',red][j])
 for(let j=0;j<6;j++)a.box(0,-.19*j,10+j*.55,15,1,.61,'#98948d')
 for(let k of [-1,1])for(let i=0;i<4;i++){
  a.box(k*16,-.45,14+i*6,7,1,3.5,'#677f45')
  a.box(k*16,.14,14+i*6,5,.31,2,i%2?red:'#df9a52')
 }
 block(-400.5,-579,-1.272,54,19.5,11,3,'УНИВЕРМАГ','#e7d8bd','#574740')
 block(-700,-900.5,-2.564,44,21,11,3,'МИР','#e5c4a0','#96352f')
 const mall=block(-148,-1025,1.84,50,71,10,2,'СИТИ-ЦЕНТР','#cad0d0','#354452')
 mall.sign(-15,7.7,36,13,2.68,'М.Видео',cream,'#ce2635')
 mall.sign(13,7.7,36,17,2.68,'Перекрёсток',cream,'#398056')
 const fair=block(-428.5,538,-.955,29,10,5.75,1,'КИСЛОВОДСКАЯ ЯРМАРКА','#a54132',red)
 for(let k=-3;k<=3;k++)arched(fair,4*k,.05,5.39,3.28,4.04,cream,glass)
 fair.part('pyr',0,7,0,14,4.8,11,red)
 fair.part('orb',0,6.81,5.42,2.28,2.28,.3,cream)
 fair.rod(0,6.81,5.61,.14,7.64,5.61,.11,metal);fair.rod(0,6.81,5.61,-.58,6.6,5.61,.11,metal)
 const hotel=block(3384,287,-.304,162,28,21,6,'ВЕРШИНА 1240','#ddd9d2','#395d70')
 for(let i=-5;i<=5;i++)hotel.box(i*14,10.5,14.48,1.8,21,1,'#9b795d')
 block(3500,207,.595,64,18,11,2,'ЮГ СПОРТ','#cbd6db','#365782')
 const arena=at(3302,381,-.305)
 arena.box(0,1.42,0,52,16,87,'#d7dcdf')
 arena.part('orb',0,9.23,0,53,14,89,'#f2f4ef')
 for(let j=-6;j<=6;j++){
  const t=j*PI/27
  arena.box(sin(t)*26,9.22+cos(t)*7,0,.24,.31,88*cos(t),silver)
  for(let k of [-1,1])arena.box(k*26.1,6.42,j*6.37,.38,4,5.95,glass,0,0,1)
 }
 for(let [x,z] of [[3498,283],[3486,242]]){
  const court=at(x,z,-.283)
  court.box(0,-1.34,0,18,3.8,33,'#478479')
  court.box(0,.61,0,11,.16,24,'#4775a0')
  for(let s of [-1,1]){
   for(let w of [4.1,5.5])court.box(w*s,.72,0,.11,.08,24,cream)
   for(let l of [6.4,12])court.box(0,.72,l*s,11,.08,.11,cream)
  }
  court.box(0,1.39,0,13,.08,.08,cream)
  court.box(0,.73,0,.11,.08,12.8,cream)
  for(let j=-16;j<=16;j++)court.box(j*.39,1.06,0,.034,.72,.036,metal)
 }
 // The three market halls follow the long axes of their mapped footprints.
 for(let [x,z,w,d,label] of [[-809,-1069,31,89,'ОВОЩИ И ФРУКТЫ'],[-763,-1060,38,69,'МЯСО И СЫРЫ'],[-715,-1039,30,91,'ВЕЩЕВОЙ ПАВИЛЬОН']]){
  const h=at(x,z,.312)
  h.box(0,1.3,0,w,8,d,'#e6d3ab')
  for(let k of [-1,1]){
   h.box(k*w*.25,6.45,0,w*.524,.36,d+1.4,'#95a3a2',0,-k*.17)
   for(let j=-4;j<=4;j++)h.box(k*(w/2+.03),3.7,j*d/10,.24,1.8,d*.085,glass,0,0,1)
  }
  for(let j=-2;j<=2;j++)arched(h,j*w*.185,.08,d/2+.2,w*.16,4.76,cream,glass)
  h.box(0,3.8,d/2+1,w,.28,2.1,'#834234')
  h.sign(0,4.64,d/2+2.1,14,1.53,label,cream,'#7c3e30')
 }
 const snow=at(-277,-621,-.11)
 snow.box(0,3,0,17.8,11,17.7,'#e4e6e5')
 for(let j=0;j<4;j++){
  const face=snow.frame(0,0,0,j*PI/2)
  for(let h of [1.73,5.79]){
   for(let k=-4;k<=4;k++)face.box(k*1.94,h,8.94,1.83,3.16,.19,'#405f77',0,0,1)
   face.box(0,h+1.85,9,18.6,.27,.87,'#699bc0')
  }
 }
 snow.box(0,8.56,0,18.7,.32,18.7,silver)
 snow.sign(0,4.24,9.52,12,1.7,'СНЕЖИНКА','#f4faff','#2773a1')
 const sun=block(2436,10,-.143,21,10,5.8,1,'КРАСНОЕ СОЛНЫШКО','#a16e48','#783e2d')
 sun.part('pyr',0,7,0,23,3.5,12,'#694a3e')
 sun.box(0,-.8,7.8,21,2,5.6,'#a68463')
 for(let j=-4;j<=4;j++){
  sun.cyl(j*2.15,1,7.7,1.36,.1,cream);sun.cyl(j*2.15,.59,7.7,.13,.8,metal)
  for(let s of [-1,1])sun.box(j*2.15+s*.82,.64,7.7,.38,.84,.6,red)
  sun.box(j*2.15,.57,10.43,1.97,.78,.45,leaf)
 }
 studio.level('hotel',1850)
 const chess=block(64,567,1.64,41,17,14.4,4,'ШАХМАТНЫЙ ДОМИК','#edd6a0','#654534')
 chess.part('pyr',0,15.9,0,43,3.5,19,'#775345')
 for(let j=-4;j<=4;j++){
  arched(chess,j*4.4,.15,8.84,3.23,5.86,cream,glass)
  col(chess,j*4.4,10.8,6.3,.28,stone)
 }
 chess.box(0,6.52,9.92,42,.49,3.76,cream)
 chess.sign(0,6.91,11.86,16,1.52,'ШАХМАТНЫЙ ДОМИК',cream,'#654534')
 for(let j=0;j<8;j++)chess.box(0,-.15*j,11+j*.48,11,1.2,.52,stone)
 sports(studio)
}
function portraits(o,i){
 const patina='#514e41',dark='#383931',granite='#7d716b',b=o.box
 const ball=(x,y,z,w,h,d,c=patina)=>o.part('orb',x,y,z,w,h,d,c)
 const limb=(...v)=>o.rod(...v,.165,patina)
 let y
 if(i===41){
  for(let k=-2;k<=2;k++)o.part('stone',k*.63,.49,.12*sin(k),1.31,1.56-abs(k)*.29,1.73,'#a58468',k*.5)
  y=1.41
  for(let s of [-1,1]){
   limb(.16*s,y,0,.29*s,y-.11,.68)
   limb(.29*s,y-.11,.68,.33*s,y-.76,.81)
   ball(.33*s,y-.77,.9,.23,.18,.45)
   limb(.35*s,y+.65,0,.44*s,y+.18,.29)
   limb(.44*s,y+.18,.29,.26*s,y+.06,.57)
  }
  ball(0,y+1.18,.09,.54,.16,.53,dark)
  ball(0,y+1.12,.32,.41,.054,.31,dark)
 }else if(i===69){
  b(0,0,0,3.8,.34,1.9,granite)
  for(let j=0;j<5;j++)b(1.09,.77+j*.13,-.41,1.85,.1,.11,dark)
  b(1.09,.69,-.12,1.85,.12,.67,dark)
  for(let x of [.33,1.85])o.cyl(x,.47,-.15,.095,.57,patina)
  y=1.21
  for(let s of [-1,1]){
   limb(s*.15,y,0,s*.21,.24,s*.25)
   ball(s*.21,.25,s*.25+.1,.22,.17,.43)
  }
  limb(.34,y+.68,0,.58,y+.1,-.38)
  limb(-.34,y+.68,0,-.52,y+.23,.07)
  limb(-.52,y+.23,.07,-.13,y+.28,.38)
  animal(o.frame(-.18,y+.31,.34),.29,dark)
 }else{
  if(i===35){
   for(let j=0;j<4;j++)o.cyl(0,j*.22,0,4.7-j*.8,.32,granite)
   for(let j=0;j<24;j++)o.frame(0,0,0,j*PI/12).part('hedge',0,.19,3,.8,.67,.85,j%2?'#a84554':leaf)
   y=2.14
   b(.39,y+.38,.34,.47,.62,.18,dark)
   b(.39,y+.38,.45,.06,.33,.02,gold);b(.39,y+.44,.45,.22,.056,.02,gold)
   limb(-.31,y+.61,0,-.54,y+.29,.1);limb(-.54,y+.29,.1,-.68,y+.77,.3)
   limb(.32,y+.63,0,.45,y+.22,.31)
   ball(0,y+1.24,.03,.56,.47,.54)
  }else{
   b(0,.1,0,3.23,.42,1.9,granite)
   for(let s of [-1,1]){
    b(s*.58,.97,0,1.21,1.49,1.18,dark,s*.16)
    o.cyl(s*1.17,.98,.44,.33,1.53,patina)
   }
   o.sign(0,1,.75,1.5,.34,'1918   —   2008','#d1bc88',dark)
   y=2.82
   for(let s of [-1,1])limb(s*.33,y+.63,0,s*.45,y-.27,.16)
  }
  o.part('cup',0,y-.48,0,.74,1.48,.61,patina,0,0,0,PI)
  ball(0,y+.87,.19,.28,.46,.24,dark)
 }
 o.part('cup',0,y+.33,0,.72,.92,.49,patina)
 ball(0,y+1,.04,.39,.5,.4);ball(0,y+1.12,-.02,.405,.34,.4,dark)
 ball(0,y+1,.245,.09,.14,.12)
}
function monument(o,i){
 if(i===14){
  o.box(0,.1,0,6,.47,3.8,slate)
  for(let k of [-1,1]){
   o.box(2.12*k,2.52,-.72,.92,5.34,.83,'#999a95')
   o.box(1.48*k,5.73,-.72,2.2,1.26,.83,'#999a95')
   o.box(.66*k,6.75,-.72,1.1,.78,.83,'#999a95')
   o.rod(.35*k,2.2,0,.47*k,1.67,.17,.22,bronze)
   o.rod(.47*k,1.67,.17,.02*k,1.84,.4,.19,bronze)
  }
  o.box(0,7.23,-.72,2.42,.28,.84,'#999a95')
  o.box(0,4.76,-.72,3.52,.71,.83,'#999a95')
  o.sign(0,4.77,-.27,3.4,.51,'МЕДИКАМ-ГЕРОЯМ','#f3d683','#737778')
  o.part('cup',0,1.29,0,1.13,2.12,.73,bronze,0,0,0,PI)
  o.part('orb',0,2.62,0,.51,.63,.54,bronze)
  o.part('orb',0,2.83,-.06,.62,.34,.65,bronze)
  return
 }
 if(i===107){
  for(let k of [-1,1]){
   o.box(k*.95,.28,0,.1,.76,.62,metal)
   o.rod(k*.15,.66,0,k*.22,.68,.49,.21,bronze)
   o.rod(k*.22,.68,.49,k*.23,.11,.58,.18,bronze)
   o.rod(k*.28,1.25,0,k*.39,.86,.27,.15,bronze)
   o.rod(k*.39,.86,.27,k*.16,.85,.58,.14,bronze)
  }
  o.box(0,.52,0,2.32,.14,.67,metal)
  o.box(0,.96,-.31,2.32,.58,.1,metal)
  o.part('cup',0,1,0,.67,.85,.46,bronze)
  o.part('orb',0,1.55,0,.39,.5,.4,bronze)
  o.cyl(0,1.72,0,.67,.06,bronze);o.cyl(0,1.81,0,.43,.18,bronze)
  o.part('box',0,.82,.59,.79,.05,.53,'#998368',0,0,0,.27)
  return
 }
 if([35,41,52,69].includes(i))return portraits(i===69?o.frame(0,0,0,1.94):o,i)
 let high=[0,5,14,16,42,43,51,55,63].includes(i),bust=[1,2,6,11,40,45,47,48].includes(i),c=i%3?bronze:'#736f66'
 let h=high?1.3:bust?2.16:1.25
 for(let j=0;j<3;j++)o.box(0,j*.18,0,(high?6:3.3)-j*.36,.24,(high?4.6:2.7)-j*.3,stone)
 o.box(0,h/2+.42,0,1.56,h,1.38,metal)
 o.box(0,h*.57+.52,.71,.83,.44,.063,gold)
 if(high){
  o.part('pyr',0,5,0,2.1,10,1.9,i===16?'#dce1e3':stone)
  if(i===16)for(let k=-1;k<=1;k++)bird(o.frame(k*1.81,10.96-abs(k)*1.32,0,-.8),1.24,'#edeae1')
  if(i===0)o.box(0,2.43,-1,12,4,.65,metal)
  return
 }
 let seated=i===15,base=h+.45
 if(seated){o.box(0,base,0,3,.32,1,bronze);animal(o.frame(1.43,0,.51),.7,bronze)}
 if(!bust)for(let j of [-1,1]){
  o.rod(.17*j,base,.03,.21*j,base+1.09,seated?-.75:.01,.28,c)
  o.part('orb',.2*j,base,.18,.33,.23,.54,c)
 }
 let y=bust?base:base+1.1
 let body=o.frame(0,y,seated?-.67:0)
 body.part('cup',0,.56,0,.91,1.16,.52,c)
 body.part('orb',0,1.41,.03,.57,.72,.56,c)
 body.part('orb',-.01,1.63,-.04,.59,.37,.57,c)
 if(i===64){
  body.part('cup',0,.03,0,1.03,1.36,.63,c,0,0,0,PI)
  body.rod(-.38,.95,0,-.62,.49,.16,.19,c)
  body.rod(-.62,.49,.16,-.71,1.14,.36,.19,c)
  body.rod(.38,.95,0,.48,.12,.19,.19,c)
  return
 }
 for(let j of [-1,1])body.rod(j*.39,.96,0,j*(i%2?.54:.64),bust?.35:.02,i%3?.18:.46,.21,c)
}
// Coordinates are local to the front elevation. Positive z faces the viewer.
function arched(o,x,y,z,w,h,trim,glass,point=false){
 const r=w/2,H=h-r
 o.box(x,y+H/2,z,w,H,.16,glass)
 for(let s of [-1,1]){
  o.box(x+s*r,y+H/2,z+.05,.16,H,.23,trim)
  for(let i=0;i<12;i++){
   let a=i*PI/24,b=(i+1)*PI/24
   const rise=t=>r*(point?.52*sin(t)+.48*t*2/PI:sin(t))
   const run=t=>s*r*(point?.85*cos(t)+.15*(1-t*2/PI):cos(t))
   o.rod(x+run(a),y+H+rise(a),z+.06,x+run(b),y+H+rise(b),z+.06,.17,trim)
   const top=rise(b)
   if(s===1)o.box(x,y+H+(rise(a)+top)/2,z,2*abs(run((a+b)/2)),top-rise(a)+.02,.17,glass)
  }
 }
 o.box(x,y+h/2,z+.1,.085,h,.1,trim)
 for(let v of [.43,1])o.box(x,y+H*v,z+.1,w,.1,.1,trim)
 o.box(x,y,z,w+.45,.15,.36,trim)
}
// Kursaal. The long west wall supplies the local north/south axis of footprint 286.
function kursaal(studio,height){
 const base=-38.15,site=studio.place(-55,base,-164,-.321)
 const brick='#deaf70',stone='#edc892',band='#b78550',cap='#714c39',pane='#3b4a52',silver='#a7b3ba',zinc='#65737b',dark='#37322c'
 studio.level('public',1850)
 function block(x,z,w,d,h,colour=brick){
  const q=site.frame(x,0,z)
  q.box(0,h/2-2,0,w,h+4,d,colour)
  for(const [y,t,e,c] of [[-.61,2.1,.29,'#93765c'],[.58,.22,.35,stone],[h-1.11,.16,.28,band],[h-.52,.4,.48,stone],[h-.21,.17,.74,cap],[h,.27,.87,stone]])q.box(0,y,0,w+e,t,d+e,c)
  return q
 }
 function arch(q,x,y,z,w,h,door=false){
  arched(q,x,y,z,w,h,door?cap:stone,door?'#352826':pane)
  const r=w*.5,cy=y+h-r
  for(let j=0;j<11;j++){
   const a=(j+.5)*PI/11
   q.box(x+(r+.19)*cos(a),cy+(r+.19)*sin(a),z+.11,j===5?.65:.39,.245,.21,j%2?stone:'#d0a063',0,a)
  }
  for(const s of [-1,1]){
   q.box(x+s*(r+.18),y+(h-r)/2,z+.04,.29,h-r,.22,brick)
   q.box(x+s*(r+.17),cy,z+.13,.59,.22,.39,stone)
  }
  if(door){
   for(const s of [-1,1])q.box(x+s*w*.25,y+1,z+.13,w*.4,1.67,.08,'#624232')
  }else q.box(x,y+(h-r)*.74,z+.12,w,.079,.1,stone)
 }
 function cornice(f,w,y,z){
  for(let j=0;j<w-.2;j+=.63)f.box(j-w*.5+.35,y,z,.27,.4,.36,stone)
  f.box(0,y-.31,z,w,.105,.28,band)
 }
 function railing(q,w,y,z){
  q.box(0,y,z,w,.29,.4,stone)
  q.box(0,y+1.02,z,w,.14,.41,stone)
  let n=Math.ceil(w/.42)
  for(let i=0;i<=n;i++){
   let x=w*(i/n-.5)
   q.cyl(x,y+.51,z,i%6===0?.28:.12,.98,stone)
   q.part('cup',x,y+.47,z,.22,.54,.22,stone)
  }
 }
 function mansard(q,w,h,y,pattern){
  q.part('mansard',0,y+h*.5,0,w,h,w,silver)
  q.box(0,y+h,0,w*.71,.28,w*.71,zinc)
  q.box(0,y+h+.19,0,w*.74,.13,w*.74,silver)
  for(let j=0;j<4;j++){
   const p=q.frame(0,y,0,j*PI/2)
   p.rod(-w/2,0,w/2,-.33*w,h,.33*w,.16,zinc)
   if(pattern){
    // Clip diagonal standing seams to the tapered faces of the towers.
    for(let s of [-1,1])for(let i=-9;i<=9;i++){
     let a=i*w/9,t0=max(0,(-w/2-a)/(.8*w-.17*w)),t1=min(1,(w/2-a)/(.8*w+.17*w))
     if(t1<=t0)continue
     const v=t=>[s*(a+t*.8*w),h*t,w*(.5-.17*t)+.028]
     p.rod(...v(t0),...v(t1),.039,zinc)
    }
   }
   p.box(0,.84,w*.48,2.12,1.9,.81,stone)
   p.part('pyr',0,2.15,w*.48,2.58,.89,1.31,zinc)
   p.part('cyl',0,.78,w*.48+.45,1.03,.15,1.03,dark,0,0,0,PI/2)
  }
  q.cyl(0,y+h+1.12,0,.082,2.38,dark)
 }
 // Main hall and the pitched roofs behind the entrance.
 const long=block(-8,-2,24,80,13.8)
 long.part('pyr',0,15.77,0,25,3.8,81,zinc)
 const hall=block(-7,-1,22.6,37,17.4)
 hall.part('pyr',0,19.5,0,23,4.2,38,'#748087')
 for(const s of [-1,1]){
  const side=long.frame(s*12,0,0,-s*PI/2)
  for(let j=-9;j<=9;j++){
   if(s>0){
    if(abs(j)>=4&&abs(j)<=8)arch(side,j*4,9.16,.11,1.97,3.29)
    continue
   }
   arch(side,j*4,1.2,.1,1.62,3.81)
   arch(side,j*4,6.54,.1,1.92,4.97)
   side.box(j*4-1.92,6.71,.11,.52,12.69,.55,stone)
  }
  const upper=hall.frame(s*11.37,0,0,-s*PI/2)
  for(let j=-4;j<=4;j++){
   upper.part('cyl',j*3.86,16,.065,.98,.18,.98,stone,0,0,0,PI/2)
   upper.part('cyl',j*3.86,16,.17,.72,.16,.72,pane,0,0,0,PI/2)
  }
  const end=hall.frame(0,0,s*18.6,s>0?0:PI)
  for(let j=-2;j<=2;j++)arch(end,j*3.86,14,.12,1.43,2.34)
 }
 const lobby=block(3,-1,9,16.4,13.6)
 const front=lobby.frame(4.5,0,0,-PI/2)
 front.part('cyl',0,13.69,-3.77,8.05,16.45,8.05,silver,0,PI/2,0,0)
 front.box(0,14.52,.08,16.41,1.83,.52,brick)
 for(let j=-2;j<=2;j++){
  const x=j*2.99
  arch(front,x,.8,.18,1.83,4.18,true)
  arch(front,x,6.1,.18,1.95,4.63)
  if(j<2){
   const u=x+1.49
   front.part('cyl',u,10.64,.27,.87,.19,.87,band,0,0,0,PI/2)
   front.part('cyl',u,10.64,.39,.61,.12,.61,stone,0,0,0,PI/2)
   for(let k=0;k<8;k++)front.box(u+.56*cos(k*PI/4),10.64+.56*sin(k*PI/4),.27,.32,.13,.14,stone,0,k*PI/4)
  }
  front.box(x,14.94,.39,1.5,.7,.21,stone)
  if(abs(j)<2)front.part('cyl',x,16.08,-.32,1.16,.5,1.16,dark,0,0,0,PI/2)
 }
 for(let y of [5.43,11.99,13.43,15.32])front.box(0,y,.27,16.62,.21,.56,stone)
 cornice(front,16,12.91,.37)
 front.box(0,5.63,1.5,9.52,.46,3.12,'#c59572')
 railing(front,9.55,5.9,2.96)
 for(let s of [-1,1]){
  railing(front.frame(4.69*s,0,1.49,PI/2),2.95,5.9,0)
  const t=block(.62,-1+11.89*s,9.3,7.77,18.3)
  for(let j=0;j<4;j++){
   const f=t.frame(0,0,0,j*PI/2),w=j%2?7.77:9.3,z=j%2?4.7:3.96
   arch(f,0,.96,z,1.91,3.66)
   arch(f,0,6.14,z,2.53,5.19)
   for(let u of [-1.87,0,1.87])arched(f,u,12.76,z,.81,2.53,band,pane,true)
   cornice(f,w,17.4,z+.18)
   for(let k=-1;k<=1;k++)f.box(k*2.33,18.54,z-.24,1.02,.91,.7,brick)
  }
  mansard(t,7.68,6.11,18.61,true)
 }
 // Transverse halls, lower gallery and corner pavilions.
 for(const s of [-1,1]){
  const wing=block(15.7,s*26,26.1,21.4,8.23,'#e3b77f')
  wing.box(0,8.43,0,26.7,.18,22.1,'#904a36')
  wing.box(0,8.54,0,25.9,.09,21.32,'#958b7e')
  for(let j=-8;j<=8;j++)wing.box(j*1.46,8.61,0,.053,.08,21.3,'#b3a896')
  const outer=wing.frame(13.13,0,0,-PI/2)
  for(let k=-2;k<=2;k++)arch(outer,k*3.92,1.35,.1,1.81,4.43)
  for(const side of [-1,1]){
   const f=wing.frame(0,0,side*10.79,side>0?0:PI)
   for(let j=-3;j<=3;j++)arch(f,j*3.62,1.33,.12,1.67,4.36)
   cornice(f,26,7.44,.15)
   for(let i=-3;i<=3;i++){
    f.box(i*4,8.94,0,.56,1.12,.62,brick)
    f.box(i*4,9.57,0,.66,.16,.7,cap)
   }
   for(let k=0;k<2;k++)f.box(0,8.85+.43*k,0,24,.065,.09,dark)
  }
  const pavilion=block(-3,s*40,30,10.8,13.46)
  pavilion.part('pyr',0,15.06,0,31,3.12,11.59,zinc)
  const wall=pavilion.frame(0,0,s*5.45,s>0?0:PI)
  for(let j=-3;j<=3;j++){
   arch(wall,j*4.05,1,.1,1.76,3.63)
   arch(wall,j*4.05,6,.1,1.88,5.34)
  }
  for(let j=-2;j<=2;j++)arch(pavilion.frame(-15.13,0,0,PI/2),j*1.93,6.42,.09,1.05,4.6)
  const turret=block(8,s*39,8.45,8.41,14.62)
  mansard(turret,8.43,4.46,14.7,false)
  for(let k=0;k<3;k++){
   let f=turret.frame(4.26,0,0,-PI/2)
   arch(f,(k-1)*2.5,9,.11,1.33,3.67)
  }
 }
 const south=block(18.14,42.59,15.89,12.64,9.82)
 south.part('pyr',0,11.14,0,16.71,2.47,13.28,zinc)
 const east=south.frame(8,0,0,-PI/2)
 for(let j=-1;j<=1;j++)arch(east,j*3.6,1.52,.11,1.94,5.86)
 for(let j=-2;j<=2;j++)arch(south,j*2.93,1.5,6.4,1.65,5.81)
 // Three terraces span the grade from the concert hall to Vokzalnaya.
 const paving='#ccbba4',edge='#f3dfc5',iron='#343c3c'
 const court=site.frame(0,0,-1,-PI/2)
 function slab(q,x,y,z,w,d,c){q.box(x,y-1.42,z,w,2.84,d,c)}
 function lamp(q,x,y,z){
  studio.level('lamps',880)
  const t=q.frame(x,y,z)
  t.cyl(0,2.32,0,.129,4.64,iron)
  t.cyl(0,.51,0,.36,1.02,iron)
  for(const s of [-1,0,1]){
   const h=s?4.13:4.84
   t.rod(0,3.54,0,s*.68,h,0,.08,iron)
   t.part('orb',s*.68,h+.23,0,.49,.59,.49,plaster,0,0,2)
   t.cyl(s*.68,h+.54,0,.36,.065,iron)
  }
  studio.level('land',1000)
 }
 function planter(q,x,y,z,w,d,tree){
  const t=q.frame(x,y,z)
  t.box(0,.26,0,w,.56,d,stone)
  t.box(0,.58,0,w-.32,.11,d-.32,'#486331')
  studio.level('trees',1100)
  for(let i=0;i<12;i++){
   const a=i*PI/6
   t.part('hedge',.34*w*sin(a),.78,.34*d*cos(a),.74,.44,.74,i%3?'#ae4851':'#fff3d4')
  }
  if(tree){
   t.cyl(0,2.42,0,.29,4.16,'#65432e')
   for(let j=0;j<4;j++)t.part('spire',0,4.55+j*1.5,0,4.23-.67*j,6.42-j*.46,4.23-.67*j,j%2?'#325442':'#294a38')
  }
  studio.level('land',1000)
 }
 studio.level('land',1100)
 slab(court,0,-.32,19.5,30.5,24,paving)
 for(let k=0;k<8;k++)slab(court,0,.84-k*.15,8.07+k*.45,17.22,.47,edge)
 for(let k=-3;k<=3;k++)court.box(k*4,-.301,21.55,.14,.037,19.76,'#977e67')
 for(let z of [12,16,20,24,28,31])court.box(0,-.299,z,30,.04,.16,'#997966')
 for(let s of [-1,1]){
  lamp(court,s*8,-.32,12.58)
  lamp(court,s*9,-.32,28)
  for(let z of [14,21,28])planter(court,s*12.33,-.32,z,3.82,4.54,z!==21)
  for(let z of [17,24]){
   const b=court.frame(s*9.39,-.32,z,PI/2)
   b.box(0,.54,0,2.88,.17,.59,'#804931')
   b.box(0,1,s*.31,2.88,.53,.12,'#804931')
   for(let x of [-1,1])b.box(x,.25,0,.13,.5,.5,iron)
  }
 }
 for(let k=0;k<7;k++)slab(court,0,-.44-.15*k,31.72+k*.34,25,.36,edge)
 // Keep the cross street open. Steps and flanking beds start beyond its far kerb.
 for(let k=0;k<30;k++){
  const z=37+k*.54,y=-1.17-k*.128
  slab(court,0,y,z,14.4,.56,k%5===0?edge:paving)
  for(let s of [-1,1]){
   slab(court,7.53*s,y+.43,z,.73,.56,stone)
   if(k%2===0)court.cyl(s*7.53,y+.94,z,.132,1.03,edge)
   court.box(s*7.53,y+1.47,z,.34,.15,.57,edge,0,0,0,.232)
  }
 }
 for(let s of [-1,1]){
  for(let k=0;k<12;k++){
   let x=s*(10.44+4.04*(k%6)),z=k<6?39.54:47.23
   let [wx,,wz]=court.world(x,0,z),y=height(wx,wz)-base+.19
   const t=court.frame(x,y,z)
   t.box(0,-.69,0,4.08,2.38,7.81,paving,0,0,0,.255)
   if(k%3===0)lamp(court,x,y+.51,z)
   else if(k%3===1)planter(court,x,y+.51,z,3.21,3.8,true)
  }
 }
}
function station16(studio,height){
 const wall='#e9d8c8',trim='#fff1cd',roof='#647079',window='#30414c',iron='#b08556'
 studio.level('public',1850)
 const o=studio.place(12,height(12,-210),-210,1.269)
 // Forecourt, access paving and four lanterns terminate at the station clock.
 o.box(4,-.17,11.3,87,1.19,16.3,'#c7b9a4')
 for(let x of [-32,-12,9,29]){
  const lamp=o.frame(x,0,17)
  lamp.cyl(0,2.4,0,.15,4.6,metal)
  lamp.cyl(0,.84,0,.39,1.1,metal)
  for(const s of [-1,1]){
   lamp.rod(0,3.8,0,.68*s,4.51,0,.084,metal)
   lamp.part('orb',s*.68,4.72,0,.53,.58,.53,plaster,0,0,2)
  }
 }
 for(let [x,w,h,d] of [[-25,28,8,7],[1,24,9,9],[26,26,10,16]]){
  const block=o.frame(x,0,d/2-4.5)
  block.box(0,h/2-1,0,w,h+2,d,wall)
  for(const [v,t,c] of [[.7,1.4,'#a8927a'],[h-.8,.25,trim],[h,.45,trim]])block.box(0,v,0,w+.34,t,d+.42,c)
  block.part('pyr',0,h+1,0,w+.62,1.8,d+.6,roof)
  for(let s of [-1,1]){
   const face=block.frame(0,0,s*d/2,s===1?0:PI)
   for(let j=0;j<7;j++){
    const u=(j-3)*w/7
    arched(face,u,1.37,.1,2.1,h-2.85,trim,window)
    face.box(u-w/14,h/2,.12,.43,h,.46,trim)
    face.box(u,h-.4,.15,1.87,.34,.23,'#c7af91')
    if(j%2===0)face.box(u,h+.49,0,1.2,.95,.73,trim)
   }
  }
 }
 const front=o.frame(1,0,-4.76,PI)
 front.box(0,5.55,0,10,11.1,1.36,wall)
 arched(front,0,.92,.79,5.6,7.92,trim,window)
 for(let s of [-1,1]){
  front.box(4.7*s,5.56,.7,.76,11.17,.82,trim)
  front.rod(5.35*s,11.11,.8,0,13.4,.8,.42,trim)
  for(let i=0;i<9;i++)front.box(s*(i+.5)*.54,11.02+(9-i)*.112,0,.56,(9-i)*.225,1.46,wall)
 }
 front.sign(0,10.05,.87,8.35,1.15,'КИСЛОВОДСК','#6e4733',trim)
 const end=o.frame(39,0,3.55,-PI/2)
 for(let x of [-5,0,5])arched(end,x,1,.15,3.67,7.8,trim,window)
 for(let s of [-1,1]){
  let tower=o.frame(34,0,3.5+s*7)
  tower.box(0,5.61,0,5.1,11.24,4.55,wall)
  tower.box(0,11.32,0,5.49,.49,4.94,trim)
  if(s<0){
   tower.cyl(0,11.86,0,5.32,.81,roof)
   tower.part('orb',0,12.12,0,5.43,5.31,5.43,roof)
   for(let i=0;i<12;i++){
    const q=tower.frame(0,0,0,i*PI/6)
    for(let j=0;j<6;j++){
     let a=j*PI/12,b=a+PI/12
     q.rod(0,12.12+2.7*sin(a),2.74*cos(a),0,12.12+2.7*sin(b),2.74*cos(b),.08,'#a1a99d')
    }
   }
  }else tower.part('pyr',0,13.85,0,5.52,4.9,5.03,roof)
  tower.cyl(0,15,0,.13,4,iron)
 }
 const plaza=o.frame(46,0,0)
 plaza.box(0,-.21,0,14.2,1.67,28,'#b4a895')
 for(let i=0;i<7;i++)plaza.box(i*1.88-6,.64,0,.16,.03,28,trim)
 const clock=o.frame(48,0,5)
 clock.box(0,7,0,3.74,16,3.74,wall)
 clock.box(0,16.3,0,5.46,5.3,5.46,trim)
 clock.part('pyr',0,20.55,0,6.32,3.55,6.32,'#66543e')
 clock.cyl(0,23,0,.12,3,iron)
 for(let i=0;i<4;i++){
  const q=clock.frame(0,0,0,i*PI/2)
  q.box(0,16.4,2.75,3.49,3.49,.24,roof)
  q.part('cyl',0,16.4,2.94,3,.18,3,'#fff7e2',0,0,0,PI/2)
  q.rod(0,16.4,3.07,.89,17,3.07,.14,window)
  q.rod(0,16.4,3.08,-.64,16.94,3.08,.14,window)
  q.box(0,11.6,1.89,1.19,3,.14,window)
 }
 // Copper-coloured lattice braces, lights and standing seams above the main platform.
 studio.level('public',1050)
 for(let i=-13;i<6;i++){
  const q=o.frame(i*7.5,0,-11)
  const [x,,z]=q.world(0,0,0),dy=height(x,z)-height(12,-210)
  const p=q.frame(0,dy,0)
  p.box(0,.15,0,7.53,1.56,12,'#bfb5a7')
  p.box(0,.953,-5.26,7.52,.045,.24,'#f2cd56')
  p.box(0,.958,-5.85,7.52,.05,.29,plaster)
  p.cyl(0,3.71,0,.21,5.94,iron)
  p.cyl(0,1.46,0,.42,1.1,slate)
  for(let s of [-1,1]){
   p.rod(0,4.6,0,0,6.43,4.95*s,.155,iron)
   p.rod(0,4.97,0,3.66*s,6.45,0,.145,iron)
   p.box(0,6.73,2.54*s,7.55,.18,5.23,'#82837b',0,0,0,.097*s)
   p.box(0,6.43,5.12*s,7.54,.35,.17,'#dbc19b')
   p.box(0,6.09,s*2.83,1.41,.11,.29,plaster,0,0,2)
  }
  for(let n=0;n<5;n++)for(const s of [-1,1]){
   p.box(n*1.5-3,6.84,s*2.54,.058,.068,5.23,'#b1aa94',0,0,0,s*.097)
  }
  if(i%4===0){
   const board=p.frame(0,0,-2.7,-PI/2)
   board.box(0,5.41,0,3.2,1.06,.12,'#233c60')
   board.sign(0,5.41,.08,3.14,.86,'Кисловодск',plaster,'#233c60')
  }
  if(i%3===0)p.box(1.7,1.39,1,2.53,.67,.67,'#7d5140')
 }
}
function temples16(studio,height,church){
 const ivory='#f8f2e4',trim='#fffef8',shadow='#cfc4ae',window='#384655',gilt='#ecb74a',roof='#55616b'
 studio.level('public',2350)
 function dome(o,r,h,isChurch){
  const drum=r*.97
  o.cyl(0,h/2,0,drum*2,h,ivory)
  for(let y of [.23,h-.49,h])o.cyl(0,y,0,2.07*r,.33,shadow)
  for(let i=0;i<12;i++){
   let f=o.frame(0,0,0,i*PI/6)
   f.box(0,h*.53,drum,.229*r,.56*h,.13,window)
   f.part('orb',0,h*.81,drum,.23*r,.23*r,.17,window)
   f.box(.226*r,h*.51,drum,.14,h*.78,.19,trim)
  }
  o.cyl(0,h+.3,0,2.06*r,.58,gilt)
  o.part('orb',0,h+.46,0,r*2,r*1.94,r*2,gilt)
  for(let k=0;k<16;k++){
   let f=o.frame(0,0,0,k*PI/8)
   for(let j=0;j<6;j++){
    const a=PI*j/12,b=a+PI/12
    f.rod(0,h+.46+r*sin(a),r*cos(a),0,h+.46+r*sin(b),r*cos(b),.076,'#ffde81')
   }
  }
  let y=h+r+.4
  o.cyl(0,y+r*.25,0,.146,r*.65,gilt)
  o.part('orb',0,y+.24,0,.64,.65,.64,gilt)
  if(isChurch){
   o.box(0,y+r*.5,0,.16,r,.16,gilt)
   for(let [v,w] of [[.72,.5],[.9,.27],[.43,.34]])o.box(0,y+r*v,0,r*w,.141,.15,gilt,PI/2,v===.43?.3:0)
  }else{
   const q=o.frame(0,y+r*.65,0)
   for(let i=0;i<12;i++){
    const a=.74+i*.4,b=a+.4
    q.rod(.13*r*cos(a),.13*r*sin(a),0,.13*r*cos(b),.13*r*sin(b),0,.13,gilt)
   }
  }
 }
 if(church){
 const c=studio.place(-239,height(-239,712),712,.05,1.2,cathedralSDF)
 c.box(0,-.55,0,35,3.8,32,'#b4a592')
 c.box(0,9,0,27,17,27,ivory)
 for(let x of [-9.2,9.2])for(let z of [-9.2,9.2]){
  const q=c.frame(x,0,z)
  q.box(0,10,0,9,20,9,ivory)
  q.box(0,20,0,9.4,.62,9.4,roof)
  dome(q.frame(0,20.23,0),3.29,5.83,true)
 }
 for(let side=0;side<4;side++){
  const q=c.frame(0,0,0,side*PI/2)
  q.box(0,10.05,9,14,20.1,17,ivory)
  q.part('cyl',0,19.92,9,14.4,17.41,14.4,roof,0,0,0,PI/2)
  q.part('cyl',0,19.92,17.77,13.63,.32,13.63,ivory,0,0,0,PI/2)
  for(let j=0;j<24;j++){
   let a=j*PI/24,b=a+PI/24
   for(let r of [5.74,6.53])q.rod(r*cos(a),19.91+r*sin(a),17.99,r*cos(b),19.91+r*sin(b),17.99,.33,r>6?trim:shadow)
  }
  for(const s of [-1,1]){
   q.box(s*6.37,10,17.56,1,20,.77,trim)
   q.box(s*5.73,10,17.57,.26,20,.33,shadow)
   arched(q,s*10.31,7,13.79,2.14,9.21,shadow,window)
   q.box(s*13.4,9.93,13.65,.85,19.76,.66,trim)
  }
  for(let s of [-1,1])for(let i=0;i<3;i++){
   q.cyl(s*(3.25+i*.42),4.94,17.92,.37,7.26,ivory)
   q.cyl(s*(3.25+i*.42),8.51,17.92,.5,.36,shadow)
  }
  for(let k=-1;k<=1;k++)arched(q,k*3.1,11,17.98,1.77,k?8.2:10,shadow,window)
  for(let j=0;j<18;j++){
   const a=j*PI/18,b=a+PI/18
   q.rod(4.44*cos(a),8.38+2.55*sin(a),17.99,4.44*cos(b),8.38+2.55*sin(b),17.99,.26,shadow)
  }
  arched(q,0,1.38,17.8,5.51,7.53,shadow,'#684938')
  for(let k=0;k<7;k++)q.box(0,-.9+k*.1,20.93-k*.46,9.2,2.2+.2*k,.59,shadow)
 }
 c.box(0,24,0,12,5.6,12,ivory)
 dome(c.frame(0,26.8,0),5.24,7.41,true)
 // Three enamel icon panels in the tympana.
 for(let side of [0,1,2]){
  const f=c.frame(0,0,0,side*PI/2)
  f.part('orb',0,22.43,18.02,4.9,4.9,.21,gilt)
  f.part('orb',0,22.43,18.11,4.51,4.51,.2,'#315675')
  f.part('orb',0,22.87,18.2,2.14,2.14,.16,'#dfb14f')
  f.part('orb',0,22.7,18.28,1.47,1.72,.16,'#b78961')
  f.part('orb',0,21.42,18.25,2.78,1.33,.2,'#925245')
 }
 return
 }
 const m=studio.place(-453,height(-453,604),604,.71)
 const sand='#dec9a3'
 m.box(0,6,0,20,15,20,sand)
 for(let i=0;i<4;i++){
  const q=m.frame(0,0,0,i*PI/2)
  q.box(0,6,10,11,15,5.4,'#e6d3b1')
  for(let y of [1.36,12.41,13.47])q.box(0,y,10,11.63,.41,6.02,ivory)
  for(let s of [-1,1]){
   arched(q,s*7.52,3,10.11,2.21,7.88,trim,window,true)
   q.box(s*5.24,6.88,12.75,.59,12.5,.51,ivory)
   const tower=q.frame(s*4.85,13.65,12)
   tower.cyl(0,.6,0,1.47,1.46,ivory)
   tower.part('orb',0,1.42,0,1.66,1.76,1.66,gilt)
   tower.cyl(0,2.49,0,.083,1,gilt)
  }
  if(!i){
   arched(q,0,1.56,12.87,7.53,10.28,trim,window,true)
   for(let j=-2;j<=2;j++){
    const H=8.69-abs(j)*.67
    q.box(j*1.12,1.58+H/2,13.03,.095,H,.1,ivory)
   }
   for(let j=0;j<4;j++)q.box(0,3.1+1.6*j,13.04,7.45,.09,.11,ivory)
   q.box(0,3.27,13.15,4.27,3.54,.21,'#825438')
   for(let s of [-1,1]){
    q.box(s*.96,3.28,13.27,1.64,3.09,.1,'#603721')
    q.box(s*.17,3.11,13.36,.087,.58,.11,gilt)
    q.box(s*4.58,1.17,14.39,.42,1.82,3.63,sand)
   }
   for(let k=0;k<8;k++)q.box(0,-.38+k*.098,16.3-k*.44,9,1+.196*k,.56,ivory)
  }else for(let k=-1;k<=1;k++)arched(q,k*2.8,3,12.78,1.91,8.17,trim,window,true)
  if(i===0)for(let s of [-1,1])dome(m.frame(s*8.34,13.49,-6.45),2.88,1.65,false)
 }
 for(let s of [-1,1]){
  const t=m.frame(s*9.29,0,9.14)
  t.cyl(0,8,0,3.52,16,ivory)
  for(let y of [1.9,12.24,15.95])t.cyl(0,y,0,4,.39,shadow)
  dome(t.frame(0,16,0),1.69,2.54,false)
 }
 dome(m.frame(0,13.49,0),7.51,2.35,false)
 // Pierced parapets and a two-tone stone frieze.
 for(let side=0;side<4;side++){
  const q=m.frame(0,0,0,side*PI/2)
  for(let j=-8;j<=8;j++){
   const x=j*.61
   q.box(x,12.92,12.78,.41,.41,.16,'#32666a',0,PI/4)
   q.box(x,12.92,12.88,.19,.19,.06,gilt,0,PI/4)
  }
  for(const k of [-1,1])for(const y of [1.61,2.03,11.69,12.29,13.4])
   q.box(k*7.61,y,10.04,4.93,.16,.35,trim)
 }
 for(let j=0;j<24;j++){
  const q=m.frame(0,0,0,j*PI/12)
  q.box(0,14.42,7.23,.33,1.47,.3,trim)
 }
}
import * as T from './three.module.min.js'

// A continuous, two-sided sandstone outcrop. The inner loops are the tunnel,
// the outer ones follow the eroded ledges down into the sampled hillside.
function ringMountain(scene,height){
 const verts=[],colors=[],faces=[],N=240
 const sand=new T.Color('#d7aa74'),shade=new T.Color('#845435')
 const count=78
 for(let k=-count;k<=count;k++)for(let j=0;j<N;j++){
  const a=2*PI*j/N,c=cos(a),s=sin(a),side=Math.sign(k)
  const t=max(0,(abs(k)-4)/(count-4)),depth=min(1,abs(k)/4)
  const r=1+.046*sin(3*a+.7)+.031*sin(5*a)+.019*cos(11*a)+.012*sin(19*a+.32*k)+.095*depth**3
  const shoulder=c>0?13:34,roof=s>0?6.18:14
  const edge=(abs(c/shoulder)**6+abs(s/roof)**6)**(-1/6)
  let x=4.26*c*r*(1-t)+edge*c*t,y=4.06*s*r*(1-t)+edge*s*t
  y+=t*(.33*sin(x*.72)+.11*sin(x*2.7)+min(0,x+6)*.17+.08*x+.21*cos(x*2.7)+.14*sin(4.65*x))
  x+=.38*s*(1-t)+.13*sin(y*2.1+x*.45)
  y+=.24*cos(x*.85)*(1-t)-.43*max(0,-s)**5*(1-t)
  const bed=y+.046*x+.086*sin(x*1.3)+.046*sin(3*x)
  const strata=sin(bed*4.3)+.38*sin(bed*12)+.19*cos(bed*23)
  const hollow=Math.exp(-((y+1.6)**2)/7)*(3.1*Math.exp(-((x+10)**2)/11)+2.4*Math.exp(-((x+19)**2)/13))
  let z=side*depth*(1.22+t*4.4+.24*strata+.24*sin(x*.91)+.14*sin(2.23*x))+t*(.74*cos(x*.34)-hollow)
  // Undercut the sheltered bays below the projecting sandstone cap.
  const bay=(u,v,w,h)=>Math.exp(-(((x-u)/w)**2+((y-v)/h)**2))
  const caves=bay(-10,-1.7,3.9,3.4)+bay(-20,-3.6,4.7,3.1)+.72*bay(8,-2,3,2.6)
  const cut=1.95*caves+.28*cos(bed*2.2)+.13*sin(6*x+bed)+.09*cos(11*x-3*bed)
  z+=depth*(.51*sin(.57*x)+.65*bay(-9,3,8,2)-cut)
  if(k===0)z=0
  verts.push(x,y+5.25,z)
  const tint=sand.clone().lerp(shade,min(.95,.12+.5*(1-depth)+.16*hollow+.1*cos(bed*2.3))).multiplyScalar((1-.48*caves)*(.98+.13*strata+.062*sin(53*a+k)+.08*cos(4*x+bed)))
  colors.push(tint.r,tint.g,tint.b)
  if(k>-count){
   const b=(k+count)*N+j,d=b-j+(j+1)%N
   faces.push(b-N,b,d,d,d-N,b-N)
  }
 }
 for(let j=0;j<N;j++){
  const d=(j+1)%N,back=2*count*N
  faces.push(j,d,back+d,j,back+d,back+j)
 }
 const g=new T.BufferGeometry()
 for(const [name,v] of [['position',verts],['color',colors]])g.setAttribute(name,new T.Float32BufferAttribute(v,3))
 g.setIndex(faces);g.computeVertexNormals()
 const cliff=new T.Mesh(g,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}))
 cliff.position.set(-2111,height(-2111,-4613),-4613)
 cliff.castShadow=cliff.receiveShadow=true;scene.add(cliff)
 return cliff
}
function tuffSDF(mat){
 mat.name='Surb Vardan';mat.customProgramCacheKey=()=> 'vardan-tuff-1'
 mat.onBeforeCompile=shader=>{
  const varying='varying vec3 vTuff;\n'
  shader.vertexShader=varying+shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   vec3 slab=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
   vec3 localStone=position*slab;
   vTuff=vec3(abs(normal.x)>.5?localStone.z:localStone.x,localStone.y,slab.y>1.5 && abs(normal.y)<.5 ? 1.:0.);`)
  shader.fragmentShader=varying+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
  {
   vec2 masonry=vTuff.xy;
   float aa=max(.002,length(fwidth(masonry))*.52);
   masonry.x+=mod(floor(masonry.y/.36),2.)*.37;
   vec2 moduleSize=vec2(.74,.36);
   vec2 cell=floor(masonry/moduleSize);
   vec2 q=abs(mod(masonry,moduleSize)-moduleSize*.5)-moduleSize*.5+.019;
   float sdf=length(max(q,0.))+min(max(q.x,q.y),0.)-.009;
   float block=fract(sin(dot(cell,vec2(12.37,63.29)))*4583.3);
   float value=mix(.62,.87+.26*block,1.-smoothstep(-aa,aa,sdf));
   diffuseColor.rgb*=mix(1.,value,vTuff.z*(1.-smoothstep(.035,.18,aa)));
  }`)
 }
}
function surbVardan(studio,height){
 studio.level('public',2350)
 const o=studio.place(-1615,height(-1615,37)+2.65,37,PI/2+.08,1,tuffSDF)
 const pink='#dc997e',rust='#a65943',trim='#f3ba94',red='#a23b2b',glass='#483834',pave='#d4b8a4'
 o.box(0,-4,1,14,8,30,pave)
 for(let i=0;i<10;i++)o.box(0,-.16-i*.22,16+i*.36,6.6,.32,.72,pave)
 for(let s of [-1,1])o.box(s*6.92,.17,1,.26,.4,30,rust)
 for(let i=0;i<5;i++)o.box(0,.1+i*.19,0,10.7-i*.23,.2,23.5-i*.36,rust)
 o.box(0,4.62,-1,9.52,7.55,17.4,pink)
 function gable(f,w,len,y){
  for(let s of [-1,1]){
   f.box(s*w/4,y+1.23,0,hypot(w/2,2.6),.26,len,red,0,-s*atan2(2.6,w/2))
   f.box(s*(w/2-.36),y-.19,0,.47,.42,len-.4,trim)
  }
  for(let i=0;i<22;i++)f.box(0,y+i*.115,0,(w-.7)*(1-i/22),.122,len-.6,pink)
 }
 gable(o.frame(0,0,-1),10.32,18,8.38)
 o.box(0,4.59,-1,11.44,7.54,6.32,pink)
 gable(o.frame(0,0,-1,PI/2),7.04,12,8.48)
 for(let s of [-1,1]){
  const side=o.frame(s*4.77,0,-1,-s*PI/2)
  for(let u of [-7,-5,5,7])arched(side,u,2.25,.04,.86,4.65,trim,glass,true)
  for(let u of [-1.4,0,1.4])arched(side,u,2.18,1.02,.86,u?4.8:5.86,trim,glass,true)
  for(let u of [-2.96,2.96])side.box(u,4.52,1,.37,7.34,.33,rust)
  for(let z of [8.14,10.63])for(let x of [1.32,4.28]){
   o.cyl(s*x,3.54,z,.56,5.25,pink)
   for(let y of [1.18,5.98])o.box(s*x,y,z,.82,.46,.82,trim)
  }
 }
 o.box(0,6.69,9.4,9.35,1.24,3.38,pink)
 gable(o.frame(0,0,9.4),10,3.98,7.31)
 arched(o,0,.93,7.79,2.42,4.64,trim,'#633624',true)
 arched(o.frame(0,0,-9.76,PI),0,2.4,0,1.21,5.32,trim,glass,true)
 function cross(f,x,y,z,size,col){
  f.box(x,y,z,.12*size,1.65*size,.14*size,col)
  f.box(x,y+.27*size,z,1.02*size,.13*size,.14*size,col)
  for(let s of [-1,1])f.box(x+s*.49*size,y+.27*size,z,.1*size,.32*size,.15*size,col)
 }
 cross(o,0,8.26,11.13,1.16,rust)
 const drum=o.frame(0,0,-1)
 for(let j=0;j<8;j++){
  const f=drum.frame(0,0,0,j*PI/4)
  f.box(0,12.68,2.76,2.47,5.56,.44,pink)
  arched(f,0,11.18,3,.78,3.42,trim,glass,true)
  f.box(1.13,12.83,3,.19,5.29,.19,rust)
 }
 for(let y of [10.55,15.46,15.8])drum.cyl(0,y,0,6.82,.33,trim)
 drum.part('spire',0,18.86,0,7.46,6.15,7.46,red)
 for(let j=0;j<12;j++)drum.rod(3.73*sin(j*PI/6),15.82,3.73*cos(j*PI/6),0,21.98,0,.075,'#e28b61')
 cross(drum,0,22.94,0,1.31,gold)
 o.box(-4.83,.24,13.4,2.1,.48,1.5,rust)
 o.box(-4.83,1.85,13.4,1.54,2.82,.44,pink)
 cross(o,-4.83,1.92,13.67,1.16,rust)
 for(let x of [-6.19,6.19])for(let z=-10;z<=14;z+=3)o.part('hedge',x,.69,z,1.1,1.64,1.1,leaf)
}

import {narzan,smallCascade,redStones,cranes} from './heritage.js?v=1'
import {restoreModel} from './model-library.js?v=1'
import {krugozor} from './krugozor.js?v=1'
export const sites=[
 ['krugozor',702,-730,krugozor],
 ['colonnade',-264,151,(s,h)=>colonnade(s,(x,z,a)=>s.place(x,h(x,z),z,a))],
 ['cascade',562,130,(s,h)=>cascade(s,(x,z)=>s.place(x,h(x,z),z),h)],
 ['narzan',-239,-8,narzan],
 ['small-cascade',645,-262,smallCascade],
 ['philharmonic',-55,-164,kursaal],
 ['station',12,-210,station16],
 ['cathedral',-239,712,(s,h)=>temples16(s,h,true)],
 ['mosque',-453,604,(s,h)=>temples16(s,h,false)],
 ['red-stones',714,275,redStones],
 ['cranes',-341,688,cranes]
]
export function landmarks(studio,atlas,height,scene,models=new Map()){
 surbVardan(studio,height)
 studio.level('land',2700)
 const ridge=studio.place(-2111,height(-2111,-4613),-4613)
 // Broken sandstone strata and scree, kept clear of the opening.
 for(let flank of [-1,1])for(let i=0;i<26;i++){
  const x=flank*(6.6+i*(flank<0?1.12:.52)),base=height(x-2111,-4609)-height(-2111,-4613)
  for(let j=0;j<4;j++){
   const h=base+.08+j*.38+.27*sin(i*1.73+j)
   ridge.part('stone',x,h,3.8+j*.14+sin(i*.67),1.9+cos(i),.72+.35*sin(i*3+j),2.6, j%2?'#b98e64':'#d4aa7a',.26*sin(i),.13*cos(i+j))
  }
  ridge.part('stone',x,base-.5,6.1+cos(i*4),2.9,1.8,2.4,'#bb966c',i)
 }
 const codes={krugozor:'r43',colonnade:'p1',cascade:'p2',narzan:'p0','small-cascade':'smallCascade',
  philharmonic:'p14',station:'p5',cathedral:'p15',mosque:'mosque','red-stones':'p9',cranes:'s16'}
 for(const [name,x,z,build] of sites){
  studio.identify(atlas.keys.get(codes[name]).n)
  const asset=models.get(name)
  if(asset)restoreModel(studio,asset,x,height(x,z),z,cathedralSDF)
  else build(studio,height)
  studio.identify(null)
 }
 let at=(x,z,a=0)=>studio.place(x,height(x,z),z,a)
 main(studio,at,height)
 for(let [key,h] of Object.entries({p1:14,p2:12,p7:6,p8:10,p10:10,p12:8,p13:12,p17:26,p18:10,s83:10,r44:28}))atlas.keys.get(key).top=h
 let covered=new Set([...atlas.facades.values()].map(e=>e.rec.code))
 for(let rec of atlas.records){
  const {code,x,z}=rec
  if(['p9','s16','s46','smallCascade'].includes(code))continue
  if(code==='s113')Object.assign(rec,{top:2.6,r:42,a:-.68,p:.24})
  if(code==='s25')Object.assign(rec,{top:3,r:42,a:-1.31,p:.21,alias:'Грот любви Уголок поцелуев'})
  if(code==='s25'||code==='s113'||rec.ring||covered.has(code)||rec.k==='spa'||code==='view'||code==='lake')continue
  const p=at(x,z),i=code[0]==='s'?+code.slice(1):-1
  studio.level('land',1900)
  
  
  if(i===51||i===40||i===63){
   if(i===63){
    p.part('stone',0,1.6,0,5.66,4.79,4.12,'#8e8879')
    for(let n=0;n<5;n++){
     let a=n*PI*.4;p.rod(0,2.38,1.95,sin(a),2.38+cos(a),1.95,.32,'#a15e46')
    }
    p.sign(0,1.15,2.11,1.52,.47,'1934',plaster,bronze)
   }else if(i===51){
    for(let k of [-1,1]){
     let m=p.frame(1.33*k,0,0,k*.19)
     m.box(0,1.39,0,2.61,3.55,.44,metal)
     for(let v=0;v<8;v++)m.box(0,2.1-.18*v,.23,1.92,.048,.03,stone)
    }
   }else{
    p.box(0,1.86,0,3.1,4.4,.51,stone)
    p.box(0,2.03,.29,1.95,2.27,.14,bronze)
    p.part('orb',0,2.44,.37,.69,.97,.3,'#9b7955')
    p.part('orb',0,1.68,.37,1.4,.72,.35,'#9b7955')
   }
  }else if(i===66){
   p.box(0,.52,0,1.52,1.19,1.54,stone)
   p.part('cup',0,1.77,0,.91,1.48,.8,plaster)
   p.part('orb',0,2.77,0,.61,.71,.63,plaster)
   for(let k of [-1,1])p.rod(k*.3,2.32,0,k*.41,3.29,.08,.18,plaster)
   p.part('orb',0,3.57,0,.94,.87,.82,plaster)
   p.part('cup',0,3.99,0,.61,.25,.61,plaster)
  }else if(i===34){
   rec.top=21
   const shades=['#c48358','#cb8c61','#bf7f51','#d29869','#d19a77','#b97e57']
   for(let j=0;j<37;j++){
    const y=j*.56-3.85,hole=Math.sqrt(max(0,6.27**2-(y-6.46)**2))
    for(let k of [-1,1]){
     let start=hole+.13*sin(j+2*k),end=32-6*(y/18)**2+1.6*sin(j*.64+k)
     let width=end-start
     p.box(k*(start+end)/2,y,-2.61,width,.68,11.63+sin(j*.51)+.41*sin(j*4),shades[floor(j*.4)%6],0,0)
    }
   }
   
   for(let k of [-1,1])for(let n=0;n<32;n++){
    let u=9+(n%8)*3.27+sin(n*5.19)*1.3,v=floor(n/8)*4+cos(n*7)
    p.part('stone',k*u,v,2.1+sin(n*4.11),5.41+abs(cos(n*.17))*2,5.1+cos(n),3.64+sin(7*n),shades[(n*5+1)%6],sin(n*5)*.24,.14*cos(8*n))
   }
   for(let n=-8;n<=8;n++)p.part('stone',n*3.4,15.2+.67*cos(n*8),1.41,6.12,2.48+sin(n*.61),5.88,shades[(n+9)%6],sin(4*n)*.31,cos(n)*.21)
   for(let k of [-1,1])for(let n=0;n<6;n++)p.part('stone',k*(29+2.7*n),1.5,-4,12,22-2.7*n,14,shades[n],n,.3*k)
   for(let n=-6;n<=6;n++)p.part('stone',n*4,15.22-.027*n*n,-3,8.43,4.12+sin(n),10.85,shades[floor((n+6)/2)%6],.17*n,.1)
  }else if(['p9','p20','p16'].includes(code)||[20,21,25,28,37,49,53,57,73,74,78,84,93,94,108,109,110,135].includes(i)){
   const size=i===84?19:i===93?15:i===53?3.9:code==='p9'?4.21:i===57?1.52:6.42
   rocks(p,size,[21,20,84,109,110,135].includes(i),[25,28,53,110].includes(i))
   rec.top=size*1.5
   if(code==='p16')for(let j=-5;j<=5;j++)p.rod(j*.42,5,0,j*.4,.26,2.3,.57,j%2?'#b9e3ed':'#ebf3ee')
   if(i===37)for(let k of [-1,1]){
    p.part('stone',k*5,4,0,3.8,8,3.45,'#ad6846');p.part('stone',k*5,7.66,0,9,2.36,8.48,'#bb6943')
   }
  }else if(i===18||i===22){
   p.part('stone',0,1.02,0,3.57,2.62,3.7,'#a06449')
   bird(p.frame(0,2.54,0),1.86,bronze)
  }else if(i===8||i===79||i===71||i===87||i===105||i===112||i===29){
   if(i===29)bird(p.frame(0,.63,0),1.33,'#315a61')
   else if(i===105){
    p.part('orb',0,.61,0,1.04,.5,.38,bronze)
    p.part('orb',.51,.94,0,.45,.44,.4,bronze)
    p.part('orb',.74,.9,0,.32,.2,.24,bronze)
    for(let s of [-1,1]){
     p.part('spire',.45,1.2,.13*s,.17,.27,.15,bronze)
     p.rod(.3,.57,.12*s,.36,.04,.14*s,.09,bronze)
    }
    p.rod(-.36,.63,0,-.45,.04,-.1,.115,bronze)
    p.rod(-.34,.62,.1,-.38,.73,.53,.105,bronze)
    p.rod(-.42,.65,0,-.71,1,.04,.083,bronze)
    rec.r=14
   }
   else animal(p,i===79?3.32:1.33,i===79||i===112?leaf:bronze,i===79)
   if(i===29){for(let j=-5;j<=5;j++)for(let k of [-1,1])p.cyl(j*.46,1.84,k*1.6,.044,3.75,metal);p.box(0,3.8,0,4.69,.13,3.3,slate)}
   if(i===8||i===112)animal(p.frame(1.62,0,1.16,2.4),.84,bronze)
  }else if(i===10){
   for(let j=0;j<32;j++)p.part('stone',j*.72-10,.6+.16*cos(j),1.5*sin(j*.26),1.95,j<9?1.9:1.36,j<10?2.51:3.85-j*.112,'#59654c')
   for(let j of [-1,1])p.part('orb',-8,1.68,j*.72,.48,.42,.49,plaster)
  }else if([23,32,36].includes(i)){
   p.cyl(0,.32,0,3.4,.74,stone);p.box(0,3.1,0,.32,5.79,.31,plaster);p.box(0,4.27,0,3.18,.34,.29,plaster)
  }else if([12,27,70,75,76,77,81,89,126,127,131].includes(i)){
   studio.level('public',1800)
   if(i===27||i===77||i===89){
    p.cyl(0,-.44,0,14,1.3,stone)
    for(let k=-9;k<=9;k++)p.cyl(6.7*sin(k*.21),.73,6.7*cos(k*.21),.14,1.53,metal)
   
   }else if(i===126){
    arcade(p,6.7,-1.36,1.35,8,4.3)
    for(let n=0;n<12;n++){
     let t=n*PI/6
     p.part('orb',1.04*cos(t),2.79+1.04*sin(t),6.69,.54,.48,.18,n%2?'#eda469':'#90bac4')
     p.rod(0,2.79,6.69,cos(t),2.79+sin(t),6.69,.09,bronze)
    }
   }else if(i===81){
    gazebo(p,4.1,4.6,slate)
    for(let n=0;n<3;n++){
     const a=p.frame(0,0,0,n*PI*2/3)
     a.box(0,1.42,.58,2.14,2.84,.17,'#3b3e40');a.box(0,.72,.87,2.19,.25,.56,stone)
     a.sign(0,2.13,.68,1.83,.34,['СЛАВЯНОВСКАЯ','НАРЗАН','ЕССЕНТУКИ-4'][n],gold,'#393c3e')
    }
   }else if(i===131){
    gazebo(p,4.26,5.76,'#354652')
    p.cyl(0,-.96,0,16.9,2.37,stone)
    for(let n=0;n<36;n++){
     if(n%9===0)continue
     let t=p.frame(0,0,0,n*PI/18)
     t.cyl(0,.93,8,.25,1.52,plaster)
     t.box(0,1.64,8,1.47,.18,.39,plaster)
     t.box(0,.59,6,1.11,.25,.76,bronze)
    }
   }
   else gazebo(p,i===131?4.26:i===70?3.6:2.59,i===131?5.76:4.15,i===12?'#ac4c3a':slate)
  }else if([24,26,90,114,128,129].includes(i)){
   
   if(i===114){
    studio.level('public',1800)
    for(let k of [-1,1])for(let t of [4.5,6.1])col(p,k*t,0,5.2,.43,stone)
    p.box(0,5.46,0,14,.62,1.98,plaster)
    p.sign(0,5.45,1.06,9.98,.93,'КОМСОМОЛЬСКИЙ ПАРК',plaster,'#87633f')
    rec.top=8
   }
   studio.level('trees',1750)
   for(let j=-10;j<=10;j++)for(let k of [-1,1]){
    let a=at(x+k*5,z+j*4.3)
    a.part('spire',0,5,0,i===26?6:3.53,i===26?18:11,3.7,leaf)
    if(i!==90)a.part('hedge',-k*2,.68,0,2.23,1.47,3.6,j%2?'#b94c5b':'#de9d42')
   }
  }else if(i===132){
   const skin='#c5d0d6',rim='#e4eaec',red='#bc282c'
   p.box(0,.35,0,5,.7,3.7,slate)
   p.rod(-1,.5,0,1,5.41,0,1.33,stone)
   const f=p.frame(0,6,0,.31)
   // Swept, tapered wings and stabilisers, circular nose intake.
   f.part('orb',0,0,0,10.6,1.68,1.66,skin,0,.18)
   f.part('cyl',3.65,.66,0,1.29,1.93,1.29,skin,0,.18-PI/2)
   f.part('cyl',4.62,.84,0,1.09,.08,1.09,'#253042',0,.18-PI/2)
   f.rod(4.62,.32,0,4.62,1.37,0,.074,rim)
   f.part('orb',1.33,1.06,0,2.46,1.07,.91,'#354e64',0,.18)
   f.part('orb',1.58,1.12,0,.11,1.06,.96,rim,0,.18)
   f.part('cyl',-4.39,-.8,0,.88,1.1,.88,metal,0,.18-PI/2)
   for(let s of [-1,1]){
    for(let k=0;k<28;k++){
     const v=k/27
     f.box(.32-2.95*v,-.23-.45*v,s*(.42+4.62*v),2.68-1.6*v,.22-.13*v,.19,skin,0,.18)
     f.box(-3.75-1.13*v,.75-.19*v,s*1.76*v,1.29-.81*v,.12,.08,skin,0,.18)
    }
    for(let k=0;k<5;k++){
     const a=k*2*PI/5
     f.rod(-3.91,.54,.11*s,-3.91+.43*sin(a),.54+.43*cos(a),.11*s,.108,red)
     f.rod(-1.68,-.38,3.65*s,-1.68+.54*sin(a),-.38+.09*sin(a),3.65*s+.54*cos(a),.13,red)
    }
   }
   for(let k=0;k<17;k++)f.box(-3.31-k*.068,-.61+k*.139,0,2.2-k*.082,.16,.19,skin)
  }else if(i===33||i===86){
   for(let k of [-1,1])for(let j of [-1,1])p.part('cyl',j,.78,k,.99,.31,.99,metal,0,0,0,PI/2)
   p.box(0,1,0,3.87,1.15,1.89,i===33?leaf:bronze)
   if(i===86)animal(p.frame(3,0,0),1.4,bronze)
   else p.rod(0,1.53,0,5,2.3,0,.31,leaf)
  }else if(i===58){
   const f=p.frame(0,.82,0,-2.74),steel='#c0c6c4',gold='#e3ad42',white='#fffcf2'
   f.box(0,-1.95,0,27,4.6,6,'#888884')
   f.box(0,.41,0,27.2,.18,6.2,'#dcd7ca')
   for(let j=-9;j<=9;j++){
    const x=-7+j*.19
    f.box(x,7.23,-1+.31*cos(j*.32),.15,13.55,.38,j%2?steel:'#909693')
   }
   for(let j=-12;j<=12;j++){
    const a=j*.125,d=j%2?4.1:5
    f.rod(-7,13.8,-.25,-7+sin(a)*d,13.8+cos(a)*d,-.25,.25,j%2?gold:'#f6c453')
   }
   f.part('orb',-7,13.93,.02,3.8,3.8,.66,gold)
   f.box(0,1.4,1.2,24,1.79,1.45,'#4e5556')
   f.sign(0,1.39,1.94,12,1.35,'ОСНОВАН В 1803 ГОДУ',white,'#4e5556')
   const glyph={К:'02 34 36',И:'02 24 46',С:'40 02 26',Л:'21 14 46',О:'04 46 62 20',В:'02 04 45 53 56 62',Д:'71 14 48 78 72 86',А:'29 96 35'}
   const pts=[[0,1],[.22,1],[0,0],[0,.5],[1,1],[1,.5],[1,0],[0,.1],[1,.1],[.5,1]]
   Array.from('КИСЛОВОДСК').forEach((ch,j)=>{
    for(const edge of glyph[ch].split(' ')){
     const [[a,b],[c,d]]=Array.from(edge,i=>pts[i])
     f.rod(-11.45+j*2.35+a*1.72,2.52+b*2.65,1.4,-11.45+j*2.35+c*1.72,2.52+d*2.65,1.4,.36,white)
    }
   })
   for(let j=0;j<4;j++){
    const x=6+j*2.25
    f.cyl(x,5.25,-1,.1,9.5,steel)
    for(let k=0;k<3;k++)f.box(x+.83,9.62-k*.35,-1,1.68,.35,.045,[white,'#31569a','#b54439'][k])
   }
   for(let j=-16;j<=16;j++)f.part('hedge',j*.77,.65,2.55,.92,.72,.84,j%3?'#466337':'#55703d')
  }
  else if(i===61){p.box(0,4,0,5,.44,.59,stone);for(let k of [-1,1])col(p,k*2,0,4);p.part('spire',0,2.72,0,2.23,2.36,2.23,bronze)}
  
  else if(i===115){
   let m=at(1558,730,-.438)
   m.box(0,-.64,0,142,1.61,32,'#b7b2a1')
   for(let k of [-1,1])for(let n=-17;n<=17;n++){
    m.box(n*4,.66,k*16,4,2.1+sin(n),.71,'#a89f89')
    if(n%3===0)m.box(n*4,2.61,k*16,.58,6.36,.74,'#948b7c')
   }
   m.box(-60,5.44,0,24,.53,34,'#c7c4b8')
   for(let n=-7;n<=7;n++)m.box(-71,2.61,n*2,.41,6.27,1.36,stone)
  }
  else if(i===92){for(let j=-7;j<=7;j++)p.box(j,1,0,1.03,2.86+.86*sin(j),1.13,stone)}
  else if([96,102].includes(i)){
   studio.level('public',1570);p.box(0,3,0,12,7,8,stone);p.part('pyr',0,8.2,0,13,3.43,9,slate)
   for(let j=-2;j<=2;j++)for(let v of [1.71,4.72])p.box(j*2.15,v,4,1.3,1.94,.27,glass)
   
   for(let k of [-1,1]){
    if(i===96)col(p,2*k,5,6.6)
    else{
     let m=p.frame(k*1.74,0,4.61)
     col(m,0,0,2.01,.34)
     m.part('cup',0,2.93,0,.74,2.09,.73,plaster);m.part('orb',0,4.21,0,.5,.61,.56,plaster)
     for(let d of [-1,1])m.rod(d*.26,3.72,0,d*.45,4.74,0,.21,plaster)
     m.box(0,4.79,0,1.12,.26,.91,plaster)
    }
   }
   if(i===102)p.box(0,5.08,4.66,5.21,.55,1.36,plaster)
  
  }else if(i===68){monument(p.frame(-1.6,0,0),i);monument(p.frame(1.6,0,0),i+1)}
  else if(i===54||i===39||i===111){
   p.part('stone',0,1.2,0,3.91,3.4,2.4,'#a59b8c',-.13)
   p.box(0,1.65,1.07,1.56,1.02,.16,bronze)
  }else if(i===60||i===83||i===45||i===136||i===113)continue
  else if(i>=0){monument(p,i);if(i===15)animal(p.frame(1.31,0,1.39),.72,bronze)}
 }
 // The main sleeping block is missing from this edition of the base map.
 studio.level('spa',2150)
 let j=at(1525,-877,-.31)
 for(let k of [-1,1]){
  let f=j.frame(23*k,0,-6,k*-.23)
  f.box(0,8,0,47,33,15,'#efe0b3')
  for(let m=0;m<8;m++){
   let v=m*3.01+.36
   for(let side of [-1,1]){
    f.box(0,v,side*8.15,47,.34,2,plaster)
    f.box(0,v+1.27,side*8.98,47,.67,.24,'#daaf76')
    for(let n=-6;n<=6;n++){
     f.box(n*3.52,v+1.52,side*7.54,2.46,2.19,.25,glass,0,0,(n+m)%3===0?1:0)
     f.box(n*3.52+1.65,v+1.5,side*8,.18,2.96,1.9,plaster)
    }
   }
  }
 }
 for(let m=0;m<8;m++)j.box(0,m*3.01+.36,8.17,10,.23,.55,plaster)
 const [fx,,fz]=j.world(0,0,19),pool=at(fx,fz)
 studio.level('land',1000)
 pool.cyl(0,.09,0,8.6,1.02,plaster)
 pool.cyl(0,.62,0,8,.11,'#61a9b5')
 pool.cyl(0,1.29,0,1.1,1.5,plaster)
 pool.cyl(0,2,0,3.8,.34,plaster)
 studio.level('spa',1550)
 j.box(0,11,0,10,29,16,glass);j.sign(0,24,8.16,11,2.23,'ДЖИНАЛ')
 return ringMountain(scene,height)
}
