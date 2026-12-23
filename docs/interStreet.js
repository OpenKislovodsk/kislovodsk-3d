// Offsets are measured from each surveyed centreline. Positive is right.
const {hypot,atan2,sin,cos,PI}=Math
function along(a,s,d=0){
 for(let i=0;i+3<a.length;i+=2){
  const dx=a[i+2]-a[i],dz=a[i+3]-a[i+1],L=hypot(dx,dz)
  if(!L)continue
  if(s<=L||i+4===a.length)return [a[i]+(s*dx-d*dz)/L,a[i+1]+(s*dz+d*dx)/L,atan2(dz,dx)]
  s-=L
 }
}
export function interBays(r){
 const out=[]
 for(const [side,...stations] of [[-1,23,31,122,129,136,143,150],[1,61,82,89,96]]){
  for(const n of stations){
   const [x,z,t]=along(r[424][2],n,side*4.17)
   out.push([x,z,side*PI/2-t,0,'hillside'])
  }
 }
 return out
}
export function paintInter(c,r,real,fine){
 c.save()
 c.lineCap='butt';c.lineJoin='round'
 function strip(a,start,end,offset,width,color,dash=[]){
  c.beginPath();c.lineWidth=width;c.strokeStyle=color;c.setLineDash(dash)
  for(let s=start;s<end;s+=1.7){
   const [x,z]=along(a,s,offset)
   c.lineTo(x,z)
  }
  const [x,z]=along(a,end,offset)
  c.lineTo(x,z);c.stroke()
 }
 const asphalt=real?'#797771':'#a59f93',earth=real?'#a59883':'#caba9f'
 const el=r[614][2]
 let end=0
 for(let i=2;i<el.length;i+=2)end+=hypot(el[i]-el[i-2],el[i+1]-el[i-1])
 // Stone shoulders give way to a narrow, rutted gravel track downhill.
 strip(el,6,end-5,0,7.66,real?'#817960':'#b5aa8f')
 strip(el,6,291,0,5.48,'#91897d')
 strip(el,291,340,0,4.63,'#887d6c')
 strip(el,340,end-5,0,3.91,earth)
 for(const d of [-.85,.85])strip(el,340,end-5,d,.64,'#e6d7b958')
 if(fine){
  for(let j=-12;j<=12;j++){
   const d=j*.195
   strip(el,6,337,d,.11,j%2?'#483b2b54':'#e7dfc064',[.13,.32+.17*cos(j*4)])
   if(Math.abs(j)<10)strip(el,340,end-5,d,.15,j%2?'#79573668':'#f5e4c470',[.18,.4+.21*sin(j)])
  }
 }
 strip(r[424][2],5,181,0,7.6,earth)
 strip(r[424][2],5,181,0,5.73,asphalt)
 strip(r[2697][2],0,111,0,4.53,asphalt)
 for(const [x,z,t] of interBays(r)){
  const u=3.53*sin(t),v=3.53*cos(t)
  strip([x-u,z-v,x+u,z+v],0,7.06,0,2.83,'#978d7e')
 }
 if(fine)for(const s of [39,87,106,153]){
  const [x,z]=along(r[424][2],s,1.16*sin(s))
  for(const [rad,col] of [[.42,'#aaa193'],[.33,'#494743'],[.27,'#666159']]){
   c.beginPath();c.fillStyle=col;c.arc(x,z,rad,0,PI*2);c.fill()
  }
 }
 c.restore()
}
export function interStreet(art,height,r,p,b,lamps=[]){
 const bays=interBays(r)
 art.level('land',480)
 function plant(id,s,d,size,tree){
  const [x,z,t]=along(r[id][2],s,d)
  if(bays.some(([u,v])=>hypot(u-x,v-z)<3.38)||lamps.some(([u,v])=>hypot(u-x,v-z)<1.35))return
  const f=art.place(x,height(x,z),z,t,size)
  if(tree){
   f.cyl(0,2,0,.36,5.4,'#5b4c38')
   for(let i=0;i<4;i++){
    const a=i*2.3+s,u=1.58*sin(a),v=1.58*cos(a)
    f.rod(0,2.12,0,u,5.17,v,.16,'#594431')
    f.part('stone',u,5.48+.47*i,v,4.68,5.32,4.55,i%2?'#44652e':'#5d7e39',a)
   }
  }else{
   f.part('hedge',0,.49,0,2.16,1.72,1.52,'#46672b',s)
   f.part('hedge',.32,.92,.18,1.39,1.26,1.21,'#678139',s)
  }
 }
 for(const [id,d,start,end] of [
  [614,4.2,9,54],[614,-4.4,91,131],[614,-4.6,154,182],[614,4.4,302,337],
  [614,3.18,350,395],[614,-3.26,348,419],[614,-3.73,433,469],
  [424,-4,43,96],[2697,-3.43,59,111],[2697,4,72,106]
 ]){
  for(let s=start;s<end;s+=1.47)plant(id,s,d,.84+.18*sin(s),false)
 }
 for(const [id,d,start,end] of [
  [424,-5.55,47,179],[424,5.62,18,56],[424,4.6,165,180],
  [2697,6,49,110],[2697,-5.2,73,102],
  [614,5.22,11,52],[614,-5.27,89,132],[614,4.55,347,396],[614,-4.33,349,420]
 ]){
  for(let s=start;s<end;s+=8.61)plant(id,s,d,1.04+.18*cos(s),true)
 }
 art.level('land')
}
