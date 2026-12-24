// Observed sections of fencing near houses 44Б, 81 and 103 on Piatigorskaya.
// Heights and offsets are estimates from the street panorama.
export function pyatRoad(art,height,roads){
 const {atan2,ceil,cos,hypot,sin}=Math
 const road=roads[264][2]
 const corrugate='#a7a79c',plinth='#bbb6a5',concrete='#bdbab0',ironColor='#444742'
 const stone=['#ab9777','#b9a481','#a78f6f','#b3a083']
 function along(x,offset){
  let i=0
  while(i+4<road.length&&x<road[i+2])i+=2
  const dx=road[i]-road[i+2],dz=road[i+1]-road[i+3],angle=atan2(dz,dx)
  const z=road[i+1]+(x-road[i])*dz/dx
  return [x-offset*sin(angle),z+offset*cos(angle)]
 }
 function bays(start,end,offset,width,draw){
  const count=ceil((end-start)/width)
  for(let i=0;i<count;i++){
   const [x,z]=along(start+(end-start)*i/count,offset)
   const [u,v]=along(start+(end-start)*(i+1)/count,offset)
   const y=height(x,z),rise=height(u,v)-y,length=hypot(u-x,v-z)
   const part=art.place((x+u)/2,y+rise/2,(z+v)/2,atan2(v-z,u-x))
   draw(part,length,rise,i)
  }
 }
 art.level('public',280)
 for(const [start,end] of [[2031,2053],[2084,2110]]){
  bays(start,end,3.76,2.1,(part,length,rise)=>{
   const pitch=atan2(rise,length),span=hypot(length,rise)
   part.part('box',0,.16,0,span+.03,.48,.27,plinth,0,pitch)
   part.part('box',0,.99,0,span+.02,1.39,.075,corrugate,0,pitch)
   const ribs=ceil(length/.14)
   for(let k=0;k<ribs;k++){
    const t=(k+.5)/ribs-.5
    part.box(length*t,.99+rise*t,-.046,.049,1.35,.035,'#999b92')
   }
  })
 }
 for(const [start,end] of [[1865,1886],[1917,1944],[1974,2000]]){
  bays(start,end,3.9,2.15,(part,length,rise)=>{
   const pitch=atan2(rise,length)
   part.part('box',0,.73,0,hypot(length,rise)-.025,1.65,.16,concrete,0,pitch)
   part.box(-length/2,.79-rise/2,0,.14,1.84,.24,'#a9a69c')
  })
 }
 // Leave breaks at the side road and the entrances seen between wall sections.
 for(const [start,end,h] of [[1925,1941,.67],[1978,2003,.94],[2036,2051,1.04],[2087,2110,.93]]){
  bays(start,end,-4.24,.68,(part,length,rise,i)=>{
   const pitch=atan2(rise,length)
   const top=h+((i*7)%5-2)*.025
   part.part('box',0,top*.5-.055,0,hypot(length,rise)+.055,top+.19,.38,'#a9997d',0,pitch)
   for(let row=0;row<3;row++){
    const shift=(row%2-.5)*length*.23
    part.part('stone',shift,(row+.5)*top/3,.17,length*.94,top*.38,.18,stone[(row+i)%stone.length],0,pitch)
   }
  })
 }
 // The taller retaining wall starts beyond the sanatorium entrance.
 // Its face is set back from the southwest footpath.
 const retainingSections=[
  [1089,1160,1.26,'block'],[1160,1239,1.55,'block'],
  [1239,1283,2.12,'block'],[1283,1365,2.75,'concrete'],
  [1365,1437,3.14,'concrete'],[1437,1480,3.4,'concrete'],[1480,1515,2.9],
  [1515,1530,3.05],[1530,1546,3.48],
  [1546,1563,3.83],[1563,1585,4.12],[1585,1608,4.34]
 ]
 for(const [start,end,top,finish] of retainingSections){
  bays(start,end,8.6,4.5,(part,length,rise,bay)=>{
   const pitch=atan2(rise,length),span=hypot(length,rise)
   const body=finish==='concrete'?'#858579':finish==='block'?'#a49d88':'#9e9987'
   const cap=finish==='concrete'?'#989585':'#afa996'
   part.part('box',0,top*.5-.19,0,span+.045,top+.38,.58,body,0,pitch)
   part.part('box',0,top+.07,0,span+.045,.14,.76,cap,0,pitch)
   if(finish==='block'){
    for(let y=.32;y<top-.13;y+=.32){
     part.part('box',0,y,-.295,span,.024,.02,'#777467',0,pitch)
     const columns=ceil(length/.67)
     for(let j=0;j<columns;j++){
      const t=(j+(Math.round(y/.32)%2 ? .32 : .72))/columns-.5
      part.box(length*t,y-.16+rise*t,-.295,.025,.31,.02,'#777467')
     }
    }
    if(start===1239)part.rod(-length/2,1.32-rise/2,-.37,length/2,1.32+rise/2,-.37,.08,'#c8a74e')
    return
   }
   part.part('box',0,top-.36,-.035,span+.045,.72,.65,cap,0,pitch)
   const grooves=ceil(length/.19)
   for(let j=0;j<grooves;j++){
    const t=(j+.5)/grooves-.5
    const stain=finish==='concrete'&&((j+bay)%5===0)
    part.box(length*t,top*.5-.41+rise*t,-.297,stain ? .07 : .027,top-.66,.023,stain?'#727569':'#918c7a')
   }
   if(start===1480&&bay%2===0){
    part.box(0,top+.56,0,length,.055,.06,ironColor)
    for(const t of [-.46,.46])part.box(length*t,top+.34+rise*t,0,.053,.55,.054,ironColor)
    if(bay%4===0){
     part.cyl(0,top+.69,0,.07,1.24,ironColor)
     part.part('orb',0,top+1.34,0,.22,.22,.22,'#f1e8cb')
    }
   }
  })
 }
 art.level('land')
}

export function paintPyatBump(c){
 // Draw the narrow rubber plates on the terrain texture so they follow the grade.
 c.save()
 c.translate(1136,-1216.625)
 c.rotate(Math.atan2(30,64))
 for(let i=-5;i<=5;i++){
  const offset=i*.454
  c.fillStyle='#41413d'
  c.fillRect(-.19,offset-.218,.38,.436)
  if(i%2===0){
   c.fillStyle='#c3bd9e'
   c.fillRect(-.095,offset-.061,.19,.122)
  }
 }
 c.restore()
}
