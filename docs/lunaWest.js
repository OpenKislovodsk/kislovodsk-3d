// Approximate western Lunacharskogo frontages. Local +Z faces the lane.
export function lunaWest(art,height,r,p,b){
 const {PI,hypot,atan2,sin,ceil}=Math
 const at=(x,z,a)=>art.place(x,height(x,z),z,a)
 const iron='#514c45',stone='#8b7b65',cap='#c1beb2'
 art.level('land',460)
 function fence(x,z,X,Z,sheet=false){
  const length=hypot(X-x,Z-z),n=ceil(length/2.5),w=length/n
  for(let i=0;i<n;i++){
   const t=(i+.5)/n,q=at(x+t*(X-x),z+t*(Z-z),atan2(Z-z,X-x))
   if(sheet){
    q.box(0,.11,0,w+.03,1.64,.32,stone)
    q.box(0,.93,0,w+.04,.1,.36,cap)
    q.box(0,1.54,0,w+.03,1.17,.09,'#a6aaa4')
    for(let j=-5;j<=5;j++)q.box(j*w/11,1.54,.055,.055,1.17,.04,'#90968e')
   }else{
    for(let j=0;j<4;j++)q.box(0,j*.56-.14,0,w,.546,.15,j%2?'#a9a79d':'#9e9e97')
    q.box(-w/2,.8,0,.2,2.52,.26,'#898a84')
    q.box(0,1.97,0,w,.095,.22,cap)
   }
  }
 }
 fence(-1182,-14,-1170,20)
 fence(-1158.5,23.4,-1146.5,22)
 fence(-1146.5,22,-1114.8,13)
 fence(-1112.6,20.8,-1145.1,29.9,true)
 fence(-1145.1,29.9,-1163,32,true)
 const west=atan2(3,1)-PI,east=west+PI
 function gate(q,h,col,pillar){
  for(const s of [-1,1]){
   q.box(1.89*s,h/2-.2,0,.32,h+.81,.34,pillar)
   q.box(1.89*s,h+.21,0,.42,.11,.42,cap)
   q.box(.86*s,h/2-.13,0,1.69,h+.23,.11,col)
   for(const y of [.24,h-.18])q.box(.86*s,y,.07,1.69,.064,.055,iron)
   q.box(.12*s,h*.45,.12,.055,.25,.1,iron)
  }
 }
 gate(at(-1185.4,-.4,west),2.13,'#72302e','#efe2c6')
 gate(at(-1164.1,37,east),1.69,'#8c4937','#a0907a')
 const garage=at(-1171.4,40,west)
 garage.box(0,.88,-2.24,4.59,3.7,4.48,'#a77c47')
 garage.box(0,2.8,-2.22,4.87,.17,4.93,'#635c50')
 gate(garage.frame(0,0,.09),2.38,'#29877e','#ac804a')
 const pole=at(-1162.5,43,0)
 pole.cyl(0,3.05,0,.23,6.72,'#8e8778')
 pole.box(0,6.13,0,1.2,.1,.1,iron)
 for(const u of [-.44,0,.44])pole.cyl(u,6.29,0,.11,.23,cap)
 art.level('trees',550)
 function tree(x,z,i){
  const q=at(x,z,i),h=5.7+sin(i*2)
  q.cyl(0,h*.43,0,.34,h,'#64523c')
  for(let j=-1;j<=1;j++)q.part('stone',j*1.59,h+1.57*(1-j*j),.47*j,4.92,5.33,4.73,j===1?'#57783b':'#406237')
 }
 for(const [x,z] of [[-1180,16],[-1182,10],[-1168,54],[-1151,75],[-1148,81],[-1151,15],[-1135,12]])tree(x,z,z)
 for(const side of [-1,1])for(let i=0;i<21;i++){
  const x=-1113+2*i,z=16.5-.49*(x+1113)+side*(5.4+.61*sin(i))
  at(x,z,i).part('hedge',0,.87,0,3.74,2.81+.63*sin(i*3),3.1,i%3?'#456d33':'#628643')
  if(i%3===1+side)tree(x,z+side*1.86,i)
 }
 art.level('land')
}
