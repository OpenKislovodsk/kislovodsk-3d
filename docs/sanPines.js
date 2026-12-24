// Подъём от Санаторной. Рисунок мощения и размещение сосен оценочные.
const {atan2,hypot,sin,cos,floor,PI}=Math
function sections(r){
 const a=r[1076][2],out=[]
 for(let j=2;j<a.length;j+=2){
  const x=a[j-2],z=a[j-1],dx=a[j]-x,dz=a[j+1]-z,len=hypot(dx,dz)
  out.push({x,z,len,angle:atan2(dz,dx),u:dx/len,v:dz/len})
 }
 return out
}
export function paintSanPines(c,r,real,fine){
 const a=r[1076][2],parts=sections(r)
 c.save();c.lineJoin='round';c.lineCap='butt';c.setLineDash([])
 c.beginPath()
 for(let j=0;j<a.length;j+=2)c.lineTo(a[j],a[j+1])
 c.lineWidth=6.84;c.strokeStyle=real?'#a2947f':'#c7b5a1';c.stroke()
 c.lineWidth=6.4;c.strokeStyle=real?'#a16d4a':'#c38c62';c.stroke()
 if(fine){
  // Cut adjacent courses on the bisector so that corners have no open seams.
  const tones=real?['#ae7954','#966245','#b17f5b','#ab724e','#aa7653','#b68060']:
   ['#d49f76','#bc8c64','#c49063','#ca9068','#d5986c','#c39371']
  for(const [i,s] of parts.entries()){
   const left=3.2*Math.tan((s.angle-(parts[i-1]||s).angle)/2)
   const right=3.2*Math.tan(((parts[i+1]||s).angle-s.angle)/2)
   c.save();c.translate(s.x,s.z);c.rotate(s.angle)
   c.beginPath();c.moveTo(left,-3.2);c.lineTo(s.len+right,-3.2)
   c.lineTo(s.len-right,3.2);c.lineTo(-left,3.2);c.closePath();c.clip()
   for(let row=0;row<20;row++){
    for(let col=-4;col*.52<s.len+2;col++){
     const n=(col+5)*37+row*103+i*97
     c.fillStyle=tones[((n*n+floor(n/7))%137)%tones.length]
     c.fillRect(col*.52+(row%2)*.26,row*.32-3.2,.501,.303)
    }
   }
   c.restore()
  }
 }
 c.restore()
}

