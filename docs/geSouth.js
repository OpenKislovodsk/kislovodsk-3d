// Ksenii Ge at Suvorova and Katykhina. Approximate architectural trim.
export function geSouth(art,height,r,p,b){
 const {hypot,atan2,PI}=Math,white='#fff7e7',glass='#415059',sand='#c7ae8e'
 art.level('land',460)
 function face(id,i,j,n,tone,arched=false,roof=null){
  const [,h,f,,,a]=b[id]
  let y=0
  for(let k=0;k<a.length-2;k+=2)y+=height(a[k],a[k+1])
  y/=a.length/2-1
  const dx=a[j]-a[i],dz=a[j+1]-a[i+1],w=hypot(dx,dz)
  const g=art.place(a[i]+dx/2,y,a[i+1]+dz/2,atan2(dz,dx))
  g.box(0,h/2-.68,.045,w,h+1.34,.13,tone)
  g.box(0,-.44,.12,w,1.83,.14,'#99887a')
  g.box(0,h-.12,.17,w+.23,.24,.42,white)
  if(roof){
   g.box(0,h+.67,-1.29,w+.44,.14,3.76,roof,0,0,0,.41)
   g.box(0,h-.06,.46,w+.44,.16,.15,roof)
  }
  for(let k=0;k<f;k++){
   const v=(k+.51)*h/f
   if(k)g.box(0,k*h/f,.19,w,.17,.31,white)
   for(let t=0;t<n;t++){
    const u=w*((t+.5)/n-.5)
    g.box(u,v,.16,1.44,1.98,.13,white)
    g.box(u,v,.24,1.14,1.66,.06,glass)
    g.box(u,v,.28,.064,1.7,.05,white)
    g.box(u,v+.43,.28,1.15,.07,.05,white)
    g.box(u,v-.95,.24,1.65,.13,.38,white)
    if(arched&&k){
     for(let m=-3;m<=3;m++){
      const a=m*.36
      g.box(u+.73*Math.sin(a),v+.64+.69*Math.cos(a),.25,.32,.18,.22,white,0,-a)
     }
    }
   }
  }
 }
 face(3536,12,14,3,'#e9e3d8',true)
 face(3536,14,16,3,'#e9e3d8',true)
 face(3535,10,12,3,'#eee6d9',true)
 face(3535,12,14,3,'#eee6d9',true)
 face(15494,2,0,5,sand)
 face(3405,2,0,4,sand)
 face(7745,6,4,3,'#bfb399',false,'#385954')
 face(16409,6,4,4,'#b76950',false,'#9c4635')
 face(5438,2,0,4,'#d8bb91')
 function fence(x,z,X,Z,tone,metal=false){
  const dx=X-x,dz=Z-z,w=hypot(dx,dz),n=Math.ceil(w/2.7),step=w/n
  for(let i=0;i<n;i++){
   const u=x+dx*(i+.5)/n,v=z+dz*(i+.5)/n
   const q=art.place(u,height(u,v),v,atan2(dz,dx))
   q.box(0,.01,0,step+.03,1.43,.39,'#978575')
   q.box(0,1.36,0,step+.02,1.41,.24,tone)
   q.box(0,2.09,0,step+.04,.1,.36,'#765449')
   if(metal)for(let j=0;j<10;j++)q.box(step*((j+.5)/10-.5),1.36,0,.048,1.4,.29,'#764c3c')
   else q.box(-step/2,1.23,0,.41,1.89,.44,tone)
  }
 }
 fence(-693,531,-693.9,545,'#865745',true)
 fence(-682,581,-680.6,590,'#a4573e')
 fence(-680.6,590,-680.5,604,'#a4573e')
 fence(-730,530,-715,534,'#c4a484')
 const kiosk=art.place(-704.6,height(-704.6,568),568,-PI*.61)
 kiosk.box(0,1.04,0,4.38,3.59,3.03,white)
 kiosk.box(0,.15,0,4.45,.49,3.1,'#938b80')
 kiosk.box(0,2.85,0,4.84,.29,3.59,'#3266a4')
 kiosk.part('pyr',0,3.4,0,4.84,.88,3.59,'#508ac3')
 kiosk.box(-1.35,1.25,1.54,1.06,2.29,.12,glass)
 kiosk.box(.64,1.58,1.54,2.36,1.24,.11,glass)
 kiosk.box(.64,1.58,1.61,.09,1.27,.08,white)
 kiosk.box(.64,.91,1.69,2.54,.1,.51,white)
 art.level('land')
}
