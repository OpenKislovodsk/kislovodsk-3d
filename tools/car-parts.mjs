// Lamps, wheels, trim and cabins shared by the authored vehicle generators.
import {round,lerp,clamp,kind} from './car-kit.mjs'

const {abs,sin,cos,PI,max,min,hypot}=Math
export const black=0x17191b,plastic=0x24272a,rubber=0x111315,steel=0x8d9296,chrome=0xb9bec2,dark=0x0e1012
export const amber=0xd9731a,ruby=0xa5141c,lens=0xc9d6dc,cloth=0x3a3d42

// Shared fittings ----------------------------------------------------------
export function lamp(k,x,y,z,r,{ring=chrome,drl=false,depth=.05,bezel=.014}={}){
 k.lathe(ring,[[r+bezel,-.02],[r+bezel,.006],[r+bezel*.5,.014],[r,.008],[r-.004,-.01]],x,y,z,'z',{code:kind.chrome})
 k.lathe(0x9fa8ad,[[r,-.006],[r*.8,-depth*.55],[r*.35,-depth],[.001,-depth]],x,y,z,'z',{code:kind.chrome,flip:1})
 k.lathe(lens,[[.001,.012],[r*.5,.009],[r*.85,.001],[r,-.006]].reverse(),x,y,z,'z',{code:kind.head})
 if(drl)for(const q of [.86,.6])k.lathe(q>.7?0xf4f8fb:0x1b1e21,[[r*q-.007,.006],[r*q,.017],[r*q+.007,.006]],x,y,z,'z',{code:q>.7?kind.head:0})
 else for(let i=-3;i<=3;i++){const v=i*r*.24,b=Math.sqrt(r*r*.8-v*v);k.rod(0xe4ecf0,[x+v,y-b,z+.008],[x+v,y+b,z+.008],.0018,{n:5,code:kind.head})}
}
export function seat(k,x,y,z,color,{w=.48,back=.58,head=true,lean=.2}={}){
 k.block(color,x,y,z,w,.14,.5,{r:.045})
 const t=k.euler(-lean)
 k.block(color,x,y+back*.5,z-.27-back*.1,w,back,.13,{r:.045,turn:t})
 if(head){k.block(color,x,y+back+.12,z-.34-back*.18,w*.52,.17,.09,{r:.035,turn:t});for(const s of [-1,1])k.rod(steel,[x+s*.05,y+back-.02,z-.31-back*.16],[x+s*.05,y+back+.07,z-.33-back*.17],.006)}
}
export function wiper(k,map,pivot,tip,{out=[0,0,1],blade=.42}={}){
 const at=(q,h)=>{const p=map(...q),e=.004,a=map(q[0]+e,q[1]),b=map(q[0],q[1]+e)
  const u=a.map((v,i)=>v-p[i]),v=b.map((w,i)=>w-p[i]);let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]]
  const l=hypot(...n)*(n[0]*out[0]+n[1]*out[1]+n[2]*out[2]<0?-1:1);return p.map((w,i)=>w+n[i]/l*h)}
 k.ball(black,...at(pivot,.01),.018,.018,.018,{n:10})
 k.tube(black,[at(pivot,.02),at([lerp(pivot[0],tip[0],.5),lerp(pivot[1],tip[1],.5)],.035),at(tip,.022)],.006,{n:6,steps:8})
 const d=[tip[0]-pivot[0],tip[1]-pivot[1]],l=hypot(...d),p=[tip[0]-d[0]/l*blade*.5,tip[1]-d[1]/l*blade*.5]
 const pts=[-.5,-.25,0,.25,.5].map(t=>at([p[0]+d[0]/l*blade*(t+.5)*1.0,p[1]+d[1]/l*blade*(t+.5)*1.0+0],.012))
 k.tube(black,pts,.007,{n:5,steps:8})
}
// Lateral trim, bumper or rail: a flat section swept along points.
export function rail(k,color,points,h,d,{code=0,r=.02,out}={}){
 const dense=[]
 points.forEach((p,i)=>{if(i){const a=points[i-1],n=Math.ceil(hypot(...p.map((v,j)=>v-a[j]))/.12);for(let t=1;t<=n;t++)dense.push(a.map((v,j)=>lerp(v,p[j],t/n)))}else dense.push(p)})
 const section=round([[-d/2,-h/2],[d/2,-h/2],[d/2,h/2],[-d/2,h/2]],min(r,h*.48,d*.48),3)
 const rows=dense.map((p,i)=>{
  const a=dense[max(0,i-1)],b=dense[min(dense.length-1,i+1)],l=hypot(b[0]-a[0],b[2]-a[2])||1,n=[(b[2]-a[2])/l,-(b[0]-a[0])/l]
  return section.map(([u,v])=>[p[0]+n[0]*u,p[1]+v,p[2]+n[1]*u])
 })
 const mid=i=>dense[i]
 k.grid(rows,color,{code,closed:true,out:(q,i)=>q.map((v,j)=>v-mid(i)[j])})
 for(const i of [0,rows.length-1]){
  const o=dense[i],n=dense[i?rows.length-2:1]
  k.grid([rows[i],rows[i].map(()=>o)],color,{code,closed:true,out:o.map((v,j)=>v-n[j])})
 }
}
export const steelWheel=(tint,{cap=chrome,holes=8,capR=.065,ringR=.8}={})=>f=>{
 const {w,rim:R}=f
 f.turn(tint,[[R,-w*.44],[R-.012,-w*.3],[R*.86,-w*.1],[R*.84,w*.1],[R*.93,w*.36],[R-.004,w*.44],[R+.006,w*.47]].reverse(),{code:kind.chrome})
 f.turn(tint,[[R*.9,w*.2],[R*.74,w*.12],[R*.6,w*.2],[R*.42,w*.26],[R*.3,w*.17],[.001,w*.17]],{code:kind.chrome})
 f.turn(cap,[[capR,w*.16],[capR,w*.25],[capR*.8,w*.31],[.001,w*.33]],{code:kind.chrome,n:20})
 for(let i=0;i<holes;i++){const a=2*PI*i/holes,q=[f.at(w*.155,R*.71,a),f.at(w*.19,R*.71,a)];f.rod(dark,...q,R*.085,{n:12})}
 for(let i=0;i<4;i++){const a=2*PI*i/4+.4;f.rod(steel,f.at(w*.15,R*.36,a),f.at(w*.27,R*.36,a),.012,{n:6,code:kind.chrome})}
}
export const alloyWheel=(tint,edge,n=8)=>f=>{
 const {w,rim:R}=f
 f.turn(tint,[[R,-w*.44],[R*.93,-w*.2],[R*.92,w*.3],[R-.004,w*.42],[R+.006,w*.48]].reverse(),{code:kind.chrome})
 f.turn(0x55595c,[[R*.72,-w*.02],[R*.72,w*.03],[.001,w*.03]],{code:kind.chrome})
 f.turn(tint,[[.075,w*.1],[.075,w*.33],[.05,w*.36],[.001,w*.36]],{code:kind.chrome,n:24})
 for(let i=0;i<n;i++)for(const s of [-1,1]){
  const a=2*PI*i/n,A=[],B=[]
  const rows=[0,.25,.5,.75,1].map(t=>{
   const r=lerp(.05,R*.95,t),c=a+s*lerp(.16,.1,t),h=lerp(.024,.017,t),d=lerp(.33,.38,t)*w
   return [[-1,-.05],[-1,0],[-.6,.012],[.6,.012],[1,0],[1,-.05]].map(([u,v])=>f.at(d+v,r,c+u*h/r))
  })
  f.grid(rows,(q,i,j)=>j===2||j===3?edge:tint,{code:kind.chrome,out:(q,i,j)=>{const m=rows[i].reduce((a,b)=>a.map((v,k)=>v+b[k]/6),[0,0,0]);return q.map((v,k)=>v-m[k]+(k===0?f.side*.01:0))}})
 }
 for(let i=0;i<5;i++){const a=2*PI*i/5;f.rod(steel,f.at(w*.3,.05,a),f.at(w*.37,.05,a),.008,{n:6,code:kind.chrome})}
}
export function wheels(k,list,options){
 const {face,...o}=options
 for(const [x,y,z] of list)for(const s of [-1,1])k.wheel(s,s*x,y,z,{...o,face:f=>face({...f,rod:k.rod,grid:k.grid})})
}
export const mirrorX=(loop,s)=>s>0?loop:loop.map(([d,x])=>[d,-x]).reverse()

