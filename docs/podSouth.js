// Подгорная от Артёма до Гагарина. Отступы и высоты оград приблизительные.
export function podSouth(art,height,r,p,b){
 const {sin,cos,atan2,ceil,hypot,PI}=Math
 const road=r[443][2],white='#ece8df',dark='#42413e',rock='#918470'
 function at(z,d){
  let k=2
  while(road[k+1]<z)k+=2
  const dx=road[k]-road[k-2],dz=road[k+1]-road[k-1],a=atan2(dz,dx)
  const x=road[k]+dx*(z-road[k+1])/dz-d*sin(a),v=z+d*cos(a)
  return art.place(x,height(x,v),v,a+(d>0?PI:0))
 }
 art.level('land',395)
 // Белые переплёты, закрытые лоджии и отливы на угловом доме.
 const [,,floors,,,outline]=b[3647],h=b[3647][1]
 let base=0
 for(let i=0;i<8;i+=2)base+=height(outline[i],outline[i+1])/4
 for(const [u,v,n] of [[4,2,6],[2,0,4]]){
  const x=outline[u],z=outline[u+1],dx=outline[v]-x,dz=outline[v+1]-z
  const f=art.place(x+dx/2,base,z+dz/2,atan2(dz,dx)),w=hypot(dx,dz)
  f.box(0,h/2,.025,w,h,.07,'#c3baac')
  f.box(0,.14,.088,w,1.34,.14,'#81877f')
  f.box(0,h-.08,.13,w+.1,.17,.4,'#968c80')
  for(let i=0;i<floors;i++){
   const y=h*(i+.56)/floors
   for(let j=0;j<n;j++){
    const a=w*((j+.5)/n-.5),bay=u===4&&(j===1||j===4)
    const s=bay?2.86:1.86,t=bay?.76:.12
    if(bay){
     f.box(a,y-.77,.39,s,1.5,.76,'#b6b7af')
     f.box(a,y+.47,.39,s,1.15,.76,'#b1bbc0')
    }
    f.box(a,y,t,s,1.71,.13,white)
    f.box(a,y,t+.08,s-.17,1.55,.065,bay?'#68808a':'#50616a')
    for(const k of [-1,1])f.box(a+k*s/6,y,t+.12,.062,1.54,.055,white)
    f.box(a,y+.41,t+.12,s,.056,.052,white)
    f.box(a,y-.88,t+.06,s+.17,.09,.34,white)
   }
  }
 }
 // Пролёты привязаны к уклону. Светлый бетон и бордовый профлист за Громова.
 for(const [lo,hi,d,style] of [
  [1278,1301,-4,'lime'],[1301,1306,-4,'green'],[1306,1332,-4,'lime'],
  [1298,1328,4.4,'brown'],[1340,1356,-4.1,'sheet'],[1360,1374,-4.1,'sheet'],
  [1375,1388,-4.15,'sheet'],[1378,1383,7.3,'blue'],[1383,1393,7.3,'grey'],
  [1394,1414,4.8,'brick'],[1414,1423,4.8,'zinc'],[1423,1435,4.8,'zinc'],
  [1441,1450,4.8,'mesh'],[1450,1477,4.8,'mesh']
 ]){
  const n=ceil((hi-lo)/2.7),step=(hi-lo)/n
  for(let i=0;i<n;i++){
   const z=lo+(i+.5)*step,f=at(z,d)
   const w=step/Math.abs(f.world(1,0,0)[2]-f.world(0,0,0)[2])+.05
   const stone=['mesh','brick','zinc'].includes(style)
   const y=stone?1.35:style==='lime'?.69:style==='brown'?1.25:.38
   const color={lime:'#eee5cf',green:'#216555',brown:'#745143',sheet:'#8f4a3f',blue:'#577f95',grey:'#b5afa1',brick:'#9d5940',zinc:'#939596'}[style]
   const gate=style==='green'||style==='blue'
   f.box(0,y/2-.32,0,w,y+.64,.32,stone?rock:gate?color:style==='lime'||style==='brown'?'#7b4438':'#cec5b3')
   if(stone){
    for(let j=0;j<4;j++)for(let k=-1;k<=1;k++){
     const s=sin(z+j*5+k)
     f.box(k*w/3+.045*s,.18+j*.337,.195,w*.32,.323,.11,['#b19b81','#827464','#a89479'][1+Math.round(s)],0,s*.045)
    }
   }
   const top=y+(gate?1.98:1.54)
   f.box(-w/2,y+.74,0,.1,top-y+.3,.21,stone?dark:color)
   f.box(0,top,0,w,.09,.27,style==='lime'?'#89583c':dark)
   if(style==='mesh'){
    for(let j=-3;j<=3;j++)f.box(j*w/7,y+.78,0,.017,1.55,.017,dark)
    for(let j=1;j<=4;j++)f.box(0,y+j*.3,0,w,.016,.016,dark)
   }else{
    f.box(0,(top+y)/2,0,w,top-y,.135,color)
    if(gate||style==='sheet'||style==='zinc')for(let j=-5;j<=5;j++)f.box(j*w/11,(top+y)/2,.075,.042,top-y,.043,color)
    if(gate)for(const j of [.54,1.76])f.box(0,j,.125,w,.08,.063,dark)
   }
  }
 }
 // Два низких гаража, ступенчатая кровля.
 for(const z of [1408,1413]){
  const f=at(z,-6.88)
  f.box(0,1,0,4.86,3.38,4.8,'#c6b699')
  f.box(0,2.75,0,5.03,.19,5.21,'#94918b')
  f.box(0,2.58,2.49,4.97,.11,.19,'#d4b55a')
  for(const j of [-1,1]){
   f.box(j*.947,1.18,2.421,1.87,2.71,.1,'#77392d')
   f.box(j*.126,1.17,2.5,.08,.24,.064,dark)
   for(const y of [.69,2.3])f.box(j*.947,y,2.479,1.82,.065,.041,'#66312a')
  }
 }
 for(const [a,end,d] of [[1342,1374,4.7],[1445,1473,-4.7],[1446,1476,4.27]]){
  for(let z=a;z<end;z+=1.27){
   const f=at(z,d+.052*cos(z))
   f.part('hedge',0,.085,0,1.86,.42+.18*sin(z),.66,cos(3*z)>0?'#688338':'#758a42',.045*sin(z))
  }
 }
 for(const [z,d] of [[1327,-5],[1345,6.4],[1369,-6.6],[1430,5.9],[1444,-5.3],[1448,3.9],[1453,-4.7],[1459,3.77],[1462,-4.6],[1468,3.83],[1472,-4.8],[1476,3.89]]){
  const f=at(z,d),H=6.1+sin(z)
  f.cyl(0,1.78,0,.28,4.47,'#685545')
  for(let k=-1;k<=1;k++){
   f.rod(0,2.1,0,k*1.55,H-.58,sin(z+k),.16,'#675341')
   f.part('stone',k*1.61,H+.8*cos(k*2),sin(z+k),4.87,5.4,4.86,['#3e632a','#597936','#54762e'][k+1],z)
  }
 }
}
