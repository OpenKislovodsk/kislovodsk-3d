// Pavement grows rougher toward the western slope. The road axis and links
// are retained so that the change is limited to its visible surface.
function section(line,from,to){
 const result=[]
 for(let i=2;i<line.length;i+=2){
  const x=line[i-2],X=line[i],lo=Math.max(from,x),hi=Math.min(to,X)
  if(hi<=lo)continue
  const zAt=n=>line[i-1]+(n-x)/(X-x)*(line[i+1]-line[i-1])
  if(!result.length)result.push(lo,zAt(lo))
  result.push(hi,zAt(hi))
 }
 return result
}
function trace(line,d=0){
 const path=new Path2D()
 for(let i=0;i<line.length;i+=2){
  const a=Math.max(0,i-2),b=Math.min(line.length-2,i+2)
  const dx=line[b]-line[a],dz=line[b+1]-line[a+1],len=Math.hypot(dx,dz)
  path.lineTo(line[i]-d*dz/len,line[i+1]+d*dx/len)
 }
 return path
}

export function addZelenogorskBase(add,roads){
 const [,name,p]=roads[615]
 if(name!=='Зеленогорская улица')return
 add(roads[1674][2],'#9a8b77',3.3)
 add(section(p,p[0],-2160),'#9a8b77',4.35)
 add(section(p,-2160,p.at(-2)),'#a59a8b',5.5)
}

export function paintZelenogorsk(c,roads,real,fine){
 const [,name,p]=roads[615]
 if(name!=='Зеленогорская улица')return
 const middle=-2160
 const field=trace(section(p,p[0],middle+4))
 const main=trace(section(p,middle,p.at(-2)))
 c.save()
 c.lineCap='round';c.lineJoin='round';c.setLineDash([])
 function stroke(path,width,color){
  c.lineWidth=width;c.strokeStyle=color;c.stroke(path)
 }
 const branch=trace(roads[1674][2])
 stroke(branch,3.7,real?'#8d806c':'#b3a28c')
 stroke(branch,2.95,real?'#a1927e':'#b9a991')
 stroke(field,4.55,real?'#8d806c':'#b3a28c')
 stroke(field,3.62,real?'#a1927e':'#b9a991')
 stroke(main,5.9,real?'#a39887':'#b9aa97')
 stroke(main,5.12,real?'#958c80':'#afa194')
 const seam=trace(section(p,middle-12,middle+16))
 const gradient=c.createLinearGradient(middle-12,0,middle+16,0)
 gradient.addColorStop(0,real?'#a1927e':'#b9a991')
 gradient.addColorStop(1,real?'#958c80':'#afa194')
 stroke(seam,3.6,gradient)
 if(fine){
  for(const [d,dash] of [[-1.05,[2.8,5.9,2,11]],[.91,[10,9,6,14]]]){
   c.setLineDash(dash)
   stroke(trace(section(p,p[0]+2,middle-3),d),.44,'#665a4263')
  }
  const patch=trace(section(p,-1908,-1755),.62)
  c.setLineDash([5,15,1.8,7])
  stroke(patch,.67,'#70685b3d')
 }
 c.setLineDash([])
 c.lineCap='butt'
 const tile=trace(section(p,-1807,-1774),-3.18)
 stroke(tile,1.14,'#ad866b')
 if(fine){
  c.setLineDash([.25,.25])
  stroke(tile,.96,'#d9b399')
 }
 c.restore()
}
