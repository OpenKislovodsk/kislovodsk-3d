// Мосты на Берёзовской и подъезде к дому 66. Полотно остаётся частью
// дороги на рельефе. Шаг стоек и размеры выходов породы приблизительны.
export function birchSpan(art,height,r,p,b,trees){
 const {sin,cos,atan2,hypot,ceil}=Math
 function span(id,white){
  const [width,,[x,z,X,Z]]=r[id],angle=atan2(Z-z,X-x)
  const length=hypot(X-x,Z-z),start=white?2.06:0,end=length-(white?.16:0)
  const bays=ceil((end-start)/1.63),pitch=(end-start)/bays
  const frame=art.place(x,0,z,angle),rust='#964d29',iron='#504437'
  const coat=white?'#edece2':'#c39240'
  for(const side of [-1,1]){
   const d=side*(width/2+.26)
   function ground(u){
    const [a,,b]=frame.world(u,0,d)
    return height(a,b)
   }
   for(let i=0;i<=bays;i++){
    const u=start+i*pitch,h=ground(u),post=(i===0||i===bays)?.086:.067
    frame.box(u,h+.54,d,post,1.19,post,coat)
    frame.box(u,h+.17,d,post+.025,.19,post+.025,white?iron:rust)
    frame.box(u,h+.096,d,.18,.049,.18,iron)
    if(i===0||i===bays){
     frame.box(u,h-.35,d,.37,1.04,.4,'#958674')
     frame.box(u,h+.165,d,.41,.08,.43,'#b7b2a5')
    }
    if(i===bays)break
    const v=u+pitch,g=ground(v)
    // Sloping stringer, curb, and rail follow the grade independently on each bank.
    frame.rod(u,h-.19,d,v,g-.19,d,.4,'#837b6d')
    frame.rod(u,h+.012,d,v,g+.012,d,.13,'#c2b7a1')
    for(const y of white?[.31,.69,1.11]:[.16,1.11])
     frame.rod(u,h+y,d,v,g+y,d,y>1?.068:.048,coat)
    if(white){
     for(const y of [.31,.69,1.11])frame.rod(u+.04,h+y,d,u+.19,h+y+.15*(g-h)/pitch,d,.051,'#344048')
    }else{
     for(const t of [.33,.67])frame.box(u+t*pitch,h+(g-h)*t+.64,d,.036,.96,.036,rust)
     if(i%2===0)frame.rod(u,h+1.11,d,u+pitch*.29,h+(g-h)*.29+1.11,d,.07,rust)
    }
   }
   if(white&&side===1){
    const [a,,b]=frame.world(start+.26,0,d+.59)
    const marker=art.place(a,height(a,b),b,angle+Math.PI/2)
    marker.cyl(0,.83,0,.053,2.21,coat)
    marker.box(0,1.29,0,.54,.31,.074,'#44433c')
    marker.sign(0,1.29,.04,.506,.282,'66','#23211e','#fcfaf3',true)
   }
  }
 }
 art.level('land',580)
 span(1487,false)
 span(1657,true)

 // The bank wraps around the outside of the switchback, leaving the track clear.
 art.level('land',850)
 const palette=['#918578','#aea18b','#beaf97','#a69580','#d1c4a8']
 const ledges=[[-959,912,5.3],[-954,914,7],[-949,915,7.4],[-944,916,6.6],
  [-939,917,6.1],[-935,920,6.9],[-933,925,4.6],[-931,930,3.2]]
 for(const [i,[x,z,h]] of ledges.entries()){
  const t=.15+Math.max(0,i-3)*.33
  const face=art.place(x,height(x,z),z,t)
  face.part('stone',0,h*.31,0,9,h*1.48,7.1,palette[i%2],.17*sin(i),-.1)
  for(let j=0;j<5;j++){
   const v=h*(.08+j*.174),d=2.6-.21*j
   face.part('stone',.46*cos(i*2+j),v,d,6.7+.51*sin(i+j),h*.32,3.44,
    palette[(i+j)%5],sin(i*3+j)*.12,.096*cos(i))
  }
  for(let j=0;j<4;j++){
   const [u,,v]=face.world(-2+j*1.28,0,4.47+.31*sin(i+j))
   art.place(u,height(u,v),v,t).part('stone',0,.17,0,1.58,.83+.38*sin(j+i),1.2,palette[(i+2*j)%5],j)
  }
 }
 art.level('land')
}
