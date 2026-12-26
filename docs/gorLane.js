// Нижний подъезд. Шаг посадок и размеры крытого ряда — по видимым пропорциям.
const {sin,cos,atan2,hypot,ceil,PI}=Math
const tilt=atan2(-60,11),cx=309,cz=222
const island=[293,209.5],islandLength=5.6,islandOffset=1.55
const pt=(u,v)=>[cx+u*cos(tilt)-v*sin(tilt),cz+u*sin(tilt)+v*cos(tilt)]
// Учитываем весь проезд, крытый ряд и открытые места при размещении деревьев.
export function gorParkingClear(x,z){
 const u=(x-cx)*cos(tilt)+(z-cz)*sin(tilt)
 const v=(z-cz)*cos(tilt)-(x-cx)*sin(tilt)
 return u>=-17&&u<=11&&v>=-10&&v<=5||hypot(x-island[0],z-island[1])<5
}
export function gorBays(r){
 return [-6.8,-3.4,0,3.4,6.8].map(u=>[...pt(u,0),PI-tilt,0,'hillside'])
}
export function paintGorPark(c,r,real,fine){
 c.save();c.lineCap='butt';c.setLineDash([])
 function line(x,z,u,v,w,col){
  c.beginPath();c.lineTo(...pt(x,z));c.lineTo(...pt(u,v))
  c.strokeStyle=col;c.lineWidth=w;c.stroke()
 }
 // Два открытых места продолжают крытый ряд вдоль проезда.
 line(-15.5,-2.3,9,-2.3,12.2,real?'#84827f':'#938e87')
 line(0,-7,0,-9,7.3,'#85817a')
 for(const s of [-1,1]){
  line(3.7*s,-7.25,8.9*s,-7.25,2.1,'#81805b')
  if(fine){
   for(let i=0;i<21;i++)line((3.7+i*.26)*s,-8.25,(3.7+i*.26)*s,-6.22,.09,'#b7b3a2')
   for(let i=0;i<9;i++)line(3.7*s,i*.26-8.25,8.9*s,i*.26-8.25,.09,'#b7b3a2')
  }
 }
 for(let i=0;i<=7;i++)line(i*3.4-15.3,-3.4,i*3.4-15.3,3.3,.095,'#f3eddd')
 line(-15.4,3.3,8.6,3.3,.16,'#d5d0c4')
 // Островок между съездом к парковке и служебным проездом.
 const [x,z]=island
 c.lineCap='round'
 for(const [width,color] of [[3.05,'#a6a197'],[2.47,'#647847']]){
  c.beginPath()
  c.lineTo(x+islandOffset,z-islandLength/2)
  c.lineTo(x-islandOffset,z+islandLength/2)
  c.lineWidth=width
  c.strokeStyle=color
  c.stroke()
 }
 c.restore()
}
export function gorLane(art,height,r,p,b){
 const path=[...r[2130][2].slice(0,4),294,250],grey='#77797c',cream='#decda8'
 const at=(x,z,t)=>art.place(x,height(x,z),z,t)
 function thuja(x,z,h){
  const f=at(x,z,x*.3)
  f.cyl(0,.26,0,.13,.72,'#57432c')
  f.part('hedge',0,.32*h,0,1.16,h*.57,1.19,'#25432b')
  f.part('hedge',0,.54*h,0,.88,h*.57,.9,'#365939')
  f.part('spire',0,.78*h,0,.71,.56*h,.7,'#3f6938')
 }
 for(let j=0;j<4;j+=2){
  const x=path[j],z=path[j+1],dx=path[j+2]-x,dz=path[j+3]-z
  const l=hypot(dx,dz),a=atan2(dz,dx)
  const start=j===0?7:9,end=l
  function position(u,d){return [x+(u*dx-d*dz)/l,z+(u*dz+d*dx)/l]}
  art.level('land',420)
  if(j===0){
   const n=ceil((end-start)/2.4),w=(end-start)/n
   for(let i=0;i<n;i++){
    const m=start+w*(i+.5),[X,Z]=position(m,3.37)
    const y=height(...position(m-w/2,3.37)),v=height(...position(m+w/2,3.37))
    const f=art.place(X,(y+v)*.5,Z,a),angle=atan2(v-y,w)
    const size=hypot(w,v-y)
    f.box(0,.39,0,size+.07,1.89,.42,i%6===2?'#a8a397':'#d7b77f',0,angle)
    f.box(0,.11,0,size+.082,.57,.48,'#979288',0,angle)
    f.box(0,1.35,0,size+.085,.12,.53,cream,0,angle)
    for(const h of [.69,1.02])f.box(0,h,-.219,size,.016,.017,'#bea172',0,angle)
   }
  }
  {
   for(const u of j===0?[12,33]:[14,53]){
    const f=at(...position(u,-4.37),a)
    f.cyl(0,2.18,0,.135,4.92,grey)
    f.cyl(0,.31,0,.28,.94,'#969791')
    for(let i=0;i<8;i++){
     const curve=k=>[0,4.64+1.42*sin(k*PI/16),1.42*(1-cos(k*PI/16))]
     f.rod(...curve(i),...curve(i+1),.094,grey)
    }
    f.box(0,6.06,1.65,.29,.14,.79,'#696762')
    f.box(0,5.98,1.65,.24,.035,.68,'#fff3cb',0,0,1)
   }
  }
  art.level('trees',520)
  for(let u=start+2;u<end-1;u+=3.35){
   if(j===2&&u>14)thuja(...position(u,4.3),2.45+.37*sin(u))
   if(j===2&&(u>19&&u<51||Math.abs(u-14)<1.2||Math.abs(u-53)<1.2))continue
   if(j===0&&(Math.abs(u-12)<1.2||Math.abs(u-33)<1.2))continue
   const [X,Z]=position(u,-4.3)
   thuja(X,Z,2.32+.25*sin(u))
  }
 }
 art.level('land',540)
 const [ix,iz]=island
 const angle=atan2(islandLength,-2*islandOffset),length=hypot(islandLength,2*islandOffset)
 const islandFrame=at(ix,iz,angle)
 const grade=atan2(height(ix-islandOffset,iz+islandLength/2)-height(ix+islandOffset,iz-islandLength/2),length)
 for(const side of [-1,1]){
  islandFrame.box(0,.13,1.32*side,length,.26,.24,'#cec7b8',0,grade)
  const [x,,z]=islandFrame.world(side*length/2,0,0)
  const end=at(x,z,angle)
  end.cyl(0,.11,0,2.83,.23,'#cec7b8')
  end.cyl(0,.19,0,2.49,.12,'#647847')
 }
 islandFrame.box(0,.08,0,length,.22,2.48,'#647847',0,grade)
 const roof=height(cx,cz)+4.35
 const f=art.place(cx,roof,cz,tilt),concrete='#b8b6b0'
 f.box(0,0,0,18.14,.38,7.77,concrete)
 f.box(0,.21,0,18.22,.074,7.84,'#83827e')
 for(const s of [-1,1])f.box(0,-.28,s*3.64,18.1,.44,.31,cream)
 for(const u of [-8.5,-1.7,8.5]){
  f.box(u,-.36,0,.38,.35,7.69,'#aaa9a0')
  for(const v of [-3.21,3.21]){
   const h=roof-height(...pt(u,v))
   f.box(u,-h*.5-.2,v,.43,h+.49,.46,concrete)
   f.box(u,-h+.18,v,.49,.65,.52,'#89877a')
  }
 }
 for(let i=0;i<23;i++)f.box(8.57,-.55-i*.146,0,.12,.124,6.14,'#596570',0,0,0,.14)
 for(const u of [-7,0,7]){
  f.box(u,-2,3.43,.13,4,.13,grey)
  for(let i=0;i<7;i++)f.box(u,-.7-.49*i,3.48,7,.073,.056,grey)
 }
}
