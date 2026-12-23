// Main guest block, dining pavilion and the stepped western accommodation.
// Their outlines follow city.b 147, 195 and 12664 respectively.
const {PI,sin,cos}=Math
const cream='#f6dfb2',frame='#fffaeb',red='#b4644e',roof='#743f35',pane='#385364',iron='#434045',gold='#dcb264'
export function krugozor(s,height){
 s.level('spa',2200)
 const base=height(702,-730),p=s.place(702.5,base,-730,.593)
 function window(q,w,h,lit){
  q.box(0,0,.034,w,h,.15,frame)
  q.box(0,0,.117,w-.14,h-.14,.042,pane,0,0,lit?1:0)
  for(const k of [-1,1])q.box(k*w*.167,0,.156,.058,h,.05,frame)
  q.box(0,h*.27,.152,w,.056,.05,frame)
  q.box(0,-h/2,.12,w+.22,.11,.34,cream)
 }
 function body(o,w,d,h,c){
  o.box(0,h*.5-2.6,0,w,h+5.2,d,c)
  o.box(0,.52,0,w+.15,1.33,d+.15,'#948577')
  o.box(0,h,0,w+.54,.49,d+.54,cream)
  o.part('mansard',0,h+1.03,0,w+.98,1.91,d+.95,roof)
  o.box(0,h+2.04,0,w*.67,.15,d*.67,'#925747')
 }
 body(p,51.9,18,21.9,red)
 for(const k of [-1,1]){
  const f=p.frame(0,0,9*k,k===1?0:PI)
  for(let j=-7;j<=7;j++){
   const x=j*3.42
   for(let i=0;i<6;i++){
    const y=1.05+i*3.32
    if(!i&&Math.abs(j)<2&&k===1)continue
    const b=f.frame(x,y,0)
    window(b.frame(0,1.41,0),2.21,1.96,(j+2*i)%3!==0)
    if(i){
     b.box(0,0,.61,3.45,.19,1.66,cream)
     b.box(0,.55,1.34,3.36,.83,.12,'#a99279')
     b.box(0,1.04,1.35,3.45,.089,.19,frame)
     for(const dx of [-1.59,0,1.59])b.box(dx,.56,1.41,.086,.94,.09,frame)
     for(const dx of [-.79,.79]){
      b.rod(dx-.78,.14,1.43,dx+.78,.95,1.43,.091,cream)
      b.rod(dx+.78,.14,1.43,dx-.78,.95,1.43,.091,cream)
     }
     if((i*11+j*3)%7===0){
      b.box(1.34,2.36,.23,.79,.51,.39,'#e6e0d5')
      b.part('cyl',1.46,2.36,.44,.36,.04,.36,'#858781',0,0,0,PI/2)
     }
    }
   }
   f.box(x,20.96,.24,3.36,1.29,.16,pane)
   f.box(x+1.61,20.96,.37,.1,1.49,.18,frame)
  }
  const end=p.frame(k*25.96,0,0,-k*PI/2)
  for(let j=-2;j<=2;j++)for(let i=0;i<6;i++)window(end.frame(j*3.3,2.51+i*3.32,0),1.69,1.83,i%2)
 }
 const entry=p.frame(0,0,9.06)
 entry.box(0,2.05,.4,9.8,3.6,1.05,'#663f34')
 for(let i=-3;i<=3;i++)window(entry.frame(i*1.21,2.1,.95),1.19,3.18,true)
 entry.box(0,4.21,2.53,12.8,.63,5.72,roof)
 entry.box(0,4.57,2.53,13.26,.17,5.93,gold)
 for(let k of [-1,1])for(let x of [4.86,5.51])entry.cyl(k*x,2.08,4.87,.19,4.08,iron)
 entry.sign(0,4.21,5.42,6.44,.62,'КРУГОЗОР',cream,roof)
 p.sign(0,22.59,9.68,14.92,2.09,'САНАТОРИЙ КРУГОЗОР',frame,'#9b4a39')
 for(let i=0;i<7;i++)entry.box(0,.91-i*.146,1.61+i*.5,9.93,1.22,.53,'#c7af98')
 for(let j=0;j<18;j++){
  const z=5.42+j,[x,,w]=entry.world(0,0,z),y=height(x,w)-base
  entry.box(0,y-.24,z,6.64,.81,1.02,'#d5ac91')
  for(const k of [-1,1])entry.box(k*3.1,y+.175,z,.3,.081,1.01,cream)
 }
 const hall=s.place(715.5,height(715,-682),-682,.574)
 body(hall,29.7,29.3,12.97,'#edd3ad')
 hall.part('pyr',0,15.19,0,30.9,4.94,30.7,'#818079')
 for(let i=0;i<4;i++){
  const q=hall.frame(0,0,0,i*PI/2)
  for(let j=-4;j<=4;j++)for(let a=0;a<3;a++)
   window(q.frame(j*3.14,2.7+3.79*a,14.9),2.47,2.68,i%2)
 }
 // Western block on the hillside, with a glazed loggia and round stair windows.
 const w=s.place(584,height(584,-759),-759,-.64)
 for(const [x,z,W,D,h] of [[-16,0,21.7,23,19],[1,4,13,14,17.2],[16,5,18.7,27.8,19]]){
  const b=w.frame(x,0,z)
  body(b,W,D,h,'#ead1a1')
  for(let i=0;i<4;i++){
   if(i===1&&x<15||i===3&&x>0)continue
   const length=i%2?D:W,depth=i%2?W:D,n=Math.floor(length/3.4)
   const side=b.frame(0,0,0,-i*PI/2).frame(0,0,depth/2)
   for(let j=0;j<n;j++)for(let a=0;a<5;a++){
    const bay=side.frame(((j+.5)/n-.5)*length,2.36+3.21*a,0)
    if(j===0&&!i){
     bay.part('cyl',0,0,.06,1.33,.19,1.33,frame,0,0,0,PI/2)
     bay.part('cyl',0,0,.18,1.12,.13,1.12,pane,0,0,0,PI/2)
     for(let k=0;k<2;k++)bay.box(0,0,.26,1.11,.07,.06,frame,0,k*PI/2)
    }else window(bay,1.89,1.73,j%2)
    if(i===0&&j>=n-2){
     bay.box(0,-1.17,.74,length/n,.18,1.58,frame)
     bay.box(0,-.66,1.49,length/n,.92,.15,cream)
     if(a===4)window(bay.frame(0,.69,1.49),length/n-.06,1.87,true)
    }
   }
  }
 }
 const garden=s.place(661,height(661,-744),-744,.29)
 for(const k of [-1,1]){
  const b=garden.frame(k*3,0,0)
  b.box(0,.31,0,6.21,.67,4.65,'#9b7456')
  b.part('pyr',0,3.64,0,6.89,1.94,5.37,roof)
  for(let j=-1;j<=1;j++)for(let side of [-1,1])b.box(2.89*j,1.71,2.03*side,.18,2.85,.18,cream)
  for(let j=0;j<13;j++)for(let side of [-1,1])b.rod(j*.41-2.9,.63,-2.11,j*.41-2.9+side*.63,1.42,-2.11,.052,cream)
 }
 s.level('trees',850)
 for(let j=0;j<7;j++)for(const k of [-1,1]){
  const [x,,z]=entry.world(5.6*k,0,6.8+2.19*j)
  const b=s.place(x,height(x,z),z)
  b.cyl(0,.76,0,.14,1.66,'#635142')
  b.part('hedge',0,1.64,0,1.69,1.56,1.77,j%2?'#587744':'#486739')
  b.part('hedge',0,.37,0,1.6,.61,1.63,j%2?'#c57471':'#fbdf77')
 }
}
