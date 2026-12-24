// East 8 Marta Street. Landscape and frontage positions are approximate.
const trees=[
 [628,-4.3,11.6],[642,-4.6,13.2],[657,-7.8,11.1],[648,10.6,12.4,'birch'],
 [660,8.6,10.8],[687,-9.1,12.7],[700,-9,12.4,'birch'],[713,-10.5,11.9],
 [701,7.8,10.5],[716,10.2,12.1],[730,-8.9,13.4],[738,9,11.8],
 [745,-8.8,13.7],[754,9.1,13],[760,-9.2,12.9],[772,8.6,11.8],
 [775,-9.2,13.7],[788,-8.6,12.7],[789,8.0,13.2],[801,-8.8,12.6],
 [805,9.2,11.4],[816,-9.4,13],[829,-12.9,12.2],
 [861,-6.35,12.8],[859,10.2,4.8,'flower']
]
const canopies=[
 [-2.35,-1.15,.8,5.7,5.8,6.0], [2.1,-1.0,-.9,5.9,6.3,6.2],
 [.8,.4,1.85,6.6,6.6,5.9],[-.6,1.9,-.8,6.1,5.8,6.7]
]
const greens=['#43653b','#557846','#5e8248','#64844d']
const shrubs=[
 [630,-3.9],[636,-4.4],[648,-4.5],[689,-9.4],[694,-9.5],[706,-11],
 [735,8.5],[742,-9.5],[758,10.9],[765,10.3],[782,-9.1],[797,9.6],
 [811,-9.2],[853,-13.3],[865,-14.8],[863,11.9]
]
const sq=n=>n*n
function segmentDistance(x,z,a,b,c,d){
 const dx=c-a,dz=d-b
 const t=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/(sq(dx)+sq(dz)||1)))
 return sq(x-a-t*dx)+sq(z-b-t*dz)
}

export function martaEast(art,height,map){
 const nearby=(x,z)=>x>585&&x<920&&z>-1750&&z<-1520
 const lanes=[]
 for(const [width,,path] of [...map.r,...map.p]){
  for(let i=2;i<path.length;i+=2){
   const [a,b,c,d]=path.slice(i-2,i+2)
   if(nearby(a,b)||nearby(c,d))lanes.push([width/2+.45,a,b,c,d])
  }
 }
 const buildings=map.b.filter(([,path])=>path.some((n,i)=>i%2===0&&nearby(n,path[i+1])))
 function clear(x,z,r){
  if(lanes.some(([w,a,b,c,d])=>segmentDistance(x,z,a,b,c,d)<sq(w+r)))return false
  return !buildings.some(([,path])=>{
   let inside=false
   for(let i=0,j=path.length-2;i<path.length;j=i,i+=2){
    const [a,b]=[path[j],path[j+1]],[c,d]=[path[i],path[i+1]]
    if(segmentDistance(x,z,a,b,c,d)<sq(r+.2))return true
    if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)inside=!inside
   }
   return inside
  })
 }
 function point(along,offset){
  const path=map.r[along<670?1989:183][2]
  let i=0
  while(i+4<path.length&&path[i+2]<along)i+=2
  const [a,b,c,d]=path.slice(i,i+4)
  const angle=Math.atan2(d-b,c-a)
  return [along-offset*Math.sin(angle),b+(along-a)*Math.tan(angle)+offset*Math.cos(angle),angle]
 }
 function place(s,o,r){
  const [x,z,angle]=point(s,o)
  if(clear(x,z,r))return art.place(x,height(x,z),z,angle)
 }

 art.level('trees',570)
 for(const [s,o,h,kind] of trees){
  const p=place(s,o,.48)
  if(!p)continue
  const birch=kind==='birch',bark=birch?'#d5cec3':'#645344'
  const lean=birch?1.06:.24
  p.rod(0,0,0,lean,h*.66,.14,h*.041,bark)
  if(birch){
   for(let i=1;i<9;i++){
    const t=i/10
    p.box(lean*t+(i%3-1)*.13,h*.66*t,.32,.19,.056+i%3*.024,.037,'#625c54')
   }
  }
  const size=h/12.5
  for(const [i,[x,y,z,w,high,depth]] of canopies.entries()){
   const reach=(z+(kind==='flower'?0:1.2))*(o>0?-1:1)
   p.rod(lean*.6,h*.38,.1,lean+x*size*.74,h*.74,reach*size*.75,h*.016,bark)
   const tint=kind==='flower'?['#ca8f9e','#dba4b0','#cf919f','#e1aab5'][i]:greens[(i+Math.floor(s/11))%greens.length]
   p.part(i%2?'hedge':'stone',lean+x*size,h*.78+y*size,reach*size,w*size,high*size,depth*size,tint,s*.1+i)
  }
 }
 for(const [s,o] of shrubs){
  const p=place(s,o,.82)
  if(!p)continue
  p.part('hedge',0,.62,0,1.62,1.4,1.18,'#476b3d',s)
  p.part('orb',.39,.44,.08,1.08,.92,.95,'#638044')
 }
 for(const [start,end,o] of [[627,648,-3.9],[730,817,-8.15],[736,804,8.05]]){
  for(let s=start;s<end;s+=2.67){
   const p=place(s,o+Math.sin(s)*.36,.48)
   if(!p)continue
   p.part('hedge',0,.07,0,.82,.18,.57,'#788e4b',s)
   p.part('spire',.17,.14,.07,.12,.27,.12,'#738647',s)
  }
 }

 art.level('public',310)
 for(const [start,end,o,brick] of [[631,648,-11.2,true],[689,710,-11.45,false]]){
  for(let s=start;s<end-1.35;s+=2.73){
   const p=place(s+1.35,o,1.43)
   if(!p)continue
   if(brick){
    p.box(0,.38,0,2.92,.88,.45,'#8f5142')
    for(let j=0;j<5;j++){
     for(let i=0;i<6;i++){
      const x=(i-2.5)*.43+(j%2)*.12
      p.box(x,.059+j*.145,.225,.408,.116,.016,(i+Math.round(s)+j)%4?'#a86250':'#95543f')
     }
    }
    p.box(0,.82,0,2.92,.1,.5,'#b1a193')
   }else{
    p.box(0,.17,0,2.92,.39,.22,'#a2917d')
    for(let i=0;i<14;i++)p.box((i-6.5)*.206,.72,0,.189,.87,.105,i%3?'#65483a':'#77564a')
    p.box(-1.35,.69,0,.14,1.46,.18,'#594337')
   }
  }
 }
 for(const s of [746,762]){
  const p=place(s,-9.1,1.05)
  if(!p)continue
  for(const x of [-.65,.65]){
   p.box(x,.23,0,.095,.46,.51,'#4a483b')
   p.box(x,.66,-.22,.075,.87,.08,'#4a483b')
  }
  for(const z of [-.16,0,.16])p.box(0,.47,z,1.73,.07,.15,'#856647')
  for(const y of [.69,.86])p.box(0,y,-.22,1.73,.135,.06,'#856647')
 }
 art.level('land')
}
