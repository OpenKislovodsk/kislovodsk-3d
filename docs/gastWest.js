// Гастелло. Привязка фасадов к контурам домов, оград — к оси улицы.
export function gastWest(art,height,r,p,b){
 const [x,z,u,v]=r[379][2],a=Math.atan2(v-z,u-x),c=Math.cos(a),s=Math.sin(a)
 const white='#eee6d6',iron='#383738',brick='#a05240',brown='#704334',stone='#c8b79f'
 art.level('land',330)
 function face(id,i,col,balcony=false){
  const [,h,,,,q]=b[id],dx=q[i+2]-q[i],dz=q[i+3]-q[i+1],w=Math.hypot(dx,dz)
  let y=0
  for(let j=0;j<q.length-2;j+=2)y+=height(q[j],q[j+1])
  const f=art.place(q[i]+dx/2,y/(q.length/2-1),q[i+1]+dz/2,Math.atan2(dz,dx)+(id===132||id===133?Math.PI:0))
  f.box(0,h/2-.42,.05,w,h+.84,.16,col)
  f.box(0,-.38,.15,w,1.8,.15,id===4373?brick:stone)
  f.box(0,h-.22,.16,w+.14,.23,.39,white)
  for(const j of [0,1])for(const k of [-1,0,1]){
   const g=f.frame(k*w*.31,1.87+j*h/2,.18)
   g.box(0,0,0,1.83,1.85,.14,white)
   g.box(0,0,.09,1.6,1.62,.08,'#4a606a')
   g.box(0,0,.15,.075,1.68,.07,white)
   g.box(0,-.92,.12,2,.11,.38,white)
  }
  if(balcony){
   f.box(0,3.47,.95,6,.21,1.8,white)
   f.box(0,4.55,1.8,6,.09,.09,iron)
   for(let i=-14;i<=14;i++)f.box(i*.21,4,1.8,.045,1.1,.05,iron)
   for(const k of [-1,1])f.box(k*2.96,4.55,.99,.08,.09,1.65,iron)
  }
 }
 face(4373,2,'#d69589')
 face(4372,6,'#e2c7a2')
 face(132,4,brick)
 face(3967,6,'#e8c269',true)
 face(133,4,brown)
 function fence(lo,hi,d,col,base=stone,gate=false){
  const n=gate?1:Math.ceil((hi-lo)/c/2.5),w=(hi-lo)/c/n
  for(let j=0;j<n;j++){
   const t=(lo-x)/c+(j+.5)*w,X=x+c*t-s*d,Z=z+s*t+c*d
   const f=art.place(X,height(X,Z),Z,a)
   f.box(0,.96,0,w+.02,2.23,.17,col)
   if(!gate)f.box(0,-.09,0,w+.04,1.05,.26,base)
   f.box(0,2.1,0,w+.04,.09,.26,base)
   for(const k of [-1,1])f.box(k*(w/2-.06),.96,0,.13,2.53,.28,base)
   if(gate||col===iron)for(let m=.22;m<w-.1;m+=.21)
    f.box(m-w/2,1.18,0,.036,1.76,.21,col)
   if(gate)f.box(0,1,0,.055,2.15,.23,iron)
   if(gate&&col===brown&&lo===-1566)f.box(0,2.52,-.72,w+.48,.19,2.45,'#888985')
  }
 }
 fence(-1660,-1649,6,white,brick)
 fence(-1649,-1647.8,6,iron,brick,true)
 fence(-1647.8,-1634,6,white,brick)
 fence(-1621,-1610,-6,brick)
 fence(-1610,-1606.5,-6,'#858787',brick,true)
 fence(-1611,-1582,6,'#e0d3bb')
 fence(-1566,-1562.4,-6,brown,stone,true)
 fence(-1579,-1532,6,iron,'#666363')
 fence(-1523,-1519.4,-6,'#318b89',brick,true)
 fence(-1488,-1484.5,-6,brown,brick,true)
 fence(-1491,-1464,6,'#989793')
 art.level('land')
}
