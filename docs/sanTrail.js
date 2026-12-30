// Спуск от Санаторной и прямая аллея. Расстояния между посадками,
// расположение ограды у теплотрассы и размеры деталей оценочные.
import {parallel} from './parkLane.js?v=2'
const {PI,hypot,sin,cos,atan2}=Math
const ids=[769,777,1072,1071,1069,73,1076]
export const sanLane=i=>ids.includes(i)
function flip(a){
 const b=[]
 for(let j=a.length-2;j>=0;j-=2)b.push(a[j],a[j+1])
 return b
}
function axis(r){
 return [...r[769][2],...r[777][2].slice(2),...[1072,1071,1069,73].flatMap(i=>flip(r[i][2]).slice(2)),1280,509.16]
}
function sides(r){
 const a=axis(r),b=a.slice(a.indexOf(996))
 return [parallel(b,5.37),parallel(b.slice(2),-5.37)]
}
export function sanTrailWalks(map){
 const r=map.r.slice(),p=map.p.slice()
 for(const i of ids)r[i]=[0,'',r[i][2]]
 p.push([2.34,'',parallel(axis(r),-.59)],[4.2,'',r[1076][2]])
 for(const a of sides(r))p.push([2.08,'',a])
 return {...map,r,p}
}
export function paintSanTrail(c,r,real,fine){
 c.save();c.lineJoin='round';c.lineCap='butt';c.setLineDash([])
 function line(a,w,tint){
  c.beginPath()
  for(let j=0;j<a.length;j+=2)c.lineTo(a[j],a[j+1])
  c.lineWidth=w;c.strokeStyle=tint;c.stroke()
 }
 const a=axis(r),end=a.indexOf(996),grey=real?'#68686b':'#858487'
 // Service apron reaches the gates from the end of Sanatornaya.
 line([961,-29,967,-27.55,972,-27.2,977,-38],6.1,'#ae9f8a')
 line([972,-27.2,979,-25.6],5.31,'#ae9f8a')
 for(const b of sides(r)){
  line(b,3.22,'#96593d');line(b,2.98,'#bd7653');line(b,2.36,'#cb855f')
 }
 for(const [b,w] of [[a.slice(0,end+2),3.78],[a.slice(end),4.6]]){
  line(b,w+.32,'#b4aca0');line(b,w,grey)
 }
 line(parallel(a.slice(4),.61),fine?.108:.16,'#f4efe3')
 if(fine){
  // Bicycle stencil on the narrow side, facing along the avenue.
  for(const i of [end,end+4,end+6]){
   const t=atan2(a[i+3]-a[i+1],a[i+2]-a[i])
   const x=(a[i]+a[i+2])/2-1.44*sin(t),z=(a[i+1]+a[i+3])/2+1.44*cos(t)
   c.save();c.translate(x,z);c.rotate(t)
   for(const u of [-.52,.52]){
    c.beginPath();c.arc(u,0,.222,0,2*PI);c.lineWidth=.049;c.strokeStyle='#e8e1cf';c.stroke()
   }
   line([-.52,0,-.12,-.23,.37,-.21,0,0,-.52,0],.042,'#e8e1cf')
   line([0,0,-.19,-.35],.05,'#e8e1cf');line([.52,0,.3,-.36],.05,'#e8e1cf')
   c.restore()
  }
 }
 c.restore()
}
function distance(x,z,a){
 let best=Infinity
 for(let j=2;j<a.length;j+=2){
  const dx=a[j]-a[j-2],dz=a[j+1]-a[j-1],u=x-a[j-2],v=z-a[j-1]
  const t=Math.min(1,Math.max(0,(u*dx+v*dz)/(dx*dx+dz*dz||1)))
  best=Math.min(best,hypot(u-t*dx,v-t*dz))
 }
 return best
}
export function sanTrail(art,h,r,p){
 const a=axis(r),at=(x,z,t=0)=>art.place(x,h(x,z),z,t)
 const dark='#303939',metal='#787b7a',white='#f6f1e4',red='#bd362e'
 const roads=[...r,...p].filter(([,,b])=>b.some((x,j)=>!(j%2)&&x>860&&x<1310&&b[j+1]>-60&&b[j+1]<550))
 const clear=(x,z,d)=>roads.every(([w,,b])=>distance(x,z,b)>w*.5+d)
 art.level('land',580)
 // Utility pipes beside the entrance. Keep the barrier raised for walkers.
 const pipe=at(963,-26.7,.72)
 for(const d of [-1,1]){
  pipe.rod(0,0,d*.33,0,1.34,d*.33,.38,'#929da1')
  pipe.rod(0,1.34,d*.33,10,1.34,d*.33,.38,'#aeb5b3')
  pipe.rod(10,1.34,d*.33,10,-.4,d*.33,.38,'#929da1')
  for(let i=0;i<=10;i+=2)pipe.box(i,1.34,d*.33,.074,.42,.42,metal)
 }
 const arm=at(969.1,-14.6,.72)
 arm.box(0,.45,0,.39,1.33,.4,white)
 arm.box(0,1.16,0,.44,.18,.46,dark)
 for(let j=0;j<10;j++)arm.box(0,1.39+.35*j,0,.13,.36,.094,j%2?red:white)
 const gate=at(966.7,-27.55,1.65)
 function fence(x,z,u,v){
  const n=Math.ceil(hypot(u-x,v-z)/3.3),dx=(u-x)/n,dz=(v-z)/n
  const l=hypot(dx,dz)
  for(let i=0;i<n;i++){
   const X=x+i*dx,Z=z+i*dz,f=at(X,Z,atan2(dz,dx))
   const dy=h(X+dx,Z+dz)-h(X,Z)
   // The retaining wall below the rail reaches the lowered kerb at the vehicle gate.
   const footing=z< -30?3.4:0
   f.box(l/2,.29+dy/2-footing/2,0,l+.03,1.13+footing,.36,'#a7977e',0,atan2(dy,l))
   if(footing)for(let k=1;k<7;k++)f.box(l/2,.13+dy/2-k*.46,0,l+.04,.018,.37,'#897962',0,atan2(dy,l))
   f.rod(0,.87,0,l,.87+dy,0,.39,'#bfae93')
   f.box(l,.98+dy,0,.21,2.53,.23,dark)
   for(const y of [1.15,1.98,2.12])f.rod(0,y,0,l,y+dy,0,.062,dark)
   for(let k=0;k<14;k++){
    f.box(k*l/14,1.6+k*dy/14,0,.04,1.27,.04,dark)
    if(k%2===0)f.part('spire',k*l/14,2.28+k*dy/14,0,.088,.14,.09,dark)
   }
  }
 }
 fence(966.97,-30.94,971.8,-49.5)
 fence(966.43,-24.16,978.4,-20.95)
 fence(978.4,-20.95,980.12,-27)
 for(const u of [-3.4,0,3.4]){
  gate.box(u,.99,0,.165,3.27,.16,dark)
  gate.box(u,.045,0,.45,.55,.49,'#aaa295')
 }
 for(const y of [.32,1.52,2.09,2.37])gate.box(0,y,0,6.8,.078,.077,dark)
 for(let j=-16;j<=16;j++){
  gate.box(j*.2,1.38,0,.037,2.38,.037,dark)
  gate.part('spire',j*.2,2.64,0,.093,.21,.093,dark)
 }
 for(const x of [-2.55,-.85,.85,2.55])for(let i=0;i<18;i++){
  const v=i*PI/9,w=v+PI/9
  gate.rod(x+.71*cos(v),1.13+.71*sin(v),.04,x+.71*cos(w),1.13+.71*sin(w),.04,.043,dark)
 }
 const sign=gate.frame(2.78,1.34,.12)
 for(const [z,d,col] of [[0,.65,red],[.035,.52,white]])sign.part('cyl',0,0,z,d,.05,d,col,0,0,0,PI/2)
 sign.sign(0,0,.071,.28,.34,'5',dark,white,true)
 gate.sign(2.66,.64,.17,.61,.31,'STOP',white,red,true)
 function lamp(x,z,t){
  const f=at(x,z,t)
  f.cyl(0,2.83,0,.112,6.18,metal)
  f.cyl(0,.24,0,.19,.76,dark)
  f.rod(0,5.86,0,0,6.26,.77,.08,metal)
  f.box(0,6.25,.9,.28,.126,.66,dark)
  f.box(0,6.173,.9,.24,.052,.59,'#fff1c6',0,0,1)
 }
 function tree(x,z,k){
  const f=at(x,z),y=6.3+1.6*sin(k)
  f.cyl(0,y/2-.3,0,.37,y+1,'#564537')
  for(let j=0;j<3;j++){
   const v=k+j*2.094,u=cos(v)*1.89,w=sin(v)*1.89
   f.rod(0,y*.54,0,u,y,w,.18,'#594937')
   f.part('stone',u,y+1.55,w,5.3,5.8+cos(k),5.28,['#426435','#55753e','#345a37'][(j+k)%3])
  }
 }
 function bench(x,z,t){
  const f=at(x,z,t)
  for(const u of [-.82,.82]){
   f.box(u,.19,0,.085,.61,.53,dark)
   f.rod(u,.26,-.21,u,.97,-.33,.077,dark)
  }
  for(let j=0;j<4;j++){
   f.box(0,.48,j*.132-.2,2.26,.056,.114,'#936c47')
   f.box(0,.6+j*.115,-.27-j*.02,2.26,.095,.053,'#996d4b')
  }
  f.cyl(1.56,.31,0,.4,.8,dark);f.cyl(1.56,.715,0,.43,.06,metal)
 }
 let s=0,k=0
 for(let i=4;i<a.length;i+=2){
  const dx=a[i]-a[i-2],dz=a[i+1]-a[i-1],l=hypot(dx,dz),t=atan2(dz,dx)
  for(;s<l;s+=7.2,k++){
   const x=a[i-2]+s*dx/l,z=a[i-1]+s*dz/l
   if(z<9)continue
   const site=d=>[x-d*dz/l,z+d*dx/l]
   const wide=z>275
   for(const side of [-1,1]){
    if(side>0&&!wide)continue
    const [u,v]=site(side*(wide?3.14:4.45+1.45*sin(k)))
    if(!clear(u,v,.66))continue
    if(k%5===2)lamp(u,v,t+(side>0?PI:0))
    else{
     art.level('trees',720)
     tree(u,v,k)
     if(!wide){
      for(let j=0;j<3;j++){
       const [cx,cz]=site(-3.4-j*1.65)
       if(clear(cx,cz,2.62))at(cx,cz).part('hedge',0,.56,0,3.74,1.85,3.29,j%2?'#56723b':'#496832')
      }
     }
     art.level('land',580)
    }
   }
   if(wide&&k%6===1){
    const [u,v]=site(7.66)
    if(clear(u,v,1.62))bench(u,v,t+PI)
   }
  }
  s-=l
 }
 art.level('land')
}
