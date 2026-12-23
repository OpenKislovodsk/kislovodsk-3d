// Approximate courtyard architecture behind the Kursaal. Keep the original
// side wall and model only the glazed ground-floor extension in front of it.
export function hallCourt(art,height,r,p,b){
 const {PI,sin,cos,hypot,atan2,ceil}=Math
 const iron='#343337',rock='#c4ae89',cap='#907854',glass='#47515a'
 const at=(x,z,a=0)=>art.place(x,height(x,z),z,a)
 art.level('public',500)
 function fence(x,z,X,Z,type){
  const L=hypot(X-x,Z-z),a=atan2(Z-z,X-x),n=ceil(L/3.2),w=L/n
  for(let i=0;i<n;i++){
   const s=(i+.5)/n,f=at(x+(X-x)*s,z+(Z-z)*s,a)
   if(type==='wall'){
    f.box(0,.87,0,w+.03,3.25,.48,rock)
    f.box(0,2.54,0,w+.08,.13,.65,cap)
    for(let j=0;j<7;j++)f.box(0,j*.35,0,w,.017,.495,'#a38f75')
    continue
   }
   const stone=i%4===0&&type!=='gate'
   f.box(-w/2,1.06,0,stone?.55:.13,3.55,stone?.55:.13,stone?rock:iron)
   if(stone)f.box(-w/2,2.9,0,.71,.17,.71,cap)
   if(type!=='gate')f.box(0,-.08,0,w,1,.41,rock)
   for(const y of [.42,.76,2.11,2.5])f.box(0,y,0,w,.066,.075,iron)
   for(let j=0;j<10;j++){
    const u=w*((j+.5)/10-.5)
    f.box(u,1.51,0,.047,2.31,.05,iron)
    f.part('spire',u,2.71,0,.096,.25,.096,iron)
    if(j%2===0)for(const d of [-1,1]){
     f.rod(u,1.23,0,u+d*.23,1.51,0,.043,iron)
     f.rod(u,1.79,0,u+d*.23,1.51,0,.043,iron)
    }
   }
  }
 }
 fence(-111,-151,-114,-164)
 fence(-114,-171,-120,-188)
 fence(-114,-164,-109,-164,'gate')
 fence(-114,-171,-109,-171,'gate')
 fence(-17,-209,-20,-220,'gate')
 fence(-11,-212,-14,-221,'gate')
 fence(-17,-209,-26,-206,'wall')
 fence(-26,-206,-15,-172,'wall')
 const wing=art.place(-76.92,-38.15,-166,PI/2-.321)
 wing.box(0,1.84,0,38,5.2,3.5,'#c49864')
 wing.box(0,2.16,1.8,37.82,3.17,.16,glass)
 wing.box(0,4.35,1.97,38.4,.95,.85,'#d9a758')
 wing.box(0,4.89,.2,38.6,.17,4.72,'#745037')
 for(let i=-12;i<=12;i++)wing.box(i*1.55,2.16,1.92,.09,3.25,.11,'#633f31')
 wing.box(0,3,1.94,38,.08,.1,'#513831')
 // Quarter-sphere band shell. The open side faces the audience to the south.
 const shell=at(-107,-201,-.1)
 shell.box(0,-.04,-1.9,15.4,1.96,8.3,'#b2946a')
 for(let i=0;i<3;i++)shell.box(0,.74-i*.27,2.38+i*.47,10,.36,.54,'#bfa27d')
 for(let j=0;j<14;j++){
  const t=j*PI/28,T=(j+1)*PI/28
  const radius=7.32*cos(t),z=-3*(sin(t)+sin(T))
  for(let i=0;i<28;i++){
   const a=(i+.5)*PI/28
   shell.box(radius*cos(a),.94+radius*sin(a),z,radius*.121,.28+7.32*(cos(t)-cos(T)),.12+6*(sin(T)-sin(t)),j%2?'#d79647':'#cb8841',0,a+PI/2)
   if(!j)shell.box(radius*cos(a),.94+radius*sin(a),.12,.88,.34,.32,'#f0c67d',0,a+PI/2)
  }
 }
 for(const [x,z] of [[-85,-258],[-89,-246],[-71,-251],[-75,-240],[-62,-246],[-64,-232],[-73,-221],[-46,-249],[-33,-240],[-44,-228],[-26,-229],[-83,-220]]){
  const f=at(x,z)
  f.cyl(0,3.57,0,.47,8.5,'#63533f')
  for(let i=0;i<5;i++){
   const a=i*2.39+x,u=cos(a)*2.33,v=sin(a)*2.33
   f.rod(0,3.04,0,u,7,v,.19,'#5c4836')
   f.part('stone',u,7+i*.58,v,6.4,7.3,6.13,i%2?'#62813f':'#4f6d35',a)
  }
 }
 for(let i=0;i<3;i++){
  const f=at(-61+i*1.61,-242,-.12)
  f.box(0,.66,0,1.46,1.19,1.04,'#2b7053')
  f.box(0,1.32,0,1.55,.15,1.12,'#244d38')
 }
 art.level('land')
}
