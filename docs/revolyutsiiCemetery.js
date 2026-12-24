// Cemetery frontage and repaired asphalt on Revolyutsii, surveyed in 2025.
const roadId=2623
const frontage=[
 [141,177,4.45,'stone'],[150,166,7.3,'stone'],
 [200,218,4.65,'brick'],[228,244,5,'brick'],
 [265,282,4.45,'plaster'],[285,303,4.6,'plaster'],
 [390,411,4.35,'iron'],[419,438,4.45,'iron'],
 [458,475,4.45,'brick'],[482,501,4.65,'brick'],
 [518,537,4.5,'plaster'],[542,558,4.5,'plaster']
]

function route(roads){
 const path=roads[roadId][2],edges=[]
 let distance=0
 for(let i=2;i<path.length;i+=2){
  const x=path[i-2],z=path[i-1],dx=path[i]-x,dz=path[i+1]-z,length=Math.hypot(dx,dz)
  if(!length)continue
  edges.push({x,z,length,start:distance,ux:dx/length,uz:dz/length,angle:Math.atan2(dz,dx)})
  distance+=length
 }
 function point(s,offset){
  const {x,z,start,ux,uz,angle}=edges.find(e=>s<e.start+e.length)??edges.at(-1)
  return [x+(s-start)*ux-offset*uz,z+(s-start)*uz+offset*ux,angle]
 }
 return {edges,point}
}

function localSegments(map){
 const corridors=[
  ...map.r.map(([w,,a])=>[w/2+.25,a]),...map.p.map(([w,,a])=>[w/2+.25,a]),
  ...map.t.map(a=>[1.3,a]),...map.w.map(([name,a,w])=>[w??(name==='Белая'?5:2),a])
 ]
 const nearby=[]
 for(const [width,path] of corridors){
  for(let i=2;i<path.length;i+=2){
   const x=path[i-2],z=path[i-1],u=path[i],v=path[i+1]
   if(Math.max(x,u)<2120||Math.min(x,u)>2450||Math.max(z,v)<-1575||Math.min(z,v)>-1190)continue
   const dx=u-x,dz=v-z,den=dx*dx+dz*dz
   if(den)nearby.push({x,z,dx,dz,den,width})
  }
 }
 return nearby
}

