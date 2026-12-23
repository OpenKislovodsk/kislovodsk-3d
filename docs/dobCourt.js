// Estimated courtyard dimensions. Keep the steps on the mapped footpath.
export function dobCourt(art,height,r,p,b,lamps=[]){
 const red='#a43631',grey='#99968e',glass='#526976',iron='#383838'
 const at=(x,z,a)=>art.place(x,height(x,z),z,a)
 function entry(q){
  q.box(0,1.1,.12,1.9,2.4,.26,iron)
  q.box(0,1.4,.27,1.55,1.38,.07,glass)
  q.box(0,2.46,.89,3.4,.24,1.92,red)
  for(const x of [-1.45,1.45])q.cyl(x,1.1,1.62,.09,2.6,iron)
 }
 art.level('public',820)
 const t=at(1899,-483,Math.atan2(34,159))
 t.box(0,14,0,21,33,14,'#714c40')
 t.box(0,.35,0,21.25,5.8,14.23,grey)
 t.box(0,30.6,0,21.6,.32,14.6,iron)
 t.box(3,31.4,1,5,1.4,4,grey)
 art.level('public',470)
 for(const s of [-1,1]){
  const f=t.frame(0,0,s*7,s===1?0:Math.PI)
  entry(f)
  for(const x of [-6,6]){
   f.box(x,16.7,.49,3.8,27,1.1,glass)
   for(const u of [-1.9,0,1.9])f.box(x+u,16.7,1.07,.12,27,.14,grey)
   for(let i=0;i<10;i++)f.box(x,3.3+i*2.97,.55,4,.22,1.22,grey)
  }
  for(let i=0;i<9;i++)for(const x of [-9,-2,2,9])f.box(x,4.9+i*2.97,.06,1.4,1.79,.14,glass)
 }
 function wall(q,len,pipe){
  q.box(0,.42,0,len+.03,2.56,.37,grey)
  q.box(0,1.74,0,len+.06,.14,.5,'#c5beb2')
  if(pipe){
   q.box(0,2.07,0,len+.08,.12,.12,'#ebbb36')
   q.cyl(0,1.88,0,.08,.48,iron)
  }
 }
 for(let x=1822;x<1920;x+=4)wall(at(x,-493+(x-1925)*34/159,Math.atan2(34,159)),4.09,true)
 for(let z=-492;z<-467;z+=4)wall(at(1916-(z+462)*4/37,z,Math.atan2(37,-4)),4.04,false)
 for(let z=-494;z<-459;z+=4){
  const q=at(1929-(z+421)/30,z,Math.atan2(30,-1))
  q.box(0,.66,.11,4.02,4,.29,red)
  q.box(0,2.95,.37,4.04,.13,.13,'#ebbb36')
  if(z===-478){
   entry(q)
   for(let j=0;j<4;j++)q.box(0,-.18-j*.15,1.76+j*.3,2.7,.4,.32,grey)
  }
 }
 for(const x of [1833.8,1857.2,1880.6,1904]){
  const a=r[37][2]
  let i=0
  while(a[i+2]>x)i+=2
  const angle=Math.atan2(a[i+1]-a[i+3],a[i]-a[i+2])
  entry(at(x-28.72*Math.sin(angle),a[i+1]+(x-a[i])*Math.tan(angle)+28.72*Math.cos(angle),angle))
 }
 const h=height(1920.6,-452)-height(1920.8,-458)
 const stairs=at(1920.8,-458,Math.atan2(26,-1))
 for(let i=0;i<18;i++)stairs.box((i+.5)/3,h*(i+1)/18-.29,0,.34,.6,2.5,grey)
 for(const z of [-1.14,1.14]){
  stairs.rod(0,.93,z,6,h+.93,z,.07,iron)
  for(let i=0;i<=6;i+=2)stairs.cyl(i,.42+h*i/6,z,.07,1.03,iron)
 }
 art.level('land')
}
