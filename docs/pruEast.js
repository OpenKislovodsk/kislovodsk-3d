// Eastern Prudnaya. Dimensions of gables, balconies and planting are estimates.
export function pruEast(art,height,r,p,b,lamps=[]){
 const {atan2,sin,cos,PI,hypot}=Math
 const road=r[956][2],metal='#3f3836',glass='#3d505d',white='#eee9db'
 function frame(n,d){
  let i=0
  while(road[i+2]>n)i+=2
  const t=atan2(road[i+1]-road[i+3],road[i]-road[i+2])
  const x=n-d*sin(t),z=road[i+1]+(n-road[i])*Math.tan(t)+d*cos(t)
  return [x,z,t]
 }
 function place(n,d){
  const [x,z,t]=frame(n,d)
  return art.place(x,height(x,z),z,t)
 }
 function arch(f,x,y,w,h){
  f.box(x,y+h/2,.19,w,h,.12,glass)
  for(let j=-6;j<=6;j++){
   const u=x+j*w/13,v=y+h+w*.38*Math.sqrt(1-(j/6.5)**2)
   f.box(u,(v+y+h)/2,.19,w/13+.005,v-y-h,.12,glass)
   f.box(u,v,.23,w/13+.035,.13,.14,metal)
   if(j%2===0)f.box(u,(v+y)/2,.3,.041,v-y,.055,metal)
  }
  for(const v of [y+.1,y+h*.48,y+h])f.box(x,v,.31,w,.044,.065,metal)
  f.box(x,y-.08,.21,w+.3,.16,.29,white)
 }
 art.level('land',390)
 for(const [id,i,j,col] of [[8784,6,4,'#decca0'],[8754,2,0,'#a9a69d'],[8781,6,4,white],[8748,6,4,'#ac5a3f']]){
  const a=b[id][5],dx=a[j]-a[i],dz=a[j+1]-a[i+1],w=hypot(dx,dz)
  let base=0
  for(let k=0;k<a.length-2;k+=2)base+=height(a[k],a[k+1])/(a.length/2-1)
  const f=art.place((a[i]+a[j])/2,base,(a[i+1]+a[j+1])/2,atan2(dz,dx))
  const block=id===8754,brick=id===8748
  f.box(0,2.48,0,w,8.6,.29,col)
  f.box(0,brick?.67:-.43,.09,w,brick?4.98:2.64,.22,brick?'#93928d':'#908679')
  f.box(0,6.77,.1,w+.34,.16,.57,metal)
  if(id===8784||block){
   for(let k=0;k<21;k++)f.box(0,6.84+k*.16,0,w*(21-k)/21,.175,.34,col)
   for(const s of [-1,1])f.rod(0,10.25,.22,s*(w/2+.38),6.61,.22,.26,metal)
   arch(f,0,7.18,2.51,.98)
   if(block){
    for(let k=0;k<9;k++)f.box(0,3.36+.38*k,.16,w,.028,.041,'#86847e')
    f.box(0,1.34,.21,5.31,3.78,.17,metal)
    for(let j=-10;j<=10;j++)f.box(j*.24,1.35,.32,.046,3.74,.08,'#604b3e')
    arch(f,0,3.65,3.55,1.46)
    f.box(0,3.53,.71,4.47,.23,1.54,'#867c70')
    for(let k=-9;k<=9;k++)f.box(k*.23,4.11,1.44,.061,.98,.056,metal)
    f.box(0,4.65,1.44,4.42,.08,.081,metal)
    continue
   }
   for(const x of [-4.3,-1.45,1.45,4.3]){
    arch(f,x,3.46,2.01,1.95)
    arch(f,x,1.23,1.36,1.02)
   }
  }else{
   for(let j=-1;j<=1;j++)for(const y of [1.79,4.92]){
    const x=w*j*.31
    f.box(x,y,.19,1.52,1.78,.16,white)
    f.box(x,y,.3,1.32,1.59,.08,glass)
    f.box(x,y,.37,.07,1.63,.06,white)
    if(brick&&y<3){
     for(let k=-3;k<=3;k++)f.box(x+k*.2,y,.47,.032,1.67,.052,metal)
     f.box(x,y,.5,1.48,.04,.045,metal)
    }
   }
  }
 }
 for(const [start,end,d,c] of [[485,511,7.86,'#9e8d73'],[516,543,7.36,'#a28f7b'],[486,504,-8.45,'#796553'],[595,609,-6.88,'#8d856d']]){
  for(let n=start;n<end;n+=1.95){
   const f=place(n,d),w=n>515?2.7:2.4
   f.box(0,.64,0,w,2.54,.26,c)
   f.box(-w*.45,.72,0,.21,2.73,.38,'#675c4f')
   f.box(0,1.93,0,w,.092,.39,'#665449')
  }
 }
 for(const [d,ns] of [[5.41,[487,495,501,509,518,526,533,540]],[-8.8,[508,529,543,554,561,578,584]],[-5.27,[592,598,604,609,625,629,633,637,641]],[9.5,[579,603,627,643]]]){
  for(const n of ns){
   const [x,z]=frame(n,d)
   if(lamps.some(([u,v])=>hypot(x-u,z-v)<1.3))continue
   const f=place(n,d),pop=d===5.41,h=(pop?10:7.4)+1.3*sin(n)
   f.cyl(0,2,0,.34,5.48,'#514634')
   for(const j of [-1,0,1]){
    const s=j*(pop?.53:1.36)
    f.rod(0,2.4,0,s,h*.74,cos(n+j),.139,'#5e503b')
    f.part('stone',s,h-j*j*1.21,cos(n+j),pop?3.14:5.32,pop?10:6.54,pop?3.18:5.67,j?'#496b36':'#618043',n+j)
   }
   if(n>=590&&d<0)f.part('hedge',0,1,0,5.77,3.34,2.33,'#547334',n)
  }
 }
 for(let n=504;n<512;n+=1.45)place(n,-6.8).part('hedge',0,.91,0,2.78,2.86,2.31,'#526e37',n)
 art.level('land')
}
