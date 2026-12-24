// Approximate two-storey cottage at the shared map focus. +Z faces the porch.
export function cottage(art,height){
 const x=-5579,z=-5293,a=.15,scale=1.4
 const site=art.place(x,0,z,a,scale)
 function ground(u,w){
  const [east,,south]=site.world(u,0,w)
  return height(east,south)/scale
 }
 // Level the entrance above the uphill edge. Extend the plinth into the slope.
 const floor=Math.max(ground(-4.6,-4.6),ground(4.6,-4.6))+.12
 const house=site.frame(0,floor,0)
 const {box,part,rod}=house
 const wall='#f1eee5',trim='#fffdf8',stone='#ada698',tile='#982f33',edge='#72282b'
 const wood='#382625',metal='#aaa698'
 art.level('private',2400)
 box(0,-1.7,0,9.34,3.4,9.34,stone)
 box(0,3.08,0,9.2,6.16,9.2,wall)
 box(0,6.18,0,10.36,.22,10.36,trim)
 part('pyr',0,7.17,0,10.48,1.76,10.48,tile)
 for(const i of [-1,1])for(const j of [-1,1]){
  rod(0,8.06,0,i*5.24,6.3,j*5.24,.105,edge)
  house.cyl(i*4.58,3.06,j*4.68,.105,6.12,'#d7d4ca')
 }
 box(2.95,7.18,-1.6,.89,2.25,.84,wall)
 box(2.95,8.32,-1.6,1.06,.1,1.01,wood)
 // Shallow pitched porch with a pale fascia and dark timber supports.
 box(0,-1.5,5.63,9.3,3,2.12,stone)
 box(0,.01,5.63,9.44,.09,2.19,'#dad3c6')
 box(0,2.94,5.85,9.89,.16,2.63,trim,0,0,0,.19)
 box(0,3.05,5.85,9.94,.09,2.7,tile,0,0,0,.19)
 for(const u of [-4.35,-.24,4.35])box(u,1.36,6.46,.17,2.72,.17,wood)
 const drop=floor-ground(1.94,9.6)
 const steps=Math.max(3,Math.ceil(drop/.16))
 for(let i=0;i<steps;i++){
  const w=2.98/steps
  box(1.94,-1.5-drop*i/steps,6.72+w*(i+.5),2.42,3,w+.01,stone)
 }
 art.level('private',850)
 for(let i=1;i<17;i++){
  const r=5.24*(1-i/17)
  for(let j=0;j<4;j++)house.frame(0,0,0,j*Math.PI/2).box(0,6.29+1.76*i/17,r,2*r,.032,.048,edge)
 }
 for(let i=-25;i<=25;i++)rod(i*.19,3.35,4.63,i*.19,2.86,7.16,.038,edge)
 function windowAt(face,u,y,lit){
  face.box(u,y,.035,1.66,1.91,.1,'#c7c6bb')
  face.box(u,y,.095,1.54,1.81,.06,trim)
  for(const s of [-1,1])face.box(u+s*.36,y,.136,.64,1.64,.032,'#455461',0,0,lit)
  face.box(u,y-.93,.12,1.76,.085,.23,trim)
 }
 for(let side=0;side<4;side++){
  const face=house.frame(0,0,0,side*Math.PI/2).frame(0,0,4.6)
  for(const u of [-2,2]){
   windowAt(face,u,4.61,u===2?2:0)
   if(side||u<0)windowAt(face,u,1.62,side===2?0:1)
  }
 }
 box(1.94,1.22,4.66,1.47,2.46,.16,trim)
 box(1.94,1.19,4.76,1.29,2.38,.09,wood)
 for(const y of [.57,1.68])box(1.94,y,4.82,.99,.88,.05,'#513736')
 box(1.47,1.09,4.88,.055,.32,.055,'#dbc087')
 // Stepped metal fence with an opening aligned to the steps.
 for(const [left,right] of [[-8,.7],[3.18,8]]){
  const n=Math.ceil((right-left)/2.3),w=(right-left)/n
  for(let i=0;i<=n;i++){
   const u=left+w*i,y=ground(u,10)
   site.box(u,y+.66,10,.14,1.78,.14,metal)
   site.box(u,y+1.56,10,.19,.07,.19,metal)
   if(i===n)break
   const rail=site.frame(u,ground(u+w/2,10),10)
   for(const v of [.14,1.1,1.43])rail.box(w/2,v,0,w,.05,.05,metal)
   for(let j=1;j<10;j++)rail.box(w*j/10,.62,0,.038,1,.038,metal)
   for(let j=0;j<5;j++)for(const s of [0,1])
    rail.rod(w*j/5,1.1+.33*s,0,w*(j+1)/5,1.43-.33*s,0,.032,metal)
  }
 }
}
