// Centre markings visible on the surveyed part of Vashkevicha.
const runs=[
 [957,1033,[3,5]],
 [1049,1202,[3,5]],
 [1234,1397,[3,5]],
 [1410,1548,[3,5]],
 [1548,1577,[]],
 [1591,1735,[3,5]],
 [1774,1929,[3,5]]
]

export function paintVashMarkings(c,roads){
 const line=roads[187][2]
 function heightAt(x){
  let i=0
  while(i+4<line.length&&x>line[i+2])i+=2
  return line[i+1]+(x-line[i])*(line[i+3]-line[i+1])/(line[i+2]-line[i])
 }
 c.save()
 c.lineWidth=.14
 c.lineCap='butt'
 c.strokeStyle='#e5e2d6'
 for(const [from,to,dash] of runs){
  c.setLineDash(dash)
  c.beginPath()
  c.moveTo(from,heightAt(from))
  for(let i=2;i<line.length;i+=2)if(from<line[i]&&line[i]<to)c.lineTo(line[i],line[i+1])
  c.lineTo(to,heightAt(to))
  c.stroke()
 }
 c.restore()
}

// Signs on the 2025 approaches to Shcherbakova and Vashkevicha.
export function vashApproach(art,height){
 function post(x,z,angle){
  const p=art.place(x,height(x,z),z,angle)
  p.cyl(0,1.32,0,.076,2.64,'#757871')
  return p
 }
 art.level('public',320)
 for(const [x,z,angle] of [[1757,-1204.2,2.08],[1775,-1202.1,5.22],[1583,-1295,.52]]){
  const priority=post(x,z,angle)
  for(let i=0;i<18;i++){
   const y=i*.036
   priority.box(0,2.23+y,0,.04+y*1.16,.04,.056,'#bf3f36')
   if(i>=4&&i<=14)priority.box(0,2.23+y,.033,.04+(y-.144)*1.16,.04,.013,'#f5f2e5')
  }
 }
 const school=post(1757,-1195.5,-2.62)
 school.box(0,2.56,0,.72,.68,.055,'#d6dd55')
 for(let i=0;i<16;i++){
  const y=i*.033
  school.box(0,2.34+y,.033,.58-y*1.08,.036,.012,'#b23b2f')
  if(i>2&&i<12)school.box(0,2.34+y,.043,.43-y*1.05,.036,.01,'#f5f1e5')
 }
 for(const [x,y] of [[-.07,2.56],[.08,2.53]]){
  school.part('orb',x,y+.08,.054,.04,.043,.017,'#33352c')
  school.rod(x,y+.045,.056,x-.027,y-.05,.056,.019,'#33352c')
  school.rod(x-.028,y-.05,.056,x+.02,y-.108,.056,.017,'#33352c')
  school.rod(x-.028,y-.05,.056,x-.078,y-.092,.056,.017,'#33352c')
 }
 art.level('land')
}
