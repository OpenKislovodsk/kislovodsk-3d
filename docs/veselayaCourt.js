// Street furniture and paving observed on Veselaya between Gaidara and Vashkevicha.
const paverColors=['#b9b3a6','#c4bca9','#a49f95','#b0ab9f','#cbc3ad']
const paverRuns=[
 [0,14,143,2.91,4.12],
 [0,28,36,4.12,7.95],
 [0,58,66,4.12,8.25],
 [0,80,90,4.12,8.4],
 [0,114,122,4.12,8.5],
 [1,10,27,2.91,4.12]
]
const westAprons=[[28,36,-7.1,-2.91],[58,64,-8.3,-2.91],[87,94,-7.1,-2.91],[125,131,-7.5,-2.91]]

function streetFrame(roads,index){
 const road=roads[170][2]
 const i=2+2*index
 const x=road[i],z=road[i+1]
 const dx=road[i+2]-x,dz=road[i+3]-z
 const length=Math.hypot(dx,dz)
 const angle=Math.atan2(dz,dx)
 const alongX=dx/length,alongZ=dz/length
 return {x,z,angle,point(t,offset){
  return [x+t*alongX-offset*alongZ,z+t*alongZ+offset*alongX]
 }}
}

function paintRun(c,frame,start,end,inner,outer,pavers,fine){
 c.save()
 c.translate(frame.x,frame.z)
 c.rotate(frame.angle)
 c.fillStyle=pavers?'#b4ae9f':'#a8a59b'
 c.fillRect(start,inner,end-start,outer-inner)
 if(pavers&&fine){
  c.beginPath()
  c.rect(start,inner,end-start,outer-inner)
  c.clip()
  const stepX=.34,stepZ=.21
  for(let row=0,z=inner;z<outer;row++,z+=stepZ){
   for(let column=0,x=start-(row%2)*stepX/2;x<end;column++,x+=stepX){
    c.fillStyle=paverColors[(Math.imul(row+7,211)^Math.imul(column+3,127))%paverColors.length]
    c.fillRect(x+.014,z+.013,stepX-.024,stepZ-.024)
   }
  }
 }
 c.restore()
}

export function paintVeselayaCourt(c,roads,fine){
 const frames=[streetFrame(roads,0),streetFrame(roads,1)]
 for(const [side,start,end,inner,outer] of paverRuns)paintRun(c,frames[side],start,end,inner,outer,true,fine)
 for(const [start,end,inner,outer] of westAprons)paintRun(c,frames[0],start,end,inner,outer,false,fine)
}

export function veselayaCourt(art,height,roads){
 const first=streetFrame(roads,0),second=streetFrame(roads,1)
 function object(frame,t,d){
  const [x,z]=frame.point(t,d)
  return art.place(x,height(x,z),z,frame.angle)
 }

 art.level('public',290)
 const fence=object(first,44,-5.1)
 fence.box(0,.39,0,5.3,.85,.24,'#c3c0b0')
 fence.box(0,.82,0,5.35,.10,.33,'#b1ad9e')
 for(const x of [-2.57,2.57])fence.box(x,.42,0,.32,.95,.33,'#bbb8a8')

 const bin=object(first,41,4.55)
 bin.box(0,.48,0,.56,.78,.52,'#527445')
 bin.box(0,.90,-.01,.63,.09,.58,'#5b7e4d')
 bin.box(0,.82,.267,.21,.035,.04,'#486440')
 for(const x of [-.25,.25])bin.part('cyl',x,.105,-.18,.15,.08,.15,'#343d37',0,Math.PI/2)

 art.level('trees',500)
 for(const [frame,t,d,h] of [
  [first,46,6.5,7.4],[first,74,-6.2,6.7],[first,99,6.4,5.8],
  [first,121,-6.4,6.1],[second,17,6.3,6.3],[second,24,-7.1,6.6]
 ]){
  const tree=object(frame,t,d)
  tree.cyl(0,h*.33,0,.27,h*.66,'#665744')
  for(const side of [-1,1]){
   tree.rod(0,h*.36,0,side*.91,h*.72,.27,.14,'#665744')
   tree.part('hedge',side*.82,h*.73,.12,3.0,h*.42,3.03,side<0?'#446839':'#557748')
  }
  tree.part('orb',0,h*.89,0,2.58,h*.36,2.67,'#638556')
 }
 for(const [frame,t,d] of [
  [first,42,-3.87],[first,45,-3.87],[first,47.1,-3.87],[first,49.25,-3.87],
  [first,50.5,5.45],[first,54.2,5.68],[first,107.5,5.51],[first,109.2,5.51],
  [second,15.8,5.49],[second,18.6,-5.52],[second,22.4,-5.62]
 ]){
  const p=object(frame,t,d)
  p.part('hedge',0,.26,0,1.29,.66,.65,'#537646')
  if(d<0&&t<50){
   for(let i=-1;i<=1;i++)p.part('orb',i*.27,.55+(i===0?.06:0),.09,.13,.11,.14,i===0?'#e1c471':'#bc7261')
  }
 }
 art.level('land')
}
