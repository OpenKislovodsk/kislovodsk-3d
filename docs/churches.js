// Размеры в метрах. У каждого храма собственные оси, объёмы и силуэт.
const {PI,cos,sin}=Math
const white='#f7f5ea',gold='#dca63a',glass='#273a49',blue='#67b2df',slate='#4f6471'
const brick='#ad6046',cream='#ead9ba',pewter='#a7bac3',royal='#265caa'
const sides=[0,PI/2,PI,-PI/2]
function arch(p,x,y,z,r,color,w=.12){
 for(let i=0;i<16;i++){
  const a=i*PI/16,b=a+PI/16
  p.rod(x+r*cos(a),y+r*sin(a),z,x+r*cos(b),y+r*sin(b),z,w,color)
 }
}
function window(p,x,y,z,w,h,trim=white,fill=glass,grid=true){
 const r=w/2,t=h-r
 p.box(x,y+t/2,z,w,t,.14,fill)
 p.part('cyl',x,y+t,z,w,.14,w,fill,0,0,0,PI/2)
 arch(p,x,y+t,z+.1,r,trim,.14)
 for(const s of [-1,1])p.box(x+s*r,y+t/2,z+.1,.14,t,.15,trim)
 p.box(x,y,z+.1,w+.3,.15,.24,trim)
 if(grid){
  p.box(x,y+h/2,z+.12,.066,h,.08,trim)
  for(let j=1;j<=3;j++)p.box(x,y+t*j/3,z+.12,w,.065,.09,trim)
 }
}
function cross(p,y,r){
 p.cyl(0,y+r*.5,0,r*.045,r,gold)
 p.box(0,y+r*.7,0,r*.57,r*.052,r*.052,gold)
 p.box(0,y+r*.89,0,r*.32,r*.04,r*.05,gold)
 p.rod(-r*.19,y+r*.31,0,r*.19,y+r*.4,0,r*.05,gold)
}
function dome(p,y,r,c=gold,bulb=true){
 p.cyl(0,y,0,r*1.85,.18*r,'#876334')
 p.part('orb',0,y+r*.27,0,r*2,r*1.54,r*2,c)
 if(bulb)p.part('spire',0,y+r*.96,0,1.48*r,1.12*r,1.48*r,c)
 const h=y+r*(bulb?1.52:1.04)
 p.cyl(0,h+.11*r,0,.24*r,.33*r,c)
 cross(p,h+.22*r,1.25*r)
}
function drum(p,y,r,h,col,trim,count){
 p.cyl(0,y+h/2,0,2*r,h,col)
 for(const v of [y+.12,y+h-.17])p.cyl(0,v,0,2*r+.28,.27,trim)
 for(let i=0;i<count;i++){
  const q=p.frame(0,0,0,i*2*PI/count)
  window(q,0,y+h*.2,r,Math.min(r*.65,r*PI/count*1.32),h*.59,trim,glass,false)
  q.box(r*PI/count,y+h/2,r-.07,.15,h-.36,.26,trim)
 }
}
function gable(p,w,y,z,h,col,trim){
 for(const s of [-1,1]){
  p.rod(0,y+h,z,s*w/2,y,z,.25,trim)
  for(let i=0;i<12;i++){
   const t=h*(1-i/12)
   p.box(s*w*(i+.5)/24,y+t/2,z-.15,w/24+.03,t,.32,col)
  }
 }
 p.box(0,y,z,w+.4,.35,.57,trim)
}
function steps(p,z,w,h,n){
 for(let i=0;i<n;i++){
  const top=h*(1-i/n)
  p.box(0,top/2-.55,z+.34*i,w,top+1.1,.36,'#bdb6a7')
 }
 for(const s of [-1,1])p.rod(s*w/2,h+.8,z,s*w/2,.85,z+.34*n,.078,slate)
}
function canopy(p,y,z,r,c){
 for(let i=0;i<16;i++){
  const a=(i+.5)*PI/16
  p.box(r*cos(a),y+r*sin(a),z+.7,r*.202,.11,1.55,c,0,a-PI/2)
 }
 arch(p,0,y,z+1.48,r,white,.09)
}
function holy(p){
 p.box(0,4.4,0,28,11,12,blue)
 p.box(0,.29,0,28.1,.74,12.27,'#657c8b')
 p.box(3,4.8,0,14,11.7,16,blue)
 p.part('mansard',0,10.55,0,28.6,1.45,12.7,pewter)
 for(const s of [-1,1]){
  const q=p.frame(3,0,8*s,s>0?0:PI)
  gable(q,14.5,10.7,.22,2.36,blue,white)
  q.box(0,10.16,.04,14.3,.42,.46,white)
  for(const x of [-6.7,6.7]){
   for(let i=0;i<3;i++)q.box(x+i*.24-.24,5,.16,.17,10,.42,white)
   const a=q.frame(x,0,-.57)
   a.cyl(0,11.55,0,1.32,1.8,blue)
   a.cyl(0,12.34,0,1.46,.22,white)
   dome(a,12.46,.81)
  }
  for(const x of [-4.1,0,4.1]){
   arch(q,x,6.56,.18,2,white,.15)
   q.box(x-2,3.3,.12,.14,6.6,.19,white)
  }
  for(const x of [-5.05,-3.18,3.18,5.05])window(q,x,2,.12,1.39,3.76)
  window(q,0,.54,.15,2.68,4.7,white,'#604539',false)
  canopy(q,4.17,.2,1.82,pewter)
  steps(q,.34,3.8,.56,4)
  for(const x of [-6.9,11.3]){
   const wing=p.frame(x,0,s*6,s>0?0:PI)
   wing.box(0,2.22,1.04,5.5,6,2.3,blue)
   wing.box(0,5.2,1.04,5.86,.38,2.63,white)
   wing.part('mansard',0,5.74,1.04,5.84,.8,2.66,pewter)
   for(const dx of [-1.4,1.4]){
    window(wing,dx,1,2.21,1.46,3.19)
    window(wing,dx,6.35,.1,1.35,2.42)
   }
  }
 }
 // Цоколь и голубые секции вдоль Пешеходной, с проездом в западной части.
 for(const [start,end] of [[-18,-13],[-7,18]]){
  const length=end-start,n=Math.ceil(length/3.2)
  const fence=p.frame((start+end)/2,0,13.9)
  fence.box(0,.2,0,length,.56,.37,'#9c6350')
  fence.box(0,1.18,0,length,1.53,.21,blue)
  fence.box(0,2.02,0,length,.18,.31,white)
  for(let i=0;i<=n;i++){
   const x=length*(i/n-.5)
   fence.box(x,1.17,0,.37,2.48,.45,white)
   fence.box(x,2.47,0,.53,.13,.62,pewter)
  }
 }
 const gate=p.frame(-10,0,13.9)
 for(const s of [-1,1]){
  gate.box(s*1.5,1.26,0,2.95,2.39,.15,'#276697')
  gate.box(s*3,1.39,0,.46,2.9,.46,white)
 }
 arch(gate,0,2.81,0,3,white,.25)
 for(let i=0;i<=16;i++){
  const x=(i-8)*.35,h=Math.sqrt(9-x*x)+.32
  gate.box(x,2.45+h/2,0,.056,h,.07,'#345675')
 }
 const center=p.frame(3,0,0)
 center.box(0,11.35,0,11.5,1.65,11.5,blue)
 center.box(0,12.2,0,11.87,.4,11.87,white)
 drum(center,12.3,4.7,4.2,white,'#dce4eb',12)
 center.cyl(0,16.72,0,9.74,.48,'#805633')
 center.part('orb',0,18.02,0,10.4,6.31,10.4,gold)
 center.cyl(0,21.48,0,.7,1.86,'#345478')
 center.part('orb',0,22.39,0,1.03,1,1.03,gold)
 cross(center,22.67,2.96)
 const bell=p.frame(-10.8,0,0)
 for(const [bottom,w,h] of [[-1,7,12],[11,5.6,4.6],[15.6,4.5,7.5]]){
  bell.box(0,bottom+h/2,0,w,h,w,blue)
  bell.box(0,bottom+h,0,w+.5,.48,w+.5,white)
  for(const a of sides){
   const f=bell.frame(0,bottom,0,a)
   for(const s of [-1,1])f.box(s*(w/2-.29),h/2,w/2,.55,h,.33,white)
   window(f,0,h*.17,w/2+.08,w*.41,h*.68,white,bottom<0?'#a67d43':glass,false)
   if(bottom<0){
    window(f,0,1,w/2+.22,2.8,4,white,'#4e3a31',false)
    f.box(0,5.6,w/2+.24,3.28,.21,.48,white)
   }
  }
 }
 bell.part('orb',0,23.1,0,4.66,3.48,4.66,slate)
 bell.cyl(0,25.1,0,1.1,1.7,blue)
 dome(bell,25.9,1.1)
 for(const s of [-1,1]){
  const f=p.frame(14,0,0,s*PI/2)
  for(const x of [-3,0,3])window(f,x,2,.12,1.65,4.02)
  f.box(0,9.8,0,12.4,.48,.48,white)
 }
}
function baptistery(p){
 p.box(0,2.58,0,15,6.5,9,blue)
 p.part('mansard',0,6.92,0,15.45,2.37,9.6,pewter)
 p.box(1.5,6.48,3.5,5.5,4,2.45,blue)
 gable(p,5.8,8.41,4.85,1.52,blue,white)
 for(const x of [.3,2.7])window(p,x,5.6,4.82,1.61,2.58)
 window(p,-5.75,1.15,6.16,1.38,3.5)
 window(p,1.5,.38,4.81,2.39,4.22,white,'#673f31',false)
 canopy(p.frame(1.5,0,0),3.9,4.91,1.6,'#754939')
 for(const x of [5.11,6.82])window(p,x,1.18,4.6,1.31,3.32)
 p.cyl(-4.5,2.4,3.17,6,6,blue)
 p.cyl(-4.5,5.53,3.17,6.35,.31,white)
 for(const a of [-.83,0,.83])window(p.frame(-4.5,0,3.17,a),0,1.18,3.08,1.58,3.46)
}
function saints(p){
 p.box(0,3,0,7.3,7.6,7.3,brick)
 p.box(0,.06,0,7.56,1.1,7.56,'#aa9862')
 p.cyl(0,2,-3.5,5.52,5.55,brick)
 p.part('orb',0,4.8,-3.5,5.76,2.48,5.76,royal)
 for(const a of sides){
  const q=p.frame(0,0,0,a).frame(0,0,3.66)
  q.box(0,6.7,0,7.5,.27,.35,cream)
  q.part('cyl',0,6.67,-.18,6.53,.6,6.53,brick,0,0,0,PI/2)
  arch(q,0,6.7,.15,3.22,royal,.23)
  arch(q,0,6.7,.16,2.92,'#8e493b',.19)
  for(const x of [-3.27,3.27])q.box(x,3.2,.12,.63,6.87,.52,'#bd785e')
  if(a&&a!==PI)window(q,0,1.29,.16,1.65,3.61,cream)
 }
 window(p,0,.72,3.76,2.14,4.06,brick,'#51352b',false)
 canopy(p,3.7,3.84,1.41,royal)
 steps(p,3.9,3.04,.72,5)
 p.part('orb',0,8.88,0,6.72,4.54,6.72,royal)
 p.cyl(0,11.3,0,1.12,1.32,pewter)
 dome(p,11.94,.81,royal)
}
function luke(p){
 const sand='#c8b995',tile='#854f42'
 p.box(0,3,0,8.2,8.2,9.8,sand)
 p.box(0,.12,0,8.4,2.6,10,'#8e806b')
 p.cyl(0,2.4,-5,6.4,7.35,sand)
 p.part('spire',0,6.56,-5,6.84,1.44,6.84,tile)
 p.box(0,4.58,0,6.2,10.5,10.5,sand)
 p.part('pyr',0,10.9,0,6.56,2.34,11.1,tile)
 for(const a of sides){
  const q=p.frame(0,0,0,a)
  const d=a%PI?4.1:5.25
  gable(q,6.1,9.7,d,1.86,sand,cream)
  arch(q,0,7.2,d+.14,2.76,cream,.24)
  window(q,0,7.01,d+.17,.88,2.26,cream,glass,false)
  for(const x of [-2.64,2.64])q.box(x,7.97,d+.16,.18,1.57,.19,cream)
  for(const x of [-3.47,3.47]){
   q.box(x,3.74,d-.25,.5,7.21,.65,cream)
   for(let j=0;j<4;j++)q.part('cyl',x,3.11+j*.56,d+.09,.39,.15,.39,glass,0,0,0,PI/2)
  }
 }
 drum(p,10.76,2.49,4.7,sand,cream,8)
 dome(p,15.42,2.51,tile,false)
 window(p,0,1.44,5.32,2.43,4.6,cream,'#3b281e',false)
 for(const x of [-2.31,2.31])p.box(x,3.6,6.72,.78,5.47,3.4,sand)
 gable(p,5.69,6.2,8.59,1.18,sand,cream)
 p.part('pyr',0,6.7,6.77,6.03,1.22,4,tile)
 arch(p,0,4.14,8.47,1.93,cream,.3)
 for(const sign of [-1,1]){
  const pier=p.frame(sign*2.07,0,8.52)
  pier.box(0,2.09,0,.53,4.22,.54,cream)
  for(const y of [.19,3.89,4.16])pier.box(0,y,.03,.68,.21,.69,white)
  p.box(sign*.64,1.55,5.48,1.21,2.95,.19,'#624333')
  p.box(sign*.13,1.42,5.61,.067,.55,.08,gold)
 }
 p.box(0,3.16,5.52,2.46,.16,.22,cream)
 for(const y of [7.14,9.72])p.box(0,y,5.31,6.63,.19,.32,cream)
 steps(p,8.28,4.76,1.46,9)
}
function paneBlue(p,x,z){
 p.box(x,2.1,z,1.02,2.29,.12,'#a0d2dd')
 p.box(x,2.13,z+.11,.07,2.36,.11,royal)
 p.box(x,2.16,z+.11,1.07,.08,.09,royal)
}
function assumption(p){
 const wall='#554f47',roof='#4199b7'
 p.box(0,1.63,0,7.5,5.16,10.41,wall)
 for(const a of sides){
  const q=p.frame(0,0,0,a)
  const depth=a%PI?3.76:5.22
  for(let i=0;i<18;i++)q.box(0,.24*i,depth,a%PI?10.4:7.5,.043,.065,'#71665b')
 }
 p.cyl(0,1.38,-5,6.66,5,wall)
 p.part('spire',0,4.59,-5,7.28,1.58,7.28,roof)
 p.part('mansard',0,4.96,0,8.36,1.69,11.12,roof)
 p.box(0,1.49,6.14,4.6,4.05,2.24,royal)
 window(p,0,.46,7.27,1.78,2.87,'#75c6ee','#644336',false)
 for(const x of [-1.65,1.65])paneBlue(p,x,7.28)
 p.part('pyr',0,3.98,6.15,5.02,1.14,2.5,roof)
 for(const a of [-PI/2,PI/2]){
  const q=p.frame(0,0,0,a)
  for(const x of [-2.76,.95,3.76]){
   q.box(x,2.01,3.78,1.52,2.39,.16,'#55acf1')
   q.box(x,2.01,3.89,.09,2.37,.1,royal)
   q.box(x,2.01,3.89,1.53,.08,.1,royal)
  }
  for(const x of [-4.8,4.8])q.cyl(x,1.83,3.92,.17,4.83,roof)
 }
 for(const z of [-5,1.1,6.1]){
  const a=p.frame(0,0,z),y=z===6.1?4.4:5.44
  a.cyl(0,y+.48,0,.91,1.14,roof)
  dome(a,y+1.01,z===1.1?.74:.42)
 }
}
function spring(p){
 p.box(0,2.61,0,10.2,7.56,11.2,brick)
 p.box(0,3.04,4.11,6.71,8.26,4.1,brick)
 gable(p,7.45,7.14,6.22,1.26,brick,cream)
 p.part('mansard',0,7,0,10.5,1.42,11.68,royal)
 for(const a of sides){
  const q=p.frame(0,0,0,a)
  if(a!==0)for(const x of [-2.43,2.43])window(q,x,1.51,5.62,1.29,3.89,cream)
  q.box(0,6.42,5.62,10.49,.29,.48,cream)
 }
 window(p,0,.5,6.23,2.31,4.25,cream,'#684039',false)
 canopy(p,3.4,6.24,1.56,royal)
 steps(p,6.23,3.22,.5,4)
 drum(p,7.57,2.8,3.43,brick,cream,8)
 dome(p,10.93,3.62,royal)
 const b=p.frame(-4,0,-3.78)
 b.box(0,3.67,0,3.84,9.51,3.94,brick)
 for(const a of sides)window(b.frame(0,0,0,a),0,5.27,1.98,1.59,2.68,cream,glass,false)
 b.part('pyr',0,10.79,0,4.62,5.2,4.68,royal)
 cross(b,13.4,1.53)
}
function panteleimon(p){
 const red='#c54846',tint='#ed9c88',roof='#52505a'
 p.box(0,5.8,0,16.8,15.6,26,red)
 p.box(0,1.09,0,17.3,4.5,26.28,'#74352c')
 p.part('mansard',0,14.54,0,17.32,2.2,26.76,roof)
 for(const x of [-5,0,5]){
  const q=p.frame(x,0,-13,PI)
  q.cyl(0,5.12,0,5.74,13.57,red)
  q.part('orb',0,11.86,0,5.96,3.22,5.96,roof)
  for(const a of [-.76,0,.76])window(q.frame(0,0,0,a),0,4.42,2.87,1.33,5.56,white)
  if(!x)dome(q,13.55,1.01)
 }
 for(const a of [-PI/2,PI/2]){
  const q=p.frame(0,0,0,a)
  for(const x of [-10,-6,-2,2,6,10]){
   window(q,x,4.18,8.43,1.97,7.28)
   q.box(x+1.86,7.63,8.43,.34,11.07,.59,tint)
  }
  for(const y of [2.93,13.37])q.box(0,y,8.42,26.15,.51,.65,white)
 }
 p.box(0,7.64,13,10.2,18,2.89,red)
 for(const x of [-6.36,6.36])window(p,x,3.28,13.07,1.66,6.44)
 for(const x of [-2.57,0,2.57])window(p,x,8.25,14.49,1.96,5.48)
 for(const x of [-4.88,4.88])p.box(x,9.3,14.69,.48,14.2,.63,white)
 window(p,0,2.46,14.48,3.15,4.12,white,'#402727',false)
 arch(p,0,5.62,14.72,2.73,white,.58)
 steps(p,14.6,6.3,2.5,15)
 const bell=p.frame(0,0,10.15)
 bell.box(0,16.64,0,8.2,3.61,8.2,red)
 for(const [y,r,h] of [[18,3.7,6.4],[24.4,2.65,3.03]]){
  drum(bell,y,r,h,red,white,8)
  bell.cyl(0,y+h,0,r*2.11,.54,white)
 }
 bell.part('spire',0,32.24,0,5.48,9.82,5.48,roof)
 for(let j=0;j<8;j++)bell.frame(0,0,0,j*PI/4).rod(0,27.44,2.54,0,37.1,0,.18,gold)
 dome(bell,37,1.03)
 const central=p.frame(0,0,-3.6)
 central.box(0,17.41,0,10.62,7.81,10.6,red)
 for(const a of sides){
  const q=central.frame(0,0,0,a)
  for(const x of [-3,0,3]){
   window(q,x,16.23,5.35,1.68,3.32)
   arch(q,x,20.55,5.37,1.45,white,.34)
  }
 }
 central.box(0,21.35,0,11.3,.56,11.3,white)
 for(const x of [-3.83,3.83])for(const z of [-3.83,3.83]){
  const q=central.frame(x,0,z)
  drum(q,21.42,1.19,4.91,red,white,6)
  dome(q,26.39,1.65)
 }
 drum(central,21.65,2.42,7.1,red,white,8)
 dome(central,28.8,2.72)
}
function smallPanteleimon(p){
 p.box(0,2.27,0,9.45,6.61,7.69,white)
 p.cyl(0,2.18,-3.36,6.4,6.49,white)
 p.part('spire',0,6,-3.42,6.76,1.24,6.76,pewter)
 p.part('mansard',0,6.14,0,10.12,1.63,8.4,pewter)
 p.box(0,4.37,3.8,6.06,9.71,4.45,white)
 p.part('pyr',0,10.36,3.76,6.55,2.51,5.24,pewter)
 cross(p.frame(0,0,3.76),11.63,1.43)
 for(const a of sides){
  const q=p.frame(0,0,0,a)
  for(const x of [-4.6,4.6])q.box(x,2.48,3.86,.41,6.19,.4,brick)
  q.box(0,5.34,3.94,9.61,.32,.38,brick)
  if(a)window(q,0,1.31,4,1.54,3.35,brick)
 }
 for(const x of [-1,1])window(p,x,6.7,6.03,1.2,1.91,brick)
 window(p,0,.4,6.06,2.41,4.33,brick,'#986746',false)
 canopy(p,3.51,6.14,1.68,slate)
 drum(p,6.72,1.11,2.08,brick,cream,6)
 dome(p,8.74,1.24,pewter)
}
function intercession(p){
 p.box(0,4.4,0,21.9,12.39,14.33,brick)
 p.box(0,6,0,14,15.58,18.21,brick)
 p.cyl(0,3.61,-8.45,10.91,11.1,brick)
 p.part('orb',0,9.35,-8.45,11.31,5.4,11.31,slate)
 for(const a of sides){
  const q=p.frame(0,0,0,a)
  const d=a%PI?10.93:9.1
  for(const x of [-4.5,0,4.5]){
   q.part('cyl',x,11.3,d,4.61,.68,4.61,brick,0,0,0,PI/2)
   arch(q,x,11.33,d+.33,2.29,'#985438',.23)
   window(q,x,5.14,d+.43,1.29,6.43,brick,glass,false)
  }
 }
 drum(p,13.38,3.18,6.28,brick,'#934935',8)
 dome(p,19.61,3.4,slate)
 steps(p,9.5,5.11,1.93,12)
}
function alexander(p){
 const timber='#bc8138'
 p.box(0,3.29,0,7.5,8.51,7.5,timber)
 for(const a of sides){
  const q=p.frame(0,0,0,a)
  q.box(0,2.79,4.11,4.26,7.58,2.76,timber)
  for(let i=0;i<26;i++)q.box(0,.25*i,5.52,4.32,.088,.15,'#e8ac55')
  window(q,0,1,5.64,1.68,4.6,cream,a?glass:'#6b422f')
  canopy(q,5.5,5.54,2.29,'#85624c')
  q.part('mansard',0,7.32,4.22,4.61,1.46,3.24,'#886442')
 }
 drum(p,7.5,2.91,3.57,timber,cream,8)
 p.part('orb',0,11.29,0,6.28,4.8,6.28,slate)
 p.cyl(0,13.9,0,1.52,1.52,royal)
 dome(p,14.7,1.52)
}
function george(p){
 const red='#ae3136'
 p.box(0,2.66,0,6,7.84,10.9,red)
 p.box(0,2.59,0,9,7.7,5.6,red)
 p.part('pyr',0,7.42,0,6.51,2.13,11.32,'#89524b')
 for(const a of sides){
  const q=p.frame(0,0,0,a)
  const d=a%PI?4.5:5.45
  gable(q,5.77,6.42,d,1.7,red,cream)
  for(const x of [-1.14,1.14])window(q,x,1.38,d+.08,1.18,4.34)
 }
 for(const [z,r,h] of [[0,2.06,3.62],[4.2,1.42,2.91]]){
  const a=p.frame(0,0,z)
  drum(a,7.69,r,h,red,white,8)
  dome(a,7.69+h,r,slate,false)
 }
}
// Построенная часть храма св. Нины на фотографии первой литургии, август 2026.
function nina(p){
 const wall='#964e3b',rim='#a9644c',base='#a19a8b',metal='#433c38'
 p.box(0,-.68,0,18.6,3.85,16.9,base)
 p.box(0,5,0,18.5,8.6,16.8,wall)
 p.box(0,8.58,0,9.6,18.3,12.1,wall)
 p.box(0,4.55,8.54,11.58,11.3,4.24,wall)
 // The upper masonry is still under construction. Leave the roof open.
 for(const a of sides){
  const q=p.frame(0,0,0,a)
  const half=a%PI?8.4:9.25,depth=a%PI?9.25:8.4
  const face=q.frame(0,0,depth)
  for(const x of [-half+.27,half-.27]){
   face.box(x,5.05,.03,.54,9.72,.45,rim)
   face.rod(x,9.8,0,x,11.32,0,.044,metal)
  }
  for(let y=1.36;y<9.2;y+=.27)face.box(0,y,.016,half*2,.022,.05,'#a0624d')
  if(a)for(const x of [-5.9,0,5.9])window(face,x,2.45,.06,1.28,4.18,rim,glass,false)
  const tower=q.frame(0,0,a%PI?4.8:6.05)
  for(const x of [-3.3,3.3])window(tower,x,10.31,.1,1.39,4.19,rim,glass,false)
  if(!a||a===PI){
   gable(tower,9.6,17.61,.05,3.97,wall,rim)
   window(tower,0,13.83,.13,1.49,3.76,rim,glass,false)
  }
  for(const x of [-4.5,4.5])tower.box(x,13.44,.08,.41,8.45,.37,rim)
 }
 const porch=p.frame(0,0,10.66)
 gable(porch,11.67,10.1,.06,3.86,wall,rim)
 for(const x of [-5.39,5.39])porch.box(x,5,.08,.54,10.11,.45,rim)
 for(const x of [-3.31,3.31]){
  window(porch,x,1.71,.08,1.47,4.27,rim,glass,false)
  window(p,x*2.24,2.79,8.55,1.49,4.31,rim,glass,false)
 }
 window(porch,0,1.01,.12,2.61,7.28,rim,'#2b2421',false)
 for(const [x,h,r] of [[-3.31,5.23,.74],[0,6.98,1.31],[3.31,5.23,.74]]){
  for(let i=1;i<=3;i++){
   const radius=r+i*.21
   const col=i===2?'#7c4235':'#b27056'
   arch(porch,x,h,.16+i*.09,radius,col,.19)
   for(const side of [-1,1])porch.box(x+side*radius,(h+1.13)/2,.16+i*.09,.18,h-1.13,.21,col)
  }
 }
 for(let y=1.3;y<10;y+=.27)for(const x of [-4.97,4.97])porch.box(x,y,.024,1.56,.024,.06,'#b47961')
 steps(p,10.88,4.05,1.04,6)
 for(const x of [-1.9,1.9]){
  for(let j=0;j<=3;j++)porch.rod(x,1-j*.26,.24+j*.63,x,1.95-j*.26,.24+j*.63,.055,metal)
  porch.rod(x,1.95,.24,x,1.17,2.13,.052,metal)
 }
 // On the south side, a temporary scaffold and a water tank.
 for(const z of [-4.6,-1.6,1.4,4.4]){
  for(const x of [5.1,6.55])p.rod(x,9.3,z,x,16.4,z,.058,metal)
  p.rod(5.1,16.3,z,6.55,16.3,z,.06,metal)
  if(z<4.4)for(const y of [10,12.8,15.3]){
   p.box(5.85,y,z+1.5,1.48,.095,3.1,'#77604a')
   p.rod(6.55,y,z,6.55,y+2.7,z+3,.052,metal)
  }
 }
 porch.box(-6.48,1.86,.92,1.8,1.78,1.72,'#c9c9c3')
 for(let i=0;i<5;i++){
  porch.box(-6.48,1+i*.43,1.8,1.85,.05,.06,pewter)
  porch.box(-7.34+i*.43,1.86,1.8,.05,1.8,.06,pewter)
 }
}
function adventists(p){
 const plaster='#eeece1',trim='#f8f7ee'
 p.box(0,2.1,0,13.9,6.7,16.3,plaster)
 for(const s of [-1,1]){
  p.box(s*3.67,6.68,0,8.1,.25,16.9,'#939b9c',0,-s*.39)
  p.box(s*3.65,6.44,8.22,8.2,.25,.27,trim,0,-s*.39)
  p.box(s*4.62,5.47,8.34,4.96,.26,.65,trim)
  for(const v of [-5.5,-1.8,1.9,5.6])window(p.frame(s*7,0,v,s*PI/2),0,1.4,0,1.7,3.13,trim)
  window(p,s*4.3,1.21,8.23,1.9,3.75,trim)
  p.cyl(s*5.86,3.8,10.23,.32,7.7,'#7c694a')
  p.part('spire',s*5.86,7.8,10.23,2.1,9.8,2.12,'#234532')
 }
 gable(p,14.1,5.42,8.2,2.94,plaster,trim)
 p.part('cyl',0,6.65,8.35,1.41,.18,1.41,glass,0,0,0,PI/2)
 p.box(0,6.65,8.48,1.4,.045,.08,trim)
 window(p,0,.78,8.31,2.25,3.86,trim,'#474445',false)
 for(const r of [1.28,1.45,1.65])arch(p,0,3.5,8.46,r,trim,.1)
 steps(p,8.5,4.72,.8,5)
 for(let i=-19;i<=19;i++)if(Math.abs(i)>6)p.rod(i*.34,0,11,i*.34,1.76,11,.043,'#40403c')
 for(const s of [-1,1])p.box(s*4.35,1.32,11,4.6,.065,.08,'#40403c')
}
function belorechensky(p){
 const col='#f1e6cc',top='#396357'
 p.box(0,3.2,0,13.6,9.3,12.2,col)
 p.part('orb',0,7.74,0,14.25,5.2,12.82,top)
 p.cyl(0,10.51,0,.24,1.25,gold)
 for(const a of sides){
  const q=p.frame(0,0,0,a)
  const depth=a%PI?6.8:6.1
  for(const u of [-3.7,0,3.7]){
   q.box(u,3.95,depth,.35,7.95,.47,white)
   q.part('pyr',u,8.1,depth,.78,.7,.73,top)
  }
  for(const u of [-1.86,1.86]){
   window(q,u,4.43,depth+.06,1.47,2.38,white)
   q.box(u,2.28,depth+.06,1.64,2.29,.14,glass,0,0,2)
   q.box(u,2.28,depth+.17,.08,2.33,.09,white)
  }
 }
 const minaret=p.frame(-6.23,0,5.42)
 minaret.cyl(0,6.12,0,3.5,14.34,col)
 minaret.cyl(0,13.35,0,4.21,.48,top)
 drum(minaret,13.5,1.43,3.09,col,white,8)
 minaret.part('spire',0,16.85,0,3.14,.89,3.14,top)
 minaret.cyl(0,18,0,.2,1.68,gold)
}
function industryMosque(p){
 const cream='#f0d9a8',cap='#845839'
 p.box(0,3.4,0,12.2,9.41,12.2,cream)
 p.cyl(0,8.43,0,10.4,1.7,cream)
 p.part('orb',0,9.31,0,10.5,9.3,10.5,cap)
 p.cyl(0,14.09,0,.24,1.5,gold)
 for(const a of sides){
  const q=p.frame(0,0,0,a)
  q.box(0,7.79,6.17,12.58,.56,.56,'#ac8855')
  for(const x of [-4.2,0,4.2]){
   q.box(x,3.92,6.25,.55,7.83,.67,white)
   q.part('orb',x,8.38,6.2,1.04,1.22,1.1,cap)
   q.box(x,.5,6.32,.45,1.02,.51,cream,0,0,3)
  }
  for(const x of [-2.15,2.15]){
   window(q,x,1.07,6.18,1.94,5.42,white,glass)
   q.box(x,1.76,6.26,1.82,1.27,.05,'#9b7147',0,0,2)
  }
 }
}
function nicholasChapel(p){
 const stone='#f5ebdb'
 p.box(0,1.9,0,6.6,5.5,5.3,stone)
 p.box(0,5.14,0,7.2,.41,5.8,white)
 p.part('mansard',0,5.65,0,7.16,.85,5.8,pewter)
 for(const a of sides){
  const q=p.frame(0,0,0,a)
  const z=a%PI?3.3:2.65
  for(const x of [-1.47,1.47])window(q,x,.45,z+.08,1.94,3.84,stone,glass,false)
  for(const x of [-2.77,0,2.77])q.box(x,2.45,z+.23,.39,4.98,.46,white)
 }
 drum(p,6,1.32,1.42,white,stone,8)
 dome(p,7.42,1.55,pewter,false)
}
function iconChapel(p){
 p.box(0,2.54,0,7.15,7.46,6.93,cream)
 p.box(0,5.93,0,7.86,.43,7.73,white)
 p.part('pyr',0,6.86,0,8.35,1.62,8.13,'#984f43')
 p.cyl(0,2.56,-3.46,5.16,6.46,cream)
 p.part('orb',0,5.46,-3.44,5.28,2.53,5.28,gold)
 for(const s of [-1,1]){
  p.cyl(s*2.67,3.32,4.54,.67,5.41,white)
  p.cyl(s*2.67,5.75,4.54,1,.43,cream)
 }
 p.box(0,6,4.16,7.64,.38,2.72,white)
 gable(p,7.8,6.21,5.56,1.28,cream,white)
 window(p,0,.86,3.53,2.11,4.43,cream,'#604637',false)
 steps(p,4.5,5.82,.84,6)
 drum(p,7.19,2.19,2.86,white,cream,8)
 dome(p,10.16,2.34,gold,false)
}
function luch(p){
 p.box(0,1.76,0,6.4,5.82,6.45,'#a56637')
 for(const a of sides){
  const q=p.frame(0,0,0,a)
  for(const x of [-3.17,3.17])q.box(x,2.25,3.22,.2,4.5,.19,'#764826')
  q.box(0,4.57,3.33,6.9,.25,.36,'#8b5530')
 }
 for(const a of sides){
  const q=p.frame(0,0,0,a)
  for(let i=0;i<17;i++)q.box(0,.24*i,3.25,6.45,.077,.12,'#d7985b')
 }
 p.part('pyr',0,7.22,0,7.94,5.71,7.94,'#306659')
 for(const a of sides)p.frame(0,0,0,a).rod(3.67,4.5,3.67,0,10.12,0,.12,gold)
 p.cyl(0,10.26,0,.84,1.04,cream)
 dome(p,10.83,.76)
 window(p,0,.53,3.33,2.25,3.61,cream,'#5b3b24',false)
 steps(p,3.42,3.22,.57,4)
}

