// Western Rubina, approximate street elevations. Positive local Z faces the road.
export function rubWest(art,height,r,p,b){
 const [,,x0,z0,x1,z1]=r[603][2],s=(z1-z0)/(x1-x0),scale=Math.hypot(1,s)
 const iron='#403f3c',tin='#848785',cream='#e7dac5'
 function span(a,c,side,offset=6.3){
  const x=(a+c)/2,z=z0+s*(x-x0)+side*offset*scale
  return [art.place(x,height(x,z),z,Math.atan(s)+(side>0?Math.PI:0)),(c-a)*scale]
 }
 function wall(a,c,side,type){
  const n=Math.ceil((c-a)/3.2)
  for(let i=0;i<n;i++){
   const [q,w]=span(a+i*(c-a)/n,a+(i+1)*(c-a)/n,side)
   const sand=type==='sand',brick=type==='brick',h=sand?2.43:brick?2.15:1.78
   q.box(0,.05,0,w+.01,.96,.31,sand?'#564d49':'#797169')
   q.box(0,(h+.45)/2,0,w,h-.45,.25,sand?'#d0b48c':brick?cream:'#988c7b')
   if(brick){
    for(let y=.58;y<h;y+=.44)q.box(0,y,0,w,.19,.27,'#a25540')
   }else if(!sand){
    for(let j=0;j<5;j++){
     const k=4+j%2
     for(let t=0;t<k;t++)q.box(w*((t+.5)/k-.5),.64+j*.25,.13,w/k-.022,.227,.046,
      ['#b1a490','#a29481','#bdae9c','#948878'][(t+3*j+i)%4])
    }
   }
   q.box(0,h,0,w+.02,.095,.37,brick?'#923f32':'#726c63')
   q.box(-w/2,h/2,0,.23,h+.21,.34,brick?cream:sand?'#ddc199':'#938474')
  }
 }
 function gate(x,side,type){
  const roof=type==='garage'||type==='sheet',arch=type==='arch'
  const [q,w]=span(x-2,x+2,side,roof?6.85:6.3)
  const color={wine:'#762b35',wood:'#807c72',garage:'#613f32',sheet:'#99928a',arch:'#888d90'}[type]
  const h=roof?2.38:2.04
  q.box(0,h/2-.13,0,w,h+.24,.11,iron)
  for(let i=0;i<32;i++){
   const u=w*((i+.5)/32-.5),top=h+(arch?.48*(1-(2*u/w)**2):0)
   q.box(u,top/2-.08,.065,w/32-.007,top+.16,.054,type==='wood'&&i%3===1?'#96948b':color)
   if(arch)q.box(u,top,.07,w/32+.012,.073,.1,iron)
   if(type==='sheet')q.box(u,h/2,.1,.035,h,.035,tin)
  }
  for(const d of [-1,1]){
   q.box(d*w/2,h/2,0,.19,h+.31,.28,iron)
   for(const y of [.28,h-.27])q.box(d*w/4,y,.107,w/2,.061,.043,iron)
   q.box(d*.096,1,.16,.042,.27,.09,iron)
   if(type==='wood')q.rod(d*.09,1.76,.11,d*1.93,.27,.11,.073,iron)
   if(arch)for(const y of [.66,1.42]){
    for(const k of [-1,1])for(const j of [-1,1])
     q.rod(d,y+k*.38,.14,d+j*.62,y,.14,.037,iron)
    q.part('orb',d,y,.15,.13,.13,.07,cream)
   }
  }
  q.box(0,h/2,.111,.049,h,.05,iron)
  if(roof){
   q.box(0,h+.28,-.19,w+.47,.105,1.97,tin,0,0,0,.12)
   q.box(0,h+.15,.78,w+.48,.14,.09,'#5e6061')
   for(const d of [-1,1])q.rod(d*1.98,h-.44,.13,d*1.98,h+.12,.71,.067,iron)
  }
 }
 art.level('land',460)
 // Leave the projecting facades of 16269, 8068, 16428 and 17291 exposed.
 wall(-1698,-1643,-1,'sand')
 wall(-1643,-1620,-1,'stone')
 gate(-1618,-1,'wood')
 wall(-1616,-1595,-1,'stone')
 wall(-1595,-1582,-1,'brick')
 wall(-1574,-1567,-1,'brick')
 gate(-1551,-1,'arch')
 wall(-1549,-1521,-1,'brick')
 wall(-1699,-1691,1,'stone')
 gate(-1676,1,'wine')
 wall(-1674,-1670,1,'stone')
 wall(-1655,-1620,1,'stone')
 gate(-1618,1,'garage')
 gate(-1614,1,'garage')
 wall(-1612,-1563,1,'stone')
 for(const x of [-1561,-1557,-1553])gate(x,1,'sheet')
 wall(-1551,-1521,1,'stone')
 art.level('land')
}
