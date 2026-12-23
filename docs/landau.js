// Cast bronze landau at the garden entrance. Local +X faces the avenue.
export function landau(site){
 const p=site.frame(0,.13,0,Math.PI+.25),bronze='#54463e',edge='#997954',dark='#362e2c',seat='#433534'
 // The bronze wheels and hooves share a level stone inset on sloping terrain.
 p.box(.25,-.21,0,7.05,.42,2.52,'#a88f78')
 const bead=(q,x,y,z,l,h,w,c,a=0)=>q.part('orb',x,y,z,l,h,w,c,0,a)
 function horse(side){
  const q=p.frame(1.75,0,side*.48),bow=side===1
  bead(q,0,1.16,0,1.61,.74,.62,bronze)
  for(const s of [-1,1]){
   bead(q,.48*s,1.17,0,.77,.79,.67,bronze)
   for(const t of [-1,1]){
    const hip=.5*s,z=.205*t,knee=hip+.13*t*s,hoof=hip+.22*t
    q.rod(hip,1.13,z,knee,.56,z,.154,bronze)
    bead(q,knee,.56,z,.182,.22,.175,bronze)
    q.rod(knee,.56,z,hoof,.12,z,.093,bronze)
    bead(q,hoof+.026,.063,z,.21,.15,.158,dark)
   }
  }
  const neck=q.frame(.48,1.29,0)
  const headX=bow?.81:.38,headY=bow?-.34:.74
  bead(neck,headX*.48,headY*.48,0,1.15,.51,.46,bronze,bow?-.47:1.09)
  for(let j=0;j<10;j++){
   const t=j/10
   bead(neck,headX*t-.095,headY*t+.23,0,.21,.27,.195,dark)
  }
  bead(neck,headX+.12,headY,0,.56,.38,.37,bronze,bow?-1:-.43)
  const noseX=headX+(bow?.29:.46),noseY=headY-(bow?.36:.21)
  bead(neck,noseX,noseY,0,.37,.26,.29,bronze,bow?-1:-.43)
  for(const s of [-1,1]){
   neck.part('spire',headX,headY+.235,s*.105,.105,.265,.092,bronze)
   bead(neck,headX+.136,headY+.036,s*.176,.066,.065,.035,dark)
   neck.rod(headX,headY+.14,.17*s,noseX,noseY,.129*s,.033,edge)
   q.rod(-.61,1.34,.28*s,.29,1.41,.31*s,.044,edge)
   q.rod(.24,.95,.3*s,.36,1.51,.3*s,.069,dark)
  }
  bead(q,-.9,.83,0,1.14,.21,.234,dark,1.31)
  p.rod(-.55,1.86,side*.12,1.55,1.51,side*.72,.021,edge)
  p.rod(1.55,1.51,side*.72,2.23+noseX,1.29+noseY,side*.62,.021,edge)
 }
 for(const s of [-1,1]){
  horse(s)
  p.rod(-.63,.66,s*.56,1.82,1.05,s*.85,.051,bronze)
  for(const [x,r] of [[-2.48,.622],[-.61,.446]]){
   const z=.88*s
   p.part('cyl',x,r,z,.21,.27,.21,edge,0,0,0,Math.PI/2)
   for(let i=0;i<32;i++){
    const a=i*Math.PI/16,b=a+Math.PI/16
    const u=x+r*Math.cos(a),v=r+r*Math.sin(a)
    p.rod(u,v,z,x+r*Math.cos(b),r+r*Math.sin(b),z,.072,dark)
    if(i%2===0)p.rod(x,r,z,u,v,z,.033,edge)
   }
  }
  p.rod(-2.63,.76,s*.65,-2.97,1.63,s*.65,.086,edge)
  p.rod(-2.97,1.63,s*.65,-1.71,1.14,s*.65,.081,bronze)
  p.box(-1.63,.46,.87*s,.77,.07,.32,bronze)
  p.box(-1.59,1.02,s*.66,1.28,.12,.095,edge)
 }
 p.box(-1.59,.69,0,2.65,.2,1.36,bronze)
 p.box(-2.34,.95,0,.79,.27,1.39,seat)
 p.box(-2.81,1.26,0,.22,.85,1.4,seat,0,.28)
 p.box(-.75,1.03,0,.61,.53,1.3,bronze)
 bead(p,-.77,1.6,0,.56,.83,.61,bronze,-.15)
 bead(p,-.69,2.15,0,.36,.42,.36,bronze)
 p.cyl(-.7,2.31,0,.51,.052,dark)
 p.cyl(-.7,2.39,0,.39,.15,bronze)
 for(const s of [-1,1]){
  p.rod(-.72,1.81,.26*s,-.46,1.64,.32*s,.128,bronze)
  p.rod(-.46,1.64,.32*s,-.55,1.86,.12*s,.115,bronze)
  p.rod(-.71,1.37,.18*s,-.25,1.23,.21*s,.174,bronze)
  p.rod(-.25,1.23,.21*s,-.18,.8,.21*s,.15,dark)
 }
}