// Interiors and undersides are simple, but nothing is left hollow. ----------
export function cabin(k,{floor,from,to,w,dash,cloth:c=cloth,rows=[],bench,trim=0x26292c,head=true}){
 k.block(trim,0,floor,(from+to)/2,w*2,.05,to-from,{r:.01})
 for(const [x,y,z] of rows)seat(k,x,y,z,c,{head})
 if(bench){const [x,y,z,l]=bench;k.block(c,x,y,z,l,.15,.48,{r:.05});k.block(c,x,y+.3,z-.28,l,.52,.13,{r:.05,turn:k.euler(-.22)})}
 const [z,y]=dash
 k.block(trim,0,y-.09,z-.02,w*2,.2,.3,{r:.06});k.block(0x1b1e20,w*.55,y+.035,z-.1,.36,.08,.16,{r:.03})
 for(let i=0;i<3;i++)k.rod(0xd9dcdc,[w*.55-.1+i*.1,y+.03,z-.183],[w*.55-.1+i*.1,y+.03,z-.187],.032,{n:18})
 k.block(trim,0,floor+.16,(from+to)/2+.1,.2,.24,.9,{r:.05})
}
export function under(k,arches,r,{w,from,to}){
 k.block(dark,0,.37,(from+to)/2,w*2,.1,to-from,{r:.03})
 for(const [z] of arches){k.rod(0x23272a,[-w,r,z],[w,r,z],.045);k.ball(0x23272a,.05,r,z,.12,.12,.14)}
}

