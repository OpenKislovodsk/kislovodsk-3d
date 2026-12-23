// Voykova at Delegatskaya. Dimensions and planting intervals are approximate.
export function voyGate(art,height,r,p,b,lamps=[]){
 const {atan2,cos,sin,hypot,PI,ceil}=Math
 const [,,x0,z0,x1,z1]=r[429][2],a=atan2(z1-z0,x1-x0),c=cos(a),s=sin(a)
 const brick='#a35643',sand='#d8c0a1',cream='#ede2cd',tile='#664b42',dark='#282e32',glass='#405768'
 function at(x,d){
  const u=x-d*s,v=z0+(x-x0)*s/c+d*c
  return art.place(u,height(u,v),v,a+(d>0?PI:0))
 }
 function face(id,i,j){
  const path=b[id][5],dx=path[j]-path[i],dz=path[j+1]-path[i+1]
  let h=0
  for(let k=0;k<path.length-2;k+=2)h+=height(path[k],path[k+1])
  return [art.place(path[i]+dx/2,h/(path.length/2-1),path[i+1]+dz/2,atan2(dz,dx)),hypot(dx,dz)]
 }
 art.level('land',390)
 // The gates lie behind the aprons. Leave the road-side openings unobstructed.
 for(const [lo,hi,d,col,gate] of [
  [1080,1097.5,-9.2,brick],[1097.5,1102.5,-9.2,'#236867',true],[1102.5,1120,-9.2,brick],
  [1125,1148,-9.2,'#b48f72'],[1153,1187,-9.2,sand],[1190,1216,-6.65,sand],
  [1081,1096,10.5,brick],[1096,1101,10.5,'#683830',true],[1101,1109,10.5,brick],
  [1114,1132,10.5,brick],[1132,1147.4,10.5,'#bea991'],[1147.4,1152.6,10.5,dark,true],
  [1152.6,1178,10.5,'#bea991'],[1178,1189,8.4,'#8d9294'],[1194,1219,8.4,'#8d9294']
 ]){
  const sheet=d===8.4,n=gate?2:ceil((hi-lo)/3.1),w=(hi-lo)/n/c
  for(let i=0;i<n;i++){
   const f=at(lo+(i+.5)*w*c,d),h=gate?2.46:sheet?1.9:2.04
   f.box(0,h/2-.23,0,w+.018,h+.46,sheet?.1:.25,col)
   f.box(0,h,0,w+.04,.12,sheet?.16:.39,sheet?'#64666b':tile)
   if(!sheet){
    f.box(0,.11,.075,w,.82,.22,gate?col:'#9a8675')
    const u=-w*.5
    f.box(u,h/2,0,.32,h+.35,.39,gate?dark:col)
    f.box(u,h+.18,0,.43,.11,.49,tile)
   }
   if(gate||sheet)for(let j=-5;j<=5;j++)
    f.box(j*w/11,h/2,sheet?.062:.144,.043,h-.09,.046,sheet?'#b8babb':'#272b2b')
   if(gate){
    f.box(0,1.98,.17,w,.094,.063,'#343b3a')
    f.box(0,.33,.17,w,.094,.063,'#343b3a')
    for(const y of [.59,1.69])f.cyl(0,y,.18,.21,.19,'#b5935f')
   }
  }
 }
 for(const x of [1085,1088,1091,1094,1106,1109,1112]){
  const f=at(x,-5.9),h=6.6+cos(x*.5)
  f.cyl(0,.73,0,.28,2.17,'#604d39')
  f.part('stone',0,h*.41,0,2.76,h*.84,2.6,'#294c31',x)
  f.part('spire',0,h*.85,0,2.12,h*.88,2.24,'#335937',x)
 }
 for(const x of [1129,1132,1135,1138,1141,1144,1156,1159,1162,1165,1182,1185,1206,1209]){
  const f=at(x,-5.8)
  f.part('hedge',0,.86,0,4.15,2.23+cos(x)*.5,2.86,'#547236',x)
 }
 for(const [x,d] of [[1116,-5.9],[1131,-6],[1143,-6],[1157,-6],[1167,-5.8],[1176,-6],[1185,-5.7],
  [1204,-5],[1213,-5],[1086,6.8],[1108,7.1],[1121,6.4],[1133,6.6],[1170,7],[1176,6.8],[1200,6]]){
  const f=at(x,d),[u,,v]=f.world(0,0,0)
  if(lamps.some(([l,m])=>hypot(l-u,m-v)<1.5))continue
  f.cyl(0,2.28,0,.39,5.37,'#57493d')
  for(let j=-1;j<=1;j++){
   const z=sin(x+j),y=6.78+cos(x)+.99*(1-j*j)
   f.rod(0,2.64,0,j*1.86,y-.72,z,.18,'#57493d')
   f.part('stone',j*1.86,y,z,5.26,6.43,4.83,j?'#496737':'#638144',j+x)
  }
 }
 for(let x=1181;x<1218;x+=1.65)at(x,-3.07).box(0,-.021,0,1.79,.34,.18,'#f4f0df')
 for(let x=1087;x<1109;x+=1.65){
  if(x>1095&&x<1102)continue
  const f=at(x,5.04)
  f.box(0,-.065,0,1.8,.41,2.26,'#785b44')
  f.part('hedge',0,.27,0,1.83,.7,1.89,'#5a7c35',x)
  for(let j=-2;j<=2;j++)f.part('stone',j*.33,.6,.47*cos(x+j),.33,.25,.31,j?'#d36660':'#f3da8b',x+j)
 }
 // Recessed glazing, arch and stone plinth of the two-storey south facade.
 const [home,w]=face(14473,6,0)
 home.box(0,2.5,.035,w,8.48,.22,sand)
 home.box(0,-.43,.13,w,2.34,.25,'#96846c')
 for(const y of [3.4,6.63])home.box(0,y,.14,w+.13,.17,.38,cream)
 for(const x of [-3.48,0,3.48])for(const y of [1.98,4.92]){
  if(!x&&y>3)continue
  home.box(x,y,.182,1.83,1.92,.18,cream)
  home.box(x,y,.29,1.61,1.7,.073,glass)
  home.box(x,y,.36,.075,1.74,.09,tile)
  home.box(x,y+.38,.36,1.62,.075,.09,tile)
  home.box(x,y-1,.32,2.1,.14,.45,cream)
 }
 home.box(0,4.47,.21,2.72,1.37,.21,glass)
 for(let i=0;i<16;i++){
  const a=i*PI/16,t=(i+1)*PI/16
  home.rod(1.38*cos(a),5.14+1.38*sin(a),.35,1.38*cos(t),5.14+1.38*sin(t),.35,.16,cream)
  const u=(i-7.5)*.17,h=Math.sqrt(1.36**2-u*u)
  home.box(u,5.14+h/2,.21,.171,h,.21,glass)
 }
 for(const x of [-1.38,1.38])home.box(x,4.46,.35,.15,1.42,.16,cream)
 home.box(0,5.14,.35,2.64,.084,.09,tile)
 home.box(0,5.08,.35,.09,2.64,.09,tile)
 home.box(0,3.72,.37,3.13,.14,.57,cream)
 // Existing checkpoint footprint. Keep the raised boom clear of the entry lane.
 const yellow='#e1ae53',grey='#7b8184'
 for(const [i,j] of [[0,10],[2,0]]){
  const [f,w]=face(4564,i,j),h=b[4564][1]
  f.box(0,h/2-.56,.012,w,h+1.12,.126,yellow)
  f.box(0,-.23,.054,w,1.19,.15,'#756d5f')
  f.box(0,1.94,.077,3.77,1.58,.098,cream)
  f.box(0,1.94,.14,3.54,1.38,.062,glass)
  for(const x of [-.94,0,.94])f.box(x,1.94,.177,.085,1.41,.05,cream)
  f.box(0,2.29,.177,3.58,.068,.05,cream)
  f.box(0,h,.17,w+.46,.28,.83,grey)
 }
 const [roof]=face(4564,2,0),top=b[4564][1]
 roof.box(0,top,-1.5,5.26,.2,3.29,grey)
 roof.box(.5,top,-4.08,4.26,.2,1.87,grey)
 for(const [i,j] of [[4,2],[6,4],[8,6],[10,8]]){
  const [f,span]=face(4564,i,j)
  f.box(0,top/2-.56,.02,span,top+1.12,.12,yellow)
  f.box(0,-.23,.072,span,1.19,.15,'#756d5f')
  f.box(0,top,.07,span+.18,.28,.21,grey)
  if(i===4){
   f.box(0,1.22,.091,1.29,2.47,.12,cream)
   f.box(0,1.17,.16,1.14,2.39,.085,dark)
   f.box(0,1.71,.214,.94,.97,.04,glass)
   f.box(.42,1.1,.25,.07,.29,.1,cream)
  }
 }
 const baseArm=height(1231,-575),arm=art.place(1231,baseArm,-575)
 arm.box(0,.45,0,.43,1.25,.41,'#c54d37')
 for(let i=0;i<8;i++)arm.rod(0,1+.43*i,-i*.13,0,1+.43*(i+1),-(i+1)*.13,.12,i%2?'#c54d37':cream)
 const pipe='#488985'
 for(const z of [-580.3,-574.8]){
  const base=height(1232,z)
  art.place(1232,base,z).rod(0,-.2,0,0,5.33+baseArm-base,0,.15,pipe)
 }
 arm.rod(1,5.33,.2,1,5.33,-5.3,.15,pipe)
 art.level('land')
}
