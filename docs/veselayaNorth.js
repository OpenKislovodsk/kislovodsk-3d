// Northern Veselaya. Locations and dimensions are estimated from the 2025 street views.
const colors=['#b9b3a6','#c4bca9','#a49f95','#b0ab9f','#cbc3ad']
const walks=[
 [2,6,138,2.91,4.12],[4,2,90,2.91,4.12],[5,0,40,2.91,4.12]
]
const aprons=[
 [2,37,43,4.12,7.1],[2,70,76,4.12,8.2],[2,86,94,4.12,8.4],
 [2,118,128,-7.5,-2.91],[4,24,32,4.12,8.2],[4,49,55,4.12,7.6],
 [4,79,85,4.12,7.85],[5,16,22,4.12,7.9]
]

function frame(roads,id){
 const path=roads[170][2],i=id*2
 const x=path[i],z=path[i+1],dx=path[i+2]-x,dz=path[i+3]-z
 const length=Math.hypot(dx,dz),angle=Math.atan2(dz,dx)
 return {x,z,angle,point(s,offset){
  return [x+(s*dx-offset*dz)/length,z+(s*dz+offset*dx)/length]
 }}
}

export function paintVeselayaNorth(c,roads,fine){
 for(const [id,start,end,inner,outer] of [...walks,...aprons]){
  const f=frame(roads,id)
  c.save()
  c.translate(f.x,f.z)
  c.rotate(f.angle)
  c.fillStyle='#b4ae9f'
  c.fillRect(start,inner,end-start,outer-inner)
  if(fine){
   c.beginPath()
   c.rect(start,inner,end-start,outer-inner)
   c.clip()
   for(let row=0,z=inner;z<outer;row++,z+=.21){
    for(let col=0,x=start-(row%2)*.17;x<end;col++,x+=.34){
     c.fillStyle=colors[((row+7)*211^(col+3)*127)%colors.length]
     c.fillRect(x+.014,z+.013,.316,.186)
    }
   }
  }
  c.restore()
 }
}

export function veselayaNorth(art,height,roads){
 function at(id,s,o){
  const f=frame(roads,id),[x,z]=f.point(s,o)
  return art.place(x,height(x,z),z,f.angle)
 }
 art.level('public',310)
 // Repeated plaster bays behind the paved frontage. Leave the driveway gap open.
 const wallFrame=frame(roads,2)
 for(const s of [111,114.25,132,135.25]){
  const p=at(2,s,-6.9)
  const [u,v]=wallFrame.point(s+1.63,-6.9),[a,b]=wallFrame.point(s-1.63,-6.9)
  const rise=height(u,v)-height(a,b),length=Math.hypot(3.26,rise),tilt=Math.atan2(rise,3.26)
  p.part('box',0,.23,0,length+.02,.52,.28,'#a3876e',0,tilt)
  p.part('box',0,1.12,0,length+.02,1.44,.24,'#c3a184',0,tilt)
  p.part('box',0,1.86,0,length+.045,.12,.34,'#d5b798',0,tilt)
  p.box(-1.63,.98-rise/2,0,.31,2.05,.35,'#d5b798')
  p.box(-1.63,2.05-rise/2,0,.44,.12,.455,'#dbbd9f')
 }
 const bin=at(4,54,4.69)
 bin.box(0,.45,0,.56,.79,.52,'#517241')
 bin.box(0,.87,0,.64,.10,.60,'#60814f')
 for(const side of [-1,1])bin.part('cyl',side*.25,.095,-.15,.16,.08,.16,'#343b31',0,Math.PI/2)
 for(let i=0;i<7;i++){
  const p=at(4,56+i*.68,6.3)
  p.part('stone',0,.18,0,.78,.36,.37,i%2?'#94725c':'#836453')
 }
 const northFence=at(7,17,7)
 northFence.box(0,.29,0,4.4,.53,.31,'#a09685')
 northFence.box(0,1.02,0,4.4,1.15,.10,'#65473d')
 for(let i=0;i<15;i++)northFence.box((i-7)*.29,1.02,-.06,.045,1.15,.033,'#6e5044')

 const plant=(id,s,o)=>at(id,s,o)
 art.level('trees',550)
 for(const [id,s,o,h] of [[2,31,-6,5.7],[2,48,6.5,6.7],[2,79,-8,7.2],[2,126,6.5,6.4],
  [4,15,6.5,7.6],[4,41,-6,7.4],[4,56,8.5,6.6],[4,83,-6,6.5],
  [5,13,6.5,7.4],[7,12,-6,5.3],[8,7,8.5,6.8]]){
  const p=plant(id,s,o)
  p.cyl(0,h*.32,0,.28,h*.64,'#695b4d')
  for(const sign of [-1,1]){
   p.rod(0,h*.36,0,sign*.83,h*.7,.25,.13,'#695742')
   p.part('hedge',sign*.92,h*.73,.14,2.9,h*.47,3.15,sign<0?'#496c3d':'#577848')
  }
  p.part('orb',.1,h*.86,-.15,2.57,h*.37,2.68,'#648251')
 }
 const poplar=plant(4,21,-6.5)
 poplar.cyl(0,4.4,0,.35,8.9,'#655a4f')
 for(const [i,[y,w]] of [[6.7,2.48],[8.7,2.17],[10.6,1.8],[12.1,1.36]].entries()){
  poplar.part('orb',i%2?.09:-.09,y,0,w,3.9,w*.85,i%2?'#395c39':'#4b6b3d')
 }
 const conifer=plant(8,18,6.5)
 conifer.cyl(0,1.85,0,.20,3.7,'#675444')
 for(let i=0;i<5;i++){
  const w=1.93-i*.28
  conifer.part('spire',0,1.17+i*.58,0,w,1.34,w,i%2?'#3f6548':'#4c734a',i)
 }
 for(const [id,s,o,k] of [[2,37,-4.5,.9],[2,64,5,1],[2,93,-5,.8],[2,129,5,.86],
  [4,9,5,.85],[4,11,5,.76],[4,36,-4.6,1],[4,65,5.5,1.12],
  [5,25,-6,1.15],[5,31,5.6,1.29],[7,12,5.1,1.11],[7,26,-6,1.37],
  [8,7,-6,1.53],[8,11,-6,1.57],[8,16,5.2,1.33],[8,22,-7.1,1.42]]){
  const p=plant(id,s,o)
  p.part('hedge',0,.56*k,0,1.78*k,1.51*k,1.55*k,'#4a6b3b')
  p.part('orb',.43*k,.61*k,.22,1.34*k,1.23*k,1.32*k,'#577846')
 }
 art.level('land')
}
