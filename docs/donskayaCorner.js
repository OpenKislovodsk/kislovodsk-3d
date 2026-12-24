// The blue diamond railing facing the Don/Olkhov junction in the 2025 panorama.
export function donskayaCorner(art,height){
 const x1=356,z1=1950.5,x2=359.2,z2=1939
 const dx=x2-x1,dz=z2-z1,yaw=Math.atan2(dz,dx)
 const n=5,length=Math.hypot(dx,dz)/n
 const blue='#377a9c',diamond='#d2bd8e'
 const stone=['#ae7950','#b78b5c','#a57045','#bd9164']
 for(let i=0;i<n;i++){
  const t=i/n,T=(i+1)/n
  const x=x1+t*dx,z=z1+t*dz,X=x1+T*dx,Z=z1+T*dz
  const y=height(x,z),drop=height(X,Z)-y
  const panel=art.place(x,y,z,yaw)
  const rise=u=>drop*u/length
  panel.box(length/2,rise(length/2)+.18,0,length,.50,.28,'#987054',0,Math.atan2(drop,length))
  panel.rod(0,.44,0,length,drop+.44,0,.09,'#d4ab7e')
  for(let row=0;row<3;row++)for(let j=0;j<5;j++){
   const u=(j+.5)*length/5
   panel.box(u,rise(u)+.075+row*.112,-.15,length/5-.014,.096,.038,stone[(i+j+row*2)%stone.length],0,Math.atan2(drop,length))
  }
  for(const h of [.53,1.19])panel.rod(0,h,0,length,drop+h,0,.045,blue)
  panel.rod(0,.41,0,0,1.27,0,.07,blue)
  if(i===n-1)panel.rod(length,drop+.41,0,length,drop+1.27,0,.07,blue)
  for(let cell=0;cell<5;cell++){
   const a=cell*length/5,b=(cell+1)*length/5
   panel.rod(a,rise(a)+.56,0,b,rise(b)+1.16,0,.021,blue)
   panel.rod(a,rise(a)+1.16,0,b,rise(b)+.56,0,.021,blue)
  }
  for(const u of [length*.3,length*.7])
   panel.box(u,rise(u)+.86,-.035,.255,.255,.032,diamond,0,Math.PI/4)
 }
}
