// Centre markings visible on the surveyed part of Vashkevicha.
const runs=[
 [1234,1397,[3,5]],
 [1410,1548,[3,5]],
 [1548,1577,[]],
 [1591,1735,[3,5]]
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
