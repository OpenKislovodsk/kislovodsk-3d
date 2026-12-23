// Voykova and Delegatskaya. Distances across the road increase to the right.
const {sin,cos,atan2,PI}=Math
function at(r,i,n,d){
 const a=r[i][2],k=i===431?1:0
 let j=2
 while(j<a.length-2&&(i===1425?n<a[j]:n>a[j+k]))j+=2
 const dx=a[j]-a[j-2],dz=a[j+1]-a[j-1],t=atan2(dz,dx)
 const u=(n-a[j+k])/(k?dz:dx)
 return [a[j]+u*dx-d*sin(t),a[j+1]+u*dz+d*cos(t),t]
}
const drives=[[951,1],[1100,-1],[1150,1]]
export function voyBays(r){
 const out=drives.map(([n,s])=>{
  const [x,z,t]=at(r,429,n,s*6)
  return [x,z,-t+(s<0?PI:0),0,'hillside']
 })
 for(const z of [-703,-696,-689,-562,-555,-548,-541,-534,-527,-520]){
  const [x,y,t]=at(r,431,z,-4.21)
  out.push([x,y,-PI/2-t,0,'hillside'])
 }
 return out
}
const path=(r,i,a,b,d)=>[...at(r,i,a,d).slice(0,2),...at(r,i,b,d).slice(0,2)]
function walks(r){
 return [path(r,429,970,1020,-6.4),path(r,431,-567,-505,4.42)]
}
export function voyWalks(map){
 const r=map.r.slice()
 for(const i of [429,431])r[i]=[r[i][0],'',r[i][2]]
 return {...map,r,p:map.p.concat(walks(r).map(a=>[1.4,'',a]))}
}
export function paintVoy(c,r,real,fine){
 c.save();c.setLineDash([]);c.lineCap='butt';c.lineJoin='round'
 function line(a,w,col){
  c.beginPath()
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.lineWidth=w;c.strokeStyle=col;c.stroke()
 }
 const asphalt=real?'#84817c':'#979694'
 for(const [n,s] of drives)line([...at(r,429,n,s*2.6).slice(0,2),...at(r,429,n,s*9.05).slice(0,2)],6,'#b6ab9c')
 for(const a of walks(r))line(a,1.48,'#b9b2a6')
 for(const [a,b] of [[-710,-680],[-566,-514]])line(path(r,431,a,b,-4.08),3.16,'#aaa08f')
 line(r[429][2],5.45,asphalt)
 line(r[431][2],5.9,'#918b81')
 c.lineCap='round'
 line(r[1425][2],5.34,'#939057')
 line(r[1425][2],3.37,'#b69c77')
 for(const d of [-.82,.82])line(path(r,1425,1685,1820,d),.62,'#ccb793')
 if(fine)for(const [i,a,b] of [[1425,1686,1819],[431,-714,-505],[429,938,1219]]){
  for(let n=a;n<b;n+=.31){
   const [x,z]=at(r,i,n,sin(n*112.8)*(i===1425?1.67:2.64))
   c.beginPath();c.arc(x,z,(i===429?.047:.103)+.04*cos(n*91),0,2*PI)
   c.fillStyle=i===1425?'#85705380':'#514c423d';c.fill()
  }
 }
 c.restore()
}
export function voyStreet(art,height,r){
 art.level('land',385)
 function place(n,d){
  const [x,z,t]=at(r,431,n,d)
  return art.place(x,height(x,z),z,t)
 }
 const iron='#393b36'
 for(const [start,end,d,kind] of [[-711,-685,-6.4,0],[-681,-629,-6.35,1],[-680,-635,6,1],[-565,-506,-6.18,2],[-564,-507,5.4,3]]){
  for(let n=start;n<end;n+=2){
   if(n>-676&&n<-670||n>-655&&n<-650||n>-641&&n<-638)continue
   const f=place(n,d),w=n<-618?2.38:2.1
   f.box(0,.11,0,w,.72,.3,'#93684d')
   if(kind===2){
    for(let j=-5;j<=5;j++)f.box(j*.19,1.24,0,.036,1.82,.04,iron)
    for(const h of [.53,1.82])f.box(0,h,0,w,.05,.044,iron)
   }else{
    f.box(0,1.14,0,w,1.58,.15,['#a66348','#e8e0cf','','#969998'][kind])
    if(kind===3)for(let j=-4;j<=4;j++)f.box(j*.223,1.1,0,.033,1.61,.181,'#808482')
    else{
     f.box(0,1.96,0,w,.09,.26,'#336359')
     if(n%4)f.box(0,1,0,.37,2.31,.36,'#e3d8c6')
    }
   }
  }
 }
 for(const [d,ns] of [[-6.92,[-706,-696,-688,-556,-543,-524,-508]],[4.24,[-702,-693,-671,-661,-644,-633,-620]],[6.38,[-558,-545,-537,-524,-513,-505]]]){
  for(const n of ns){
   const f=place(n,d)
   f.cyl(0,2.7,0,.3,5.88,n%2?'#dcd8c7':'#645444')
   for(const j of [-1,0,1])f.part('stone',j*1.34,6.1+cos(n+j),.45*j,4.6,5.7,4.25,['#47612e','#5c7a35','#547339'][j+1],n)
  }
 }
}
export function prepareVoy(map,city){
 map.r[1425][0]=3.3
 city.b[4564][1]=3.3
}
export function voyRoof(id){
 if(id===4522||id===4614)return '#a34837'
 if(id===14614||id===4509||id===4508)return '#8d9191'
 if(id===4564)return '#a79f8e'
}
export function voyWall(id){
 if(id===4522||id===4614)return '#e7d7bf'
 if(id===4564)return '#e6be76'
}
