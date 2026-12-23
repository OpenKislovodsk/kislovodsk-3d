import {crossing} from './liebknecht.js?v=3'
import {busSign} from './stops45.js?v=2'

// Northing along Pobedy in metres. The source roads share endpoints.
export function edge94(roads,n,w){
 const a=roads[n<=3398?422:n<=3557?2922:n<=3615?2503:n<=3637?1995:239][2]
 let i=2
 while(i<a.length-2&&-a[i+1]<n)i+=2
 const dx=a[i]-a[i-2],dz=a[i+1]-a[i-1],yaw=Math.atan2(dz,dx)
 return [a[i]-(n+a[i+1])*dx/dz-w*Math.sin(yaw),-n+w*Math.cos(yaw),yaw]
}
function driveway(n,s){
 const gaps=s<0?[3398,3514,3557,3749,3807,3825,3868,3923]:[3398,3534,3680,3800,3854,3909,3957]
 return n>=3605&&n<=3643||gaps.some(v=>Math.abs(n-v)<6)
}
function clear(n,s){
 return driveway(n,s)||[3367,3645,3786].some(v=>Math.abs(n-v)<10)||
  (s<0?n>3756&&n<3789:n>3408&&n<3465||n>3711&&n<3785||n>3800&&n<3855||n>3930)
}
export function paint94(c,roads){
 function strip(n,w,l,d,color){
  const [x,z,a]=edge94(roads,n,w)
  c.save();c.translate(x,z);c.rotate(a)
  c.fillStyle=color;c.fillRect(-l/2,-d/2,l,d)
  c.restore()
 }
 for(const s of [-1,1]){
  for(let n=3335;n<3970;n+=2){
   if(!driveway(n,s)&&!([3367,3645,3786].some(v=>Math.abs(n-v)<3)))
    strip(n,s*6.53,2.1,.26,n%4===1?'#393738':'#f8f6ef')
  }
 }
 for(const n of [3421,3772,3826])strip(n,n===3772?-8.72:8.72,14,4.36,'#c4b6a4')
 strip(3780,3.14,.37,6.08,'#f5efe1')
 strip(3792,-3.14,.37,6.08,'#f5efe1')
 strip(3665,-3.11,31,.15,'#f5efe1')
 strip(3980,8.95,28,4.7,'#928d85')
 strip(3533,12,5.5,10,'#c9b797')
 strip(3819,-28,102,19,'#b8aea0')
}
export function pobedy94(art,height,roads){
 function at(n,w,b=0){
  const [x,z,a]=edge94(roads,n,w)
  return art.place(x,height(x,z),z,a+b)
 }
 const half=Math.PI/2
 art.level('public',510)
 for(const [n,s] of [[3422,1],[3773,-1],[3829,1]])busSign(at(n,s*7.39,s*half))
 for(const n of [3367,3645,3786])for(const s of [-1,1]){
  const p=at(n-s*2.78,7.64*s,s*half)
  crossing(p)
  if(s===1&&n===3645){
   p.cyl(0,4.44,0,.095,3.53,'#7e8386')
   p.rod(0,6.12,0,-6.26,6.12,0,.1,'#7e8386')
   p.rod(0,5,0,-2,6.12,0,.07,'#7e8386')
   crossing({...p.frame(-6.22,3.23,0),cyl(){}})
  }
 }
 for(const n of [3415,3546,3651,3698,3919,3950]){
  const p=at(n,7.17,half)
  p.cyl(0,1.39,0,.074,3.16,'#777b7d')
  for(const [r,z,col] of [[.8,.08,'#c63527'],[.66,.14,'#fff']])
   p.part('cyl',0,2.62,z,r,.08,r,col,0,0,0,half)
  p.sign(0,2.62,.194,.48,.34,'40','#191919','#fff',true)
 }
 for(const n of [3384,3601,3672,3795,3847,3898]){
  const p=at(n,7.23,half)
  p.cyl(0,1.52,0,.064,3.32,'#878985')
  for(const [l,z,col] of [[.72,.04,'#fff'],[.57,.1,'#eeb331']])
   p.part('box',0,2.9,z,l,l,.067,col,0,Math.PI/4)
 }
 // Silver railings on the two approaches to Vodopoynaya and by the bus stops.
 for(const [lo,hi,s] of [[3336,3363,1],[3371,3389,1],[3407,3433,-1],[3565,3603,-1],[3593,3604,1],[3649,3704,-1],[3649,3673,1],[3790,3801,-1],[3790,3795,1],[3832,3860,-1]]){
  const count=Math.ceil((hi-lo)/2.55),step=(hi-lo)/count
  for(let i=0;i<count;i++){
   const p=at(lo+i*step,s*6.86),l=step*1.036
   p.box(0,.44,0,.081,1.12,.081,'#878882')
   p.box(l/2,.9,0,l,.07,.075,'#9a9b95')
   for(const y of [.11,.82])p.rod(0,y,0,l,.93-y,0,.048,'#918f87')
   if(i===count-1)p.box(l,.44,0,.081,1.12,.081,'#878882')
  }
 }
 for(const [lo,hi,w] of [[3482,3508,-11.3],[3691,3743,-11.5],[3871,3901,11.3]]){
  for(let n=lo;n<hi-2;n+=2.5){
   const p=at(n+1.25,w)
   p.box(0,.24,0,2.61,1.06,.26,'#80745d')
   for(let j=0;j<8;j++)p.box(0,.81+j*.185,0,2.6,.178,.18,lo===3482?'#909672':'#965533')
   p.box(-1.27,1,0,.1,2.37,.29,'#766454')
  }
 }
 // Long glazed shop plinth and stacked balconies on the west side.
 const yaw=Math.atan2(-67,18)
 const face=art.place(471,height(471,-3769),-3769,yaw)
 for(let i=0;i<16;i++){
  const x=2.17+i*4.32
  face.box(x,1.28,.3,4.32,5.52,.87,'#d6d1bb')
  face.box(x,1.73,.76,4,2.88,.11,'#405868')
  face.box(x,1.73,.84,.07,2.88,.07,'#ebebdf')
  face.box(x,3.71,1,4.33,.85,1.39,'#b63022')
  if(i%4===1||i%4===2)for(let j=0;j<7;j++){
   const y=4.16+j*3.12
   face.box(x,y+.63,.5,4.28,1.21,1.54,'#d4d5c9')
   face.box(x,y+2,.49,4.15,1.56,1.43,'#687980')
   for(let q=-2;q<=2;q++)face.box(x+q*.995,y+2,1.24,.063,1.58,.085,'#eeede4')
  }
 }
 art.level('trees',720)
 for(const s of [-1,1])for(let i=0;i<75;i++){
  const n=3338+i*8.52+Math.cos(i*3.7)*.83+s*1.42
  if(clear(n,s))continue
  const small=s<0&&n>3680&&n<3760||n>3880
  const p=at(n,s*(7.85+.17*Math.sin(i))),r=small?1.43:2.22,h=small?4.4:6.1+i%4*.71
  p.cyl(0,h*.36-.22,0,small?.19:.45,h*.72+.44,'#655343')
  for(let j=0;j<6;j++){
   const a=i+j*2.4,u=Math.cos(a),v=Math.sin(a),y=h+j%3*.48*r
   p.rod(0,h*.55,0,r*u,y,r*v,.16,'#604d37')
   p.part('hedge',r*u,y,r*v,r*2.4,r*2.62,r*2.37,['#547338','#6a8b40','#557c36','#769642'][(i+j)%4])
   if(!small&&i%3)for(let k=-1;k<=1;k++){
    const b=a+k*.32
    p.part('spire',1.85*r*Math.cos(b),y+.75+.38*k,1.85*r*Math.sin(b),.22,.54,.22,'#eee3be')
   }
  }
 }
}

// Parking headings are measured from south, unlike the building frames.
export function bays94(roads){
 const a=1.8326
 const row=[-47.875,-42.375,-34.125,-28.625,-25.875,-9.375,9.875].map((u,i)=>
  [513+Math.cos(a)*u-Math.sin(a)*4.75,-3733+Math.sin(a)*u+Math.cos(a)*4.75,i%3?-a:Math.PI-a,0])
 for(const n of [3969,3975,3981,3987]){
  const [x,z,t]=edge94(roads,n,7.88)
  row.push([x,z,Math.PI/2-t,0])
 }
 for(const n of [3780,3783,3786,3795,3798,3816,3819,3832]){
  const [x,z,t]=edge94(roads,n,-32)
  row.push([x,z,-t,0])
 }
 return row
}
