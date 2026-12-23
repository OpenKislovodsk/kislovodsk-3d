// Main park entrance on Volodarskogo. The forward direction here is
// downhill-to-uphill, opposite to the order of the surveyed map line.
export function parkBarrier(art,height,r,p){
 const {PI,sin,cos,atan2,hypot,ceil}=Math
 const iron='#333536',white='#f4f1db',cedar='#70452f',dark='#452f26',sand='#dba397'
 const lane=r[1075][2]
 function point(x,d){
  let i=0
  while(i+4<lane.length&&lane[i+2]>x)i+=2
  const a=atan2(lane[i+1]-lane[i+3],lane[i]-lane[i+2])
  const z=lane[i+1]+(x-lane[i])*Math.tan(a)
  return [x-d*sin(a),z+d*cos(a),a]
 }
 function site([x,z,a]){return art.place(x,height(x,z),z,a)}
 art.level('land',510)
 const barrier=site(point(572.5,2.52))
 barrier.box(0,.48,0,.37,1.19,.34,'#de6519')
 barrier.box(0,1.1,0,.4,.09,.37,iron)
 barrier.cyl(0,1.22,0,.124,.16,'#ffb13b',2)
 barrier.box(-.205,.96,0,.08,.22,.24,iron)
 for(let j=0;j<15;j++)barrier.box(-.21,.97,-.3*j,.07,.115,.303,j%2?'#bd3030':white)
 barrier.box(-.26,.8,-2.24,.036,.36,.47,white)
 for(const k of [-1,1])barrier.rod(-.29,.8,-2.24,-.29,.94,-2.24+k*.21,.07,'#bf3430')
 // Timber facing on the existing four-sided shell, with a small ticket window.
 art.level('public',600)
 const cafe=site([573.2,241,atan2(9,11)])
 cafe.box(0,1.46,-.15,14.31,5.08,.33,dark)
 for(let j=0;j<66;j++)cafe.box((j-32.5)*.214,1.64,-.318,.202,4.55,.042,j%3?cedar:'#805039')
 cafe.box(0,3.82,-.34,14.67,.22,1.57,dark)
 for(let i=0;i<6;i++){
  const bay=cafe.frame((i-2.5)*2.3,0,-.37)
  const door=i===1
  bay.box(0,1.72,0,2.1,2.22,.133,dark)
  bay.box(0,door?1.24:1.74,-.082,1.93,door?2.92:1.97,.058,'#35434a',0,0,1)
  bay.box(0,2.26,-.123,2,.084,.08,cedar)
  bay.box(0,1.71,-.139,.065,2.04,.07,dark)
  bay.box(0,.65,-.12,2.21,.09,door?.15:.41,dark)
 }
 const menu=cafe.frame(-3.41,0,-.6,PI)
 menu.box(0,1.39,0,1.3,1.96,.16,dark)
 menu.box(0,1.39,.09,1.16,1.81,.04,white)
 menu.sign(0,2.05,.12,1.04,.29,'МЕНЮ',white,'#994832')
 for(let j=0;j<9;j++){
  menu.box(-.12,1.8-.14*j,.13,j%3?.58:.75,.027,.022,dark)
  menu.box(.39,1.8-.14*j,.13,.12,.027,.022,'#994832')
 }
 const deck=site(point(585,6.24))
 deck.box(0,-.58,0,10.04,1.81,5.56,dark)
 for(let j=-12;j<=12;j++)deck.box(j*.4,.36,0,.39,.08,5.56,cedar)
 for(const x of [-4.87,-1.6,1.6,4.87])for(const z of [-2.56,2.56]){
  deck.box(x,2.02,z,.19,3.28,.19,dark)
  deck.rod(x,2.85,z,x,3.63,z*.63,.14,cedar)
 }
 for(const s of [-1,1])deck.box(0,3.99,s*1.48,10.69,.18,3.09,dark,0,0,0,s*.24)
 for(const x of [-3.21,0,3.21])for(const z of [-1.22,1.22]){
  deck.cyl(x,.8,z,.13,.81,iron)
  deck.cyl(x,1.21,z,1.03,.095,cedar)
  for(const s of [-1,1]){
   deck.box(x+s*.79,.66,z,.47,.54,.51,dark)
   deck.box(x+s*.99,1.12,z,.084,.55,.51,cedar)
  }
 }
 art.level('land',560)
 // Short panels follow both the terrain gradient and the bend at x=707.
 for(const side of [-1,1]){
  const edges=[685,687,689,707,715,717,719]
  for(let i=1;i<edges.length;i++){
   const [x,z]=point(edges[i-1],side*2.32),[X,Z]=point(edges[i],side*2.32)
   const a=atan2(Z-z,X-x),len=hypot(X-x,Z-z),n=ceil(len/2.15)
   const top=Math.min(i,7-i,3)*.39
   for(let k=0;k<n;k++){
    const t=(k+.5)/n,u=x+t*(X-x),v=z+t*(Z-z),l=len/n
    const f=site([u,v,a])
    const rise=height(x+(k+1)*(X-x)/n,z+(k+1)*(Z-z)/n)-height(x+k*(X-x)/n,z+k*(Z-z)/n)
    const slope=atan2(rise,l)
    f.box(0,(top-.45)/2,0,l+.06,top+.45,.295,sand,0,slope)
    f.box(0,top,0,l+.068,.118,.391,'#e8dfcf',0,slope)
    f.box(0,top-.114,0,l+.05,.065,.32,'#af7667',0,slope)
    if(i===3||i===4){
     f.box(-l/2,.51-rise/2,0,.094,1.19,.323,'#c68878')
     if(k%2===0)site(point(edges[i-1]+t*(edges[i]-edges[i-1]),side*4.3)).part('stone',0,.03,0,2.9,1.22,1.88,side<0?'#a66549':'#73854d')
    }
   }
  }
 }
 art.level('lamps',620)
 for(const x of [578,595,616,635,654,675,691,704,716]){
  const f=site(point(x,x>683?-2.75:-3.16))
  f.cyl(0,.36,0,.24,.93,iron)
  f.cyl(0,2.14,0,.105,4.19,iron)
  for(const s of [-1,1]){
   const y=3.76+s*.33
   f.rod(0,y-.52,0,s*.43,y-.18,0,.074,iron)
   f.cyl(s*.43,y-.13,0,.135,.21,iron)
   f.part('orb',s*.43,y+.15,0,.45,.45,.45,white,0,0,2)
  }
 }
 art.level('land')
}
