// Roadside details from the three 2025 panoramas at the Kutuzova approach.
const street=615

function station(path,x,offset){
 for(let i=0;i<path.length-2;i+=2){
  if(x<path[i]||x>path[i+2])continue
  const dx=path[i+2]-path[i],dz=path[i+3]-path[i+1],length=Math.hypot(dx,dz)
  return [x-offset*dz/length,path[i+1]+dz*(x-path[i])/dx+offset*dx/length]
 }
}

export function zelenogorskEast(art,height,roads){
 const [,name,path]=roads[street]
 if(name!=='Зеленогорская улица'||path.at(-2)!==-1704)return
 const world=art.place(0,0,0)
 const at=(d,o)=>station(path,d,o)
 const ledge=(x,z)=>height(x,z)+.05
 const sand='#bdab89',brown='#6c473c',dull='#96958a',grey='#84867d'
 art.level('land',450)
 function fence(a,b,offset,h,material,finish){
  const count=Math.ceil((b-a)/3.1)
  for(let i=0;i<count;i++){
   const [x,z]=at(a+(b-a)*i/count,offset)
   const [u,v]=at(a+(b-a)*(i+1)/count,offset)
   const y=ledge(x,z),t=ledge(u,v),angle=Math.atan2(v-z,u-x)
   const f=art.place((x+u)/2,(y+t)/2,(z+v)/2,angle)
   const w=Math.hypot(x-u,z-v)
   f.box(0,h*.47,0,w+.025,h+.16,.145,material)
   world.rod(x,y+h,z,u,t+h,v,.046,finish)
   art.place(x,y,z,angle).box(0,h*.53,0,.23,h+.15,.25,finish)
   if(material===sand||material===grey)
    for(let row=.24;row<h-.1;row+=.26)world.rod(x,y+row,z-.077,u,t+row,v-.077,.026,finish)
   else
    for(let rib=-w/2+.15;rib<w/2;rib+=.24)f.box(rib,h*.51,0,.026,h*.93,.176,finish)
  }
 }
 function gate(a,b,offset,paint,post){
  const [x,z]=at(a,offset),[u,v]=at(b,offset)
  const y=ledge(x,z),t=ledge(u,v),angle=Math.atan2(v-z,u-x),w=Math.hypot(u-x,v-z)
  const f=art.place((x+u)/2,(y+t)/2,(z+v)/2,angle)
  for(const [q,yaw] of [[-w/2,y],[w/2,t]]){
   f.box(q,yaw-(y+t)/2+.95,0,.33,2.02,.38,post)
   f.box(q,yaw-(y+t)/2+1.99,0,.41,.11,.44,sand)
  }
  for(const side of [-1,1]){
   f.box(side*w/4,.94,0,w*.447,1.89,.11,paint)
   f.box(side*.14,1.04,offset<0?.081:-.081,.052,.15,.057,'#bda87a')
   for(const y of [.32,1.56])f.box(side*w/4,y,0,w*.44,.048,.14,post)
  }
 }
 // Gaps are retained where the street photos show access to the gardens.
 for(const [a,b,o,h,s,p] of [
  [-1863,-1859,-4.45,1.45,grey,'#a0a096'],
  [-1850,-1843,-4.9,1.66,dull,'#777c74'],
  [-1833,-1822,-4.55,1.78,dull,'#7f8379'],
  [-1819,-1808,-4.1,1.86,sand,'#a48968'],
  [-1790,-1777,-4.2,1.68,sand,'#a48968'],
  [-1770,-1762,-4.44,1.86,sand,'#a48968'],
  [-1750,-1744,-4.65,1.64,brown,'#754a3b'],
  [-1734,-1723,-4.74,1.69,brown,'#8e5746'],
  [-1860,-1853,8.85,1.52,grey,'#aaa697'],
  [-1831,-1816,4.75,1.38,grey,'#a7a79b'],
  [-1809,-1796,4.5,1.9,grey,'#a4a398'],
  [-1789,-1778,4.18,1.83,grey,'#a0a095'],
  [-1746,-1743,8.95,1.76,dull,'#aaa18f'],
  [-1741,-1737,9.05,1.58,dull,'#aaa18f'],
 ])fence(a,b,o,h,s,p)
 for(const [a,b,o,p,pier] of [
  [-1859,-1855,-4.45,'#585750','#858179'],
  [-1842,-1838,-4.9,'#74746f','#867f73'],
  [-1776,-1771,-4.32,'#443d34','#9b7654'],
  [-1744,-1737,-4.63,'#754139','#975c4d'],
  [-1795,-1790,4.47,'#686057','#8a8274'],
 ])gate(a,b,o,p,pier)

 const ochre='#bd9536'
 for(const [start,end,offset] of [[-1801,-1791,-4.36],[-1789,-1761,-4.63],[-1733,-1724,-5.32]]){
  const length=end-start,count=Math.ceil(length/4.2)
  for(let i=0;i<count;i++){
   const [x,z]=at(start+length*i/count,offset)
   const [u,v]=at(start+length*(i+1)/count,offset)
   const y=ledge(x,z),t=ledge(u,v),h=2.26
   world.rod(x,y+h,z,u,t+h,v,.099,ochre)
   if(i%2===0)art.place(x,y,z).cyl(0,h*.51,0,.07,h*1.02,'#9b7b3b')
  }
 }
 const [gx,gz]=at(-1726,-5.25)
 const gas=art.place(gx,ledge(gx,gz),gz)
 gas.box(0,1.18,0,1.52,.85,.49,'#bc972e')
 gas.box(0,1.6,0,1.58,.062,.55,'#cbaa49')
 for(const x of [-.56,.56])gas.cyl(x,.40,0,.087,.8,'#a67e32')

 art.level('trees',470)
 for(const [x,o,w,h] of [[-1860,-6.8,4.1,7.1],[-1848,-6.2,2.07,2.05],[-1837,-6.5,4.6,6.5],
  [-1826,6.7,4.9,8.3],[-1813,5.35,2.4,2.15],[-1803,-6.1,2.2,2.32],[-1783,-5.7,2.23,2.26],
  [-1767,6.3,2.3,2.10],[-1751,8.8,5.3,7.95],[-1720,-7.8,2.8,2.9]]){
  const [u,v]=at(x,o)
  const f=art.place(u,ledge(u,v),v)
  if(h>4)f.cyl(0,h*.28,0,.31,h*.62,'#624b39')
  f.part('hedge',0,h*.72,0,w,h*.55,w*.94,'#547141',x)
  f.part('hedge',w*.23,h*.59,w*.11,w*.60,h*.44,w*.63,'#476235',x*.4)
 }
 art.level('land')
}
