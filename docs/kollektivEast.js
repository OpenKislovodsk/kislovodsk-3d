// Green verges and patched pavement on Kollectivnaya, surveyed in 2025.
const spruceSites=[
 [838,-11.9],[846,-15],[857,-19.7],[867,-11.4],[875,-8.2],
 [885,-8.8],[895,-9.9],[903,-9.6],[910,-9],[918,-8.8],[923,-8.3]
]
const deciduousSites=[[830,-13],[836,-17.3],[845,-20.1],[850,-9.1],[862,-8.1],[872,-13.3],[891,-13.4],[916,-18.2]]
const walkRuns=[[867,885],[895,916]]
const aprons=[[835,4.2,5.3,2.8],[857,4.4,4.9,3.2],[868,4.2,4.3,2.9],[898,4.35,6.0,3.2],[912,4.55,5.8,3.5]]
const patches=[[837,-.68,2.65,1.22],[845,-1.18,3.9,1.12],[856,.83,4.32,1.29],[873,-.52,3.65,1.41],[893,.42,3.86,1.56],[911,-.42,3.12,1.37]]

function point(roads,x,offset=0){
 const path=roads[179][2]
 let i=0
 while(i+4<path.length&&x>path[i+2])i+=2
 const dx=path[i+2]-path[i],dz=path[i+3]-path[i+1],a=Math.atan2(dz,dx)
 return [x-Math.sin(a)*offset,path[i+1]+(x-path[i])*dz/dx+Math.cos(a)*offset,a]
}

function siteClearance(map){
 const edges=[],buildingAreas=[]
 function add(path,width){
  for(let i=2;i<path.length;i+=2){
   const x=path[i-2],z=path[i-1],u=path[i],v=path[i+1],dx=u-x,dz=v-z,len=dx*dx+dz*dz
   if(len&&Math.max(x,u)>815&&Math.min(x,u)<936&&Math.max(z,v)>-1223&&Math.min(z,v)<-1115)edges.push({x,z,dx,dz,len,width})
  }
 }
 for(const [width,,path] of [...map.r,...map.p])add(path,width/2+.24)
 for(const [,path] of map.b){
  let west=Infinity,east=-Infinity,north=Infinity,south=-Infinity
  for(let i=0;i<path.length;i+=2){
   west=Math.min(west,path[i])
   east=Math.max(east,path[i])
   north=Math.min(north,path[i+1])
   south=Math.max(south,path[i+1])
  }
  if(east<815||west>936||south<-1223||north>-1115)continue
  buildingAreas.push({west,east,north,south,path})
  add(path,.22)
 }
 return (x,z,radius)=>{
  for(const {west,east,north,south,path} of buildingAreas){
   if(x<west||x>east||z<north||z>south)continue
   let inside=false
   for(let i=2;i<path.length;i+=2){
    const u=path[i-2],v=path[i-1],y=path[i+1]
    if((v>z)!==(y>z)&&x<u+(z-v)*(path[i]-u)/(y-v))inside=!inside
   }
   if(inside)return false
  }
  return edges.every(({x:u,z:v,dx,dz,len,width})=>{
   const t=Math.max(0,Math.min(1,((x-u)*dx+(z-v)*dz)/len))
   return Math.hypot(x-u-t*dx,z-v-t*dz)>=width+radius
  })
 }
}

export function kollektivEast(art,height,map){
 const clear=siteClearance(map)
 function at(x,offset,radius,rotation){
  const [u,z,a]=point(map.r,x,offset)
  if(clear(u,z,radius))return art.place(u,height(u,z),z,a+rotation)
 }
 art.level('trees',540)
 for(const [i,[x,offset]] of spruceSites.entries()){
  const p=at(x,offset,2.26,i*.57)
  if(!p)continue
  const h=9.3+((i*13)%9)*.51,bark='#655443'
  p.cyl(0,h*.443,0,.33,h*.886,bark)
  for(let j=0;j<5;j++){
   const size=4.42-j*.71,y=h*(.36+j*.139)
   p.part('spire',0,y,0,size,h*.374,size*.96,j%2?'#466745':'#3c5d3d',j*.42)
   if(j>2)continue
   for(let k=0;k<4;k++){
    const az=k*Math.PI/2+j*.52
    p.part('spire',Math.cos(az)*size*.25,y-h*.069,Math.sin(az)*size*.25,size*.39,h*.152,size*.48,k%2?'#4a6947':'#405f3f',az,0,0,.19)
   }
  }
 }
 for(const [i,[x,offset]] of deciduousSites.entries()){
  const p=at(x,offset,2.62,i*.89)
  if(!p)continue
  const h=8.2+i%4*.79,bark='#6b5b4c'
  p.cyl(0,h*.32,0,.36,h*.64,bark)
  for(const side of [-1,1]){
   p.rod(0,h*.32,0,side*.86,h*.64,.36,.17,bark)
   p.part('hedge',side*.98,h*.69,.42,3.62,h*.46,4.07,side<0?'#4f713e':'#5f8148')
  }
  p.part('stone',.13,h*.83,-.26,4.56,h*.39,4.46,'#547546')
 }
 for(const [i,x] of [839,843,867,872,881,887,896,902,916,922].entries()){
  const p=at(x,-6.35-i%3*.38,1.0,i*.77)
  if(p)p.part('hedge',0,.36,0,1.83,1.02,1.64,i%2?'#5d7a48':'#507142')
 }
 art.level('land')
}

export function paintKollektivEast(c,roads,real,fine){
 c.save()
 for(const [x,offset,w,d] of aprons){
  const [u,z,a]=point(roads,x,offset)
  c.save()
  c.translate(u,z)
  c.rotate(a)
  c.fillStyle=real?'#98988f':'#a4a299'
  c.fillRect(-w/2,-d/2,w,d)
  c.restore()
 }
 for(const [start,end] of walkRuns){
  for(const [offset,width,color] of [
   [-3.56,1.54,real?'#76805d':'#83906b'],
   [-4.66,1.05,real?'#93938a':'#a39e91']
  ]){
   c.strokeStyle=color
   c.lineWidth=width
   c.beginPath()
   c.moveTo(...point(roads,start,offset).slice(0,2))
   for(let x=start+3;x<end;x+=3)c.lineTo(...point(roads,x,offset).slice(0,2))
   c.lineTo(...point(roads,end,offset).slice(0,2))
   c.stroke()
  }
 }
 for(const [i,[x,offset,w,d]] of patches.entries()){
  const [u,z,a]=point(roads,x,offset)
  c.save()
  c.translate(u,z)
  c.rotate(a)
  c.fillStyle=i%2?'rgba(64,62,58,.43)':'rgba(86,80,72,.42)'
  c.beginPath()
  c.moveTo(-w/2,-d*.32)
  c.lineTo(-w*.22,-d/2)
  c.lineTo(w*.49,-d*.38)
  c.lineTo(w/2,d*.36)
  c.lineTo(w*.29,d/2)
  c.lineTo(-w*.46,d*.43)
  c.closePath()
  c.fill()
  c.restore()
 }
 if(fine){
  const [x,z,a]=point(roads,846.4,-1.87)
  c.save()
  c.translate(x,z)
  c.rotate(a)
  c.fillStyle='#454747'
  c.fillRect(-.39,-.24,.78,.48)
  c.fillStyle='#282c2c'
  for(let x=-.31;x<=.32;x+=.087)c.fillRect(x,-.175,.042,.35)
  c.restore()
 }
 c.restore()
}
