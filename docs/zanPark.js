// Проезд Цандера. Памятник привязан к точке сквера, рисунок рельефа условный.
export function zanPark(art,height,r,p,b){
 const {sin,cos,PI,hypot,atan2}=Math,a=r[2001][2]
 function at(x,z,t=0){return art.place(x,height(x,z),z,t)}
 // Eastward tangent, positive offsets into the park.
 function site(x,d,turn=0){
  let i=2
  while(i<a.length-2&&a[i]>x)i+=2
  const k=(a[i+1]-a[i-1])/(a[i]-a[i-2]),z=a[i+1]+k*(x-a[i]),t=Math.atan(k)
  return at(x-sin(t)*d,z+cos(t)*d,t+turn)
 }
 art.level('land',490)
 const iron='#484c46',wood='#956444',cream='#e0d5c1'
 // The generic footprint 2887 is the memorial site.
 const q=b[2887][5],theta=atan2(q[3]-q[1],q[2]-q[0])
 const o=at(-1124,-1541,theta)
 o.box(0,-.34,0,8.2,1.12,5.27,'#a18a7f')
 o.box(0,.31,0,7.21,.22,4.27,'#bd9789')
 o.box(0,.53,0,5.96,.23,3.12,'#a0766b')
 for(let k=-2;k<=2;k++){
  const h=3.92-.1*Math.abs(k)
  o.box(k*.98,.61+h/2,0,.977,h,1.44,k%2?'#b47a6c':'#bb8373')
  o.box(k*.98,.61+h,0,.981,.15,1.5,'#d09481')
 }
 o.part('orb',.08,3.06,-.78,1.84,1.91,.24,'#9d5e52')
 o.part('stone',0,3.21,-.96,.89,1.07,.42,'#c6937c')
 o.part('stone',0,2.58,-.98,1.55,.67,.41,'#bd8c76')
 o.frame(0,0,0,PI).sign(0,1.37,.749,3.83,.45,'НИКТО НЕ ЗАБЫТ','#53362e','#c6937c')
 // The surveyed stair axes have only a small rise in the elevation grid.
 for(const i of [1692,1693,1694]){
  const [x,z,u,v]=p[i][2],d=hypot(u-x,v-z),t=atan2(v-z,u-x)
  const f=at(x,z,t)
  // Shallow treads follow the existing footway and keep the walking plane clear.
  for(let j=0;j<7;j++){
   const [u0,,v0]=f.world(1.4+(j+.5)*(d-2.8)/7,0,0)
   const step=at(u0,v0,t)
   step.box(0,-.071,0,(d-2.8)/7,.211,2.45,'#c1ae99')
   step.box(-.45*(d-2.8)/7,.044,0,.085,.026,2.41,'#e6d9bf')
  }
  for(const side of [-1,1]){
   for(let j=0;j<7;j++){
    const [xx,,zz]=f.world(1.4+(j+.5)*(d-2.8)/7,0,side*1.38)
    const step=at(xx,zz,t)
    step.box(0,.075,0,(d-2.8)/7+.005,.39,.32,'#a79785')
    step.box(0,.29,0,(d-2.8)/7+.01,.084,.38,cream)
    if(j%3===0)step.cyl(0,.64,0,.052,.69,iron)
   }
   f.rod(1.9,.98,side*1.38,d-1.9,height(u,v)-height(x,z)+.94,side*1.38,.069,iron)
  }
 }
 const sign=site(-1115,-4.76,PI/2)
 sign.cyl(0,1.46,0,.072,3.47,'#787970')
 sign.box(0,2.87,0,.79,.79,.065,'#faf6ea',0,PI/4)
 sign.box(0,2.87,.043,.6,.6,.028,'#e6b340',0,PI/4)
 sign.box(0,1.96,0,.64,.61,.08,'#edece4')
 for(const [x,y,u,v] of [[0,1.68,0,1.91],[0,1.91,-.23,2.03],[-.23,2.03,-.23,2.23]])sign.rod(x,y,.056,u,v,.056,.064,iron)
 const pipe=site(-815,-6.49)
 pipe.cyl(0,1.74,0,.115,3.96,'#ddad32')
 pipe.rod(0,3.69,0,0,3.69,-2.72,.135,'#ddad32')
 for(const n of [-818,-821,-824]){
  const bar=site(n,-4.13)
  for(const x of [-.95,.95])bar.cyl(x,.31,0,.082,.91,'#bc3726')
  for(let j=-3;j<=3;j++)bar.box(j*.277,.73,0,.28,.085,.086,j%2?'#b73528':cream)
 }
 // Reject overhangs on cross paths, building corners and narrow verges.
 const edges=[],homes=[],taken=[[-1124,-1541,5.6]]
 function add(line,w){
  for(let j=2;j<line.length;j+=2){
   const x=line[j-2],z=line[j-1],u=line[j],v=line[j+1]
   if(Math.max(x,u)<-1140||Math.min(x,u)>-795||Math.max(z,v)<-1660||Math.min(z,v)>-1400)continue
   edges.push([x,z,u-x,v-z,w])
  }
 }
 for(const [w,,line] of [...r,...p])add(line,w/2)
 for(const h of b){
  const q=h[5]
  if(q[0]<-1260||q[0]>-690||q[1]<-1760||q[1]>-1300)continue
  homes.push(q);add(q,1.24)
 }
 function clear(f,gap){
  const [x,,z]=f.world(0,0,0)
  for(const [u,v,dx,dz,w] of edges){
   const t=Math.max(0,Math.min(1,((x-u)*dx+(z-v)*dz)/(dx*dx+dz*dz||1)))
   if(hypot(x-u-t*dx,z-v-t*dz)<w+gap)return false
  }
  for(const [u,v,w] of taken)if(hypot(x-u,z-v)<w+gap)return false
  for(const q of homes){
   let inside=false
   for(let j=2;j<q.length;j+=2)if((q[j-1]>z)!=(q[j+1]>z)&&x<q[j]+(q[j-2]-q[j])*(z-q[j+1])/(q[j-1]-q[j+1]))inside=!inside
   if(inside)return false
  }
  taken.push([x,z,gap])
  return true
 }
 for(let n=-883;n>=-994;n-=14){
  const f=site(n,17)
  if(!clear(f,1.2))continue
  for(const side of [-1,1]){
   f.box(side*.76,.16,0,.09,.63,.49,iron)
   f.box(side*.76,.64,.23,.063,.84,.07,iron)
  }
  for(let j=-1;j<=1;j++){
   f.box(0,.5,.16*j,2.08,.066,.132,wood)
   f.box(0,.82+.14*j,.215,2.08,.112,.057,wood)
  }
 }
 art.level('trees',600)
 for(let n=-839;n>=-1110;n-=4){
  const conifer=n<=-947
  for(const d of [-10.55,-9.33,-12.55,-7.2]){
   const f=site(n,d)
   if(!clear(f,.84))continue
   const h=7.6+sin(n)*1.4
   f.cyl(0,1.41,0,.32,3.42,'#695949')
   if(conifer){
    f.part('stone',0,h*.54,0,2.56,h,2.53,n%3?'#355638':'#406139',n)
    f.part('spire',0,h*.88,0,1.82,h*.49,1.82,'#406039',n)
   }else{
    f.part('stone',0,4.66,0,5.81,5.14,5.48,'#406036',n)
    f.part('stone',1.12,6.64,.48,4.71,4.33,4.05,'#5a743b',n)
   }
   break
  }
 }
 for(let n=-845;n>=-1119;n-=6){
  for(const d of [9.6,20.3,29.5]){
   if(n<-1075&&d>10||n<-980&&d===20.3)continue
   const f=site(n+sin(n+d),d+.83*cos(n*d))
   if(!clear(f,1.32))continue
   const h=8+1.83*sin(n*d)
   if(n<-979){
    f.cyl(0,1.33,0,.39,3.64,'#6f5240')
    for(let j=0;j<6;j++){
     const w=(.64-j*.075)*h
     f.part('spire',0,2.65+j*h*.14,0,w,h*.4,w,j%2?'#497071':'#365855',n)
    }
   }else{
    f.cyl(0,h*.31,0,.31,h*.7,'#dbd9c7')
    for(let j=0;j<7;j++)f.box(.03,.52+.48*j,0,.32,.062,.32,'#5e574d',n+j)
    for(let j=0;j<3;j++){
     const u=1.24*cos(n+j*2.1),v=1.37*sin(n+j*2.1)
     f.rod(0,h*.36,0,u,h*.62,v,.14,cream)
     f.part('stone',u,h*.77+j*.4,v,3.48,4.81,3.38,j%2?'#71954a':'#5d803e',n+j)
    }
   }
  }
 }
 for(let n=-1108;n>=-1123;n-=1.72){
  for(const d of [11.2,12.7,13.9]){
   const f=site(n,d)
   if(!clear(f,.76))continue
   f.part('stone',0,.42,0,2.58,1.38,1.37,'#476436')
   break
  }
 }
}
