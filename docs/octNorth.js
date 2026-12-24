// 40 лет Октября. Фасады привязаны к контурам, отступы и размеры киоска приблизительные.
export function octNorth(art,height,r,p,b){
 const {atan2,hypot,sin,cos,ceil}=Math
 const dark='#393e42',white='#f1ece0',red='#c43531',blue='#25558c'
 const leaf=['#456736','#617d44','#749151','#385c37']
 const at=(x,z,a=0)=>art.place(x,height(x,z),z,a)
 art.level('land',390)
 function face(id,i,j){
  const [,h,f,,,g]=b[id],dx=g[j]-g[i],dz=g[j+1]-g[i+1]
  let y=0
  for(let k=0;k<g.length-2;k+=2)y+=height(g[k],g[k+1])
  const o=art.place(g[i]+dx/2,y/(g.length/2-1),g[i+1]+dz/2,atan2(dz,dx))
  return {o,w:hypot(dx,dz),h,f}
 }
 for(const [id,i,j,n,color] of [
  [17341,18,16,15,'#a75740'],[5455,2,0,8,'#42474a'],
  [5454,2,0,3,'#865639'],[5453,2,0,5,'#ebca84'],[3492,2,0,1,'#909698']
 ]){
  const {o,w,h,f}=face(id,i,j),step=w/n,brick=id===17341
  o.box(0,h/2-.5,.076,w,h+1,.14,color)
  o.box(0,-.26,.19,w,1.2,.18,'#706962')
  o.box(0,h-.08,.15,w,.21,.37,dark)
  if(id===3492){
   o.box(0,1.36,.19,3.57,2.85,.16,dark)
   for(let k=0;k<10;k++)o.box(0,.16+k*.265,.29,3.34,.25,.09,k===6?'#516376':'#a8aca9')
   o.box(0,3.29,.26,w,.63,.38,red)
   continue
  }
  for(let k=0;k<f;k++){
   const floor=h/f,shop=k===0&&id!==5453
   const opening=step*(shop?.93:brick?.78:.7)
   for(let a=0;a<n;a++){
    const x=(a+.5)*step-w/2
    const [u,base,v]=o.world(x,0,.48)
    const offset=shop?Math.min(1.6,height(u,v)-base):0
    const y=floor*(k+.5)+offset/2,H=floor*(shop?.83:.72)-offset
    o.box(x,y,.2,opening,H,.16,dark)
    o.box(x,y,.3,opening-.15,H-.16,.09,(a+k)%3?'#526570':'#73868e')
    o.box(x,y,.36,.061,H,.054,dark)
    o.box(x,y+H*.21,.364,opening,.062,.05,dark)
    o.box(x,y-H/2,.28,opening+.11,.083,.43,'#aca395')
    if(shop&&a%4===1&&offset<.35){
     o.box(x,1.15+offset,.39,1.13,2.3,.11,dark)
     o.box(x,1.23+offset,.46,.94,1.91,.06,'#344851')
     o.cyl(x+.38,1.13+offset,.53,.043,.44,white)
    }
   }
   if(shop)o.box(0,floor-.22,.46,w,.45,.61,id===5454?'#754429':dark)
  }
  if(id===5454)o.sign(0,3.41,.79,3.64,.5,'КАФЕ',white,'#754429')
 }
 const store=at(-1424.8,-1825.3,.64)
 store.box(0,1.47,0,9.2,4.16,4.1,'#e4c888')
 store.box(0,3.56,0,9.45,.14,4.38,dark)
 for(let k=-2;k<=2;k++){
  store.box(k*1.7,1.34,2.11,1.61,2.46,.15,white)
  store.box(k*1.7,1.34,2.2,1.42,2.27,.09,'#425563')
  store.box(k*1.7,1.9,2.27,1.5,.062,.06,white)
 }
 for(const [i,c] of [blue,white,red].entries())store.box(0,3.39-i*.28,2.21,9.38,.28,.37,c)
 store.sign(0,3.11,2.42,6.84,.71,'АККУМУЛЯТОРЫ',blue,white)
 for(const [i,x] of [-1597,-1594,-1591].entries()){
  const o=at(x,-2006,.25)
  o.cyl(0,2.26,0,.073,4.82,'#bebeb8')
  o.box(.46,3.79,0,.91,1.7,.05,i===1?white:red)
 }
 // Короткие секции повторяют уклон грунта.
 for(const [x,z,u,v,type] of [
  [-1425,-1888,-1420,-1870,'thuja'],[-1472,-1961,-1483,-1974,'wall'],
  [-1557,-2028,-1564,-2029,'gate'],[-1565,-2029,-1579,-2032,'hedge'],
  [-1398,-1839,-1406,-1897,'hedge'],[-1437,-1941,-1460,-1975,'hedge']
 ]){
  const n=ceil(hypot(u-x,v-z)),w=hypot(u-x,v-z)/n
  for(let i=0;i<n;i++){
   const t=(i+.5)/n,o=at(x+(u-x)*t,z+(v-z)*t,atan2(v-z,u-x))
   if(type==='hedge'){
    o.part('stone',0,.44,0,1.8,1.14+.18*sin(i),1.41,leaf[i%4],i)
   }else if(type==='gate'){
    o.box(0,.84,0,w+.02,2.24,.16,blue)
    for(let j=-2;j<=2;j++)o.box(j*w/5,1,0,.043,1.92,.24,'#3b76ac')
    o.box(0,2,0,w+.02,.1,.22,dark)
   }else{
    const h=type==='thuja'?.86:1.68
    o.box(0,h/2-.23,0,w+.019,h+.46,.28,white)
    o.box(0,h,0,w+.031,.094,.42,'#d4c6b5')
    if(i%3===0)o.box(0,h/2,0,.47,h+.28,.47,white)
    if(type==='thuja'&&i%3===1){
     o.cyl(0,.77,.94,.162,1.94,'#66533e')
     o.part('stone',0,1.87,.94,1.48,3.14,1.53,leaf[3])
     o.part('stone',0,2.96,.94,.97,2.08,.99,leaf[0])
    }
   }
  }
 }
 for(const [x,z] of [[-1393,-1849],[-1396,-1862],[-1398,-1873],[-1401,-1888],[-1430,-1947],[-1439,-1960],[-1457,-1976],[-1502,-2021],[-1552,-2033]]){
  const o=at(x,z),h=5.8+sin(x)
  o.cyl(0,h*.4,0,.36,h*.9,'#665643')
  for(let i=0;i<4;i++){
   const a=x+i*1.57,u=1.42*cos(a),v=1.42*sin(a)
   o.rod(0,h*.44,0,u,h,v,.134,'#665643')
   o.part('stone',u,h+.58*sin(a),v,4.4,5.46,4.1,leaf[i],a)
  }
 }
 const bed=at(-1597,-2021)
 bed.cyl(0,-.1,0,4.1,.54,'#dfcfaf')
 bed.cyl(0,.2,0,3.87,.13,'#677a38')
 for(let j=1;j<=3;j++)for(let i=0;i<8*j;i++){
  const a=i*Math.PI/(4*j)
  bed.part('stone',j*.54*cos(a),.31, j*.54*sin(a),.53,.38,.47,i%2?'#ecc132':'#ffda47',a)
 }
}