// Ось западного входа задаётся отдельно от положения метки.
// Для недостающих зданий контур нужен также для ходьбы, парковки и вида сверху.
export const churches=[
 ['holy','Крестовоздвиженская церковь',245,-3808,.835,29,holy,4649],
 ['baptism','Храм Константина и Елены',223,-3824,-.81,10,baptistery,11320],
 ['all','Церковь Всех Святых',1698,-3585,-1.26,15,saints,null,8,11],
 ['luke','Церковь святителя Луки',1494,14,1.68,21,luke,1795],
 ['assumption','Церковь Успения Пресвятой Богородицы',289,-4034,2.66,8,assumption,11295],
 ['springChurch','Храм иконы Божией Матери «Живоносный источник»',-2810,-3019,.16,22,spring,545],
 ['panteleimon','Храм Пантелеимона Целителя',470,-441,1.523,40,panteleimon,null,17,30],
 ['panteleimonSmall','Малый Пантелеимоновский храм',399,-442,1.5,13,smallPanteleimon,14846],
 ['intercession','Церковь Покрова Пресвятой Богородицы',-3637,-556,-.36,30,intercession,17666],
 ['alexander','Храм Александра Невского',2078,1759,-.66,19,alexander,null,10,10],
 ['george','Храм Георгия Победоносца',-2304,-1946,0,14,george,null,8,11],
 ['adventists','Церковь христиан адвентистов седьмого дня',601,-2664,-.72,10,adventists,2818],
 ['belorechenskyMosque','Мечеть · Белореченский',3090,-1368,.65,19,belorechensky,4983],
 ['industryMosque','Мечеть · Индустрия',-944,3118,.12,15,industryMosque,3155],
 ['nicholasChapel','Часовня святителя Николая Чудотворца',46,-124,.45,12,nicholasChapel,1540],
 ['nina','Храм святой равноапостольной Нины',-1026,265,.28,22,nina,null,19,19],
 ['luchChurch','Часовня Пантелеимона при санатории «Луч»',-20,332,0,14,luch,null,7,7],
 ['iconChapel','Часовня иконы Божией Матери «Скоропослушница»',935,258,-.42,15,iconChapel,null,8,9]
]
export const churchBuildings=new Set(churches.filter(row=>row[7]!=null).map(row=>row[7]))
export function registerChurches(buildings,places,atlas){
 for(const [key,name,x,z,a,h,,id,w,d] of churches){
  if(!atlas&&!places.some(p=>p[0]===name))places.push([name,x,z,'pin'])
  if(id!=null){
   if(atlas)buildings[id].splice(0,5,'public',h,1,'model',name)
   else buildings[id][0]=h
   continue
  }
  const ring=key==='panteleimon'?[455,-450,455,-432,485,-433,484,-439,487,-441,487,-444,484,-445,485,-450,455,-450]:
   [-1,1,1,-1,-1].flatMap((s,i)=>{
    const u=s*w/2,v=(i===1||i===2?1:-1)*d/2
    return [x+cos(a)*u-sin(a)*v,z+sin(a)*u+cos(a)*v]
   })
  if(atlas){
   buildings.push(['public',h,1,'church',name,ring])
  }else buildings.push([h,ring])
 }
}
export function renderChurches(art,height,atlas){
 for(const [key,name,x,z,a,h,build] of churches){
  const rec=atlas.keys.get(key)
  rec.top=h
  art.level('public',2250)
  art.identify(name)
  build(art.place(x,height(x,z),z,a))
 }
 art.identify(null)
}