export function revolyutsiiCemetery(art,height,map){
 const {edges,point}=route(map.r),obstacles=localSegments(map)
 function clear(x,z,radius){
  return obstacles.every(({x:u,z:v,dx,dz,den,width})=>{
   const t=Math.max(0,Math.min(1,((x-u)*dx+(z-v)*dz)/den))
   return Math.hypot(x-u-t*dx,z-v-t*dz)>=width+radius
  })
 }
 art.level('public',290)
 for(const [start,end,offset,style] of frontage){
  const cuts=[start,...edges.map(e=>e.start).filter(s=>s>start&&s<end),end]
  for(let i=0;i<cuts.length-1;i++){
   const span=cuts[i+1]-cuts[i],count=Math.ceil(span/1.8),step=span/count
   for(let j=0;j<count;j++){
    const s=cuts[i]+(j+.5)*step,[x,z,a]=point(s,-offset)
    if(!clear(x,z,step/2+.22))continue
    const [x1,z1]=point(s-step*.49,-offset),[x2,z2]=point(s+step*.49,-offset)
    const y1=height(x1,z1),y2=height(x2,z2),rise=y2-y1
    const p=art.place(x,(y1+y2)/2,z,a),tilt=Math.atan2(rise,step),wide=Math.hypot(step,rise)
    const stone=style==='stone',brick=style==='brick',iron=style==='iron'
    const sill=stone?.86:brick?.62:iron?.13:.43
    const color=stone?'#958a78':brick?'#b5a181':'#a4a49c'
    p.part('box',0,sill/2-.10,0,wide+.025,sill+.23,stone?.62:.38,color,0,tilt)
    if(stone||brick){
     for(let k=0;k<3;k++){
      const u=(k-1)*step/3
      p.part(stone?'stone':'box',u,sill*.58+u*rise/step,.20,step*.30,sill*.28,.16,k%2?'#9e8e75':'#c0b090',0,tilt)
     }
    }
    if(stone)continue
    if(brick&&j%3===0){
     p.box(0,sill*.65,0,.40,sill*1.63,.44,color)
     p.box(0,sill*1.46,0,.48,.12,.50,'#c7bda6')
    }
    if(brick&&start>=450)continue
    const metal='#3a403d',rail=iron?.96:.59
    for(const h of [sill+.12,sill+rail])p.part('box',0,h,0,wide+.035,.046,.049,metal,0,tilt)
    const bars=Math.ceil(step/.29)
    for(let k=0;k<bars;k++){
     const u=((k+.5)/bars-.5)*step
     p.box(u,sill+rail/2+u*rise/step,0,.038,rail,.038,metal)
    }
   }
  }
 }
 art.level('trees',510)
 for(let s=134,i=0;s<=565;s+=7.1,i++){
  for(const side of [-1,1]){
   if(side===1&&i%3===0)continue
   const pine=side===-1&&s<183&&i%2===0,offset=side*(8.4+(i*7%10)*.49)
   const [x,z]=point(s+side*1.5,offset)
   if(!clear(x,z,pine?2.0:2.15))continue
   const p=art.place(x,height(x,z),z,i*.91),h=(pine?11.8:6.3)+(i*3%10)*.49
   p.cyl(0,h*.39,0,pine?.38:.34,h*.78,'#655743')
   if(pine){
    for(let j=0;j<4;j++)p.part('spire',0,h*(.48+j*.139),0,4.5-j*.81,h*.42,4.26-j*.77,j%2?'#4b6540':'#3e5938')
   }else{
    p.part('hedge',-.89,h*.69,.34,3.54,h*.49,3.65,'#47643a')
    p.part('stone',1.0,h*.76,-.16,3.75,h*.45,3.46,'#577545')
    p.part('hedge',.17,h*.87,.06,3.77,h*.4,3.82,'#507543')
   }
  }
 }
 for(let s=137,i=0;s<=568;s+=3.9,i++){
  const side=s<194?-1:i%3?-1:1
  const [x,z]=point(s,side*(4.6+i%7*.36))
  if(!clear(x,z,1.05))continue
  const p=art.place(x,height(x,z),z,i*.74)
  p.part('hedge',0,.42,0,1.9,.93+i%4*.14,1.67,i%2?'#507343':'#5c7846')
 }
 art.level('land')
}

export function paintRevolyutsiiCemetery(c,roads,real,fine){
 const {point}=route(roads)
 c.save()
 c.lineWidth=.29
 c.strokeStyle=real?'rgba(133,112,86,.49)':'rgba(152,130,104,.45)'
 for(const side of [-1,1]){
  for(let start=135,i=0;start<563;start+=11+i++%6){
   const end=Math.min(563,start+7+i%4)
   c.beginPath()
   c.moveTo(...point(start,side*2.48).slice(0,2))
   for(let s=start+2;s<end;s+=2)c.lineTo(...point(s,side*(2.34+(i+s)%2*.06)).slice(0,2))
   c.lineTo(...point(end,side*2.49).slice(0,2))
   c.stroke()
  }
 }
 if(fine){
  for(let s=143,i=0;s<562;s+=13+i++%5*3){
   const [x,z,a]=point(s,(i%5-2)*.43),width=1.2+i%3*.27
   c.save()
   c.translate(x,z)
   c.rotate(a)
   c.fillStyle=i%2?'rgba(89,79,67,.34)':'rgba(62,59,53,.32)'
   c.fillRect(-1.17,-width/2,2.34+i%4*.29,width)
   c.restore()
  }
 }
 c.restore()
}
