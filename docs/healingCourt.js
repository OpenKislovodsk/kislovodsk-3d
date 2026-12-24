// Целебный Нарзан. Положение навеса, поста и посадок приблизительное.
export function paintHealing(c,r,real,fine){
 c.save();c.lineCap='butt';c.lineJoin='round';c.setLineDash([])
 function stroke(a,w,col){
  c.beginPath()
  for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1])
  c.lineWidth=w;c.strokeStyle=col;c.stroke()
 }
 const grey=real?'#858588':'#99999b'
 stroke([113,-705,118,-724,124,-750,128,-766],11,grey)
 stroke([120,-715,136,-711,142,-737,128,-741,120,-715],9,grey)
 stroke(r[3072][2],10,grey)
 stroke([217,-698,226,-738],11,grey)
 stroke([224,-704,230,-733],5,grey)
 const tile=real?'#c9ad87':'#ddc39e'
 for(const a of [[142,-692,144,-704,145,-727,145,-746],r[3077][2],[162,-733,174,-742,179,-761]]){
  stroke(a,5.5,'#98826b')
  stroke(a,5.12,tile)
  if(!fine)continue
  for(let j=2;j<a.length;j+=2){
   const x=a[j-2],z=a[j-1],dx=a[j]-x,dz=a[j+1]-z,l=Math.hypot(dx,dz)
   c.save();c.translate(x,z);c.rotate(Math.atan2(dz,dx))
   for(let u=0;u<l;u+=1.16)for(let k=0;k<5;k++){
    const start=u+(k%2)*.56
    if(start>l)continue
    c.fillStyle=['#c2a27f','#d5bb92','#e2ccab','#bc9f7c','#c6ae8f'][(k*3+Math.round(u*7))%5]
    c.fillRect(start,k-2.5,Math.min(l-start,1.13),.97)
   }
   c.restore()
  }
 }
 if(fine)for(let i=0;i<10;i++){
  const x=118+2.78*i*.25,z=-712-2.78*i
  stroke([x,z,x+5.1,z+1.26],.095,'#ece9da')
 }
 c.restore()
}
export function healingCourt(art,h){
 const steel='#d4dedf',pine='#245044'
 const at=(x,z,a=0)=>art.place(x,h(x,z),z,a)
 art.level('spa',770)
 const roof=at(128.15,-743,Math.atan(.25))
 for(let j=0;j<=6;j++){
  const z=j*4-12,y=h(128.15-z*.24254,-743+z*.97014)-h(128.15,-743)
  for(const side of [-1,1]){
   if(side===1)roof.cyl(3.1*side,y+1.44,z,.135,3.48,steel)
   if(side===1)roof.rod(3.1*side,y+2,z,1.94*side,y+3.55,z,.107,steel)
   roof.rod(3.1*side,y+3,z,0,y+3.94,z,.13,steel)
   if(j===6)continue
   const dy=h(128.15-(z+4)*.24254,-743+(z+4)*.97014)-h(128.15,-743)-y
   roof.box(1.79*side,y+3.44+dy/2,z+2,3.79,.095,4.08,'#326cb2',0,-side*.266,0,-Math.atan(dy/4))
   roof.rod(3.1*side,y+3,z,3.1*side,y+3+dy,z+4,.1,steel)
  }
 }
 const post=at(136,-704,.22)
 post.box(0,1.26,0,4.1,3.38,3.32,'#e7e3d8')
 post.box(0,2.89,0,4.48,.42,3.76,'#fcf7e9')
 for(const side of [-1,1]){
  post.box(0,1.67,1.67*side,3.3,1.28,.05,'#456174')
  for(const x of [-1,0,1])post.box(x,1.67,1.71*side,.06,1.32,.05,steel)
 }
 post.box(2.06,1.33,0,.04,2.62,1.3,'#704331')
 for(const x of [139.4,140.3,141.2]){
  const p=at(x,-702.1)
  p.part('spire',0,.31,0,.35,.64,.35,'#ec6826')
  p.cyl(0,.32,0,.19,.09,'#fff3e1')
 }
 art.level('trees',620)
 for(const [x,z] of [[155,-737],[161,-741],[184,-748],[197,-726],[208,-715],[155,-716],[164,-725]]){
  const p=at(x,z)
  p.cyl(0,1.6,0,.27,3.6,'#654937')
  for(let i=0;i<6;i++){
   const d=5-i*.72
   p.part('spire',0,2.37+i*1.06,0,d,3.3,d,i%2?'#426861':'#557d76')
  }
 }
 for(let j=0;j<12;j++){
  const x=155+j*2.11,z=-720-5*Math.sin(j*.22),p=at(x,z)
  p.part('hedge',0,.51,0,2.7,1.43,2.01,pine)
  if(j%3===0)p.part('orb',0,2.19,0,2.11,4.83,2.1,'#37603a')
  p.cyl(0,.32,-1.35,.126,.84,'#3d4745')
  p.cyl(0,.8,-1.35,.14,.22,'#f9edcd',1)
 }
 art.level('land')
}
