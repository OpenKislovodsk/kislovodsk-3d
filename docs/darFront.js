// Daryalsky Lane. Approximate finishes; the building outlines and heights remain unchanged.
export function darFront(art,height,r,p,b){
 const {hypot,atan2,sin,cos}=Math
 const cream='#e8dfca',white='#f7f4e6',stone='#988675',metal='#3c3934',glass='#415358'
 art.level('land',465)
 function front(id,i,j,n,tone,style){
  const [,h,floors,,,a]=b[id],dx=a[j]-a[i],dz=a[j+1]-a[i+1],w=hypot(dx,dz)
  let y=0
  for(let k=0;k<a.length-2;k+=2)y+=height(a[k],a[k+1])
  const f=art.place(a[i]+dx/2,y/(a.length/2-1),a[i+1]+dz/2,atan2(dz,dx))
  const raw=style==='block'
  f.box(0,h*.5,.04,w,h,.18,tone)
  f.box(0,-.03,.1,w,1.34,.23,stone)
  if(style)for(let v=.8;v<h-.2;v+=raw?.48:.205)f.box(0,v,.14,w,.021,.03,raw?'#928e80':'#c7bba7')
  for(let k=0;k<floors;k++){
   const y=k*h/floors
   f.box(0,y+h/floors-.13,.14,w,.2,.31,raw?'#9b968a':white)
   for(let u=0;u<n;u++){
    const x=w*((u+.5)/n-.5),v=y+1.78
    f.box(x,v,.19,1.55,1.92,.14,raw?'#9e988d':white)
    f.box(x,v,.28,1.32,1.71,.06,raw?'#34322e':glass)
    if(raw)continue
    f.box(x,v,.34,.076,1.77,.07,cream)
    f.box(x,v+.35,.34,1.34,.072,.07,cream)
    f.box(x,v-.96,.34,1.69,.096,.33,white)
    if(style==='bars'){
     for(let j=-3;j<=3;j++)f.box(x+j*.203,v,.42,.034,1.85,.034,metal)
     for(const d of [-.59,.59])f.box(x,v+d,.42,1.41,.036,.04,metal)
    }
   }
  }
 }
 front(8007,6,4,7,'#e9e6da','brick')
 front(12532,2,0,4,'#cdc6b5','block')
 front(12533,6,4,3,'#e4dfd4','brick')
 front(16485,10,8,4,'#d7c3a7')
 front(3649,2,0,6,'#e9e3d6','bars')
 front(16500,6,4,3,'#eee8d9')
 front(3648,6,4,2,'#ece9db')
 front(8555,2,0,2,'#e9e6df')
 function fence(id,start,end,d,type,color){
  const a=r[id][2],count=Math.ceil((end-start)/2.18),step=(end-start)/count
  for(let i=0;i<count;i++){
   let x=start+step*(i+.5),j=0
   while(j+4<a.length&&x>a[j+2])j+=2
   const dx=a[j+2]-a[j],dz=a[j+3]-a[j+1],angle=atan2(dz,dx)
   const z=a[j+1]+dz*(x-a[j])/dx+d*cos(angle),w=step/cos(angle)
   x-=d*sin(angle)
   const f=art.place(x,height(x,z),z,angle)
   const gate=type==='gate',grille=type==='iron'
   f.box(-w/2,.82,0,.15,2.46,.22,color)
   if(!gate)f.box(0,-.035,0,w+.05,1.14,.36,stone)
   if(grille){
    for(const v of [.55,1.8])f.box(0,v,0,w+.04,.082,.082,color)
    for(let j=-4;j<=4;j++){
     const u=j*w/9
     f.box(u,1.21,0,.047,1.53,.047,color)
     if(j%2===0)f.part('spire',u,2.04,0,.096,.19,.096,color)
     if(j%2)for(const s of [-1,1])f.rod(u,1.22,0,u+s*w/9,1.78,0,.034,color)
    }
   }else if(type==='wood'){
    for(let k=0;k<5;k++)for(let j=0;j<4;j++){
     const u=(j-1.5)*w/4+(k%2?.05:-.05)
     f.box(u,.09+k*.201,0,w/4-.021,.19,.41,(k+j)%2?'#a69882':'#b4a58c')
    }
    for(let j=-4;j<=4;j++)f.box(j*w/9,1.36,0,w/9-.012,.83,.15,color)
   }else{
    f.box(0,.92,0,w+.02,2.17,.17,color)
    if(type!=='plaster')for(let k=-6;k<=6;k++)f.box(w*k/13,.99,0,.04,2.02,.22,color)
    f.box(0,2.06,0,w+.05,.13,.28,type==='plaster'?cream:color)
   }
  }
 }
 fence(434,-403,-389,-5.41,'wood','#54453d')
 fence(434,-409,-383,6.55,'iron','#f7f3e6')
 fence(434,-344,-337,-4.73,'gate','#723b37')
 fence(434,-340,-317,4.63,'sheet','#9b6046')
 fence(1013,-296,-284,-6.43,'gate','#437d79')
 fence(1013,-294,-277,6.26,'plaster','#dfcca7')
 fence(295,-219,-204,-6.37,'plaster','#e3dfd4')
 fence(295,-204,-199,-6.37,'gate','#858785')
 fence(295,-182,-163,-6.41,'iron','#303333')
 art.level('land')
}
