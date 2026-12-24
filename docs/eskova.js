// Lower Eskova, metres. Roofs and courtyard walls are approximations.
const {PI,cos,sin,atan2,hypot}=Math
const ivory='#f5ece0',glass='#435c68',brick='#ad754e',zinc='#8d8880',red='#783e36'
function house(p,w,d,colour,hotel=false){
 p.box(0,2,0,w,9,d,colour)
 p.box(0,-.8,0,w+.23,2.45,d+.23,'#93816f')
 p.box(0,3.46,0,w+.15,.17,d+.15,ivory)
 p.box(0,6.44,0,w+.47,.19,d+.47,ivory)
 for(let i=0;i<4;i++){
  const n=i%2?d:w,face=p.frame(0,0,0,i*PI/2).frame(0,0,(i%2?w:d)/2)
  const count=Math.floor(n/2.6)
  for(let k=0;k<count;k++){
   const x=n*((k+.5)/count-.5)
   for(let j=0;j<2;j++){
    const y=1.95+j*3
    face.box(x,y,.03,1.68,2.01,.21,ivory)
    face.box(x,y,.15,1.46,1.8,.09,glass,0,0,1)
    face.box(x,y,.2,.074,1.8,.086,ivory)
    face.box(x,y+.47,.2,1.46,.07,.086,ivory)
    face.box(x,y-1,.14,1.87,.12,.36,ivory)
   }
  }
  for(const side of [-1,1])face.box(side*(n/2-.13),3.45,.04,.25,6,.14,ivory)
  if(!hotel&&i<2){
   face.box(0,3.51,.62,n*.78,.16,1.29,ivory)
   for(let j=-10;j<=10;j++)face.cyl(j*n*.038,4.05,1.22,.048,1.06,ivory)
   face.box(0,4.53,1.22,n*.78,.087,.091,red)
   for(const side of [-1,1])face.box(side*n*.38,4.53,.61,.089,.087,1.24,red)
  }
 }
 if(!hotel){
  p.part('pyr',0,7.6,0,1.48*(w+.52),2.22,1.48*(d+.52),'#8c7973',PI/4)
  return
 }
 // Two pitched planes over the attic and a recessed balcony at either gable.
 for(const s of [-1,1]){
  const a=atan2(3,w/2+.58),span=hypot(3,w/2+.58)
  p.box(s*(w/4+.29),7.99,0,span,.22,d+1.2,'#725047',0,-s*a)
  for(let j=-7;j<=7;j++)p.box(s*(w/4+.29),8.094,j*(d+.9)/14,span,.08,.075,'#895f50',0,-s*a)
  const f=p.frame(0,0,s*(d/2-.62),s<0?PI:0)
  for(let j=0;j<10;j++)f.box(0,6.62+.3*j,-.84,w*(1-(j+.5)/10),.31,1.76,colour)
  f.box(0,7.54,.1,3.6,1.85,.11,glass)
  for(let j=-10;j<=10;j++)f.cyl(.23*j,7,.57,.04,1.03,'#4c3631')
  f.box(0,7.51,.57,4.7,.083,.085,'#4c3631')
 }
}
function gate(p){
 p.box(0,1,0,2.58,3.65,.46,'#e3be8f')
 p.box(0,1,.25,1.25,2.39,.11,'#534035')
 p.part('cyl',0,2.17,.27,1.26,.13,1.26,'#534035',0,0,0,PI/2)
 for(const s of [-1,1])for(let i=0;i<7;i++)
  p.box(s*.75,.19+i*.31,.29,.32,.298,.3,i%2?'#836853':'#967963')
 for(let i=0;i<11;i++){
  const a=(i+.5)*PI/11
  p.box(.75*cos(a),2.15+.75*sin(a),.29,.32,.2,.32,i%2?'#836853':'#967963',0,a)
 }
 p.box(0,3.12,0,2.73,.12,.71,red)
}
export function eskova(art,height,roads){
 const a=roads[400][2],at=(x,z,r=0)=>art.place(x,height(x,z),z,r)
 function edge(x,w){
  for(let j=2;j<a.length;j+=2)if(a[j]<=x){
   const slope=(a[j+1]-a[j-1])/(a[j]-a[j-2])
   return [x,a[j-1]+(x-a[j-2])*slope+w,Math.atan(slope)]
  }
 }
 art.level('public',960)
 art.identify('Еськова, 10')
 house(at(-474.2,-288.86,PI-.06),8.3,8.8,'#e6aaa0')
 art.identify('Еськова, 12')
 house(at(-483.7,-284,PI+.07),8.43,9.64,'#f4ca9c')
 art.identify('Е17')
 house(at(-474,-317,-.17),12.2,14.3,'#eadacf',true)
 const port=at(-470,-307.45,-.13)
 port.box(0,1.1,0,7.8,4.52,4,ivory)
 for(const s of [-1,1]){
  port.box(0,4,s*1.17,8.27,.18,2.83,'#755548',0,0,0,s*.59)
  port.box(s*1.87,1.38,2.01,3.21,2.87,.13,'#78534a')
  for(let i=0;i<10;i++)port.box(s*1.87,i*.26+.18,2.1,3.21,.047,.05,'#593d34')
 }
 port.sign(0,3.12,2.11,2,.56,'Е17',ivory,'#593d34')
 art.identify('Еськова, 10А')
 const shed=at(-521.98,-297.84,.145)
 shed.box(0,.76,0,8.7,5.79,3.08,'#e1ddd4')
 shed.box(0,3.71,0,9,.22,3.42,zinc,0,-.14)
 const entry=shed.frame(4.36,0,0,-PI/2)
 entry.box(0,.81,0,2.96,4.23,.2,'#302e2e')
 entry.box(0,1.05,.14,.08,3.92,.1,zinc)
 entry.sign(0,3.24,.15,1.6,.42,'Еськова 10А',ivory,'#2c5275')
 art.identify(null)
 art.level('land',550)
 gate(at(-478.5,-295.16,PI-.05))
 for(let x=-526;x<=-458;x+=2){
  const north=at(...edge(x,-4.85))
  if(x< -481||x> -465){
   const metal=x> -505
   north.box(0,.77,0,2.14,3,.2,metal?red:'#b7a68c')
   if(metal)for(let j=-4;j<=4;j++)north.box(.22*j,.77,.11,.045,3,.068,'#693c32')
   if(x%6===0)north.box(0,.82,0,.45,3.23,.44,'#c6b298')
   north.box(0,2.29,0,2.15,.074,.32,metal?'#59312a':zinc)
  }
  // Оставляем открытыми оба въезда во двор.
  if(x<=-512||x>=-462||(x>=-492&&x<=-486))continue
  const p=at(...edge(x,4.46))
  if(x< -480||x> -477){
   p.box(0,.59,0,2.16,2.96,.29,x< -490?'#aa8a74':'#d89055')
   p.box(0,2.11,0,2.15,.13,.47,x< -490?zinc:red)
  }
  if(x>=-484){
   p.box(0,.09,-1.54,2.07,.23,.16,x%4?ivory:'#b1392e')
   if(x===-478||x===-480||x===-484)continue
   p.cyl(0,.58,-1.54,.061,1.07,'#deae45')
   const [u,v]=edge(x-2,2.92)
   for(const y of [.55,1.09])p.rod(0,y,-1.54,-2,y+height(u,v)-height(...edge(x,4.46)),-1.54,.055,'#deae45')
  }
 }
 art.level('lamps',580)
 let prev
 for(const x of [-462,-482,-504,-525]){
  const [u,v]=edge(x,3.53),y=height(u,v),p=art.place(u,y,v)
  p.cyl(0,3.76,0,.16,7.74,'#69675e')
  p.box(0,7.39,0,.15,.16,1.4,'#433c35')
  if(prev)for(const z of [-.5,0,.5]){
   const [dx,dy,dz]=[prev[0]-u,prev[1]-y,prev[2]-v]
   const sag=t=>7.46+t*dy-2.48*t*(1-t)
   for(let j=0;j<4;j++){
    const t=j/4,e=t+.25
    p.rod(t*dx,sag(t),z+dz*t,e*dx,sag(e),z+dz*e,.033,'#312f2e')
   }
  }
  prev=[u,y,v]
 }
 art.level('trees',760)
 for(const x of [-458,-463,-486,-491,-502,-510,-517,-524]){
  const p=at(...edge(x,-7.87))
  p.cyl(0,2.83,0,.31,5.91,'#76583e')
  if(x===-486||x===-502){
   for(let j=0;j<5;j++)p.part('spire',0,3.14+1.58*j,0,5-.64*j,4.3,5-.64*j,j%2?'#355642':'#2e4d40')
  }else for(let j=0;j<6;j++){
   const u=1.54*cos(2.1*j),w=1.6*sin(2.1*j)
   p.rod(0,2.52,0,u,4+j*.52,w,.13,'#76583e')
   p.part('hedge',u,4+j*.52,w,4.2,4.3,4.2,j%2?'#61823a':'#4a6c31')
   if(x===-491)for(let k=0;k<6;k++)p.part('orb',u+1.59*cos(k),3.35+j*.52,w+1.58*sin(k),.17,.19,.17,'#ac4233')
  }
 }
 art.level('land',800)
}
