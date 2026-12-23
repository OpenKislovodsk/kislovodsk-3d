// Side court off Karla Marksa. Gate widths and masonry heights are approximate.
export function hotelCourt(art,height,r,p,b){
 const {PI,hypot,atan2,ceil,cos,sin}=Math
 const iron='#4c3027',trim='#f3ebdb',stone='#b38861',sand='#dfb88c',glass='#4b6069',rust='#8b4632'
 art.level('land',390)
 function at(x,z,t=0){return art.place(x,height(x,z),z,t)}
 function rail(f,w,h){
  for(const y of [.24,.53,h-.39,h-.14])f.box(0,y,0,w,.057,.063,iron)
  const n=ceil(w/.177)
  for(let i=0;i<=n;i++){
   const x=w*(i/n-.5)
   f.cyl(x,h/2,0,.036,h,iron)
   f.part('spire',x,h+.06,0,.088,.186,.088,'#b3864e')
   for(const y of [.39,h-.27])f.part('orb',x,y,0,.081,.081,.081,'#997449')
  }
  for(let j=-1;j<=1;j++){
   const u=j*w*.31
   for(let k=0;k<12;k++){
    const a=k*PI/6,c=a+PI/6
    f.rod(u+.22*cos(a),h*.5+.37*sin(a),.03,u+.22*cos(c),h*.5+.37*sin(c),.03,.035,iron)
   }
  }
 }
 function fence(x,z,X,Z,gate=false){
  const dx=X-x,dz=Z-z,L=hypot(dx,dz),n=gate?2:ceil(L/2.44),w=L/n
  for(let k=0;k<n;k++){
   const t=(k+.5)/n,f=at(x+t*dx,z+t*dz,atan2(dz,dx))
   if(!gate){
    f.box(0,.11,0,w+.03,1.14,.39,stone)
    f.box(0,.68,0,w+.05,.082,.49,'#c5a073')
   }
   if(!gate||k===0)f.box(-w/2,1.18,0,.13,3.04,.13,iron)
   if(k===n-1)f.box(w/2,1.18,0,.13,3.04,.13,iron)
   rail(f.frame(0,gate?.038:.67,0),w,gate?2.51:1.77)
  }
 }
 // Glazed side of the one-storey annex facing the access lane.
 const a=b[2368][5],angle=atan2(a[3]-a[1],a[2]-a[0])
 const v=at(-115,-68,angle)
 v.box(0,1.81,0,12.22,4.67,.27,sand)
 v.box(0,.18,.17,12.28,1.38,.31,stone)
 v.box(0,3.57,.4,12.56,.17,1.02,'#996c5b',0,0,0,.19)
 for(let i=-3;i<=3;i++){
  const x=i*1.49
  v.box(x,2.09,.18,1.48,2.54,.17,trim)
  v.box(x,2.11,.29,1.34,2.27,.08,glass)
  v.box(x,2.91,.35,1.37,.064,.072,trim)
  for(const u of [-.65,0,.65])v.box(x+u,1.17,.45,.055,.85,.064,trim)
  for(const y of [.81,1.54])v.box(x,y,.45,1.51,.054,.066,trim)
  for(const s of [-1,1])v.rod(x-.61,1.17+s*.31,.45,x+.61,1.17-s*.31,.45,.041,trim)
 }
 // A parallel flight sits between the annex and the curving through path.
 const stair=at(-113.98,-60.12,.338)
 for(let j=0;j<20;j++){
  const u=.22+.409*j,y=.165+j*.121
  stair.box(u,y-.43,0,.417,.86,2.19,'#ab9984')
  stair.box(u,y,0,.43,.063,2.24,'#d9c7ad')
  for(const s of [-1,1])stair.cyl(u,y+.46,s*1.06,.044,.99,iron)
 }
 for(const s of [-1,1])stair.rod(.12,1.1,s*1.06,8.25,3.5,s*1.06,.068,iron)
 stair.box(8.94,1.72,0,1.58,1.55,2.27,stone)
 fence(-113.77,-61.16,-114.47,-59.07,true)
 fence(-104,-59,-101,-64)
 fence(-101,-64,-96,-65,true)
 fence(-102.8,-55.3,-94,-51.4)
 fence(-94,-51.4,-91.6,-62.3)
 const house=at(-86,-65)
 house.box(0,2.24,.035,20,9.07,.21,sand)
 house.box(0,6.75,.17,20.31,.33,.63,trim)
 for(const y of [1.05,3.49,6.33])house.box(0,y,.23,20.14,.18,.25,rust)
 for(let j=0;j<7;j++){
  const x=(j-3)*2.79
  for(let k=0;k<2;k++){
   const y=2.19+k*2.83
   house.box(x,y,.21,1.92,2.08,.25,rust)
   house.box(x,y,.36,1.64,1.79,.09,glass)
   house.box(x,y,.43,.088,1.85,.06,iron)
   house.box(x,y+.5,.43,1.68,.079,.072,iron)
   house.box(x,y-1,.39,2.02,.14,.44,rust)
  }
 }
 for(let i=0;i<6;i++)for(let j=0;j<18;j++)house.box((j-8.5)*1.11,-1.94+i*.49,.19,1.093,.467,.27,(j+i)%3?stone:'#ac805d')
 const garage=at(-98.64,-69,.1)
 garage.box(0,1.2,0,4.71,3.6,5.92,'#ac8660')
 garage.box(0,3.01,0,5.02,.18,6.24,'#755844')
 for(const s of [-1,1]){
  garage.box(s*.98,1.17,3.01,1.92,2.54,.13,'#775443')
  garage.box(s*.14,1.17,3.11,.075,.22,.08,iron)
 }
 for(const [x,z] of [[-99,-58],[-95,-54],[-88,-49],[-79,-55]]){
  const f=at(x,z)
  f.cyl(0,2.75,0,.34,6.37,'#61442d')
  for(let j=0;j<5;j++){
   const u=cos(j*2.41)*1.57,w=sin(j*2.41)*1.57
   f.rod(0,2.98,0,u,5.98,w,.14,'#654832')
   f.part('stone',u,6.04+j*.46,w,4.81,5.11,4.43,j%2?'#4e7035':'#5e7d3e',j)
  }
 }
 art.level('land')
}
