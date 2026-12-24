// Chernyshevskogo, the old bend of Katykhina and Berezovskaya.
// Scale and detailing of houses seen from the street are approximate.
export function katEast(art,height,r,p,b){
 const {atan2,hypot,round,ceil}=Math
 const chalk='#eee7d5',sand='#c4a984',base='#8c6958',glass='#52646b',metal='#424243',cream='#e6d0a9'
 art.level('land',485)
 const at=(x,z,t)=>art.place(x,height(x,z),z,t)
 function face(id,i,j,col,kind='',depth=0){
  const a=b[id][5],dx=a[j]-a[i],dz=a[j+1]-a[i+1],w=hypot(dx,dz)
  const f=at(a[i]+dx/2,a[i+1]+dz/2,atan2(dz,dx))
  const floors=kind==='loggia'?5:depth?2:b[id][2],h=floors*3.12+.5
  if(depth){
   const up=h-b[id][1]
   f.box(0,h-up/2-.2,-depth/2,w,up+.44,depth,col)
   f.box(0,h,-depth/2,w+.39,.25,depth+.49,'#756054')
   if(kind==='loggia')f.part('mansard',0,h+.66,-depth/2,w+.46,1.19,depth+.36,'#867569')
  }
  f.box(0,h*.47,.067,w,h*1.06,.21,col)
  f.box(0,.07,.17,w,1.6,.21,base)
  f.box(0,h-.16,.2,w+.25,.23,.48,chalk)
  f.box(0,h,.19,w+.38,.13,.65,'#775648')
  const N=Math.max(2,round(w/3.35)),step=w/N
  for(let k=0;k<N;k++){
   const x=step*(k+.5)-w/2
   f.box(x,.28,.31,1.05,.45,.06,'#53453a')
   for(let l=0;l<floors;l++){
    const y=1.95+l*3.12
    if(kind==='loggia'&&l>0&&k%3===1){
     f.box(x,y,.69,step*.94,2.78,1.15,'#dedbd2')
     f.box(x,y+.24,1.33,step*.88,1.8,.13,glass)
     for(let m=-2;m<=2;m++)f.box(x+step*m*.22,y+.24,1.43,.076,1.86,.08,chalk)
     f.box(x,y-.97,1.37,step*.96,.68,.18,'#bebfba')
     f.box(x,y+1.29,.82,step,.14,1.55,chalk)
     continue
    }
    f.box(x,y,.2,1.78,1.97,.18,chalk)
    f.box(x,y,.32,1.53,1.72,.11,glass)
    f.box(x,y,.4,.085,1.77,.065,chalk)
    f.box(x,y+.36,.4,1.57,.084,.06,chalk)
    f.box(x,y-1,.32,1.93,.13,.42,chalk)
    f.box(x,y+1,.27,1.98,.14,.25,chalk)
    if(kind==='bars'){
     for(let m=-4;m<=4;m++)f.box(x+.18*m,y,.47,.03,1.78,.04,metal)
     for(const s of [-1,1])f.rod(x-.74,y+s*.77,.49,x+.74,y-s*.77,.49,.04,metal)
    }
    if(kind==='shutters'){
     for(let m=-4;m<=4;m++)f.box(x+.17*m,y,.48,.16,1.78,.082,'#888b82')
     for(const s of [-1,1])f.box(x,y+s*.58,.54,1.54,.073,.06,'#585f5b')
    }
   }
  }
 }
 face(16343,4,2,chalk)
 face(5437,6,0,cream)
 face(7795,4,2,'#ddc78f')
 face(5431,0,6,'#c1a68b','',7.31)
 face(5430,2,0,'#d8bc9c')
 face(7764,4,2,'#c3995c')
 face(7774,6,4,cream,'bars')
 face(7765,0,6,chalk,'loggia',26.92)
 face(7765,2,0,chalk,'loggia')
 face(16431,4,2,'#d2b878','shutters')
 function run(x,z,X,Z,c,type){
  const dx=X-x,dz=Z-z,L=hypot(dx,dz),n=ceil(L/3.65),w=L/n
  for(let i=0;i<n;i++){
   const k=(i+.5)/n,f=at(x+dx*k,z+dz*k,atan2(dz,dx))
   if(type==='pipe'){
    const h=j=>2.36+height(x+dx*j/n,z+dz*j/n)-height(x+dx*k,z+dz*k)
    f.cyl(-w*.5,h(i)-1.23,0,.09,2.65,'#977f55')
    f.rod(-w*.5,h(i),0,w*.5,h(i+1),0,.15,c)
    continue
   }
   f.box(0,-.08,0,w+.03,.86,.39,base)
   f.box(-w/2,1,0,.32,2.85,.42,c)
   f.box(-w/2,2.44,0,.44,.15,.54,chalk)
   if(type==='garage'||type==='gate'){
    if(type==='garage'){
     f.box(0,.99,-2.42,w,3.26,4.85,'#a15c44')
     f.box(0,2.67,-2.42,w+.12,.2,5.19,metal)
    }
    for(const s of [-1,1]){
     f.box(s*w/4,1.13,.11,w*.45,2.35,.16,c)
     f.box(s*.14,1.02,.23,.064,.31,.09,metal)
     for(const h of [.23,2.03])f.box(s*w/4,h,.23,w*.43,.07,.065,metal)
    }
   }else{
    f.box(0,1,0,w+.035,2.22,.25,c)
    f.box(0,2.15,0,w+.059,.12,.42,'#896e5f')
    if(type==='brick')for(let m=0;m<9;m++){
     f.box(0,.48+m*.18,0,w,.017,.26,'#b89b6c')
     for(let j=-2;j<=2;j++)f.box((j+(m%2)*.5)*w/5,.57+m*.18,0,.014,.16,.27,'#b89b6c')
    }
   }
  }
 }
 run(-803,569,-798,546,'#8e9395','gate')
 run(-812,610,-808,598,'#396755','garage')
 run(-792,592,-797,615,'#a1957f','wall')
 run(-714,681,-700,672,'#dbc059','pipe')
 run(-755,689,-748,691,'#978975','wall')
 run(-748,691,-739,691,'#704339','gate')
 run(-698,726,-707,750,'#e1c485','brick')
 run(-725,774,-736,787,'#548598','gate')
 frontage365(art,height,r)
 art.level('land')
}


