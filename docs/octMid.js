// 40 лет Октября, от Павших Героев за проезд Цандера.
// Деревья и малые формы размещены приблизительно.
export function octMid(art,height,r,p,b){
 const {sin,cos,atan2,hypot,PI}=Math
 const trim='#eee9df',iron='#434745',glass='#415962',green='#258446'
 function at(z,d){
  const a=r[z<-1638?1988:31][2]
  let i=2
  while(a[i+1]<z)i+=2
  const dx=a[i]-a[i-2],dz=a[i+1]-a[i-1],t=atan2(dz,dx)
  const x=a[i]+(z-a[i+1])*dx/dz-d*sin(t),v=z+d*cos(t)
  return art.place(x,height(x,v),v,t+(d>0?PI:0))
 }
 // Street-facing edge of house 27.
 art.level('land',410)
 const g=b[15594][5],dx=g[2]-g[4],dz=g[3]-g[5]
 let y=0
 for(let i=0;i<g.length-2;i+=2)y+=height(g[i],g[i+1])
 const f=art.place(g[4]+dx/2,y/(g.length/2-1),g[5]+dz/2,atan2(dz,dx))
 f.box(2,1,.6,33.8,5,1.36,'#a7957d')
 f.box(2,3.47,1.3,34,.16,1.1,'#bdb8ac')
 for(const [u,w,col,title,ink] of [[-12.2,5.2,iron,'МАГНИТ','#ff625e'],[-6.75,5,iron,'WB','#fb96ec'],[7.25,22.8,green,'Пятёрочка',trim]]){
  f.box(u,2.95,1.49,w,.92,.34,col)
  f.sign(u,2.96,1.68,Math.min(6,w*.68),.84,title,ink,col,true)
  const n=Math.round(w/2),l=w/n
  for(let j=0;j<n;j++){
   const x=u+(j+.5)*l-w/2,door=j===Math.floor(n/2),c=col===green?trim:iron
   f.box(x,1.32,1.34,l-.05,2.39,.18,c)
   f.box(x,1.35,1.445,l-.2,2.14,.067,door?'#2e4144':glass)
   f.box(x,1.36,1.49,.063,2.14,.05,c)
   f.box(x,2.01,1.49,l-.1,.06,.05,c)
   if(door){
    for(const s of [-1,1])f.box(x+s*.15,1.28,1.54,.045,.41,.08,trim)
    f.box(x,2.49,1.97,l+.3,.11,1.36,col)
   }
  }
 }
 f.box(2,-.67,2.38,33.8,1.86,1.85,'#aea79c')
 for(let i=0;i<5;i++)f.box(2,-.31-i*.07,3.45+i*.3,33.8,.92-i*.14,.31,'#c1bdb5')
 f.box(3,-.173,5.53,9.04,.16,1.32,'#b7b3a9',0,.078)
 f.box(8.28,-.21,4.7,1.6,.94,3.1,'#b7b3a9')
 for(const w of [4.92,6.14]){
  f.rod(-1.5,.47,w,7.5,1.17,w,.055,iron)
  for(let j=0;j<=6;j++)f.cyl(-1.5+j*1.5,.04+j*.117,w,.046,.85,iron)
 }
 for(let x=-14;x<19;x+=2.4){
  if(x>-2.4&&x<10)continue
  const [a,,z]=f.world(x,0,5.42)
  art.place(a,height(a,z),z).part('orb',0,.065,0,.55,.5,.55,'#ffc129')
 }
 const kiosk=at(-1770,-11.6)
 kiosk.box(0,1,0,4.6,3.19,2.86,'#ded7bf')
 kiosk.box(0,2.63,0,5,.27,3.3,'#5b6867')
 kiosk.box(0,1.47,1.45,4.14,1.51,.09,glass)
 for(let j=-2;j<=2;j++)kiosk.box(j,1.47,1.52,.06,1.53,.07,trim)
 kiosk.box(0,.79,1.62,4.29,.1,.43,iron)
 kiosk.box(0,2.36,1.74,4.56,.12,.85,green,0,0,0,.19)

 // Keep trunks outside mapped paths, driveways and building footprints.
 const edges=[]
 function add(a,w){
  for(let i=2;i<a.length;i+=2){
   const x=a[i-2],z=a[i-1],u=a[i],v=a[i+1]
   if(Math.max(z,v)<-1830||Math.min(z,v)>-1360||Math.max(x,u)<-1430||Math.min(x,u)>-1100)continue
   edges.push([x,z,u-x,v-z,w])
  }
 }
 for(const [w,,a] of [...r,...p])add(a,w/2)
 const houses=b.map(h=>h[5]).filter(a=>a[0]>-1510&&a[0]<-1050&&a[1]>-1900&&a[1]<-1280)
 for(const a of houses)add(a,1.3)
 function clear(o,radius){
  const [x,,z]=o.world(0,0,0)
  for(const [u,v,a,c,w] of edges){
   const t=Math.max(0,Math.min(1,((x-u)*a+(z-v)*c)/(a*a+c*c||1)))
   if(hypot(x-u-t*a,z-v-t*c)<w+radius)return false
  }
  for(const a of houses){
   let inside=false
   for(let i=2;i<a.length;i+=2){
    if((a[i-1]>z)!==(a[i+1]>z)&&x<a[i]+(a[i-2]-a[i])*(z-a[i+1])/(a[i-1]-a[i+1]))inside=!inside
   }
   if(inside)return false
  }
  return true
 }
 art.level('trees',540)
 const leaf=['#486835','#66823d','#59783d','#375936']
 for(const side of [-1,1])for(let z=-1394;z>-1799;z-=2){
  if(side>0&&((z<=-1488&&z>=-1576)||(z<=-1581&&z>=-1624)||(z<=-1418&&z>=-1462)))continue
  if(side<0&&Math.abs(z+1770)<6)continue
  const walk=side>0&&((z<=-1418&&z>=-1462)||(z<=-1582&&z>=-1618))
  const tree=(z+1394)%8===0,oak=at(z,side*((tree?10:walk?8:6)+.78*cos(z)))
  if(!clear(oak,tree?1:1.15))continue
  if(!tree){
   oak.part('stone',0,.49,0,2.44,1.56+.3*cos(z),1.65,leaf[(-z/2)%4],z)
   continue
  }
  const h=6.8+1.36*sin(z)
  oak.cyl(0,h*.35,0,.39,h*.8,'#655443')
  if(Math.abs(z+1590)<13){
   for(let j=0;j<5;j++)oak.part('spire',0,2.7+j*1.17,0,4.9-j*.72,4,4.9-j*.72,j%2?'#305446':'#3d6453')
  }else for(let j=0;j<4;j++){
   const t=z+1.57*j,u=1.46*sin(t),v=1.46*cos(t)
   oak.rod(0,h*.41,0,u,h-.64,v,.15,'#6d5e49')
   oak.part('stone',u,h+.86*sin(t),v,4.72,5.54,4.41,leaf[j],t)
  }
 }
}
