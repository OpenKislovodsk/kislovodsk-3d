// Санаторная, вдоль «Красных Камней». Отметки верха кладки и шаг
// пилонов оценены по видам с терренкура. Оставлены проходы к p38 и r781.
const {atan2,ceil,hypot,min,max,floor}=Math
const cream='#d6cbb5',iron='#302f32'
const early=['#b99667','#ad8654','#c49a68','#c7a67c','#b98c54']
const pale=['#b7aa90','#aea288','#c7bc9f','#c1b194','#b3a686']
const dark=['#977450','#978062','#ab8f6c','#a58a5f','#8d7a61','#b69a70']
// Координаты углов, высота стены над землёй у её основания.
const groups=[
 [[949,32,2],[925,48.8,2]],
 [[916,54.7,2],[899,75,2],[891,87,1.6],[889,98,1.7],
  [887.5,119,2.2],[889.5,139,3.5],[898,168,3.7],[906.5,183,3.4],
  [924,208.5,2.56],[926.4,212,2.33],[934.4,221.7,1.74],[938.7,228.4,1.24]],
 [[943.7,236,1.18],[959.7,252,.82]]
]
export function sanWall(art,height,r,p,b){
 // Совпадение с диагональю треугольников в сетке рельефа.
 function ground(x,z){
  const u=floor(x/20)*20,v=floor(z/20)*20,s=(x-u)/20,t=(z-v)/20
  const east=height(u+20,v),south=height(u,v+20)
  return s+t<=1?height(u,v)*(1-s-t)+east*s+south*t:
   height(u+20,v+20)*(s+t-1)+east*(1-t)+south*(1-s)
 }
 function gate(f,w,h){
  const panel=w/2-.09
  for(const s of [-1,1]){
   const u=s*panel/2
   f.box(u,h/2-.12,0,panel-.025,h+.21,.13,'#6b6359')
   f.box(u,h-.07,-.079,panel,.12,.065,iron)
   for(let i=0;i<8;i++)f.box(u+panel*((i+.5)/8-.5),h/2-.09,-.078,.024,h-.16,.028,'#554e45')
   for(const v of [.34,h-.34]){
    f.box(s*(panel-.2),v,-.11,.42,.084,.055,iron)
    f.cyl(s*panel,v,-.12,.077,.23,iron)
   }
   f.box(s*.16,1,-.126,.054,.25,.082,iron)
   f.box(s*panel,h/2-.1,-.02,.12,h+.2,.18,iron)
  }
 }
 function rail(f,w,h){
  for(const y of [.16,.84])f.box(0,h+y,0,w,.057,.061,iron)
  for(const x of [-w/2+.046,0,w/2-.046]){
   f.box(x,h+.47,0,.08,.94,.08,iron)
   f.part('spire',x,h+1.005,0,.14,.18,.14,iron)
  }
  art.level('land',415)
  const n=2*ceil(w/1.22),d=(w-.12)/n
  for(let j=0;j<n;j++){
   const x=(j-n/2+.5)*d
   for(const s of [-1,1]){
    f.rod(x,h+.16,0,x+s*d/2,h+.5,0,.032,iron)
    f.rod(x,h+.84,0,x+s*d/2,h+.5,0,.032,iron)
   }
  }
  art.level('land',750)
 }
 let panel=0
 art.level('land',750)
 for(const path of groups)for(let i=1;i<path.length;i++){
  const [x,z,a]=path[i-1],[u,v,bh]=path[i],dx=u-x,dz=v-z,len=hypot(dx,dz)
  const direction=atan2(dz,dx),door=z===208.5,first=z<87
  const count=door?1:ceil(len/(first?4.45:3.34)),w=len/count
  const colors=first?early:z<119?pale:dark
  for(let j=0;j<count;j++,panel++){
   const t=(j+.5)/count,X=x+t*dx,Z=z+t*dz,H=a+t*(bh-a)
   const Y=ground(X,Z),f=art.place(X,Y,Z,direction)
   if(door){gate(f,w,H);continue}
   // Подложка закрывает торцы ступеней и швы при удалении камеры.
   f.box(0,H/2-.386,0,w+.08,H+.65,.48,first?'#95784f':'#887960')
   f.box(0,H-.046,0,w+.02,.146,.606,first?cream:'#b5a78e')
   if(first){
    for(const side of [-1,1])f.box(side*(w/2-.083),H/2-.3,0,.175,H+.74,.63,cream)
   }else if(z<228)rail(f,w,H)
   art.level('land',415)
   const rows=ceil(H/.42),step=(H-.14)/rows
   const left=-w/2+(first?.166:.01),right=-left
   const pitch=(right-left)/max(2,Math.round(w/1.05))
   for(let row=-1;row<rows;row++){
    const y=(row+.5)*step
    for(let k=0;k*pitch<right-left+.001;k++){
     const start=left+(k-(row%2 ? .5 : 0))*pitch
     const L=max(start,left),R=min(start+pitch,right)
     if(R-L<.04)continue
     if(row<0){
      const mid=(L+R)/2
      if(ground(X+(dx*mid+dz*.24)/len,Z+(dz*mid-dx*.24)/len)>Y+.12)continue
     }
     const seed=panel*37+(row+2)*17+k*7
     f.box((L+R)/2,y,-.24,R-L-.021,step-.024,.072+.009*(seed%4),colors[seed%colors.length])
    }
   }
   art.level('land',750)
  }
 }
 art.level('trees',540)
 for(let j=0;j<7;j++){
  const x=960+j,z=252.3+j
  const f=art.place(x,ground(x,z),z,.7854)
  f.box(0,.32,0,1.44,.92,.72,'#466434')
  f.part('hedge',0,.79,0,2.15,.79,1.1,j%2?'#638544':'#537738')
 }
 art.level('land')
}
