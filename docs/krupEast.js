// Крупской, восточный подъём. Пролёты оценены по панорамам, разрывы по city.b.
export function krupEast(art,height,r,p,b){
 const a=r[595][2],iron='#302e30',wine='#753038',brick='#a75137',stone='#9e9081'
 function point(x,d){
  let i=0
  while(a[i+2]<x)i+=2
  const t=Math.atan2(a[i+3]-a[i+1],a[i+2]-a[i])
  return [x-d*Math.sin(t),a[i+1]+(x-a[i])*Math.tan(t)+d*Math.cos(t)]
 }
 function run(from,to,d,base,foot,h,col,post,cap,style=''){
  const gate=style==='gate'||style==='porch',s=-Math.sign(d)
  const n=gate?1:Math.ceil((to-from)/1.95)
  let [x,z]=point(from,d)
  for(let i=1;i<=n;i++){
   const [u,v]=point(from+(to-from)*i/n,d)
   const w=Math.hypot(u-x,v-z),y=height((x+u)/2,(z+v)/2)
   const f=art.place((x+u)/2,y,(z+v)/2,Math.atan2(v-z,u-x))
   const drop=Math.max(.35,y-Math.min(height(x,z),height(u,v))+.15)
   f.box(0,(base-drop)/2,0,w+.02,base+drop,.34,foot)
   if(h>base)f.box(0,(base+h)/2,0,w,h-base,.14,col)
   f.box(0,h,.0,w+.04,.09,.38,cap)
   for(const k of i===1?[-1,1]:[1]){
    f.box(k*w/2,(h-drop)/2,0,.29,h+drop+.14,.36,post)
    f.box(k*w/2,h+.11,0,.39,.1,.43,cap)
   }
   if(style==='sheet'||gate){
    for(let j=1;j<16;j++)f.box(w*(j/16-.5),(h+base)/2,s*.08,.042,h-base,.048,j===8&&gate?iron:cap)
   }
   if(gate){
    for(const k of [-1,1]){
     f.box(k*w/4,h-.26,s*.115,w/2-.34,.07,.045,iron)
     f.box(k*.12,1.05,s*.14,.045,.25,.08,'#bc9959')
     if(style==='porch'){
      const g=f.frame(k*(w/2+.38),0,.68)
      g.part('cup',0,.31,0,.64,.7,.64,'#cdba99')
      g.cyl(0,.66,0,.55,.03,'#533c30')
     }
    }
    if(style==='porch'){
     f.box(0,h+.27,.31,w+.85,.14,1.54,'#62382b',0,0,0,.14)
     f.box(0,h+.14,1.04,w+.85,.17,.1,'#915039')
    }
   }
   if(style==='rail'){
    f.box(0,h+.52,0,w,.06,.065,iron)
    for(let j=0;j<13;j++)f.box((j/13-.5)*w,h+.3,0,.035,.58,.04,iron)
   }
   if(foot===stone||col===brick){
    const low=foot===stone?0:base,high=foot===stone?base:h
    for(let t=low+.21;t<high;t+=.21){
     const depth=s*(foot===stone?.17:.07)
     f.box(0,t,depth,w-.29,.018,.016,'#766759')
     for(const j of [-1,0,1])f.box((j+(Math.round(t/.21)%2)*.42)*w/4,t-.104,depth,.017,.2,.016,'#766759')
    }
   }
   x=u;z=v
  }
 }
 art.level('land',450)
 run(-1150,-1147,-6.15,.08,iron,2.1,iron,brick,'#464145','gate')
 run(-1147,-1126,-6.15,.42,stone,2,brick,brick,'#814334')
 const slabs=(l,h)=>run(l,h,6.25,.26,'#87837c',1.92,'#b0aea6','#918e86','#878681')
 slabs(-1154,-1145)
 run(-1145,-1142,6.25,.06,iron,2,'#433d39','#928b83',iron,'gate')
 slabs(-1142,-1127)
 run(-1108.5,-1105.5,-6.3,.06,iron,2.18,'#673829','#ddb66b','#925139','porch')
 run(-1105.5,-1087,-6.3,.53,stone,1.93,'#835030','#dcb475','#613d2d')
 run(-1124,-1087,6.2,.77,stone,.77,stone,stone,'#c6bba9')
 for(const [l,h] of [[-1086,-1075],[-1063,-1056],[-1048,-1041]])
  run(l,h,-6.25,.84,'#ceb797',2.37,wine,'#633237','#572730','sheet')
 for(const [l,h,d] of [[-1085,-1062,6.35],[-1062,-1056,7.75],[-1056,-1044,6.35]])
  run(l,h,d,.47,stone,1.97,'#3a3635','#533f39','#a34432','sheet')
 run(-1041,-1004,-6.25,1.43,'#aca59b',2.55,'#b46032','#92482c',iron,'rail')
 for(const [l,h] of [[-1042,-1030],[-1025,-1017],[-998,-991]])
  run(l,h,6, .58,stone,1.94,'#e3d3b5','#805037',wine)
 run(-993,-973,-6.14,1.69,stone,2.66,brick,brick,'#7e3d2e')
 art.level('land')
}
