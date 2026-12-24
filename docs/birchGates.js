// Ограды Берёзовской у поворота. Пролёты и отделка приблизительны.
// Узлы оград взяты вне проезжей части, высоты повторяют рельеф склона.
export function birchGates(art,height,r,p,b,trees){
 const iron='#483833',stone='#ab9070',cream='#d4c3a2',red='#894939'
 const posts=new Set()
 function span(A,B,kind,color,side=1,high=2.02){
  const [x,z]=A,[X,Z]=B,len=Math.hypot(X-x,Z-z)
  const at=t=>art.place(x+t*(X-x),height(x+t*(X-x),z+t*(Z-z)),z+t*(Z-z),Math.atan2(Z-z,X-x))
  art.level('land',460)
  for(const [i,key] of [[0,A.join()],[1,B.join()]]){
   if(posts.has(key))continue
   posts.add(key)
   const q=at(i)
   q.box(0,high/2-.15,0,.31,high+.6,.32,stone)
   q.box(0,high+.17,0,.39,.11,.4,'#dac2a5')
  }
  if(kind==='gate'||kind==='mail'){
   const q=at(.5)
   for(const s of [-1,1]){
    const u=s*len/4
    q.box(u,high/2-.07,0,len/2-.04,high+.18,.15,color)
    for(const y of [.16,high-.14])q.box(u,y,side*.104,len/2-.03,.059,.064,iron)
    q.box(s*.05,high/2,side*.11,.05,high,.054,iron)
    art.level('land',225)
    for(let i=1;i<11;i++)q.box(s*i*len/22,high*.5,side*.089,.038,high-.42,.031,color)
    for(const y of [.44,high-.46])q.cyl(s*(len*.5-.2),y,side*.115,.074,.22,iron)
    q.box(s*.12,1.03,side*.148,.045,.23,.083,'#b79f78')
    art.level('land',460)
   }
   if(kind==='mail'){
    q.box(-1.22,1.07,side*.17,.68,1.2,.21,'#82867e')
    for(let i=0;i<5;i++){
     q.box(-1.22,.63+i*.22,side*.29,.62,.205,.04,'#a8a9a0')
     q.box(-1.22,.68+i*.22,side*.32,.45,.035,.023,'#303633')
    }
   }
   return
  }
  const n=Math.ceil(len/1.85),w=len/n
  for(let i=0;i<n;i++){
   const q=at((i+.5)/n)
   q.box(0,high*.5-.31,0,w+.018,high+.62,.23,color)
   q.box(0,high+.027,0,w+.032,.092,.32,kind==='wood'?iron:'#928370')
   if(kind==='stone'){
    art.level('land',225)
    for(let j=0;j<6;j++){
     const k=j%2?4:3
     for(let h=0;h<k;h++){
      const shade=['#95816b','#aa9576','#907d68','#a18a68'][(i*3+j*7+h)%4]
      q.box((h+.5)*w/k-w/2,(j+.5)*high/6,.122,w/k-.025,high/6-.026,.06,shade)
     }
    }
    art.level('land',460)
   }else if(kind==='wood'){
    for(let j=0;j<7;j++)q.box((j-3)*w/7,high/2,side*.128,w/7-.028,high,.042,'#614435')
   }else q.box(0,.04,side*.081,w+.02,.55,.14,'#91836f')
  }
 }
 // South side, leading to the courtyard at the elbow.
 const south=[[-846,1018.65],[-850,1019.1],[-854,1019.6],[-860,1020.35],[-864,1021],[-870,1023.2],[-879,1026],[-883.5,1026],[-888.1,1026],[-892,1024]]
 for(const [i,kind,color] of [[0,'wall',cream],[1,'gate',red],[2,'wall',cream],[3,'gate','#9a4436'],[4,'wall',cream],[6,'mail','#898887'],[7,'gate','#583831'],[8,'wall','#998968']])
  span(south[i],south[i+1],kind,color,-1)
 // The southern railing spans the opening above the channel.
 const rail=art.place(0,0,0)
 for(let i=0;i<=6;i++){
  const x=-870-1.5*i,z=1023.2+i*.45,y=height(x,z)
  rail.cyl(x,y+.38,z,.092,1.32,'#8d5237')
  if(i)for(const h of [.47,.97])
   rail.rod(x,y+h,z,x+1.5,height(x+1.5,z-.45)+h,z-.45,.073,'#98523b')
 }
 const roof=art.place(-882,height(-882,1027),1027)
 for(const x of [-4.6,4.6])for(const z of [-.76,3.15])roof.cyl(x,.86,z,.13,3.67,iron)
 for(const x of [-4.6,0,4.6])roof.rod(x,2.62,-1,x,2.95,3.2,.1,iron)
 roof.box(0,2.87,1.1,9.83,.13,4.6,'#636257',0,0,0,-.078)
 roof.rod(-9,3.24,-1.6,6,3.24,-1.6,.106,'#aa7b42')
 for(const x of [-9,-3,6])roof.cyl(x,1,-1.6,.095,4.58,'#997341')
 // North wall and the narrower passage past the bend.
 span([-841.8,1004.7],[-847.2,1008.3],'gate','#3d3230',1,2.58)
 span([-847.2,1008.3],[-865,1011.2],'stone','#736755',1,1.83)
 const corner=[[-892,1024],[-892,1016],[-896,1010.3],[-898.3,1007.15],[-905,998],[-907.3,994.8],[-914,985.8],[-923,978]]
 for(const [i,kind,color] of [[0,'wall',cream],[1,'wall',cream],[2,'gate','#397498'],[3,'wall','#dbd4bb'],[4,'gate','#34716a'],[5,'wood',iron],[6,'wood',iron]])
  span(corner[i],corner[i+1],kind,color,1)
 // Sills and frames on the street elevations.
 for(const [id,index,levels] of [[16436,6,2],[7902,10,2],[7905,0,1],[7906,0,1]]){
  const a=b[id][5],x=a[index],z=a[index+1],dx=a[index+2]-x,dz=a[index+3]-z
  const X=x+dx/2,Z=z+dz/2,w=Math.hypot(dx,dz)
  const q=art.place(X,height(X,Z),Z,Math.atan2(dz,dx)+Math.PI)
  q.box(0,levels*1.45-.46,0,w,levels*2.9+1.06,.23,id===7902?'#c29976':'#c6af8d')
  for(let j=0;j<levels;j++){
   q.box(0,2.89+j*2.9,.13,w+.21,.16,.22,cream)
   for(const side of [-1,1]){
    const u=side*w*.24,v=1.58+j*2.9
    q.box(u,v,.14,1.38,1.54,.08,'#eee4cc')
    q.box(u,v,.2,1.2,1.38,.076,'#485967')
    q.box(u,v,.25,.072,1.39,.04,cream)
    q.box(u,v+.35,.25,1.24,.063,.04,cream)
    q.box(u,v-.78,.26,1.56,.09,.37,'#e1d6c2')
   }
  }
 }
 art.level('land')
}
