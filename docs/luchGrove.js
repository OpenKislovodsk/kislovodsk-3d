// Северный проезд санатория им. Горького. Ритм ограды и окон приблизительный.
export function luchGrove(art,height,r,p,b){
 const {sin,cos,atan2,hypot,ceil}=Math
 const lane=r[1087][2].slice(0,16),axis=[]
 for(let i=lane.length-2;i>=0;i-=2)axis.push(lane[i],lane[i+1])
 const drive=r[921][2]
 function point(a,x,d){
  let i=0
  while(i+4<a.length&&a[i+2]<x)i+=2
  const t=atan2(a[i+3]-a[i+1],a[i+2]-a[i])
  return [x-d*sin(t),a[i+1]+(x-a[i])*sin(t)/cos(t)+d*cos(t),t]
 }
 const iron='#794e3c',dark='#573c33',concrete='#96958b'
 art.level('land',435)
 function rail(x,z,X,Z,gate){
  const len=hypot(X-x,Z-z),n=ceil(len/3.08),w=len/n,a=atan2(Z-z,X-x)
  const h=i=>height(x+(X-x)*i/n,z+(Z-z)*i/n)
  for(let j=0;j<n;j++){
   const t=(j+.5)/n,y=h(j),Y=h(j+1),s=atan2(Y-y,w),l=hypot(w,Y-y)
   const f=art.place(x+(X-x)*t,(y+Y)/2,z+(Z-z)*t,a)
   const base=gate ? .12:1.12
   if(!gate){
    f.box(0,.37,0,l+.04,1.42,.36,concrete,0,s)
    f.box(0,1.075,0,l+.06,.11,.45,'#bcb7ac',0,s)
    f.box(-w/2,.48,0,.23,1.29,.45,'#8c887f')
    for(let k=0;k<3;k++)f.box(0,.23+k*.26,-.184,l,.029,.015,'#777770',0,s)
   }
   f.box(-w/2,base+.75+(y-Y)/2,0,.105,1.93,.105,dark)
   for(const v of [.19,1.36,1.56])f.box(0,base+v,0,l+.06,.044,.054,iron,0,s)
   for(let k=0;k<11;k++){
    const m=(k+.5)/11-.5
    f.box(w*m,base+.81+(Y-y)*m,0,.035,1.67,.035,iron)
   }
  }
 }
 const posts=[[174,2.33],[185.37,2.38],[258.4,2.36],[260,2.34],[271,2.34],[287,2.34],[322,2.34]].map(([x,d])=>point(axis,x,d))
 for(let j=1;j<posts.length;j++){
  const [x,z]=posts[j-1],[X,Z]=posts[j]
  if(j===4){
   for(const [u,v] of [[x,z],[X,Z]]){
    const f=art.place(u,height(u,v),v)
    f.box(0,1.1,0,.31,2.95,.31,dark)
    f.box(0,2.58,0,.38,.11,.38,iron)
    rail(u,v,u,v+3.42,true)
   }
  }else rail(x,z,X,Z,false)
 }
 art.level('trees',515)
 function grove(a,start,end,d){
  for(let x=start;x<end;x+=1.68){
   const [u,v,t]=point(a,x,d)
   const f=art.place(u,height(u,v),v,t)
   f.part('hedge',0,.77,0,2.93,1.75+.67*sin(u),2.09,cos(v)>0?'#3c6233':'#537337',.11*sin(x))
  }
  for(let x=start+1;x<end;x+=5.63){
   if(a===drive&&x>132)break
   const [u,v,t]=point(a,x,d*2.14+.53*sin(x))
   const f=art.place(u,height(u,v),v,t)
   const h=10.9+sin(v)*1.61
   f.cyl(0,h*.32,0,.46,h*.76,'#655446')
   for(let i=0;i<3;i++){
    const k=x+i*2.094,dx=cos(k)*1.9,dz=sin(k)*1.9
    f.rod(0,h*.36,0,dx,h*.68,dz,.17,'#5d4d41')
    f.part('stone',dx,h*(.7+i*.11),dz,5.42,6.35,5.53,['#466836','#537530','#648748'][i],k)
   }
  }
 }
 grove(axis,176,308,-3.66)
 grove(drive,94,137,-3.68)
 grove(drive,95,132,3.62)
 art.level('spa',485)
 const ring=b[5309][5]
 let ground=0
 for(let j=0;j<ring.length-2;j+=2)ground+=height(ring[j],ring[j+1])
 const front=art.place(302.5,ground/(ring.length/2-1),125)
 const trim='#f5f2e9',glass='#43596a'
 front.box(0,1.56,-.09,27,4.35,.22,'#b78f77')
 front.box(0,5.64,-.09,27,3.84,.22,'#dfd0b1')
 front.box(0,3.72,-.21,27.05,.13,.12,'#baa483')
 front.box(0,7.48,-.15,27.3,.21,.46,'#f0dfbf')
 for(let j=0;j<8;j++){
  const x=(j-3.5)*3.31
  for(const y of [2.02,5.57]){
   front.box(x,y,-.23,1.88,1.82,.11,trim)
   for(const side of [-1,1])front.box(x+side*.434,y,-.294,.784,1.64,.028,glass)
   front.box(x,y+.46,-.315,1.78,.053,.048,trim)
   front.box(x,y-.92,-.28,2,.09,.39,trim)
  }
 }
 art.level('land',430)
}

// The service lane beneath the west terrace at Rebrova 15. The lining and
// vegetation are visible from the two courtyard panoramas, above the drive.
function serviceLane(roads){
 const [,name,path]=roads[1086]
 if(name||path.length!==6||path[2]!==46||path[3]!==299)return null
 const [x,z,X,Z]=path.slice(2)
 const angle=Math.atan2(Z-z,X-x)
 return {x,z,angle,length:Math.hypot(X-x,Z-z)}
}

export function paintLuchService(c,roads,real,fine){
 const lane=serviceLane(roads)
 if(!lane)return
 const {x,z,angle,length}=lane
 c.save()
 c.translate(x,z);c.rotate(angle)
 c.fillStyle='#a09b8d'
 c.fillRect(1,-2.13,length-3,4.45)
 c.fillStyle=real?'#776f64':'#8a8174'
 c.fillRect(1,-1.76,length-3,3.52)
 if(fine){
  c.fillStyle='#9d6454'
  c.fillRect(1,1.85,length-3,.21)
 }
 c.restore()
}

export function luchService(art,height,roads){
 const lane=serviceLane(roads)
 if(!lane)return
 const {x,z,angle}=lane
 const {cos,sin}=Math
 art.level('trees',420)
 for(const [along,offset,h,shade] of [[15,-6.1,10,'#607641'],[28,-10,12,'#526d3b'],
   [47,-6.7,11,'#628048'],[68,-9.1,10,'#597440'],[81,-6.5,12,'#66834c']]){
  const u=x+along*cos(angle)-offset*sin(angle),v=z+along*sin(angle)+offset*cos(angle)
  const tree=art.place(u,height(u,v),v,angle)
  tree.cyl(0,h*.33,0,.30,h*.72,'#aea89c')
  for(const [dx,dy,dz,scale] of [[0,.74,0,1],[-1,.8,.52,.77],[.85,.89,-.45,.72]]){
   tree.part('stone',dx,h*dy,dz,4.4*scale,5.5*scale,4.4*scale,shade,dy)
  }
 }
 art.level('land',430)
}
