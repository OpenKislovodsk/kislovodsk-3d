// Residential frontages along 8 Marta, surveyed in 2025.
const fronts=[
 [481,513,-11.7,'brick',500],[515,532,10.9,'cream',525],
 [534,548,10.9,'cream',543],[561,575,9.7,'white',567],
 [577,607,10.15,'steel'],[587,607,-10.9,'brick',600]
]
const finishes={
 brick:{h:1.82,depth:.28,body:'#9c6752',cap:'#b88269',pier:'#aa7059',joint:'#a97862'},
 cream:{h:1.72,depth:.30,body:'#c6b798',cap:'#e0d2b4',pier:'#d1bea0',joint:'#b9ab90'},
 white:{h:1.65,depth:.28,body:'#d3d3c5',cap:'#e1d9c3',pier:'#dbcfb1',joint:'#c8c8ba'},
 steel:{h:1.79,depth:.09,body:'#a6adaa',cap:'#c2c7c3',pier:'#7e8881',joint:'#bac1be'}
}
const broadleaf=[
 [434,-8.2],[445,-8.9],[453,-9.9],[461,-8.5],[481,-12.1],[493,-12.2],
 [508,-13.2],[527,-9.8],[542,-12.3,'poplar'],[552,-13.2,'poplar'],[560,-10.1,'poplar'],
 [567,-13.4,'poplar'],[579,-11.0],[591,-9.4],[599,-12.4,'birch'],[605,-8.1],
 [436,8.6],[446,8.6],[455,9.1],[463,12.9],[479,9.6],[488,12.6],
 [509,14.5],[519,12.3],[534,13.2],[551,9.2],[573,15.1],[584,13.8],[600,14.1],[607,11.7]
]
const evergreens=[[501,11.8],[509,11.2],[528,12.8],[537,11.7],[549,12.25],[558,12.7],[562,12.8],[572,13.0]]

function point(roads,x,offset){
 const path=roads[1989][2]
 let i=0
 while(i+4<path.length&&x>path[i+2])i+=2
 const dx=path[i+2]-path[i],dz=path[i+3]-path[i+1],a=Math.atan2(dz,dx)
 return [x-offset*Math.sin(a),path[i+1]+(x-path[i])*dz/dx+offset*Math.cos(a),a]
}

function clearance(map){
 const lines=[],buildings=[]
 function add(path,width){
  for(let i=2;i<path.length;i+=2){
   const x=path[i-2],z=path[i-1],u=path[i],v=path[i+1]
   if(Math.max(x,u)<424||Math.min(x,u)>617||Math.max(z,v)<-1835||Math.min(z,v)>-1680)continue
   const dx=u-x,dz=v-z,den=dx*dx+dz*dz
   if(den)lines.push({x,z,dx,dz,den,width})
  }
 }
 for(const [width,,axis] of [...map.r,...map.p])add(axis,width/2+.20)
 for(const [,path] of map.b){
  let west=Infinity,east=-Infinity,north=Infinity,south=-Infinity
  for(let i=0;i<path.length;i+=2){
   west=Math.min(west,path[i])
   east=Math.max(east,path[i])
   north=Math.min(north,path[i+1])
   south=Math.max(south,path[i+1])
  }
  if(east<424||west>617||south<-1835||north>-1680)continue
  buildings.push({west,east,north,south,path})
  add(path,.16)
 }
 return (x,z,radius)=>{
  for(const {west,east,north,south,path} of buildings){
   if(x<west||x>east||z<north||z>south)continue
   let inside=false
   for(let i=2;i<path.length;i+=2){
    const u=path[i-2],v=path[i-1],w=path[i+1]
    if((v>z)!==(w>z)&&x<u+(z-v)*(path[i]-u)/(w-v))inside=!inside
   }
   if(inside)return false
  }
  return lines.every(({x:u,z:v,dx,dz,den,width})=>{
   const t=Math.max(0,Math.min(1,((x-u)*dx+(z-v)*dz)/den))
   return Math.hypot(x-u-t*dx,z-v-t*dz)>=width+radius
  })
 }
}

