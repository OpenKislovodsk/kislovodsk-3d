// Подгорная. Приближённые фасады по границам домов и ограды вдоль улицы.
export function podEdge(art,height,r,p,b){
 const stone='#a29684',white='#f4efde',green='#367259',brick='#b97758',cream='#e6ce99',grey='#aaa9a1'
 art.level('land',500)
 function facade(id,x,z,X,Z,c,floors,garage=false,veranda=false){
  const w=Math.hypot(X-x,Z-z),a=Math.atan2(Z-z,X-x),h=floors*3.1+.45
  const f=art.place((x+X)/2,height((x+X)/2,(z+Z)/2),(z+Z)/2,a)
  if(h>b[id][1]){
   f.box(0,4.8,-3,w,3.65,6,c)
   f.part('mansard',0,h+.66,-3,w+.65,1.38,6.6,'#736760')
  }
  f.box(0,h/2,0,w,h,.4,c)
  f.box(0,.12,.04,w,1.35,.46,stone)
  f.box(0,h,.1,w+.32,.2,.72,'#675e55')
  const n=Math.floor(w/2.8)
  for(let j=0;j<floors;j++)for(let i=0;i<n;i++){
   const u=w*((i+.5)/n-.5),y=1.96+j*3.1
   if(!j&&garage){
    f.box(u,1.32,.24,w/n-.25,2.72,.14,'#65574e')
    f.box(u,1.32,.33,.06,2.7,.04,'#352f2b')
   }else{
    f.box(u,y,.24,1.55,1.7,.13,white)
    f.box(u,y,.33,1.35,1.5,.08,'#486371')
    f.box(u,y,.39,.08,1.5,.05,white)
    f.box(u,y-.86,.35,1.74,.1,.32,white)
   }
  }
  if(veranda){
   f.box(0,1.48,1,9,3,1.85,green)
   f.box(0,1.98,1.94,8.8,1.72,.09,'#799598')
   for(let i=-5;i<=5;i++)f.box(i*.88,1.98,2,.09,1.8,.1,green)
   f.box(0,2.42,2,9,.08,.1,green)
   f.box(0,3.03,1,9.5,.18,2.42,'#53665d')
  }
 }
 facade(3582,-587,703,-581,709,white,2)
 facade(6206,-547,743,-536,752,'#e0b764',1,false,true)
 facade(16309,-450,822,-440,833,white,2)
 facade(16577,-439,868,-441,861,'#e4bd71',2)
 facade(6260,-432,882,-434,875,grey,2)
 facade(6255,-420,870,-419,882,white,1)
 facade(2272,-415,891,-415,907,cream,1)
 facade(6211,-426,930,-426,921,grey,2,true)
 facade(16578,-427,949,-428,940,cream,2,true)
 facade(6214,-415,1011,-415,1023,white,1)
 facade(16583,-431,1016,-431,1009,brick,1,true)
 facade(16585,-430,1028,-430,1022,brick,1,true)
 // Positive offsets face the road from the south and west sides.
 function wall(id,start,end,d,h,c=stone,gas=false,gate=false){
  const q=r[id][2],axis=id===171?0:1
  for(let i=0;i+3<q.length;i+=2){
   const s=q[i+axis],e=q[i+axis+2],lo=Math.max(start,s),hi=Math.min(end,e)
   if(hi<=lo)continue
   const dx=q[i+2]-q[i],dz=q[i+3]-q[i+1],a=Math.atan2(dz,dx),len=Math.hypot(dx,dz)
   const span=len*(hi-lo)/(e-s),n=gate?1:Math.ceil(span/2.65),w=span/n
   for(let j=0;j<n;j++){
    const t=(lo-s+(hi-lo)*(j+.5)/n)/(e-s)
    const x=q[i]+dx*t-d*dz/len,z=q[i+1]+dz*t+d*dx/len,y=height(x,z)
    const f=art.place(x,y,z,a),out=d>0?-1:1
    f.box(0,(h-.56)/2,0,w+.04,h+.56,gate ? .12 : .36,c)
    if(gate){
     for(const u of [-w/2,0,w/2])f.box(u,h/2,0,.13,h+.15,.2,'#494440')
     for(const v of [.22,h-.2])f.box(0,v,0,w,.1,.19,c)
    }else{
     f.box(0,h,0,w+.05,.13,.46,c===white?white:'#cabda7')
     f.box(-w/2,h/2,0,.32,h+.18,.46,c)
     for(let v=.4;v<h-.1;v+=.43)f.box(0,v,out*.18,w,.032,.025,'#786e60')
    }
    if(gas){
     const u=w*dx/(2*len),v=w*dz/(2*len),l=height(x-u,z-v),m=height(x+u,z+v)
     f.part('cyl',0,(l+m)/2-y+2.18,-.36,.13,Math.hypot(w,m-l)+.1,.13,'#f6c328',0,Math.atan2(m-l,w)-Math.PI/2)
     f.box(0,2.09,-.27,.09,.1,.4,'#63584a')
    }
   }
  }
 }
 wall(171,-592,-555,-4.6,1.05)
 wall(171,-535,-450,4.7,2.72,stone,true)
 wall(171,-509,-498,-4,1.86)
 wall(171,-498,-494,-4,2.18,'#a34338',false,true)
 wall(171,-494,-488,-4,1.86)
 wall(171,-488,-484,-4,2.12,green,false,true)
 wall(171,-484,-469,-4,1.86)
 wall(1641,912,918,-4.55,2,stone)
 wall(1641,918,923,-4.55,2.2,green,false,true)
 wall(1641,952,989,4.75,2.85)
 wall(1641,962,967,-4,2.1,'#9b4238',false,true)
 wall(1641,967,971,-4,2.1,'#629ac1',false,true)
 wall(1641,1007,1029,-4.6,.93,white)
 art.level('land')
}