// Glass, rubber and the dark door cuts share one routine on every body.
export function glaze(k,b,windows,options={}){
 for(const s of [-1,1])for(const w of typeof windows==='function'?windows(s):windows)k.pane(w,b.skin(s),{out:[s,0,0],...options})
}
export const seam=(k,b,points,o={})=>{for(const s of o.sides??[-1,1])k.ribbon(points,b.skin(s),dark,{out:[s,0,0],width:.009,...o})}
export function handle(k,b,z,y,color=chrome,w=.14){
 for(const s of [-1,1]){const p=b.skin(s)(z,y);k.block(color,p[0]+s*.016,y,z,.02,.026,w,{r:.008,code:color===chrome?kind.chrome:0});k.block(dark,p[0]+s*.002,y,z,.008,.045,w*.8,{r:.004})}
}
export function mirror(k,x,y,z,w,h,{arm=[x*.86,y-.05,z+.03],color=black}={}){
 for(const s of [-1,1]){
  k.rod(black,[s*arm[0],arm[1],arm[2]],[s*x,y,z],.012)
  k.block(color,s*x,y,z,w,h,.06,{r:.028,code:color===black?0:kind.paint});k.block(0x8b99a1,s*x,y,z-.031,w*.84,h*.86,.008,{r:.004,code:kind.chrome})
 }
}
// Skin that turns the corner of a nose, for wrap-around lamps and bumpers.
// `lo` and `hi` give its lower and upper edge for t from the centre outwards.
export function wrap(k,b,index,s,{x0,z1,lo,hi,rows=6,lift=.008},color,code=0){
 const seg=b.segments[index],map=b.segmentMap(index),F=.06
 const line=y=>{
  const d=seg.y(y),z=seg.at(d)[0],w=b.width(y,z),e=w-F,out=[]
  for(let i=0;i<=8;i++){const x=lerp(x0,e,i/8),q=map(d,x);out.push([s*q[0],q[1],q[2],0,0,1])}
  for(let i=1;i<6;i++){const t=i/6,u=1-t;out.push([s*(u*u*e+2*u*t*w+t*t*b.width(y,z-F)),y,u*u*z+2*u*t*z+t*t*(z-F),s*t,0,1-t])}
  for(let i=0;i<=10;i++){const Z=lerp(z-F,z1,i/10);out.push([s*b.width(y,Z),y,Z,s,0,.1])}
  return out
 }
 const count=line(1).length
 const grid=Array.from({length:rows+1},(_,i)=>Array.from({length:count},(_,j)=>{
  const t=j/(count-1),q=line(lerp(lo(t),hi(t),i/rows))[j],l=hypot(q[3],q[5])
  return [q[0]+q[3]/l*lift,q[1],q[2]+q[5]/l*lift]
 }))
 k.grid(grid,color,{code,out:q=>[s*.5,0,.7]})
}
export const oblong=(u0,u1,v0,v1,r=.03)=>round([[u0,v0],[u1,v0],[u1,v1],[u0,v1]],r)
