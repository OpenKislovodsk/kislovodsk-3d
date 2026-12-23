// Fences, gates and planted frontages on Belorechenskaya, surveyed in 2025.
const fenceRuns=[
 [650,678,-4.55,'sheet'],[680,694,-4.7,'sheet'],
 [663,674,4.75,'cream'],[704,715,-4.7,'brick'],[719,739,-4.7,'cream'],
 [726,736,5.1,'sheet'],[741,753,4.65,'sheet'],
 [754,768,-4.75,'utility'],[774,785,-5.1,'utility']
]
const treeSites=[
 [649,-9],[656,-8.3],[669,-7.8],[677,-10.8],[687,-10.3],[698,-8.1],
 [709,-9.0],[724,-10.2],[739,-8.2],[748,-7.85],[773,-10.0],[783,-9.5],
 [682,8.1],[696,7.5],[735,8.3],[755,12.1],[770,10.5],[781,11.5]
]
const gates=[
 {x:668,offset:4.75,width:3.3,type:'arched'},
 {x:709,offset:-4.7,width:3.14,type:'turquoise'},
 {x:780,offset:-5.1,width:3.43,type:'red'}
]
const styles={
 sheet:{height:1.58,color:'#7e4240',cap:'#69423e',depth:.075},
 brick:{height:1.80,color:'#96634d',cap:'#ac7b62',depth:.28},
 cream:{height:1.83,color:'#c5b498',cap:'#ded0b2',depth:.31},
 utility:{height:1.55,color:'#bcbfb8',cap:'#d2d4ca',depth:.26}
}

function point(roads,x,offset){
 const path=roads[101][2]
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
   if(Math.max(x,u)<638||Math.min(x,u)>797||Math.max(z,v)<-1835||Math.min(z,v)>-1715)continue
   const dx=u-x,dz=v-z,den=dx*dx+dz*dz
   if(den)lines.push({x,z,dx,dz,den,width})
  }
 }
 for(const [width,,axis] of [...map.r,...map.p])add(axis,width/2+.19)
 for(const [,path] of map.b){
  let west=Infinity,east=-Infinity,north=Infinity,south=-Infinity
  for(let i=0;i<path.length;i+=2){
   west=Math.min(west,path[i])
   east=Math.max(east,path[i])
   north=Math.min(north,path[i+1])
   south=Math.max(south,path[i+1])
  }
  if(east<638||west>797||south<-1835||north>-1715)continue
  buildings.push({west,east,north,south,path})
  add(path,.13)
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

export function belorechEast(art,height,map){
 const clear=clearance(map),roads=map.r
 function at(x,offset,radius,turn=0){
  const [u,z,a]=point(roads,x,offset)
  if(clear(u,z,radius))return art.place(u,height(u,z),z,a+turn)
 }
 art.level('public',280)
 for(const [start,end,offset,style] of fenceRuns){
  const {height:h,color,cap,depth}=styles[style],sheet=style==='sheet'
  const count=Math.ceil((end-start)/1.37)
  const stops=Array.from({length:count+1},(_,i)=>start+(end-start)*i/count)
  for(const door of gates){
   if(door.offset===offset&&door.x>start&&door.x<end)stops.push(door.x-door.width/2,door.x+door.width/2)
  }
  stops.sort((a,b)=>a-b)
  for(let i=1;i<stops.length;i++){
   const x=stops[i-1],end=stops[i],center=(x+end)/2
   if(end-x<.035||gates.some(d=>d.offset===offset&&Math.abs(d.x-center)<d.width/2))continue
   const [x0,z0]=point(roads,x,offset),[x1,z1]=point(roads,end,offset)
   const u=(x0+x1)/2,z=(z0+z1)/2,a=Math.atan2(z1-z0,x1-x0),run=Math.hypot(x1-x0,z1-z0)
   if(!clear(u,z,run/2+depth/2))continue
   const y0=height(x0,z0),y1=height(x1,z1),rise=y1-y0,span=Math.hypot(run,rise)
   const p=art.place(u,(y0+y1)/2,z,a),tilt=Math.atan2(rise,run),face=-Math.sign(offset)
   p.part('box',0,h/2-.066,0,span+.025,h+.17,depth,color,0,tilt)
   p.part('box',0,h,0,span+.04,.076,depth+.1,cap,0,tilt)
   if(sheet){
    for(let j=0;j<7;j++){
     const t=(j+.5)/7-.5
     p.box(t*run,h*.5+t*rise,face*.049,.029,h*.91,.031,j%2?'#90534c':'#70413d')
    }
   }else{
    for(let row=0;row<3;row++){
     p.part('box',0,h*(.22+row*.19),face*(depth/2+.009),span-.017,.018,.023,cap,0,tilt)
    }
    if(i%3===1){
     const y=h*.53-rise/2
     p.box(-run/2,y,0,.37,h*1.10,depth+.145,color)
     p.box(-run/2,y+h*.56,0,.44,.096,depth+.22,cap)
    }
   }
  }
 }
 for(const {x,offset,width,type} of gates){
  const p=at(x,offset,width/2+.10)
  if(!p)continue
  const arch=type==='arched',turquoise=type==='turquoise',face=-Math.sign(offset)
  const dark=arch?'#3f3a35':turquoise?'#477c73':'#874c42'
  const highlight=arch?'#685c50':turquoise?'#629488':'#a36355'
  if(arch){
   const columns=20
   for(let i=0;i<columns;i++){
    const t=(i+.5)/columns*2-1,h=1.65+.35*Math.sqrt(1-t*t)
    p.box(width*t/2,h/2,0,width/columns+.012,h+.058,.115,dark)
    p.box(width*t/2,h+.075,face*.022,width/columns+.014,.15,.155,'#c7b18d')
   }
  }else{
   p.box(0,.92,0,width,1.94,.105,dark)
   p.box(0,1.89,face*.031,width+.04,.068,.14,highlight)
  }
  const h=arch?1.57:1.84
  for(let j=-4;j<=4;j++){
   p.box(j*width/10,h/2,face*.063,j===0?.045:.018,h,.018,highlight)
  }
  for(const side of [-1,1])p.box(.12*side,.94,face*.077,.061,.063,.034,'#bab4a6')
 }
 art.level('trees',520)
 for(const [i,[x,offset]] of treeSites.entries()){
  const p=at(x,offset,2.32,i*.83)
  if(!p)continue
  const h=7.8+(i*7%10)*.49+(x>776?1:0),bark='#6b5b47'
  p.cyl(0,h*.36,0,.42,h*.72,bark)
  for(const side of [-1,1]){
   p.rod(0,h*.37,0,side*.89,h*.68,.39,.15,bark)
   p.part('hedge',side*1.07,h*.72,.34,3.55,h*.45,3.94,side<0?'#4c713e':'#5e7d46')
  }
  p.part('stone',.09,h*.85,-.25,4.34,h*.42,4.27,'#53743e')
 }
 for(const [start,end,offset] of [[651,681,-6.6],[666,693,6.45],[728,751,6.8],[761,783,9.2]]){
  for(let i=0,x=start;x<=end;x+=2.55,i++){
   const p=at(x,offset+(i%3-1)*.25,1.05,i*.73)
   if(!p)continue
   p.part('hedge',0,.42,0,2.02,1.03+i%4*.15,1.72,i%2?'#547640':'#496840')
  }
 }
 art.level('land')
}
