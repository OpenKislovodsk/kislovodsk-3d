// Кованая ограда двора филармонии. Схема завитков и шаг секций приблизительны.
export function safIron(art,height,r,p,b){
 const {PI,hypot,atan2,cos,sin,ceil}=Math
 const iron='#202632',stone='#b6a68c',edge='#d1c3a7',bronze='#937551'
 function span(x,z,X,Z,steps,fn){
  const a=atan2(Z-z,X-x),w=hypot(X-x,Z-z)/steps
  const y=t=>height(x+(X-x)*t,z+(Z-z)*t)
  for(let i=0;i<steps;i++){
   const t=(i+.5)/steps,f=art.place(x+(X-x)*t,y(t),z+(Z-z)*t,a)
   fn(f,w,(y((i+1)/steps)-y(i/steps))/w,i)
  }
 }
 function scroll(f,x,y,s){
  let u=x,v=y
  for(let j=1;j<=10;j++){
   const a=j*.68,r=.19-.012*j
   const U=x+s*r*sin(a),V=y+.19-r*cos(a)
   f.rod(u,v,.005,U,V,.005,.036,iron)
   u=U;v=V
  }
 }
 function crest(f,w,h,k,g){
  const arch=t=>h+.33*(1-t*t)+k*t*w/2
  for(let j=0;j<8;j++){
   const t=j/4-1
   f.rod(t*w/2,arch(t),0,(t+.25)*w/2,arch(t+.25),0,.051,iron)
  }
  for(const s of [-1,1]){
   const x=w*.31*s
   f.box(x,h+.09+x*k,0,.046,.26,.048,iron)
   if(g)scroll(f,s*.22,h+.036+s*.22*k,s)
  }
  f.cyl(0,h+.22,0,.062,.55,iron)
  f.part('spire',0,h+.58,0,.14,.26,.14,iron)
  f.part('orb',0,h+.39,0,.114,.115,.114,bronze)
 }
 // Continue the two open leaves in hallCourt without duplicating their bars.
 art.level('public',320)
 for(const [x,z,X,Z] of [[-17,-209,-20,-220],[-11,-212,-14,-221]]){
  span(x,z,X,Z,ceil(hypot(X-x,Z-z)/3.2),(f,w)=>{
   crest(f,w,2.5,0,true)
   for(const s of [-1,1])scroll(f,s*.22,.76,s)
   f.part('orb',0,1.51,0,.19,.19,.16,bronze)
   for(const y of [.57,2.34])f.cyl(-w/2,y,0,.196,.128,iron)
  })
 }
 span(-17,-209,-26,-206,3,(f,w)=>{
  for(let i=0;i<7;i++)for(const s of [-1,1]){
   f.box(w*(s*.25+i%2*.12),.175+i*.35,-.243,.019,.33,.02,'#9b8466')
  }
  f.box(0,2.43,0,w+.03,.07,.59,edge)
 })
 const path=[[-13.7,-221.1],[-18.6,-241.5],[-24.5,-249.8],[-31.55,-254.4],[-50.2,-259.45],[-72,-264]]
 for(let i=1;i<path.length;i++){
  const [x,z]=path[i-1],[X,Z]=path[i],n=ceil(hypot(X-x,Z-z)/3.12)
  span(x,z,X,Z,n,(f,w,k,j)=>{
   const y=u=>u*k
   function post(u){
    f.box(u,.92+y(u),0,.135,3.38,.135,iron)
    f.box(u,2.47+y(u),0,.192,.11,.19,iron)
    f.part('spire',u,2.7+y(u),0,.157,.32,.157,iron)
   }
   post(-w/2)
   if(i===path.length-1&&j===n-1)post(w/2)
   for(const [h,d,c] of [[-.13,.85,stone],[.315,.101,edge],[.45,.065,iron],[.86,.06,iron],[1.98,.06,iron],[2.33,.073,iron]]){
    f.box(0,h,0,hypot(w,w*k)+.035,d,h<0?.33:h<.4?.38:.07,c,0,atan2(k,1))
   }
   for(let m=1;m<=9;m++){
    const u=w*(m/10-.5)
    f.box(u,1.395+y(u),0,.044,1.936,.046,iron)
   }
   crest(f,w,2.33,k,false)
   for(const s of [-1,1]){
    f.rod(0,1.11,0,.32*s,1.42+y(.32*s),0,.048,iron)
    f.rod(0,1.73,0,.32*s,1.42+y(.32*s),0,.048,iron)
    if(j%2===0)scroll(f,.19*s,.45+y(.19*s),s)
   }
  })
 }
 art.level('land')
}