export function sanPines(art,height,r,p,b,trees=[]){
 const parts=sections(r)
 // Use the same two triangles as the terrain, particularly on the uphill side.
 function ground(x,z){
  const u=floor(x/20)*20,v=floor(z/20)*20,m=(x-u)/20,n=(z-v)/20
  const east=height(u+20,v),south=height(u,v+20)
  return (m+n<=1?height(u,v)*(1-m-n)+east*m+south*n:
   height(u+20,v+20)*(m+n-1)+east*(1-n)+south*(1-m))+.05
 }
 const occupied=[]
 for(let j=0;j<trees.length;j+=2){
  const x=trees[j],z=trees[j+1]
  if(x>=980&&x<=1160&&z>=126&&z<=297)occupied.push([x,z,1.2])
 }
 const lanes=[r[1076],r[1071],r[1069],p[28],p[335],p[336],p[345],p[433],p[1856],p[1870],p[2122]]
 function clearLane(x,z,radius){
  for(const [w,,a] of lanes){
   for(let j=2;j<a.length;j+=2){
    const dx=a[j]-a[j-2],dz=a[j+1]-a[j-1],u=x-a[j-2],v=z-a[j-1]
    const t=Math.max(0,Math.min(1,(u*dx+v*dz)/(dx*dx+dz*dz)))
    if(hypot(u-t*dx,v-t*dz)<radius+w/2+.2)return false
   }
  }
  return true
 }
 function free(x,z,radius){
  return clearLane(x,z,radius)&&occupied.every(([u,v,d])=>hypot(x-u,z-v)>d+radius)
 }
 function site(s,t,d){
  return [s.x+s.u*t-s.v*d,s.z+s.v*t+s.u*d]
 }
 const metal='#363d38',wood='#925939'
 art.level('land',460)
 for(const [i,t,d] of [[0,43,4.23],[3,13,-4.22]]){
  const s=parts[i],[x,z]=site(s,t,d),angle=s.angle+(d>0?PI:0)
  const y=ground(x,z),f=art.place(x,y,z,angle)
  occupied.push([x,z,1.38])
  for(const k of [-.76,.76]){
   for(const side of [-.23,.23]){
    const [u,,v]=f.world(k,0,side)
    f.rod(k,ground(u,v)-y-.14,side,k,.44,side,.074,metal)
   }
   f.rod(k,.36,-.34,k,.38,.33,.083,metal)
   f.rod(k,.34,-.24,k,.98,-.4,.067,metal)
   f.rod(k,.62,-.3,k,.62,.24,.055,metal)
   f.rod(k,.62,.24,k,.4,.24,.055,metal)
  }
  for(let j=0;j<5;j++)f.box(0,.452,j*.11-.194,2.01,.061,.097,wood)
  for(let j=0;j<3;j++)f.box(0,.604+j*.146,-.238-.036*j,2.01,.118,.048,wood,0,0,0,-.24)
 }
 // Small pivot bin on a pair of steel uprights.
 const bin=art.place(1006.75,ground(1006.75,248.2),248.2,parts[5].angle)
 occupied.push([1006.75,248.2,.58])
 for(const k of [-.31,.31]){
  bin.cyl(k,.33,0,.048,1.05,metal)
  bin.cyl(k,.86,0,.073,.059,metal)
 }
 bin.part('cup',0,.54,0,.55,.66,.55,'#918052')
 bin.cyl(0,.865,0,.57,.044,metal)
 bin.cyl(0,.892,0,.46,.018,'#212822')
 // Deterministic spacing, with longer gaps at intersections.
 let seed=1076
 function random(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
 art.level('trees',920)
 for(const s of parts)for(const side of [-1,1])for(const band of [0,1]){
  for(let t=random()*5;t<s.len;t+=4.2+random()*4.1+band*1.8){
   const [x,z]=site(s,t,side*(4.24+random()*2.14+band*6))
   if(!free(x,z,1.32))continue
   occupied.push([x,z,1.55])
   const f=art.place(x,ground(x,z),z,random()*PI),h=10+random()*5
   if(random()<.19&&clearLane(x,z,5.05)){
    f.cyl(0,2.17,0,.39,5.08,'#5f4c3d')
    for(const k of [-1,0,1]){
     f.rod(0,2.7,0,k*1.55,5.97,k*.53,.18,'#594338')
     f.part('stone',k*1.62,k?6.2:8,k*.53,4.89,5,4.23,k?'#527636':'#66833c')
    }
    continue
   }
   const bark=random()<.5?'#9c5738':'#914b2e'
   f.cyl(0,h*.18-.23,0,.41,.36*h+.52,'#624534')
   f.cyl(0,h*.637,0,.295,h*.56,bark)
   for(let j=0;j<5;j++){
    const a=j*2.4,len=2.06-j*.19,u=len*cos(a),v=len*sin(a),y=h*(.63+j*.066)
    f.rod(0,y-1.14,0,u,y,v,.105,bark)
    f.part('hedge',u,y+.33,v,3.27,2.32,2.72,j%2?'#33583b':'#416340',a)
   }
   f.part('stone',0,h*.94,0,3.74,2.93,3.43,'#44663b')
  }
 }
 art.level('trees',440)
 for(const s of parts)for(const side of [-1,1]){
  for(let t=random()*3;t<s.len;t+=1+random()*2.7){
   const [x,z]=site(s,t,side*(4.15+random()*5.82))
   if(!free(x,z,.69))continue
   const f=art.place(x,ground(x,z),z,random()*PI)
   for(let j=-1;j<=1;j++)f.part('hedge',j*.32,.07,0,.71,.31+random()*.45,.64,j?'#537739':'#739348')
  }
 }
 art.level('land')
}
