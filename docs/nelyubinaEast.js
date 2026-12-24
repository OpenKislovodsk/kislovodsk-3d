// Garden boundaries and planted verges on eastern Nelyubina, surveyed in 2025.
const walls=[
 [385,395,-5.2,'gate'],[417,424,-5.15,'stone'],[434,445,-5.8,'stone'],
 [451,463,5.4,'rail'],[471,482,5.4,'rail'],
 [501,510,-5.65,'stone'],[515,525,-6.0,'plaster'],[524,535,5.25,'plaster']
]
const trees=[
 [384,8.6],[391,7.6],[410,7.8],[415,-9.15],[423,7.5],
 [438,-7.2],[445,-8.8],[454,-7.7],[464,-9.7],[475,-6.95],
 [482,-8.65],[494,6.15],[501,-7.35],[511,-9],[520,-9.8],
 [523,8.7],[528,-7.9],[532,11.2],[533,-10.2],[538,8.8]
]
const aprons=[
 [410,-4.8,17.7,3.55,'parking'],[433,4.45,5.2,2.8,'drive'],
 [448,-4.8,5.05,3.9,'drive'],[468,4.45,4.75,2.5,'drive'],
 [503,4.45,4.55,2.65,'drive']
]

function along(roads,x,offset){
 const axis=roads[58][2]
 let i=0
 while(i+4<axis.length&&x>axis[i+2])i+=2
 const dx=axis[i+2]-axis[i],dz=axis[i+3]-axis[i+1],a=Math.atan2(dz,dx)
 return [x-offset*Math.sin(a),axis[i+1]+(x-axis[i])*dz/dx+offset*Math.cos(a),a]
}

function corridor(map){
 const segments=[]
 function add(path,width){
  for(let i=2;i<path.length;i+=2){
   const x=path[i-2],z=path[i-1],u=path[i],v=path[i+1]
   if(Math.max(x,u)<374||Math.min(x,u)>552||Math.max(z,v)<-1355||Math.min(z,v)>-1260)continue
   const dx=u-x,dz=v-z,den=dx*dx+dz*dz
   if(den)segments.push({x,z,dx,dz,den,width})
  }
 }
 for(const [width,,path] of [...map.r,...map.p])add(path,width/2+.18)
 const buildings=[]
 for(const [,path] of map.b){
  let west=Infinity,east=-Infinity,north=Infinity,south=-Infinity
  for(let i=0;i<path.length;i+=2){
   west=Math.min(west,path[i])
   east=Math.max(east,path[i])
   north=Math.min(north,path[i+1])
   south=Math.max(south,path[i+1])
  }
  if(east<374||west>552||south<-1355||north>-1260)continue
  add(path,.26)
  buildings.push({west,east,north,south,path})
 }
 return (x,z,radius)=>{
  for(const {west,east,north,south,path} of buildings){
   if(x<west||x>east||z<north||z>south)continue
   let inside=false
   for(let i=2;i<path.length;i+=2){
    const u=path[i-2],v=path[i-1],y=path[i+1]
    if((v>z)!==(y>z)&&x<u+(z-v)*(path[i]-u)/(y-v))inside=!inside
   }
   if(inside)return false
  }
  return segments.every(({x:u,z:v,dx,dz,den,width})=>{
   const t=Math.max(0,Math.min(1,((x-u)*dx+(z-v)*dz)/den))
   return Math.hypot(x-u-t*dx,z-v-t*dz)>=width+radius
  })
 }
}

