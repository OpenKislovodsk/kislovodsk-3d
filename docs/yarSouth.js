// Lower Lermontova and the bend of Yaroshenko. Finish, ornament and
// railing heights are approximate. Frontages follow existing parcel edges.
export function yarSouth(art,height,r,p,b){
 const {hypot,atan2,sin,cos,PI,ceil}=Math
 const cream='#f8efd9',iron='#322f2d',glass='#4d6068',plinth='#907964'
 art.level('land',510)
 function frame(x,z,X,Z){
  const u=(x+X)/2,v=(z+Z)/2
  return [art.place(u,height(u,v),v,atan2(Z-z,X-x)),hypot(X-x,Z-z)]
 }
 function arch(f,x,y){
  for(let j=0;j<12;j++){
   const a=j*PI/12,b=(j+1)*PI/12
   f.rod(x+.72*cos(a),y+.72*sin(a),.37,x+.72*cos(b),y+.72*sin(b),.37,.125,cream)
  }
  for(let j=-5;j<=5;j++){
   const u=j*.115,H=Math.sqrt(.65**2-u*u)
   f.box(x+u,y+H/2,.31,.119,H,.04,glass)
  }
  f.box(x,y+.75,.4,.18,.23,.16,cream)
 }
 function balcony(f,x,y,white){
  const col=white?cream:iron
  f.box(x,y,1,3.12,.23,1.35,cream)
  for(const h of [.16,1.04]){
   f.box(x,y+h,1.58,3.03,.079,.079,col)
   for(const s of [-1,1])f.box(x+1.49*s,y+h,.96,.071,.089,1.26,col)
  }
  for(let j=-7;j<=7;j++){
   f.cyl(x+j*.21,y+.61,1.58,white?.085:.046,.93,col)
   if(white)f.part('orb',x+j*.21,y+.49,1.58,.146,.25,.146,col)
  }
  for(const s of [-1,1])for(let j=1;j<=6;j++)f.cyl(x+1.49*s,y+.61,.3+j*.212,.053,.94,col)
 }
 function face(id,i,j,n,col,style=''){
  const a=b[id][5],[f,w]=frame(a[i],a[i+1],a[j],a[j+1])
  const H=b[id][1]-.19,floors=Math.max(1,Math.round(H/3.3)),step=H/floors,L=w/n
  const arches=style==='villa'||style==='orange'
  f.box(0,H/2,.06,w,H,.27,col)
  f.box(0,.11,.14,w,1.24,.35,plinth)
  f.box(0,H-.04,.2,w+.19,.19,.45,cream)
  if(arches||style==='ochre')for(const s of [-1,1]){
   const x=s*(w/2-.24)
   f.box(x,H/2,.25,.39,H,.32,cream)
   for(let j=0;j<9;j++)f.box(x,.63+j*.276,.36,.52,.23,.23,cream)
  }
  for(let k=0;k<floors;k++){
   if(k)f.box(0,step*k,.24,w,.17,.39,cream)
   for(let m=0;m<n;m++){
    const x=(m+.5)*L-w/2,y=step*(k+.51),round=arches&&(k||style==='villa')
    const garage=style==='orange'&&!k&&m===2
    if(garage){
     f.box(x,1.25,.23,2.94,2.73,.18,'#654436')
     for(let l=0;l<11;l++)f.box(x,.19+l*.219,.35,2.82,.18,.08,'#805941')
     continue
    }
    const h=round?1.34:1.77,Y=round?y-.24:y
    f.box(x,Y,.22,1.58,h+.19,.18,cream)
    f.box(x,Y,.31,1.31,h,.071,glass)
    f.box(x,Y,.37,.067,h,.057,cream)
    f.box(x,Y+h*.24,.37,1.33,.061,.05,cream)
    f.box(x,Y-h/2-.08,.29,1.77,.12,.43,cream)
    if(round)arch(f,x,Y+h/2+.04)
    else{
     f.box(x,Y+h/2+.16,.31,1.76,.13,.27,cream)
     if(style==='ochre')for(const s of [-1,1])f.rod(x+s*.89,Y+1.12,.35,x,Y+1.38,.35,.11,cream)
    }
   }
  }
  if(style==='villa')for(let j=1;j<n;j++){
   const x=j*L-w/2
   f.cyl(x,H/2,.47,.34,H,cream)
   for(const y of [.34,H-.22])f.box(x,y,.47,.57,.36,.57,cream)
  }
  if(style==='orange')balcony(f,0,step,false)
  if(style==='ochre')balcony(f,0,step,true)
 }
 face(3656,4,2,5,'#ce803f','orange')
 face(3654,0,6,4,'#e0ceaf')
 face(3655,0,6,5,'#ded0b7')
 face(16521,6,4,3,'#a4a49b')
 face(16522,4,2,3,'#a8a49c')
 face(3651,0,6,8,'#deb264')
 face(3648,14,16,3,'#d4a352','ochre')
 face(16523,4,2,5,'#dc9772','villa')
 face(8638,0,6,10,'#dfb571')
 function fence(x,z,X,Z,col,type='metal'){
  const count=ceil(hypot(X-x,Z-z)/2.45)
  for(let i=0;i<count;i++){
   const u=(X-x)/count,v=(Z-z)/count
   const [f,L]=frame(x+i*u,z+i*v,x+(i+1)*u,z+(i+1)*v)
   f.box(0,-.03,0,L+.06,1.11,.34,plinth)
   f.box(0,.55,0,L+.05,.13,.39,'#c4ab8d')
   if(type==='iron'){
    for(const h of [.72,1.76])f.box(0,h,0,L+.02,.082,.084,col)
    for(let j=0;j<11;j++){
     const t=L*((j+.5)/11-.5)
     f.box(t,1.32,0,.042,1.49,.043,col)
     if(!(j%2))f.part('spire',t,2.11,0,.095,.17,.095,col)
    }
   }else if(type==='stone'){
    for(let j=0;j<5;j++)for(let k=0;k<4;k++){
     f.box((k-1.5+.16*(j%2))*L/4,.76+j*.297,0,L/4-.018,.278,.34,[col,'#998e7e','#b7ab95'][(i+j+k)%3])
    }
    f.box(0,2.14,0,L+.09,.12,.44,'#bfb399')
   }else{
    f.box(0,1.19,0,L+.03,1.79,.11,col)
    for(let j=0;j<13;j++)f.box(L*((j+.5)/13-.5),1.2,0,.046,1.77,.15,col)
   }
   f.box(-L/2,.98,0,.133,2.42,.15,type==='iron'?iron:col)
  }
 }
 fence(-239.8,1102,-245,1126,'#a49b85','stone')
 fence(-250.9,1153,-252.4,1160,'#428a86')
 fence(-144.3,1112,-139.7,1133,iron,'iron')
 fence(-158.5,1115,-156.2,1126,iron,'iron')
 fence(-162,1161,-165.3,1170,'#503f38')
 fence(-165.3,1170,-167.3,1176,'#9b7261','stone')
 fence(-193,1236,-205.2,1247.5,'#843e3d')
 fence(-208,1250,-215.6,1257.2,'#a19b91','stone')
 fence(-215.6,1257.2,-220,1261.4,'#514442')
 art.level('land')
}
