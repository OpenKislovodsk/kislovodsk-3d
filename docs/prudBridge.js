// Prudnaya carries both footways on the same deck. Keep the centre line
// and the footways within a single span even where the source axes diverge.
export function prudRails(art,b,point){
 const t=Math.atan2(b.dz,b.dx),n=10,step=2*b.half/n
 for(const side of [-1,1]){
  const d=side*(b.width/2-.14)
  for(let j=0;j<=n;j++){
   const s=-b.half+step*j,a=point(b,s,d,.12),f=art.place(...a,t)
   f.box(0,.51,0,.095,1.1,.095,'#343a39')
   if(j===0||j===n)f.box(0,.53,0,.28,1.17,.27,'#73695c')
   if(j===n)continue
   const rise=point(b,s+step,d,.12)[1]-a[1]
   for(const y of [.11,1.05])f.rod(0,y,0,step,y+rise,0,.086,y>1?'#e3d9b0':'#35393a')
   for(let k=1;k<8;k++)f.box(step*k/8,.58+rise*k/8,0,.037,.95,.037,'#303739')
  }
 }
 const lamp=art.place(...point(b,b.half-.31,-b.width/2+.33,.12),t)
 lamp.cyl(0,1.79,0,.13,3.64,'#303335')
 lamp.cyl(0,.32,0,.33,.72,'#49423c')
 for(const s of [-1,1]){
  const x=s*.64
  lamp.rod(0,3,0,x,3.45,0,.078,'#363630')
  lamp.box(x/2,3.42,0,.73,.081,.085,'#363630')
  lamp.part('cup',x,3.81,0,.46,.67,.46,'#ffde97')
  for(const u of [-1,1])for(const v of [-1,1])lamp.rod(x+u*.11,3.45,v*.11,x+u*.2,4.14,v*.2,.034,'#333636')
  lamp.part('pyr',x,4.26,0,.69,.29,.69,'#343537',Math.PI/4)
  lamp.cyl(x,4.43,0,.072,.22,'#343537')
 }
}