export function nelyubinaEast(art,height,map){
 const clear=corridor(map),roads=map.r
 function at(x,offset,radius,turn=0){
  const [u,z,a]=along(roads,x,offset)
  if(clear(u,z,radius))return art.place(u,height(u,z),z,a+turn)
 }
 art.level('public',280)
 for(const [start,end,offset,style] of walls){
  const count=Math.ceil((end-start)/1.3),step=(end-start)/count
  for(let i=0;i<count;i++){
   const x=start+(i+.5)*step
   const [u,z,a]=along(roads,x,offset)
   if(!clear(u,z,step/2+.19))continue
   const [u0,z0]=along(roads,x-step*.49,offset),[u1,z1]=along(roads,x+step*.49,offset)
   const y0=height(u0,z0),y1=height(u1,z1),rise=y1-y0,run=Math.hypot(u1-u0,z1-z0)
   const tilt=Math.atan2(rise,run),span=Math.hypot(run,rise)
   const p=art.place(u,(y0+y1)/2,z,a)
   if(style==='gate'){
    p.part('box',0,.82,0,span+.023,1.7,.076,'#7e817b',0,tilt)
    for(let j=0;j<8;j++){
     const t=(j+.5)/8-.5
     p.box(t*run,.82+t*rise,.042,.029,1.58,.035,j%2?'#969b93':'#72766f')
    }
    if(i===0||i===count-1)p.box(0,.88,.015,.15,1.87,.15,'#5c625a')
    continue
   }
   const stone=style==='stone',rail=style==='rail',h=stone?.28:rail?.22:.89
   p.part('box',0,h*.48-.055,0,span+.024,h+.13,.29,stone?'#a39e8c':'#a9aaa0',0,tilt)
   p.part('box',0,h,.012,span+.038,.074,.355,stone?'#bcb5a0':'#bcbbb0',0,tilt)
   if(!rail)continue
   const color='#3c443a'
   for(const y of [h+.11,h+.69])p.part('box',0,y,0,span+.026,.039,.039,color,0,tilt)
   for(let j=0;j<5;j++){
    const t=(j+.5)/5-.5
    p.part('box',run*t,h+.4+t*rise,0,.036,.64,.033,color,0,(j%2?.11:-.11))
   }
  }
 }
 const sign=at(400,-4.6,.27,Math.PI/2)
 if(sign){
  sign.cyl(0,1.1,0,.06,2.20,'#707770')
  sign.box(0,2.08,0,.48,.5,.052,'#dfdfd7')
  sign.sign(0,2.08,.034,.431,.454,'P','#faf9ee','#245894',true)
 }
 art.level('trees',520)
 for(const [i,[x,offset]] of trees.entries()){
  const p=at(x,offset,2.55,i*.71)
  if(!p)continue
  const h=7.4+i*7%10*.46,bark='#655748'
  p.cyl(0,h*.35,0,.39,h*.70,bark)
  for(const side of [-1,1]){
   p.rod(0,h*.36,0,side*.9,h*.65,.39,.14,bark)
   p.part('hedge',side*1.05,h*.73,.43,3.8,h*.46,3.92,side<0?'#4c6e3c':'#587a43')
  }
  p.part('stone',.18,h*.88,-.36,4.45,h*.39,4.32,'#527444')
 }
 for(const [start,end,offset,kind] of [
  [380,392,6.2,'green'],[418,425,-6.8,'green'],[437,448,-5.8,'green'],
  [448,462,4.95,'purple'],[472,482,5.05,'purple'],[505,524,-4.65,'flower'],
  [525,538,5.5,'green']
 ]){
  for(let x=start,i=0;x<=end;x+=1.85,i++){
   const p=at(x,offset,1,i*.60)
   if(!p)continue
   const purple=kind==='purple',flower=kind==='flower'
   p.part('hedge',0,.42,0,2.08,.98+i%3*.12,1.46,purple?'#75434b':i%2?'#547347':'#607e48')
   if(flower){
    for(let j=0;j<4;j++)p.part('orb',(j-1.5)*.35,.71+j%2*.10,.32-j%3*.20,.15,.14,.13,j%2?'#e3e0cd':'#efdaca')
   }
  }
 }
 art.level('land')
}

export function paintNelyubinaEast(c,roads,real,fine){
 c.save()
 for(const [x,offset,w,d,kind] of aprons){
  const [u,z,a]=along(roads,x,offset),parking=kind==='parking'
  c.save()
  c.translate(u,z)
  c.rotate(a)
  c.fillStyle=parking?(real?'#797871':'#86847a'):(real?'#a5a397':'#b0aca1')
  c.fillRect(-w/2,-d/2,w,d)
  if(fine&&!parking){
   c.fillStyle='rgba(99,95,85,.36)'
   for(let t=-w/2+1.25;t<w/2;t+=1.28)c.fillRect(t,-d/2,.036,d)
  }
  c.restore()
 }
 c.restore()
}