export function martaMiddle(art,height,map){
 const clear=clearance(map),roads=map.r
 function at(x,offset,radius,turn=0){
  const [u,z,a]=point(roads,x,offset)
  if(clear(u,z,radius))return art.place(u,height(u,z),z,a+turn)
 }
 function panel(start,end,offset,depth){
  const [x0,z0]=point(roads,start,offset),[x1,z1]=point(roads,end,offset)
  const x=(x0+x1)/2,z=(z0+z1)/2,run=Math.hypot(x1-x0,z1-z0)
  const radius=depth/2+.27
  const steps=Math.ceil(run/.32)
  for(let j=0;j<=steps;j++){
   const t=j/steps
   if(!clear(x0+(x1-x0)*t,z0+(z1-z0)*t,radius))return
  }
  const y0=height(x0,z0),y1=height(x1,z1),rise=y1-y0,a=Math.atan2(z1-z0,x1-x0)
  return {
   p:art.place(x,(y0+y1)/2,z,a),rise,run,span:Math.hypot(run,rise),tilt:Math.atan2(rise,run)
  }
 }
 art.level('public',280)
 for(const [start,end,offset,style,gate] of fronts){
  const {h,depth,body,cap,pier,joint}=finishes[style],steel=style==='steel',face=-Math.sign(offset)
  const width=3.44,g0=gate-width/2,g1=gate+width/2
  const ranges=gate?[[start,g0],[g1,end]]:[[start,end]]
  for(const [a,b] of ranges){
   const count=Math.ceil((b-a)/1.32),step=(b-a)/count
   for(let i=0;i<count;i++){
    const block=panel(a+i*step,a+(i+1)*step,offset,depth)
    if(!block)continue
    const {p,rise,run,span,tilt}=block
    p.part('box',0,h/2-.06,0,span+.031,h+.15,depth,body,0,tilt)
    p.part('box',0,h+.008,0,span+.045,.081,depth+.11,cap,0,tilt)
    if(steel){
     for(let j=0;j<7;j++){
      const t=(j+.5)/7-.5
      p.box(t*run,h*.51+t*rise,face*.053,.025,h*.95,.025,j%2?joint:pier)
     }
    }else{
     for(let j=0;j<4;j++)p.part('box',0,h*(.18+j*.17),face*(depth*.50+.011),span-.015,.017,.018,joint,0,tilt)
    }
    if(i%4===0||i===count-1){
     p.box(0,h*.46,0,.33,h*1.15,depth+.11,pier)
     p.box(0,h*1.045,0,.43,.11,depth+.19,cap)
    }
   }
  }
  if(!gate)continue
  const result=panel(g0,g1,offset,.20)
  if(result){
   const {p,run,rise}=result,gateH=1.79,brown='#684438',iron='#815b46'
   for(const side of [-1,1]){
    p.box(side*run*.251,gateH/2+side*rise/4,0,run*.492,gateH,.095,brown)
    p.box(side*run*.501,gateH*.55+side*rise/2,0,.31,gateH*1.19,.35,pier)
    p.box(side*run*.501,gateH*1.14+side*rise/2,0,.41,.10,.42,cap)
    p.box(.104*side,.89,face*.068,.064,.045,.026,'#b7a68e')
   }
   for(let j=-8;j<=8;j++){
    const t=j/18
    p.box(t*run,gateH/2+t*rise,face*.052,.032,gateH*.936,.019,iron)
   }
  }
 }
 art.level('trees',505)
 for(const [i,[x,offset,type]] of broadleaf.entries()){
  const slender=type==='poplar',birch=type==='birch',p=at(x,offset,slender?1.64:2.23,i*.73)
  if(!p)continue
  const h=(slender?10.8:7.5)+(i*7%10)*.46,bark=birch?'#d9d7cd':'#6a5b49'
  if(birch){
   p.rod(0,0,0,1.28,h*.73,.27,.20,bark)
   for(let j=1;j<=4;j++)p.box(j*.24,j*h*.14,.087+j*.041,.19,.066,.07,'#55534a',0,-.18)
   p.rod(.65,h*.40,.15,-.15,h*.67,.41,.116,bark)
  }else p.cyl(0,h*.35,0,slender?.27:.41,h*.70,bark)
  if(slender){
   for(let j=0;j<3;j++)p.part('hedge',0,h*(.55+j*.14),.04,2.8-j*.29,h*.43,2.48-j*.25,j%2?'#5b804a':'#527643')
  }else{
   const shift=birch?.8:0
   for(const side of [-1,1]){
    if(!birch)p.rod(0,h*.35,0,side*.91,h*.66,.38,.15,bark)
    p.part('hedge',side*.93+shift,h*.70,.35,3.46,h*.46,3.7,side<0?'#4d713c':'#5d8048')
   }
   p.part('stone',shift+.1,h*.84,-.18,4.05,h*.39,4.22,'#567744')
  }
 }
 for(const [i,[x,offset]] of evergreens.entries()){
  const p=at(x,offset,1.19,i*.81)
  if(!p)continue
  const h=4.3+i%3*.57
  p.cyl(0,h*.28,0,.18,h*.56,'#625a43')
  for(let j=0;j<3;j++)p.part('hedge',0,h*(.38+j*.23),0,1.45-j*.22,h*.48,1.38-j*.18,j%2?'#436347':'#3c5c3d',j*.62)
 }
 for(const [start,end,offset] of [[432,460,7.9],[436,461,-7.75],[525,555,-8.5],[540,552,8.9],[564,575,-8.9],[592,608,8.8]]){
  for(let x=start,i=0;x<=end;x+=2.7,i++){
   const p=at(x,offset+(i%3-1)*.38,.92,i*.8)
   if(p)p.part('hedge',0,.40,0,1.94,1.07+i%3*.16,1.58,i%2?'#577842':'#4d703c')
  }
 }
 art.level('land')
}
