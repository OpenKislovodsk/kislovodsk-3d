// Residential verges on eastern Ordzhonikidze, surveyed in 2025.
const treeSites=[
 [632,-10.4],[640,-6.8],[648,-7.4],[658,-8.1],[666,-10.2],[673,-14.8],
 [686,-7.6],[693,-9.6],[703,-12.3],[712,-7.9],[721,-10.3],
 [731,-12.2],[739,-14.8],[749,-15.7],[761,-15.9],[772,-14.4],[781,-11.7],
 [633,8.1],[644,10.7],[654,14.4],[662,7.9],[681,10.4],
 [698,8.9],[713,7.7],[724,7.9],[735,7.8],[749,9.1],[763,7.6],[780,11.3]
]
const shrubRuns=[
 [635,653,6.1],[659,673,5.8],[684,705,6.5],[712,726,6.3],
 [703,728,-6.1],[732,745,-6.7],[749,786,5.9],[753,783,-12.9]
]
const aprons=[
 [642,-4.95,3.75,2.6],[655,-4.95,4.6,2.7],[667,-4.91,2.95,2.62],
 [689,4.98,4.15,2.8],[710,4.99,4.65,2.81],[743,4.97,3.84,2.72]
]

function point(roads,x,offset){
 const path=roads[299][2]
 let i=0
 while(i+4<path.length&&x<path[i+2])i+=2
 const dx=path[i]-path[i+2],dz=path[i+1]-path[i+3],a=Math.atan2(dz,dx)
 return [x-offset*Math.sin(a),path[i+3]+(x-path[i+2])*dz/dx+offset*Math.cos(a),a]
}

function obstacles(map){
 const segments=[],footprints=[]
 function add(path,width){
  for(let i=2;i<path.length;i+=2){
   const x=path[i-2],z=path[i-1],u=path[i],v=path[i+1]
   if(Math.max(x,u)<623||Math.min(x,u)>794||Math.max(z,v)<-1616||Math.min(z,v)>-1470)continue
   const dx=u-x,dz=v-z,len=dx*dx+dz*dz
   if(len)segments.push({x,z,dx,dz,len,width})
  }
 }
 for(const [width,,path] of [...map.r,...map.p])add(path,width/2+.22)
 for(const [,path] of map.b){
  let west=Infinity,east=-Infinity,north=Infinity,south=-Infinity
  for(let i=0;i<path.length;i+=2){
   west=Math.min(west,path[i])
   east=Math.max(east,path[i])
   north=Math.min(north,path[i+1])
   south=Math.max(south,path[i+1])
  }
  if(east<623||west>794||south<-1616||north>-1470)continue
  footprints.push({west,east,north,south,path})
  add(path,.22)
 }
 return (x,z,radius)=>{
  for(const {west,east,north,south,path} of footprints){
   if(x<west||x>east||z<north||z>south)continue
   let inside=false
   for(let i=2;i<path.length;i+=2){
    const u=path[i-2],v=path[i-1],y=path[i+1]
    if((v>z)!==(y>z)&&x<u+(z-v)*(path[i]-u)/(y-v))inside=!inside
   }
   if(inside)return false
  }
  return segments.every(({x:u,z:v,dx,dz,len,width})=>{
   const t=Math.max(0,Math.min(1,((x-u)*dx+(z-v)*dz)/len))
   return Math.hypot(x-u-t*dx,z-v-t*dz)>=width+radius
  })
 }
}

export function ordzhEast(art,height,map){
 const clear=obstacles(map)
 function at(x,offset,radius,turn){
  const [u,z,a]=point(map.r,x,offset)
  if(clear(u,z,radius))return art.place(u,height(u,z),z,a+turn)
 }
 art.level('trees',540)
 for(const [i,[x,offset]] of treeSites.entries()){
  const p=at(x,offset,2.44,i*.73)
  if(!p)continue
  const h=7.8+(i*7%11)*.44,bark=i%4?'#695947':'#786c5a'
  p.cyl(0,h*.36,0,.36,h*.72,bark)
  for(const side of [-1,1]){
   p.rod(0,h*.35,0,side*.97,h*.64,.34,.15,bark)
   p.part('hedge',side*1.09,h*.72,.37,3.73,h*.46,3.9,side<0?'#507440':'#5f824a')
  }
  p.part('stone',.10,h*.86,-.28,4.59,h*.39,4.5,i%3?'#567b42':'#60834b')
 }
 for(const [start,end,offset] of shrubRuns){
  for(let x=start,i=0;x<end;x+=2.6,i++){
   const p=at(x,offset+(i%3-1)*.26,1.04,i*.68)
   if(!p)continue
   p.part('hedge',0,.43,0,2.08,.95+i%4*.13,1.55,i%2?'#557641':'#486b3e')
   if(i%3===0)p.part('hedge',.66,.35,-.37,1.33,.86,1.21,'#648252')
  }
 }
 art.level('land')
}

export function paintOrdzhEast(c,roads,real,fine){
 c.save()
 c.strokeStyle=real?'#a29f91':'#aba99b'
 c.lineWidth=1.24
 for(const [start,end] of [[735,750],[751,781]]){
  c.beginPath()
  c.moveTo(...point(roads,start,-9.94).slice(0,2))
  for(let x=start+3;x<end;x+=3)c.lineTo(...point(roads,x,-9.94).slice(0,2))
  c.lineTo(...point(roads,end,-9.94).slice(0,2))
  c.stroke()
 }
 for(const [x,offset,w,d] of aprons){
  const [u,z,a]=point(roads,x,offset)
  c.save()
  c.translate(u,z)
  c.rotate(a)
  c.fillStyle=real?'#a5a397':'#b0ab9d'
  c.fillRect(-w/2,-d/2,w,d)
  if(fine){
   c.fillStyle='rgba(110,104,92,.36)'
   for(let s=-w/2+1.35;s<w/2;s+=1.35)c.fillRect(s,-d/2,.038,d)
  }
  c.restore()
 }
 c.restore()
}
