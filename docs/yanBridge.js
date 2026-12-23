// Yanovsky Lane. Cast parapets follow the existing road deck, including its crown.
export function yanRails(art,b,point){
 const step=b.half/4,angle=Math.atan2(b.dz,b.dx)
 for(const side of [-1,1]){
  const w=side*(b.width/2-.13)
  for(let i=0;i<=8;i++){
   const s=-b.half+i*step,q=point(b,s,w,.075),post=art.place(...q,angle)
   const end=i===0||i===8
   post.box(0,.53,0,end?.54:.32,1.23,end?.48:.34,'#a99c82')
   if(end)post.box(0,1.19,0,.6,.16,.54,'#c7b89d')
   if(i===8)continue
   const next=point(b,s+step,w,.075),rise=next[1]-q[1]
   const pitch=Math.atan2(rise,step),len=Math.hypot(step,rise)+.035
   for(const [y,h,d,tone] of [[.105,.35,.34,'#978972'],[.99,.28,.38,i%3?'#b8a88c':'#b3a486'],[1.145,.067,.41,'#c5b89f']]){
    post.box(step/2,y+rise/2,0,len,h,d,tone,0,pitch)
   }
   post.box(step/2,.55+rise/2,0,.19,.66,.29,'#afa185')
  }
 }
}

export function yanBridge(art,height,r,p,b){
 const at=(x,z,a=0)=>art.place(x,height(x,z),z,a)
 const iron='#343538'
 art.level('land',445)
 // Short cast-iron fence on the hotel side, leaving the gate and parking clear.
 for(let i=0;i<=4;i++){
  const f=at(-432.1,93.35+i*1.96,Math.PI/2)
  f.cyl(0,.59,0,.135,1.59,iron)
  for(const y of [.16,1.27])f.cyl(0,y,0,.215,.14,iron)
  f.part('orb',0,1.45,0,.21,.21,.21,iron)
  if(i===4)continue
  for(const y of [.21,1.12])f.box(.98,y,0,1.96,.05,.05,iron)
  for(let j=1;j<8;j++){
   const u=.245*j
   f.cyl(u,.74,0,.033,1.13,iron)
   f.part('spire',u,1.34,0,.071,.16,.071,iron)
   for(const k of [-1,1])f.rod(u,.63,0,u+k*.12,.88,0,.028,iron)
  }
 }
 art.level('trees',565)
 for(const [x,z] of [[-460,96],[-463,98],[-447,81],[-457,83],[-444,85]]){
  const f=at(x,z)
  f.cyl(0,2.45,0,.31,5.36,'#62503c')
  for(let j=0;j<4;j++){
   const u=1.33*Math.cos(j*2.45),v=1.41*Math.sin(j*2.45)
   f.rod(0,2.41,0,u,4.94,v,.14,'#66523c')
   f.part('stone',u,5.31+j*.71,v,4.66,5.55,4.11,j%2?'#466633':'#557c38',j)
  }
 }
 for(const [x,z,a,n] of [[-468,96,.04,8],[-459,83,.15,5],[-447,84,.07,6],[-433.2,94,Math.PI/2,7]]){
  for(let i=0;i<n;i++){
   const f=at(x+i*Math.cos(a),z+i*Math.sin(a),a)
   f.part('hedge',0,.28,0,1.84,.83+.21*Math.sin(i),1.33,i%2?'#659044':'#567639')
  }
 }
 art.level('land')
}