// The old lane serving houses 58–64. Keep the unverified lower end out of
// these overrides. Distances follow the source road centerline.
function lane365(roads){
 const path=roads[365][2],edges=[]
 let total=0
 for(let i=0;i+3<path.length;i+=2){
  const x=path[i],z=path[i+1],dx=path[i+2]-x,dz=path[i+3]-z
  const length=Math.hypot(dx,dz)
  if(!length)continue
  edges.push({x,z,dx,dz,length,start:total})
  total+=length
 }
 return edges
}
function lane365Point(edges,distance,offset=0){
 const edge=edges.findLast(e=>e.start<=distance)
 const {x,z,dx,dz,length,start}=edge
 const t=(distance-start)/length
 return [x+t*dx-offset*dz/length,z+t*dz+offset*dx/length]
}
export function paintKatOldLane(c,roads,real,fine){
 const edges=lane365(roads)
 function stripe(start,end,width,color){
  c.beginPath()
  c.lineTo(...lane365Point(edges,start))
  for(const edge of edges){
   if(edge.start>start&&edge.start<end)c.lineTo(edge.x,edge.z)
  }
  c.lineTo(...lane365Point(edges,end))
  c.lineWidth=width
  c.strokeStyle=color
  c.stroke()
 }
 c.save()
 c.lineCap='butt';c.lineJoin='round';c.setLineDash([])
 const shoulder=real?'#8d826e':'#ada18b',surface=real?'#767068':'#8e887e'
 stripe(5,88,7.48,shoulder)
 stripe(5,88,5.72,surface)
 const undercoat=c.globalAlpha
 for(let at=88;at<96;at++){
  c.globalAlpha=undercoat*(95-at)/8
  stripe(at,at+1,7.48,shoulder)
  stripe(at,at+1,5.72,surface)
 }
 c.globalAlpha=undercoat
 if(fine){
  c.setLineDash([2.4,6.1,1.3,4.7])
  stripe(8,94,3.15,'#c3b8a616')
  c.setLineDash([4.8,3.7])
  stripe(8,93,1.45,'#544c4415')
 }
 c.restore()
}
function frontage365(art,height,roads){
 const edges=lane365(roads)
 function span(s,t,d){
  const [x,z]=lane365Point(edges,s,d),[X,Z]=lane365Point(edges,t,d)
  const angle=Math.atan2(Z-z,X-x)
  return [art.place(x,height(x,z),z,angle),Math.hypot(X-x,Z-z),height(X,Z)-height(x,z)]
 }
 art.level('land',225)
 const run=[
  [13,25,4.05,'gate'],[28,37,4.4,'gate'],
  [12,25,-3.98,'wire'],[27,39,-4.26,'wire'],[59,91,-3.57,'edge']
 ]
 for(const [start,end,d,kind] of run)for(let s=start;s<end;s+=2.7){
  const [f,w,dy]=span(s,Math.min(s+2.7,end),d)
  const low=kind==='edge'?.18:.36
  f.rod(0,low,0,w,low+dy,0,kind==='edge'?.3:.44,'#8f8878')
  if(kind==='edge')continue
  const wire=kind==='wire',max=wire?1.2:1.79,metal=wire?'#396854':'#684137'
  if(!wire)f.box(w*.5,max*.55+dy*.5,0,w+.045,max,.085,metal)
  f.box(0,max*.56,0,.11,max+.25,.14,metal)
  for(const h of [.55,max])f.rod(0,h,0,w,h+dy,0,.041,metal)
  if(wire)for(let j=0;j<10;j++){
   const x=j*w/10,t=(j+1)*w/10
   f.rod(x,.56+dy*j/10,0,t,max+dy*(j+1)/10,0,.018,metal)
   f.rod(t,.56+dy*(j+1)/10,0,x,max+dy*j/10,0,.018,metal)
  }
 }
 art.level('trees',300)
 for(const [s,d,h] of [[15,-5.5,2.5],[23,-5.3,4],[31,-5.6,2.6],[38,-5.14,3.7],
   [59,-5.4,3.25],[68,-5.2,4.7],[72,-5.8,3.1],[83,-5,4.6],[91,-5.8,3.7],
   [10,5.5,2.25],[46,5.4,3.5],[64,5.3,4.2],[80,5.75,3.1],[87,5.2,3.9]]){
  const [x,z]=lane365Point(edges,s,d)
  const f=art.place(x,height(x,z),z)
  if(h>3)f.cyl(0,h*.25,0,.16,h*.54,'#5d5140')
  f.part('hedge',0,h*.55,0,h*.74,h*.9,h*.7,h>3?'#47653d':'#607645',s*.61)
 }
}
