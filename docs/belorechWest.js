// Belorechenskaya: curb sections and residential frontages west of the bend.
export function belorechWest(art,height,map){
 const path=map.r[101][2]
 function point(x,offset){
  let i=0
  while(i+4<path.length&&x>path[i+2])i+=2
  const dx=path[i+2]-path[i],dz=path[i+3]-path[i+1],a=Math.atan2(dz,dx)
  return [x-offset*Math.sin(a),path[i+1]+(x-path[i])*dz/dx+offset*Math.cos(a),a]
 }
 function at(x,offset,rotation=0){
  const [u,z,a]=point(x,offset)
  return art.place(u,height(u,z),z,a+rotation)
 }
 function panel(a,b,offset,draw){
  const [x,z]=point(a,offset),[u,v]=point(b,offset)
  const y=height(x,z),rise=height(u,v)-y,run=Math.hypot(u-x,v-z)
  draw(art.place((x+u)/2,y+rise/2,(z+v)/2,Math.atan2(v-z,u-x)),run,rise,Math.hypot(run,rise),Math.atan2(rise,run))
 }

 art.level('land',380)
 for(const [a,b,d] of [[495,506,3.18],[510.5,515,3.18],[531,541,3.18],[547,556,-3.18],
  [561,571,3.18],[580,590,3.18],[604,610,3.18],[621,629,3.18]]){
  const n=Math.ceil((b-a)/1.2)
  for(let i=0;i<n;i++)panel(a+(b-a)*i/n,a+(b-a)*(i+1)/n,d,(p,w,rise,l,tilt)=>{
   p.part('box',0,.087,0,l-.018,.27,.152,i%3?'#a7a096':'#9c968a',0,tilt)
  })
 }

 function sheets(a,b,d,h,color,ridge,frame,base='#9a9284'){
  const count=Math.ceil((b-a)/3.5),out=d<0?1:-1
  for(let i=0;i<count;i++)panel(a+(b-a)*i/count,a+(b-a)*(i+1)/count,d,(p,w,rise,l,tilt)=>{
   p.part('box',0,h/2,0,l-.032,h,.076,color,0,tilt)
   p.part('box',0,.05,0,l,.248,.252,base,0,tilt)
   p.part('box',0,h,0,l-.024,.054,.097,frame,0,tilt)
   p.box(-w/2,h/2-rise/2,0,.085,h+.092,.119,frame)
   if(i===count-1)p.box(w/2,h/2+rise/2,0,.085,h+.092,.119,frame)
   for(let q=-w/2+.12;q<w/2-.045;q+=.143)p.box(q,h/2+q*rise/w,out*.051,.033,h-.041,.034,ridge)
  })
 }
 sheets(497.1,514.6,5.62,1.97,'#9ba09b','#8c948e','#7c827c')
 sheets(504.5,508.85,-5.41,1.95,'#784e50','#6b4448','#785c55')
 sheets(508.9,513.85,-5.41,2.03,'#578684','#54817d','#62807a')
 sheets(531.2,536.2,-5.35,1.43,'#a7aca7','#979f98','#858d84')
 sheets(548,553.75,-4.97,1.39,'#a5aaa6','#969d96','#838981')
 sheets(557.7,563.4,-4.97,1.44,'#a8aeaa','#999f9a','#7c877d')
 sheets(571.0,576.6,-4.15,1.36,'#a6aca7','#969d96','#889187')
 sheets(602.4,609.4,-6.03,1.82,'#9da39f','#909990','#825d52')
 sheets(621.9,625.4,-5.96,1.82,'#a2a7a0','#91998f','#865f55')
 sheets(620,629.7,5.44,1.78,'#989e96','#8d968b','#7c8579')

 // Steel rail fence with a low concrete plinth opposite the trellis.
 for(const [a,b] of [[568.15,573.4],[576.6,583.4],[585.1,589.35]]){
  const count=Math.ceil((b-a)/3)
  for(let i=0;i<count;i++)panel(a+(b-a)*i/count,a+(b-a)*(i+1)/count,4.13,(p,w,rise,l,tilt)=>{
   p.part('box',0,.19,0,l+.036,.49,.37,'#9b9488',0,tilt)
   for(const y of [.60,1.43])p.part('box',0,y,0,l-.024,.044,.053,'#464948',0,tilt)
   p.box(-w/2,.94-rise/2,0,.082,1.44,.088,'#464948')
   if(i===count-1)p.box(w/2,.94+rise/2,0,.082,1.44,.088,'#464948')
   const pickets=Math.ceil(w/.15)
   for(let k=1;k<pickets;k++){const t=k/pickets-.5;p.box(t*w,1.03+t*rise,0,.027,.97,.028,'#414747')}
  })
 }
 panel(563.5,568.35,-5.27,(p,w,rise,l,tilt)=>{
  for(const s of [-1,1])p.box(w/2*s,1.19+rise*s/2,0,.065,2.47,.074,'#536952')
  for(const y of [.78,1.30,1.82,2.31])p.part('box',0,y,0,l,.043,.049,'#5b7357',0,tilt)
  for(let q=-w/2+.44;q<w/2;q+=.44)p.box(q,1.4+q*rise/w,0,.035,1.85,.048,'#688064')
  p.part('hedge',-w*.19,1.84,-.15,2.4,1.07,.75,'#587744')
  p.part('hedge',w*.18,2.23,-.05,2.75,.81,.64,'#69804f')
 })

 // The recessed roller door and shallow garage canopy frame the hard apron.
 panel(618.1,621.85,-7.45,(p,w,rise,l,tilt)=>{
  p.part('box',0,1.13,0,l,2.23,.134,'#785c4a',0,tilt)
  for(let j=0;j<15;j++)p.part('box',0,.12+j*.142,.08,l-.085,.025,.026,'#685241',0,tilt)
  for(const s of [-1,1])p.box(s*(w/2+.09),1.18+s*rise/2,.18,.175,2.42,.24,'#9a8f7b')
  p.part('box',.37,2.36+.37*rise/w,.52,l-.34,.166,1.14,'#7b766a',0,tilt)
 })
 const awning=at(624.7,5.83)
 awning.part('pyr',0,2.3,0,2.98,1.27,1.77,'#536a52')

 art.level('trees',600)
 for(const [i,[x,off,h]] of [[506,6.25,8.4],[526,5.27,9.05],[540,-5.98,8.15],
  [546,7.09,9.1],[564,7.36,9.65],[582.7,-5.25,8.9],[589,6.3,9.6],[597.15,-6.53,9.79],
  [605.6,6.35,10.05],[611.0,-6.21,11.55],[618.2,6.46,9.75],[628.8,-6.15,10.56]].entries()){
  const p=at(x,off,i*.75),bark='#6b5944'
  p.cyl(0,h*.34,0,.43+(i%3)*.038,h*.71,bark)
  for(const t of [-1,1]){
   p.rod(0,h*.33,0,t*1.31,h*.65,t*.36,.172,bark)
   p.part('hedge',t*1.54,h*.74,t*.44,4.7,h*.43,4.85,t<0?'#517143':'#648249')
  }
  p.part('stone',.12,h*.85,-.12,5.0,h*.39,4.95,'#567744')
 }
 art.level('land')
}
